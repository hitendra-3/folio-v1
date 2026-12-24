import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { Reveal } from "@/components/site/Reveal";
import { SiteLink } from "@/components/site/SiteLink";
import { getNotes } from "@/lib/content";
import { ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/thoughts/")({
  head: () => ({
    meta: [
      { title: "Notes — Hitendra S" },
      {
        name: "description",
        content:
          "Writing on software engineering, system design, AI, and interface craft by Hitendra S.",
      },
      { property: "og:title", content: "Notes — Hitendra S" },
      {
        property: "og:description",
        content:
          "Writing on software engineering, system design, AI, and interface craft by Hitendra S.",
      },
    ],
  }),
  loader: () => getNotes(),
  component: ThoughtsIndex,
});

function ThoughtsIndex() {
  const notes = Route.useLoaderData();

  return (
    <PageShell scrollLabel="Notes">
      <section className="flex flex-col gap-3">
        <Reveal delay={0.05}>
          <p className="text-sm font-medium text-muted-foreground">Writing &amp; reflection</p>
          <h1 className="mt-2 font-sans text-3xl font-medium tracking-[-0.04em] text-foreground sm:text-[2.5rem]">
            Notes
          </h1>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="max-w-2xl text-[15px] leading-7 text-muted-foreground">
            Ideas and practical lessons from building software, working with real-time systems, and
            exploring applied AI.
          </p>
        </Reveal>
      </section>

      <section aria-label="Articles" className="divide-y divide-border border-y border-border">
        {notes.map((note) => (
          <SiteLink
            key={note.slug}
            to={`/thoughts/${note.slug}`}
            className="group flex flex-col gap-2 py-5 transition-colors sm:flex-row sm:items-start sm:justify-between sm:gap-8"
          >
            <div>
              <h2 className="font-sans text-base font-medium tracking-tight text-foreground transition-colors group-hover:text-primary">
                {note.title}
              </h2>
              <p className="mt-1 max-w-2xl text-sm leading-6 text-muted-foreground">
                {note.summary}
              </p>
            </div>
            <span className="flex shrink-0 items-center gap-1 text-xs leading-6 text-muted-foreground transition-colors group-hover:text-primary">
              {note.date} · {note.read} <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </span>
          </SiteLink>
        ))}
      </section>
    </PageShell>
  );
}
