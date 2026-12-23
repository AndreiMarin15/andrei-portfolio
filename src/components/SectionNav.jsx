"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Folder, BriefcaseBusiness, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const sections = [
  { id: "projects", label: "Projects", Icon: Folder },
  { id: "experience", label: "Experience", Icon: BriefcaseBusiness },
  { id: "skills", label: "Skills", Icon: Sparkles },
];

const offset = 160;

export function SectionNav() {
  const [activeSection, setActiveSection] = useState("projects");
  const reduceMotion = useReducedMotion();
  const target = useRef(null);
  const timeout = useRef(0);

  useEffect(() => {
    let frame = 0;
    function update() {
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      if (target.current) {
        const section = document.getElementById(target.current);
        if (section) {
          const destination = Math.min(maxScroll, Math.max(0, window.scrollY + section.getBoundingClientRect().top - offset));
          if (Math.abs(destination - window.scrollY) > 3) return;
        }
        target.current = null;
        clearTimeout(timeout.current);
      }
      const marker = offset + 18;
      if (window.scrollY > 0 && maxScroll - window.scrollY < 4) {
        setActiveSection("skills");
        return;
      }
      const section = [...sections].reverse().find(({id}) => document.getElementById(id)?.getBoundingClientRect().top <= marker);
      setActiveSection(section?.id ?? "projects");
    }
    function schedule() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    }
    function interrupt() {
      target.current = null;
      clearTimeout(timeout.current);
      schedule();
    }
    function keyInterrupt(event) {
      if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(event.key) && !event.target.closest?.("button, input, textarea")) interrupt();
    }
    update();
    window.addEventListener("scroll", schedule, {passive: true});
    window.addEventListener("resize", interrupt);
    window.addEventListener("wheel", interrupt, {passive: true});
    window.addEventListener("touchmove", interrupt, {passive: true});
    window.addEventListener("keydown", keyInterrupt);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timeout.current);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", interrupt);
      window.removeEventListener("wheel", interrupt);
      window.removeEventListener("touchmove", interrupt);
      window.removeEventListener("keydown", keyInterrupt);
    };
  }, []);

  function handleClick(id) {
    const el = document.getElementById(id);
    if (!el) return;
    // Immediately update selection; scroll tracking cannot briefly select
    // intermediate sections while a long programmatic scroll is in progress.
    target.current = id;
    setActiveSection(id);
    clearTimeout(timeout.current);
    timeout.current = window.setTimeout(() => { target.current = null; }, 1800);
    const top = Math.max(0, window.scrollY + el.getBoundingClientRect().top - offset);
    window.scrollTo({top, behavior: reduceMotion ? "instant" : "smooth"});
  }

  return (
    <div className="sticky top-[78px] z-30 mb-4 sm:top-[86px]">
      <nav className="glass-surface grid grid-cols-3 items-center gap-1 rounded-[22px] p-1 sm:inline-grid sm:min-w-[410px]" aria-label="Section navigation">
        {sections.map(({id, label, Icon}) => {
          const active = activeSection === id;
          return (
            <button key={id} type="button" onClick={() => handleClick(id)}
              aria-current={active ? "location" : undefined}
              className={cn("relative isolate flex min-h-11 items-center justify-center gap-1.5 px-2 sm:px-4 rounded-[17px] text-sm font-medium transition-colors duration-150 motion-safe:active:scale-[.98]", active ? "text-primary" : "text-muted-foreground hover:text-foreground")}>
              {active && <motion.span aria-hidden="true" layoutId="work-glass-selection" initial={false} className="glass-selection absolute inset-0 -z-10 rounded-[17px]" transition={reduceMotion ? {duration: 0} : {type: "spring", stiffness: 440, damping: 35}} />}
              <Icon aria-hidden="true" className="hidden sm:block size-4" strokeWidth={1.7} />
              <span>{label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
