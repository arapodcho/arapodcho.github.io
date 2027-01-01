# Project Instructions (AGENTS.md)

This repository is an **Astro 7 (AstroPaper v7) + GitHub Pages** blog optimized for publishing AI-generated **HTML, CSS, and JS** alongside Markdown/MDX articles.

## 1. Repository Map

- `astro-paper.config.ts`: Site metadata (`url`, `title`, `description`, `author`, `lang`, `timezone`, socials, features).
- `astro.config.ts`: Astro configuration. Reads `SITE_URL` and `BASE_PATH` env vars during GitHub Pages CI builds.
- `src/content/posts/`: **Canonical post directory** (`**/[^_]*.{md,mdx}`). Never create posts in `src/content/blog/`.
- `public/html/<slug>/index.html`: **Canonical standalone HTML directory**. Files here are copied verbatim to `dist/html/<slug>/index.html` without Astro/Tailwind rewriting.
- `src/components/HtmlBlock.astro`: Scoped inline HTML container for `.mdx` posts (`.not-prose` + `.html-sandbox`).
- `src/components/HtmlFrame.astro`: Full-isolation `<iframe>` viewer with same-origin auto-height, dark-mode sync, and "Open full page" link.
- `src/pages/html/index.astro`: `/html` showcase gallery listing all `html-hybrid` and `html-standalone` posts.
- `scripts/verify-content.mjs`: Content & HTML guardrail script run by `npm run verify`.
- `.agents/skills/publish-html-post/SKILL.md`: Step-by-step publishing workflow skill.

## 2. Frontmatter Schema (`src/content/posts/*.{md,mdx}`)

Defined in `src/content.config.ts`:

```yaml
---
title: "Post Title"                           # required (string)
pubDatetime: 2027-01-01T10:00:00+09:00        # required (ISO 8601 date)
description: "Short SEO summary"              # required (string)
modDatetime: 2027-01-02T12:00:00+09:00        # optional (ISO 8601 date)
author: "Your Name"                           # optional (defaults to site.author)
featured: false                               # optional (boolean)
draft: false                                  # optional (boolean)
tags: ["html", "interactive"]                 # optional (defaults to ["others"])
contentType: "html-hybrid"                    # optional: "article" | "html-hybrid" | "html-standalone"
htmlPage: "html/my-demo/index.html"           # required when contentType is "html-standalone"
htmlHeight: "auto"                            # optional: "auto" or CSS height like "640px"
hideToc: false                                # optional (boolean)
---
```

## 3. Choosing the Publishing Mode

1. **Standard Article (`contentType: "article"`)**: Regular Markdown in `src/content/posts/<slug>.md`.
2. **HTML Hybrid Post (`contentType: "html-hybrid"`)**: Use `src/content/posts/<slug>.mdx` when combining prose with interactive HTML/CSS/JS widgets. Wrap every custom HTML block in `<HtmlBlock>` (imported from `@/components/HtmlBlock.astro`).
3. **Standalone HTML Page (`contentType: "html-standalone"`)**: Use when publishing a complete HTML document (full-page report, dashboard, visualization, custom `<head>`/CSS framework/JS library):
   - Place the complete HTML file at `public/html/<slug>/index.html` (with co-located assets in `public/html/<slug>/`).
   - Create a companion wrapper post at `src/content/posts/<slug>.md` with `contentType: "html-standalone"` and `htmlPage: "html/<slug>/index.html"`.
   - This automatically embeds the page via `<HtmlFrame>` inside the blog post, adds a fullscreen link, registers it on `/html`, and indexes its title/description/notes in Pagefind and RSS.

## 4. HTML / CSS / JS Isolation & Compatibility Rules

- **No global CSS leaks in MDX**: Inside `.mdx` posts, never add unscoped `body`, `html`, `*`, `h1`-`h6`, or `a` selectors. Wrap widgets in `<HtmlBlock>` and scope any `<style>` block to a unique root class or ID (e.g. `.widget-<slug>`).
- **MDX JSX-safe `<style>` and `<script>`**: MDX parses `{...}` inside tags as JavaScript expressions. Always wrap inline CSS in `<style>{`...`}</style>` and inline JS in `<script is:inline data-astro-rerun set:html={`...`} />` (or move complex interactive widgets to a standalone `public/html/<slug>/index.html` page or an `.astro` component).
- **Safe against AstroPaper scripts**: `<HtmlBlock>` applies `.not-prose` and `.html-sandbox`, which disables Tailwind Typography overrides and stops AstroPaper's heading-anchor, code-copy, and image-lightbox scripts from mutating widget DOM.
- **Dark mode compatibility**:
  - In `<HtmlBlock>` (MDX), prefer AstroPaper CSS variables (`var(--background)`, `var(--foreground)`, `var(--accent)`, `var(--muted)`, `var(--border)`) or Tailwind dark utilities (`dark:...`).
  - In `public/html/<slug>/index.html`, style dark mode via `html[data-theme="dark"]` (and optional `@media (prefers-color-scheme: dark)` fallback). `<HtmlFrame>` automatically syncs `data-theme` and sends `window.postMessage({ type: "astro-blog-theme", theme }, "*")`.
- **GitHub Pages subpath safety**: Inside `public/html/<slug>/index.html`, always reference sibling assets with **relative paths** (`./style.css`, `./app.js`, `./data.json`), never root-absolute paths (`/html/...`), so project repositories (`https://<user>.github.io/<repo>/`) work without broken links.
- **Responsive width**: Keep inline widgets fluid (`max-width: 100%`) and wrap wide tables/canvases in horizontally scrollable containers.

## 5. Mandatory Verification Guardrail

Before committing or pushing any content or code change, **always run**:

```bash
npm run verify
```

This runs:
1. `npm run verify:content` — validates frontmatter fields, `htmlPage` target existence, standalone HTML hygiene, and prevents wrong paths.
2. `npm run lint` — ESLint checks across Astro and TypeScript files.
3. `npm run build` — `astro check` (TypeScript + Content Collections schema validation) + `astro build` + `pagefind` search indexing.

Do **not** commit or push if `npm run verify` exits with a non-zero code.
