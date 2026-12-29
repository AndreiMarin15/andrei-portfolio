import { personalInfo } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="portfolio-shell flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-6">
        <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} {personalInfo.name}.</p>
        <div className="flex flex-wrap gap-x-5">
          <a href={personalInfo.socials[0].url} target="_blank" rel="noopener noreferrer" className="text-action">GitHub <ArrowUpRight aria-hidden="true" size={14}/></a>
          <a href={personalInfo.socials[1].url} target="_blank" rel="noopener noreferrer" className="text-action">LinkedIn <ArrowUpRight aria-hidden="true" size={14}/></a>
          <a href={`mailto:${personalInfo.email}`} className="text-action">Email <ArrowUpRight aria-hidden="true" size={14}/></a>
        </div>
      </div>
    </footer>
  );
}
