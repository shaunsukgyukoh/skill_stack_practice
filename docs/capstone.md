# 종합 프로젝트: 문서 지식 탐색 서비스

## 문제
사용자가 문서를 등록하고 질문하면, 서비스가 관련 문단을 찾아 근거 위치와 함께 답한다. 답할 만한 근거가 없으면 모른다고 말한다. 같은 평가 질문으로 표준 RAG와 GraphRAG를 비교한다.

## 기준 구조

```text
문서 등록 API (FastAPI)
  ├─ 메타데이터·작업 상태 → PostgreSQL
  └─ 비동기 event → Redis Streams → worker
         ├─ Hugging Face tokenizer / embedding
         ├─ Qdrant vector + 문서 payload
         └─ Neo4j entities / relations / provenance

질문 API → Qdrant dense/hybrid retrieval ─┐
          → Neo4j/GraphRAG local/global ──┴→ 근거 기반 답변 + citations

평가: golden QA set → MLflow runs / Evidently quality & drift
운영: Prometheus metrics → Grafana dashboard / alert
로컬 재현: Docker Compose · 버전 관리: Git · 품질 harness: 명세 + 테스트 + 검토 gate
```

SQLite는 초기에 데이터 계약을 실험하는 단일 파일 prototype에 사용한다. 공유 동시 쓰기, 역할 권한, 백업·운영 요구가 생기면 PostgreSQL과 비교해 전환한다.

## 마일스톤

1. **요구 정의:** 사용자·문서 범위·권한·정답 기준, 성공 및 실패 조건을 쓰고 repository/README를 만든다.
2. **수집 경로:** FastAPI 문서 접수 → PostgreSQL metadata → Redis Streams worker → 원문 청킹/버전과 embedding. 중복 업로드·재시도를 검증한다.
3. **검색 비교:** Qdrant vector 또는 hybrid 검색과 Neo4j 기반 관계 질의를 구성한다. GraphRAG global/local 방식이 실제 질문군에 필요한지 평가한다.
4. **답변 계약:** 출처가 있는 근거만 반환하고 근거가 약하면 유보한다. prompt injection, 문서 권한, 삭제 요청을 검색 단계에서 다룬다.
5. **평가·관측:** 고정 golden 질문으로 Recall@k/MRR과 답변 근거성을 본다. MLflow에 구성·지표·산출물을 기록하고 Evidently로 입력 품질 변화를 살핀다. Prometheus/Grafana에 오류·지연·queue lag를 표시한다.
6. **운영 훈련:** Docker Compose 환경, 백업 복원, 재처리, 멱등성, 실패 경보를 시험하고 Git PR·자동 테스트·검토·rollback을 수행한다.

각 milestone에는 팀 업무 산출물을 붙인다. 문제 정의에는 사용자·범위·acceptance criteria, 구현 계획에는 작은 작업·owner·의존성·추정 범위, 설계에는 계약과 ADR, 개발에는 issue/PR/review/CI 증거, 릴리스에는 시연·rollback gate, 운영에는 사실과 가설을 분리한 incident update, 종료에는 runbook·handoff·회고 action을 기록한다. 전체 템플릿과 rubric은 [팀 프로젝트·커뮤니케이션 플레이북](team-project-practice.md)에서 확인한다.

## 완료 기준

- 동일한 환경에서 문서 등록, 처리 상태 조회, 근거 포함 질문 응답을 재현할 수 있다.
- worker 재시작 뒤 중복 문서가 생성되지 않으며 처리 실패를 재전달하거나 격리할 수 있다.
- 질문 평가셋, 정답 근거, RAG/GraphRAG 비교 지표와 비용·지연이 저장된다.
- 사용자가 접근할 수 없는 문서가 context에 포함되지 않는지 시험한다.
- 백업 복원, 문서 삭제가 파생 관계·벡터·요약·캐시에 미치는 범위를 기록한다.
- 테스트·한계·실행 절차·직접 수행 범위를 README와 실습 노트에 남긴다.

## 포트폴리오 증거

- 시스템 구조/결정 기록과 작은 API 예제
- 재시도·중복 방지·권한·실패 응답 테스트
- 같은 질문셋에 대한 retrieval/answer 품질, p95 latency, 비용 비교
- MLflow 실험 이력, monitoring dashboard, 복원·삭제 훈련 결과
- commit/PR, 검사 결과, 직접 수행한 범위와 남은 한계
- 이슈·설계 결정·리뷰·장애/릴리스 소통·인수인계 기록과 reviewer 피드백

학습용 공개·가짜 문서로만 시작한다. 자동 테스트와 퀴즈 점수는 운영 가능성이나 전문가 경력을 증명하지 않으므로 코드 리뷰와 실제 부하·보안·복구 검토로 보완해야 한다.
