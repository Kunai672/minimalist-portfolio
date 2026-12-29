import Link from "next/link";
import type { Project } from "@/data/portfolio";
import { ProjectArtwork } from "./ProjectArtwork";

export function ProjectTile({ project }: { project: Project }) {
  return (
    <Link href={`/work/${project.slug}`} className="group block">
      <div className="relative isolate aspect-square w-full overflow-hidden rounded-3xl ring-1 ring-foreground/10">
        <div className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.02]">
          <ProjectArtwork project={project} showLabels={false} large className="absolute inset-0 h-full w-full" />
          <div aria-hidden="true" className="absolute inset-0 bg-forest-deep/10" />
        </div>
      </div>
      <h2 className="text-foreground mt-5 text-2xl tracking-tight md:text-[28px]">
        {project.client}
      </h2>
    </Link>
  );
}

export function ProjectSlide({
  project,
  line,
}: {
  project: Project;
  line: string;
}) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group w-[85vw] shrink-0 snap-start md:w-[min(46rem,70vw)]"
    >
      <div className="bg-surface relative aspect-[16/10] overflow-hidden rounded-3xl">
        <ProjectArtwork
          project={project}
          showLabels={false}
          large
          className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.02]"
        />
      </div>
      <p className="text-foreground mt-5 max-w-xl pr-6 text-base leading-snug md:text-lg">
        {project.client}. {line}
      </p>
    </Link>
  );
}
