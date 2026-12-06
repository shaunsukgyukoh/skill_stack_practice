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

서버 API, 로그인, 원격 데이터베이스, 생성형 AI 응답은 없다. 따라서 사용자 결과는 기기 간 자동 동기화되지 않는다. 백업 JSON을 다른 기기에 복원할 수 있다. GitHub Pages workflow는 소스 저장소의 비공개 여부와 별개로 사이트가 공개될 수 있어 자동 배포 대신 수동 실행이다.

## 화면 흐름

대시보드 → 기술 카탈로그/트랙 → 기술 상세 → 단계 학습 → 단계 점검. 기술 진단은 해당 기술의 5문항을, 전체 모의고사는 전체 기술에서 20문항을 사용한다. 결과 화면은 맞힌 문항·해설·연속 충족 수준·다음 권장 단계를 보여준다.

## 데이터 흐름

문항과 답안은 정적 파일로 로드되고 채점은 브라우저에서 실행된다. 기록 저장 경계는 `progress.js`이며 데이터에 `schemaVersion`을 둔다. 복원 시 스키마·기술 식별자·점수 범위를 검증한다. 결과 내보내기는 사용자 입력을 받지 않고 저장된 기록을 바탕으로 만든다. 브라우저 저장소는 암호화되지 않는다.

## 주소·오프라인

내부 링크는 `location.hash`로 바뀌므로 GitHub Pages의 하위 경로에서도 서버 rewrite 없이 열린다. 문서 자산 링크와 manifest start URL은 상대 경로를 사용한다. 서비스 워커 설치 시 앱 shell을 캐시하고, 같은 origin GET 요청만 cache-first로 처리한다. 사용자가 다른 도메인으로 이동하는 요청에는 관여하지 않는다.

## 모듈 책임

- `src/main.js`: 네비게이션, 화면 렌더링과 이벤트 연결
- `src/data/curriculum.js`: 과정 콘텐츠와 문항
- `src/data/capstone.js`: 전체 기술을 연결하는 프로젝트 단계와 실습 노트
- `src/lib/assessment.js`: 기술 진단, 종합 출제, 연속 단계 판정
- `src/lib/progress.js`: 저장, 응시 기록, 가져오기·내보내기
- `scripts/`: 의존성 없는 개발 서버, 안전한 정적 빌드
- `test/`: 콘텐츠 완전성, 채점 경계, 데이터 저장 경계
