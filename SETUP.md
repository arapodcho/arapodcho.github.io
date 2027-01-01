# 다중 PC 환경 세팅 & 포스팅 가이드 (SETUP.md)

이 저장소는 **콘텐츠·템플릿·작성 하네스·검증 스크립트·배포 파이프라인**이 모두 Git으로 관리됩니다. 어떤 PC에서든 저장소를 클론(`git clone`)하면 동일한 규칙과 품질 기준으로 글을 작성·검증·배포할 수 있습니다.

---

## 1. 새 PC 최초 1회 세팅

### 사전 요구사항
- **Git**
- **Node.js 24 LTS 권장** (GitHub Actions 배포 환경과 동일 버전)
- *(선택)* **Antigravity / VS Code** 등 AI 코딩 에디터

### 설치 명령어

```bash
git clone https://github.com/arapodcho/arapodcho.github.io.git
cd arapodcho.github.io
npm install
git config core.hooksPath .githooks
```

- `git config core.hooksPath .githooks`: `git push` 전에 자동으로 `npm run verify`(콘텐츠·분류·SEO·개인정보·린트·빌드)를 실행하는 훅을 활성화합니다.
- **Windows PowerShell 참고**: 실행 정책으로 `npm`이 차단되면 `npm.cmd`로 실행하세요.

---

## 2. 일상 포스팅 워크플로우 (PC 공통)

다른 PC에서 작업을 시작할 때는 **항상 `git pull`부터** 실행해 최신 상태를 맞춥니다.

```bash
# 1) 최신 내용 동기화
git pull --rebase

# 2) 로컬 미리보기 (개발 서버)
npm run dev
# 또는 정적 빌드 결과 미리보기:
# npm run build && npm run preview

# 3) 검증 (verify:content + lint + astro check + build + pagefind)
npm run verify

# 4) 커밋 및 배포 (main 푸시 → GitHub Actions 자동 배포)
git add .
git commit -m "feat(post): <포스트 요약>"
git push origin main
```

---

## 3. 포스팅 모드 선택 & 새 글 추가 방법

| 모드 | 파일 위치 | 권장 용도 |
| :--- | :--- | :--- |
| **`html-hybrid`** *(기본 권장)* | `src/content/posts/<slug>.mdx` | SVG·KPI 카드·인터랙티브 위젯이 포함된 시각 안내문 |
| **`html-standalone`** | `public/html/<slug>/index.html` + `src/content/posts/<slug>.md` | 검색 앱·시뮬레이터 등 완전 독립형 HTML 페이지 |
| **`article`** | `src/content/posts/<slug>.md` | 표·코드·텍스트 중심의 일반 가이드 |

- 템플릿 위치: `.agents/skills/publish-html-post/resources/`
  - `hybrid-post.mdx.template`
  - `standalone-page.html.template`
  - `standalone-wrapper.md.template`
- AI 에이전트(Antigravity 등)로 이 폴더를 열면 `AGENTS.md`와 `.agents/skills/publish-html-post/SKILL.md`를 자동으로 참조해 동일한 어조·분류·시리즈·SEO·개인정보 규칙으로 작성합니다.

---

## 4. 설치 없이 브라우저에서 올리는 방법

- **GitHub Codespaces**: 저장소 화면 → `Code → Codespaces → Create codespace on main` 클릭 시 Node.js 환경과 하네스가 브라우저에 그대로 열립니다.
- **단일 HTML 웹 업로드**: 이미 완성된 HTML 파일은 GitHub 웹사이트에서 `public/html/<slug>/index.html`과 래퍼 `.md` 파일을 직접 업로드·커밋하면 GitHub Actions가 검증 후 자동 배포합니다.

---

## 5. 저장소에 포함된 하네스 구성

| 경로 | 역할 |
| :--- | :--- |
| `AGENTS.md` | 전체 프로젝트 규칙 (4대 분류×12개 중분류, 어조, 4단계 구조, 개인정보, SEO) |
| `.agents/skills/publish-html-post/SKILL.md` | 포스팅 단계별 워크플로우 |
| `.agents/skills/publish-html-post/resources/content-roadmap.md` | 18편 마스터 큐 체크리스트 |
| `scripts/verify-content.mjs` | Frontmatter·분류·시리즈·SEO·CSS 대비·개인정보 자동 검사 |
| `.githooks/pre-push` | 푸시 전 `npm run verify` 자동 실행 |
| `.github/workflows/deploy.yml` | `main` 푸시 시 자동 검증 및 GitHub Pages 배포 |

---

## 6. 여러 PC 병행 시 주의사항

1. **`reference/` 원본 폴더는 Git 제외**: 개인정보·용량 보호를 위해 `.gitignore`에 등록되어 있습니다. 여러 PC에서 원본 PPTX/DOCX/PDF를 함께 보려면 Google Drive / OneDrive 등 별도 클라우드로 동기화하세요.
2. **개인정보 노출 금지**: 실명, 전화번호, 사내 이메일, 보조 이메일은 절대 커밋하지 않습니다. 공개 연락처는 `arapodcho@gmail.com`만 허용됩니다.
3. **검색엔진 · 애드센스 · 도메인 확장 위치**:
   - 소유권 확인 메타 코드: `astro-paper.config.ts` (`googleVerification`, `naverVerification`) 또는 GitHub Repository Variables (`PUBLIC_GOOGLE_SITE_VERIFICATION`, `PUBLIC_NAVER_SITE_VERIFICATION`)
   - 소유권 확인 HTML 파일: `public/google*.html`, `public/naver*.html`
   - 추후 애드센스 스크립트: `src/custom/Head.astro` / `public/ads.txt`
   - 추후 커스텀 도메인: `public/CNAME` 추가 및 GitHub Pages 도메인 설정
