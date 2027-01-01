---
title: "소개"
description: "Astro와 GitHub Pages 기반의 하이브리드 HTML 블로그 소개"
---

이 블로그는 **Astro(AstroPaper v7)**와 **GitHub Pages**를 기반으로, AI 에이전트와 함께 HTML·CSS·JS 중심의 인터랙티브 콘텐츠와 기술 문서를 안정적으로 발행하기 위해 구성되었습니다.

## 주요 특징

- **하이브리드 HTML 발행**: 마크다운 포스트 내 격리된 HTML 위젯(`<HtmlBlock>`)과 순수 독립형 HTML 페이지(`public/html/`)를 모두 지원합니다.
- **라이트·다크 모드 자동 동기화**: 본문 위젯과 독립형 HTML 임베드 모두 블로그 테마 전환에 자연스럽게 대응합니다.
- **에이전트 하네스 내장**: `AGENTS.md`, 발행 전용 스킬(`publish-html-post`), 콘텐츠·빌드 검증 가드레일(`npm run verify`)이 함께 구성되어 있습니다.
- **자동 배포 & 정적 검색**: `main` 브랜치 푸시 시 GitHub Actions가 검증·빌드·Pagefind 검색 색인 생성 후 GitHub Pages에 자동 배포합니다.
