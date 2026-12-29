import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { FeaturedPreview } from "@/components/FeaturedPreview";
import { JourneyArtwork } from "@/components/JourneyArtwork";
import { personalInfo } from "@/lib/data";

const resume = "/assets/files/Andrei_Marin_Resume.pdf";

export default function Home() {
  return (
    <div className="portfolio-shell">
      <section className="home-intro" aria-labelledby="intro-title">
        <div className="min-w-0">
          <p className="intro-byline">Software Engineer II <span aria-hidden="true">·</span> Philippines</p>
          <h1 id="intro-title" className="display-title mt-5 sm:mt-6">Andrei Marin<span className="type-accent">.</span></h1>
          <p className="signature-line">Curious by nature. Builder by choice.</p>
          <p className="intro-copy">
            I build web applications and native iOS and Android apps. At{" "}
            <a href="https://starpay.com.ph" target="_blank" rel="noopener noreferrer" className="inline-link">Starpay</a>,
            I work on fintech products and enterprise tools. In my own time, I built{" "}
            <Link href="/projects/sliver" className="inline-link">Sliver</Link> because I wanted a better cover-screen experience on my phone.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-1">
            <Link href="#selected-work" className="text-action font-semibold">Explore my work <ArrowDown aria-hidden="true" size={16} /></Link>
            <a href={resume} target="_blank" rel="noopener noreferrer" className="text-action">Résumé <ArrowUpRight aria-hidden="true" size={15} /></a>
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

      <section aria-labelledby="about-story" className="editorial-section grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.85fr)] md:gap-14 items-start">
        <div>
          <h2 id="about-story" className="section-heading">Get to know me</h2>
          <JourneyArtwork />
        </div>
        <div className="space-y-5 text-[1.025rem] leading-[1.75] text-muted-foreground">
          <p>There was a time when I thought studying at De La Salle University was out of reach. I hadn’t passed the entrance exams of the Big Four, but DLSU gave me another chance. I made the most of it, finding my way through Information Systems, student leadership, and my first experiences as a developer. Graduating with Honorable Mention meant a great deal to me because I knew how uncertain the beginning had been.</p>
          <p>I started my professional journey before graduating, and it hasn’t always been a straight path. I’ve had moments of doubt, made mistakes, and learned from people who challenged me and believed in me. At Starpay, what began with web development grew into native mobile, backend engineering, and eventually the opportunity to own products like STEP and SPACE. I’m still surprised by how much can change when you’re willing to learn, even before you feel ready.</p>
          <p>Outside work, I build for the same reason I started: curiosity. Sliver came from wanting a better experience on my own phone, exploring what was available, and trying something different. Looking back, the moments that shaped me most were often the ones that didn’t go according to plan. I’m thankful they led me here, and excited to see where that curiosity takes me next.</p>
        </div>
      </section>

      <section aria-labelledby="now-title" className="editorial-section grid gap-7 md:grid-cols-[minmax(0,1fr)_minmax(0,1.85fr)] md:gap-14">
        <h2 id="now-title" className="section-heading">What I do now</h2>
        <div>
          <dl className="divide-y divide-border">
            {[
              ["At work", "Software Engineer II at Starpay. Native mobile, full-stack web and enterprise platforms."],
              ["On the side", "Building and maintaining Sliver, an open-source Android launcher."],
              ["Exploring", "System design, Go and AI-assisted software engineering."],
            ].map(([label, value]) => (
              <div key={label} className="grid sm:grid-cols-[7rem_1fr] gap-1 sm:gap-5 py-4 first:pt-0">
                <dt className="font-medium text-foreground">{label}</dt>
                <dd className="text-muted-foreground leading-relaxed">{value}</dd>
              </div>
            ))}
          </dl>
          <Link href="/impact" className="mt-4 text-action font-semibold">More about my engineering work <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="editorial-section flex flex-col md:flex-row justify-between md:items-end gap-5">
        <div>
          <h2 className="section-heading">Let&apos;s get in touch.</h2>
          <p className="mt-3 text-muted-foreground">For collaborations, questions, or just a conversation.</p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-1">
          <Link className="text-action font-semibold" href="/contact">Contact <ArrowUpRight size={15} aria-hidden="true"/></Link>
          {personalInfo.socials.slice(0,2).map(({label,url}) => <a key={label} href={url} target="_blank" rel="noopener noreferrer" className="text-action">{label} <ArrowUpRight size={15} aria-hidden="true"/></a>)}
        </div>
      </section>
    </div>
  );
}
