# HITL Content Roadmap (18 Posts Master Queue)

이 문서는 Stage 3 콘텐츠 작성을 **HITL(Human-in-the-Loop) 방식으로 1편씩 순차 진행**하기 위한 마스터 작업 큐입니다.
모델을 전환한 뒤 *"로드맵 1번부터 작성해줘"*처럼 요청하면, 에이전트가 `AGENTS.md`와 `SKILL.md` 규칙에 따라 일관된 톤·그래픽·시리즈 구조로 작성합니다.

## 공통 작성 체크리스트 (매 포스트 적용)

- [ ] **분류/하이라키 확정**: `category` / `subcategory` / `series` / `seriesOrder` 일치
- [ ] **표준 4단계 구조**: 제목 → 상단 핵심 요약(`summary` 3~4개 + `audience` + `readingTime`) → 그래픽 위주 안내문 본문 → 하단 `SeriesNav` 자동 연결
- [ ] **어조 통일**: `~합니다 / ~입니다` 정중한 실무 안내문, 현업 비유와 출처·기준 시점 명시
- [ ] **개인정보 제로**: 실명, 전화번호, 사내 이메일, 보조 이메일 절대 금지 (문의는 `arapodcho@gmail.com`만)
- [ ] **기업 고유 내용 일반화**: KT 내부 영업 전략·전용 프롬프트·비공개 수치는 일반 B2B·엔터프라이즈 관점으로 정제
- [ ] **검증 통과**: 작성 후 `npm run verify` 통과 (0 errors)

---

## 시리즈 1: 의료 산업·병원 IT·규제 완전 가이드 (`series: "healthcare-it-guide"`, 5편)

`category: "healthcare"`

- [x] **#01 (`seriesOrder: 1`)** · `healthcare-industry-overview`
  - **제목**: 의료 산업은 무엇이 다른가: 구조·전달체계·병원 의사결정
  - **분류**: `healthcare` / `industry-biz` · **모드**: `html-hybrid` (`.mdx`)
  - **근거 자료**: `reference/강의자료/사내 강의/2026년 의료사업 노하우/1권_의료산업의이해.docx`, `reference/강의자료/사내 강의/2026년 의료사업 워크샵/국내 의료 IT 시스템 이해_강의자료_v6.pptx` (S01~S07), `reference/강의자료/사내 강의/2026년 AX사업 전문강사/강의교안_의료 헬스케어 사업 첫 걸음_*.pptx` (S27~S36)
  - **계획 그래픽**: ① 사용자-구매자-지불자-규제자 4각 흐름 SVG ② 한국 의료 KPI 카드 그리드 ③ 의료기관 종별 의사결정 구조·구매 5단계 인터랙티브 탭 ④ 의료 B2B 실패 패턴 체크리스트
  - **정제 포인트**: KT 고유 사업 행보·영업 플레이북은 일반 통신/ICT·엔터프라이즈 B2B 관점으로 일반화

- [x] **#02 (`seriesOrder: 2`)** · `medical-devices-and-data-map`
  - **제목**: 한눈에 보는 주요 의료기기와 임상 데이터 지도: 영상·생체신호부터 SaMD까지
  - **분류**: `healthcare` / `devices-regulation` · **모드**: `html-hybrid` (`.mdx`)
  - **근거 자료**: `reference/강의자료/사내 강의/2026년 의료사업 노하우/2권_의료기기·의료기술과_의료AI.docx` (1장), `reference/강의자료/사내 강의/2025년 고수의 특강/20250524_메스를 든 인공지능_1_의료IT 및 의료기기.pptx` (S03~S19)
  - **계획 그래픽**: ① 의료기기 등급(1~4등급) 및 SaMD 판단 매트릭스 ② X-ray vs CT vs MRI vs 초음파 비교 인터랙티브 카드 ③ 생체신호(ECG·NIBP·EEG)·치료기기·디지털치료기기 데이터 유형 맵 SVG

- [x] **#03 (`seriesOrder: 3`)** · `hospital-it-his-emr-pacs-guide`
  - **제목**: 병원 IT 시스템(HIS) 해부: 외래 환자 1명의 하루로 따라가는 EMR·OCS·PACS·디지털병리
  - **분류**: `healthcare` / `hospital-it-data` · **모드**: `html-hybrid` (`.mdx`)
  - **근거 자료**: `reference/강의자료/사내 강의/2026년 의료사업 워크샵/국내 의료 IT 시스템 이해_강의자료_v6.pptx` (S08~S26), `reference/강의자료/사내 강의/2026년 의료사업 노하우/3권_병원IT시스템과_의료데이터표준.docx` (1~2장, 4~5장)
  - **계획 그래픽**: ① 병원 IT = 사람 몸 비유 SVG 전체 구성도 ② 외래 환자 7단계 데이터 흐름 인터랙티브 스텝퍼 ③ EMR vs EHR vs PHR 비교표 ④ PACS·디지털병리(WSI)·클라우드 전환·HIMSS 개정 타임라인

