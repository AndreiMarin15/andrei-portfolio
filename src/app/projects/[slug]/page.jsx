import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { ProjectImage } from "@/components/ProjectImage";
import { PhoneMockup } from "@/components/PhoneMockup";
import { Monogram } from "@/components/Monogram";
import { SliverInteraction } from "@/components/SliverInteraction";
import { projects, projectAnchor, projectPath, isCuratedProject, projectIndexPath, curatedProjectTitles } from "@/lib/data";
import { projectDetails } from "@/lib/project-details";

const sectionLabels = [["problem","The problem"],["contribution","My contribution"],["technical","Technical approach"],["outcome","Result and scope"]];

function getProject(slug) {
  return projects.find(project => projectAnchor(project).slice("project-".length) === slug);
}
export function generateStaticParams() {
  return projects.map(project => ({slug:projectAnchor(project).slice("project-".length)}));
}
export async function generateMetadata({params}) {
  const {slug} = await params;
  const project = getProject(slug);
  return project ? {title:project.title, description:project.summary ?? project.description} : {};
}

const flows = {
  "STEP (Starpay Ticketing and Endorsement Platform)": {
    heading:"From paper request to digital approval",
    caption:"Conceptual process diagram · not a screenshot or internal workflow record.",
    steps:[["Submit","A requester creates a ticket."],["Route","Approvals follow defined roles."],["Track","Status and SLA views show where the ticket stands."]],
  },
  SPACE: {
    heading:"Collect details where they belong",
    caption:"Conceptual process diagram · no company asset information.",
    steps:[["Register","A new asset enters the platform."],["Notify","IT and Finance receive prompts for their respective information."],["Look up","Employees can use a QR code to retrieve asset details."]],
  },
  "Planning Poker": {
    heading:"A shared estimate without premature reveal",
    caption:"Conceptual interaction sequence.",
    steps:[["Join","Team members enter a common room."],["Vote","Everyone submits a separate estimate."],["Reveal","The room sees the results together in real time."]],
  },
};

function ProjectFlow({flow}) {
  return (
    <section className="case-inset" aria-label={flow.heading}>
      <h2 className="section-heading mb-5">{flow.heading}</h2>
      <ol className="case-flow">
        {flow.steps.map(([title,description], index) => (
          <li key={title}>
            <span className="case-ordinal">{String(index+1).padStart(2,"0")}</span>
            <h3 className="text-base font-semibold mt-1">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
          </li>
        ))}
      </ol>
      <p className="mt-4 text-xs text-muted-foreground">{flow.caption}</p>
    </section>
  );
}

export default async function ProjectPage({params}) {
  const {slug} = await params;
  const project = getProject(slug);
  if(!project) notFound();
  const details = projectDetails[project.title];
  const flow = flows[project.title];
  const curated = isCuratedProject(project);
  const group = curated ? curatedProjectTitles.map(title => projects.find(item => item.title === title)).filter(Boolean) : projects.filter(item => !isCuratedProject(item)).sort((a,b) => Number(b.year) - Number(a.year));
  const index = group.indexOf(project);
  const previous = group[index-1];
  const next = group[(index+1)%group.length];
  const shortTitle = project.title.startsWith("STEP (") ? "STEP" : project.title;
  return (
    <article className="portfolio-shell py-8 sm:py-12">
      <Link href={projectIndexPath(project)} className="text-action text-muted-foreground"><ArrowLeft size={16} aria-hidden="true"/> {curated ? "All work" : "Project archive"}</Link>
      <header className="case-header">
        <div>
          <p className="case-meta">{project.role} <span aria-hidden="true">·</span> {project.year}</p>
          <h1 className="display-title mt-3">{shortTitle}</h1>
          {shortTitle!==project.title && <p className="mt-2 text-sm text-muted-foreground">Starpay Ticketing and Endorsement Platform</p>}
          <p className="case-lede">{project.summary ?? project.description}</p>
        </div>
        <div className="case-links">
          {project.github && <a className="text-action" href={project.github} target="_blank" rel="noopener noreferrer">Source code <ArrowUpRight size={15} aria-hidden="true"/></a>}
          {project.download && <a className="text-action" href={project.download} target="_blank" rel="noopener noreferrer">Releases <ArrowUpRight size={15} aria-hidden="true"/></a>}
          {project.deployment && <a className="text-action" href={project.deployment} target="_blank" rel="noopener noreferrer">View project <ArrowUpRight size={15} aria-hidden="true"/></a>}
        </div>
      </header>
      {project.image && <figure className="case-figure">
        <div className={`case-visual ${project.imagePresentation==="phone"?"case-visual-phone":""}`}>
          {project.imagePresentation==="phone" ? <PhoneMockup project={project}/> :
            <ProjectImage project={project} priority sizes="(max-width: 767px) 100vw, 1040px" className="object-contain"/>}
        </div>
        <figcaption className="case-caption">
          {project.imageCaption ?? (project.title==="Sliver" ? "Product illustration · Favorites and A–Z navigation" : project.imageAlt ?? `Project view · ${shortTitle}`)}
        </figcaption>
      </figure>}
      {project.title==="Sliver" && <section className="case-inset case-demo-layout" aria-labelledby="demo-title">
        <div>
          <h2 id="demo-title" className="section-heading">One hand, fewer steps.</h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">The core of Sliver is quick access on a small display. Favorites handle frequent apps; moving along the alphabet rail finds the rest without digging through a full app drawer.</p>
          <p className="mt-3 text-muted-foreground leading-relaxed">The Direct Cover experience is opt-in, so the inner launcher remains a separate choice.</p>
        </div>
        <SliverInteraction />
      </section>}
      {flow && <ProjectFlow flow={flow}/>}
      <div className="case-reading-grid">
        <aside aria-label="Project information" className="case-aside">
          <dl>
            <dt>Role</dt><dd>{project.role}</dd>
            <dt>Year</dt><dd>{project.year}</dd>
            <dt>Tools</dt><dd>{project.technologies.join(" · ")}</dd>
          </dl>
          {project.imageCaption && <p className="pt-4 text-xs text-muted-foreground leading-relaxed">Enterprise project views use fictional data only.</p>}
        </aside>
        <div className="case-body">
          {details ? sectionLabels.map(([key,label]) => (
            <section key={key}>
              <h2>{label}</h2>
              <p>{details[key]}</p>
            </section>
          )) : <section><h2>Project overview</h2><p>{project.description}</p></section>}
        </div>
      </div>
      <footer className="case-footer">
        <div>
          {previous && <Link href={projectPath(previous)} className="text-action"><ArrowLeft size={15} aria-hidden="true"/> {previous.title}</Link>}
        </div>
        <Monogram className="hidden sm:block w-8 h-6 shrink-0 text-muted-foreground"/>
        <Link href={projectPath(next)} className="text-action">Next: {next.title} <ArrowRight size={15} aria-hidden="true"/></Link>
      </footer>
    </article>
  );
}
