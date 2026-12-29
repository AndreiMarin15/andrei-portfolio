"use client";

import { useRef, useState } from "react";
import { CalendarDays, Camera, Clock, Folder, Image, MessageCircle, Music, Notebook, Settings, Star } from "lucide-react";

// Illustrative, fictional sample apps. This is not a connection to a real device.
const groups = {
  C: [["Calendar",CalendarDays],["Camera",Camera],["Clock",Clock]],
  F: [["Files",Folder]],
  G: [["Gallery",Image]],
  M: [["Messages",MessageCircle],["Music",Music]],
  N: [["Notes",Notebook]],
  S: [["Settings",Settings]],
};
const favorites = [["Camera",Camera],["Messages",MessageCircle],["Music",Music],["Notes",Notebook]];
const labels = ["★", ...Object.keys(groups)];

export function SliverInteraction() {
  const [selected,setSelected] = useState("★");
  const rail = useRef(null);
  const pointer = useRef(null);
  const items = selected === "★" ? favorites : groups[selected];

  function chooseFromY(event) {
    const box = rail.current.getBoundingClientRect();
    const i = Math.max(0,Math.min(labels.length-1, Math.floor((event.clientY - box.top) / (box.height/labels.length))));
    setSelected(labels[i]);
  }

  function pointerDown(event) {
    if(event.button !== 0) return;
    pointer.current = event.pointerId;
    rail.current.setPointerCapture(event.pointerId);
    chooseFromY(event);
  }
  function pointerMove(event) {
    if(pointer.current === event.pointerId) chooseFromY(event);
  }
  function pointerEnd(event) {
    if(pointer.current !== event.pointerId) return;
    if(event.type==="pointerup") chooseFromY(event);
    pointer.current=null;
    if(rail.current.hasPointerCapture(event.pointerId)) rail.current.releasePointerCapture(event.pointerId);
  }

  return (
    <div className="sliver-demo" aria-label="Illustrative Sliver navigation demonstration">
      <div className="demo-panel">
        <div className="demo-content">
          <p className="demo-clock" aria-label="Illustration time 10:28">10:28</p>
          <p className="text-xs tracking-wider text-muted-foreground">COVER SCREEN</p>
          <p className="mt-5 text-sm font-semibold" aria-live="polite">{selected==="★" ? "Favorites" : selected}</p>
          <ul className="mt-2 space-y-1">
            {items.map(([name,Icon]) => (
              <li key={name} className="flex items-center gap-3 min-h-10 text-[.875rem]">
                <Icon size={19} strokeWidth={1.5} aria-hidden="true"/>
                <span>{name}</span>
              </li>
            ))}
          </ul>
        </div>
        <div ref={rail} aria-label="Choose an alphabetical app group" role="group" className="demo-rail"
          onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={pointerEnd} onPointerCancel={pointerEnd}
          onLostPointerCapture={() => { pointer.current=null; }}>
          {labels.map(label => <button key={label} type="button" aria-label={label==="★" ? "Favorites" : `Apps beginning with ${label}`}
            aria-pressed={selected===label} onClick={() => setSelected(label)} className="demo-letter">
            {label==="★" ? <Star size={15} fill={selected===label ? "currentColor":"none"} aria-hidden="true"/> : label}
          </button>)}
        </div>
      </div>
      <p className="mt-3 max-w-[38ch] text-xs leading-relaxed text-muted-foreground">
        Try tapping or dragging along the letter rail. The star returns to Favorites.
        This illustration uses sample apps, not a live launcher or your device data.
      </p>
    </div>
  );
}
