# 품질·mock test 기록

## 확인 결과 — 2026-12-07

| 확인 | 결과 | 증거 |
|---|---|---|
| 16개 기술 × 5단계, 공식 출처와 단계별 학습/문항 | 통과 | 콘텐츠 완전성 테스트 |
| 진단 난이도·연속 단계 판정·20문항 균형 출제 | 통과 | 평가 단위 테스트 |
| 진도 저장·백업 round-trip·오류/손상 데이터 처리 | 통과 | progress 단위 테스트 |
| 종합 프로젝트에서 16개 기술 연결 | 통과 | capstone 테스트 |
| PWA manifest·아이콘·subpath 상대경로 검사 | 통과 | PWA 정적 검사 |
| 정적 배포 산출물 생성 | 통과 | `npm run build` |
| mock test 독립 풀이 | 통과, 20/20 | 고정 seed 실제 출제 20문항을 풀이하고 채점 함수로 확인 |
| 로컬 HTTP smoke | 통과, 8개 URL 200 | HTML, JS, CSS, manifest, worker, 두 데이터 파일, PNG 확인 |
| 반응형 브라우저 렌더링 | 통과 범위 확인 | Edge headless 390×844 모바일 + 1440×1050 데스크톱 화면, 대시보드와 강의 화면 |
| GitHub Actions PR·main 검사 | 통과 | PR #1 두 검사와 병합 후 `main` push 검사 모두 성공 |
| 실제 iPhone Safari·오프라인 전환 | 미확인 | 연결된 iPhone 없음 |
| GitHub Pages 온라인 공개 | 통과 | Pages workflow run [47674247042](https://github.com/shaunsukgyukoh/skill_stack_practice/actions/runs/47674247042) 성공; 공개 HTTPS URL [HTTP 200](https://shaunsukgyukoh.github.io/skill_stack_practice/) |
| `main` 변경 자동 배포 | 통과 | `.github/workflows/pages.yml`; push로 빌드 및 Pages 게시 |

`npm run check` 결과: 테스트 15개 통과, 실패 0개. 정적 사이트 빌드 완료.

## 오류 조사 기록

1. 초기 콘텐츠 테스트는 Git 단계 설명이 최소 길이 기준에 조금 못 미쳐 실패했다. 브랜치 merge 전 리뷰와 검사가 필요한 점을 설명에 추가했다.
2. 보기 길이 검사에서 유효한 `SQL` 선택지가 너무 짧다고 판단됐다. 도메인 용어를 잘못 거부한 검증을 3자 이상 기준으로 조정했다.
3. 첫 Edge 렌더링은 로딩 상태에서 멈췄다. 의존성 없는 브라우저 모듈은 CSS 파일을 JavaScript module로 import할 수 없었다. CSS를 HTML `link`로 옮긴 뒤 모바일·데스크톱 화면이 정상 표시되는지 확인했다.

## 한계

자동화 검사는 콘텐츠 구조·채점·저장과 정적 산출물을 확인한다. 실기기 iOS, VoiceOver, 네트워크 단절 후 설치된 홈 화면 앱, 사이트 공개 권한은 증명하지 않는다. 자체 진단은 기술별 5문항이므로 결과는 학습 추정치이며 경력·공인 자격의 증거가 아니다.
