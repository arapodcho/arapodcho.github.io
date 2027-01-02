---
name: publish-html-post
description: >-
  Use this skill when the user asks to create, convert, or publish an HTML page,
  interactive visualization, web report, visual guide, or Markdown/MDX blog post
  to this Astro GitHub Pages blog. Handles domain/series placement, unified
  visual-guide tone, privacy/sanitization checks, CSS/dark-mode isolation,
  verification checks, and optional git commit/push.
---

# Publish Visual Guide & HTML Post Workflow

Follow these steps in order whenever authoring or publishing content to this blog.
For the 18-post HITL lecture-material migration queue, consult [content-roadmap.md](./resources/content-roadmap.md).

## Step 1: Select Domain (`category`), Subcategory, Series & Mode

1. **Confirm Domain (`category`) & Subcategory (`subcategory`) before writing (Both Strictly Required)**:
   Pick from the canonical 4-domain × 15-subcategory hierarchy in `src/data/taxonomy.ts`:
   - `healthcare` (의료 산업 · 병원 IT & 규제): `industry-biz`, `hospital-it-data`, `devices-regulation`
   - `medical-ai` (의료 AI & 병원 AX): `vision-deep-learning`, `clinical-ai-cases`, `medical-llm-basics`, `hospital-ax`
   - `tech-dev` (기술 및 개발): `llm-foundations`, `rag-knowledge`, `agent-protocols`, `computer-vision`, `software-dev`
   - `practice-notes` (실무 가이드 · 커리어 & 레퍼런스): `dev-career`, `glossary-refs`, `insights`
   - Both `category` and `subcategory` are enforced by `verify:content` so the persistent left panel (`HierarchySidebar.astro`), `/topics/`, and `/categories/` automatically place every new post cleanly without orphans. If any subcategory grows past ~10–12 posts, propose splitting or adding a new subcategory in `src/data/taxonomy.ts`.

2. **Decide whether to split into a series**:
   - If the topic exceeds ~10–12 minutes of reading or covers 3+ distinct conceptual pillars, split it into multiple linked posts.
   - Assign the same kebab-case `series` ID and `seriesTitle` across all parts, plus a unique positive integer `seriesOrder` (`1`, `2`, `3`, ...). `SeriesNav.astro` automatically renders the top progress badge and bottom full series links + prev/next navigation.

3. **Pick a lowercase ASCII kebab-case slug and publishing mode**:
   - **`html-hybrid`** *(Default for visual guides)*: `src/content/posts/<slug>.mdx` combining concise prose with `<HtmlBlock>` KPI cards, inline SVG diagrams, and interactive comparison/step widgets.
   - **`html-standalone`** *(For full-page interactive apps/reports such as searchable glossaries or simulators)*: `public/html/<slug>/index.html` + companion wrapper `src/content/posts/<slug>.md`.
   - **`article`** *(Text/table/code-focused guide)*: `src/content/posts/<slug>.md`.

## Step 2: Apply the 4-Part Visual-Guide Blueprint & Unified Tone

Start from the templates in `./resources/`:
- Visual-guide Hybrid MDX template: [hybrid-post.mdx.template](./resources/hybrid-post.mdx.template)
- Standalone HTML template: [standalone-page.html.template](./resources/standalone-page.html.template)
- Standalone wrapper post template: [standalone-wrapper.md.template](./resources/standalone-wrapper.md.template)

Check every draft against these requirements:
1. **Title & Frontmatter (SEO 포함)**: Clear, unique Korean title (10–80 chars), valid `pubDatetime` (ISO 8601 KST, e.g. `2027-01-01T10:00:00+09:00`), unique `description` (30–200 chars), `category`, `subcategory`, `tags`, `contentType`, and (for series) `series` / `seriesTitle` / `seriesOrder`. `canonicalURL`, `og:type="article"`, `og:locale`, and `BlogPosting` JSON-LD are generated automatically by `Layout.astro` / `PostLayout.astro` (only override `canonicalURL` in frontmatter when cross-posting from an external URL).
2. **Top Executive Summary (`summary`)**: Provide 3–4 crisp takeaways in the `summary` array (rendered automatically by `SummaryBox.astro`), plus `audience` and `readingTime`.
3. **Blog Writing DO / DON'T & Interactive Graphic-First Body**:
   - **DO**: Write as a single author addressing a broad adult audience (college level and above) in clear, natural `~합니다 / ~입니다` prose; start directly with the topic; use everyday analogies and concrete numbers; avoid 4+ consecutive prose paragraphs without a visual break; include **at least 1 genuinely interactive `<HtmlBlock>` widget** per `html-hybrid` post (comparison switcher, step simulator, decision wizard, parameter trade-off meter, relation highlighter, or checklist — pure vanilla JS with `dataset.bound = "true"` guard); apply the **3-Tier Semantic Card System** logically (**Type 1 Muted/As-Is** `var(--surface-subtle)` for legacy/as-is/baseline, **Type 2 Default/To-Be** `var(--surface)` for peer items & improved to-be, **Type 3 Featured/Highlight** `color-mix(in srgb, var(--accent) 7%, var(--surface))` + `border-top: 3px solid var(--accent)` for recommended/key targets — never mix colors arbitrarily across equal peers); end all titles, section headings (`##`/`###`), table/figure captions (`title`, `caption`, `<figcaption>`), and chart labels with **nouns** (명사형) or concise **`~함 / ~음`** endings when a predicate is strictly necessary.
   - **DON'T**: Never use LLM clichés (`패러다임 전환`, `게임 체인저`, `혁신적인`, `본격화되었습니다`, `주목할 만합니다`, `살펴보았습니다/살펴보겠습니다/알아보겠습니다`, `Take-home Message`); never write meta-commentary about the blog or series (`이 블로그는...`, `이번 N편에서는...`, `앞선 N편에서는...`, `이어지는 N편에서는...`, `정리 및 다음 편 안내`); never use question/verb-ending headings (`?`, `~인가`, `~할까`, `~하는 법`, `~하기`) or sentence-style captions (`~합니다`, `~입니다`, `~보세요`).
