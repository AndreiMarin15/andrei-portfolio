"use client";

import { ArrowUpRight, Code2, Download } from "lucide-react";
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { projectDetails } from "@/lib/project-details";

const sections = [
  ["problem", "The problem"],
  ["contribution", "My contribution"],
  ["technical", "Technical approach"],
  ["outcome", "Result & scope"],
];

export function ProjectDetailsDialog({ project }) {
  const details = projectDetails[project.title];
  if (!details) return null;
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button type="button" aria-label={`Project details: ${project.title}`} className="my-2 flex self-start items-center min-h-11 gap-1.5 rounded-lg px-3 -ml-3 text-sm font-semibold text-primary hover:bg-secondary transition-colors motion-safe:active:scale-[.98]">
          Project details <ArrowUpRight aria-hidden="true" className="size-4" />
        </button>
      </DialogTrigger>
      <DialogContent className="w-full sm:w-[calc(100%-2rem)] max-w-xl max-h-[88dvh] overflow-y-auto overscroll-contain p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:p-7 rounded-t-[28px] sm:rounded-[24px] top-auto bottom-0 left-0 translate-x-0 translate-y-0 sm:bottom-auto sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 data-[state=open]:slide-in-from-bottom-5 data-[state=closed]:slide-out-to-bottom-5 data-[state=open]:slide-in-from-left-0 data-[state=open]:slide-in-from-top-0 data-[state=closed]:slide-out-to-left-0 data-[state=closed]:slide-out-to-top-0">
        <header className="pr-12">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-3">Project overview · {project.year}</p>
          <DialogTitle className="text-2xl leading-tight tracking-tight">{project.title}</DialogTitle>
          <DialogDescription className="mt-2">{project.role}</DialogDescription>
        </header>
        <dl className="divide-y divide-border">
          {sections.map(([key, label]) => (
            <div key={key} className="py-4 first:pt-2">
              <dt className="font-semibold text-sm text-foreground">{label}</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{details[key]}</dd>
            </div>
          ))}
        </dl>
        {(project.github || project.deployment || project.download) && <div className="flex flex-wrap gap-2 border-t border-border pt-4">
          {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-4 text-sm font-medium hover:bg-secondary"><Code2 aria-hidden="true" size={16}/> Source</a>}
          {project.download && <a href={project.download} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary/90"><Download aria-hidden="true" size={16}/> Releases</a>}
          {project.deployment && <a href={project.deployment} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-4 text-sm font-medium hover:bg-secondary"><ArrowUpRight aria-hidden="true" size={16}/> View project</a>}
        </div>}
      </DialogContent>
    </Dialog>
  );
}