- [x] **#04 (`seriesOrder: 4`)** · `medical-data-standards-fhir-dicom`
  - **제목**: 의료 데이터 표준 가이드: FHIR·DICOM·SNOMED CT·LOINC와 국가 표준(KR Core)
  - **분류**: `healthcare` / `hospital-it-data` · **모드**: `html-hybrid` (`.mdx`)
  - **근거 자료**: `reference/강의자료/사내 강의/2026년 의료사업 워크샵/국내 의료 IT 시스템 이해_강의자료_v6.pptx` (S27~S45), `reference/강의자료/사내 강의/2026년 의료사업 노하우/3권_병원IT시스템과_의료데이터표준.docx` (3장)
  - **계획 그래픽**: ① "상자(전송 표준)와 이름표(용어 표준)" 2계층 아키텍처 SVG ② FHIR Observation JSON 리소스·SMART on FHIR 구조 ③ DICOM vs DICOMweb 비교 ④ SNOMED CT·LOINC 코드 해부 & KR CDI·KR Core·HL7 v2 탭

- [x] **#05 (`seriesOrder: 5`)** · `healthcare-regulation-reimbursement-security`
  - **제목**: 의료 제도와 규제·수가·보안: 디지털의료제품법부터 시장 즉시진입과 수가 데스밸리까지
  - **분류**: `healthcare` / `devices-regulation` · **모드**: `html-hybrid` (`.mdx`)
  - **근거 자료**: `reference/강의자료/사내 강의/2026년 의료사업 노하우/4권_의료제도와_규제.docx`, `reference/강의자료/사내 강의/2026년 의료사업 워크샵/국내 의료 IT 시스템 이해_강의자료_v6.pptx` (S46~S57)
  - **계획 그래픽**: ① 의료기기 해당 여부 판단 플로우차트 SVG ② 시장 진입 경로 비교(기존 490일 vs 시장 즉시진입 80일) ③ 수가 구조·비급여·데스밸리 KPI 카드 ④ 2025~2029 제도 변화 타임라인 & 중소병원 보안 양극화 차트

---

## 시리즈 2: 의료 AI와 병원 AX 실전 가이드 (`series: "medical-ai-ax-guide"`, 4편)

`category: "medical-ai"`

- [x] **#06 (`seriesOrder: 1`)** · `medical-image-deep-learning-basics`
  - **제목**: 의료영상 딥러닝 핵심 원리: Classification·Detection·Segmentation부터 GAN까지
  - **분류**: `medical-ai` / `vision-deep-learning` · **모드**: `html-hybrid` (`.mdx`)
  - **근거 자료**: `reference/강의자료/사내 강의/2025년 고수의 특강/20250524_메스를 든 인공지능_2_Vision and Language Model.pptx` (S01~S23), `reference/강의자료/사외 강의/20230120 서강대학교 대학원 의료영상 딥러닝/Deep Learning for Medial Image_20230205.pptx` (S01~S23)
  - **계획 그래픽**: ① 영상의 숫자 표현 & 태스크별 출력 비교 SVG(분류/탐지/분할/생성) ② CNN vs Vision Transformer 특징 비교 카드 ③ SAM·FiftyOne 라벨링·GAN 화질개선(Style Transfer) 개념도 ④ 의료영상 AI 핵심 Pain Points

- [x] **#07 (`seriesOrder: 2`)** · `medical-image-ai-engineering-knowhow`
  - **제목**: 의료영상 AI 개발 실무 노하우: 전처리·증강·후처리와 On-Device 최적화 전략
  - **분류**: `medical-ai` / `vision-deep-learning` · **모드**: `html-hybrid` (`.mdx`)
  - **근거 자료**: `reference/강의자료/사외 강의/20230120 서강대학교 대학원 의료영상 딥러닝/Deep Learning for Medial Image_20230205.pptx` (S24~S40), `reference/강의자료/사외 강의/202511 연세대학교 전문가특강/20251122_연세대_전문가특강.pptx` (S14~S18)
  - **계획 그래픽**: ① 의료 AI End-to-End 파이프라인 SVG ② 전처리·도메인 증강(Rotation/Zoom/Bilateral/Gamma)·후처리 인터랙티브 탭 ③ On-Device vs On-Premise vs Cloud 추론 최적화(TensorRT·OpenVINO·ONNX) 비교 매트릭스

