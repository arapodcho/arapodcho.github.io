import { defineCollection, type SchemaContext } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";
import config from "@/config";
import { CATEGORY_IDS } from "@/data/taxonomy";

export const BLOG_PATH = "src/content/posts";
export const BLOG_PATH_EN = "src/content/posts-en";

const postSchema = ({ image }: SchemaContext) =>
  z.object({
    author: z.string().default(config.site.author),
    pubDatetime: z.date(),
    modDatetime: z.date().optional().nullable(),
    title: z.string(),
    featured: z.boolean().optional(),
    draft: z.boolean().optional(),
    // Canonical 2-level taxonomy hierarchy (defined in src/data/taxonomy.ts)
    category: z.enum(CATEGORY_IDS).default("practice-notes"),
    subcategory: z.string().optional(),
    tags: z.array(z.string()).default(["others"]),
    ogImage: image().or(z.string()).optional(),
    description: z.string(),
    // Unified visual-guide harness fields:
    summary: z.array(z.string()).optional(),
    audience: z.string().optional(),
    readingTime: z.string().optional(),
    series: z.string().optional(),
    seriesTitle: z.string().optional(),
    seriesOrder: z.number().int().positive().optional(),
    canonicalURL: z.string().optional(),
    hideEditPost: z.boolean().optional(),
    hideToc: z.boolean().optional(),
    // Hybrid HTML publishing fields:
    contentType: z
      .enum(["article", "html-hybrid", "html-standalone"])
      .default("article"),
    htmlPage: z.string().optional(),
    htmlHeight: z.string().optional(),
    timezone: z
      .string()
      .optional()
      .transform(tz => tz || undefined),
  });

const pageSchema = z.object({
  title: z.string(),
  description: z.string().optional(),
  ogImage: z.string().optional(),
  canonicalURL: z.string().optional(),
});

const posts = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: `./${BLOG_PATH}` }),
  schema: postSchema,
});

const postsEn = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: `./${BLOG_PATH_EN}` }),
  schema: postSchema,
});

const pages = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/pages" }),
  schema: pageSchema,
});

const pagesEn = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/pages-en" }),
  schema: pageSchema,
});

export const collections = { posts, postsEn, pages, pagesEn };
