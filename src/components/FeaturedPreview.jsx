import { ProjectImage } from "@/components/ProjectImage";
import { PhoneMockup } from "@/components/PhoneMockup";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { enterpriseTitles, projects, projectPath } from "@/lib/data";

const choices = [
  {title:"Sliver", short:"Sliver", context:"Independent · Android"},
  {title:"Starpay App", short:"Starpay App", context:"Starpay · Native mobile"},
  {title:"Starpay Website (Revamp)", short:"Starpay Website", context:"Starpay · Web"},
  {title:enterpriseTitles.requests, context:"Starpay · Enterprise"},
  {title:enterpriseTitles.assets, context:"Starpay · Enterprise"},
];

export function FeaturedPreview() {
  return (
    <section id="selected-work" aria-labelledby="work-heading" className="editorial-section scroll-mt-24">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6">
        <h2 id="work-heading" className="section-heading">Selected work</h2>
        <Link href="/experience#projects" className="text-action">More work <ArrowRight aria-hidden="true" size={16} /></Link>
      </div>
      <div className="selected-projects">
        {choices.map((choice,index) => {
          const project = projects.find(p => p.title === choice.title);
          if (!project) return null;
          const label = choice.short ?? project.title;
          return (
            <article key={choice.title} className={index===0 ? "project-feature" : "project-row"}>
              <Link href={projectPath(project)} className="project-visual link-visual" aria-label={`Explore ${label}`}>
                {project.imagePresentation === "phone" ?
                  <PhoneMockup project={project} /> :
                  <ProjectImage project={project} sizes={index===0 ? "(max-width: 767px) 100vw, 620px" : "(max-width: 767px) 100vw, 300px"} className="object-contain" />
                }
              </Link>
              <div className="project-copy">
                <p className="project-context">{choice.context} <span aria-hidden="true">·</span> {project.year}</p>
                <h3 className={index===0 ? "feature-title" : "row-title"}>
                  <Link href={projectPath(project)} className="title-link">{label} <ArrowUpRight aria-hidden="true" size={18}/></Link>
                </h3>
                <p className="mt-2 text-muted-foreground leading-relaxed">{project.summary ?? project.description}</p>
                <p className="mt-3 text-sm text-foreground">{project.role}</p>
                {project.imageCaption && <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{project.imageCaption}</p>}
                {index===0 && <Link href={projectPath(project)} className="mt-3 text-action font-semibold">Read the case study <ArrowRight size={16} aria-hidden="true"/></Link>}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
