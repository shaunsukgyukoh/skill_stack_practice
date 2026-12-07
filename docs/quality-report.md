# 품질·mock test 기록

## 과정 확장 검증 — 2026-12-07

| 확인 | 결과 | 확인 근거 |
|---|---|---|
| 16개 기술 × 5레벨 × 레벨당 3단원 | 통과, 240단원 | curriculum test가 각 기술·레벨과 160개 심화 단원의 필수 필드를 검사 |
| 심화 단원의 문항·선택지·해설 데이터 무결성 | 통과, 160/160 | 중복 보기, 답 인덱스, 질문부호, 해설 유형 및 길이 검사; malformed argument 6곳 보정 후 통과 |
| 기술별 진단과 레벨 판정 | 통과, 15문항/기술 | 각 레벨 3문항, 2/3 통과 기준, 선행 레벨 실패 시 중단, 레거시 5문항 추정 회귀 확인 |
| 단계별 점검 | 통과, 3문항/레벨 | 기존 개요와 두 심화 단원이 각각 한 문제를 제공 |
| 종합 mock test | 통과, 40/40 | 모든 기술 포함, 기술별 2~3문항, 서로 다른 레벨 표본, 정답 40개 채점 확인 |
| 전체 문항 은행 선택 | 통과, 240/240 unique | 모든 기술·레벨·단원 문항을 중복 없이 선택하고 100% 채점 확인 |
| 실무 수행 자기 점검 | 통과, 레벨별 4개 기준 | 개념·재현·실패 대응·협업 증거 rubric, 0~2점 경계와 peer review readiness 판정 테스트 |
| 진도 백업/복원과 schema v1 이전 기록 | 통과 | 신규 15문항·3문항 단계 점검 round-trip, 예전 5문항 기록 결과 렌더/추정, 손상 데이터 거부 |
| 통합 프로젝트 및 팀 협업 과정 | 통과 | 전체 기술 6개 capstone milestone, 팀 lifecycle 7단계, 역할·이슈/PR/ADR/incident/status 템플릿·rubric 검사 |
| 자동 테스트 | 통과, 23/23 | npm run check 안의 npm test, 실패 0 |
| 정적 사이트 빌드 | 통과 | npm run check 안의 npm run build |
| 로컬 HTTP smoke | 통과, 7개 주소 모두 200 | 홈, main JS, training data, team data, CSS, manifest, service worker |
| 주요 화면 route render | 통과, 6개 route | 단계 학습, 모의고사, 기술 진단, capstone/팀 실습, 진행 리포트, 2/3 단계 통과 결과 markup 검사 |
| 반응형 스타일 구조 | 통과 | 600px breakpoint 및 예제 코드 줄바꿈 규칙 존재 확인; 실기기 화면 렌더링과 VoiceOver는 미확인 |
| 실제 iPhone Safari·홈 화면 설치·오프라인 | 미확인 | 이 세션에서 연결된 iPhone으로 실행하지 않음 |
| GitHub Actions 품질 검사 | 통과 | main push run [47693920551](https://github.com/shaunsukgyukoh/skill_stack_practice/actions/runs/47693920551) 성공, 23개 테스트와 빌드 |
| GitHub Pages 새 배포 | 통과 | deploy run [47693920470](https://github.com/shaunsukgyukoh/skill_stack_practice/actions/runs/47693920470) 성공; 공개 홈 및 수행 루브릭 파일 HTTP 200, 최신 콘텐츠 포함 |

## 오류 조사 기록

1. content audit에서 Git, Docker Compose, Hugging Face, Evidently의 일부 심화 문항 함수 인자가 밀리거나 해설이 배열로 저장된 경우 6개를 찾았다. 교육 화면에서 엉뚱한 보기나 객체 해설이 나오기 전에 문제·정답·오답·해설을 올바른 위치로 바로잡고 모든 심화 문항의 구조 검사를 실행했다.
2. 진단 수량 증가 후에도 이전 브라우저 백업의 문항 ID를 새 형식으로 덮어쓰면 선택한 보기와 옛 결과 해설이 어긋날 수 있었다. schema v1을 유지하고 이전 ID 별도 색인과 이전 답 순서·추정 규칙을 보존하는 회귀 테스트를 추가했다.
3. 모의고사를 첫 두 문항 순서대로 선택하면 기술 수는 균등해도 모든 문제가 첫 레벨에 몰릴 수 있었다. 기술별 2~3개를 여러 레벨에서 추출하도록 바꾸고 표본 레벨 범위를 자동 점검했다.
4. 첫 route smoke assertion은 실제 표기와 맞지 않는 팀 실습 문구를 검사했다. 제품 화면에는 해당 섹션이 이미 렌더됐고 assertion을 실제 label인 TEAM PRACTICE로 고쳐 관련 여섯 route를 다시 통과했다.

## 면접 준비 기능 검증 — 2026-12-07

| 확인 | 결과 | 확인 근거 |
|---|---|---|
| 사용자가 제공한 면접 질문 | 통과, 질문 30개 | 첨부 질문 제목 30개를 원문과 대조하고 기술 교육과정에 매핑 |
| 기술별·레벨별 면접 질문 은행 | 통과, 전체 90개 | 16개 기술 각각 5개 이상, Level 1~5 전체 포함; 질문마다 답변 예시·평가 포인트 3개·후속 질문·관련 공식 참조 제공 |
| 면접 데이터와 필터 로직 | 통과 | 25개 테스트 중 면접 콘텐츠 무결성 1개, 기술·레벨·한국어 검색 조합 필터 1개 통과 |
| 로컬 면접 화면 smoke | 통과 | 브라우저에서 면접 route, 90개 표시, 키워드·기술·레벨 필터, 답변 펼치기 및 평가 포인트·후속 질문 확인 |
| 자동 테스트 | 통과, 25/25 | `npm run check`의 `npm test`, 실패 0 |
| 정적 사이트 빌드 | 통과 | `npm run check`의 `npm run build` |
| PR 검증 | 통과 | PR [#6](https://github.com/shaunsukgyukoh/skill_stack_practice/pull/6), push run [47721257578](https://github.com/shaunsukgyukoh/skill_stack_practice/actions/runs/47721257578) 및 PR run [47721289179](https://github.com/shaunsukgyukoh/skill_stack_practice/actions/runs/47721289179) 모두 성공 |
| main 품질 검사 | 통과 | merge commit `85ce4d4`, run [47721350595](https://github.com/shaunsukgyukoh/skill_stack_practice/actions/runs/47721350595) 성공 |
| GitHub Pages 배포·공개 화면 | 통과 | deploy run [47721350645](https://github.com/shaunsukgyukoh/skill_stack_practice/actions/runs/47721350645) 성공; [공개 면접 화면](https://shaunsukgyukoh.github.io/skill_stack_practice/#/interview)에서 90개 질문과 첨부 질문을 확인 |

## 주관식 학습 카드 변경 — 2026-12-07 (로컬·배포 검증)

| 확인 | 결과 | 확인 근거 |
|---|---|---|
| 이해 확인 카드 데이터 | 통과, 240/240 | 전체 기술·레벨의 개요와 심화 단원을 각각 한 장으로 변환. 모든 문항에 주관식 질문, 답안 예시와 설명이 있고 선택지 속성은 노출하지 않음 |
| 답안 가림과 입력 UI | 통과 | 렌더 테스트가 닫힌 `<details>` 답안과 textarea를 확인. textarea에 값·폼 이름이 없고 응답 저장 로직을 연결하지 않음 |
| 학습 화면 렌더 smoke | 통과 | Docker Compose Level 1 정적 route render에서 작업 예시 2개, 응답란 3개, 접힌 답안 3개를 확인. 점수형 단계 점검 버튼은 없음 |
| 자동 테스트 | 통과, 26/26 | 로컬 `npm test`, 실패 0; PR [#8](https://github.com/shaunsukgyukoh/skill_stack_practice/pull/8) push run [47795377628](https://github.com/shaunsukgyukoh/skill_stack_practice/actions/runs/47795377628), PR run [47795418836](https://github.com/shaunsukgyukoh/skill_stack_practice/actions/runs/47795418836), main quality run [47795521276](https://github.com/shaunsukgyukoh/skill_stack_practice/actions/runs/47795521276) 모두 성공 |
| 정적 사이트 빌드 | 통과 | 로컬 `npm run build`; PR/main workflow의 빌드 단계 통과 |
| diff 형식 검사 | 통과 | `git diff --check` |
| 실제 브라우저 시각·키보드·320px 검사 | 미확인 | 이번 변경에서 실제 브라우저 viewport를 확인하지 않음 |
| PR 병합 | 통과 | [PR #8](https://github.com/shaunsukgyukoh/skill_stack_practice/pull/8) squash merge, main commit `0c79a9a1c3314295c1def8f07a71f154b968fa83` |
| GitHub Pages 배포 | 통과 | [deploy run 47795521262](https://github.com/shaunsukgyukoh/skill_stack_practice/actions/runs/47795521262) 성공 |
| 공개 산출물 확인 | 통과 | [공개 사이트](https://shaunsukgyukoh.github.io/skill_stack_practice/), `src/main.js`, `src/lib/flashcards.js` HTTP 200; 주관식 입력란과 답안 공개 텍스트 존재 |

## 남은 검증 경계

자동 검사는 콘텐츠 구조·답안 데이터·점수 계산·localStorage·빌드 파일을 확인한다. 각 퀴즈의 도메인 정답을 외부 전문가가 승인한 것은 아니며, 본 과정의 레벨 추정도 제한된 문제 표본에 대한 자기 학습 안내다. 실제 프로젝트 결과, 동료의 코드 리뷰, 장애·보안·부하 실험이 전문 역량 평가에 필요하다. 이번 변경은 실제 iPhone, VoiceOver, 홈 화면 설치 및 오프라인 전환을 검증하지 않았다. GitHub Actions는 성공했으며 실행 로그에는 Node.js 20을 쓰던 기존 action들이 Node.js 24 runner로 강제 실행된다는 deprecation annotation도 있었다. 다음 workflow 유지보수 때 action 세대를 함께 갱신한다.
