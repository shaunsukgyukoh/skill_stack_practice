export const teamProjectPractice = {
  purpose: "실무 프로젝트에서는 코드를 만드는 능력과 함께 목표·범위·일정·위험을 공유하고 다른 직군의 피드백을 반영하는 능력이 필요합니다. 아래 연습은 문서 지식 탐색 서비스를 작은 팀이 만든다고 가정합니다. 템플릿은 실제 팀의 규칙에 맞게 조정하세요.",
  lifecycle: [
    {
      title: "1. 킥오프와 문제 합의",
      goal: "누구의 어떤 문제를 해결하는지, 이번 범위에서 무엇을 완료할지 합의합니다.",
      practice: "사용자 역할, 현재 불편, 대표 질문, 허용 데이터, 성공 지표, 예산·일정·보안 제약, 이번에 하지 않을 일을 한 장에 적습니다. 용어를 정의하고 결정이 필요한 항목과 조사 중인 가정을 분리합니다.",
      artifact: "project charter, 사용자 흐름, 용어집, 목표/제외 범위, 측정 가능한 acceptance criteria",
      exit: "제품·개발·운영 담당자가 같은 성공 조건과 제외 범위를 설명할 수 있습니다.",
    },
    {
      title: "2. 백로그와 일정 계획",
      goal: "큰 목표를 검증 가능한 작은 작업으로 나눠 병목과 불확실성을 조기에 드러냅니다.",
      practice: "문서 등록부터 근거 답변까지 vertical slice로 자릅니다. 각 항목에 owner, dependency, acceptance test, 위험, 미확인 가정과 낙관/일반/비관 추정을 둡니다. 모르는 기술은 전체 구현 견적을 부풀리기보다 짧은 spike로 먼저 검증합니다.",
      artifact: "우선순위 backlog, milestone, dependency map, risk register, 재추정 기준",
      exit: "다음에 진행할 작업과 완료 증거, blocker escalation 경로가 보입니다.",
    },
    {
      title: "3. 설계와 계약 검토",
      goal: "팀 경계에서 데이터 모양, 실패 동작, 품질 목표를 일찍 고정합니다.",
      practice: "API 요청/응답, DB ownership, queue 재처리 의미, 문서 삭제 전파, 검색 근거와 권한 검사, 지연·비용 목표를 검토합니다. 대안과 trade-off를 ADR에 남기고 high-risk unknown에는 구현보다 작은 실험을 먼저 둡니다.",
      artifact: "architecture/data-flow diagram, OpenAPI 또는 schema contract, ADR, threat/risk review",
      exit: "구현 담당이 아닌 동료도 요청 흐름·source of truth·실패 시 사용자 경험을 설명할 수 있습니다.",
    },
    {
      title: "4. 구현·PR·리뷰",
      goal: "작은 diff로 진행 상황을 자주 공유하고 요구사항과 검증 결과를 연결합니다.",
      practice: "issue에 연결된 짧은 branch를 만들고 테스트 가능한 단위로 commit합니다. PR에는 문제, 변경, 대안, 테스트 명령/결과, 실패 또는 미실행 검사, 보안·migration·rollback 위험과 reviewer 질문을 씁니다. 피드백은 근거로 논의하고 결정은 기록합니다.",
      artifact: "issue와 연결된 commit/PR, CI 증거, review thread, 남은 위험과 결정 기록",
      exit: "작성자가 아닌 사람이 변경 의도와 안전한 검증 방법을 파악할 수 있습니다.",
    },
    {
      title: "5. 통합·데모·릴리스",
      goal: "기능을 배포 가능한 수직 흐름으로 통합하고 사용자의 완료 조건으로 시연합니다.",
      practice: "테스트 환경과 공개 범위를 확인하고 DB migration 순서, feature flag, smoke test, rollback trigger, 담당자와 배포 후 관측 창을 정합니다. 데모에서는 준비된 화면만 보여주지 말고 정상·경계·실패 시나리오와 알려진 제한을 설명합니다.",
      artifact: "release checklist, acceptance walkthrough, deploy/rollback record, 사용자 안내",
      exit: "성공·실패 신호와 중단/복구 담당이 릴리스 전에 정해져 있습니다.",
    },
    {
      title: "6. 운영·장애 소통",
      goal: "사용자 영향에 우선순위를 두고 확인된 사실과 가설을 나눠 공유합니다.",
      practice: "incident lead, investigator, communications 역할을 나눕니다. 시간, 영향 범위, 확인 사실, 가설, 완화 조치, 담당자와 다음 갱신 시각을 남깁니다. 원인을 확정하기 전에 비난하거나 보장하지 않고 사용자 데이터 보호와 복구 가능성을 우선합니다.",
      artifact: "incident timeline, 사용자 영향 공지, runbook 실행 기록, 복구 확인과 후속 작업",
      exit: "다른 교대자가 현황을 이어받고 복구 여부를 지표·사용자 시나리오로 확인할 수 있습니다.",
    },
    {
      title: "7. 인수인계와 회고",
      goal: "프로젝트의 이유·상태·미완료 위험을 다음 담당자가 다시 탐색하지 않아도 되게 남깁니다.",
      practice: "배포와 운영 절차, 아키텍처 결정, 데이터 계보, 알려진 문제, 접근 권한, 미완료 항목의 owner와 재검토 일을 업데이트합니다. 회고는 비난 없이 무엇이 도움이 됐는지, 어떤 신호를 놓쳤는지, 다음에 검증할 작은 개선 한두 개를 합의합니다.",
      artifact: "handoff, runbook, ADR index, follow-up backlog, 회고 action의 owner/기한",
      exit: "후임자가 접근 권한과 문서만으로 안전하게 운영을 이어가고 보류된 위험을 알 수 있습니다.",
    },
  ],
  roles: [
    ["Product/Domain", "사용자 문제·우선순위·acceptance criteria를 명료하게 하고 결정과 trade-off를 공유"],
    ["Tech Lead/Architect", "경계·품질 목표·위험·대안을 정리하고 설계 결정과 운영 준비를 조율"],
    ["Engineer", "작은 변경·테스트·운영 문서를 만들고 blocker와 추정 변경을 조기에 알림"],
    ["QA/Data/ML", "대표 시나리오·데이터 품질·평가 기준·재현성과 실패 케이스를 검증"],
    ["Reviewer/Operator", "독립적으로 diff·배포 위험을 검토하고 운영 신호·복구와 인수인계를 확인"],
  ],
  templates: {
    issue: `## 사용자 문제\n- 누가 무엇을 하려 하나요?\n- 현재 결과와 기대 결과:\n- 영향 범위 / 우선순위:\n\n## 재현 가능한 이슈\n1.\n2.\n- 환경·로그·관련 데이터(민감정보 제거):\n\n## 완료 조건\n- [ ] 관찰 가능한 acceptance criteria\n- [ ] 실패·경계 시나리오\n\n## 계획과 위험\n- owner / reviewer:\n- 의존성 / 미확인 가정:\n- 낙관·일반·비관 추정과 재추정 trigger:\n- 제외 범위 / rollback:\n`,
    pr: `## 문제와 연결된 issue\n## 변경 내용과 선택 이유\n## 고려한 대안과 trade-off\n## 검증\n- 실행한 명령 및 결과:\n- 실행하지 못한 검사와 이유:\n- acceptance criteria별 증거:\n## 위험과 rollout\n- migration / 보안 / 성능 / 데이터 영향:\n- 배포·관측·rollback 계획:\n## 리뷰어에게 필요한 질문\n`,
    adr: `# ADR: 결정 제목\n- 상태: 제안 / 승인 / 대체됨\n- 결정자와 날짜:\n- 재검토 trigger:\n\n## 맥락과 제약\n## 선택지와 비용·이점·위험\n## 결정과 근거\n## 결과와 후속 조치\n## 배포·migration·rollback\n## 성공 지표와 재검토 시점\n`,
    incident: `## [시각] 현재 상태\n- 사용자 영향과 범위(확인된 사실):\n- 확인한 신호 / 아직 검증 중인 가설:\n- 진행한 완화 조치와 결과:\n- incident lead / 조사 담당 / 사용자 소통 담당:\n- 다음 업데이트 예정 시각:\n- 필요한 지원 또는 결정:\n`,
    status: `## 기간 / 담당자\n- 목표와 완료한 결과(링크):\n- 다음 작업과 예상 범위:\n- blocker / dependency / 필요한 결정:\n- 새로 확인한 위험과 계획 변경:\n- 다음 업데이트 시각:\n`,
  },
  rubric: [
    ["목표와 범위", "누구의 문제와 완료 조건, 제외 범위를 확인 가능한 말로 설명한다."],
    ["기술 판단", "대안·제약·비용을 비교하고 왜 선택했는지 근거를 제시한다."],
    ["검증 증거", "명령·테스트·평가 데이터·결과물을 reviewer가 재현할 수 있다."],
    ["위험과 운영", "데이터 권한·장애·성능·복구·rollback의 owner와 trigger가 있다."],
    ["소통과 조정", "사실과 가정을 구분하고 blocker·변경 추정·결정 요청을 제때 공유한다."],
    ["인수인계와 책임", "남은 위험·미완료 범위·다음 owner를 기록하며 직접 수행 범위를 정확히 밝힌다."],
  ],
};

