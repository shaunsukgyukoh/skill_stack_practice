# 프로젝트 context / 이어가기 메모

## 제품 목표

한국어 기반의 iPhone 친화적 정적 PWA에서 16개 기술을 5개 성취 레벨로 학습·점검한다. 기술 지식뿐 아니라 팀 프로젝트 참여, 의사소통, 리뷰, 운영과 인수인계에 필요한 결과물을 연습하게 한다. 프로젝트 문서와 검증 근거를 버전 관리해 세션이 바뀌어도 범위와 상태가 이어지게 한다.

## 확정한 제품 규칙

- 프런트엔드와 static hosting만 사용한다. 로그인, 서버, 기기 간 자동 동기화는 현재 범위 밖이다.
- 학습 데이터는 브라우저 localStorage에만 남는다. 암호화 저장소가 아니므로 민감 정보는 입력하지 않는다.
- 대상 기술은 Git, Docker Compose, Hugging Face, MLflow, Evidently, Prometheus, Grafana, SQLite, FastAPI, PostgreSQL, Redis Streams, Neo4j, Qdrant, RAG, GraphRAG, Harness Engineering이다.
- 기술마다 5레벨이며 각 레벨은 기본 개요와 심화 단원 2개를 제공한다: 16 × 5 × 3 = 240단원.
- 심화 160단원은 제목, 학습 목표, 설명, 작업 예시, 수행 과제, 제출 증거, 질문·정답·설명을 갖춘다. 객관식 답안은 기술 진단/모의고사 데이터로 유지하고, 학습 화면은 240단원 모두 주관식 이해 카드로 보여준다. 기술별 링크는 공식 문서를 가리킨다.
- 기술 진단은 레벨당 3문항, 총 15문항이다. 각 레벨 2/3 이상 정답을 통과로 보고, 앞에서부터 연속 통과한 마지막 레벨을 학습용 추정치로 표시한다.
- 새 학습 이해 확인은 해당 레벨의 개요+심화 단원 각각 한 장, 총 3장의 주관식 카드다. 답을 먼저 작성한 다음 접힌 예시 답안을 펼쳐 비교하며 점수나 기록은 만들지 않는다. 기존 객관식 단계 점검 기록은 읽기 호환을 유지한다.
- 종합 모의고사는 40문항, 16개 기술 각각 2~3문항이며 중복 문항이 없다.
- 면접 준비 은행은 첨부에서 옮긴 질문 30개와 자체 보완한 기술별 질문으로 총 90개다. 각 기술은 Level 1~5를 포함하며 질문마다 답변 예시·평가 포인트 3개·후속 질문·공식 참조를 제공한다.
- 면접 질문은 화면에서 기술·레벨·한국어 키워드로 필터링한다. 예시 답변은 교육 자료이며 개인의 업무 경험이나 전문성을 증명하지 않는다. 입력한 연습 답변은 앱에 저장하지 않는다.
- 로컬 progress schema는 v1을 유지한다. 이전 5문항 진단과 과거 객관식 단계 점검 백업의 원래 문항 ID·점수 해석을 보존한다. 새 주관식 카드 응답은 저장하지 않는다.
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
- src/lib/assessment.js: 15문항 진단·40문항 mock·과거 객관식 단계 점검 기록 호환.
- src/lib/flashcards.js: 레벨별 주관식 이해 카드 생성; 답은 화면에서 가리고 입력은 저장하지 않는다.
- src/data/interview-questions.js 및 src/lib/interview.js: 면접 문항·답변·공식 참조·필터링.
- docs/interview-preparation.md: 면접 연습 방법과 점수·답안 해석 원칙.
- src/lib/progress.js: schema v1 검증, 신규/레거시 기록, report.
- src/data/capstone.js와 docs/capstone.md: 통합 서비스와 기술 milestone.
- docs/team-project-practice.md: 동료가 검토 가능한 팀 업무 연습용 플레이북.

## 저장소·배포 상태

