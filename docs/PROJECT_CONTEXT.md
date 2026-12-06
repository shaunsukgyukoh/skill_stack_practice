# 프로젝트 context / 이어가기 메모

## 사용자 목표
한국어를 기본으로 모든 경험 수준의 사용자가 16개 스택을 기초부터 실무 설계까지 1~5단계로 학습하고 문제를 풀어 현재 역량을 점검한다. iPhone에서 앱스토어 설치 없이 쓸 수 있는 PWA를 제공한다. 기획·요구사항·체크리스트·품질 근거 등 Harness Engineering 문서를 유지하고 검증 상태를 정확히 드러낸다.

## 결정된 범위
- 정적·오프라인 우선 PWA; 프런트엔드/정적 호스팅만 사용
- 학습 진도는 localStorage. 서버·회원가입·동기화는 1차 범위 밖
- localStorage는 암호화 저장소가 아니며 민감정보를 저장하지 않도록 알린다
- 16개 지정 기술 × 레벨 1~5 = 80 학습 단위
- 기술별 5문항 진단과 20문항 종합 모의고사
- 진단은 제한된 문항에 근거한 추정치이며 이력서/경력 증명은 아님
- 상대경로와 hash route로 GitHub Pages 하위 경로 지원
- 현재 저장소는 public; Pages workflow는 `main` push 후 배포하고 `workflow_dispatch`도 지원
- 종합 프로젝트는 `src/data/capstone.js`와 `docs/capstone.md`가 source of truth

## 저장소 상태 (최종 갱신 시 수정)
- 원격: `https://github.com/shaunsukgyukoh/skill_stack_practice.git`
- 초기 조사 당시 저장소는 비공개·빈 저장소이며 기본 브랜치가 없었음; 이후 사용자가 public으로 변경함
- Pages URL: `https://shaunsukgyukoh.github.io/skill_stack_practice/`; public, HTTPS enforced, workflow 방식
- 2026-12-07 배포 성공: GitHub Actions run `47674247042`, all-level copy/Pages 활성화 commit `b846d325a50a21c21093c80c712c44f9851fc8f3`; 공개 홈 URL HTTP 200 확인
- 배포 상태 문서화 commit `735ec0c`도 Pages 재배포와 quality checks를 통과함
- 현재 `main`에는 위 변경과 배포 상태 기록이 push됨; 이전 PR #1 squash merge commit은 `ba97b7e573075d3eba91ac8d12c7e0e4adf5523b`
- PR 및 `main` push의 GitHub Actions `Quality checks`가 성공함
- GitHub CLI는 `shaunsukgyukoh`로 인증됨; 토큰을 어떤 파일에도 저장하지 말 것
- 본 프로젝트는 첫 commit부터 시작하므로 없는 base branch/PR을 있다고 가정하지 말 것
- 현재 공개 URL이 확인됨; iPhone 실기기 설치·오프라인 검증을 한 것처럼 주장하지 말 것

## 변경 경계
- 콘텐츠/답안 수정 시 공식 참조와 `npm test` 콘텐츠 검사 업데이트
- URL, 저장 스키마, 점수 해석 변경 시 요구사항·아키텍처·체크리스트도 수정
- 원격 저장소 visibility 변경 금지
- iPhone 실기기 확인을 한 것처럼 주장 금지

## 최근 작업 / 다음 단계
1. 프로토타입·Harness 문서·80개 과정·종합 프로젝트 구현: 완료
2. 자동 테스트 15/15·빌드·로컬 브라우저 확인: 완료; 결과 `docs/quality-report.md`
3. Git 초기 브랜치·push·PR #1 merge: 완료
4. Pages 초기 설정·배포·실제 URL HTTP 검증: 완료; iPhone 실기기 확인은 미완료

계속하기 전에 이 파일, `AGENTS.md`, `docs/requirements.md`, `docs/quality-report.md`를 다시 읽고 위 상태를 실제 명령 결과로 갱신한다.
