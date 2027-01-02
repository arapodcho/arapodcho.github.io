# Project Instructions (AGENTS.md)

This repository is an **Astro 7 (AstroPaper v7) + GitHub Pages** blog optimized for publishing **graphic-first visual guides**, **AI-generated HTML/CSS/JS widgets**, and **linked multi-part series**.

## 1. Repository Map

- `astro-paper.config.ts`: Site metadata (`url`, `title`, `description`, `author`, `lang`, `timezone`, `socials`, `features`).
- `astro.config.ts`: Astro configuration. Reads `SITE_URL` and `BASE_PATH` env vars during GitHub Pages CI builds.
- `src/content/posts/`: **Canonical post directory** (`**/[^_]*.{md,mdx}`). Never create posts in `src/content/blog/`.
- `public/html/<slug>/index.html`: **Canonical standalone HTML directory**. Files here are copied verbatim to `dist/html/<slug>/index.html` without Astro/Tailwind rewriting.
- `src/components/SummaryBox.astro`: Top-of-post executive summary card automatically rendered from frontmatter `summary`, `audience`, and `readingTime`.
- `src/components/SeriesNav.astro`: Top series progress badge and bottom full series table of contents + prev/next links automatically rendered from frontmatter `series`, `seriesTitle`, and `seriesOrder`.
- `src/components/HtmlBlock.astro`: Scoped inline HTML container for `.mdx` posts (`.not-prose` + `.html-sandbox`).
- `src/components/HtmlFrame.astro`: Full-isolation `<iframe>` viewer with same-origin auto-height, dark-mode sync, and "Open full page" link.
- `src/pages/topics/index.astro`: `/topics/` 2-level knowledge hierarchy tree map (4 domains × 12 subcategories).
- `src/pages/html/index.astro`: `/html/` showcase gallery listing all `html-hybrid` and `html-standalone` posts.
- `scripts/verify-content.mjs`: Content, taxonomy, series integrity, CSS contrast, and privacy guardrail script run by `npm run verify`.
- `.agents/skills/publish-html-post/SKILL.md`: Step-by-step publishing workflow skill.
- `.agents/skills/publish-html-post/resources/content-roadmap.md`: 18-post HITL master queue mapping source lecture materials to slugs, taxonomy, series, and planned visuals.

## 2. Frontmatter Schema (`src/content/posts/*.{md,mdx}`)

Defined in `src/content.config.ts`:

```yaml
---
title: "Post Title"                           # required (string)
pubDatetime: 2027-01-01T10:00:00+09:00        # required (ISO 8601 date)
description: "Short SEO summary"              # required (string)
modDatetime: 2027-01-02T12:00:00+09:00        # optional (ISO 8601 date)
author: "arapodcho"                           # optional (defaults to site.author)
featured: false                               # optional (boolean)
draft: false                                  # optional (boolean)
tags: ["healthcare", "fhir"]                  # optional (defaults to ["others"])
category: "healthcare"                        # required: "healthcare" | "medical-ai" | "tech-dev" | "practice-notes"
subcategory: "hospital-it-data"               # recommended: subcategory id from src/data/taxonomy.ts
# --- Unified Visual-Guide & Series Harness ---
summary:                                      # strongly recommended (3-4 bullet takeaways rendered in SummaryBox)
  - "핵심 요점 1"
  - "핵심 요점 2"
  - "핵심 요점 3"
audience: "의료 IT·헬스케어 사업 입문자"       # optional (recommended reader badge in SummaryBox)
readingTime: "8분"                            # optional (estimated reading time badge in SummaryBox)
series: "healthcare-it-guide"                 # optional (canonical kebab-case series ID)
seriesTitle: "의료 산업·병원 IT·규제 완전 가이드" # required when series is set
seriesOrder: 1                                # required (positive integer) when series is set
# --- Hybrid HTML Publishing ---
contentType: "html-hybrid"                    # optional: "article" | "html-hybrid" | "html-standalone"
htmlPage: "html/my-demo/index.html"           # required when contentType is "html-standalone"
htmlHeight: "auto"                            # optional: "auto" or CSS height like "640px"
hideToc: false                                # optional (boolean)
---
```

