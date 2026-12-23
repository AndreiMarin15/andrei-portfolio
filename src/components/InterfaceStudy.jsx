"use client";

import { useId, useState } from "react";
import { ArrowDownLeft, ArrowUpRight, CreditCard, Coffee, ShoppingBag, Wallet } from "lucide-react";

const entries = [
  { id: "demo-1", name: "Sample transfer", date: "Today", amount: "+ ₱2,500", inbound: true, icon: ArrowDownLeft },
  { id: "demo-2", name: "Example café", date: "Yesterday", amount: "− ₱240", inbound: false, icon: Coffee },
  { id: "demo-3", name: "Sample purchase", date: "Yesterday", amount: "− ₱680", inbound: false, icon: ShoppingBag },
];

export function InterfaceStudy() {
  const [view, setView] = useState("Overview");
  const [filter, setFilter] = useState("All");
  const controlId = useId();
  const activity = entries.filter((entry) => filter === "All" || (filter === "In" ? entry.inbound : !entry.inbound));

  return (
    <figure className="w-full max-w-[340px] mx-auto md:mx-0">
      <div className="rounded-[28px] border border-border bg-card p-2">
        <div className="rounded-[22px] bg-background border border-border overflow-hidden">
          <div className="p-4 pb-3 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="grid size-9 place-items-center rounded-xl bg-primary/10 text-primary">
                <Wallet className="size-5" strokeWidth={1.7} aria-hidden="true" />
              </span>
              <div>
                <p className="font-semibold text-sm leading-tight">Wallet study</p>
                <p className="text-[11px] text-muted-foreground">Fictional data</p>
              </div>
            </div>
            <span className="text-[10px] font-medium text-primary bg-primary/10 rounded-full px-2 py-1">Interactive</span>
          </div>
          <div className="px-4 pb-4">
            <div className="relative flex items-center gap-1 rounded-xl bg-secondary p-1" aria-label="Interface view" role="group">
              {["Overview", "Activity"].map((label) => (
                <button key={label} type="button" aria-pressed={view === label} aria-controls={controlId} onClick={() => setView(label)} className={`flex-1 rounded-[9px] min-h-11 px-3 text-xs font-medium transition-colors duration-200 ${view === label ? "bg-background text-foreground shadow-sm ring-1 ring-border" : "text-muted-foreground hover:text-foreground"}`}>
                  {label}
                </button>
              ))}
            </div>
            <div id={controlId} className="mt-3 min-h-[212px]">
              {view === "Overview" ? (
                <div key="overview" className="motion-safe:animate-in motion-safe:fade-in motion-safe:duration-200">
                  <div className="rounded-2xl border border-border bg-card p-4">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-medium text-muted-foreground">Sample balance</p>
                      <CreditCard className="size-4 text-primary" strokeWidth={1.6} aria-hidden="true" />
                    </div>
                    <p className="mt-1 text-2xl font-semibold tracking-tight tabular-nums">₱12,480.00</p>
                    <div className="mt-4 flex items-end gap-1 h-9" aria-hidden="true">
                      {[30, 44, 35, 55, 48, 70, 60, 83, 72, 88, 77, 100].map((height, index) => (
                        <span key={index} className="flex-1 rounded-sm bg-primary/40 last:bg-primary" style={{ height: `${height}%` }} />
                      ))}
                    </div>
                    <p className="mt-2 text-[11px] text-muted-foreground">Illustrative activity trend</p>
                  </div>
                  <button type="button" onClick={() => setView("Activity")} className="mt-2 flex w-full min-h-11 items-center justify-between rounded-xl px-3 py-2 text-xs font-medium text-primary hover:bg-secondary transition-colors">
                    View sample activity <ArrowUpRight className="size-4" aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <div key="activity" className="motion-safe:animate-in motion-safe:fade-in motion-safe:duration-200">
                  <div role="group" aria-label="Filter sample activity" className="flex gap-1 mb-2">
                    {["All", "In", "Out"].map((label) => (
                      <button key={label} type="button" aria-pressed={filter === label} onClick={() => setFilter(label)} className={`min-h-11 rounded-full px-4 text-xs font-medium transition-colors ${filter === label ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-secondary"}`}>
                        {label}
                      </button>
                    ))}
                  </div>
                  <ul className="divide-y divide-border" aria-live="polite">
                    {activity.map(({ id, name, date, amount, inbound, icon: Icon }) => (
                      <li key={id} className="flex items-center gap-2 py-2.5">
                        <span className="size-9 shrink-0 rounded-full grid place-items-center bg-secondary text-primary"><Icon className="size-4" strokeWidth={1.7} aria-hidden="true" /></span>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-medium leading-tight">{name}</p>
                          <p className="text-[10px] mt-0.5 text-muted-foreground">{date}</p>
                        </div>
                        <span className={`text-xs font-medium whitespace-nowrap tabular-nums ${inbound ? "text-primary" : "text-foreground"}`}>{amount}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-center md:text-left">
        <p className="text-xs font-semibold text-foreground">Interface study · iOS-inspired</p>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">Try the segmented controls. Responsive, keyboard-accessible, and built as a web interaction study with sample data.</p>
      </figcaption>
    </figure>
  );
}
