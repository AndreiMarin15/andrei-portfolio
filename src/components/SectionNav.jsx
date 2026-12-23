"use client";

import { useSyncExternalStore, useEffect } from "react";
import * as Tabs from "@radix-ui/react-tabs";
import { motion, useReducedMotion } from "framer-motion";
import { Folder, BriefcaseBusiness, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const sections = [
  { id: "projects", label: "Projects", Icon: Folder },
  { id: "experience", label: "Experience", Icon: BriefcaseBusiness },
  { id: "skills", label: "Skills", Icon: Sparkles },
];

function subscribe(callback) {
  window.addEventListener("hashchange", callback);
  window.addEventListener("popstate", callback);
  window.addEventListener("workviewchange", callback);
  return () => {
    window.removeEventListener("hashchange", callback);
    window.removeEventListener("popstate", callback);
    window.removeEventListener("workviewchange", callback);
  };
}
const getHash = () => window.location.hash;
const serverHash = () => "";

export function SectionNav({ projects, experience, skills }) {
  const hash = useSyncExternalStore(subscribe, getHash, serverHash);
  const reduceMotion = useReducedMotion();
  const active = hash === "#experience" ? "experience" : hash === "#skills" ? "skills" : "projects";
  const content = { projects, experience, skills };

  useEffect(() => {
    // Old shared project links still land on the exact card, even if a
    // different tab had been selected. Normal tab selection never scrolls.
    if (!hash.startsWith("#project-")) return;
    let second;
    const first = requestAnimationFrame(() => {
      second = requestAnimationFrame(() => {
        document.getElementById(hash.slice(1))?.scrollIntoView({block: "start", behavior: "instant"});
      });
    });
    return () => {cancelAnimationFrame(first); if (second) cancelAnimationFrame(second);};
  }, [hash]);

  function select(id) {
    if (id === active) return;
    window.history.pushState(null, "", `#${id}`);
    window.dispatchEvent(new Event("workviewchange"));
    // A shorter panel should always start in view, rather than inherit a
    // scroll offset from a long project list.
    if (window.scrollY > 8) window.scrollTo({top: 0, behavior: "instant"});
  }

  return (
    <Tabs.Root value={active} onValueChange={select}>
      <Tabs.List aria-label="Work sections" className="grid grid-cols-3 sm:flex sm:gap-6 border-b border-border mb-6 sm:mb-8">
        {sections.map(({id, label, Icon}) => (
          <Tabs.Trigger key={id} value={id}
            className={cn("relative flex min-h-12 items-center justify-center gap-2 px-2 sm:px-2.5 text-sm font-medium transition-colors duration-150 rounded-t-md focus-visible:outline-offset-[-3px] motion-safe:active:scale-[.98]", active === id ? "text-primary" : "text-muted-foreground hover:text-foreground hover:bg-secondary/45")}>
            <Icon aria-hidden="true" className="size-4 hidden sm:block" strokeWidth={1.7} />
            {label}
            {active === id && <motion.span aria-hidden="true" layoutId="work-tab-indicator" initial={false} className="absolute -bottom-px inset-x-0 h-0.5 bg-primary rounded-full" transition={reduceMotion ? {duration: 0} : {type: "spring", stiffness: 450, damping: 36}} />}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      {sections.map(({id, label}) => (
        <Tabs.Content key={id} value={id} forceMount className={cn("work-panel min-w-0 focus-visible:outline-offset-4", active !== id && "hidden")} aria-label={label}>
          <div id={id}>{content[id]}</div>
        </Tabs.Content>
      ))}
    </Tabs.Root>
  );
}
