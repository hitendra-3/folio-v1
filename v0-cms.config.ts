import { z } from "zod";
import { defineCollection, defineConfig, fields, type StandardSchemaV1 } from "v0-cms/config";

const cmsSchema = (schema: unknown) => schema as StandardSchemaV1;
const publishStatus = z.enum(["draft", "published"]).default("published");
const order = z.number().int().min(0).default(0);

export default defineConfig({
  collections: {
    projects: defineCollection({
      label: "Projects",
      schema: cmsSchema(
        z.object({
          title: fields.text(),
          kind: fields.text(),
          year: fields.text(),
          summary: fields.textarea(),
          role: fields.text(),
          stack: fields.tags(),
          image: fields.image().optional(),
          githubUrl: fields.url().optional(),
          demoUrl: fields.url().optional(),
          status: publishStatus,
          order,
        }),
      ),
    }),
    thoughts: defineCollection({
      label: "Notes",
      schema: cmsSchema(
        z.object({
          title: fields.text(),
          summary: fields.textarea(),
          date: fields.text(),
          read: fields.text(),
          mediumUrl: fields.url().optional(),
          status: publishStatus,
          order,
        }),
      ),
    }),
    craft: defineCollection({
      label: "Craft",
      schema: cmsSchema(
        z.object({
          title: fields.text(),
          date: fields.text(),
          interaction: fields.text(),
          note: fields.textarea(),
          howItWorks: z.array(z.string()),
          status: publishStatus,
          order,
        }),
      ),
    }),
  },
});
