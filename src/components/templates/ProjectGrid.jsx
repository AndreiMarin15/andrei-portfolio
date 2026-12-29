"use client";

import { ProjectImage } from "@/components/ProjectImage";
import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { projects, projectAnchor, projectPath } from "@/lib/data";
import { Dialog, DialogTrigger, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Download, Maximize2, ArrowRight } from "lucide-react";
import { PhoneMockup } from "@/components/PhoneMockup";

function ProjectCard({ project }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [previewLoaded, setPreviewLoaded] = useState(false);
  const [previewError, setPreviewError] = useState(false);
  const descriptionId = useId();
  const description = project.summary ?? project.description;
  const isLong = description.length > 180;

  return (
    <article id={projectAnchor(project)}
      className="archive-project group scroll-mt-[100px]"
    >
      {/* Image */}
      {project.image && (
        <div className="min-w-0">
        <Dialog onOpenChange={(open) => { if (open) { setPreviewLoaded(false); setPreviewError(false); } }}>
        <DialogTrigger asChild>
        <button
          type="button"
          className="relative block w-full aspect-[16/10] rounded-md bg-secondary overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
          aria-label={`Expand ${project.title} image`}
        >
          {project.imagePresentation === "phone" ? <PhoneMockup project={project} /> : (
            <ProjectImage
              project={project}
              className="object-contain motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:scale-[1.015]"
              sizes="(max-width: 768px) 100vw, 360px"
            />
          )}


          <span className="absolute right-2 top-2 flex size-11 items-center justify-center rounded-md border border-white/20 bg-black/75 text-white">
            <Maximize2 className="size-4" aria-hidden="true" />
          </span>
        </button>
        </DialogTrigger>
        <DialogContent className="w-full max-w-5xl sm:w-[calc(100%-2rem)] p-4 sm:p-6 max-h-[88dvh] overflow-y-auto rounded-t-[28px] sm:rounded-[24px] top-auto bottom-0 left-0 translate-x-0 translate-y-0 sm:bottom-auto sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 data-[state=open]:slide-in-from-bottom-5 data-[state=closed]:slide-out-to-bottom-5 data-[state=open]:slide-in-from-left-0 data-[state=open]:slide-in-from-top-0 data-[state=closed]:slide-out-to-left-0 data-[state=closed]:slide-out-to-top-0" aria-describedby={undefined}>
          <DialogTitle className="pr-12 leading-snug">{project.title}</DialogTitle>
          {project.imageCaption && <p className="text-sm text-muted-foreground">{project.imageCaption}</p>}
          <div className={`relative w-full overflow-hidden rounded-xl border border-border bg-muted ${project.imagePresentation === "phone" ? "h-[62dvh] max-h-[650px]" : "aspect-[16/10] max-h-[65dvh]"}`}>
            {project.imagePresentation === "phone" ? (
              <PhoneMockup project={project} expanded previewLoaded={previewLoaded} previewError={previewError} onLoad={() => setPreviewLoaded(true)} onError={() => setPreviewError(true)} />
            ) : (
              <>
                {!previewLoaded && !previewError && <div className="absolute inset-0 grid place-items-center text-sm text-muted-foreground" role="status">Loading preview…</div>}
                {previewError && <div className="absolute inset-0 grid place-items-center text-sm text-muted-foreground" role="alert">Preview unavailable. Close and try again.</div>}
                <ProjectImage project={project} loading="eager" onLoad={() => setPreviewLoaded(true)} onError={() => setPreviewError(true)} className={`object-contain transition-opacity duration-200 ${previewLoaded ? "opacity-100" : "opacity-0"}`} sizes="(max-width: 1024px) 100vw, 1024px" />
              </>
            )}
          </div>
        </DialogContent>
        </Dialog>
        {project.imageCaption && <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{project.imageCaption}</p>}
        </div>
      )}

      {/* Content */}
      <div className="min-w-0 flex flex-col">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="text-xl sm:text-2xl font-semibold tracking-tight leading-snug text-foreground">
            {project.title}
          </h3>
          <span className="shrink-0 text-xs tabular-nums text-muted-foreground mt-1.5">
            {project.year}
          </span>
        </div>

        <p id={descriptionId}
          className={`text-sm text-muted-foreground leading-relaxed mb-1 ${
            !isExpanded && isLong && !project.featured ? "line-clamp-3" : ""
          }`}
        >
          {description}
        </p>
        {isLong && !project.featured && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            type="button"
            aria-expanded={isExpanded}
            aria-controls={descriptionId}
            className="text-action self-start font-medium mb-2"
          >
            {isExpanded ? "← Show less" : "Read more →"}
          </button>
        )}
        <p className="mt-2 mb-1 text-sm font-medium text-foreground">{project.role}</p>
        <Link href={projectPath(project)} className="text-action self-start font-semibold mt-1" aria-label={`Read ${project.title} ${project.featured ? "case study" : "overview"}`}>
          {project.featured ? "Read case study" : "Project overview"} <ArrowRight size={15} aria-hidden="true"/>
        </Link>


        <p className="text-sm text-muted-foreground leading-relaxed mt-3 mb-2">
          {project.technologies.join(" · ")}
        </p>

        {/* Links */}
        {(project.github || project.deployment || project.download) && (
        <div className="flex flex-wrap items-center gap-x-5 gap-y-0.5">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
              aria-label={`View ${project.title} source code on GitHub`}
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              Source
            </a>
          )}
          {project.download && (
            <a href={project.download} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-primary hover:underline" aria-label={`View ${project.title} release downloads`}>
              <Download className="h-4 w-4" aria-hidden="true" /> Releases
            </a>
          )}
          {project.deployment && (
            <a
              href={project.deployment}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
              aria-label={`Visit ${project.title} live site`}
            >
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                />
              </svg>
              Live Demo
            </a>
          )}
        </div>
        )}
      </div>
    </article>
  );
}