## 2.5. Canonical 2-Level Category & Hierarchy Workflow (`src/data/taxonomy.ts`)

Every post belongs to one of **4 domains (`category`)** and a **subcategory (`subcategory`)** defined in `src/data/taxonomy.ts` (15 subcategories total):

| `category` | 분야명 (Display Title) | `subcategory` IDs |
| :--- | :--- | :--- |
| `healthcare` | 의료 산업 · 병원 IT & 규제 (`HEALTHCARE & IT`) | `industry-biz`, `hospital-it-data`, `devices-regulation` |
| `medical-ai` | 의료 AI & 병원 AX (`MEDICAL AI & AX`) | `vision-deep-learning`, `clinical-ai-cases`, `medical-llm-basics`, `hospital-ax` |
| `tech-dev` | 기술 및 개발 (`TECH & DEVELOPMENT`) | `llm-foundations`, `rag-knowledge`, `agent-protocols`, `computer-vision`, `software-dev` |
| `practice-notes` | 실무 가이드 · 커리어 & 레퍼런스 (`PRACTICE & NOTES`) | `dev-career`, `glossary-refs`, `insights` |

- **Mandatory authoring step (Before & After writing)**:
  1. **Before writing**: Confirm one of the 4 `category` values above (or follow the assignment in `.agents/skills/publish-html-post/resources/content-roadmap.md`).
  2. **After drafting / before publishing**: Recommend or confirm the exact `subcategory` (and `series` / `seriesOrder` when part of a multi-part guide) with the user. If no existing subcategory fits, propose adding a new one to `src/data/taxonomy.ts`.

## 2.7. Unified Tone, Visual-Guide Format, Series Splitting & Privacy Rules

Every post published to this blog MUST follow these editorial and privacy rules:

### 1. Voice & Tone (통일된 실무 안내문 어조)
- 정중하고 명확한 실무 안내문 어조(`~합니다 / ~입니다`)로 통일합니다.
- 과장·홍보 문구를 배제하고, 현업 비유(예: 병원 IT = 사람 몸, FHIR = 레고 블록, 표준 = 상자와 이름표, MCP = AI의 USB-C)와 실제 흐름·정량 수치를 활용해 비전공자와 실무자 모두가 쉽게 이해하도록 풀어냅니다.
- 통계·규제·시장 지표는 기준 시점과 출처를 명확히 밝힙니다.

### 2. Mandatory 4-Part Post Blueprint (표준 4단계 구조)
1. **제목 & 분류**: 핵심 주제가 한눈에 보이는 제목 + 정확한 `category` / `subcategory`.
2. **상단 핵심 요약 (`summary`)**: Frontmatter `summary` 배열에 3~4개 핵심 요점을 작성합니다 (`SummaryBox.astro`가 본문 최상단에 자동 렌더링). `audience`와 `readingTime`도 함께 기입합니다.
3. **그래픽 위주 안내문 본문**:
   - 긴 줄글(4문단 이상 연속 텍스트)을 피합니다.
   - 각 핵심 섹션마다 **최소 1개 이상의 시각 요소**를 배치합니다: 인라인 SVG 아키텍처/프로세스 다이어그램, `<HtmlBlock>` 인터랙티브 탭·스텝·비교 위젯, KPI 카드 그리드, 비교 카드, 구조화 표 등.
4. **시리즈 분할 & 하단 연속 포스팅 링크**:
   - 한 편에 담기에 방대한 주제(읽기 10~12분 초과 또는 독립된 핵심 축 3개 이상)는 반드시 논리적 단위로 시리즈 분할합니다.
   - 같은 시리즈의 모든 포스트에 동일한 `series`·`seriesTitle`과 고유한 양의 정수 `seriesOrder`를 부여하면, `SeriesNav.astro`가 상단 진행 배지와 하단 전체 시리즈 링크·이전/다음 편 이동 버튼을 자동 생성합니다.