export function createTeamProjectTemplate() {
  return `# 팀 프로젝트 운영 실습\n\n${teamProjectPractice.purpose}\n\n## 팀 합의와 작업 원칙\n- 목표·제외 범위·acceptance criteria를 함께 확인합니다.\n- 작업·위험에는 owner와 다음 확인 시각을 둡니다.\n- 추정은 범위와 confidence로 말하고 blocker가 나오면 계획을 갱신합니다.\n- 자동 검사, 사람 리뷰, 운영 확인이 증명하는 내용을 구분합니다.\n- 사실, 가정, 아직 모르는 점을 기록에서 구분합니다.\n\n## 프로젝트 lifecycle\n${teamProjectPractice.lifecycle.map((stage) => `### ${stage.title}\n**목표:** ${stage.goal}\n\n${stage.practice}\n\n**산출물:** ${stage.artifact}\n\n**다음 단계 조건:** ${stage.exit}\n`).join("\n")}\n## 역할 참고\n${teamProjectPractice.roles.map(([role, responsibility]) => `- **${role}:** ${responsibility}`).join("\n")}\n\n## Issue template\n${teamProjectPractice.templates.issue}\n## PR template\n${teamProjectPractice.templates.pr}\n## ADR template\n${teamProjectPractice.templates.adr}\n## Incident update template\n${teamProjectPractice.templates.incident}\n## Async status template\n${teamProjectPractice.templates.status}\n\n## 결과물 review rubric\n각 항목을 0(증거 없음), 1(부분적/재현 어려움), 2(명확하고 재현 가능)로 표시하고 점수와 함께 구체적인 근거를 적습니다. 합계는 이력서 자격이나 실제 회사 성과를 뜻하지 않습니다.\n\n${teamProjectPractice.rubric.map(([name, description]) => `- [ ] **${name}** — ${description} (0 / 1 / 2, 근거: )`).join("\n")}\n`;
}
