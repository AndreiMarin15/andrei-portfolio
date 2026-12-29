import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { FeaturedPreview } from "@/components/FeaturedPreview";
import { personalInfo } from "@/lib/data";

const resume = "/assets/files/Andrei_Marin_Resume.pdf";

export default function Home() {
  return (
    <div className="portfolio-shell">
      <section className="home-intro" aria-labelledby="intro-title">
        <div className="min-w-0">
          <p className="intro-byline">Software Engineer <span aria-hidden="true">·</span> Philippines</p>
          <h1 id="intro-title" className="display-title mt-5 sm:mt-6">Andrei Marin</h1>
          <p className="signature-line">curious by nature, builder by choice</p>
          <p className="intro-copy">
            Building web applications and native iOS/Android apps for fintech and enterprise with{" "}
            <a href="https://starpay.com.ph" target="_blank" rel="noopener noreferrer" className="inline-link">Starpay</a>.
            Developing QOL upgrades like my custom Galaxy Flip launcher,{" "}
            <Link href="/projects/sliver" className="inline-link">Sliver</Link>, in my own time.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-1">
            <Link href="#selected-work" className="text-action font-semibold">Projects <ArrowDown aria-hidden="true" size={16} /></Link>
            <a href={resume} target="_blank" rel="noopener noreferrer" className="text-action">Resume <ArrowUpRight aria-hidden="true" size={15} /></a>
            <a href={personalInfo.socials[0].url} target="_blank" rel="noopener noreferrer" className="text-action">GitHub <ArrowUpRight aria-hidden="true" size={15}/></a>
            <a href={personalInfo.socials[1].url} target="_blank" rel="noopener noreferrer" className="text-action">LinkedIn <ArrowUpRight aria-hidden="true" size={15}/></a>
          </div>
        </div>
        <figure className="intro-portrait">
          <div className="relative overflow-hidden aspect-square rounded-md bg-muted">
            <Image src={personalInfo.image} alt="Andrei Marin in his DLSU graduation attire" fill sizes="(max-width: 639px) 116px, (max-width: 900px) 192px, 240px" priority className="object-cover" />
          </div>
          <figcaption className="text-sm leading-relaxed text-muted-foreground">
            <span className="block font-medium text-foreground">De La Salle University</span>
            BS Information Systems<br />Honorable Mention
          </figcaption>
        </figure>
      </section>

      <FeaturedPreview />

      <section className="editorial-section flex flex-col md:flex-row justify-between md:items-end gap-5">
        <div>
          <h2 className="section-heading">Get in touch</h2>
          <p className="mt-3 text-muted-foreground">Email or find me on GitHub and LinkedIn.</p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-1">
          <Link className="text-action font-semibold" href="/contact">Contact <ArrowUpRight size={15} aria-hidden="true"/></Link>
          {personalInfo.socials.slice(0,2).map(({label,url}) => <a key={label} href={url} target="_blank" rel="noopener noreferrer" className="text-action">{label} <ArrowUpRight size={15} aria-hidden="true"/></a>)}
        </div>
      </section>
    </div>
  );
}
