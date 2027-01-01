export type CategoryId =
  | "healthcare"
  | "medical-ai"
  | "llm-agents"
  | "practice-notes";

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
    id: "healthcare",
    index: "01",
    en: "HEALTHCARE & IT",
    label: "의료 산업 · 병원 IT & 규제",
    shortLabel: "의료 산업·IT",
    description:
      "의료 산업 구조, 병원정보시스템(HIS·EMR·PACS), 의료 데이터 표준 및 인허가·수가·보안 제도를 다룹니다.",
    subcategories: [
      {
        id: "industry-biz",
        label: "의료 산업 구조 & 비즈니스",
        description:
          "의료전달체계, 병원 고객·구매 구조, 시장 지표 및 헬스케어 B2B 전략",
      },
      {
        id: "hospital-it-data",
        label: "병원 IT & 데이터 표준",
        description:
          "HIS·EMR·PACS·디지털병리, HL7 FHIR·DICOM·SNOMED CT·LOINC, 클라우드 전환",
      },
      {
        id: "devices-regulation",
        label: "의료기기 & 규제·수가",
        description:
          "영상·생체신호 의료기기, SaMD, 디지털의료제품법, 신의료기술평가·수가·보안",
      },
    ],
  },
  {
    id: "medical-ai",
    index: "02",
    en: "MEDICAL AI & AX",
    label: "의료 AI & 병원 AX",
    shortLabel: "의료 AI·AX",
    description:
      "의료영상 딥러닝 실무 노하우, 임상 진단 보조 AI 상용화 사례, 그리고 병원 AX 전환 전략을 정리합니다.",
    subcategories: [
      {
        id: "vision-deep-learning",
        label: "의료영상 딥러닝 & 개발 노하우",
        description:
          "분류·탐지·분할·생성형(GAN) 모델, 전처리·증강·후처리, On-Device 최적화",
      },
      {
        id: "clinical-ai-cases",
        label: "임상 AI & 상용화 사례",
        description:
          "X-ray·초음파·생체신호 진단 보조, 화질 개선, 국내외 의료 AI 비즈니스 모델",
      },
      {
        id: "hospital-ax",
        label: "병원 AX & 메디컬 에이전트",
        description:
          "진단 AI에서 병원 AX로의 전환, 앰비언트 차팅, 글로벌 플랫폼, KOSTOM RAG·FHIR MCP",
      },
    ],
  },
  {
    id: "llm-agents",
    index: "03",
    en: "LLM & AGENTS",
    label: "LLM & AI 에이전트",
    shortLabel: "LLM·에이전트",
    description:
      "LLM 아키텍처와 추론 모델 원리, 엔터프라이즈 RAG·지식 그래프, 실전 AI 에이전트와 프로토콜을 해설합니다.",
    subcategories: [
      {
        id: "llm-foundations",
        label: "LLM 원리 & 추론 모델",
        description:
          "Transformer, GPT 진화, SFT·RLHF·DPO, MoE·양자화, 추론 모델(DeepSeek-R1)",
      },
      {
        id: "rag-knowledge",
        label: "엔터프라이즈 RAG & 지식 그래프",
        description:
          "Vector DB, Hybrid RAG, LLM Wiki, GraphRAG 스키마·구축, 캐싱·검증",
      },
      {
        id: "agent-protocols",
        label: "에이전트 설계 & MCP·도구",
        description:
          "멀티 에이전트 vs 워크플로우, Context Engineering, MCP·SKILL·A2A·AG-UI, 노코드 도구",
      },
    ],
  },
  {
    id: "practice-notes",
    index: "04",
    en: "PRACTICE & NOTES",
    label: "실무 가이드 · 커리어 & 레퍼런스",
    shortLabel: "실무·레퍼런스",
    description:
      "의료 AI 개발 현업 노하우, 커리어 Q&A, 용어집·주요 기관 레퍼런스 및 인사이트 노트를 모읍니다.",
    subcategories: [
      {
        id: "dev-career",
        label: "개발 실무 & 커리어 Q&A",
        description:
          "서비스 환경 선정, 모델·데이터 전략, Docker·AI 코딩 도구 및 현업 커리어 Q&A",
      },
      {
        id: "glossary-refs",
        label: "용어집 & 주요 기관·레퍼런스",
        description:
          "의료 IT·규제·AI 핵심 용어 사전 및 국내외 주요 기관 레퍼런스",
      },
      {
        id: "insights",
        label: "인사이트 & 노트",
        description: "기술·산업 단상, 세미나 회고 및 블로그 운영 기록",
      },
    ],
  },
] as const;

export const CATEGORY_IDS = [
  "healthcare",
  "medical-ai",
  "llm-agents",
  "practice-notes",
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
