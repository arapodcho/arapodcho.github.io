import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    // GitHub Pages 배포 시 .github/workflows/deploy.yml의 SITE_URL 환경변수가 자동으로 덮어씁니다.
    url: "https://arapodcho.github.io/",
    title: "테스트 페이지 [삭제 예정]",
    description:
      "아라팟쵸 블로그 테스트 페이지 — Astro + GitHub Pages 기반의 HTML·인터랙티브 콘텐츠 하이브리드 블로그",
    author: "아라팟쵸",
    profile: "https://github.com/arapodcho",
    ogImage: "default-og.jpg",
    lang: "ko",
    timezone: "Asia/Seoul",
    dir: "ltr",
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
      enabled: true,
      url: "https://github.com/arapodcho/arapodcho.github.io/edit/main/",
    },
    search: "pagefind",
    toc: true,
  },
  socials: [
    { name: "github", url: "https://github.com/arapodcho" },
  ],
  shareLinks: [
    { name: "x", url: "https://x.com/intent/post?url=" },
    { name: "facebook", url: "https://www.facebook.com/sharer.php?u=" },
    { name: "telegram", url: "https://t.me/share/url?url=" },
    { name: "mail", url: "mailto:?subject=See%20this%20post&body=" },
  ],
});
