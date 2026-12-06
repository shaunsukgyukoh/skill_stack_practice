import { createTeamProjectTemplate } from "./team-project-practice.js";

export const capstone = {
  title: "문서 지식 탐색 서비스",
  tagline: "배운 기술을 이어 붙여 하나의 운영 가능한 AI 서비스를 만듭니다.",
  brief: "사용자가 문서를 등록하고 질문하면 근거 문단과 함께 답하는 소규모 내부 지식 서비스입니다. 일반 RAG와 GraphRAG를 같은 질문셋으로 비교하고, 답변 품질·지연·비용을 확인합니다.",
  stages: [
    { number: 1, title: "문제와 계약 정하기", skills: ["Harness Engineering", "Git", "SQLite"], work: "대상 사용자와 허용 문서·질문 범위를 정의합니다. 문서 ID, 상태, 원문 위치를 다루는 간단한 데이터 모델을 정하고 우선 SQLite로 빠르게 검증합니다.", evidence: "requirements.md, architecture.md, 위험·완료 기준, 초기 Git history", exit: "팀원이 같은 입력과 기준으로 성공·실패를 재현할 수 있어요." },
    { number: 2, title: "재현 가능한 수집 만들기", skills: ["Docker Compose", "FastAPI", "PostgreSQL", "Redis Streams", "Hugging Face"], work: "FastAPI로 문서를 접수하고 metadata를 PostgreSQL에 저장합니다. Redis Stream으로 비동기 ingest를 전달한 뒤 worker가 Hugging Face의 tokenizer/embedding 도구를 사용해 chunk와 모델 revision을 기록합니다.", evidence: "Compose 로컬 스택, API 계약, 재시도 가능한 ingest worker, 중복 업로드 테스트", exit: "worker를 중단 후 재시작해도 문서 중복 없이 ingest가 이어져요." },
    { number: 3, title: "두 가지 검색 방식 비교", skills: ["Qdrant", "Neo4j", "RAG", "GraphRAG"], work: "chunk 임베딩을 Qdrant에 넣고 문서·entity·관계와 출처 위치를 그래프에 연결합니다. 같은 질문셋으로 vector/hybrid RAG와 GraphRAG local/global 질의를 비교합니다.", evidence: "검색 결과·근거 출처, 질문별 Recall@k/MRR, GraphRAG 색인 비용", exit: "근거 문서를 찾지 못한 답변과 잘못된 entity 연결을 식별할 수 있어요." },
    { number: 4, title: "답변·평가 계기판 연결", skills: ["FastAPI", "MLflow", "Evidently"], work: "질문 API가 검색 근거와 인용을 반환하게 하고 답을 모르면 응답을 유보합니다. 고정 golden set으로 실행을 비교해 MLflow에 설정·지표·산출물을 남기고 데이터 품질 변화도 Evidently로 확인합니다.", evidence: "OpenAPI 계약, golden set, MLflow 비교, data quality/drift 리포트", exit: "이전 모델·색인과 새 변경의 품질 차이를 설명할 수 있어요." },
    { number: 5, title: "운영 상태 관찰하기", skills: ["Prometheus", "Grafana", "PostgreSQL", "Docker Compose"], work: "요청 수, 오류율, p95 지연, queue lag, ingest 실패, 검색 적중률을 측정합니다. Grafana 화면은 사용자 영향 질문에 답하고 백업·복원·권한 runbook과 연결합니다.", evidence: "Prometheus 수집·경보, Grafana 운영 대시보드, PostgreSQL 복원 시험", exit: "질문 한 건이 지연될 때 어느 구간에서 막혔는지 조사할 수 있어요." },
    { number: 6, title: "검토하고 안전하게 공개하기", skills: ["Harness Engineering", "Git", "전체 스택"], work: "명세·에이전트 지침·최소 권한 도구를 준비하고 테스트를 품질 gate로 둡니다. 코드 리뷰와 함께 검색 품질, 개인정보 경계, 비용 상한, 롤백·삭제 경로를 검토해 작게 배포합니다.", evidence: "검증 리포트, PR diff, 운영 ADR, 장애 복구·문서 삭제 테스트, 실제 수행범위 메모", exit: "무엇을 자동화했고 무엇을 직접 검증했는지 근거로 설명할 수 있어요." },
  ],
  note: "이 프로젝트는 학습용 출발점입니다. 실제 고객 문서, 개인 정보, 운영 비밀 대신 공개·가짜 데이터를 사용하세요. 작은 문항 테스트는 품질의 전부가 아니므로 사람의 검토, 실제 부하·복구 실험, 보안 검토로 보완해야 합니다.",
};

export function createCapstoneTemplate() {
  return `# 문서 지식 탐색 서비스 — 실습 기록\n\n${capstone.brief}\n\n## 문제와 사용자\n- 사용자 / 질문 유형:\n- 사용할 문서와 허용 범위:\n- 성공 기준과 실패 시 동작:\n\n## 비교할 검색 방식\n- 일반 RAG:\n- GraphRAG local/global:\n- golden question set 및 정답 근거:\n\n## 평가와 운영 목표\n- Retrieval / answer quality:\n- p95 latency / 비용 상한:\n- 개인정보·권한 경계:\n- 백업·삭제·rollback:\n\n## 단계별 결과물\n${capstone.stages.map((stage) => `### ${stage.number}. ${stage.title}\n- 관련 기술: ${stage.skills.join(", ")}\n- 과제: ${stage.work}\n- 제출 증거: ${stage.evidence}\n`).join("\n")}\n## 실제 수행 내역\n이 파일에는 내가 직접 수행하고 검증한 사실만 기록합니다.\n- 수행 일자 / commit:\n- 테스트 환경과 결과:\n- 내가 직접 결정·구현·운영한 부분:\n- 한계와 미완료 항목:\n\n${createTeamProjectTemplate()}\n\n${capstone.note}\n`;
}
