# 계획과 완료 체크리스트

## 작업 흐름

1. 제품 목표, 경계, 평가 방식을 명세한다.
2. 과정 데이터·채점·진도 저장을 독립 모듈로 만든다.
3. 모바일 우선 UI·접근성·PWA를 구현한다.
4. 콘텐츠 무결성 및 핵심 흐름에 대한 mock test를 실행한다.
5. 정적 빌드 산출물과 GitHub Pages workflow를 검사한다.
6. 결과를 품질 리포트/context에 기록한다.
7. 저장소 기본 브랜치가 없으면 안전하게 초기 브랜치를 확정하고, 검증 완료 커밋을 push한다.
8. Actions/Pages 권한 상태를 확인하고 성공한 경우에만 온라인 URL을 확인한다.

## 구현 체크리스트

- [x] 요구사항·제품 브리프·아키텍처·ADR 작성
- [x] 16개 기술, 4개 트랙, 단계별 성취 흐름 설계
- [x] 16개 기술 × 5개 레벨 × 3개 단원, 총 240개 실습·예시·증거·문항 구성
- [x] 기술별 공식 참조와 레벨 1~5 성취 경계 정의
- [x] 전체 스택 종합 프로젝트와 팀 프로젝트 커뮤니케이션 플레이북·템플릿 작성
- [x] 레벨별 3문항 점검, 기술별 15문항 진단(각 레벨 2/3 기준), 40문항 균형 모의고사 구현
- [x] 브라우저 진도 저장과 백업 복원 구현
- [x] schema v1의 이전 진단·단계점검 기록 호환 유지
- [x] 학습 이력 리포트 내보내기 구현
- [x] 모바일 반응형 UI와 접근성 기본선 구현
- [x] PWA manifest·아이콘·동일 origin 캐시 구현
- [x] GitHub Pages workflow 작성
- [x] iPhone 사용·호스팅 문서화; 저장소를 공개한 뒤 `main` push 자동 배포 설정
- [x] 자동 테스트 22개 통과 및 이번 mock test 오류 조사 기록
- [x] 정적 빌드 확인
- [x] 로컬 HTTP smoke·6개 route render·responsive CSS 확인
- [ ] iPhone Safari의 실기기 설치·오프라인 검증
- [x] `main`에 push, PR #1 CI 통과, squash merge 완료
- [x] PR #2 mock/quality checks 통과 후 squash merge (commit `e8981b9`)
- [x] Pages public/HTTPS 권한, 배포 workflow run `47691165503` 성공; 최신 심화 콘텐츠 public URL HTTP 200 확인 (2026-12-07)

실기기 검증은 현재 이 세션에 연결된 iPhone이 없어 완료로 표시하지 않는다.

## 교육 콘텐츠 확장 완료 기준

- [x] 16개 기술 전부 5개 레벨과 레벨당 3개 학습 단원을 가진다.
- [x] 160개 심화 단원 각각 설명·예시·과제·제출 증거·4지선다·해설이 있다.
- [x] 학습 화면은 세 단원과 단계별 팀 실무 과제를 한 눈에 연결한다.
- [x] 통합 프로젝트에 kickoff, backlog/estimate, 설계 계약, PR 리뷰, 릴리스, incident, handoff/회고를 연결한다.
- [x] quality report/context와 변경 번호를 검사 결과로 갱신한다.
- [x] 저장소에 push 후 Pages 배포의 새 workflow 결과와 공개 콘텐츠를 확인한다.