- [x] **#08 (`seriesOrder: 3`)** · `clinical-ai-cases-and-business-models`
  - **제목**: 임상·진단 보조 AI 상용화 사례와 비즈니스 모델: X-ray·초음파·생체신호에서 수익화까지
  - **분류**: `medical-ai` / `clinical-ai-cases` · **모드**: `html-hybrid` (`.mdx`)
  - **근거 자료**: `reference/강의자료/사내 강의/2025년 고수의 특강/20250628_메스를 든 인공지능_3_1_의료AI 현황 및 사례.pptx`, `reference/강의자료/사외 강의/KHF2026_오픈세미나_의료AI트렌드 및 병원AX사례 (최종).pdf` (P03~P08), `reference/강의자료/사내 강의/2026년 의료사업 노하우/2권_의료기기·의료기술과_의료AI.docx` (2장)
  - **계획 그래픽**: ① 의료 AI 발전 6단계 타임라인(규칙형→ML→DL→GAN→특화 LLM→에이전트/AX) ② 분야별 상용화 사례 매트릭스 ③ 국내 주요 상장사 매출·영업이익 구조 비교 시각화(SVG 막대) ④ 수가 진입·구독형 수익화 인사이트

- [x] **#09 (`seriesOrder: 4`)** · `medical-llm-easy-guide`
  - **제목**: 비전공자·의료인을 위한 쉬운 LLM 입문: '파리에 가다'로 이해하는 언어 모델·RAG·추론·MCP
  - **분류**: `medical-ai` / `medical-llm-basics` · **모드**: `html-hybrid` (`.mdx`)
  - **근거 자료**: `reference/강의자료/사내 강의/2025년 고수의 특강/20250524_메스를 든 인공지능_2_Vision and Language Model.pptx` (S24~S33), `reference/강의자료/사내 강의/2025년 담당교육 1/01_LLM 기술 키워드_20250404.pptx` (S03~S06)
  - **계획 그래픽**: ① 다음 단어 확률 예측 도해 ② '나는 프랑스 파리에 가서, 날아다니는 파리를 잡았다' 인터랙티브 Self-Attention 체험기 ③ Multi-Head 4시선 카드 ④ 의대생 3단계 학습 비유 + Pretraining/Finetuning 도해 ⑤ 오픈북 RAG 흐름도 SVG ⑥ 일반 vs 추론(사과 10개) 비교 도해 ⑦ 멀티모달 & API 열쇠 vs MCP USB-C 허브 도해

- [x] **#10 (`seriesOrder: 5`)** · `hospital-ax-medical-os-and-agents`
  - **제목**: 진단 AI에서 병원 AX로: 메디컬 OS, 글로벌 플랫폼(Claude·GPT), KOSTOM RAG & FHIR MCP
  - **분류**: `medical-ai` / `hospital-ax` · **모드**: `html-hybrid` (`.mdx`)
  - **근거 자료**: `reference/강의자료/사외 강의/KHF2026_오픈세미나_의료AI트렌드 및 병원AX사례 (최종).pdf` (P09~P15), `reference/강의자료/사내 강의/2026년 의료사업 노하우/5권_고객니즈와_KT사업기회.docx` (1장 위주, 일반화)
  - **계획 그래픽**: ① 의료 AI(진단·인허가) vs 병원 AX(업무 자동화·비의료기기) 대비 카드 ② Claude for Healthcare vs GPT for Health 비교 탭 ③ 글로벌 병원 AX 정량 성과 KPI(월 1,500시간 절감, 차팅 50%↓, 번아웃 70%↓) ④ KOSTOM 표준용어 RAG & FHIR MCP 연동 아키텍처 SVG
  - **정제 포인트**: 특정 기업명·내부 영업 지표는 일반 엔터프라이즈·병원 AX 아키텍처 사례로 정제

---

## 시리즈 3: LLM 아키텍처와 추론 모델 완전 정복 (`series: "llm-foundations-guide"`, 3편)

`category: "tech-dev"`

