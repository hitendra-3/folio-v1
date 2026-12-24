import { createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { Content } from "v0-cms/react";
import { PageShell } from "@/components/site/PageShell";
import { Reveal, RevealOnScroll } from "@/components/site/Reveal";
import { SiteLink } from "@/components/site/SiteLink";
import { getProjects, type Project } from "@/lib/content";

type WorkRouteData = { project: Project; nextProject: Project | null };

export const Route = createFileRoute("/work/$slug")({
  head: ({ loaderData }) => {
    const project = (loaderData as unknown as WorkRouteData | undefined)?.project;
    const title = project ? `${project.title} — Hitendra S` : "Project — Hitendra S";
    const description = project?.summary ?? "Project detail from Hitendra S's portfolio.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
      ],
    };
  },
  loader: async ({ params }) => {
    const projects = await getProjects();
    const currentIndex = projects.findIndex((project) => project.slug === params.slug);
    if (currentIndex < 0) throw notFound();
    return { project: projects[currentIndex], nextProject: projects[currentIndex + 1] ?? null };
  },
  component: ProjectDetail,
});

function ProjectDetail() {
  const { project, nextProject } = Route.useLoaderData() as unknown as WorkRouteData;

  return (
    <PageShell scrollLabel={project.title} showScrollLoader>
      <article className="flex flex-col gap-8 sm:gap-10">
        <header className="flex flex-col gap-5">
          <Reveal delay={0.05}>
            <SiteLink
              to="/work"
              className="inline-flex w-fit items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" /> Work
            </SiteLink>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  {project.kind} · {project.year}
                </p>
                <h1 className="mt-2 font-sans text-3xl font-medium leading-tight tracking-[-0.04em] text-foreground sm:text-[2.5rem]">
                  {project.title}
                </h1>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-9 items-center gap-2 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    Visit project <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-9 items-center gap-2 rounded-full border border-border px-3.5 text-sm font-medium text-foreground transition-colors hover:border-primary/30 hover:text-primary"
                  >
                    <Github className="size-3.5" aria-hidden="true" /> GitHub
                  </a>
                )}
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="max-w-3xl text-[15px] leading-7 text-muted-foreground">
              {project.summary}
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="flex flex-wrap gap-x-8 gap-y-3 border-y border-border py-4 text-sm">
              <div>
                <span className="block text-xs text-muted-foreground">Role</span>
                <span className="mt-1 block font-medium text-foreground">{project.role}</span>
              </div>
              <div>
                <span className="block text-xs text-muted-foreground">Type</span>
                <span className="mt-1 block font-medium text-foreground">{project.kind}</span>
              </div>
              <div>
                <span className="block text-xs text-muted-foreground">Year</span>
                <span className="mt-1 block font-medium text-foreground">{project.year}</span>
              </div>
            </div>
          </Reveal>
        </header>

        {project.image && (
          <Reveal delay={0.24}>
            <figure className="overflow-hidden rounded-xl border border-border bg-muted">
              <img
                src={project.image}
                alt={`${project.title} project preview illustration`}
                className="aspect-[16/9] w-full object-cover"
              />
            </figure>
          </Reveal>
        )}

        <RevealOnScroll>
          <Content markdown={project.body} className="v0-cms-content" />
        </RevealOnScroll>

        <section className="border-t border-border pt-6">
          <h2 className="font-sans text-sm font-semibold tracking-tight text-foreground">
            Technologies
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.stack.map((technology) => (
              <span
                key={technology}
                className="rounded-full bg-muted px-3 py-1.5 font-mono text-xs text-muted-foreground"
              >
                {technology}
              </span>
            ))}
          </div>
        </section>
      </article>

      <section className="border-t border-border pt-6">
        {nextProject ? (
          <SiteLink
            to={`/work/${nextProject.slug}`}
            className="group flex items-center justify-between gap-4 py-2"
            preload="intent"
          >
            <span>
              <span className="block text-xs text-muted-foreground">Next project</span>
              <span className="mt-1 block font-sans text-xl font-medium tracking-tight text-foreground transition-colors group-hover:text-primary sm:text-2xl">
                {nextProject.title}
              </span>
            </span>
            <ArrowRight
              className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary"
              aria-hidden="true"
            />
          </SiteLink>
        ) : (
          <SiteLink to="/work" className="group flex items-center justify-between gap-4 py-2">
            <span>
              <span className="block text-xs text-muted-foreground">Back to</span>
              <span className="mt-1 block font-sans text-xl font-medium tracking-tight text-foreground transition-colors group-hover:text-primary sm:text-2xl">
                All projects
              </span>
            </span>
            <ArrowRight
              className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary"
              aria-hidden="true"
            />
          </SiteLink>
        )}
      </section>
    </PageShell>
  );
}
