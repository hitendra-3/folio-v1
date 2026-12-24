import { createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Content } from "v0-cms/react";
import { PageShell } from "@/components/site/PageShell";
import { Reveal, RevealOnScroll } from "@/components/site/Reveal";
import { SiteLink } from "@/components/site/SiteLink";
import { getNotes, type Note } from "@/lib/content";

type NoteRouteData = { note: Note };

export const Route = createFileRoute("/thoughts/$slug")({
  head: ({ loaderData }) => {
    const note = (loaderData as unknown as NoteRouteData | undefined)?.note;
    const title = note ? `${note.title} — Hitendra S` : "Note — Hitendra S";
    const description = note?.summary ?? "A note from Hitendra S's portfolio.";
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
    const notes = await getNotes();
    const note = notes.find((entry) => entry.slug === params.slug);
    if (!note) throw notFound();
    return { note };
  },
  component: ThoughtDetail,
});

function ThoughtDetail() {
  const { note } = Route.useLoaderData() as unknown as NoteRouteData;

  return (
    <PageShell scrollLabel={note.title} showScrollLoader>
      <article className="flex flex-col gap-7 sm:gap-9">
        <header className="flex flex-col gap-4">
          <Reveal delay={0.05}>
            <SiteLink
              to="/thoughts"
              className="inline-flex w-fit items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" /> Notes
            </SiteLink>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="max-w-3xl font-sans text-3xl font-medium leading-tight tracking-[-0.04em] text-foreground sm:text-[2.5rem]">
              {note.title}
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
              <span>
                {note.date} · {note.read}
              </span>
              {note.mediumUrl && (
                <a
                  href={note.mediumUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-foreground transition-colors hover:text-primary"
                >
                  Read on Medium <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="max-w-2xl text-[15px] leading-7 text-muted-foreground">{note.summary}</p>
          </Reveal>
        </header>
        <RevealOnScroll>
          <Content markdown={note.body} className="v0-cms-content" />
        </RevealOnScroll>
      </article>
    </PageShell>
  );
}
