import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    // GitHub Pages 배포 시 .github/workflows/deploy.yml의 SITE_URL 환경변수가 자동으로 덮어씁니다.
    url: "https://arapodcho.github.io/",
    title: "MedTech & AI Field Notes",
    description:
      "의료 산업·병원 IT·규제, 의료 AI·병원 AX, 기술 및 개발(LLM·AI 에이전트·엔지니어링) 실무 지식을 시각적 안내문과 인터랙티브 리포트로 정리하는 기술 블로그",
    author: "arapodcho",
    ogImage: "default-og.jpg",
    lang: "ko",
    timezone: "Asia/Seoul",
    dir: "ltr",
    // Search Console / Naver Search Advisor 소유권 확인 메타 코드 (또는 GitHub Repository Variables / public/*.html 파일 사용)
    googleVerification: "JYKNeZhS4zWafEWGhyTX9Ud4ISihsmd2fGNEv12bvf8",
    // naverVerification: "...",
  },
  posts: {
    perPage: 6,
    perIndex: 6,
  },
  features: {
    lightAndDarkMode: true,
    // 한글 제목의 동적 OG 이미지는 별도 한글 폰트 설정 전까지 기본 OG 이미지를 사용합니다.
    dynamicOgImage: false,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: false,
    },
    search: "pagefind",
    toc: true,
  },
  socials: [
    {
      name: "mail",
      url: "mailto:arapodcho@gmail.com",
      linkTitle: "이메일 문의 (arapodcho@gmail.com)",
    },
  ],
  shareLinks: [
    { name: "x", url: "https://x.com/intent/post?url=" },
    { name: "facebook", url: "https://www.facebook.com/sharer.php?u=" },
    { name: "telegram", url: "https://t.me/share/url?url=" },
    { name: "mail", url: "mailto:?subject=See%20this%20post&body=" },
  ],
});
