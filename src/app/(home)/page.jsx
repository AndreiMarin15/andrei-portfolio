import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download, Github, Linkedin, Mail, FileText } from "lucide-react";

import { InterfaceStudy } from "@/components/InterfaceStudy";
import { FeaturedPreview } from "@/components/FeaturedPreview";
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
      <section className="relative isolate px-6 pt-28 pb-12 sm:pt-36 sm:pb-16 lg:px-8">
        <div className="mx-auto max-w-5xl grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,300px)] lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="min-w-0">
            <div className="flex items-center gap-3">
              <div className="relative size-11 shrink-0 rounded-full ring-1 ring-border overflow-hidden">
                <Image src={personalInfo.image} alt="Andrei Marin" fill priority sizes="44px" className="object-cover brightness-110" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">Andrei Marin</p>
                <p className="text-xs text-muted-foreground mt-0.5">Software Engineer II · Philippines</p>
              </div>
            </div>
            <h1 className="mt-5 text-4xl font-semibold tracking-[-0.045em] leading-[1.1] text-foreground sm:text-5xl lg:text-6xl text-balance">
              Frontend craft.<br className="hidden lg:block" /> <span className="text-primary">Native iOS.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              A product-minded software engineer crafting web interfaces with React and Next.js, and native iOS experiences with Swift, SwiftUI and UIKit.
              At <a href="https://starpay.com.ph" target="_blank" rel="noopener noreferrer" className="font-medium text-foreground underline decoration-border underline-offset-4 hover:text-primary">Starpay</a>, I ship fintech experiences across mobile and full-stack systems. Outside work, I create open-source products like Sliver.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link href="#selected-work" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors">
                Explore my work <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              <a href="/assets/files/Andrei_Marin_Resume.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm font-medium text-foreground hover:bg-secondary transition-colors">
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
          <InterfaceStudy />
        </div>
      </section>

      <FeaturedPreview />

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
