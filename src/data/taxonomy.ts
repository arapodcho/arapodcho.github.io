export type CategoryId =
  | "healthcare"
  | "medical-ai"
  | "tech-dev"
  | "practice-notes";

export interface SubcategoryDef {
  id: string;
  label: string;
  enLabel: string;
  description: string;
  enDescription: string;
}

export interface CategoryDef {
  id: CategoryId;
  index: string;
  en: string;
  label: string;
  enLabel: string;
  shortLabel: string;
  enShortLabel: string;
  description: string;
  enDescription: string;
  subcategories: SubcategoryDef[];
}

export const TAXONOMY: readonly CategoryDef[] = [
  {
    id: "healthcare",
    index: "01",
    en: "HEALTHCARE & IT",
    label: "의료 산업 · 병원 IT & 규제",
    enLabel: "Healthcare Industry · Hospital IT & Regulation",
    shortLabel: "의료 산업·IT",
    enShortLabel: "Healthcare & IT",
    description:
      "의료 산업 구조, 병원정보시스템(HIS·EMR·PACS), 의료 데이터 표준 및 인허가·수가·보안 제도를 다룹니다.",
    enDescription:
      "Covers healthcare delivery structures, hospital IT systems (HIS·EMR·PACS), medical data standards, regulatory approval, reimbursement, and security.",
    subcategories: [
      {
        id: "industry-biz",
        label: "의료 산업 구조 & 비즈니스",
        enLabel: "Healthcare Industry & Business",
        description:
          "의료전달체계, 병원 고객·구매 구조, 시장 지표 및 헬스케어 B2B 전략",
        enDescription:
          "Care delivery tiers, hospital procurement structures, market metrics, and healthcare B2B strategies",
      },
      {
        id: "hospital-it-data",
        label: "병원 IT & 데이터 표준",
        enLabel: "Hospital IT & Data Standards",
        description:
          "HIS·EMR·PACS·디지털병리, HL7 FHIR·DICOM·SNOMED CT·LOINC, 클라우드 전환",
        enDescription:
          "HIS·EMR·PACS·digital pathology, HL7 FHIR·DICOM·SNOMED CT·LOINC, and cloud migration",
      },
      {
        id: "devices-regulation",
        label: "의료기기 & 규제·수가",
        enLabel: "Medical Devices & Regulation",
        description:
          "영상·생체신호 의료기기, SaMD, 디지털의료제품법, 신의료기술평가·수가·보안",
        enDescription:
          "Imaging and biosignal devices, SaMD, digital medical product regulations, reimbursement, and security",
      },
    ],
  },
  {
    id: "medical-ai",
    index: "02",
    en: "MEDICAL AI & AX",
    label: "의료 AI & 병원 AX",
    enLabel: "Medical AI & Hospital AX",
    shortLabel: "의료 AI·AX",
    enShortLabel: "Medical AI & AX",
    description:
      "의료영상 딥러닝 실무 노하우, 임상 진단 보조 AI 상용화 사례, 그리고 병원 AX 전환 전략을 정리합니다.",
    enDescription:
      "Practical medical imaging deep learning know-how, commercial clinical AI case studies, and hospital AX transformation strategies.",
    subcategories: [
      {
        id: "vision-deep-learning",
        label: "의료영상 딥러닝 & 개발 노하우",
        enLabel: "Medical Imaging Deep Learning",
        description:
          "분류·탐지·분할·생성형(GAN) 모델, 전처리·증강·후처리, On-Device 최적화",
        enDescription:
          "Classification, detection, segmentation, GANs, preprocessing, postprocessing, and on-device optimization",
      },
      {
        id: "clinical-ai-cases",
        label: "임상 AI & 상용화 사례",
        enLabel: "Clinical AI & Commercial Cases",
        description:
          "X-ray·초음파·생체신호 진단 보조, 화질 개선, 국내외 의료 AI 비즈니스 모델",
        enDescription:
          "X-ray, ultrasound, and biosignal diagnostic AI, image enhancement, and global medical AI business models",
      },
      {
        id: "medical-llm-basics",
        label: "의료인을 위한 쉬운 LLM 입문",
        enLabel: "Accessible LLM Guide for Clinicians",
        description:
          "비전공자·의료진이 직관적으로 이해하는 LLM 원리(파리 예시), 학습·RAG·추론·멀티모달·MCP",
        enDescription:
          "Intuitive LLM foundations for clinicians and non-engineers covering training, RAG, reasoning, multimodal, and MCP",
      },
      {
        id: "hospital-ax",
        label: "병원 AX & 메디컬 에이전트",
        enLabel: "Hospital AX & Medical Agents",
        description:
          "진단 AI에서 병원 AX로의 전환, 앰비언트 차팅, 글로벌 플랫폼, KOSTOM RAG·FHIR MCP",
        enDescription:
          "Shift from diagnostic AI to hospital AX, ambient charting, global platforms, and KOSTOM RAG · FHIR MCP",
      },
    ],
  },
  {
    id: "tech-dev",
    index: "03",
    en: "TECH & DEVELOPMENT",
    label: "기술 및 개발",
    enLabel: "Tech & Development",
    shortLabel: "기술 및 개발",
    enShortLabel: "Tech & Dev",
    description:
      "LLM 아키텍처와 추론 모델, RAG·지식 그래프, AI 에이전트 프로토콜, 소프트웨어 엔지니어링 등 심층 기술 주제를 다룹니다.",
    enDescription:
      "Deep technical guides on LLM architectures, reasoning models, RAG and knowledge graphs, AI agent protocols, computer vision, and engineering.",
    subcategories: [
      {
        id: "llm-foundations",
        label: "LLM 아키텍처 & 추론 모델",
        enLabel: "LLM Architecture & Reasoning",
        description:
          "Transformer, GPT 진화, SFT·RLHF·DPO, MoE·양자화, 추론 모델(DeepSeek-R1)",
        enDescription:
          "Transformer, GPT evolution, SFT·RLHF·DPO, MoE, quantization, fine-tuning, and reasoning models (DeepSeek-R1)",
      },
      {
        id: "rag-knowledge",
        label: "RAG & 지식 그래프",
        enLabel: "RAG & Knowledge Graphs",
        description:
          "Vector DB, Hybrid RAG, LLM Wiki, GraphRAG 스키마·구축, 캐싱·검증",
        enDescription:
          "Vector DB, Hybrid RAG, LLM Wiki, GraphRAG schemas, caching, and verification",
      },
      {
        id: "agent-protocols",
        label: "AI 에이전트 & 프로토콜",
        enLabel: "AI Agents & Protocols",
        description:
          "멀티 에이전트 vs 워크플로우, Context Engineering, MCP·SKILL·A2A·AG-UI, 노코드 도구",
        enDescription:
          "Multi-agent vs workflows, context engineering, MCP·SKILL·A2A·AG-UI protocols, and no-code agent builders",
      },
      {
        id: "computer-vision",
        label: "컴퓨터 비전 & 영상 AI",
        enLabel: "Computer Vision & Imaging AI",
        description:
          "CNN·ConvNeXt·ViT·Swin 백본, YOLO·RT-DETR 탐지, U-Net·SAM2 분할, GAN·Diffusion·DiT·VLM 및 추론 최적화",
        enDescription:
          "CNN·ConvNeXt·ViT·Swin backbones, YOLO·RT-DETR detection, U-Net·SAM2 segmentation, Diffusion·VLM, and 3D fusion",
      },
      {
        id: "software-dev",
        label: "소프트웨어 개발 & 엔지니어링",
        enLabel: "Software Engineering & Interop",
        description:
          "보편적인 소프트웨어 아키텍처, 웹·클라우드·DevOps, 개발 생산성 도구 및 기술 심층 노트",
        enDescription:
          "Software architecture, FHIR·DICOMweb·HL7 developer guides, cloud/DevOps, and engineering notes",
      },
    ],
  },
  {
    id: "practice-notes",
    index: "04",
    en: "PRACTICE & NOTES",
    label: "실무 가이드 · 커리어 & 레퍼런스",
    enLabel: "Practice Guides · Career & References",
    shortLabel: "실무·레퍼런스",
    enShortLabel: "Practice & Refs",
    description:
      "의료 AI 개발 현업 노하우, 커리어 Q&A, 용어집·주요 기관 레퍼런스 및 인사이트 노트를 모읍니다.",
    enDescription:
      "Practical medical AI development workflows, career Q&A, glossaries, regulatory references, and field insights.",
    subcategories: [
      {
        id: "dev-career",
        label: "개발 실무 & 커리어 Q&A",
        enLabel: "Dev Practice & Career Q&A",
        description:
          "서비스 환경 선정, 모델·데이터 전략, Docker·AI 코딩 도구 및 현업 커리어 Q&A",
        enDescription:
          "Service environment choices, model/data strategies, Docker and AI coding tools, and career Q&A",
      },
      {
        id: "glossary-refs",
        label: "용어집 & 주요 기관·레퍼런스",
        enLabel: "Glossary & Key Agencies",
        description:
          "의료 IT·규제·AI 핵심 용어 사전 및 국내외 주요 기관 레퍼런스",
        enDescription:
          "Searchable healthcare IT, regulatory, and AI glossary plus key domestic and global agencies",
      },
      {
        id: "insights",
        label: "인사이트 & 노트",
        enLabel: "Insights & Field Notes",
        description: "기술·산업 단상, 세미나 회고 및 블로그 운영 기록",
        enDescription:
          "Technology and industry perspectives, sci-fi vs real medtech, and seminar notes",
      },
    ],
  },
] as const;

export const CATEGORY_IDS = [
  "healthcare",
  "medical-ai",
  "tech-dev",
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

export function getCatLabel(cat: CategoryDef, locale?: string): string {
  return locale === "en" ? cat.enLabel : cat.label;
}

export function getCatShortLabel(cat: CategoryDef, locale?: string): string {
  return locale === "en" ? cat.enShortLabel : cat.shortLabel;
}

export function getCatDesc(cat: CategoryDef, locale?: string): string {
  return locale === "en" ? cat.enDescription : cat.description;
}

export function getSubLabel(sub: SubcategoryDef, locale?: string): string {
  return locale === "en" ? sub.enLabel : sub.label;
}

export function getSubDesc(sub: SubcategoryDef, locale?: string): string {
  return locale === "en" ? sub.enDescription : sub.description;
}
