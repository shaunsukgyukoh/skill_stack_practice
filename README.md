# Stack Path

Git, 데이터 인프라, MLOps, 검색·생성 AI까지 16개 기술을 기초 원리부터 실무 운영·설계까지 학습하고 점검하는 한국어 실전 PWA입니다. 다섯 레벨의 학습 경로와 제출 가능한 결과물로 현재 이해와 적용 범위를 살펴봅니다.

## 시작하기

필요한 것은 Node.js 20 이상입니다. 외부 패키지를 설치하지 않습니다.

```sh
npm run dev
```

터미널에 표시되는 주소를 브라우저에서 열면 됩니다. 검증과 정적 배포 파일 생성은 다음과 같이 실행합니다.

```sh
npm test
npm run build
```

생성물은 `dist/`에 저장됩니다. 정적 호스팅 어디서나 제공할 수 있고, GitHub Pages workflow도 포함되어 있습니다.

## 학습 앱 기능

- 16개 기술 × 5레벨 × 레벨별 3단원 = 총 240개 학습 단원
- 개념 설명·작업 예시·실습·제출 증거와 240장 주관식 이해 카드(답안 예시 접힘)
- 레벨별 4개 수행 기준(0~2점)으로 설명·재현·실패 대응·협업 증거를 자기 점검
- 이해 카드 3장씩으로 단원 복습, 레벨별 3문항·총 15문항 기술 진단, 40문항 종합 모의고사
- Git부터 GraphRAG 운영까지 전체 스택을 연결하는 종합 프로젝트
- 이슈·계획·ADR·PR 리뷰·장애 소통·배포·인수인계·회고를 연습하는 팀 프로젝트 플레이북
- 대시보드의 면접 준비 탭: 첨부 질문 30개와 16개 기술 전부의 레벨별 면접 질문·답변, 평가 포인트, 후속 질문
- 진도와 결과를 브라우저에 저장하고 JSON 백업·복원
- 이력서에 참고할 개인 역량 리포트 내보내기
- iPhone 홈 화면 설치와 최근 방문 과정의 오프라인 캐시를 지원하는 PWA

진단 결과는 앱에 수록된 제한된 문제에 대한 **학습 추정치**입니다. 경력, 취업 자격, 공인 인증, 실제 프로젝트 경험을 증명하지 않습니다. 이력서에는 점수와 실제 수행한 프로젝트 증거를 함께 검토해 기재해야 합니다.

단원 이해 카드는 답을 직접 작성한 뒤 답안 예시를 펼쳐 비교합니다. 주관식 복습은 점수화하거나 저장하지 않습니다. 기술 진단과 종합 모의고사는 별도의 객관식 평가로 유지합니다.

각 레벨의 수행 기준은 실습 증거를 동료에게 검토받을 준비가 되었는지 점검하는 보조 기준입니다. 8점 중 6점 이상이어도 모든 기준에 결과물이 있어야 하며, 이 점수 자체가 실무 역량 인증은 아닙니다.

## 과정 설계와 운영 문서

- [제품 브리프](docs/product-brief.md)
- [요구사항](docs/requirements.md)
- [아키텍처](docs/architecture.md)
- [구현 계획·체크리스트](docs/plan-and-checklist.md)
- [콘텐츠·출처 정책](docs/content-policy.md)
- [종합 포트폴리오 프로젝트](docs/capstone.md)
- [팀 프로젝트·커뮤니케이션 플레이북](docs/team-project-practice.md)
- [온라인 호스팅·iPhone 설치 안내](docs/hosting-and-iphone.md)
- [품질 리포트](docs/quality-report.md)
- [다음 작업을 위한 context](docs/PROJECT_CONTEXT.md)
- [ADR-001 정적 PWA](docs/decisions/ADR-001-static-pwa.md)

## iPhone에서 사용하기

배포된 [Stack Path 사이트](https://shaunsukgyukoh.github.io/skill_stack_practice/)를 Safari에서 열고 **공유 → 홈 화면에 추가**를 선택하세요. iOS 버전에 따라 “웹 앱으로 열기”를 켜면 앱처럼 별도 창으로 실행됩니다. 최근 방문한 화면은 서비스 워커 캐시에서 다시 열릴 수 있습니다. 진행 결과는 Safari의 이 기기 저장소에 남으므로 다른 기기에서는 백업 파일을 복원하세요.

## 배포

저장소와 [배포 사이트](https://shaunsukgyukoh.github.io/skill_stack_practice/)는 공개입니다. `main`에 push하면 GitHub Actions가 GitHub Pages에 배포합니다. iPhone 설치 방법과 호스팅 정보는 [hosting-and-iphone.md](docs/hosting-and-iphone.md)를 참고하세요.

