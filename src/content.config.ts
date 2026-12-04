import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date().optional(),
    published: z.boolean().default(true),
    featured: z.number().optional(),
    url: z.string().optional(),
    repository: z.string().optional(),
    media: z.string().optional(),
    paper: z.string().optional(),
  }),
});

export const collections = { projects };
