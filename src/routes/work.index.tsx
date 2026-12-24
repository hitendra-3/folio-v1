import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { Reveal, RevealOnScroll } from "@/components/site/Reveal";
import { ProjectCard } from "@/components/site/ProjectCard";
import { getProjects } from "@/lib/content";

export const Route = createFileRoute("/work/")({
  head: () => ({
    meta: [
      { title: "Work — Hitendra S" },
      {
        name: "description",
        content:
          "Selected software engineering projects in AI, real-time collaboration, and interface design by Hitendra S.",
      },
      { property: "og:title", content: "Work — Hitendra S" },
      {
        property: "og:description",
        content:
          "Selected software engineering projects in AI, real-time collaboration, and interface design by Hitendra S.",
      },
    ],
  }),
  loader: () => getProjects(),
  component: WorkIndex,
});

function WorkIndex() {
  const projects = Route.useLoaderData();

  return (
    <PageShell scrollLabel="Work">
      <section className="flex flex-col gap-3">
        <Reveal delay={0.05}>
          <p className="text-sm font-medium text-muted-foreground">Selected projects</p>
          <h1 className="mt-2 font-sans text-3xl font-medium tracking-[-0.04em] text-foreground sm:text-[2.5rem]">
            Work
          </h1>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="max-w-2xl text-[15px] leading-7 text-muted-foreground">
            Software, systems, and experiments shaped by a focus on reliability, speed, and clear
            interaction.
          </p>
        </Reveal>
      </section>

      <section
        aria-label="Project gallery"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5"
      >
        {projects.map((project, index) => (
          <RevealOnScroll key={project.slug} delay={index * 0.04}>
            <ProjectCard project={project} />
          </RevealOnScroll>
        ))}
      </section>
    </PageShell>
  );
}
