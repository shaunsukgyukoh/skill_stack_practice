export const performanceRubrics = [
  {
    title: "기초 개념과 재현",
    criteria: [
      "핵심 객체와 상태 변화를 자기 말로 설명하고 서로 혼동하지 않는다.",
      "격리된 예제에서 기본 작업을 다시 실행해 예상 결과를 재현한다.",
      "입력과 결과를 확인하고 실패 또는 경계 조건 한 가지를 설명한다.",
      "명령, 설정, 결과, 확인하지 못한 가정을 다른 사람이 읽을 수 있게 남긴다.",
    ],
  },
  {
    title: "반복 가능한 실무 흐름",
    criteria: [
      "반복 업무의 순서와 각 단계가 필요한 이유를 설명한다.",
      "정상 경로와 대표 실패 경로를 실행하고 중간 상태를 확인한다.",
      "재시도·복구 기준을 적용하고 중복 처리나 데이터 손실 위험을 점검한다.",
      "팀원이 그대로 따라 할 수 있는 실행 기록, 완료 조건, 담당자를 남긴다.",
    ],
  },
  {
    title: "통합·경계·트레이드오프",
    criteria: [
      "연결 컴포넌트와의 입력·출력 계약 및 데이터 흐름을 설명한다.",
      "잘못된 입력, 중복 요청, 시간 초과, 의존성 실패를 검증한다.",
      "대안을 같은 기준으로 비교하고 성능·복잡도·비용의 트레이드오프를 말한다.",
      "통합 테스트와 결정 기록에 가정, 제한점, 남은 위험을 연결한다.",
    ],
  },
  {
    title: "운영·복구·서비스 영향",
    criteria: [
      "사용자 영향과 연결된 지표·SLO·알림 조건을 정의한다.",
      "장애 상황에서 영향 범위, 사실, 가설, 조치를 구분해 대응한다.",
      "복구 후 데이터 정합성, 재발 방지, 경보 소유자를 확인한다.",
      "대시보드·런북·사후 조치가 실제 담당자에게 이어지는 증거를 남긴다.",
    ],
  },
  {
    title: "설계·거버넌스·수명주기",
    criteria: [
      "요구사항, 규모, 보안, 비용, 운영 제약에서 설계 기준을 도출한다.",
      "현실적인 대안을 비교하고 선택과 기각 근거를 ADR/RFC에 기록한다.",
      "마이그레이션·롤백·호환성·성공 지표와 재검토 조건을 설계한다.",
      "책임자, 접근 정책, 수명주기, 잔여 위험을 포함해 이해관계자에게 설명한다.",
    ],
  },
];

export function scorePerformanceRubric(scores) {
  if (!Array.isArray(scores) || scores.length !== 4) return null;
  if (scores.some((score) => !Number.isInteger(score) || score < 0 || score > 2)) return null;
  const total = scores.reduce((sum, score) => sum + score, 0);
  return {
    total,
    maximum: 8,
    readyForPeerReview: total >= 6 && scores.every((score) => score > 0),
  };
}

export function renderPerformanceRubric(level, escapeHtml) {
  const rubric = performanceRubrics[level - 1];
  if (!rubric) return "";
  const criteria = rubric.criteria.map((criterion) => "<li>" + escapeHtml(criterion) + "</li>").join("");
  return '<section class="performance-rubric"><span class="eyebrow">EVIDENCE-BASED REVIEW · LEVEL ' + level + '</span>' +
    '<h2>실무 수행 자기 점검 · ' + escapeHtml(rubric.title) + '</h2>' +
    '<p>해당 기술의 실습 결과물에 아래 기준을 적용하세요. 항목마다 0점(근거 없음), 1점(일부 수행 또는 도움 필요), 2점(정확하고 재현 가능하며 동료가 검토할 수 있음)으로 평가합니다.</p>' +
    '<ol>' + criteria + '</ol>' +
    '<div class="performance-rubric-result"><strong>동료 검토 준비 기준: 8점 중 6점 이상, 모든 항목에 근거가 있음</strong>' +
    '<span>학습용 자기 점검 기준입니다. 객관식 진단 점수나 자기 평가는 실무 경력·자격·전문성을 공식 인증하지 않습니다. 제출물과 동료 리뷰로 확인하세요.</span></div></section>';
}
