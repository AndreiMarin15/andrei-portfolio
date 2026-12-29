import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ProjectGrid } from "@/components/templates/ProjectGrid";

export const metadata = {
  title: "Project archive",
  description: "A personal record of earlier work, university projects and experiments.",
};

export default function ArchivePage() {
  return (
    <section className="portfolio-shell py-10 sm:py-16 min-h-[70vh]">
      <Link href="/experience#projects" className="text-action text-muted-foreground">
        <ArrowLeft size={16} aria-hidden="true" /> Back to work
      </Link>
      <header className="mt-6 mb-8">
        <h1 className="display-title">Project archive</h1>
        <p className="mt-3 text-muted-foreground leading-relaxed">A personal record of earlier projects, university work and experiments.</p>
      </header>
      <ProjectGrid archiveOnly />
    </section>
  );
}