- [x] **#11 (`seriesOrder: 1`)** · `llm-transformer-and-gpt-evolution`
  - **제목**: LLM 핵심 원리: Word2Vec·RNN에서 Transformer와 Decoder-Only GPT의 진화까지
  - **분류**: `tech-dev` / `llm-foundations` · **모드**: `html-hybrid` (`.mdx`)
  - **근거 자료**: `reference/강의자료/사내 강의/2025년 팀교육/02_LLM Model-1 Language Model and Transformer.pptx`, `03_LLM Model-2 GPTx.pptx`, `reference/강의자료/사내 강의/2025년 담당교육 1/00_LLM 개요_20250319.pptx`
  - **계획 그래픽**: ① 언어 모델 진화 타임라인 SVG(Word2Vec→RNN/LSTM→Seq2Seq+Attention→Transformer) ② Embedding & Masked Multi-Head Self-Attention 직관 도식 ③ Encoder-only vs Decoder-only vs Encoder-Decoder 비교 & GPT-1~3.5 핵심 변화 탭

- [x] **#12 (`seriesOrder: 2`)** · `llm-training-alignment-and-optimization`
  - **제목**: LLM 학습과 최적화: Pre-training·SFT·RLHF/DPO부터 MoE·MQA·양자화까지
  - **분류**: `tech-dev` / `llm-foundations` · **모드**: `html-hybrid` (`.mdx`)
  - **근거 자료**: `reference/강의자료/사내 강의/2025년 담당교육 1/01_LLM 기술_20250415.pdf` (P06~P11), `reference/강의자료/사내 강의/2025년 팀교육/04_LLM Model-3 GPT4x and latest research.pptx`
  - **계획 그래픽**: ① Pre-training(CLM) → SFT → RLHF/DPO 정렬 파이프라인 SVG ② 피상적인 정렬 가설·RLHF vs DPO 비교 카드 ③ MoE(Router+Expert)·MQA·Speculative Decoding·Knowledge Distillation 개념도 ④ 양자화(FP32/BF16/FP16/INT8, PTQ vs QAT) 인터랙티브 비교

- [x] **#13 (`seriesOrder: 3`)** · `reasoning-llm-and-deepseek-r1`
  - **제목**: 추론 모델(Reasoning LLM)의 원리: Test-Time Compute와 DeepSeek-R1 5단계 학습 해부
  - **분류**: `tech-dev` / `llm-foundations` · **모드**: `html-hybrid` (`.mdx`)
  - **근거 자료**: `reference/강의자료/사내 강의/2025년 담당교육 1/01_LLM 기술_20250415.pdf` (P12~P20), `reference/강의자료/사내 강의/2025년 팀교육/05_LLM Model-4 Reasoning Model.pptx`
  - **계획 그래픽**: ① Train-Time vs Test-Time Compute 대비 다이어그램 ② Regular LLM vs Reasoning LLM(CoT·Distribution Shift) 비교 ③ DeepSeek-R1 Zero → 5단계(Cold Start → RL → Rejection Sampling → SFT → All-Scenario RL) 인터랙티브 스텝퍼 ④ Distillation & 동적 양자화 요약 카드

---

## 시리즈 4: RAG와 실전 AI 에이전트 구축 (`series: "enterprise-agent-guide"`, 4편)

`category: "tech-dev"`

- [x] **#14 (`seriesOrder: 1`)** · `enterprise-rag-wiki-graphrag`
  - **제목**: 지식 검색 아키텍처: Vector RAG·LLM Wiki·GraphRAG 3중 결합
  - **분류**: `tech-dev` / `rag-knowledge` · **모드**: `html-hybrid` (`.mdx`)
  - **근거 자료**: `reference/강의자료/사내 강의/2026년 학습조직/학습조직_AI Appication_1_20261113.pptx`, `reference/강의자료/사내 강의/2025년 팀교육/01_LLM application.pptx`
  - **계획 그래픽**: ① 챗봇 4유형 비교표 ② 의도 분류 → 지식 검색(Vector DB + LLM Wiki + GraphRAG) → 응답 생성 3단계 아키텍처 SVG ③ 문서 수집·검수 → 청킹·임베딩 → 위키 누적 → 그래프 추출(노드/관계 스키마) 파이프라인 ④ 캐싱·검증·로깅 운영 체크리스트
  - **정제 포인트**: 사내 상품명·내부 라우터 프롬프트 원문은 일반 B2B 엔터프라이즈 지식베이스 설계 패턴으로 일반화

- [x] **#15 (`seriesOrder: 2`)** · `production-ai-agent-and-context-engineering`
  - **제목**: 프로토타입에서 실서비스 AI 에이전트로: 멀티 에이전트·워크플로우·Context Engineering
  - **분류**: `tech-dev` / `agent-protocols` · **모드**: `html-hybrid` (`.mdx`)
  - **근거 자료**: `reference/강의자료/사내 강의/2026년 학습조직/학습조직_AI Application_2_20261123.pptx` (S01~S17, S20~S27)
  - **계획 그래픽**: ① 자율 멀티 에이전트(프로토타입) vs 단계형 워크플로우(실서비스) 비교 매트릭스 ② 4단계·8노드 근거 기반 리포트 생성 파이프라인 SVG ③ Prompt Engineering → Context Engineering 전환 도식 ④ 실서비스 필수 조건(권한·승인·관측·평가) 체크리스트
  - **정제 포인트**: 내부 기업명·실제 계정계획 데이터는 일반 리서치/B2B 제안 자동화 예시로 일반화

