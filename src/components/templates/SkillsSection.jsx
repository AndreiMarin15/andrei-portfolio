import { skills } from "@/lib/data";

const categories = [
  { key: "languages", label: "Languages", description: "Core programming languages I work with" },
  { key: "frameworks", label: "Frameworks & Runtime", description: "Tools I use to build and ship products" },
  { key: "design", label: "Design & API", description: "Design tools and API development" },
  { key: "databases", label: "Databases", description: "Data persistence and management" },
  { key: "devTools", label: "Dev Tools", description: "Daily workflow and infrastructure" },
  { key: "ai", label: "AI & Developer Productivity", description: "Development workflows" },
];
const displayNames = {
  javascript: "JavaScript", typescript: "TypeScript", cpp: "C++",
  nextjs: "Next.js", vuejs: "Vue.js", nodejs: "Node.js", expressjs: "Express.js",
  npm: "npm", tailwind: "Tailwind CSS", materialui: "Material UI",
  styledcomponents: "Styled Components", ps: "Photoshop", postgresql: "PostgreSQL",
  github: "GitHub", gitlab: "GitLab", vscode: "VS Code",
  androidstudio: "Android Studio", idea: "IntelliJ IDEA",
};
function SkillIcon({ name }) {
  return (
    <li className="min-w-0 text-sm leading-relaxed text-foreground">{displayNames[name.toLowerCase()] ?? name}</li>
  );
}
export function SkillsSection() {
  return (
    <div className="divide-y divide-border border-y border-border">
      {categories.map((category) => (
        <section key={category.key} className="grid gap-4 py-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)] sm:gap-8">
          <div>
            <h2 className="font-semibold text-base text-foreground">{category.label}</h2>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{category.description}</p>
          </div>
          <ul className="grid grid-cols-2 gap-x-5 gap-y-3 min-w-0 sm:grid-cols-3 lg:grid-cols-4">
            {skills[category.key].map((skill) => <SkillIcon key={skill} name={skill} />)}
          </ul>
        </section>
      ))}
    </div>
  );
}
