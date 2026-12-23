import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects, projectAnchor } from "@/lib/data";
import { PhoneMockup } from "@/components/PhoneMockup";

export function FeaturedPreview() {
  const selected = ["Sliver", "Starpay App", "STEP (Starpay Ticketing and Endorsement Platform)", "SPACE"]
    .map((title) => projects.find((project) => project.title === title)).filter(Boolean);

  return (
    <section id="selected-work" className="scroll-mt-24 px-6 pt-6 pb-16 lg:px-8 sm:pb-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex flex-wrap gap-4 items-end justify-between border-t border-border pt-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">Selected work</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">What I&apos;ve been building.</h2>
          </div>
          <Link href="/experience#projects" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary hover:underline underline-offset-4">
            All projects <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {selected.map((project, i) => (
            <article key={project.title} className="group flex flex-col overflow-hidden rounded-[22px] border border-border bg-card transition-colors hover:border-primary/50">
              <Link href={`/experience#${projectAnchor(project)}`} className="flex flex-col flex-1 focus-visible:ring-inset motion-safe:transition-transform motion-safe:duration-150 motion-safe:active:scale-[0.988]">
                <div className="relative aspect-[16/10] border-b border-border bg-muted overflow-hidden">
                  {project.imagePresentation === "phone" ? <PhoneMockup project={project} /> : (
                    <Image src={project.image} alt={project.imageAlt ?? `Screenshot of ${project.title}`} fill sizes="(max-width: 639px) 100vw, 50vw" className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.025]" />
                  )}
                </div>
                {project.imageCaption && <p className="px-5 py-2 text-xs text-muted-foreground border-b border-border">{project.imageCaption}</p>}
                <div className="flex-1 flex flex-col p-5">
                  <p className="text-xs font-medium text-muted-foreground">{["Independent product · Open source", "Native mobile · Fintech", "Internal product · Workflow", "Internal product · Asset management"][i]}</p>
                  <h3 className="mt-2 font-semibold text-lg tracking-tight flex items-start justify-between gap-2">
                    {i === 2 ? "STEP" : project.title}
                    <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 mt-1 text-muted-foreground group-hover:text-primary" />
                  </h3>
                  <p className="mt-2 mb-4 text-sm leading-relaxed text-muted-foreground">{project.summary ?? project.description}</p>
                  <p className="mt-auto pt-3 border-t border-border text-xs font-medium text-primary">{project.role}</p>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
