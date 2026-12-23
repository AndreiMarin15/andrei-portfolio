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
        <div className="mb-6 sm:mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">My Work</h1>
          <p className="mt-2 text-muted-foreground">Projects, experience, and the tools I use daily.</p>
        </div>
        <SectionNav />
        <div id="projects" className="scroll-mt-[145px] mb-16 sm:mb-24"><ProjectGrid /></div>
        <section id="experience" className="scroll-mt-[145px] mb-16 sm:mb-24">
          <div className="flex items-center gap-3 mb-8">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-primary">Experience</h2>
            <div className="flex-1 h-px bg-border" />
          </div>
          <ExperienceTimeline />
        </section>
        <section id="skills" className="scroll-mt-[145px]">
          <div className="flex items-center gap-3 mb-8">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-primary">Skills &amp; Tools</h2>
            <div className="flex-1 h-px bg-border" />
          </div>
          <SkillsSection />
        </section>
      </div>
    </section>
  );
}
