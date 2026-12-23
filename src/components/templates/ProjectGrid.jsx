"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { projects, projectAnchor } from "@/lib/data";
import { Dialog, DialogTrigger, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Download } from "lucide-react";

function ProjectCard({ project, index }) {
  const reduceMotion = useReducedMotion();
  const [isExpanded, setIsExpanded] = useState(false);
  const isLong = project.description.length > 180;

  return (
    <motion.article
      id={projectAnchor(project)}
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.25, delay: reduceMotion ? 0 : Math.min(index * 0.035, 0.18), ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col scroll-mt-[140px] rounded-2xl border border-border bg-card overflow-hidden hover:border-primary/40  transition-all duration-300"
    >
      {/* Image */}
      {project.image && (
        <Dialog>
        <DialogTrigger asChild>
        <button
          type="button"
          className="relative block w-full aspect-video overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
          aria-label={`Expand ${project.title} image`}
        >
          <Image
            src={project.image}
            alt={project.imageAlt ?? `Screenshot of ${project.title}`}
            fill
            className="object-cover transition-all duration-500 motion-safe:group-hover:scale-[1.03] group-hover:brightness-110"
            sizes="(max-width: 768px) 100vw, 50vw"
          />


          {/* Click-to-expand hint */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-200">
            <span className="flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 text-xs text-white/90 backdrop-blur-sm ring-1 ring-white/10">
              <svg
                className="h-3.5 w-3.5"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9m11.25-5.25v4.5m0-4.5h-4.5m4.5 0L15 9m-11.25 11.25v-4.5m0 4.5h4.5m-4.5 0L9 15m11.25 5.25v-4.5m0 4.5h-4.5m4.5 0L15 15"
                />
              </svg>
              Expand
            </span>
          </div>
        </button>
        </DialogTrigger>
        <DialogContent className="w-[calc(100%-2rem)] max-w-5xl p-4 sm:p-6 rounded-2xl" aria-describedby={undefined}>
          <DialogTitle className="pr-8">{project.title}</DialogTitle>
          {project.imageCaption && <p className="text-sm text-muted-foreground">{project.imageCaption}</p>}
          <Image src={project.image} alt={project.imageAlt ?? `Screenshot of ${project.title}`} className="w-full h-auto max-h-[75vh] object-contain rounded-lg" sizes="(max-width: 1024px) 100vw, 1024px" />
        </DialogContent>
        </Dialog>
      )}

      {project.imageCaption && <p className="px-5 py-2 border-b border-border text-xs text-muted-foreground">{project.imageCaption}</p>}

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="text-base font-semibold text-foreground group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          <span className="shrink-0 text-[11px] text-muted-foreground font-mono bg-secondary/50 px-2 py-0.5 rounded-full">
            {project.year}
          </span>
        </div>

        <p className="mb-3 text-xs font-medium text-primary">{project.role}</p>

        <p
          className={`text-sm text-muted-foreground leading-relaxed mb-1 ${
            !isExpanded && isLong ? "line-clamp-3" : ""
          }`}
        >
          {project.description}
        </p>
        {isLong && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            type="button"
            aria-expanded={isExpanded}
            className="text-xs min-h-11 self-start text-primary hover:underline font-medium transition-colors mb-2"
          >
            {isExpanded ? "← Show less" : "Read more →"}
          </button>
        )}
        {!isLong && <div className="mb-3" />}


        {/* Technologies */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.technologies.map((tech) => (
            <Badge
              key={tech}
              variant="secondary"
              className="text-[11px] bg-primary/10 text-primary border border-primary/20 hover:bg-primary/10 transition-colors"
            >
              {tech}
            </Badge>
          ))}
        </div>

        {/* Links */}
        {(project.github || project.deployment || project.download) && (
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-2 border-t border-border/40">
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
    </motion.article>
  );
}

export function ProjectGrid() {
  const priority = ["Sliver", "Starpay App", "STEP (Starpay Ticketing and Endorsement Platform)", "SPACE"];
  const rank = (p) => priority.includes(p.title) ? priority.indexOf(p.title) : priority.length;
  const featured = projects.filter((p) => p.featured).sort((a, b) => rank(a) - rank(b));
  const other = projects.filter((p) => !p.featured);

  return (
    <div>
      {/* Featured Projects */}
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-primary">
            Featured
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-primary/30 to-transparent" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {featured.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
            />
          ))}
        </div>
      </div>

      {/* Other Projects */}
      <div>
        <div className="flex items-center gap-3 mb-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Archive
          </h2>
          <div className="flex-1 h-px bg-border/60" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {other.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index + featured.length}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