const projectFilters = [
  { id: "all", label: "All" },
  { id: "mobile", label: "Mobile" },
  { id: "web", label: "Web" },
  { id: "enterprise", label: "Enterprise" },
];

const mobileProjects = new Set(["Sliver", "Starpay App", "DLSU Study Bud"]);
const enterpriseProjects = new Set(["STEP (Starpay Ticketing and Endorsement Platform)", "SPACE"]);

function matchesProject(project, filter) {
  if (filter === "mobile") return mobileProjects.has(project.title);
  if (filter === "enterprise") return enterpriseProjects.has(project.title);
  if (filter === "web") return !mobileProjects.has(project.title);
  return true;
}

export function ProjectGrid() {
  const [filter, setFilter] = useState("all");
  const priority = ["Sliver", "Starpay App", "STEP (Starpay Ticketing and Endorsement Platform)", "SPACE"];
  const rank = (p) => priority.includes(p.title) ? priority.indexOf(p.title) : priority.length;
  const filtered = projects.filter((p) => matchesProject(p, filter));
  const featured = filtered.filter((p) => p.featured).sort((a, b) => rank(a) - rank(b));
  const other = filtered.filter((p) => !p.featured);

  useEffect(() => {
    const restoreForAnchor = () => {
      if (window.location.hash.startsWith("#project-")) setFilter("all");
    };
    window.addEventListener("hashchange", restoreForAnchor);
    return () => window.removeEventListener("hashchange", restoreForAnchor);
  }, []);

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 pb-1">
        <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Filter projects">
          {projectFilters.map((item) => (
            <button type="button" key={item.id} aria-pressed={filter === item.id} onClick={() => setFilter(item.id)} className={`relative inline-flex min-h-11 items-center justify-center px-2.5 sm:px-3 text-sm transition-colors border-b-2 ${filter === item.id ? "border-primary font-semibold text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"}`}>
              {item.label}
            </button>
          ))}
        </div>
        <p className="text-xs text-muted-foreground tabular-nums" aria-live="polite">{filtered.length} {filtered.length === 1 ? "project" : "projects"}</p>
      </div>

      {featured.length > 0 && <div className="mb-10 sm:mb-12">
        <h2 className="section-heading mb-4">Featured projects</h2>
        <div className="divide-y divide-border border-y border-border">
          {featured.map((project) => <ProjectCard key={project.title} project={project} />)}
        </div>
      </div>}
      {other.length > 0 && <div>
        <h2 className="section-heading mb-4">Archive</h2>
        <div className="divide-y divide-border border-y border-border archive-secondary">
          {other.map((project) => <ProjectCard key={project.title} project={project} />)}
        </div>
      </div>}
      {filtered.length === 0 && <p className="rounded-2xl p-8 border border-border text-center text-muted-foreground">No matching projects. <button type="button" className="text-primary underline min-h-11" onClick={() => setFilter("all")}>Show all projects</button>.</p>}
    </div>
  );
}
