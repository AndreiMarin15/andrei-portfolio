import Image from "next/image";
import { skills } from "@/lib/data";

const SKILL_ICON_BASE = "https://skillicons.dev/icons?i=";

const categories = [
  { key: "languages", label: "Languages", description: "Core programming languages I work with" },
  { key: "frameworks", label: "Frameworks & Runtime", description: "Tools I use to build and ship products" },
  { key: "design", label: "Design & API", description: "Design tools and API development" },
  { key: "databases", label: "Databases", description: "Data persistence and management" },
  { key: "devTools", label: "Dev Tools", description: "Daily workflow and infrastructure" },
];

function SkillIcon({ name }) {
  return (
    <div className="group/icon">
      <div className="flex flex-col items-center gap-2">
        <div className="rounded-xl bg-card border border-border/60 p-2.5 group-hover/icon:border-primary/40 group-hover/icon:bg-primary/5 group-hover/icon:shadow-md group-hover/icon:shadow-primary/5 group-hover/icon:-translate-y-0.5 transition-all duration-200">
          <Image
            src={`${SKILL_ICON_BASE}${name.toLowerCase()}`}
            alt={name}
            width={40}
            height={40}
            className="h-10 w-10"
          />
        </div>
        <span className="text-[11px] font-medium text-muted-foreground group-hover/icon:text-primary transition-colors capitalize">
          {name}
        </span>
      </div>
    </div>
  );
}

export function SkillsSection() {
  return (
    <div className="max-w-3xl mx-auto space-y-12">
      {categories.map((category) => (
        <div
          key={category.key}
        >
          <div className="mb-5">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-primary">
              {category.label}
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              {category.description}
            </p>
          </div>
          <div
            className="flex flex-wrap gap-4"
          >
            {skills[category.key].map((skill) => (
              <SkillIcon key={skill} name={skill} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