- [x] **#16 (`seriesOrder: 3`)** · `agent-protocol-stack-mcp-skill-a2a`
  - **제목**: AI 에이전트 표준 프로토콜 스택: MCP('AI의 USB-C')·SKILL·A2A·AG-UI 완벽 정리
  - **분류**: `tech-dev` / `agent-protocols` · **모드**: `html-hybrid` (`.mdx`)
  - **근거 자료**: `reference/강의자료/사내 강의/2025년 팀교육/MCP_Model_Context_Protocol_20250512.pptx`, `reference/강의자료/사내 강의/2026년 학습조직/학습조직_AI Application_2_20261123.pptx` (S18~S19, S25)
  - **계획 그래픽**: ① MCP Host-Client-Server 구조 및 초기화 시퀀스 SVG ② MCP Context 3요소(Tools·Resources·Prompts) 인터랙티브 카드 ③ MCP vs SKILL 폴더 구조 비교 ④ 에이전트 프로토콜 스택 레이어(MCP · A2A · AG-UI)

- [x] **#17 (`seriesOrder: 4`)** · `nocode-ai-agent-langflow-crewai`
  - **제목**: 노코드 AI 에이전트 개발 실전: LangFlow(RAG·MCP)와 CrewAI Studio(멀티 에이전트)
  - **분류**: `tech-dev` / `agent-protocols` · **모드**: `html-hybrid` (`.mdx`)
  - **근거 자료**: `reference/강의자료/사내 강의/2025년 담당교육 1/02_AI_Agent_Dev_Framework_LangFlow_20251126.pptx`, `03_AI_Agent_Dev_Framework_CrewAIStudio_20251126.pptx`
  - **계획 그래픽**: ① LangFlow vs CrewAI Studio 선택 기준 비교 카드 ② LangFlow RAG + Tool + MCP 연결 흐름 SVG ③ CrewAI 멀티 에이전트(입력 파서→검색→액션→결과 작성) 파이프라인 ④ 실전 배포·스케줄링 체크리스트
  - **정제 포인트**: API 키·개인 계정 캡처 텍스트 등은 제외하고 범용 아키텍처·설정 흐름만 정리

---

## 실무 가이드 & 인터랙티브 레퍼런스 (2편)

`category: "practice-notes"`

- [x] **#17** · `medical-ai-dev-toolkit-and-career-qa`
  - **제목**: 의료 AI 개발자 실무 도구와 커리어 Q&A: 환경 선정·데이터 전략·Docker·AI 페어프로그래밍
  - **분류**: `practice-notes` / `dev-career` · **모드**: `html-hybrid` (`.mdx`)
  - **근거 자료**: `reference/강의자료/사외 강의/202511 연세대학교 전문가특강/20251122_연세대_전문가특강.pptx` (S14~S29)
  - **계획 그래픽**: ① On-device vs On-premise vs Cloud 결정 트리 SVG ② 모델 성능 vs 속도·데이터 확보 전략 비교표 ③ Docker·Git·AI 페어프로그래밍 실무 스택 카드 ④ 커리어·미래 준비 Q&A 아코디언 위젯
  - **정제 포인트**: 원자료의 보조 개인 이메일 및 실명/소속 노출 금지 (`arapodcho@gmail.com`만 허용)

- [x] **#18** · `healthcare-ai-glossary-and-agencies`
  - **제목**: 의료 IT·규제·AI 실무 용어집 & 핵심 기관 레퍼런스
  - **분류**: `practice-notes` / `glossary-refs` · **모드**: `html-standalone` (`public/html/healthcare-ai-glossary-and-agencies/index.html` + wrapper `.md`)
  - **근거 자료**: `reference/강의자료/사내 강의/2026년 의료사업 노하우/부록_용어집·주요기관.docx`, `1~5권` 핵심 용어·출처 기관 정리
  - **계획 그래픽**: ① 실시간 검색 + 카테고리 필터(의료산업·병원IT·데이터표준·규제/수가·의료AI·LLM/Agent) 독립형 HTML 앱 ② 주요 국내외 기관·정보원 카드 디렉터리 ③ 라이트/다크 자동 동기화 & WCAG AA 대비 준수
