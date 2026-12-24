import { ArrowUpRight, Layers, Orbit } from "lucide-react";
import type { ComponentType } from "react";
import { SiteLink } from "./SiteLink";
import type { CraftItem } from "@/lib/content";
import { useSound } from "@/lib/sound";

const icons: Record<string, ComponentType<{ className?: string }>> = {
  "prism-light-weaver": Layers,
  "gravitational-vortex": Orbit,
};

type CraftCardProps = {
  item: CraftItem;
  hoveredSlug?: string | null;
  setHoveredSlug?: (slug: string | null) => void;
};

export function CraftCard({ item, hoveredSlug, setHoveredSlug }: CraftCardProps) {
  const { play } = useSound();
  const Icon = icons[item.slug] ?? Orbit;

  return (
    <SiteLink
      to={`/craft/${item.slug}`}
      onMouseEnter={() => {
        setHoveredSlug?.(item.slug);
        play("hover");
      }}
      onMouseLeave={() => setHoveredSlug?.(null)}
      onClick={() => play("click")}
      className={`group flex h-full gap-4 rounded-lg border border-border p-4 transition-colors hover:border-primary/30 hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${hoveredSlug && hoveredSlug !== item.slug ? "opacity-70" : "opacity-100"}`}
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-muted text-primary">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-start justify-between gap-3">
          <span>
            <span className="block font-sans text-base font-medium tracking-tight text-foreground transition-colors group-hover:text-primary">
              {item.title}
            </span>
            <span className="mt-1 block text-xs text-muted-foreground">
              {item.date} · {item.interaction}
            </span>
          </span>
          <ArrowUpRight
            className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
            aria-hidden="true"
          />
        </span>
        <span className="mt-3 block text-sm leading-6 text-muted-foreground">{item.note}</span>
      </span>
    </SiteLink>
  );
}
