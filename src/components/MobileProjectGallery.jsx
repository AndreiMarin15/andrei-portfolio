"use client";

import { Children, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export function MobileProjectGallery({ children }) {
  const items = Children.toArray(children);
  const rail = useRef(null);
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();

  function scrollTo(index) {
    const element = rail.current;
    const card = element?.children[index];
    if (!card) return;
    element.scrollTo({left: card.offsetLeft - element.children[0].offsetLeft, behavior: reduceMotion ? "instant" : "smooth"});
  }

  useEffect(() => {
    const element = rail.current;
    if (!element) return;
    const update = () => {
      const cards = Array.from(element.children).slice(0, items.length);
      const left = element.scrollLeft;
      let best = 0;
      for (let i = 1; i < cards.length; i++) {
        if (Math.abs(cards[i].offsetLeft - cards[0].offsetLeft - left) < Math.abs(cards[best].offsetLeft - cards[0].offsetLeft - left)) best = i;
      }
      if (left > 0 && left >= element.scrollWidth - element.clientWidth - 2) best = cards.length - 1;
      setActive(best);
    };
    element.addEventListener("scroll", update, {passive: true});
    window.addEventListener("resize", update);
    update();
    return () => {
      element.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items.length]);

  return (
    <div aria-label="Selected projects">
      <div ref={rail} className="relative flex gap-3 snap-x snap-mandatory overflow-x-auto overscroll-x-contain pb-2 pr-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:pb-0 sm:pr-0">
        {items.map((child, index) => <div key={child.key ?? index} className="flex min-w-0 basis-[calc(100%-1rem)] shrink-0 snap-start sm:basis-auto [&>article]:w-full">{child}</div>)}
      </div>
      <div className="mt-2 flex items-center justify-between gap-2 sm:hidden">
        <span className="text-xs font-medium text-muted-foreground tabular-nums" aria-live="polite">{active + 1} of {items.length}</span>
        <div className="flex items-center gap-1" role="group" aria-label="Selected project pages">
          {items.map((_, i) => (
            <button type="button" key={i} aria-label={`Go to project ${i + 1}`} aria-current={i === active ? "true" : undefined} onClick={() => scrollTo(i)}
              className="grid size-11 place-items-center rounded-full hover:bg-secondary/70">
              <span className={cn("h-2 rounded-full transition-[width] duration-150", i === active ? "w-5 bg-primary" : "w-2 bg-muted-foreground/60")} />
            </button>
          ))}
        </div>
        <div className="hidden min-[420px]:flex gap-1">
          <button type="button" aria-label="Previous project" disabled={active === 0} onClick={() => scrollTo(active - 1)} className="grid size-11 place-items-center rounded-full border border-border disabled:opacity-40 hover:bg-secondary"><ChevronLeft size={18} /></button>
          <button type="button" aria-label="Next project" disabled={active === items.length - 1} onClick={() => scrollTo(active + 1)} className="grid size-11 place-items-center rounded-full border border-border disabled:opacity-40 hover:bg-secondary"><ChevronRight size={18} /></button>
        </div>
      </div>
    </div>
  );
}
