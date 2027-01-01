# Astro HTML Blog

**Astro 7 (AstroPaper v7)** + **GitHub Pages** 기반으로, 마크다운 기술 글과 AI가 생성한 **HTML·CSS·JS 인터랙티브 콘텐츠**를 함께 발행하기 위한 하이브리드 블로그 프로젝트입니다.

## 주요 기능

- **3가지 발행 모드 지원**
  - `article`: 일반 Markdown 포스트 (`src/content/posts/<slug>.md`)
  - `html-hybrid`: 본문 안에 격리된 HTML/CSS/JS 위젯(`<HtmlBlock>`)을 삽입하는 MDX 포스트 (`src/content/posts/<slug>.mdx`)
  - `html-standalone`: 완전한 독립형 HTML 페이지(`public/html/<slug>/index.html`)를 블로그 포스트 안의 `<HtmlFrame>`으로 임베드하고 전체화면 보기를 제공
- **HTML Lab 갤러리 (`/html`)**: `html-hybrid` 및 `html-standalone` 포스트만 모아보는 전용 목록
- **라이트/다크 모드 동기화**: `<HtmlBlock>`(CSS 토큰) 및 `<HtmlFrame>`(`data-theme` + `postMessage`) 자동 대응
- **정적 검색 (Pagefind)**: 한국어(`ko`) 검색 인덱스 자동 생성
- **AI 에이전트 하네스 내장**: `AGENTS.md`, `.agents/skills/publish-html-post/`, `npm run verify`, `.githooks/pre-push`
- **GitHub Pages 자동 배포**: `main` 브랜치 푸시 시 검증·빌드·Pagefind 색인 후 자동 배포 (`.github/workflows/deploy.yml`)

## 프로젝트 구조

```text
.
├── .agents/skills/publish-html-post/  # HTML 포스트 발행 스킬 & 템플릿
├── .githooks/pre-push                 # 푸시 전 npm run verify 자동 실행 훅
├── .github/workflows/
│   ├── ci.yml                         # PR 검증 워크플로우
│   └── deploy.yml                     # GitHub Pages 빌드/배포 워크플로우
├── public/
│   └── html/<slug>/index.html         # 독립형 HTML 페이지 (원본 그대로 배포)
├── scripts/
│   └── verify-content.mjs             # 프론트매터·HTML 경로·위생 검사 스크립트
├── src/
│   ├── components/
│   │   ├── HtmlBlock.astro            # MDX 인라인 격리 컨테이너
│   │   └── HtmlFrame.astro            # 독립형 HTML 자동 높이/다크모드 임베드
│   ├── content/
│   │   ├── pages/about.md             # 소개 페이지
│   │   └── posts/                     # 블로그 포스트 (.md / .mdx)
│   └── pages/html/index.astro         # /html 갤러리 페이지
├── AGENTS.md                          # 프로젝트 규칙 및 에이전트 가이드
├── astro-paper.config.ts              # 사이트 메타데이터 (제목, 작성자, URL, 소셜)
└── astro.config.ts                    # Astro 및 배포 경로 설정
```

## 시작하기

### 1. 의존성 설치 및 로컬 실행

```bash
npm install
npm run dev
```

개발 서버가 열리면 기본 주소(`http://localhost:4321`)에서 블로그를 확인할 수 있습니다.

### 2. 주요 명령어

| 명령어 | 설명 |
| :--- | :--- |
| `npm run dev` | 로컬 개발 서버 실행 |
| `npm run verify` | 콘텐츠 검증 + ESLint + 타입 체크 + 빌드 + Pagefind 색인 일괄 실행 |
| `npm run verify:content` | 포스트 Frontmatter 및 `public/html/` 경로·위생 검사 |
| `npm run lint` | ESLint 검사 |
| `npm run build` | `astro check` → `astro build` → Pagefind 색인 생성 |
| `npm run preview` | 빌드 결과물(`dist/`) 로컬 미리보기 |
| `npm run format` | Prettier 코드 포맷팅 |

## GitHub Pages 배포 설정

1. `astro-paper.config.ts`에서 `site.title`, `site.author`, `site.url`, `socials`를 본인 정보로 수정합니다.
2. GitHub에 새 저장소를 만들고 **Settings → Pages → Build and deployment → Source**를 **GitHub Actions**로 설정합니다.
3. 로컬에서 커밋 후 `main` 브랜치로 푸시하면 `.github/workflows/deploy.yml`이 자동으로 실행됩니다.
   - 루트 도메인(`<username>.github.io`)과 프로젝트 서브경로(`<username>.github.io/<repo>`) 모두 `actions/configure-pages`를 통해 자동 대응됩니다.

## 라이선스

MIT License ([LICENSE](./LICENSE)) — 기반 테마: [AstroPaper](https://github.com/satnaing/astro-paper)