- 저장소: https://github.com/shaunsukgyukoh/skill_stack_practice
- 기본 브랜치: main. 원격 alias는 origin이다. 원격 visibility는 바꾸지 않는다.
- 공개 GitHub Pages: https://shaunsukgyukoh.github.io/skill_stack_practice/ (2026-12-07에 HTTP 200 확인).
- 초기 배포 workflow run: 47674247042. 초기 배포 커밋은 b846d325a50a21c21093c80c712c44f9851fc8f3.
- GitHub CLI 연결 계정은 shaunsukgyukoh였다. credential/token은 출력·문서·소스에 저장하지 않는다.
- 이전 작업에서 PR #1은 squash merge됐고 Actions quality checks가 통과했다.
- 콘텐츠 확장 PR #2는 2026-12-07에 merge commit e8981b94c61c9d44e99caf72c822b58bdd3edc5b로 squash merge됐다.
- main quality run 47691165571과 Pages deploy run 47691165503이 모두 성공했다.
- 공개 URL, 심화 단원, 팀 프로젝트 파일, 새 assessment 파일은 콘텐츠 문자열을 포함한 HTTP 200 응답을 반환했다.
- 면접 준비 PR #6은 2026-12-07에 merge commit 85ce4d49597b2d33b89b8445b8032976acc94b9b로 squash merge됐다.
- PR quality runs 47721257578과 47721289179, main quality run 47721350595, Pages deploy run 47721350645가 모두 성공했다.
- 공개 면접 화면 https://shaunsukgyukoh.github.io/skill_stack_practice/#/interview 에서 90 QUESTIONS 표시와 첨부 Self-Attention 질문을 확인했다. 로컬 브라우저에서는 검색·기술·레벨 필터와 답변 공개 동작을 확인했다.

## 현재 구현 상태 (2026-12-07)

- 주관식 카드 변경 PR #8은 2026-12-07에 squash merge됐다. 기능 반영 commit은 `0c79a9a1c3314295c1def8f07a71f154b968fa83`이며, 검증 결과는 문서 PR #9에 기록됐다.
- 240개 학습 단원, 단원별 주관식 이해 카드, 기술별 15문항 진단, 40문항 모의고사 적용.
- 결과에는 레벨별 점수와 2/3 pass rule 표시. 기존 schema v1 5문항 결과는 원래 option order 및 1/1 rule을 사용.
- 프로젝트 course에 팀 운영 practice, lifecycle 7단계, role map, issue/PR/ADR/incident/status 템플릿, 동료 review rubric 추가.
- mock test 중 발견된 6개 malformed question argument를 보정했고 모든 160개 심화 단원 데이터 audit에서 quiz의 question, 4개 options, text explanation을 확인함.
- 면접 준비 은행은 90개 질문(첨부 질문 30개 포함)이며 기술별 5~16개, 모든 기술에 Level 1~5가 있다. 각 질문에는 답변 예시, 평가 포인트 3개, 후속 질문과 참조 문서가 있다.
- 면접 준비 기능 검증은 25 tests / 25 pass였다. 이번 flashcard 변경은 2026-12-07 로컬에서 `npm test` 26/26, `npm run build`, `git diff --check`가 통과했다. PR push run `47795377628`과 PR 검사 `47795418836`, main 품질 검사 `47795521276`, Pages 배포 `47795521262`가 모두 성공했다. Docker Compose Level 1 route render smoke에서 코드 예시 2개, 주관식 답안 입력란 3개, 기본 접힘 카드 3개를 확인하고 이전 점수형 단계 버튼이 없는 것을 확인했다.
- 실제 브라우저의 시각적 viewport/키보드 점검은 이번 변경에서 수행하지 않았다. 플래시카드의 320px 반응형 화면을 기기에서 확인하기 전까지 시각적 점검 상태를 미확인으로 둔다.
- 기존 main의 GitHub Actions 품질 검사 run 47721350595와 Pages deploy run 47721350645도 성공했다. 공개 면접 화면에서 90개 질문과 사용자 제공 질문 표시를 확인했다. 이번 배포 후 공개 사이트 root와 `src/main.js`, `src/lib/flashcards.js`가 HTTP 200이며, 주관식 입력·답안 공개 텍스트가 배포 산출물에 포함됨을 확인했다.
- 세션에서는 실제 iPhone Safari 및 시각적 viewport 캡처를 하지 않았다. iPhone 설치·오프라인 확인은 미완료다.
- 실행 로그에 기존 GitHub Actions가 Node.js 20에서 Node.js 24로 강제 실행되는 deprecation annotation이 있었다. 통과를 막진 않았으며 action 세대 갱신은 별도 유지보수 항목이다.

## 다음 작업 순서

1. iPhone 실기기 설치·오프라인 검증을 사용자가 요청하거나 기기를 연결하면 수행하고, 그 전까지 미검증으로 표시한다.
2. GitHub Action Node.js deprecation warning을 다룰 때 공식 호환 버전을 확인하고 변경 후 workflow를 검증한다.

## 변경 경계와 주의점

- 문항·답안 수정은 콘텐츠 테스트와 함께 갱신한다. 평가 규칙 변경은 explain/result/report, 요구사항, architecture, checklist, context와 모두 일치시킨다.
- localStorage schema를 올리지 않았다. 신규 questionId는 skillId:level:slot이며 구 skillId:level ID는 이전 화면 호환에만 사용한다.
- 실제 측정하지 않은 모델 성능·보안·실무 역량·배포 성공을 주장하지 않는다.
- 대형 콘텐츠 저장소 전체를 한 번에 생성/덮어쓰지 말고 관련 source 문서를 확인하며 변경한다.
