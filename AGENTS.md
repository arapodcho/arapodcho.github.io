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
category: "engineering"                       # required: "medtech" | "ai" | "engineering" | "advisory" | "etc"
subcategory: "web-interactive"                # recommended: subcategory id from src/data/taxonomy.ts
contentType: "html-hybrid"                    # optional: "article" | "html-hybrid" | "html-standalone"
htmlPage: "html/my-demo/index.html"           # required when contentType is "html-standalone"
htmlHeight: "auto"                            # optional: "auto" or CSS height like "640px"
hideToc: false                                # optional (boolean)
---
```

## 2.5. Canonical 2-Level Category & Hierarchy Workflow (`src/data/taxonomy.ts`)

Every post belongs to one of **5 domains (`category`)** and an optional **subcategory (`subcategory`)** defined in `src/data/taxonomy.ts`:

| `category` | 분야명 (Display Title) | `subcategory` IDs |
| :--- | :--- | :--- |
| `medtech` | 의료기술 · 디지털 헬스 (`MEDTECH`) | `digital-health`, `clinical-ai`, `medtech-trends` |
| `ai` | AI & 지능형 에이전트 (`AI & AGENTS`) | `llm-agents`, `applied-ai`, `ai-research` |
| `engineering` | 소프트웨어 아키텍처 (`ENGINEERING`) | `architecture`, `web-interactive`, `dev-productivity` |
| `advisory` | 기술 자문 & 교육 (`ADVISORY & EDU`) | `tech-consulting`, `education`, `case-studies` |
| `etc` | 인사이트 & 노트 (`INSIGHTS`) | `essays`, `reading-notes`, `logs` |

- **Mandatory authoring step (Before & After writing)**:
  1. **Before writing**: If the user has not already specified the domain, ask them to choose one of the 5 `category` values above.
  2. **After drafting / before publishing**: Recommend the best-fitting `subcategory` from the table above (or offer to add a new subcategory to `src/data/taxonomy.ts` if none fits) and confirm final hierarchy placement with the user.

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
- **Dark mode & Design System consistency (Research & Editorial)**:
  - All pages, `<HtmlBlock>` widgets, and `public/html/<slug>/index.html` standalone pages MUST share the blog's canonical **Research & Editorial** palette and Pretendard typography:
    - **Light (`:root` / `[data-theme="light"]`)**: `--background: #faf9f5`, `--surface: #ffffff`, `--surface-subtle: #f2f0e8`, `--foreground: #18181b`, `--muted-foreground: #52525b`, `--accent: #0f766e`, `--accent-foreground: #ffffff`, `--border: #e4e2d8`.
    - **Dark (`html[data-theme="dark"]`)**: `--background: #0f1419`, `--surface: #161d24`, `--surface-subtle: #1d2630`, `--foreground: #eef2f6`, `--muted-foreground: #94a3b8`, `--accent: #2dd4bf`, `--accent-foreground: #082f2c`, `--border: #26323f`.
  - In `<HtmlBlock>` (MDX), always use these CSS variables (`var(--background)`, `var(--surface)`, `var(--surface-subtle)`, `var(--foreground)`, `var(--accent)`, `var(--accent-foreground)`, `var(--muted-foreground)`, `var(--border)`).
  - In `public/html/<slug>/index.html`, define the same light/dark tokens via `:root` and `html[data-theme="dark"]` and listen to `window.postMessage({ type: "astro-blog-theme", theme }, "*")` (copy from `.agents/skills/publish-html-post/resources/standalone-page.html.template`).
- **Mandatory Color Contrast Rule (WCAG AA >= 4.5:1)**:
  - **Dark/saturated backgrounds MUST use light text** (`#ffffff`, `#eef2f6`, or `var(--accent-foreground)`). Never leave dark `--foreground` / `--text` inherited on a dark or accent-colored button, tab, badge, header, or card.
  - Specifically, whenever a CSS rule sets `background: var(--accent)` (or `background-color: var(--accent)`), it MUST pair `color: var(--accent-foreground)` in the same rule block.
  - Inside `.mdx`, keep interactive labels inside `<button>` / `<a>` on a single line (e.g. `<button ...>Label</button>`) so MDX does not wrap the label in an extra `<p>` tag.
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
