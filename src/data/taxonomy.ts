export type CategoryId = "medtech" | "ai" | "engineering" | "advisory" | "etc";

export interface SubcategoryDef {
  id: string;
  label: string;
  description: string;
}

export interface CategoryDef {
  id: CategoryId;
  index: string;
  en: string;
  label: string;
  shortLabel: string;
  description: string;
  subcategories: SubcategoryDef[];
}

export const TAXONOMY: readonly CategoryDef[] = [
  {
    id: "medtech",
    index: "01",
    en: "MEDTECH",
    label: "의료기술 · 디지털 헬스",
    shortLabel: "의료기술",
    description:
      "디지털 헬스, 의료기기 소프트웨어(SaMD), 임상 워크플로우 및 규제 동향을 다룹니다.",
    subcategories: [
      {
        id: "digital-health",
        label: "디지털 헬스 & SaMD",
        description: "의료기기 소프트웨어 설계, 디지털 치료기기 및 임상 워크플로우",
      },
      {
        id: "clinical-ai",
        label: "임상·진단 AI & 데이터",
        description: "의료 영상, EMR, 생체신호 분석 및 헬스케어 데이터 파이프라인",
      },
      {
        id: "medtech-trends",
        label: "메드텍 동향 & 규제",
        description: "FDA·식약처 인허가, 글로벌 의료기술 산업 및 기술 표준 분석",
      },
    ],
  },
  {
    id: "ai",
    index: "02",
    en: "AI & AGENTS",
    label: "AI & 지능형 에이전트",
    shortLabel: "AI",
    description:
      "LLM, 에이전트 하네스, 실무 AI 도입 전략과 리서치 노트를 정리합니다.",
    subcategories: [
      {
        id: "llm-agents",
        label: "LLM & AI 에이전트",
        description: "에이전트 아키텍처, 하네스 설계, MCP·툴 오케스트레이션, RAG",
      },
      {
        id: "applied-ai",
        label: "실무 AI 적용 & 평가",
        description: "프로덕션 도입, 벤치마크, 품질 평가 및 워크플로우 자동화",
      },
      {
        id: "ai-research",
        label: "AI 리서치 노트",
        description: "주요 논문 리뷰, 모델 구조 분석 및 최신 AI 패러다임 정리",
      },
    ],
  },
  {
    id: "engineering",
    index: "03",
    en: "ENGINEERING",
    label: "소프트웨어 아키텍처",
    shortLabel: "개발",
    description:
      "확장 가능한 시스템 설계, 인터랙티브 웹 시각화 및 개발 생산성 도구를 다룹니다.",
    subcategories: [
      {
        id: "architecture",
        label: "시스템 설계 & 아키텍처",
        description: "소프트웨어 구조, 백엔드/클라우드 설계, 성능 및 안정성",
      },
      {
        id: "web-interactive",
        label: "웹 & 인터랙티브 시각화",
        description: "Astro, HTML/CSS/JS 인터랙티브 리포트 및 데이터 대시보드",
      },
      {
        id: "dev-productivity",
        label: "개발 생산성 & 자동화",
        description: "AI 코딩 워크플로우, CI/CD, 정적 검증 및 개발자 경험(DX)",
      },
    ],
  },
  {
    id: "advisory",
    index: "04",
    en: "ADVISORY & EDU",
    label: "기술 자문 & 교육",
    shortLabel: "교육·컨설팅",
    description:
      "기술 전략 컨설팅, PoC 검증, 실무 교육 커리큘럼 및 프로젝트 케이스 스터디를 기록합니다.",
    subcategories: [
      {
        id: "tech-consulting",
        label: "기술 컨설팅 & 전략",
        description: "기술 로드맵 수립, 아키텍처 실사, 도입 타당성 검토(PoC)",
      },
      {
        id: "education",
        label: "강의 & 워크숍",
        description: "실무 교육 자료, 커리큘럼 설계, 핸즈온 가이드 및 세미나",
      },
      {
        id: "case-studies",
        label: "케이스 스터디 & 회고",
        description: "현장 문제 해결 사례, 조직 기술 전환 및 프로젝트 회고",
      },
    ],
  },
  {
    id: "etc",
    index: "05",
    en: "INSIGHTS",
    label: "인사이트 & 노트",
    shortLabel: "노트",
    description:
      "기술과 산업에 대한 단상, 독서·아티클 요약 및 블로그 운영 기록을 남깁니다.",
    subcategories: [
      {
        id: "essays",
        label: "에세이 & 단상",
        description: "기술, 산업, 커리어와 일하는 방식에 대한 생각",
      },
      {
        id: "reading-notes",
        label: "북리뷰 & 아티클 노트",
        description: "책, 기술 백서, 주요 리포트 핵심 요약 및 메모",
      },
      {
        id: "logs",
        label: "운영 & 실험 로그",
        description: "블로그 운영, 개인 실험 및 짧은 작업 기록",
      },
    ],
  },
] as const;

export const CATEGORY_IDS = [
  "medtech",
  "ai",
  "engineering",
  "advisory",
  "etc",
] as const;

export function getCategoryById(id?: string): CategoryDef {
  return TAXONOMY.find(c => c.id === id) ?? TAXONOMY[TAXONOMY.length - 1];
}

export function getSubcategoryById(
  categoryId?: string,
  subcategoryId?: string
): SubcategoryDef | undefined {
  if (!subcategoryId) return undefined;
  const cat = getCategoryById(categoryId);
  return cat.subcategories.find(s => s.id === subcategoryId);
}
