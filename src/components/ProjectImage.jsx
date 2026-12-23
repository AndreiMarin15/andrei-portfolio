import Image from "next/image";
import { cn } from "@/lib/utils";

// Theme is determined by CSS, so first paint and theme toggles require no hydration.
export function ProjectImage({ project, className, ...props }) {
  const alt = project.imageAlt ?? `Screenshot of ${project.title}`;
  return (
    <>
      <Image src={project.image} alt={alt} fill className={cn(className, project.lightImage && "hidden dark:block")} {...props} />
      {project.lightImage && <Image src={project.lightImage} alt={alt} fill className={cn(className, "block dark:hidden")} {...props} />}
    </>
  );
}
