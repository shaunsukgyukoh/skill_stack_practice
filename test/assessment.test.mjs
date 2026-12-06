import test from "node:test";
import assert from "node:assert/strict";
import { curriculum } from "../src/data/curriculum.js";
import { createMockTest, createSkillDiagnostic, estimateLevel, gradeQuiz } from "../src/lib/assessment.js";

test("diagnostic asks one question at each ordered level", () => {
  const questions = createSkillDiagnostic(curriculum[0]);
  assert.equal(questions.length, 5);
  assert.deepEqual(questions.map((question) => question.level), [1, 2, 3, 4, 5]);
  assert.ok(questions.every((question) => question.skillId === "git"));
  assert.ok(new Set(questions.map((question) => question.answer)).size > 1, "answer positions should vary");
});

test("mock test is balanced across skills and contains no duplicate question", () => {
  let seed = 2026;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  const questions = createMockTest(curriculum, { length: 20, random });
  assert.equal(questions.length, 20);
  assert.equal(new Set(questions.map((question) => question.id)).size, 20);
  assert.equal(new Set(questions.map((question) => question.skillId)).size, 16);
});

test("grading handles correct and unanswered questions and reports percent", () => {
  const questions = createSkillDiagnostic(curriculum[0]).slice(0, 2);
  const result = gradeQuiz(questions, { [questions[0].id]: questions[0].answer });
  assert.equal(result.correct, 1);
  assert.equal(result.total, 2);
  assert.equal(result.percent, 50);
  assert.equal(result.details[1].selected, null);
  assert.equal(result.details[1].correct, false);
});

test("estimated level stops at the first missed stage", () => {
  assert.equal(estimateLevel([{ level: 1, correct: true }, { level: 2, correct: true }, { level: 3, correct: false }, { level: 4, correct: true }]), 2);
  assert.equal(estimateLevel([{ level: 2, correct: true }]), 0);
  assert.equal(estimateLevel([1, 2, 3, 4, 5].map((level) => ({ level, correct: true }))), 5);
});

test("a fully answered mock test can be scored and reviewed", () => {
  const questions = createMockTest(curriculum, { length: 20, random: () => 0.37 });
  const answers = Object.fromEntries(questions.map((question) => [question.id, question.answer]));
  const result = gradeQuiz(questions, answers);
  assert.equal(result.total, 20);
  assert.equal(result.correct, 20);
  assert.equal(result.percent, 100);
  assert.ok(result.details.every((detail) => detail.correct));
});

