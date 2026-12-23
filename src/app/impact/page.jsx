import Link from "next/link";
import { ArrowRight, ArrowUpRight, Download, Mail } from "lucide-react";
import { experiences, personalInfo, projects, projectAnchor } from "@/lib/data";

export const metadata = {
  title: "Impact",
  description: "A concise overview of Andrei Marin's engineering impact, product ownership, technical scope, and project evidence.",
};

const outcomes = [
  { number: "1M+", label: "users of the Starpay wallet", detail: "Contributed production iOS and Android features for the app." },
  { number: "20+", label: "features delivered at Tolstoy", detail: "Across three fashion-brand products." },
  { number: "600+", label: "daily live chats", detail: "Handled by the customer-service dashboard I helped lead at Control Flow Labs." },
];

const evidence = [
  {
    title: "Own a product end to end",
    detail: "Turn ambiguous operational requirements into a working system, ship it, and support it in production.",
    examples: [
      { title: "STEP", project: "STEP (Starpay Ticketing and Endorsement Platform)", contribution: "Enterprise ticketing and multi-level approvals platform; lead/full-stack developer." },
      { title: "SPACE", project: "SPACE", contribution: "End-to-end ownership of a second enterprise platform: company-wide asset lifecycle management, access roles, and asset lookup." },
      { title: "Sliver", project: "Sliver", contribution: "Independent open-source Android launcher; creator and developer." },
    ],
  },
  {
    title: "Ship native mobile features",
    detail: "Build customer-facing experiences across native iOS and Android, from interface and interaction to service integration.",
    examples: [
      { title: "Starpay App", project: "Starpay App", contribution: "Wallet features including send money, account upgrades, authentication, and transactions." },
      { title: "Sliver", project: "Sliver", contribution: "Cover display navigation, configurable layouts, widgets, and notifications." },
    ],
  },
  {
    title: "Modernize and build full-stack web",
    detail: "Design maintainable interfaces and integrations, move legacy products forward, and build real-time tools.",
    examples: [
      { title: "Starpay Website", project: "Starpay Website (Revamp)", contribution: "Rebuilt the corporate website from WordPress to Next.js." },
      { title: "Planning Poker", project: "Planning Poker", contribution: "Real-time sprint estimation with synchronized voting and reveal." },
      { title: "OnYou", project: "OnYou (with Tolstoy)", contribution: "Frontend, backend, product integrations and UX." },
    ],
  },
  {
    title: "Make engineering teams more effective",
    detail: "Work with product, QA, and engineering peers to clarify implementation, review code, share knowledge, and provide technical direction.",
    examples: [
      { title: "STEP", project: "STEP (Starpay Ticketing and Endorsement Platform)", contribution: "End-to-end platform ownership and cross-team implementation." },
      { title: "SPACE", project: "SPACE", contribution: "Cross-team workflow: notifications direct IT and Finance to complete information for new assets." },
      { title: "Planning Poker", project: "Planning Poker", contribution: "A practical tool for team-based agile estimation." },
    ],
  },
];

const skillGroups = [
  ["Native mobile", "Swift, SwiftUI, UIKit, Kotlin, Jetpack Compose, Java, Flutter"],
  ["Product & web", "TypeScript, React, Next.js, Vue, Tailwind CSS"],
  ["Backend & data", "Go, Java, Python, Node.js, REST, WebSockets, PostgreSQL, MySQL"],
  ["Delivery", "AWS, Vercel, Git, CI/CD, system design, code review"],
  ["AI & developer productivity", "AI-assisted software engineering, agentic coding workflows, prompt and context engineering, AI-assisted code review and testing"],
];

function projectLink(name) {
  const project = projects.find((entry) => entry.title === name);
  return project ? `/experience#${projectAnchor(project)}` : "/experience#projects";
}

