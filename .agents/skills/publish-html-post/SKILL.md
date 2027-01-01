---
name: publish-html-post
description: >-
  Use this skill when the user asks to create, convert, or publish an HTML page,
  interactive visualization, web report, or Markdown/MDX blog post to this Astro
  GitHub Pages blog. Handles mode selection, file scaffolding, CSS/dark-mode
  isolation, verification checks, and optional git commit/push.
---

# Publish HTML Post Workflow

Follow these steps in order whenever publishing new content to this blog.

## Step 1: Select Domain (`category`), Mode & Slug

1. **Confirm Domain (`category`) before writing**:
   If the user did not explicitly specify a domain, ask them to pick one from `src/data/taxonomy.ts`:
   - `medtech` (의료기술 · 디지털 헬스): `digital-health`, `clinical-ai`, `medtech-trends`
   - `ai` (AI & 지능형 에이전트): `llm-agents`, `applied-ai`, `ai-research`
   - `engineering` (소프트웨어 아키텍처): `architecture`, `web-interactive`, `dev-productivity`
   - `advisory` (기술 자문 & 교육): `tech-consulting`, `education`, `case-studies`
   - `etc` (인사이트 & 노트): `essays`, `reading-notes`, `logs`

2. **Pick a clean lowercase ASCII kebab-case slug** (e.g. `ai-benchmark-report-2027`) and select the publishing mode:

- **`html-standalone`** (Preferred for complete AI-generated HTML files with their own `<head>`, `<style>`, CSS frameworks, Chart.js/D3/Three.js, or full-page layouts):
  - Standalone HTML: `public/html/<slug>/index.html`
  - Companion post: `src/content/posts/<slug>.md`
- **`html-hybrid`** (Preferred for blog articles with one or more embedded interactive HTML/CSS/JS widgets):
  - MDX post: `src/content/posts/<slug>.mdx` using `<HtmlBlock>` (or `<HtmlFrame>`)
- **`article`** (Standard text/code blog post):
  - Markdown post: `src/content/posts/<slug>.md`

## Step 2: Scaffold Files & Confirm Hierarchy Placement (`subcategory`)

Use the templates in `./resources/` as the starting point:

- Hybrid MDX template: [hybrid-post.mdx.template](./resources/hybrid-post.mdx.template)
- Standalone HTML template: [standalone-page.html.template](./resources/standalone-page.html.template)
- Standalone wrapper post template: [standalone-wrapper.md.template](./resources/standalone-wrapper.md.template)

Ensure:
1. `pubDatetime` uses valid ISO 8601 format with KST offset (e.g. `2027-01-01T10:00:00+09:00`).
2. `title`, `description`, `category`, `subcategory`, `tags`, and `contentType` are set accurately.
3. For `html-standalone`, `htmlPage` is set to `"html/<slug>/index.html"` (no leading slash).
4. **After drafting the content**: Present the recommended `category` → `subcategory` placement in the knowledge hierarchy (or suggest adding a new subcategory to `src/data/taxonomy.ts` if needed) so the user can confirm or adjust where the post appears on `/topics/` and `/categories/<category>/`.

## Step 3: Enforce HTML Isolation, Contrast & Design Consistency

Before verifying, check the generated HTML:

- **Relative assets only**: Inside `public/html/<slug>/index.html`, reference local files with `./...` (never `/...` and never `file://`).
- **Unified Research & Editorial palette**:
  - Light: `--bg: #faf9f5`, `--surface: #ffffff`, `--surface-subtle: #f2f0e8`, `--text: #18181b`, `--muted: #52525b`, `--accent: #0f766e`, `--accent-foreground: #ffffff`, `--border: #e4e2d8`.
  - Dark (`html[data-theme="dark"]`): `--bg: #0f1419`, `--surface: #161d24`, `--surface-subtle: #1d2630`, `--text: #eef2f6`, `--muted: #94a3b8`, `--accent: #2dd4bf`, `--accent-foreground: #082f2c`, `--border: #26323f`.
  - In `<HtmlBlock>` (MDX), use the blog's CSS variables directly (`--background`, `--surface`, `--surface-subtle`, `--foreground`, `--accent`, `--accent-foreground`, `--muted-foreground`, `--border`).
- **Strict text-background contrast (WCAG AA >= 4.5:1)**:
  - Whenever an element (button, active tab, badge, banner, dark card) has a dark or `var(--accent)` background, **always** set `color: var(--accent-foreground)` (or `#ffffff` / `#eef2f6` on dark surfaces) in the same CSS rule. Never render dark/black text on a dark or teal background.
  - Keep `<button>` and `<a>` labels single-line in `.mdx` so MDX does not inject `<p>` tags inside buttons.
- **No global CSS leaks**: In `.mdx`, scope `<style>` rules to a unique wrapper class (e.g. `.demo-<slug>`) and always wrap HTML in `<HtmlBlock>`.
- **MDX syntax safety**: Inside `.mdx`, wrap inline `<style>` body in `{`...`}` and inline `<script>` body via `<script is:inline data-astro-rerun set:html={`...`} />` so MDX's JSX parser does not fail on curly braces.
- **Mobile safe**: Include `<meta name="viewport" content="width=device-width, initial-scale=1" />` in standalone HTML and avoid fixed horizontal overflow.

## Step 4: Run Mandatory Verification Guardrail

Run the full verification pipeline from the repository root:

```bash
npm run verify
```

Confirm all three stages pass with exit code `0`:
1. `verify:content` (frontmatter, `htmlPage` links, standalone HTML checks)
2. `lint` (ESLint)
3. `build` (`astro check` + `astro build` + `pagefind`)

If any check fails, fix every reported error and re-run `npm run verify` until clean.

## Step 5: Summarize & Publish (When Requested)

1. Check `git status` to verify only intended files were added or modified.
2. Share the local preview routes (`/posts/<slug>/` and, if standalone, `/html/<slug>/index.html`).
3. Only commit and push (`git add`, `git commit`, `git push`) when the user asks to commit/deploy and a Git remote is configured.
