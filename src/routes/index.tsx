import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowUpRight, FileText, Github, Linkedin, Mail } from "lucide-react";
import type { ComponentType } from "react";
import { PageShell, SectionTitle } from "@/components/site/PageShell";
import { Reveal, RevealOnScroll } from "@/components/site/Reveal";
import { SiteLink } from "@/components/site/SiteLink";
import { ProjectCard } from "@/components/site/ProjectCard";
import { CraftCard } from "@/components/site/CraftCard";
import { getPortfolioContent } from "@/lib/content";
import profile from "@/assets/profile.jpg";

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const links: Array<{
  label: string;
  href: string;
  icon: ComponentType<{ className?: string }>;
  newTab?: boolean;
}> = [
  { label: "X", href: "https://x.com/hitendra_03", icon: XIcon, newTab: true },
  { label: "LinkedIn", href: "https://linkedin.com/in/hitendra-s", icon: Linkedin, newTab: true },
  { label: "GitHub", href: "https://github.com/hitendra-3", icon: Github, newTab: true },
  { label: "Email", href: "mailto:shitendra777@gmail.com", icon: Mail },
  { label: "Resume", href: "/Resume_V1.pdf", icon: FileText, newTab: true },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hitendra S — Software Engineer" },
      {
        name: "description",
        content:
          "Software engineer in Bengaluru building AI systems, real-time products, and carefully considered interfaces.",
      },
      { property: "og:title", content: "Hitendra S — Software Engineer" },
      {
        property: "og:description",
        content: "Selected work, writing, and interactive experiments by Hitendra S.",
      },
    ],
  }),
  loader: () => getPortfolioContent(),
  component: Index,
});

function Index() {
  const { projects, notes, craft } = Route.useLoaderData();

  return (
    <PageShell>
      <section className="grid gap-8 sm:grid-cols-[minmax(0,1fr)_160px] sm:items-start sm:gap-10">
        <div className="order-2 flex flex-col items-start sm:order-1">
          <Reveal delay={0.05}>
            <p className="text-sm font-medium text-muted-foreground">
              Software engineer · Bengaluru, India
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="mt-4 max-w-2xl font-sans text-balance text-3xl font-medium leading-tight tracking-[-0.04em] text-foreground sm:text-[2.5rem]">
              Building software that makes complex things feel clear.
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-5 max-w-2xl text-[15px] leading-7 text-muted-foreground">
              I&apos;m a software engineer based in Bengaluru, India, graduating from CMR Institute
              of Technology. I work across AI systems, real-time applications, and carefully crafted
              interfaces, with a focus on engineering discipline and the details that make software
              feel right.
            </p>
          </Reveal>
          <Reveal delay={0.22}>
            <p className="mt-3 max-w-2xl text-[15px] leading-7 text-muted-foreground">
              Recently, I&apos;ve been building medical retrieval systems, a low-latency
              collaborative whiteboard, and LLM-assisted QA tooling. I&apos;m looking for my next
              software or AI engineering role.
            </p>
          </Reveal>
          <Reveal delay={0.28} className="mt-6 flex flex-wrap gap-2">
            {links.map((link) => {
              const Icon = link.icon;
              return (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target={link.newTab ? "_blank" : undefined}
                  rel={link.newTab ? "noreferrer" : undefined}
                  whileHover={{ y: -1 }}
                  transition={{ type: "spring", stiffness: 380, damping: 22 }}
                  className="inline-flex h-9 items-center gap-2 rounded-full border border-border px-3.5 text-sm font-medium text-foreground transition-colors hover:border-primary/30 hover:bg-muted hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Icon className="size-3.5" aria-hidden="true" />
                  {link.label}
                </motion.a>
              );
            })}
          </Reveal>
        </div>
        <Reveal
          delay={0.18}
          className="order-1 flex flex-col items-start gap-3 sm:order-2 sm:items-end"
        >
          <img
            src={profile}
            alt="Hand-drawn portrait illustration of Hitendra S"
            width={160}
            height={160}
            className="size-28 rounded-xl border border-border bg-muted object-cover sm:size-40"
          />
          <span className="inline-flex items-center gap-2 text-xs text-muted-foreground sm:text-right">
            <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
            Open to software &amp; AI roles
          </span>
        </Reveal>
      </section>

      <section className="flex flex-col gap-6 sm:gap-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <SectionTitle>Selected work</SectionTitle>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              A few systems and interfaces I&apos;ve built.
            </p>
          </div>
          <SiteLink
            to="/work"
            className="inline-flex items-center gap-1 text-sm font-medium text-foreground transition-colors hover:text-primary"
          >
            All projects <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </SiteLink>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          {projects.slice(0, 4).map((project, index) => (
            <RevealOnScroll key={project.slug} delay={index * 0.05}>
              <ProjectCard project={project} />
            </RevealOnScroll>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-6 sm:gap-8">
        <div className="flex items-end justify-between gap-3">
          <div>
            <SectionTitle>Notes</SectionTitle>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Ideas from building and learning in public.
            </p>
          </div>
          <SiteLink
            to="/thoughts"
            className="inline-flex items-center gap-1 text-sm font-medium text-foreground transition-colors hover:text-primary"
          >
            All notes <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </SiteLink>
        </div>
        <div className="divide-y divide-border border-y border-border">
          {notes.map((note) => (
            <SiteLink
              key={note.slug}
              to={`/thoughts/${note.slug}`}
              className="group flex flex-col gap-2 py-5 transition-colors hover:text-primary sm:flex-row sm:items-start sm:justify-between sm:gap-8"
            >
              <div>
                <h3 className="font-sans text-base font-medium tracking-tight text-foreground transition-colors group-hover:text-primary">
                  {note.title}
                </h3>
                <p className="mt-1 max-w-2xl text-sm leading-6 text-muted-foreground">
                  {note.summary}
                </p>
              </div>
              <span className="shrink-0 text-xs leading-6 text-muted-foreground">
                {note.date} · {note.read}
              </span>
            </SiteLink>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-6 sm:gap-8">
        <div className="flex items-end justify-between gap-3">
          <div>
            <SectionTitle>Craft</SectionTitle>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Small interactive experiments and tactile details.
            </p>
          </div>
          <SiteLink
            to="/craft"
            className="inline-flex items-center gap-1 text-sm font-medium text-foreground transition-colors hover:text-primary"
          >
            All craft <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </SiteLink>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {craft.map((item, index) => (
            <RevealOnScroll key={item.slug} delay={index * 0.05}>
              <CraftCard item={item} />
            </RevealOnScroll>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-3 border-t border-border pt-8">
        <SectionTitle>Get in touch</SectionTitle>
        <p className="max-w-xl text-[15px] leading-7 text-muted-foreground">
          I&apos;m always glad to talk about thoughtful software, practical AI, and the craft behind
          useful products.
        </p>
        <a
          href="mailto:shitendra777@gmail.com"
          className="mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          Say hello <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </a>
      </section>
    </PageShell>
  );
}
