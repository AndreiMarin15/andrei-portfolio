import { GradientBackground } from "@/components/GradientBackground";
import { SectionNav } from "@/components/SectionNav";
import { ExperienceTimeline } from "@/components/templates/ExperienceTimeline";
import { ProjectGrid } from "@/components/templates/ProjectGrid";
import { SkillsSection } from "@/components/templates/SkillsSection";

export default function ExperiencePage() {
  return (
    <section className="relative isolate min-h-screen px-4 pt-24 pb-12 sm:px-6 sm:pt-28 sm:pb-20 lg:px-8">
      <GradientBackground />
      <div className="mx-auto max-w-5xl">
        <header className="mb-5 sm:mb-7">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">My Work</h1>
          <p className="mt-2 text-muted-foreground">Projects, experience, and the tools I use daily.</p>
        </header>
        <SectionNav
          projects={<ProjectGrid />}
          experience={<ExperienceTimeline />}
          skills={<SkillsSection />}
        />
      </div>
    </section>
  );
}
