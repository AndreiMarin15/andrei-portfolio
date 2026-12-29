import { SectionNav } from "@/components/SectionNav";
import { ExperienceTimeline } from "@/components/templates/ExperienceTimeline";
import { ProjectGrid } from "@/components/templates/ProjectGrid";
import { SkillsSection } from "@/components/templates/SkillsSection";
import { projects, projectAnchor, isCuratedProject } from "@/lib/data";

export default function ExperiencePage() {
  return (
    <section className="portfolio-shell py-10 sm:py-16 min-h-[70vh]">
      <div>
        <header className="mb-6 sm:mb-9">
          <h1 className="display-title">Work</h1>
          <p className="mt-3 text-muted-foreground leading-relaxed">Selected projects, professional experience and skills.</p>
        </header>
        <SectionNav
          archiveAnchors={projects.filter(project => !isCuratedProject(project)).map(projectAnchor)}
          projects={<ProjectGrid />}
          experience={<ExperienceTimeline />}
          skills={<SkillsSection />}
        />
      </div>
    </section>
  );
}
