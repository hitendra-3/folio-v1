import { createCms } from "v0-cms";
import { createServerFn } from "@tanstack/react-start";
import config from "../../v0-cms.config";

const cms = createCms({ config });

type Publishable = {
  status: "draft" | "published";
  order: number;
};

type ProjectFields = Publishable & {
  title: string;
  kind: string;
  year: string;
  summary: string;
  role: string;
  stack: string[];
  image?: string;
  githubUrl?: string;
  demoUrl?: string;
};

type NoteFields = Publishable & {
  title: string;
  summary: string;
  date: string;
  read: string;
  mediumUrl?: string;
};

type CraftFields = Publishable & {
  title: string;
  date: string;
  interaction: string;
  note: string;
  howItWorks: string[];
};

type CmsEntry<T> = {
  slug: string;
  title: string;
  body: string;
  data: T;
};

type PublishedEntry<T> = T & {
  slug: string;
  body: string;
};

export type Project = PublishedEntry<ProjectFields>;
export type Note = PublishedEntry<NoteFields>;
export type CraftItem = PublishedEntry<CraftFields>;

function publishedEntries<T extends Publishable & { title: string }>(
  source: unknown,
): PublishedEntry<T>[] {
  const entries = source as CmsEntry<T>[];

  return entries
    .filter((entry) => entry.data.status === "published")
    .sort((a, b) => a.data.order - b.data.order)
    .map(({ slug, title, body, data }) => ({ ...data, slug, title, body }));
}

async function readProjects() {
  return publishedEntries<ProjectFields>(await cms.getEntries("projects"));
}

async function readNotes() {
  return publishedEntries<NoteFields>(await cms.getEntries("thoughts"));
}

async function readCraftItems() {
  return publishedEntries<CraftFields>(await cms.getEntries("craft"));
}

export const getPortfolioContent = createServerFn({ method: "GET" }).handler(async () => {
  const [projects, notes, craft] = await Promise.all([
    readProjects(),
    readNotes(),
    readCraftItems(),
  ]);

  return { projects, notes, craft };
});

export const getProjects = createServerFn({ method: "GET" }).handler(readProjects);
export const getNotes = createServerFn({ method: "GET" }).handler(readNotes);
export const getCraftItems = createServerFn({ method: "GET" }).handler(readCraftItems);
