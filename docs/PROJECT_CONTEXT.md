# 프로젝트 context / 이어가기 메모

## 제품 목표

한국어 기반의 iPhone 친화적 정적 PWA에서 16개 기술을 5개 성취 레벨로 학습·점검한다. 기술 지식뿐 아니라 팀 프로젝트 참여, 의사소통, 리뷰, 운영과 인수인계에 필요한 결과물을 연습하게 한다. 프로젝트 문서와 검증 근거를 버전 관리해 세션이 바뀌어도 범위와 상태가 이어지게 한다.

## 확정한 제품 규칙

- 프런트엔드와 static hosting만 사용한다. 로그인, 서버, 기기 간 자동 동기화는 현재 범위 밖이다.
- 학습 데이터는 브라우저 localStorage에만 남는다. 암호화 저장소가 아니므로 민감 정보는 입력하지 않는다.
- 대상 기술은 Git, Docker Compose, Hugging Face, MLflow, Evidently, Prometheus, Grafana, SQLite, FastAPI, PostgreSQL, Redis Streams, Neo4j, Qdrant, RAG, GraphRAG, Harness Engineering이다.
- 기술마다 5레벨이며 각 레벨은 기본 개요와 심화 단원 2개를 제공한다: 16 × 5 × 3 = 240단원.
- 심화 160단원은 제목, 학습 목표, 설명, 작업 예시, 수행 과제, 제출 증거, 4지선다 문항과 해설을 갖춘다. 기술별 링크는 공식 문서를 가리킨다.
- 기술 진단은 레벨당 3문항, 총 15문항이다. 각 레벨 2/3 이상 정답을 통과로 보고, 앞에서부터 연속 통과한 마지막 레벨을 학습용 추정치로 표시한다.
- 단계 점검은 해당 레벨의 개요+심화 단원 각각 1문항, 총 3문항이다.
- 종합 모의고사는 40문항, 16개 기술 각각 2~3문항이며 중복 문항이 없다.
- 로컬 progress schema는 v1을 유지한다. 이전 5문항 진단과 한 문제 단계 퀴즈 백업의 원래 문항 ID·점수 해석을 보존한다.
- 완료 여부·퀴즈 결과는 실제 업무 능력이나 자격의 증거가 아니다. 이력서에는 직접 수행한 결과물, 역할, 검증 범위를 함께 기술하도록 안내한다.
- 팀 과정은 kickoff, 범위/backlog/추정, 설계 계약/ADR, issue·branch·PR/review, 통합·release, incident 소통, handoff/회고를 다룬다.
- 공개 사이트의 설명은 특정 사용자의 이력이나 학습 수준을 가정하지 않는다. 기초 학습부터 실무 운영·설계까지의 제품 범위로만 표현한다.
- Pages hash route와 asset은 저장소 subpath에서 동작해야 한다. iPhone에서 URL로 접속은 가능하지만 실기기 설치·오프라인 검증을 했다고 주장하지 않는다.

## Source of truth

- AGENTS.md: 저장소 규칙과 품질 gate.
- docs/requirements.md: 제품 수용 기준.
- docs/content-policy.md: 레벨 경계·출처·점수 해석.
- src/data/curriculum.js: 기술 메타데이터·기존 레벨 개요·공식 참조·진도 ID.
- src/data/training-modules.js: 160개 기술 심화 단원과 단계별 팀 연습.
- src/data/team-project-practice.js: 프로젝트 lifecycle, 역할, 템플릿, rubric.
- src/lib/assessment.js: 15문항 진단·3문항 stage quiz·40문항 mock·레거시 ID·통과 기준.
- src/lib/progress.js: schema v1 검증, 신규/레거시 기록, report.
- src/data/capstone.js와 docs/capstone.md: 통합 서비스와 기술 milestone.
- docs/team-project-practice.md: 동료가 검토 가능한 팀 업무 연습용 플레이북.

## 저장소·배포 상태

- 저장소: https://github.com/shaunsukgyukoh/skill_stack_practice
- 기본 브랜치: main. 원격 alias는 origin이다. 원격 visibility는 바꾸지 않는다.
- 공개 GitHub Pages: https://shaunsukgyukoh.github.io/skill_stack_practice/ (2026-12-07에 HTTP 200 확인).
- 직전 확인 배포 workflow run: 47674247042. 초기 배포 커밋은 b846d325a50a21c21093c80c712c44f9851fc8f3, 이후 운영 문서 변경도 Pages에 반영됐었다.
- GitHub CLI 연결 계정은 shaunsukgyukoh였다. credential/token은 출력·문서·소스에 저장하지 않는다.
- 이전 작업에서 PR #1은 squash merge됐고 Actions quality checks가 통과했다. 이번 변경의 새 workflow 결과는 배포 전 다시 확인한다.

## 현재 변경 작업 (2026-12-07)

- 콘텐츠·평가·UI·문서·테스트 변경을 main 작업 트리에 적용 중이다. 현재 기준 commit은 0419028이다. 아직 새 변경을 push/배포했다고 가정하지 않는다.
- 240개 학습 단원, 레벨별 3문항 학습 점검, 기술별 15문항 진단, 40문항 모의고사 적용.
- 결과에는 레벨별 점수와 2/3 pass rule 표시. 기존 schema v1 5문항 결과는 원래 option order 및 1/1 rule을 사용.
- 프로젝트 course에 팀 운영 practice, lifecycle 7단계, role map, issue/PR/ADR/incident/status 템플릿, 동료 review rubric 추가.
- mock test 중 발견된 6개 malformed question argument를 보정했고 모든 160개 심화 단원 데이터 audit에서 quiz의 question, 4개 options, text explanation을 확인함.
- 현재 자동 테스트와 빌드: npm run check 통과, 22 tests / 22 pass / 0 fail. 로컬 HTTP 주소 7개와 화면 route render 6개 통과. 실기기/시각적 브라우저 검증은 안 했다.

## 다음 작업 순서

1. README·requirements·checklist·quality report·context 간 단원 수·평가 규칙·status를 맞춘다.
2. 사용자 개인의 배경을 단정하는 표현과 이전 평가 수량 표기가 제품 화면에 남지 않았는지 재확인한다.
3. git diff --check와 npm run check를 마지막으로 실행한다.
4. mock test/build/route smoke 성공을 확인한 뒤 사용자의 기존 지시에 따라 commit, push, merge를 진행한다.
5. 새 workflow와 공개 Pages URL이 신규 콘텐츠를 제공하는지 확인한 결과를 기록한다.
6. iPhone 실기기 설치·오프라인 여부는 직접 확인 전까지 미검증으로 표시한다.

## 변경 경계와 주의점

- 문항·답안 수정은 콘텐츠 테스트와 함께 갱신한다. 평가 규칙 변경은 explain/result/report, 요구사항, architecture, checklist, context와 모두 일치시킨다.
- localStorage schema를 올리지 않았다. 신규 questionId는 skillId:level:slot이며 구 skillId:level ID는 이전 화면 호환에만 사용한다.
- 실제 측정하지 않은 모델 성능·보안·실무 역량·배포 성공을 주장하지 않는다.
- 대형 콘텐츠 저장소 전체를 한 번에 생성/덮어쓰지 말고 관련 source 문서를 확인하며 변경한다.
