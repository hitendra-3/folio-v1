import { createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ComponentType } from "react";
import { PageShell } from "@/components/site/PageShell";
import { Reveal, RevealOnScroll } from "@/components/site/Reveal";
import { SiteLink } from "@/components/site/SiteLink";
import { getCraftItems, type CraftItem } from "@/lib/content";

type CraftRouteData = { item: CraftItem; items: CraftItem[] };
import {
  PrismLightWeaver,
  NodePlucker,
  GravitationalVortex,
  AcousticWaveform,
  KineticCompass,
  PixelRain,
} from "./craft.index";

const componentsMap: Record<string, ComponentType> = {
  "prism-light-weaver": PrismLightWeaver,
  "node-plucker": NodePlucker,
  "gravitational-vortex": GravitationalVortex,
  "acoustic-waveform": AcousticWaveform,
  "kinetic-compass": KineticCompass,
  "pixel-rain": PixelRain,
};

export const Route = createFileRoute("/craft/$slug")({
  head: ({ loaderData }) => {
    const item = (loaderData as unknown as CraftRouteData | undefined)?.item;
    const title = item ? `${item.title} — Craft — Hitendra S` : "Craft — Hitendra S";
    const description = item?.note ?? "Interactive experiment from Hitendra S's portfolio.";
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
    const items = await getCraftItems();
    const item = items.find((entry) => entry.slug === params.slug);
    if (!item) throw notFound();
    return { item, items };
  },
  component: CraftDetail,
});

function CraftDetail() {
  const { item, items } = Route.useLoaderData() as unknown as CraftRouteData;
  const Component = componentsMap[item.slug];
  const currentIndex = items.findIndex((entry) => entry.slug === item.slug);
  const previousItem = currentIndex > 0 ? items[currentIndex - 1] : null;
  const nextItem = currentIndex < items.length - 1 ? items[currentIndex + 1] : null;

  return (
    <PageShell scrollLabel={item.title} showScrollLoader>
      <article className="flex flex-col gap-8 sm:gap-10">
        <header className="flex flex-col gap-5">
          <Reveal delay={0.05}>
            <SiteLink
              to="/craft"
              className="inline-flex w-fit items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" /> Craft
            </SiteLink>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="font-sans text-3xl font-medium leading-tight tracking-[-0.04em] text-foreground sm:text-[2.5rem]">
              {item.title}
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="flex flex-wrap gap-x-8 gap-y-3 border-y border-border py-4 text-sm">
              <div>
                <span className="block text-xs text-muted-foreground">Released</span>
                <span className="mt-1 block font-medium text-foreground">{item.date}</span>
              </div>
              <div>
                <span className="block text-xs text-muted-foreground">Interaction</span>
                <span className="mt-1 block font-medium text-foreground">{item.interaction}</span>
              </div>
            </div>
          </Reveal>
        </header>

        <Reveal delay={0.22}>
          <section
            aria-label={`${item.title} interactive demo`}
            className="overflow-hidden rounded-xl border border-border bg-card p-4 sm:p-6"
          >
            {Component ? (
              <Component />
            ) : (
              <p className="py-10 text-center text-sm text-muted-foreground">
                This experiment is not available.
              </p>
            )}
          </section>
        </Reveal>

        <section className="flex flex-col gap-4">
          <RevealOnScroll>
            <h2 className="font-sans text-lg font-semibold tracking-tight text-foreground">
              How it works
            </h2>
          </RevealOnScroll>
          <RevealOnScroll delay={0.05}>
            <p className="max-w-3xl text-[15px] leading-7 text-muted-foreground">{item.note}</p>
          </RevealOnScroll>
          {item.howItWorks.map((paragraph, index) => (
            <RevealOnScroll key={`${item.slug}-${index}`} delay={0.1 + index * 0.04}>
              <p className="max-w-3xl text-[15px] leading-7 text-muted-foreground">{paragraph}</p>
            </RevealOnScroll>
          ))}
        </section>

        <footer className="flex items-center justify-between gap-4 border-t border-border pt-6">
          {previousItem ? (
            <SiteLink
              to={`/craft/${previousItem.slug}`}
              className="group inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              <ArrowLeft
                className="size-3.5 transition-transform group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              {previousItem.title}
            </SiteLink>
          ) : (
            <span />
          )}
          {nextItem ? (
            <SiteLink
              to={`/craft/${nextItem.slug}`}
              className="group inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {nextItem.title}
              <ArrowRight
                className="size-3.5 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </SiteLink>
          ) : (
            <SiteLink
              to="/craft"
              className="group inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              All craft <ArrowRight className="size-3.5" aria-hidden="true" />
            </SiteLink>
          )}
        </footer>
      </article>
    </PageShell>
  );
}
