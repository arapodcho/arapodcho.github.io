---
title: "독립형 HTML 아키텍처 다이어그램 (Standalone HTML)"
pubDatetime: 2027-01-01T10:00:00+09:00
description: "public/html/에 배치한 순수 독립형 HTML 문서를 블로그 포스트 안에 자동 높이·다크모드 동기화로 임베드하고 전체화면으로도 열 수 있는 샘플입니다."
tags:
  - html
  - standalone
  - architecture
category: "ai"
subcategory: "llm-agents"
contentType: "html-standalone"
htmlPage: "html/interactive-architecture/index.html"
htmlHeight: "auto"
featured: true
draft: false
---

## 이 포스트의 동작 방식

위 인터랙티브 화면은 `public/html/interactive-architecture/index.html`에 저장된 **순수 HTML 파일**입니다.

1. Astro가 `public/html/` 폴더를 빌드 시 변형 없이 그대로 복사하므로, AI가 생성한 HTML·CSS·JS(차트, 애니메이션, 리포트 등)가 깨지지 않습니다.
2. Frontmatter에 `contentType: "html-standalone"`과 `htmlPage: "html/interactive-architecture/index.html"`만 적으면 블로그 포스트 상단에 자동으로 `<HtmlFrame>`이 렌더링됩니다.
3. 블로그 우측 상단의 라이트/다크 모드 버튼을 누르면 임베드된 독립형 HTML의 `data-theme` 속성도 자동으로 동기화됩니다.
4. 우측 상단의 **새 탭에서 전체화면 ↗** 버튼을 클릭하면 블로그 헤더/푸터 없이 순수 HTML 페이지만 단독으로 열 수 있습니다.