### 3. Privacy & Corporate Sanitization Guardrails (절대 준수)
- **개인정보 노출 금지**: 실명, 전화번호, 사내 이메일, 보조 개인 이메일 등 어떤 개인 식별 정보도 블로그 설정, 본문, HTML, 문서, 템플릿에 노출하지 않습니다.
- **허용되는 유일한 연락처**: `arapodcho@gmail.com`만 노출 가능합니다.
- **사내 자료 일반화·정제**: 사내 강의·문서의 특정 기업 내부 영업 전략, 내부 전용 프롬프트, 비공개 지표는 일반 B2B·엔터프라이즈 헬스케어 및 AI 아키텍처 관점으로 정제해 작성합니다.
- **`reference/` 원본 격리**: `reference/` 폴더의 원본 PPTX/DOCX/PDF 파일은 `public/`으로 복사하지 않으며, Git 원격 저장소에 푸시하기 전 `.gitignore`에 포함되었는지 확인합니다.

## 2.8. SEO & Search Indexing Rules (검색엔진 최적화 규칙)

- **고유한 `title` / `description` 필수**: 모든 포스트는 중복 없는 `title`(권장 10–80자)과 `description`(권장 30–200자)을 작성해야 합니다.
- **자동 `canonical URL` · OG · JSON-LD**: `Layout.astro`가 `site.url` + 경로 기반으로 `<link rel="canonical">`을 자동 생성하며(외부 원본 재게시에만 frontmatter `canonicalURL` 지정), 포스트 페이지에는 단일 `og:type="article"`, `og:locale`, 그리고 `BlogPosting` JSON-LD(`headline`, `description`, `image`, `inLanguage`, `mainEntityOfPage`)가 자동 출력됩니다.
- **사이트맵 · `robots.txt` · RSS 자동 생성**: `@astrojs/sitemap`이 `/sitemap-index.xml`을, `src/pages/robots.txt.ts`와 `src/pages/rss.xml.ts`가 `/robots.txt` 및 `/rss.xml`을 `SITE_URL` 기준으로 자동 생성합니다.
- **소유권 확인 (Google Search Console · 네이버 서치어드바이저)**: `astro-paper.config.ts`(`googleVerification` / `naverVerification`), GitHub Repository Variables(`PUBLIC_GOOGLE_SITE_VERIFICATION`, `PUBLIC_NAVER_SITE_VERIFICATION`), 또는 `public/` 폴더에 확인 HTML 파일을 배치하는 방식 모두 지원합니다.
- **커스텀 도메인 확장**: 추후 개인 도메인 연결 시 `public/CNAME` 추가 및 GitHub Pages 커스텀 도메인 설정만으로 `SITE_URL`이 사이트맵·canonical·`robots.txt`·RSS에 자동 반영됩니다.

## 3. Choosing the Publishing Mode

1. **Standard Article (`contentType: "article"`)**: Regular Markdown in `src/content/posts/<slug>.md` (tables, callouts, Mermaid/text structure).
2. **HTML Hybrid Post (`contentType: "html-hybrid"`)**: **Preferred default for visual guides**. Use `src/content/posts/<slug>.mdx` combining concise prose with `<HtmlBlock>` KPI cards, inline SVG diagrams, and interactive widgets.
3. **Standalone HTML Page (`contentType: "html-standalone"`)**: Use for complete interactive apps/reports (e.g., searchable glossary, interactive architecture simulator):
   - Place the complete HTML file at `public/html/<slug>/index.html` (with co-located assets in `public/html/<slug>/`).
   - Create a companion wrapper post at `src/content/posts/<slug>.md` with `contentType: "html-standalone"`, `htmlPage: "html/<slug>/index.html"`, and the standard `summary` / `series` frontmatter.

