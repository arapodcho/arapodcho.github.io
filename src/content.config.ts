import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";
import config from "@/config";
import { CATEGORY_IDS } from "@/data/taxonomy";

export const BLOG_PATH = "src/content/posts";

const posts = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: `./${BLOG_PATH}` }),
  schema: ({ image }) =>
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
      // - "article": standard Markdown/MDX post
      // - "html-hybrid": MDX post embedding isolated <HtmlBlock> / <HtmlFrame> widgets
      // - "html-standalone": companion post wrapping a full standalone HTML file in public/html/
      contentType: z
        .enum(["article", "html-hybrid", "html-standalone"])
        .default("article"),
      // Path relative to `public/`, e.g. "html/interactive-chart/index.html"
      htmlPage: z.string().optional(),
      // Explicit CSS height (e.g. "640px") or "auto" for same-origin height fitting
      htmlHeight: z.string().optional(),
      // An empty value means "not set", so the site timezone applies.
      timezone: z
        .string()
        .optional()
        .transform(tz => tz || undefined),
    }),
});

const pages = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/pages" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    ogImage: z.string().optional(),
    canonicalURL: z.string().optional(),
  }),
});

export const collections = { posts, pages };
