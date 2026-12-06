# Stack Path

비전공자가 Git, 데이터 인프라, MLOps, 검색·생성 AI를 순서대로 익히도록 돕는 한국어 실전 학습 PWA입니다. 각 기술을 1~5단계로 나누고, 짧은 강의·실습·단계 점검·종합 진단을 제공합니다.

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

- 16개 기술, 각 5단계 과정과 학습 경로
- 공식 문서 링크, 핵심 설명, 실무 과제와 제출 증거
- 단계 종료 퀴즈, 기술별 5문항 진단, 20문항 종합 모의고사
- 전체 스택을 한 서비스로 연결하는 종합 프로젝트와 실습 노트 양식
- 진도와 결과를 브라우저에 저장하고 JSON 백업·복원
- 이력서에 참고할 개인 역량 리포트 내보내기
- iPhone 홈 화면 설치와 최근 방문 과정의 오프라인 캐시를 지원하는 PWA

진단 결과는 앱에 수록된 제한된 문제에 대한 **학습 추정치**입니다. 경력, 취업 자격, 공인 인증, 실제 프로젝트 경험을 증명하지 않습니다. 이력서에는 점수와 실제 수행한 프로젝트 증거를 함께 검토해 기재해야 합니다.

## 과정 설계와 운영 문서

- [제품 브리프](docs/product-brief.md)
- [요구사항](docs/requirements.md)
- [아키텍처](docs/architecture.md)
- [구현 계획·체크리스트](docs/plan-and-checklist.md)
- [콘텐츠·출처 정책](docs/content-policy.md)
- [종합 포트폴리오 프로젝트](docs/capstone.md)
- [온라인 호스팅·iPhone 설치 안내](docs/hosting-and-iphone.md)
- [품질 리포트](docs/quality-report.md)
- [다음 작업을 위한 context](docs/PROJECT_CONTEXT.md)
- [ADR-001 정적 PWA](docs/decisions/ADR-001-static-pwa.md)

## iPhone에서 사용하기

먼저 HTTPS 호스팅 주소가 필요합니다. 배포된 주소를 Safari에서 열고 **공유 → 홈 화면에 추가**를 선택하세요. iOS 버전에 따라 “웹 앱으로 열기”를 켜면 앱처럼 별도 창으로 실행됩니다. 최근 방문한 화면은 서비스 워커 캐시에서 다시 열릴 수 있습니다. 진행 결과는 Safari의 이 기기 저장소에 남으므로 다른 기기에서는 백업 파일을 복원하세요.

## 배포

배포 선택지와 iPhone 설치 방법은 [hosting-and-iphone.md](docs/hosting-and-iphone.md)를 확인하세요. 저장소는 비공개 상태입니다. GitHub Pages는 이 저장소 플랜에서 사용할 수 있는지 확인해야 하며, 비공개 소스에서 배포해도 사이트가 공개될 수 있으므로 Pages workflow는 `workflow_dispatch`로 수동 실행하도록 설정했습니다.