## 4. HTML / CSS / JS Isolation & Compatibility Rules

- **No global CSS leaks in MDX**: Inside `.mdx` posts, never add unscoped `body`, `html`, `*`, `h1`-`h6`, or `a` selectors. Wrap widgets in `<HtmlBlock>` and scope any `<style>` block to a unique root class or ID (e.g. `.widget-<slug>`).
- **MDX JSX-safe `<style>` and `<script>`**: MDX parses `{...}` inside tags as JavaScript expressions. Always wrap inline CSS in `<style>{`...`}</style>` and inline JS in `<script is:inline data-astro-rerun set:html={`...`} />` (or move complex interactive widgets to a standalone `public/html/<slug>/index.html` page or an `.astro` component).
- **Safe against AstroPaper scripts**: `<HtmlBlock>` applies `.not-prose` and `.html-sandbox`, which disables Tailwind Typography overrides and stops AstroPaper's heading-anchor, code-copy, and image-lightbox scripts from mutating widget DOM.
- **Dark mode & Design System consistency (Research & Editorial)**:
  - All pages, `<HtmlBlock>` widgets, and `public/html/<slug>/index.html` standalone pages MUST share the blog's canonical **Research & Editorial** palette and Pretendard typography:
    - **Light (`:root` / `[data-theme="light"]`)**: `--background: #faf9f5`, `--surface: #ffffff`, `--surface-subtle: #f2f0e8`, `--foreground: #18181b`, `--muted-foreground: #52525b`, `--accent: #0f766e`, `--accent-foreground: #ffffff`, `--border: #e4e2d8`.
    - **Dark (`html[data-theme="dark"]`)**: `--background: #0f1419`, `--surface: #161d24`, `--surface-subtle: #1d2630`, `--foreground: #eef2f6`, `--muted-foreground: #94a3b8`, `--accent: #2dd4bf`, `--accent-foreground: #082f2c`, `--border: #26323f`.
  - In `<HtmlBlock>` (MDX), always use these CSS variables.
  - In `public/html/<slug>/index.html`, define the same light/dark tokens via `:root` and `html[data-theme="dark"]` and listen to `window.postMessage({ type: "astro-blog-theme", theme }, "*")`.
- **Mandatory Color Contrast Rule (WCAG AA >= 4.5:1)**:
  - Whenever a CSS rule sets `background: var(--accent)` (or `background-color: var(--accent)`), it MUST pair `color: var(--accent-foreground)` in the same rule block.
  - Never leave dark `--foreground` / `--text` inherited on a dark or accent-colored button, tab, badge, header, or card.
  - Inside `.mdx`, keep interactive labels inside `<button>` / `<a>` on a single line (e.g. `<button ...>Label</button>`) so MDX does not wrap the label in an extra `<p>` tag.
- **GitHub Pages subpath safety**: Inside `public/html/<slug>/index.html`, always reference sibling assets with **relative paths** (`./style.css`, `./app.js`, `./data.json`), never root-absolute paths (`/html/...`).
- **Responsive width**: Keep inline widgets fluid (`max-width: 100%`) and wrap wide tables/SVGs/canvases in horizontally scrollable containers.

## 5. Mandatory Verification Guardrail

Before committing or pushing any content or code change, **always run**:

```bash
npm run verify
```

This runs:
1. `npm run verify:content` — validates frontmatter fields, 4-domain taxonomy, `series` integrity, `summary` presence, SEO guardrails (unique `title`/`description`, length bounds, `canonicalURL`, `site.url`, `robots.txt`/`rss.xml`), `htmlPage` target existence, standalone HTML hygiene, CSS contrast, and PII privacy guardrails.
2. `npm run lint` — ESLint checks across Astro and TypeScript files.
3. `npm run build` — `astro check` (TypeScript + Content Collections schema validation) + `astro build` + `pagefind` search indexing.

Do **not** commit or push if `npm run verify` exits with a non-zero code.