export default function ImpactPage() {
  const work = experiences.filter((entry) => entry.type === "work");
  return (
    <section className="px-6 pt-28 pb-16 sm:pt-36 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-7 border-b border-border pb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">Engineering impact</p>
            <h1 className="mt-4 text-4xl sm:text-5xl font-semibold tracking-[-0.04em] leading-[1.1]">Building products that make work simpler.</h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-muted-foreground">
              I&apos;m Andrei Marin, a Software Engineer II in the Philippines. I build across native iOS and Android, web applications and backend services, with a focus on taking ownership of a product from problem to production.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {["Fintech", "Native mobile", "Full stack", "Product ownership"].map((item) => <span key={item} className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground">{item}</span>)}
            </div>
          </div>
          <div className="flex flex-wrap md:flex-col gap-2">
            <a href="/assets/files/Andrei_Marin_Resume.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 justify-center items-center gap-2 rounded-full bg-primary text-primary-foreground px-5 py-3 text-sm font-semibold hover:bg-primary/90">
              <Download className="size-4" aria-hidden="true" /> Résumé (PDF)
            </a>
            <Link href="/contact" className="inline-flex min-h-11 justify-center items-center gap-2 rounded-full bg-card border border-border px-5 py-3 text-sm font-medium hover:bg-secondary">
              <Mail className="size-4" aria-hidden="true" /> Contact me
            </Link>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-3 py-8 border-b border-border">
          {outcomes.map((item) => (
            <div key={item.label} className="min-w-0">
              <p className="text-3xl font-semibold tabular-nums tracking-tight text-primary">{item.number}</p>
              <p className="mt-1 font-semibold text-sm text-foreground">{item.label}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
            </div>
          ))}
        </div>

        <section className="py-12" aria-labelledby="evidence-title">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">Capability → proof</p>
          <h2 id="evidence-title" className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight">What I can own.</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground leading-relaxed">Concrete examples from shipped professional and independent work, not just a list of frameworks.</p>
          <div className="mt-6 divide-y divide-border border-y border-border">
            {evidence.map((item, index) => (
              <article key={item.title} className="grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] py-6">
                <div className="flex gap-3">
                  <span aria-hidden="true" className="pt-1 shrink-0 text-xs tabular-nums font-mono text-primary">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
                  </div>
                </div>
                <ul className="space-y-1">
                  {item.examples.map((example) => (
                    <li key={example.project}>
                      <Link href={projectLink(example.project)} className="group flex items-center justify-between gap-4 rounded-lg px-3 py-3 hover:bg-card border border-transparent hover:border-border transition-colors">
                        <div className="min-w-0">
                          <p className="font-medium text-sm text-foreground group-hover:text-primary">{example.title}</p>
                          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{example.contribution}</p>
                        </div>
                        <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-primary" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <div className="grid gap-10 md:grid-cols-2 pb-10">
          <section aria-labelledby="career-title">
            <h2 id="career-title" className="text-xl font-semibold tracking-tight">Experience</h2>
            <ol className="mt-4 divide-y divide-border">
              {work.map((entry) => (
                <li key={entry.company} className="py-3">
                  <p className="font-medium">{entry.company}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{entry.position}</p>
                  <p className="mt-1 text-xs text-muted-foreground tabular-nums">{entry.date}</p>
                </li>
              ))}
            </ol>
            <div className="mt-4 pt-4 border-t border-border">
              <p className="font-medium">De La Salle University</p>
              <p className="mt-1 text-sm text-muted-foreground">BS Information Systems · Honorable Mention</p>
            </div>
          </section>
          <section aria-labelledby="technical-title">
            <h2 id="technical-title" className="text-xl font-semibold tracking-tight">Technical range</h2>
            <dl className="mt-4 divide-y divide-border">
              {skillGroups.map(([name, skills]) => (
                <div key={name} className="py-4">
                  <dt className="text-sm font-semibold text-primary">{name}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{skills}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        <footer className="border-t border-border pt-8 flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold text-lg">Want more context?</h2>
            <p className="mt-1 text-sm text-muted-foreground">Explore the complete project archive or reach me directly.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/experience#projects" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline underline-offset-4">All projects <ArrowRight className="size-4" aria-hidden="true" /></Link>
            <a href={personalInfo.socials.find((item) => item.label === "LinkedIn").url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline underline-offset-4">LinkedIn <ArrowUpRight className="size-4" aria-hidden="true" /></a>
          </div>
        </footer>
      </div>
    </section>
  );
}
