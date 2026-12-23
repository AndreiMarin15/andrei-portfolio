import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download, Github, Linkedin, Mail, FileText } from "lucide-react";

import { FeaturedPreview } from "@/components/FeaturedPreview";
import { JourneyArtwork } from "@/components/JourneyArtwork";
import { BentoGrid } from "@/components/BentoGrid";
import { CurrentlySection } from "@/components/CurrentlySection";
import { ProcessSection } from "@/components/ProcessSection";
import { personalInfo } from "@/lib/data";

export default function Home() {
  const links = [
    { label: "GitHub", href: personalInfo.socials[0].url, Icon: Github },
    { label: "LinkedIn", href: personalInfo.socials[1].url, Icon: Linkedin },
    { label: "Email", href: `mailto:${personalInfo.email}`, Icon: Mail },
  ];
  return (
    <>
      <section className="relative isolate px-5 pt-24 pb-8 sm:px-6 md:pt-36 md:pb-16 lg:px-8">
        <div className="mx-auto max-w-5xl grid items-center gap-6 md:gap-10 md:grid-cols-[1fr_216px] lg:grid-cols-[1fr_248px]">
          <div className="min-w-0">
            <p className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <span aria-hidden="true" className="size-2 rounded-full bg-primary" />
              Andrei Marin <span aria-hidden="true">/</span> Software Engineer II
            </p>
            <h1 className="mt-4 md:mt-5 text-[clamp(2rem,8vw,2.5rem)] font-semibold tracking-[-0.045em] leading-[1.1] text-foreground sm:text-5xl lg:text-6xl text-balance">
              Curious by nature.<br className="hidden lg:block" /> <span className="text-primary">Builder by choice.</span>
            </h1>
            <p className="mt-4 md:mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              A product-minded software engineer working across web and native iOS and Android.
              At <a href="https://starpay.com.ph" target="_blank" rel="noopener noreferrer" className="font-medium text-foreground underline decoration-border underline-offset-4 hover:text-primary">Starpay</a>, I help build fintech products. Outside work, I explore everyday problems and turn ideas into open-source tools like Sliver.
            </p>
            <div className="mt-6 md:mt-7 flex flex-wrap items-center gap-2 md:gap-3">
              <Link href="#selected-work" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-4 md:px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors">
                Explore my work <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              <a href="/assets/files/Andrei_Marin_Resume.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-4 md:px-5 py-3 text-sm font-medium text-foreground hover:bg-secondary transition-colors">
                Resume <Download aria-hidden="true" className="size-4 text-muted-foreground" />
              </a>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-1">
              <Link href="/impact" className="inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-medium text-primary hover:bg-secondary transition-colors">
                <FileText aria-hidden="true" className="size-4" /> Engineering impact
              </Link>
              {links.map(({ label, href, Icon }) => (
                <a key={label} href={href} aria-label={label} title={label} target={label === "Email" ? undefined : "_blank"} rel="noopener noreferrer" className="flex size-11 items-center justify-center rounded-full text-muted-foreground hover:bg-secondary hover:text-primary transition-colors">
                  <Icon aria-hidden="true" className="size-5" strokeWidth={1.6} />
                </a>
              ))}
            </div>
          </div>
          <div className="order-first md:order-none flex md:flex-col items-center md:items-start gap-4 md:gap-5">
            <div className="relative size-20 sm:size-28 md:w-full md:h-auto md:aspect-square shrink-0 overflow-hidden rounded-2xl border border-border bg-card">
              <Image src={personalInfo.image} alt="Andrei Marin in his DLSU graduation attire" fill sizes="(max-width: 767px) 112px, 248px" priority className="object-cover" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">Based in the Philippines</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">BS Information Systems<br />De La Salle University</p>
            </div>
          </div>
        </div>
      </section>

      <FeaturedPreview />

      <section aria-labelledby="about-story" className="border-t border-border px-5 py-10 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-5xl grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.8fr)] md:gap-12 items-start">
          <div>
            <h2 id="about-story" className="scroll-mt-28 text-2xl font-semibold tracking-tight sm:text-3xl text-foreground">Get to know me</h2>
            <JourneyArtwork />
          </div>
          <div className="space-y-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            <p>There was a time when I thought studying at De La Salle University was out of reach. I hadn’t passed the entrance exams of the Big Four, but DLSU gave me another chance. I made the most of it, finding my way through Information Systems, student leadership, and my first experiences as a developer. Graduating with Honorable Mention meant a great deal to me because I knew how uncertain the beginning had been.</p>
            <p>I started my professional journey before graduating, and it hasn’t always been a straight path. I’ve had moments of doubt, made mistakes, and learned from people who challenged me and believed in me. At Starpay, what began with web development grew into native mobile, backend engineering, and eventually the opportunity to own products like STEP and SPACE. I’m still surprised by how much can change when you’re willing to learn, even before you feel ready.</p>
            <p>Outside work, I build for the same reason I started: curiosity. Sliver came from wanting a better experience on my own phone, exploring what was available, and trying something different. Looking back, the moments that shaped me most were often the ones that didn’t go according to plan. I’m thankful they led me here, and excited to see where that curiosity takes me next.</p>
          </div>
        </div>
      </section>

      <section className="relative border-t border-border px-6 py-16 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-primary">What I do</h2>
            <p className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">From idea to production.</p>
          </div>
          <BentoGrid />
        </div>
      </section>

      <CurrentlySection />
      <ProcessSection />
      <section className="px-6 py-14 lg:px-8">
        <div className="mx-auto max-w-5xl border-t border-border pt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Let&apos;s build something useful.</h2>
            <p className="mt-2 text-sm text-muted-foreground">Open to collaboration and meaningful projects.</p>
          </div>
          <Link href="/contact" className="inline-flex self-start min-h-11 shrink-0 items-center gap-2 rounded-full bg-primary text-primary-foreground px-5 py-3 font-medium text-sm hover:bg-primary/90 transition-colors">
            Get in touch <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
