# 아키텍처

## 시스템 경계

```text
GitHub Pages (정적 HTML/CSS/ES modules/JSON-like JS data)
  ├─ Browser: hash navigation + rendering
  ├─ src/data/curriculum.js: 편집 가능한 16 × 5 과정
  ├─ src/lib/assessment.js: 진단 점수와 단계 추정 순수 함수
  ├─ src/lib/progress.js: 버전 있는 localStorage 저장·백업 검증
  └─ Service Worker: 동일 origin 앱 자산 캐시
```

서버 API, 로그인, 원격 데이터베이스, 생성형 AI 응답은 없다. 따라서 사용자 결과는 기기 간 자동 동기화되지 않는다. 백업 JSON을 다른 기기에 복원할 수 있다. 현재 저장소와 Pages 사이트는 모두 공개이며, `main` 변경을 GitHub Pages에 자동 배포한다.

## 화면 흐름

대시보드 → 기술 카탈로그/트랙 → 기술 상세 → 레벨 학습(개요 1 + 심화 단원 2). 세 학습 단원 각각은 실습 과제와 별도로, 답을 직접 작성하고 예시 답을 펼쳐 비교하는 주관식 이해 카드 한 장을 제공한다. 카드는 점수화하지 않고 입력도 저장하지 않는다. 예전 객관식 단계 점검 기록은 계속 읽을 수 있다. 대시보드에서 면접 준비(90문항)로 이동해 기술·레벨·검색어를 필터링하고 접힌 답변·평가 기준·후속 질문을 연습할 수 있다. 기술 진단은 해당 기술의 15문항을 레벨별 세 문항씩 사용하고, 2/3 이상 정답인 연속 레벨로 추정한다. 전체 모의고사는 40문항이며 16개 기술마다 2~3문항을 포함한다. 진단과 모의고사 결과는 레벨별 점수·문항 해설·근거를 보여준다.

## 데이터 흐름

문항과 답안은 정적 파일로 로드된다. 주관식 플래시카드의 임시 텍스트는 채점하거나 저장하지 않는다. 객관식 진단·모의고사 채점은 브라우저에서 실행된다. 기록 저장 경계는 `progress.js`이며 데이터에 `schemaVersion`을 둔다. 복원 시 스키마·기술 식별자·점수 범위를 검증한다. 결과 내보내기는 저장된 기록을 바탕으로 만든다. 브라우저 저장소는 암호화되지 않는다.

신규 문항 ID는 skillId:level:slot이다. slot 0은 레벨 개요, slot 1~2는 심화 단원이다. 기존 skillId:level 문항 ID와 5문항 진단은 같은 schema v1 안에서 이전 옵션 순서와 진단 규칙으로 계속 조회한다.

## 주소·오프라인

내부 링크는 `location.hash`로 바뀌므로 GitHub Pages의 하위 경로에서도 서버 rewrite 없이 열린다. 문서 자산 링크와 manifest start URL은 상대 경로를 사용한다. 서비스 워커 설치 시 앱 shell을 캐시하고, 같은 origin GET 요청만 cache-first로 처리한다. 사용자가 다른 도메인으로 이동하는 요청에는 관여하지 않는다.

## 모듈 책임

- `src/main.js`: 네비게이션, 화면 렌더링과 이벤트 연결
- `src/data/curriculum.js`: 과정 콘텐츠와 문항
- `src/data/training-modules.js`: 기술별 160개 심화 단원과 단계별 팀 협업 연습
- `src/data/team-project-practice.js`: 팀 프로젝트 흐름, 소통 템플릿, 결과물 rubric
- `src/data/interview-questions.js`: 첨부 질문 30개와 전 기술·전 레벨 답변 예시·평가 포인트·후속 질문
- `src/lib/interview.js`: 기술·레벨·키워드 면접 질문 필터
- `src/data/capstone.js`: 전체 기술을 연결하는 프로젝트 단계와 실습 노트
- `src/lib/assessment.js`: 기술 진단, 종합 출제, 연속 단계 판정 및 예전 단계 점검 기록 호환
- `src/lib/flashcards.js`: 레벨별 세 학습 단원의 주관식 이해 카드 생성. 채점·저장 없음
- `src/lib/progress.js`: 저장, 응시 기록, 가져오기·내보내기
- `scripts/`: 의존성 없는 개발 서버, 안전한 정적 빌드
- `test/`: 콘텐츠 완전성, 채점 경계, 데이터 저장 경계
