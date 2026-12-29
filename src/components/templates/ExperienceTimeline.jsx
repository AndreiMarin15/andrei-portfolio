import { experiences } from "@/lib/data";

function ExperienceGroup({ title, entries, primary = false }) {
  return (
    <section aria-label={title}>
      <h2 className="mb-3 text-lg font-semibold tracking-tight">{title}</h2>
      <ul className="divide-y divide-border border-y border-border">
        {entries.map((exp) => (
          <li key={`${exp.company}-${exp.position}`} className="py-4 sm:py-5">
            <div className={primary ? "flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4" : "flex flex-col gap-1"}>
              <div className="min-w-0">
                <h3 className="font-semibold text-base leading-snug text-foreground">{exp.company}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{exp.position}</p>
                {exp.detail && <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{exp.detail}</p>}
              </div>
              <span className="shrink-0 text-xs leading-relaxed text-muted-foreground tabular-nums sm:pt-0.5">{exp.date}</span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ExperienceTimeline() {
  const group = (type) => experiences.filter(exp => exp.type === type);
  return (
    <div className="grid gap-9 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-12">
      <div className="space-y-8">
        <ExperienceGroup title="Professional experience" entries={group("work")} primary />
        <ExperienceGroup title="Education" entries={group("education")} />
      </div>
      <div className="space-y-8 lg:border-l lg:border-border lg:pl-10">
        <ExperienceGroup title="Leadership" entries={group("leadership")} />
        <ExperienceGroup title="Recognition" entries={group("achievement")} />
      </div>
    </div>
  );
}