4. **Bottom Series Navigation**: Confirm `seriesOrder` matches adjacent parts and never duplicates another post's order in the same series. Rely on `SeriesNav.astro` instead of writing manual "next post" meta-paragraphs.
5. **Confirm hierarchy placement & Bilingual (KO + EN) Parity**: After drafting the Korean post in `src/content/posts/<slug>.{md,mdx}`, also author the matching English translation in `src/content/posts-en/<slug>.{md,mdx}` (identical slug, `category`, `subcategory`, `series`, `seriesOrder`, and shared images; internal cross-links prefixed with `/en/posts/...`) so the `KOR ↔ ENG` toggle and `hreflang` tags stay 1:1 in sync. Present the `category` → `subcategory` (and `series` / `seriesOrder`) placement for HITL confirmation.

## Step 3: Enforce Privacy, Sanitization, Isolation & Contrast

- **Privacy (ZERO tolerance)**: Never include real names, phone numbers, corporate emails, or secondary personal emails. The **only** permitted personal contact is `arapodcho@gmail.com`.
- **Corporate sanitization**: Generalize internal company-specific sales playbooks, internal prompts, and confidential figures into general B2B/enterprise perspective.
- **No `reference/` leakage**: Never copy raw PPTX/DOCX/PDF files from `reference/` into `public/`.
- **Unified Research & Editorial palette**:
  - Light: `--background: #faf9f5`, `--surface: #ffffff`, `--surface-subtle: #f2f0e8`, `--foreground: #18181b`, `--muted-foreground: #52525b`, `--accent: #0f766e`, `--accent-foreground: #ffffff`, `--border: #e4e2d8`.
  - Dark (`html[data-theme="dark"]`): `--background: #0f1419`, `--surface: #161d24`, `--surface-subtle: #1d2630`, `--foreground: #eef2f6`, `--muted-foreground: #94a3b8`, `--accent: #2dd4bf`, `--accent-foreground: #082f2c`, `--border: #26323f`.
  - Standalone HTML files define matching `:root` / `html[data-theme="dark"]` tokens and listen for `window.postMessage({ type: "astro-blog-theme", theme }, "*")`.
- **Strict text-background contrast (WCAG AA >= 4.5:1)**: Whenever a CSS rule sets `background: var(--accent)`, always pair `color: var(--accent-foreground)` in the same rule block. Keep `<button>` and `<a>` labels single-line in `.mdx`.
- **No global CSS leaks & MDX syntax safety**: Scope `<style>` inside `<HtmlBlock>` to a unique class, wrap CSS body in `{`...`}`, and wrap inline JS via `<script is:inline data-astro-rerun set:html={`...`} />`.
- **Relative assets & mobile safe**: Use `./...` paths inside `public/html/<slug>/index.html`, include `<meta name="viewport" content="width=device-width, initial-scale=1.0" />`, and avoid horizontal overflow.

## Step 4: Run Mandatory Verification Guardrail

Run from the repository root:

```bash
npm run verify
```

Confirm all three stages pass with exit code `0`:
1. `verify:content` (frontmatter, 4-domain taxonomy, series integrity, `summary`, SEO checks for unique/bounded `title` & `description`, `canonicalURL`, `site.url`, `robots.txt`/`rss.xml`, `htmlPage` links, CSS contrast, PII privacy checks)
2. `lint` (ESLint)
3. `build` (`astro check` + `astro build` + `pagefind`)

## Step 5: HITL Review & Queue Update

1. Report the draft summary, `category` → `subcategory` → `series` placement, visual elements added, and verification results to the user for review.
2. Once approved, mark the completed item in [content-roadmap.md](./resources/content-roadmap.md) and proceed to the next post only when the user approves.
3. Only commit and push (`git add`, `git commit`, `git push`) when explicitly requested by the user.
