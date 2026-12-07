import test from "node:test";
import assert from "node:assert/strict";
import { curriculum } from "../src/data/curriculum.js";
import { interviewQuestions } from "../src/data/interview-questions.js";
import { filterInterviewQuestions } from "../src/lib/interview.js";

test("interview bank preserves the 30 supplied questions and covers each technology across five levels", () => {
  assert.equal(interviewQuestions.length, 90);
  const supplied = interviewQuestions.filter((question) => question.origin === "provided");
  assert.equal(supplied.length, 30);
  const suppliedTitles = [
    "Transformer의 Self-Attention은 무엇을 계산하며, 긴 입력에서 어떤 비용 문제가 생기나요?",
    "토큰 수와 Context Window가 LLM 서비스 품질·비용에 어떤 영향을 주나요?",
    "Embedding과 생성 모델의 역할은 어떻게 다르며, 검색에서 Embedding을 어떻게 사용하나요?",
    "Prompting, RAG, Fine-tuning 중 어떤 방식을 선택할지 어떻게 판단하나요?",
    "LLM의 Hallucination을 어떻게 정의하고, 서비스에서 어떻게 측정·완화하나요?",
    "Temperature와 Top-p는 출력에 어떤 영향을 주며 운영 서비스에서는 어떻게 설정하나요?",
    "사내 문서 기반 RAG 서비스를 처음 설계한다면 전체 흐름을 어떻게 구성하나요?",
    "문서 Chunk 크기와 Overlap을 어떻게 결정하나요?",
    "Vector Search와 Keyword Search를 함께 쓰는 이유는 무엇인가요?",
    "Reranking은 어떤 문제를 해결하고 언제 도입하나요?",
    "RAG 검색 품질과 최종 답변 품질을 어떤 지표로 나누어 평가하나요?",
    "RAG에서 문서가 업데이트되거나 삭제될 때 데이터 정합성을 어떻게 유지하나요?",
    "Tool Calling과 일반적인 LLM 텍스트 생성은 무엇이 다른가요?",
    "Agent Workflow와 단순 LLM Chain을 어떻게 구분하나요?",
    "MCP(Model Context Protocol)는 무엇이며 도구 연동 시 무엇을 주의해야 하나요?",
    "Agent가 여러 단계에서 상태를 유지해야 할 때 어떤 정보를 저장하나요?",
    "멀티 에이전트 구조를 도입할지 어떻게 판단하고 충돌을 방지하나요?",
    "Agent의 도구 호출 실패·무한 반복·잘못된 행동을 어떻게 제어하나요?",
    "Claude Code 같은 코딩 에이전트에 새 기능을 맡기기 전 어떤 정보를 제공하나요?",
    "AI 생성 코드의 환각이나 잘못된 가정을 어떻게 검증하나요?",
    "AI 에이전트 개발에서 테스트 기반 반복 구현은 어떻게 진행하나요?",
    "Harness Engineering은 단순히 좋은 프롬프트를 작성하는 것과 어떻게 다른가요?",
    "AI가 작성한 PR을 리뷰할 때 일반 코드 리뷰와 비교해 무엇을 더 확인하나요?",
    "Claude Code의 프로젝트 규칙·Skill·Hook을 각각 언제 사용하나요?",
    "LLM API를 이용한 서비스를 운영한다면 API 계약과 오류 처리를 어떻게 설계하나요?",
    "LLM 서비스의 Latency가 증가했을 때 어디부터 분석하나요?",
    "AI 서비스의 토큰 비용을 줄이면서 품질을 유지하려면 어떻게 접근하나요?",
    "LLM 애플리케이션에서 Prompt Injection과 데이터 유출을 어떻게 방어하나요?",
    "AI 서비스에서 Observability를 구축한다면 무엇을 기록하고 모니터링하나요?",
    "모델 제공사 장애나 품질 저하가 발생하면 어떤 복구 전략을 세우나요?",
  ];
  assert.deepEqual(supplied.map((question) => question.question), suppliedTitles);
  assert.ok(supplied.some((question) => question.question === "Transformer의 Self-Attention은 무엇을 계산하며, 긴 입력에서 어떤 비용 문제가 생기나요?"));
  assert.ok(supplied.some((question) => question.question === "Claude Code의 프로젝트 규칙·Skill·Hook을 각각 언제 사용하나요?"));
  assert.ok(supplied.some((question) => question.question === "모델 제공사 장애나 품질 저하가 발생하면 어떤 복구 전략을 세우나요?"));
  assert.equal(new Set(interviewQuestions.map((question) => question.id)).size, interviewQuestions.length);

  const skillIds = new Set(curriculum.map((skill) => skill.id));
  for (const skill of curriculum) {
    const bank = interviewQuestions.filter((question) => question.skills.includes(skill.id));
    assert.ok(bank.length >= 5, skill.id + " has at least five interview questions");
    assert.deepEqual([...new Set(bank.map((question) => question.level))].sort(), [1, 2, 3, 4, 5], skill.id + " covers all levels");
  }
  for (const question of interviewQuestions) {
    assert.ok(question.question.endsWith("?"), question.id + " question");
    assert.ok(question.answer.length >= 100, question.id + " answer");
    assert.equal(question.checkpoints.length, 3, question.id + " evaluation points");
    assert.ok(question.checkpoints.every((point) => point.length > 4));
    assert.ok(question.followUp.endsWith("?"), question.id + " follow-up");
    assert.ok(question.skills.length > 0 && question.skills.every((id) => skillIds.has(id)), question.id + " skill mapping");
    assert.ok(question.level >= 1 && question.level <= 5, question.id + " level");
  }
});

test("interview filters combine skill, level, and Korean question or answer search", () => {
  const skillNames = Object.fromEntries(curriculum.map((skill) => [skill.id, skill.name]));
  const bySkill = filterInterviewQuestions(interviewQuestions, { skillId: "hugging-face", skillNames });
  assert.ok(bySkill.length >= 5);
  assert.ok(bySkill.every((question) => question.skills.includes("hugging-face")));

  const byLevel = filterInterviewQuestions(interviewQuestions, { skillId: "qdrant", level: 5, skillNames });
  assert.ok(byLevel.length > 0);
  assert.ok(byLevel.every((question) => question.skills.includes("qdrant") && question.level === 5));

  const byAnswer = filterInterviewQuestions(interviewQuestions, { query: "Query와 다른 토큰들의 Key", skillNames });
  assert.deepEqual(byAnswer.map((question) => question.id), ["transformer-self-attention"]);
  assert.ok(filterInterviewQuestions(interviewQuestions, { query: "Docker Compose", skillNames }).some((question) => question.skills.includes("docker-compose")));
  assert.deepEqual(filterInterviewQuestions(interviewQuestions, { query: "없는 키워드", skillNames }), []);
});
