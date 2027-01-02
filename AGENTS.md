# Project Instructions (AGENTS.md)

This repository is an **Astro 7 (AstroPaper v7) + GitHub Pages** blog optimized for publishing **graphic-first visual guides**, **AI-generated HTML/CSS/JS widgets**, and **linked multi-part series**.

## 1. Repository Map

- `astro-paper.config.ts`: Site metadata (`url`, `title`, `description`, `author`, `lang`, `timezone`, `socials`, `features`).
- `astro.config.ts`: Astro configuration. Reads `SITE_URL` and `BASE_PATH` env vars during GitHub Pages CI builds.
- `src/content/posts/`: **Canonical Korean post directory** (`**/[^_]*.{md,mdx}`). Never create posts in `src/content/blog/`.
- `src/content/posts-en/`: **Canonical English post directory** (`**/[^_]*.{md,mdx}`). Every new post published in `src/content/posts/<slug>.{md,mdx}` MUST have a matching English translation at `src/content/posts-en/<slug>.{md,mdx}` with identical `category`, `subcategory`, `series`, `seriesOrder`, and shared `public/images/posts/<slug>/` assets so the `KOR ↔ ENG` switcher and `hreflang` links stay 1:1 synchronized.
- `src/content/pages/` & `src/content/pages-en/`: Korean and English static pages (`about.md`, `privacy.md`).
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
  2. **After drafting / before publishing**: Confirm the exact `subcategory` (and `series` / `seriesOrder` when part of a multi-part guide) with the user. Both `category` and `subcategory` are **strictly required** by `npm run verify` so the left navigation panel (`src/components/HierarchySidebar.astro`), `/topics/`, and `/categories/` stay automatically synchronized without orphaned posts.
- **Left Panel & Navigation Scaling Rules (`src/components/HierarchySidebar.astro`)**:
  - **Uniform item display**: The left panel organizes posts strictly by `category → subcategory → post` with uniform bullets (never prepend raw cross-subcategory `#N` `seriesOrder` numbers in the sidebar; series ordering badges belong exclusively in `SeriesNav.astro`).
  - **Deterministic sorting**: Inside each subcategory, series posts are grouped together in ascending `seriesOrder` first, followed by standalone posts sorted by `pubDatetime` descending.
  - **Subcategory scaling threshold**: When a single subcategory grows past ~10–12 posts or a distinct new topic cluster emerges, split it or add a new subcategory in `src/data/taxonomy.ts` and update affected posts' `subcategory` frontmatter so the left panel stays clean and scannable.

## 2.7. Unified Tone, Visual-Guide Format, Writing DO/DON'T & Privacy Rules

Every post published to this blog MUST follow these editorial and privacy rules:

### 1. 블로그 글쓰기 원칙: 지켜야 할 것 (DO) vs 금지할 것 (DON'T)

#### ✅ 지켜야 할 것 (DO)
- **1인 저자 → 다수 대중 블로그 문체**: 한 명의 작성자가 대중에게 직접 설명하듯 자연스럽고 담백한 문체(`~합니다 / ~입니다`)로 씁니다.
- **대학생 이상 성인 눈높이의 명료한 설명**: 복잡한 전문 설명·불필요한 장황함을 배제하고, 대학생 이상 성인이면 누구나 보편적으로 이해할 수 있는 적당한 난이도와 명료한 문장으로 풀어냅니다. 낯선 개념은 일상 비유(예: 병원 IT = 사람 몸, FHIR = 레고 블록, 표준 = 상자와 이름표, MCP = AI의 USB-C)와 구체적 수치·흐름으로 설명합니다.
- **첫 문장부터 주제 본론 진입**: 서론에서 메타 안내를 늘어놓지 않고, 독자가 마주하는 실제 상황이나 핵심 질문으로 바로 시작합니다.
- **제목 · 소제목 · 도표 · 그림의 명사형·개조식 종결**:
  - 포스트 제목, 섹션 소제목(`##`/`###`), `<HtmlBlock title="..." caption="...">`, `<figcaption>`, 표 헤더, 다이어그램 라벨은 **명사형 종결**을 기본으로 합니다 (예: `Self-Attention의 문맥 구분 원리`, `LLM 3단계 학습 과정`, `병원 IT 시스템 구성`).
  - 서술이 꼭 필요한 캡션·도표 설명은 **`~함 / ~음 / ~됨` 개조식**으로 끝냅니다 (예: `추론 시 중간 단계를 거쳐 오류 감소함`, `전송·용어 표준 일치 시 데이터 교류 가능함`).
- **근거와 출처 명시**: 통계·규제·시장 지표는 기준 시점과 출처를 간결하게 밝힙니다.

