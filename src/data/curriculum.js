const L = (title, lesson, task, evidence, question, options, answer, explanation) => ({
  title,
  lesson,
  task,
  evidence,
  quiz: { question, options, answer, explanation },
});

import { trainingModules } from "./training-modules.js";

export const tracks = [
  { id: "foundations", name: "개발 기반", subtitle: "코드를 안전하게 바꾸고 실행하기", color: "mint" },
  { id: "mlops", name: "ML 운영과 관측", subtitle: "실험과 데이터 변화를 관리하기", color: "blue" },
  { id: "backend", name: "API와 데이터", subtitle: "서비스의 요청과 상태를 설계하기", color: "amber" },
  { id: "ai-systems", name: "검색·생성 AI", subtitle: "지식과 모델을 제품에 연결하기", color: "violet" },
];

const baseCurriculum = [
  {
    id: "git", name: "Git", track: "foundations", mark: "G", summary: "변경을 기록하고 안전하게 협업하는 버전 관리", prerequisites: "파일·폴더가 무엇인지 알면 시작할 수 있어요.",
    references: [{ label: "Pro Git 한국어판", url: "https://git-scm.com/book/ko/v2" }, { label: "Git 공식 문서", url: "https://git-scm.com/docs" }],
    levels: [
      L("작업 기록 시작하기", "Git은 파일의 변경 이력을 스냅샷으로 남깁니다. working tree에서 파일을 고르고(stage), 의미 있는 단위로 commit하면 이전 상태를 설명하고 되돌릴 수 있습니다.", "연습 폴더를 만들고 README 한 줄을 추가한 다음 status → add → commit 순서로 기록하세요.", "커밋 메시지와 변경 파일을 보여 주는 짧은 이력", "Git에서 `git add`가 하는 일은 무엇인가요?", ["다음 커밋에 넣을 변경을 고른다", "원격 저장소를 생성한다", "모든 파일을 자동 배포한다", "브랜치를 삭제한다"], 0, "add는 스테이징 영역에 변경을 올립니다. 커밋은 그 스테이징된 변경을 기록합니다."),
      L("브랜치로 분리하기", "브랜치는 커밋을 가리키는 가벼운 이름표입니다. 기능별 브랜치에서 작업하고 merge하면 기본 작업을 방해하지 않고 변경을 합칠 수 있습니다. 병합 전 리뷰와 자동 검사를 거쳐 위험을 줄입니다.", "작은 기능 브랜치를 만들고 문서를 수정한 뒤 기본 브랜치에 병합하세요. merge 전후 log를 비교하세요.", "기능 브랜치와 병합 커밋 또는 fast-forward 이력", "브랜치의 실무상 주요 이점은 무엇인가요?", ["변경을 별도 흐름에서 개발·검토한다", "파일을 암호화한다", "원격 저장소를 자동 백업한다", "코드 오류를 자동 수정한다"], 0, "브랜치는 기능·수정 흐름을 분리해 검토하고 병합하기 쉽게 합니다."),
      L("충돌 해결과 리뷰", "두 변경이 같은 문맥을 다르게 고치면 충돌이 생깁니다. 양쪽 의도를 읽어 결과를 직접 편집한 다음 테스트하고 해결 사실을 기록해야 합니다. 충돌 표시 줄은 최종 파일에 남지 않게 정리하세요.", "같은 줄을 두 브랜치에서 바꾸고 병합 충돌을 의도적으로 만든 뒤 올바른 결과를 커밋하세요.", "충돌 마커가 제거된 최종 파일과 병합 후 검사 결과", "충돌 마커를 만났을 때 가장 안전한 첫 행동은 무엇인가요?", ["양쪽 변경의 의도를 확인하고 원하는 최종 내용을 편집한다", "파일 전체를 무조건 삭제한다", "`--force`로 상대 변경을 덮는다", "충돌을 무시하고 배포한다"], 0, "충돌은 자동으로 결정할 수 없는 선택을 알려 줍니다. 의도 확인, 수정, 테스트 뒤 해결을 기록합니다."),
      L("복구와 재현성", "커밋 전 변경은 restore, 커밋 후 되돌릴 공유 변경은 revert로 안전하게 취소할 수 있습니다. reset은 이력을 이동시키므로 공유 브랜치에서는 팀 합의 없이 사용하면 안 됩니다.", "깨끗한 작업 트리·수정 중·커밋 완료 세 상태에서 무엇을 되돌려야 하는지 표로 정리하세요.", "상황별 복구 명령과 영향 범위를 적은 runbook", "이미 공유한 잘못된 커밋을 다른 사람의 이력을 지우지 않고 취소하는 방법은?", ["새 revert 커밋을 만든다", "공유 브랜치를 강제 reset 한다", "`.git` 폴더를 지운다", "원격을 삭제한다"], 0, "revert는 기존 커밋을 반대로 적용한 새 커밋을 만들어 공유 이력을 보존합니다."),
      L("팀 브랜치 전략 설계", "브랜치 전략은 PR 크기, 배포 주기, 보호 규칙에 맞춰야 합니다. 작은 변경, 자동 검사, 소유권, 서명·보호 정책을 함께 설계하고 사고 후 복구 경로를 문서화하세요.", "가상의 5인 팀을 위해 기본 브랜치 보호, 리뷰 수, CI 필수 조건, 긴급 복구 절차를 정하세요.", "흐름도와 선택 근거가 포함된 팀용 Git 운영 규칙", "팀이 매일 배포하고 작은 PR을 선호한다면 어떤 전략이 보통 더 알맞나요?", ["짧게 살아 있는 기능 브랜치와 보호된 기본 브랜치", "분기마다 한 번만 합치는 장기 기능 브랜치", "공유 브랜치에서 모든 사람이 force-push", "검토 없는 직접 기본 브랜치 수정"], 0, "짧은 브랜치와 필수 자동 검사는 충돌 기간과 미검토 변경의 크기를 줄입니다. 세부 규칙은 팀 배포 방식에 맞춰야 합니다."),
    ],
  },
  {
    id: "docker-compose", name: "Docker Compose", track: "foundations", mark: "D", summary: "여러 컨테이너 개발 환경을 선언적으로 실행하기", prerequisites: "명령줄에서 폴더를 이동할 수 있으면 충분해요.",
    references: [{ label: "Docker Compose 공식 문서", url: "https://docs.docker.com/compose/" }, { label: "Compose 파일 참조", url: "https://docs.docker.com/reference/compose-file/" }],
    levels: [
      L("첫 서비스 올리기", "Compose 파일은 애플리케이션을 이루는 서비스와 설정을 YAML로 표현합니다. `docker compose up`은 선언한 서비스를 함께 실행하고 상태를 한곳에서 볼 수 있게 합니다.", "웹 샘플 하나를 Compose로 실행하고 포트 매핑을 확인한 뒤 로그를 읽으세요.", "실행 중인 컨테이너와 브라우저 응답 화면", "Compose 파일에서 `services`는 무엇을 나열하나요?", ["실행할 컨테이너 기반 서비스를 정의한다", "Git 커밋 기록", "이미지 저장소 계정", "호스트의 모든 파일"], 0, "services 아래에 앱, DB 등 함께 실행할 서비스를 정의합니다."),
      L("설정과 저장공간", "환경 변수는 실행별 설정을 전달하고 volume은 컨테이너 수명과 분리된 데이터를 보존합니다. 개발용 비밀 파일은 저장소에 커밋하지 말고 예시 파일과 실제 값을 분리하세요.", "앱과 DB를 묶고 포트, 환경 변수, 이름 있는 데이터 볼륨을 설정하세요.", "재시작 후에도 DB 테이블이 남는 것을 보여 주는 실험 기록", "DB 컨테이너를 다시 만들어도 데이터를 유지하려면 무엇이 필요한가요?", ["영구 volume", "임시 컨테이너 파일시스템만 사용", "컨테이너 로그", "다른 포트 번호"], 0, "이름 있는 volume은 컨테이너 교체와 무관하게 데이터 수명을 유지합니다."),
      L("서비스 의존성 이해", "각 서비스는 DNS 이름으로 서로 찾고 의존 순서를 표현할 수 있습니다. 시작 순서를 뜻하는 `depends_on`만으로 애플리케이션 준비 완료가 보장되지는 않으므로 health check와 재시도도 설계하세요.", "DB에 healthcheck를 추가하고 API 연결 코드가 일시적 실패 후 재시도하도록 실험하세요.", "준비 전·후 로그와 실패 복구를 설명한 간단한 시퀀스", "`depends_on`만 선언하면 DB가 쿼리를 받을 준비까지 보장되나요?", ["아니다. 시작 순서와 준비 완료는 다르다", "예, 모든 앱에 항상 보장된다", "DB 이미지가 공식이면 보장된다", "포트를 공개하면 보장된다"], 0, "컨테이너 시작과 서비스의 요청 수락 준비는 다릅니다. health check나 앱 재시도가 필요할 수 있습니다."),
      L("개발·운영 설정 분리", "개발용 bind mount와 디버그 포트는 편리하지만 운영에는 재현 가능한 이미지, 최소 권한, 비밀 관리가 필요합니다. 기본 compose와 별도 override/profile을 사용해 용도별 차이를 명시하세요.", "개발 설정과 배포 설정을 비교하고 운영에만 필요한 보안 항목을 체크리스트로 추가하세요.", "환경 간 차이와 이유를 기록한 구성 표", "운영 DB 비밀번호를 소스 코드에 평문으로 넣지 않아야 하는 이유는?", ["저장소 열람자와 이미지 사용자가 비밀을 얻을 수 있기 때문", "Compose가 문자열을 읽지 못하기 때문", "YAML에 문자열을 저장할 수 없기 때문", "비밀번호는 네트워크에서만 사용하기 때문"], 0, "저장소와 이미지에 비밀이 들어가면 접근 범위가 넓어집니다. 환경별 secret 관리 경계를 사용해야 합니다."),
      L("다중 서비스 설계·진단", "Compose는 개발·단일 호스트 묶음을 편리하게 하지만 대규모 오케스트레이터의 스케줄링·고가용성을 자동 제공하지 않습니다. 의존성, 네트워크, 자원, 관측, 백업과 배포 한계를 요구사항에 맞춰 평가하세요.", "API·worker·DB·Redis를 포함한 로컬 스택을 설계하고 장애 주입·복구 순서를 문서화하세요.", "구조 다이어그램, health 정책, 백업/복원 실험 기록", "단일 Compose 호스트의 장애 허용 설계에서 가장 큰 한계는?", ["호스트 장애가 전체 스택을 중단할 수 있다", "컨테이너 간 DNS가 없다", "볼륨을 사용할 수 없다", "로그를 볼 수 없다"], 0, "Compose만으로는 다중 호스트 스케줄링이나 자동 고가용성이 생기지 않습니다."),
    ],
  },
  {
    id: "hugging-face", name: "Hugging Face", track: "foundations", mark: "HF", summary: "모델·데이터셋·추론 도구를 찾고 재사용하기", prerequisites: "AI 모델이 학습된 함수라는 정도만 알면 시작할 수 있어요.",
    references: [{ label: "Hugging Face 문서", url: "https://huggingface.co/docs" }, { label: "Transformers 시작하기", url: "https://huggingface.co/docs/transformers/quicktour" }, { label: "Hub 문서", url: "https://huggingface.co/docs/hub/index" }],
    levels: [
      L("Hub 탐색하기", "Hugging Face Hub는 모델·데이터셋·데모 앱을 찾아 공유하는 플랫폼입니다. 모델 카드에서 작업, 사용법, 한계를 확인한 뒤 pipeline으로 사전 학습 모델을 실행할 수 있습니다.", "텍스트 분류 모델 하나의 모델 카드와 라이선스 항목을 읽고 샘플 문장을 추론하세요.", "모델 ID, 입력, 출력, 라이선스를 기록한 실험 노트", "모델 카드에서 실제 사용 전에 꼭 확인할 항목은?", ["용도와 라이선스, 알려진 제한", "별 개수만", "모델 이름 길이", "저장소 생성 날짜만"], 0, "카드는 의도된 용도·제한·라이선스와 사용 방법을 확인하는 주요 출발점입니다."),
      L("토크나이저와 추론", "토크나이저는 문자열을 모델이 처리하는 token ID로 바꿉니다. 모델 아키텍처와 토크나이저는 함께 맞춰야 하며, truncation·padding·배치 크기가 실제 처리 길이와 메모리에 영향을 줍니다.", "문장을 토큰화하고 토큰 개수와 사람이 보는 단어 수가 다른 예를 기록하세요.", "같은 입력의 token ID·attention mask와 출력 비교", "일반적으로 모델에 문자열을 전달하기 전 필요한 구성요소는?", ["해당 모델과 호환되는 토크나이저", "이미지 편집기", "Git remote", "SQL 스키마"], 0, "토크나이저가 문자열을 모델 입력 텐서로 변환합니다."),
      L("데이터셋·미세조정 흐름", "Datasets는 데이터를 표준화해 로드·가공하고 Trainer 또는 학습 루프에서 모델을 조정하도록 돕습니다. train/validation 분리와 평가 지표를 먼저 정하고 라이선스·개인정보·데이터 오염을 점검하세요.", "공개 데이터셋을 살펴보고 train/validation 분할의 목적과 쓰는 지표를 적으세요.", "재현 가능한 데이터 버전, 전처리, 지표가 남은 실험", "validation 데이터의 올바른 역할은?", ["학습에 쓰지 않은 데이터로 모델 선택·튜닝을 비교한다", "모든 가중치를 저장한다", "학습 예제를 두 번 넣는다", "시험 답을 공개한다"], 0, "validation 결과는 학습 외 데이터에서 설정을 비교하는 근거이며, 최종 test와 역할을 분리합니다."),
      L("모델 신뢰성과 배포", "모델을 가져올 때 라이선스, 위험, 카드의 평가 범위와 의존성을 검토하세요. 배포 전 입력 검증, 모델 출처·revision 고정, 지연·메모리·품질 측정을 하고 CPU/GPU 및 양자화의 영향도 실측합니다.", "작은 서비스에 쓸 모델을 골라 정책상 제한·자원·허용 지연을 비교하세요.", "모델 선택 기록과 실제 지연·메모리 측정표", "배포 재현성을 위해 모델 참조를 고정할 때 좋은 선택은?", ["검증된 revision/commit ID", "매번 달라질 수 있는 최신 이름만", "사용자 검색어", "무작위 문자열"], 0, "움직이는 태그 대신 검증된 revision을 기록하면 같은 모델 소스를 다시 가져오기 쉽습니다."),
      L("모델 생태계와 선택", "Hub 선택은 정확도만이 아니라 라이선스, 평가 조건, 언어·도메인 적합성, 추론 자원, 공급망 위험을 함께 비교해야 합니다. 모델 후보를 동일한 고정 데이터와 평가 스크립트로 벤치마크해 근거 기반 결정을 남기세요.", "두 모델을 같은 사용 사례의 평가 표로 비교하고 선택을 바꿀 조건을 정하세요.", "모델 카드·라이선스·품질·비용·위험을 포함한 ADR", "공정한 모델 비교 방식은?", ["같은 고정 평가 데이터·지표·실행 조건 사용", "모델마다 다른 예제에서 가장 좋은 점수 비교", "사용자 수로 파라미터 수 추측", "카드 소개 문구만 비교"], 0, "비교 조건이 다르면 점수를 직접 비교할 수 없습니다. 동일 데이터와 프로토콜이 필요합니다."),
    ],
  },
  {
    id: "mlflow", name: "MLflow", track: "mlops", mark: "M", summary: "ML 실험과 모델 패키지를 추적 가능한 자산으로 만들기", prerequisites: "Python에서 함수와 값을 실행해 본 적 있으면 도움이 돼요.",
    references: [{ label: "MLflow 문서", url: "https://mlflow.org/docs/latest/" }, { label: "Tracking 시작하기", url: "https://mlflow.org/docs/latest/ml/tracking/" }],
    levels: [
      L("첫 실험 기록", "MLflow Tracking은 실행마다 parameter, metric, artifact를 기록해 비교할 수 있게 합니다. 코드를 다시 실행하는 것과 실행 조건을 남기는 것은 다르므로 데이터·코드 버전도 함께 기록하세요.", "작은 학습 스크립트에서 learning rate와 정확도를 기록하고 두 실행을 비교하세요.", "두 run의 parameter와 metric을 나란히 비교한 캡처", "MLflow parameter와 metric의 일반적 차이는?", ["parameter는 설정값, metric은 수치 결과", "둘 다 이미지 파일이다", "parameter는 결과, metric은 비밀값", "둘의 차이는 없다"], 0, "learning rate는 입력 설정이고 정확도는 실행 결과 지표입니다."),
      L("실험 비교와 artifact", "artifact는 모델, 그림, 평가 파일처럼 실행 결과와 함께 보존할 파일입니다. run 간 공정한 비교를 하려면 평가 데이터와 코드 버전이 같은지 확인하고, metric 방향성과 평가 표본 수도 기록해야 합니다.", "세 가지 설정을 비교하는 표를 만들고 가장 높은 성능뿐 아니라 분산과 평가 데이터 조건을 기록하세요.", "parameter·metric·artifact·데이터 식별자를 포함한 실험 카드", "학습된 모델 파일을 run과 함께 보존할 곳은?", ["artifact", "tag 이름", "UI 필터", "metric key"], 0, "모델 바이너리는 artifact로 저장합니다. parameter/metric/tag는 메타데이터 성격입니다."),
      L("프로젝트·모델 패키징", "MLflow Projects는 실행 방법과 의존성 환경을 표현하고, 모델 패키지는 입력·출력 규격과 실행 환경을 담습니다. 재현성을 위해 의존성 잠금과 입력 schema, signature, 예제 입력을 관리하세요.", "학습 프로젝트의 실행 진입점을 고정하고 모델 입력 schema와 예제를 정의하세요.", "새 환경에서 재실행 및 모델 입력 계약 확인", "모델 signature의 주된 목적은?", ["모델 입력·출력 schema를 명시한다", "모델 가중치를 암호화한다", "GPU를 자동 구매한다", "학습 데이터 라이선스를 바꾼다"], 0, "signature는 모델이 기대하는 입력과 내놓는 출력 형식을 표시합니다."),
      L("모델 수명 주기와 권한", "모델 배포는 stage 이름만 바꾸는 일이 아니라 승인, 검증, 승격, 롤백의 추적 가능한 흐름입니다. registry 권한, alias/tag 의미, 변경자, 승인 근거를 정의하고 등록 모델을 실제 배포와 연결하세요.", "후보 모델이 검증을 통과해 운영 후보가 되는 승인 흐름을 그리세요.", "등록 모델·검사 결과·승격/롤백 기록의 연결", "운영 모델을 교체할 때 안전한 기준은?", ["검증 기준과 승인 기록을 통과한 동일 artifact를 승격한다", "가장 최근 파일명을 골라 덮는다", "모델명을 임의로 바꾼다", "개발자 로컬 체크포인트를 복사한다"], 0, "검증된 artifact 식별자와 승인 근거를 유지해야 같은 것을 배포하고 롤백할 수 있습니다."),
      L("재현성·규모·비용 설계", "분산 실험의 추적 서버·artifact store·DB 선택은 동시성, 보존, 접근 제어, 비용에 맞춰야 합니다. lineage를 데이터→코드→run→artifact→배포로 연결하고 백업·장애·삭제 정책과 비밀 관리를 검증하세요.", "팀의 동시 실험 수와 보존 기간을 가정해 저장소 구조, 권한, 백업 계획을 설계하세요.", "데이터 계보 다이어그램과 복구 가능한 운영 설계", "실험 lineage를 추적하는 주요 이유는?", ["특정 모델 결과를 만든 데이터·코드·설정을 재구성하기 위해", "로그 용량을 숨기기 위해", "metric 값을 자동으로 올리기 위해", "모델 추론을 생략하기 위해"], 0, "계보가 있어야 성능 결과의 원인과 배포된 artifact를 재현하고 감사할 수 있습니다."),
    ],
  },
  {
    id: "evidently", name: "Evidently", track: "mlops", mark: "E", summary: "데이터 품질과 ML 시스템 변화를 측정하기", prerequisites: "표와 숫자를 읽을 수 있으면 시작할 수 있어요.",
    references: [{ label: "Evidently 공식 문서", url: "https://docs.evidentlyai.com/" }, { label: "데이터·모델 모니터링", url: "https://docs.evidentlyai.com/metrics/explainer_drift" }],
    levels: [
      L("데이터 비교 첫걸음", "Evidently는 reference와 current 데이터를 비교해 품질·분포 변화 리포트와 지표를 계산합니다. 데이터 drift는 입력 분포의 변화이지 모델 성능 저하를 자동으로 증명하는 것은 아닙니다.", "두 CSV의 한 숫자 열 분포를 비교하고 drift 결과를 읽으세요.", "reference/current 정의와 생성된 리포트", "데이터 drift가 직접 의미하는 것은?", ["입력 분포가 달라졌다는 증거", "정답률이 반드시 하락했다는 증명", "서버가 멈췄다는 증명", "모델이 자동 재학습됐다는 뜻"], 0, "분포 변화와 예측 품질 변화는 연관될 수 있지만 별도로 검증해야 합니다."),
      L("데이터 품질 규칙", "null, 범위, 고유값, schema 규칙은 파이프라인 입력 계약을 검사합니다. 규칙의 threshold는 업무 허용 오차를 반영해야 하고, 표본 크기·결측 처리·잘못된 행의 격리 정책을 명시하세요.", "나이·범주·필수 열에 품질 조건을 정하고 잘못된 데이터 한 건을 주입하세요.", "실패한 조건과 격리·수정 방식을 확인하는 리포트", "품질 threshold를 정할 때 가장 중요한 근거는?", ["해당 데이터의 업무 의미와 허용 가능한 위험", "예제에서 나온 임의 숫자", "대시보드 색상", "저장소 이름"], 0, "임계값은 운영에서 허용할 오류·위험과 기준 데이터의 분포를 반영해야 합니다."),
      L("모델 성능 평가", "분류·회귀 지표는 서로 다른 실패를 드러냅니다. reference label과 current label이 맞춰졌는지 확인하고 class imbalance에서 accuracy만 보는 실수를 피하며, 데이터/예측 연결 키와 시간창을 명확히 하세요.", "불균형 분류 예제로 accuracy와 precision/recall이 다르게 보이는 경우를 계산하세요.", "모델 목적에 맞는 지표 선택과 오분류 분석", "양성이 매우 드문 분류 문제에서 accuracy만 보면 놓치기 쉬운 것은?", ["양성 예측의 precision·recall과 실제 오류", "데이터 파일 크기", "모델 이름", "API 포트 번호"], 0, "대부분 음성만 맞혀도 accuracy가 높을 수 있어 양성 탐지 성능과 비용도 살펴야 합니다."),
      L("모니터링 파이프라인 연결", "모니터링은 시간창별 데이터 수집, 비교, 임계값 판단, 알림과 대응으로 이어져야 합니다. 지연된 label이나 작은 표본, 계절성을 반영해 false alarm을 관리하고 모델 재학습을 자동으로 실행하기 전 승인 조건을 둡니다.", "매일 데이터 report를 만들고 상태를 정하는 조건과 알림 수신자를 적으세요.", "측정 주기·표본 기준·경보·담당자가 명시된 runbook", "재학습을 자동 트리거하기 전에 추가해야 할 보호 장치는?", ["품질·비용·승인 조건과 롤백 경로", "모니터링 주기 제거", "과거 지표 삭제", "모든 경보 무시"], 0, "단일 drift 신호는 오탐일 수 있어 추가 검증과 운영 통제가 필요합니다."),
      L("드리프트 대응 설계", "대응 전략은 데이터 변화의 종류와 업무 위험에 따라 경고·조사·fallback·재학습을 나눠야 합니다. 지표 민감도와 비용을 오프라인 재생으로 튜닝하고, 표본 편향과 개인정보 보존을 함께 평가하세요.", "과거 분포 변화를 replay해 경보 탐지율과 오탐률의 trade-off를 비교하세요.", "경보 정책의 검증 데이터·오탐/미탐 분석·대응 ADR", "경보 threshold 변경을 검증하는 방법으로 가장 적합한 것은?", ["과거 사례와 비슷한 조건에서 replay하고 오탐·미탐을 측정한다", "한 번의 화면 캡처로 정한다", "가장 엄격한 값으로 무조건 고정한다", "사용자 피드백 없이 운영 중 변경한다"], 0, "역사적 사례의 재생은 threshold가 실제로 어떤 사건을 잡고 놓치는지 확인하게 해줍니다."),
    ],
  },
  {
    id: "prometheus", name: "Prometheus", track: "mlops", mark: "P", summary: "시계열 지표를 수집하고 서비스 상태를 질의하기", prerequisites: "서비스가 주기적으로 숫자를 기록할 수 있다는 개념만 있으면 돼요.",
    references: [{ label: "Prometheus 개요", url: "https://prometheus.io/docs/introduction/overview/" }, { label: "PromQL", url: "https://prometheus.io/docs/prometheus/latest/querying/basics/" }, { label: "계측 가이드", url: "https://prometheus.io/docs/practices/instrumentation/" }],
    levels: [
      L("첫 지표 수집", "Prometheus는 target의 metrics endpoint를 주기적으로 scrape해 시계열로 저장합니다. metric은 이름·label 조합과 timestamp에 대응하는 값이며, 기본 화면에서 target 상태와 샘플을 확인할 수 있습니다.", "샘플 앱 하나를 scrape하고 target 상태와 카운터 값을 확인하세요.", "정상 target과 증가하는 counter를 보여 주는 조회 기록", "기본 Prometheus 수집 방식은?", ["설정된 target에서 주기적으로 scrape한다", "모든 앱 로그를 자동 읽는다", "DB 테이블을 매번 복사한다", "각 요청을 모델에 전달한다"], 0, "Prometheus는 scrape 중심으로 설정된 metrics endpoint를 가져옵니다."),
      L("metric 유형과 PromQL", "counter는 누적 증가, gauge는 현재 상태, histogram은 관측 분포를 bucket과 집계값으로 기록합니다. `rate()`는 counter 증가 속도를 추정하므로 counter reset을 고려하며, 평균 지연만 보지 말고 분위수도 함께 해석하세요.", "요청 counter의 초당 증가량과 지연 histogram의 상위 분위수 질의를 만들어 보세요.", "질의와 단위가 설명된 결과 그래프", "계속 증가하는 총 요청 수의 초당 변화율을 계산하기에 적절한 것은?", ["counter에 대한 rate 계열 함수", "gauge의 마지막 값만 보기", "모든 label 제거", "target 상태 문자열"], 0, "rate는 시간 범위에서 counter가 증가한 속도를 계산하며 reset도 다룹니다."),
      L("레이블·카디널리티 관리", "label은 시계열을 나누지만 가능한 label 조합이 커질수록 메모리와 인덱스 비용이 늘어납니다. 사용자 ID·요청 ID처럼 무한히 다양한 값을 label에 넣지 말고, 제한된 분류값만 사용하세요.", "요청 지표의 label을 route, method, status로 정리하고 원시 사용자 ID를 제거하세요.", "예상 series 수를 계산한 metric schema", "무제한으로 증가하는 label 값의 대표 예는?", ["요청마다 다른 사용자 ID", "정해진 HTTP method", "서비스 환경 이름", "상태 코드 그룹"], 0, "사용자 ID가 다수이면 매 값마다 새 시계열이 생겨 카디널리티와 비용이 커집니다."),
      L("경보와 SLI", "경보는 증상과 사용자 영향에 연결되어야 합니다. SLI를 측정하고 SLO 목표·기간과 오류 예산 소진 속도를 기준으로 알림을 설계하며, `for` 대기 시간·누락 데이터·알림 그룹핑을 테스트하세요.", "API 가용성과 p95 지연 SLI를 정하고 증상 기반 경보 예시를 작성하세요.", "SLO, PromQL, 긴급도, 대응 절차가 있는 경보 정의", "경보를 만들 때 권장되는 중심은?", ["사용자가 경험하는 증상과 SLO 위험", "모든 내부 숫자의 작은 변화", "대시보드 색상", "컨테이너 이름 변경"], 0, "운영 경보는 업무 영향·SLO 위험을 알리고 행동을 촉발해야 합니다."),
      L("수집 안정성과 저장 설계", "Prometheus 장기 저장과 복제는 기본 단일 인스턴스 로컬 DB만으로 해결되지 않습니다. scrape 빈도, retention, 비용, HA 중복, 규칙 평가와 장애 시 데이터 공백을 측정해 적합한 구조를 선택하세요.", "서비스 수·scrape interval·보존기간으로 예상 샘플 양을 추산하고 HA 및 백업 한계를 정리하세요.", "부하 추정표와 실패/복구 시나리오를 포함한 모니터링 설계", "고가용성 Prometheus를 설계할 때 단순 두 인스턴스 외에 확인할 것은?", ["중복 수집/알림 억제, 저장 범위, 질의·장애 시 데이터 공백", "대시보드 배경색", "쿼리 변수의 이름만", "노트북 해상도"], 0, "HA는 중복 평가, alert deduplication, 데이터 보존과 장애 대응을 함께 설계해야 합니다."),
    ],
  },
  {
    id: "grafana", name: "Grafana", track: "mlops", mark: "Ga", summary: "데이터 소스를 대시보드·알림으로 이해하기 쉽게 만들기", prerequisites: "숫자 그래프가 어떤 추세를 보여 주는지 살펴본 적 있으면 충분해요.",
    references: [{ label: "Grafana 문서", url: "https://grafana.com/docs/grafana/latest/" }, { label: "대시보드 설계", url: "https://grafana.com/docs/grafana/latest/dashboards/" }],
    levels: [
      L("첫 대시보드", "Grafana는 datasource를 조회해 패널로 시각화합니다. Prometheus를 연결하고 시간 범위와 지표 단위를 명확히 지정하면 서비스를 관찰할 출발점을 만들 수 있습니다.", "Prometheus datasource 하나를 연결하고 요청량 패널을 만드세요.", "최근 요청량과 데이터 source를 표시하는 대시보드", "Grafana 패널이 시계열 데이터를 읽기 위한 구성요소는?", ["data source", "Git commit", "Docker volume만", "브라우저 쿠키"], 0, "패널 query는 datasource를 통해 데이터를 가져옵니다."),
      L("대시보드 구성과 변수", "한 화면은 질문에 답하도록 구성합니다. 변수는 환경·서비스를 전환할 수 있지만 너무 많은 선택지를 두면 query가 느리고 의미가 모호해지므로 기본값과 빈 상태를 설계하세요.", "서비스 선택 변수를 추가하고 시간범위와 단위를 패널 제목에 드러내세요.", "온콜 담당자가 30초 안에 핵심 증상을 찾을 수 있는 화면", "좋은 대시보드의 첫 기준은?", ["명확한 운영 질문에 빠르게 답하는 구성", "패널 수를 최대화", "모든 metric을 한 화면에 겹침", "단위·시간범위 숨기기"], 0, "대시보드는 숫자 모음보다 사용자가 답하려는 질문을 지원해야 합니다."),
      L("운영 알림", "Grafana alert rule은 query, 조건, pending 기간, contact point, notification policy를 결합합니다. 중복 알림을 묶고 의미 있는 안내·runbook 링크를 넣으며, 연락 경로와 조용한 시간대 정책을 시험해야 합니다.", "API 오류율 조건과 담당 contact point, runbook 링크가 있는 규칙을 구성하세요.", "발생·복구 알림 시험과 전달 대상 기록", "경보 메시지가 포함해야 하는 정보는?", ["증상, 영향 범위, 시간, 다음 확인/대응 링크", "숫자 하나만", "DB 비밀번호", "비어 있는 제목"], 0, "상황·영향과 바로 실행할 조치를 알려야 경보가 행동으로 연결됩니다."),
      L("폴더·권한·버전 관리", "대시보드를 JSON/provisioning으로 관리하면 변경 리뷰와 환경 간 재현이 쉬워집니다. folder 권한과 service account를 최소 권한으로 두고 secret을 dashboard source에 직렬화하지 마세요.", "하나의 대시보드를 코드로 provision하고 읽기 전용 사용자 권한을 분리하세요.", "검토 가능한 dashboard 파일과 권한표", "대시보드 정의를 코드로 관리하는 장점은?", ["변경을 리뷰·버전 관리·재현할 수 있다", "비밀 정보가 안전해진다", "데이터가 자동 정제된다", "시계열 비용이 사라진다"], 0, "코드화는 검토와 반복 배포를 돕지만 secret 보호는 별도 통제가 필요합니다."),
      L("관측성 제품 설계", "대시보드·로그·trace는 서로 보완합니다. 사용자 여정과 장애 조사 질문을 기준으로 telemetry link와 권한 경계를 설계하고, 패널 지연·조회 비용·알림 소음을 사용성과 함께 개선하세요.", "서비스 요청 ID로 metric, log, trace의 연결 경로를 설계하고 개인정보 노출 위험을 평가하세요.", "사례 중심 관측성 화면과 데이터 접근 정책", "metric만으로 요청 한 건의 상세 경로를 알기 어려울 때 연결할 것은?", ["trace와 관련 로그", "더 많은 색상의 게이지", "DB 스키마 이름", "브라우저 해상도"], 0, "metrics는 집계 추세, trace/log는 개별 요청 맥락을 보완합니다."),
    ],
  },
  {
    id: "sqlite", name: "SQLite", track: "backend", mark: "S", summary: "서버 없이 파일 기반 관계형 데이터베이스 다루기", prerequisites: "스프레드시트의 행과 열을 알고 있으면 시작할 수 있어요.",
    references: [{ label: "SQLite 문서", url: "https://sqlite.org/docs.html" }, { label: "SQL 튜토리얼", url: "https://sqlite.org/lang.html" }],
    levels: [
      L("테이블과 SQL", "SQLite는 별도 DB 서버 없이 관계형 테이블을 파일에 저장합니다. CREATE/INSERT/SELECT로 데이터를 다루고, 한 열의 이름과 자료 의미를 스키마에 기록하세요.", "책 테이블을 만들고 세 행을 입력한 뒤 조건 검색을 수행하세요.", "재실행 가능한 SQL 파일과 조회 결과", "행 조건에 맞는 기록을 조회하는 SQL 명령은?", ["SELECT", "COMMIT", "VACUUM만", "ATTACH만"], 0, "SELECT는 테이블에서 행과 열을 조회합니다."),
      L("제약조건과 트랜잭션", "PRIMARY KEY는 행을 식별하고 NOT NULL/UNIQUE/CHECK는 잘못된 상태를 막습니다. 트랜잭션은 여러 SQL 변경을 원자적으로 묶고 오류 때 rollback할 수 있게 합니다.", "계좌 두 개의 이체를 한 트랜잭션으로 실행하고 중간 실패를 주입하세요.", "실패 때 잔액 변화가 일부만 반영되지 않음을 확인한 로그", "두 업데이트가 함께 성공하거나 함께 취소되게 하는 기능은?", ["트랜잭션", "VIEW", "INDEX", "ORDER BY"], 0, "트랜잭션은 관련 변경을 하나의 원자적 단위로 처리합니다."),
      L("인덱스와 쿼리 계획", "인덱스는 조회를 빠르게 할 수 있지만 저장 공간과 쓰기 비용이 듭니다. EXPLAIN QUERY PLAN으로 실제 접근 방식을 확인하고 자주 쓰는 조건·정렬에 맞춰 꼭 필요한 인덱스를 시험하세요.", "조회 전후 쿼리 계획과 실행 시간을 비교하고 인덱스의 갱신 비용을 적으세요.", "실행 계획, 시간, 인덱스 전후 trade-off", "인덱스의 일반적인 비용은?", ["쓰기·저장 공간이 늘 수 있다", "모든 쿼리가 반드시 빨라진다", "트랜잭션이 금지된다", "데이터 중복이 항상 사라진다"], 0, "인덱스는 읽기를 도울 수 있으나 추가 저장과 변경 유지 비용이 있습니다."),
      L("동시성·백업", "SQLite는 앱과 함께 배포하기 쉬우나 여러 프로세스의 쓰기 경합이나 네트워크 파일 시스템에 적합하지 않을 수 있습니다. WAL 동작, busy timeout, 백업 API와 원자적 백업 복원을 실제 배포 환경에서 검증하세요.", "읽기·쓰기 동시 요청을 시험하고 데이터베이스 백업을 새 위치에 복원해 검증하세요.", "동시성 부하 결과와 백업 복원 시각/검증 쿼리", "쓰기 동시성이 높은 다중 서버 서비스에서 SQLite를 선택하기 전 가장 먼저 무엇을 검증해야 하나요?", ["실제 쓰기 경합·배포 파일시스템·복구 요구", "테이블 이름 길이", "파일 아이콘", "SQL 키워드 대문자 여부"], 0, "SQLite의 적합성은 사용 패턴·파일시스템·장애 복구 요구에 달립니다."),
      L("저장소 선택과 마이그레이션", "파일 DB에서 client/server DB로 이동할 때 동시 쓰기·권한·운영·복제·백업 요구를 기준으로 판단합니다. 스키마 마이그레이션은 순서, 호환 구간, backfill, 검증, 롤백을 포함해야 합니다.", "SQLite에서 PostgreSQL로 이동하는 단계별 계획과 중단 없는 전환 전제조건을 써 보세요.", "데이터 양·트래픽·동시성 기준과 검증/rollback 절차가 있는 ADR", "DB를 바꿀 때 안전한 마이그레이션 순서는?", ["호환 schema → 검증된 backfill → dual/read cutover 계획 → rollback 기준", "서비스 종료 후 백업 없이 바로 교체", "이름만 바꾸고 운영 데이터 삭제", "변경 직전 테스트 제거"], 0, "호환 스키마와 검증된 데이터 이동·전환 및 되돌림 조건을 순서대로 준비합니다."),
    ],
  },
  {
    id: "fastapi", name: "FastAPI", track: "backend", mark: "F", summary: "Python 타입과 검증을 활용해 HTTP API 만들기", prerequisites: "Python 함수와 딕셔너리를 조금 알아두면 더 편해요.",
    references: [{ label: "FastAPI 공식 튜토리얼", url: "https://fastapi.tiangolo.com/tutorial/" }, { label: "OpenAPI 문서", url: "https://fastapi.tiangolo.com/features/" }],
    levels: [
      L("첫 HTTP endpoint", "FastAPI는 Python 함수의 경로와 타입 정보를 HTTP API와 문서로 연결합니다. GET 요청 handler를 만들고 개발 서버를 켠 뒤 자동 API 문서에서 입·출력 형태를 확인하세요.", "`/health` GET endpoint를 만들고 자동 생성된 OpenAPI 문서를 열어 보세요.", "요청 응답과 문서화된 경로 확인", "FastAPI의 자동 API schema는 보통 어떤 표준을 따르나요?", ["OpenAPI", "Git LFS", "SQL", "CSV"], 0, "FastAPI는 타입 정보 등으로 OpenAPI schema와 대화형 문서를 만듭니다."),
      L("입력 검증과 오류 응답", "Pydantic 모델과 type hint로 입력 계약을 검증하면 잘못된 요청을 명확한 4xx 응답으로 거부할 수 있습니다. 클라이언트 입력은 신뢰하지 말고 서버 오류에 내부 비밀이나 traceback을 노출하지 마세요.", "요청 모델에 필수값·범위 제약을 두고 유효/무효 요청을 모두 시험하세요.", "schema 검증 결과와 안정된 오류 응답 예시", "잘못된 사용자 입력을 서버 내부 예외로 처리할 때 적절한 응답 계열은?", ["4xx client error", "항상 2xx", "항상 5xx", "HTTP 응답 없이 연결 종료"], 0, "요청 형식이나 값 오류는 클라이언트가 고칠 수 있는 4xx로 표현합니다."),
      L("의존성·DB 연결", "dependency는 DB 세션, 인증 문맥, 공통 설정처럼 요청 단위 자원을 주입할 수 있게 합니다. 세션 수명·commit/rollback·연결 pool을 명확히 하고 동기 코드와 async 드라이버를 무심코 섞지 마세요.", "DB 세션 의존성을 분리하고 테스트에서 대체 구현을 주입하세요.", "요청 종료 후 세션 정리와 오류 rollback을 검증하는 테스트", "DB 연결을 테스트에서 쉽게 대체하도록 도와주는 FastAPI 구성은?", ["dependency injection", "경로 문자열만", "전역 공유 cursor", "HTTP header 숨김"], 0, "의존성 주입은 자원 수명주기 관리와 테스트 대역 제공을 돕습니다."),
      L("인증·비동기·운영", "비동기 route는 내부 호출도 기다리지 않고 효율적으로 겹칠 때 이점이 있습니다. 인증/인가를 분리하고 입력 제한·rate limit·timeout·로그·health check를 적용하며 비밀번호와 token을 응답에 싣지 마세요.", "보호 경로의 사용자 인증과 관리자 권한 검사를 따로 표현하고 rate limit 위치를 제안하세요.", "권한 테스트와 장애·시간초과가 포함된 API runbook", "인증과 인가의 차이를 가장 잘 설명한 것은?", ["인증은 누구인지 확인, 인가는 무엇을 할 수 있는지 확인", "둘 다 요청 속도 측정", "인증은 DB 백업, 인가는 로그 저장", "둘은 항상 같은 검사"], 0, "인증은 정체, 인가는 권한을 판별합니다."),
      L("API 계약·호환성 설계", "API 운영 설계는 버전·오류 형식·idempotency·pagination·timeout·관측성·보안의 명시적 계약을 포함합니다. OpenAPI를 CI에서 검증하고 하위 호환성 정책과 배포 rollback을 자동 검사하세요.", "기존 응답을 깨지 않는 필드 추가와 breaking change를 각각 분류하세요.", "OpenAPI schema 변경 검사와 호환성 정책을 포함한 API ADR", "기존 클라이언트와 하위 호환인 변경은?", ["기존 필드는 유지하고 선택적 필드를 추가한다", "기존 필드 타입을 바꾼다", "오류 응답을 없앤다", "인증 없이 관리자 권한을 준다"], 0, "선택적 필드 추가는 기존 클라이언트가 무시할 수 있어 대체로 호환적입니다. 실제 정책을 검사해야 합니다."),
    ],
  },
  {
    id: "postgresql", name: "PostgreSQL", track: "backend", mark: "Pg", summary: "신뢰성 있는 관계형 데이터와 트랜잭션 운영하기", prerequisites: "테이블·행·기본 SQL을 알고 있으면 시작하기 좋아요.",
    references: [{ label: "PostgreSQL 문서", url: "https://www.postgresql.org/docs/current/" }, { label: "SQL 튜토리얼", url: "https://www.postgresql.org/docs/current/tutorial.html" }],
    levels: [
      L("관계형 데이터 시작", "PostgreSQL은 서버에서 여러 앱이 연결하는 관계형 DB입니다. table, row, primary key, foreign key와 SELECT/INSERT로 구조를 표현하고 제약조건으로 기본 정합성을 지킵니다.", "회원과 주문 테이블을 만들고 foreign key 관계와 조회를 확인하세요.", "테이블 정의와 관계가 확인되는 샘플 질의", "다른 테이블의 유효한 행을 참조하도록 하는 제약은?", ["FOREIGN KEY", "CHECKPOINT", "GRANT USAGE만", "VACUUM"], 0, "foreign key는 참조하는 키가 존재하도록 관계를 강제합니다."),
      L("조인·인덱스·쿼리 계획", "JOIN은 관계를 통해 데이터를 결합하며 인덱스는 조건과 데이터 분포에 따라 도움이 될 수 있습니다. EXPLAIN ANALYZE로 실제 실행을 확인하고 느린 query를 추정치만으로 조기 최적화하지 마세요.", "실제 실행계획을 살펴 행 추정과 실제 행 수 차이가 큰 구간을 찾으세요.", "EXPLAIN ANALYZE 결과와 개선 전후의 측정", "느린 SQL을 최적화할 때 근거로 가장 좋은 것은?", ["EXPLAIN ANALYZE와 현실적인 데이터의 측정", "인덱스를 많이 추가", "테이블을 모두 메모리에 적재", "쿼리 별칭 길이"], 0, "실행 계획과 측정치가 실제 비용이 어디서 생기는지 보여 줍니다."),
      L("트랜잭션과 격리", "PostgreSQL의 MVCC는 읽기와 쓰기 경합을 조절하고 격리 수준은 동시 실행에서 관찰 가능한 현상을 정합니다. SERIALIZABLE 실패는 재시도가 필요할 수 있으므로 업무 단위로 재시도 가능성을 설계하세요.", "두 세션에서 동시에 재고를 차감하고 초과 판매를 막는 트랜잭션을 시험하세요.", "동시 실행 결과와 격리·제약조건 선택 이유", "동시 업데이트로 발생한 serialization failure를 처리할 수 있는 방법은?", ["안전한 업무 단위 재시도", "오류를 무시하고 성공 응답", "전역 트랜잭션 해제", "실패한 row 삭제"], 0, "직렬화 수준은 트랜잭션 전체 재실행이 필요할 수 있습니다. 재시도는 멱등성 조건을 갖춰야 합니다."),
      L("운영·보안·백업", "접속 pool, least privilege role, TLS, 백업과 복구 시점 목표를 함께 운영해야 합니다. 백업 성공 로그만으로 복구 가능성이 증명되지 않으므로 정기 복원 훈련, migration rollback, 권한 검토를 실행하세요.", "역할 세 개(앱 읽기·쓰기, 마이그레이션, 분석)를 나누고 복원 훈련을 설계하세요.", "권한 표와 복원 시간/검증 질의 기록", "백업의 유효성을 확인하는 가장 확실한 방법은?", ["격리된 환경에 실제로 복원하고 데이터 검증", "백업 파일 이름 확인", "cron 설정만 확인", "파일 크기 비교만"], 0, "복원 훈련은 데이터와 절차가 함께 복구 가능한지를 확인합니다."),
      L("용량·복제·변경 설계", "규모 설계는 read/write 비율, connection 수, vacuum 상태, 인덱스와 I/O 측정을 바탕으로 합니다. 복제본은 읽기 부하를 나눌 수 있지만 복제 지연과 failover 후 데이터 손실 위험을 요구사항에 맞춰 평가하세요.", "용량 증가 시점과 read replica가 가져올 지연/일관성 trade-off를 분석하세요.", "실측 기반 용량 모델·RPO/RTO·failover 계획", "비동기 read replica에서 애플리케이션이 고려할 수 있는 문제는?", ["복제 지연으로 최신 쓰기가 바로 보이지 않을 수 있다", "복제본은 읽을 수 없다", "primary 데이터가 자동으로 항상 암호화된다", "트랜잭션이 모두 사라진다"], 0, "비동기 복제는 복제 지연을 만들 수 있어 read-after-write 동작에 주의해야 합니다."),
    ],
  },
  {
    id: "redis-streams", name: "Redis Streams", track: "backend", mark: "R", summary: "소비자 그룹으로 비동기 작업과 재처리를 구현하기", prerequisites: "웹 요청과 백그라운드 작업의 차이를 알면 좋아요.",
    references: [{ label: "Redis Streams 문서", url: "https://redis.io/docs/latest/develop/data-types/streams/" }, { label: "XREADGROUP 명령", url: "https://redis.io/docs/latest/commands/xreadgroup/" }],
    levels: [
      L("stream에 메시지 쓰기", "Redis Stream은 순서가 있는 append-only 성격의 메시지 로그와 ID를 제공합니다. producer가 `XADD`로 이벤트를 넣고 consumer가 읽으며, 단순 목록과 달리 consumer group의 pending 추적이 있습니다.", "주문 ID와 이벤트 타입을 stream에 추가하고 ID와 field를 읽으세요.", "stream entry와 재조회한 필드", "Redis Streams에 새 이벤트를 추가하는 명령은?", ["XADD", "KEYS *", "FLUSHALL", "CONFIG REWRITE"], 0, "XADD가 stream에 엔트리를 추가합니다."),
      L("consumer group 기초", "consumer group은 메시지를 나누어 소비하고 처리 전 메시지를 pending으로 기록합니다. `XACK`는 성공 처리한 항목을 확인하지만 외부 작업과 ACK가 하나의 원자 트랜잭션이라고 가정하면 안 됩니다.", "group과 consumer를 만들고 하나의 메시지를 읽어 ACK 전·후 pending 상태를 비교하세요.", "ACK 전 보류 목록과 ACK 후 제거 상태", "처리 완료 사실을 group에 알려 pending을 해제하는 명령은?", ["XACK", "XCLAIM", "XADD", "XLEN"], 0, "XACK는 consumer group에서 처리 완료된 메시지를 확인합니다."),
      L("재처리·중복 방지", "consumer가 죽으면 메시지가 pending으로 남을 수 있고 claim 후 다른 consumer가 이어받을 수 있습니다. 재전달은 중복 처리 가능성을 의미하므로 외부 효과에 idempotency key와 중복 방지 기록을 둡니다.", "작업 중 consumer를 중단하고 idle pending 항목을 reclaim한 뒤 같은 작업 ID 재실행을 막으세요.", "장애 후 재할당과 중복 방지 테스트 결과", "메시지를 다시 받았을 때 안전한 처리 방식은?", ["작업 ID 기반 멱등 처리", "중복을 오류로 무조건 버림", "외부 작업을 두 번 실행", "pending 메시지를 모두 삭제"], 0, "at-least-once 재전달은 중복 처리를 허용할 수 있으므로 consumer가 반복 실행에 안전해야 합니다."),
      L("보존·역압·운영", "stream 길이와 pending 수를 관찰하고 trimming 정책이 미확인 소비자의 재처리 필요 데이터까지 지우지 않는지 확인하세요. consumer 처리량보다 producer가 빠르면 backlog가 쌓이므로 처리량·메모리·경보·dead-letter 방식을 정합니다.", "소비 속도를 낮춰 backlog를 만들고 메모리 상한과 보존/경보 계획을 세우세요.", "lag, pending, 메모리·trimming 정책을 보여 주는 운영 대시보드", "stream을 무조건 아주 짧게 trim하면 생길 수 있는 위험은?", ["아직 처리되지 않은 메시지까지 잃을 수 있다", "consumer ID가 암호화된다", "메시지가 자동 승인된다", "메모리가 무한대로 늘어난다"], 0, "보존/trim은 미확인 메시지의 복구 요건과 함께 설계해야 합니다."),
      L("전달 보장과 장애 설계", "Redis persistence·replication 설정과 stream 소비자 정책은 내구성 보장을 결정합니다. exactly-once를 가정하지 말고 외부 DB outbox, 재시도/격리, 재생 가능성, 데이터 유실 한계와 복구 순서를 시험하세요.", "결제 알림 흐름에 실패 지점별 중복·유실 대응 표를 작성하세요.", "보장 수준, idempotency·DLQ·재처리·RPO를 포함한 ADR", "분산 시스템에서 end-to-end exactly-once를 쉽게 보장하지 못하는 이유는?", ["외부 부작용과 메시지 ACK 사이에 장애/재시도 경계가 있기 때문", "메시지에 ID가 없어서", "Redis가 문자열을 저장해서", "consumer가 하나뿐이어서"], 0, "외부 시스템 변경과 ACK는 함께 커밋되지 않을 수 있어 실무에서는 중복 방지와 재처리가 핵심입니다."),
    ],
  },
  {
    id: "neo4j", name: "Neo4j", track: "ai-systems", mark: "N", summary: "관계 자체가 중요한 데이터를 property graph로 탐색하기", prerequisites: "표 형태 데이터의 ID와 관계를 상상할 수 있으면 돼요.",
    references: [{ label: "Neo4j 시작하기", url: "https://neo4j.com/docs/getting-started/" }, { label: "Cypher 문서", url: "https://neo4j.com/docs/cypher-manual/current/" }],
    levels: [
      L("노드와 관계", "Neo4j property graph는 label이 붙은 node, 방향과 type이 있는 relationship, 속성으로 정보를 표현합니다. 관계를 직접 탐색하므로 연결 경로가 핵심인 데이터에 적합합니다.", "사람과 회사 노드 및 WORKS_AT 관계를 만들고 연결을 조회하세요.", "노드·관계 시각화와 매칭 Cypher", "property graph에서 두 노드를 직접 연결하는 요소는?", ["relationship", "행 번호", "SQL index만", "화면 panel"], 0, "관계가 노드 사이의 유형·방향·속성을 담습니다."),
      L("Cypher 읽고 쓰기", "Cypher는 패턴을 괄호 node와 대괄호 관계로 표현하고 MATCH/CREATE/RETURN로 그래프를 질의합니다. `MERGE`는 패턴 존재 여부를 맞추지만 제약조건 없이 동시 실행에서 유일성이 자동 보장된다고 단정하면 안 됩니다.", "중복 실행해도 Person 노드 하나와 관계 하나가 남도록 MERGE와 제약을 설계하세요.", "두 번 실행 후 중복 여부 확인 결과", "Cypher에서 노드와 방향 관계 패턴을 매칭하는 절은?", ["MATCH", "RETURN", "DROP", "ORDER BY"], 0, "MATCH가 그래프 패턴과 일치하는 node/relationship을 찾습니다."),
      L("모델·제약·경로", "유일성 제약은 중요한 식별자를 지키고 traversal 범위와 경로 길이는 질의 비용을 좌우합니다. 방향을 무시하거나 가변 길이 경로를 무제한 허용하지 말고 EXPLAIN/PROFILE로 실행 비용을 확인하세요.", "사람 간 최단 연결 후보를 제한된 depth로 찾고 실행 계획을 기록하세요.", "키 제약과 제한된 경로 query의 PROFILE 결과", "가변 길이 관계 탐색에서 반드시 주의할 점은?", ["경로 길이와 범위를 제한해 폭발적 탐색을 막는다", "모든 관계를 방향 무시로 검색", "모든 label 삭제", "결과 limit 제거"], 0, "가능 경로 수는 빠르게 늘 수 있어 탐색 범위를 현실적으로 제한합니다."),
      L("인덱스·트랜잭션·보안", "인덱스/제약조건으로 시작 지점을 줄이고 ACID 트랜잭션과 role 권한을 적용합니다. 동적 label·relationship 타입은 허용목록을 사용하고 parameterized query로 삽입값을 분리하세요.", "사용자 입력으로 값을 찾되 Cypher parameter를 쓰고 읽기 전용 role을 시험하세요.", "권한 테스트·인젝션 방지 예시·PROFILE 비교", "사용자 입력을 Cypher에 넣는 안전한 기본 방식은?", ["parameterized query", "문자열 이어 붙이기", "입력을 그대로 query 문자열에 복사", "DB superuser 계정"], 0, "파라미터로 값과 query 구조를 분리하면 삽입 공격 위험을 낮춥니다."),
      L("그래프 도메인 설계", "그래프 DB 선택은 관계 질의 패턴, 데이터 규모, 트랜잭션 요구, 팀 운영 경험을 근거로 해야 합니다. 정규화, 중복 투영, 그래프 변경의 계보와 대규모 traversal 한계를 workload로 검증하세요.", "사회 연결과 주문 관계 두 사례를 relational/graph로 비교하고 주요 query를 벤치마크하세요.", "사용 사례·주요 query·운영 비용을 근거로 쓴 DB 선택 ADR", "그래프 데이터베이스를 선택하는 가장 좋은 근거는?", ["관계 경로 탐색이 핵심이며 실제 질의 부하에서 이점이 측정됨", "데이터가 모두 JSON임", "최신 기술이라는 평판", "일반 SQL을 전혀 못 쓰기 때문"], 0, "기술은 유행이 아니라 질의 패턴과 운영 비용에 맞춰 선택해야 합니다."),
    ],
  },
  {
    id: "qdrant", name: "Qdrant", track: "ai-systems", mark: "Q", summary: "벡터와 metadata를 저장해 의미 검색 만들기", prerequisites: "문장을 숫자 벡터로 바꾸면 비슷한 의미를 찾을 수 있다는 개념부터 배워요.",
    references: [{ label: "Qdrant 문서", url: "https://qdrant.tech/documentation/" }, { label: "검색·필터", url: "https://qdrant.tech/documentation/concepts/search/" }],
    levels: [
      L("벡터와 point", "Qdrant collection은 벡터와 payload를 point로 저장해 유사한 항목을 찾습니다. vector dimension·거리 함수는 embedding 모델과 맞아야 하며 문서 ID, 원문 위치와 출처를 payload에 보관하세요.", "두 문장을 같은 embedding 모델로 벡터화하고 collection에서 가까운 예시를 검색하세요.", "벡터 크기, 거리, 원본 문서 연결 ID가 보이는 결과", "Qdrant point가 보통 함께 담는 요소는?", ["vector와 payload/ID", "SQL 트랜잭션만", "모델 가중치만", "Grafana panel"], 0, "point는 식별자, vector 그리고 선택적인 payload 데이터를 포함합니다."),
      L("검색과 필터", "nearest-neighbor 검색은 query vector와 저장 벡터의 거리로 후보를 순위화합니다. metadata filter를 함께 써서 권한, 언어, 문서 유형을 적용하고 filter 적용 위치·payload index·recall 영향을 테스트하세요.", "언어 필터로 검색 후보를 줄이고 필터 전후 결과를 비교하세요.", "필터 기준과 top-k 결과의 relevance 비교표", "문서 권한을 적용해야 하는 검색에서 필요한 것은?", ["검색 조건에 반영된 접근 제어 filter", "최종 답변에서 출처만 숨김", "top-k를 무조건 크게 함", "vector dimension 변경"], 0, "보안 filter는 검색 후보 단계에서 적용해 권한 없는 문서가 문맥에 포함되지 않게 해야 합니다."),
      L("인덱스와 hybrid 검색", "ANN index는 정확도·지연·메모리의 trade-off를 조정하고 sparse/text 검색은 고유어·정확한 키워드에 강합니다. dense와 sparse 결과를 정규화·융합하는 hybrid search를 실제 질의셋으로 평가하세요.", "제품 코드 검색에서 dense만, keyword만, hybrid 순위를 비교하세요.", "recall@k와 지연을 포함한 검색 품질표", "제품 코드나 희귀 고유명사 검색에서 보완하기 좋은 접근은?", ["키워드/sparse 검색과 dense 벡터의 hybrid", "벡터 차원 무작위 증가", "모든 filter 제거", "top-k를 1로 고정"], 0, "정확한 문자열 일치에는 키워드 검색이 유리할 수 있고 dense 검색을 보완합니다."),
      L("업서트·버전·백업", "대량 import는 batching과 retry를 설계하고 안정적인 ID로 upsert해 재실행을 안전하게 만듭니다. embedding 모델 버전이 바뀌면 차원·거리·분포 호환성을 확인하고 재색인·alias 전환·롤백·snapshot 복구를 계획하세요.", "작업을 중간에 중단한 뒤 같은 source ID로 재실행해 중복 없는 업데이트를 확인하세요.", "idempotent ingest, 재색인·복구 순서가 있는 runbook", "반복 실행에도 문서 포인트 중복을 줄이는 방법은?", ["문서 기반 안정 ID와 upsert", "매번 무작위 ID 생성", "작업 실패 시 전체 collection 삭제", "retry 비활성화"], 0, "동일 원본이 항상 같은 ID를 사용하면 upsert가 재실행 시 같은 point를 갱신합니다."),
      L("검색 품질·운영 설계", "운영 검색은 Recall@k, MRR/nDCG, query latency, storage, freshness, tenant 격리, snapshot 복구를 함께 평가합니다. filter 보안과 query benchmark를 지속 검증하고 임베딩 변경은 shadow/index version으로 점진 전환하세요.", "실제 질문·관련 문서 정답셋을 만들고 인덱스 후보 두 개의 비용·품질을 비교하세요.", "검색 정답셋, 재현 가능한 benchmark, 격리/복구 계획", "임베딩 모델 교체 전후를 공정하게 비교하려면?", ["동일한 고정 query·정답셋에서 품질과 지연을 함께 측정", "새 모델의 점수만 보고 기존 삭제", "샘플 질문마다 변경", "차원 수만 비교"], 0, "고정된 평가 query와 관련성 라벨에서 여러 지표를 함께 비교해야 합니다."),
    ],
  },
  {
    id: "rag", name: "RAG", track: "ai-systems", mark: "R", summary: "검색된 근거로 언어 모델 답변을 구성하고 평가하기", prerequisites: "문서에서 필요한 부분을 찾아 질문에 답하는 상황부터 떠올려요.",
    references: [{ label: "Hugging Face RAG 개념", url: "https://huggingface.co/docs/transformers/model_doc/rag" }, { label: "Microsoft RAG 개요", url: "https://learn.microsoft.com/azure/search/retrieval-augmented-generation-overview" }],
    levels: [
      L("검색 후 답변 흐름", "RAG는 질문과 관련된 외부 자료를 retrieve한 뒤 그 문맥을 모델에 넣어 답변을 생성합니다. 모델의 파라미터 지식과 검색 문맥을 구분하고, 답과 함께 출처를 제시하도록 설계하세요.", "짧은 FAQ에서 질문에 맞는 문단을 찾아 모델 입력 문맥에 붙여 보세요.", "질문·검색 문단·생성 답변·출처의 연결 기록", "RAG의 핵심 단계 조합은?", ["검색(retrieval)과 근거 문맥을 사용한 생성(generation)", "학습과 배포만", "분류와 이미지 압축", "캐시와 DNS"], 0, "RAG는 외부 정보 검색 결과를 생성 단계에 제공하는 패턴입니다."),
      L("문서 처리와 chunking", "문서는 정제, 분할, metadata 부착, embedding, 색인 순으로 준비합니다. chunk가 너무 작으면 문맥이 끊기고 크면 검색 정밀도가 떨어지므로 실제 질문에 맞는 overlap과 의미 단위 분할을 비교하세요.", "한 문서를 두 chunk 전략으로 나눠 질문과 정답 근거가 잘 검색되는지 시험하세요.", "chunk 길이·경계·metadata와 질문별 결과 비교", "chunk 크기를 정하는 좋은 방법은?", ["실제 질문셋에서 검색·문맥 품질을 비교한다", "항상 1문장", "항상 전체 책 한 덩어리", "파일 크기로만 결정"], 0, "크기와 경계는 자료·질문에 따라 달라지므로 평가 데이터로 비교해야 합니다."),
      L("retrieval·reranking 평가", "retriever의 recall과 reranker의 순위 정렬을 따로 측정하면 실패 원인을 나눌 수 있습니다. top-k, filter, hybrid 검색을 조정하고 정답 근거가 후보에 들어왔는지와 생성 답변의 근거 일치도를 분리 측정하세요.", "검색 후보 recall@k와 재정렬 후 MRR을 질문 10개로 계산하세요.", "retrieval, rerank, answer 단계별 실험표", "retriever가 정답 문서를 후보에 넣지 못한 경우 reranker만 개선하면 해결되나요?", ["아니다. reranker는 후보 밖 문서를 새로 찾지 못한다", "그렇다, 항상 보장된다", "LLM 크기만 키우면 된다", "출처를 제거하면 해결된다"], 0, "reranker는 받은 후보를 재정렬할 뿐 후보 집합 밖의 정답을 추가하지 못합니다."),
      L("grounding·안전성·관측", "프롬프트와 응답 정책으로 근거 부족 시 답변 거절·추가 질문을 지원하되 prompt injection, 문서 권한, 민감정보, 인용 일치를 별도로 검사해야 합니다. 검색 hit, 근거 문서, 토큰, 지연과 사용자 피드백을 기록하세요.", "악의적 지시가 포함된 문서를 넣어 데이터와 시스템 지시를 구별하는 정책을 시험하세요.", "권한·인젝션·인용 오류 테스트와 안전한 fallback", "RAG에서 사용자 권한에 따른 보안을 지키는 핵심 경계는?", ["검색 단계에서 권한 filter를 적용한다", "생성 답변에서 문서 제목만 제거", "시스템 프롬프트에 권한을 부탁", "모든 문서를 검색한 뒤 숨김"], 0, "검색되지 않아야 할 문서가 LLM context에 들어가지 않도록 retrieval 단계에서 필터링해야 합니다."),
      L("제품 품질·비용 최적화", "RAG 품질은 검색 정확도, 근거 충실도, task 성공, 비용, p95 지연으로 종합 평가합니다. query routing, cache, 적응형 top-k와 모델 선택을 고정된 대표 평가셋에서 ablation하고 회귀 기준에 통과한 변경만 승격하세요.", "검색·reranker·생성 설정을 한 번에 하나씩 바꿔 비용 대비 품질 변화를 측정하세요.", "오프라인 평가·온라인 지표·비용/latency SLO가 있는 ADR", "검색 파이프라인 변경의 효과를 공정하게 확인하는 방법은?", ["대표 고정 평가셋에서 baseline과 한 요소씩 비교한다", "가장 좋은 사례만 골라 발표한다", "모든 구성값을 한번에 바꾼다", "비용은 재지 않는다"], 0, "한 번에 한 축을 비교하면 성능 차이의 원인을 해석하기 쉽고 회귀도 찾을 수 있습니다."),
    ],
  },
  {
    id: "graphrag", name: "GraphRAG", track: "ai-systems", mark: "GR", summary: "문서에서 추출한 관계 그래프와 텍스트 검색을 함께 사용하기", prerequisites: "RAG의 검색·생성 흐름과 그래프의 노드·관계를 먼저 익히면 좋아요.",
    references: [{ label: "Microsoft GraphRAG 문서", url: "https://microsoft.github.io/graphrag/" }, { label: "Global search", url: "https://microsoft.github.io/graphrag/query/global_search/" }, { label: "Local search", url: "https://microsoft.github.io/graphrag/query/local_search/" }],
    levels: [
      L("텍스트와 관계 연결", "GraphRAG는 문서에서 entity와 relationship을 추출해 그래프 구조와 원문 text unit을 연결할 수 있습니다. 추출된 관계는 원문 진실 그 자체가 아니므로 provenance와 정정 경로를 유지하세요.", "두 문서에서 인물·조직·관계를 뽑고 각 관계가 나온 문장에 연결하세요.", "출처 위치가 붙은 작은 그래프와 text unit", "GraphRAG에서 추출한 관계를 신뢰할 때 필요한 것은?", ["원문 provenance와 검증 경로", "그래프 그림 색상", "노드 수만", "생성 모델 이름만"], 0, "자동 추출은 오류일 수 있어 관계를 지지하는 원문 위치가 필요합니다."),
      L("색인 파이프라인", "일반적인 GraphRAG pipeline은 chunking, entity/relation 추출, deduplication, community 탐지·요약 등 비용이 큰 오프라인 색인 작업을 포함할 수 있습니다. 원문 변경 범위·재색인 비용과 모델 버전을 기록하세요.", "소량 문서에서 추출 결과를 직접 검토하고 중복 entity 두 개를 정규화하세요.", "중복·오류를 수정한 entity/relation 표와 인덱스 로그", "GraphRAG 색인 단계에서 고유 entity를 정리하는 이유는?", ["동일 개체의 표현을 연결해 질의 경로와 요약 품질을 높인다", "LLM token 비용을 항상 0으로 만든다", "모든 relation을 사실로 만든다", "원문이 더는 필요 없게 된다"], 0, "entity resolution은 같은 실제 개체의 여러 표기를 연결하지만 출처 검증은 여전히 필요합니다."),
      L("Local·Global 질의", "Local search는 특정 entity와 주변 관계·원문을 중심으로 질문을 탐색하고, global search는 community report 등을 활용해 전체 corpus의 주제를 합성할 수 있습니다. 질의 유형에 맞는 검색 모드를 선택하고 실제 답 근거를 확인하세요.", "인물 한 명에 대한 local 질문과 전체 주제 요약용 global 질문을 비교하세요.", "각 질의에서 사용된 context 범위와 근거를 기록한 비교", "전체 corpus의 큰 주제를 묻는 데 더 맞을 수 있는 방식은?", ["community summary를 활용하는 global search", "단일 키워드 exact match만", "한 entity의 1-hop local search만", "문서를 색인하지 않는 방식"], 0, "global search는 그래프 커뮤니티 요약을 활용해 큰 범위의 질문을 다룹니다."),
      L("품질·비용 판단", "GraphRAG의 관계 추출과 계층 요약은 전통적 vector RAG보다 색인 토큰·저장 비용을 높일 수 있습니다. 단순 키워드·벡터·hybrid baseline과 비교하고 global question이 실제 이득을 얻는 부분을 ablation하세요.", "같은 전체 주제 질문 집합으로 일반 RAG와 GraphRAG를 비용·답 품질·지연으로 비교하세요.", "동일 질문셋의 baseline 비교와 적용 여부 판단", "GraphRAG 도입을 정당화하는 가장 좋은 기준은?", ["관계/전역 질의에서 필요한 품질 향상이 색인·운영비를 넘는다", "그래프가 최신 기술이다", "노드 그림이 보기 좋다", "모든 문서에 엔티티가 있다"], 0, "문제 해결 이득과 추가 비용·운영 복잡성을 함께 비교해야 합니다."),
      L("데이터 거버넌스·운영", "GraphRAG 운영은 원문 갱신·삭제, entity 해소, community 재생성, tenant 권한 전파, provenance 보존을 다뤄야 합니다. 오래된 인덱스의 무효화와 민감 데이터 삭제, 그래프 추출 품질의 표본 검수를 테스트로 고정하세요.", "문서 한 건의 삭제 요청이 그래프 edge·요약·벡터·캐시까지 어떻게 제거되는지 추적하세요.", "삭제 계보도, 재생성 정책, 추출 품질 검토표", "원문이 삭제됐을 때 함께 영향을 받을 수 있는 것은?", ["그 문서에서 파생된 관계·요약·벡터와 캐시", "원본 파일명만", "관련 없는 모든 tenant 데이터", "모델 가중치 전체"], 0, "파생 데이터에도 출처 계보를 남겨야 원문 삭제 요구를 올바르게 전파할 수 있습니다."),
    ],
  },
  {
    id: "harness-engineering", name: "Harness Engineering", track: "ai-systems", mark: "H", summary: "에이전트가 일을 안전하게 끝내도록 환경·명세·피드백을 설계하기", prerequisites: "테스트, 코드 리뷰, 명세가 왜 필요한지부터 익히면 좋아요.",
    references: [{ label: "OpenAI: Harness engineering", url: "https://openai.com/index/harness-engineering/" }, { label: "Codex 보안 개요", url: "https://developers.openai.com/codex/security/" }],
    levels: [
      L("작업 지시와 검증", "에이전트의 결과는 모델만이 아니라 작업 입력, 저장소 문맥, 도구, 실행 권한, 검증 루프의 영향을 받습니다. 구체적인 완료 기준과 작은 작업 범위를 주고 변경 diff와 검사 결과를 사람이 확인하세요.", "작은 버그 수정 요청에 재현 단계·기대 행동·통과 조건을 작성하세요.", "완료 기준과 검증 명령이 있는 짧은 이슈 명세", "에이전트 작업의 완료를 확인하는 가장 좋은 근거는?", ["명세를 만족하는 변경과 재현 가능한 검사 결과", "자신감 있는 최종 설명", "수정한 파일 수", "prompt 길이"], 0, "주장보다 명세, 코드 변경, 실제 검사 결과가 완료 근거입니다."),
      L("저장소 지침과 Context", "짧은 index 문서가 저장소 구조·명령·규칙·현재 목표를 안내하고 상세 설명을 책임별 문서에 둡니다. 중요한 context는 파일·이슈로 지속하고 진행 상태를 작업 경계마다 갱신해 세션 전환에서도 이어지게 하세요.", "다른 엔지니어가 10분 안에 테스트하고 안전하게 고칠 수 있는 AGENTS/README를 작성하세요.", "검증 명령·아키텍처 링크·현재 작업이 명확한 handoff 문서", "세션이 바뀌어도 프로젝트 기억을 유지하는 좋은 방법은?", ["저장소의 짧고 최신인 context·명세·결정 기록", "대화 transcript만 무한 저장", "커밋하지 않은 임시 메모", "모델의 기억을 추정"], 0, "버전 관리된 context와 ADR은 세션 밖에서도 확인 가능한 기억을 제공합니다."),
      L("도구 경계와 안전성", "에이전트에게 필요한 최소 도구만 열고 읽기와 쓰기, 로컬과 외부 부작용의 경계를 분명히 해야 합니다. secret을 코드·로그에 노출하지 말고 publish, delete, credential 변경처럼 고위험 작업은 검토 가능한 승인 지점에 둡니다.", "한 작업에서 필요한 파일·명령만 허용하는 최소권한 규칙과 승인 지점을 정의하세요.", "부작용별 권한표와 거부/감사 로그 예시", "에이전트 도구의 기본 권한 원칙은?", ["작업에 필요한 최소 권한", "관리자 권한 전부", "모든 외부 요청 허용", "실행 로그 비활성화"], 0, "최소 권한은 실수의 영향 범위를 줄이고 행동을 검토하기 쉽게 합니다."),
      L("Feedback loop·quality gate", "lint, type check, unit/e2e 테스트와 diff 검사는 빠르고 자주 실행해 오류를 조기에 돌려보냅니다. CI 실패를 병합·배포 게이트로 쓰고 알려진 불확실성과 flaky test를 별도 측정해 녹색 상태가 실제 품질을 뜻하도록 유지하세요.", "코드 변경 전·후의 자동 검사와 예상 실패 신호를 적고 CI 조건으로 옮기세요.", "실패 시 차단·보고되는 검증 workflow", "자동 테스트가 실패했을 때 올바른 merge gate 행동은?", ["실패 원인을 해결하거나 명시적으로 보류하고 병합을 차단한다", "테스트를 자동으로 삭제", "실패 로그를 숨김", "배포 후 확인"], 0, "품질 gate는 실패를 사람이 확인하기 전에 변경이 승격되는 것을 막습니다."),
      L("다중 작업·평가 거버넌스", "agent-first 개발 시스템은 명세·context·도구·테스트·관측·비용·사람 승인까지 하나의 제품으로 관리합니다. 변경 품질, 재작업률, 권한 위반, token 비용, 작업 소요시간을 대표 과제에서 평가하고 권한 확대 전 회귀 기준을 통과시키세요.", "중요도별 위험 등급, agent 자율 범위, 인간 승인, audit trail, 중단 조건을 운영 정책으로 설계하세요.", "측정 가능한 평가 계획과 사고 대응·승인 체계", "에이전트가 더 중요한 외부 작업을 수행하게 하기 전에 해야 할 일은?", ["대표 평가·권한 경계·감사·승인·중단 경로를 검증한다", "모델 점수만 보고 접근을 모두 허용한다", "실패 로그를 끈다", "사람 검토를 바로 제거한다"], 0, "자율성을 늘리기 전에 안전 경계와 반복 가능한 평가를 검증해야 합니다."),
    ],
  },
];

export const curriculum = baseCurriculum.map((skill) => ({
  ...skill,
  levels: skill.levels.map((level, index) => ({
    ...level,
    modules: trainingModules[skill.id][index],
  })),
}));

export function getSkill(skillId) {
  return curriculum.find((skill) => skill.id === skillId);
}

