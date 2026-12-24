import { ArrowUpRight } from "lucide-react";
import { SiteLink } from "./SiteLink";
import type { Project } from "@/lib/content";
import { useSound } from "@/lib/sound";

export function ProjectCard({ project }: { project: Project }) {
  const { play } = useSound();

  return (
    <SiteLink
      to={`/work/${project.slug}`}
      aria-label={`View ${project.title} project details`}
      onMouseEnter={() => play("hover")}
      onClick={() => play("click")}
      className="group block h-full overflow-hidden rounded-lg border border-border bg-card transition-colors hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <div className="aspect-[16/10] overflow-hidden bg-muted">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} project preview illustration`}
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.025]"
          />
        ) : (
          <div className="flex size-full items-center justify-center bg-muted text-sm text-muted-foreground">
            {project.title}
          </div>
        )}
      </div>
      <div className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs leading-5 text-muted-foreground">
              {project.kind} <span aria-hidden="true">·</span> {project.year}
            </p>
            <h3 className="mt-1 font-sans text-lg font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary">
              {project.title}
            </h3>
          </div>
          <ArrowUpRight
            className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
            aria-hidden="true"
          />
        </div>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted-foreground">
          {project.summary}
        </p>
        <div className="mt-4 flex flex-wrap gap-2" aria-label="Technology stack">
          {project.stack.slice(0, 3).map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-border px-2.5 py-1 font-mono text-xs text-muted-foreground"
            >
              {technology}
            </span>
          ))}
        </div>
      </div>
    </SiteLink>
  );
}