#### 🚫 금지할 것 (DON'T)
- **LLM 특유의 문체·상투어(AI-isms) 금지**: `패러다임 전환`, `패러다임을 뒤흔든`, `게임 체인저`, `혁신적인`, `본격화되었습니다`, `주목할 만합니다`, `매우 중요합니다`, `핵심적인 역할을 합니다`, `살펴보았습니다 / 살펴보겠습니다 / 알아보겠습니다 / 풀어냅니다`, `Take-home Message`, `기억해야 할 핵심 메시지` 같은 기계적 표현과 과장·홍보 문구를 금지합니다.
- **블로그·시리즈 자체에 대한 메타 설명 금지**: 본문에 `"이 블로그는..."`, `"이 블로그의 작성 원칙"`, `"이번 N편에서는 ~을 정리합니다"`, `"앞선 N편에서는 ~을 살펴보았습니다"`, `"시리즈 N에서 ~을 모두 살펴보았습니다"`, `"지금까지 ~을 살펴보았습니다. 이어지는 N편에서는..."`, `"정리 및 다음 편 안내"` 같은 자기지시적 메타 서술을 넣지 않습니다. (요약과 시리즈 이동은 `SummaryBox.astro`와 `SeriesNav.astro`가 자동 제공합니다.)
- **설명조·의문형 제목 및 서술형 캡션 금지**:
  - 소제목에 `?`, `~인가`, `~할까`, `~하는 법`, `~하기`, `~이해하기`, `~알아보기`, `~정리하기` 같은 의문형·설명조 종결을 쓰지 않습니다.
  - 도표·그림의 `title`, `caption`, `<figcaption>`을 `~합니다 / ~입니다 / ~됩니다 / ~보세요 / ~있습니다` 같은 서술 문장으로 끝내지 않습니다.
- **과도한 장식 금지**: 불필요한 굵은 글씨(`**`) 남발, 문맥 없는 이모지, 영문 괄호 남발을 피합니다.

### 2. Mandatory 4-Part Post Blueprint (표준 4단계 구조)
1. **제목 & 분류**: 핵심 주제가 한눈에 보이는 명사형 중심 제목 + 정확한 `category` / `subcategory`.
2. **상단 핵심 요약 (`summary`)**: Frontmatter `summary` 배열에 3~4개 핵심 요점을 작성합니다 (`SummaryBox.astro`가 본문 최상단에 자동 렌더링). `audience`와 `readingTime`도 함께 기입합니다.
3. **그래픽·인터랙티브 위주 본문**:
   - 긴 줄글(4문단 이상 연속 텍스트)을 피합니다.
   - 각 핵심 섹션마다 **최소 1개 이상의 시각 요소**를 배치합니다: 인라인 SVG 아키텍처/프로세스 다이어그램, `<HtmlBlock>` 인터랙티브 위젯, KPI 카드 그리드, 비교 카드, 구조화 표 등.
   - 모든 `html-hybrid` 포스트에는 독자가 직접 눌러보고 이해할 수 있는 **인터랙티브 `<HtmlBlock>` 위젯을 최소 1개 이상** 포함하는 것을 권장합니다.
     - **6대 추천 인터랙티브 패턴**: ① 모드/비교 스위처(탭 전환), ② 단계별 흐름 시뮬레이터(클릭 시 변환 결과 표시), ③ 조건 진단 위자드(제약 조건 토글 → 추천 결과), ④ 파라미터 트레이드오프 시뮬레이터(정밀도·옵션 선택 → 실시간 바/수치 변화), ⑤ 연관 관계 하이라이터(단어·노드 클릭 시 연결 강조), ⑥ 실무 사전 점검 체크리스트.
     - **구현 규칙**: 외부 JS 라이브러리 없이 순수 바닐라 JS(`<script is:inline data-astro-rerun set:html={...} />`)로 작성하며, Astro View Transitions 중복 바인딩 방지를 위해 `root.dataset.bound = "true"` 가드를 반드시 넣습니다.
   - **3단계 시맨틱 카드 시각 위계 (Stripe · Material 3 · Refactoring UI 기준)**:
     - 카드 색상은 임의로 섞지 않고 반드시 **정보의 의미와 위계**에 따라 3가지 타입 중 선택합니다.
     - **Type 1 · Muted / As-Is (침잠형 · 어두운 톤)**: `background: var(--surface-subtle); border: 1px solid var(--border);` — 기존 방식(As-Is), 레거시, 한계·비교 기준선, 보조 정보에 사용합니다.
     - **Type 2 · Default / To-Be (기본·상승형 · 밝은 톤)**: `background: var(--surface); border: 1px solid var(--border);` — 동등한 병렬 항목(Peer) 전체 통일, 또는 As-Is 대비 개선된 To-Be 상태에 사용합니다. (동등한 항목 중 근거 없이 1개만 다른 색을 섞지 않습니다.)
     - **Type 3 · Featured / Highlight (핵심 강조형)**: `background: color-mix(in srgb, var(--accent) 7%, var(--surface)); border: 1px solid color-mix(in srgb, var(--accent) 42%, var(--border)); border-top: 3px solid var(--accent);` — 여러 선택지 중 **핵심 추천안·현대 표준·최종 결론**을 강조할 때만 사용합니다. (강조 카드가 일반 카드보다 어둡게 침잠해 보이지 않도록 주의합니다.)
   - 모든 시각 요소의 제목·캡션·라벨은 **명사형 또는 `~함/~음` 종결**을 준수합니다.
4. **시리즈 분할 & 하단 연속 포스팅 링크**:
   - 한 편에 담기에 방대한 주제(읽기 10~12분 초과 또는 독립된 핵심 축 3개 이상)는 논리적 단위로 시리즈 분할합니다.
   - 같은 시리즈의 모든 포스트에 동일한 `series`·`seriesTitle`과 고유한 양의 정수 `seriesOrder`를 부여하면, `SeriesNav.astro`가 상단 진행 배지와 하단 전체 시리즈 링크·이전/다음 편 이동 버튼을 자동 생성합니다. (본문에 별도 "다음 편 안내" 메타 문단을 중복 작성하지 않습니다.)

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
