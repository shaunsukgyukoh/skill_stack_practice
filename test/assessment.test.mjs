import test from "node:test";
import assert from "node:assert/strict";
import { curriculum } from "../src/data/curriculum.js";
import { createLegacySkillDiagnostic, createLessonQuiz, createMockTest, createSkillDiagnostic, estimateLevel, getLevelScores, gradeQuiz, isLessonPassed } from "../src/lib/assessment.js";

test("skill diagnostic measures three distinct questions at each of five ordered levels", () => {
  const questions = createSkillDiagnostic(curriculum[0]);
  assert.equal(questions.length, 15);
  assert.deepEqual(questions.map((question) => question.level), Array(3).fill(1).concat(Array(3).fill(2), Array(3).fill(3), Array(3).fill(4), Array(3).fill(5)));
  assert.equal(new Set(questions.map((question) => question.id)).size, 15);
  assert.ok(questions.every((question) => question.skillId === "git"));
  assert.ok(new Set(questions.map((question) => question.answer)).size > 1, "answer positions should vary");
});

test("historical scored lesson questions retain the overview and both supplementary modules", () => {
  const questions = createLessonQuiz(curriculum[0], 4);
  assert.equal(questions.length, 3);
  assert.deepEqual(questions.map((question) => question.id), ["git:4:0", "git:4:1", "git:4:2"]);
  assert.ok(createLessonQuiz(curriculum[0], 0).length === 0);
});

test("40-question mock covers all skills fairly and contains no duplicate questions", () => {
  let seed = 2026;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  const questions = createMockTest(curriculum, { random });
  const perSkill = new Map(curriculum.map((skill) => [skill.id, questions.filter((question) => question.skillId === skill.id).length]));
  assert.equal(questions.length, 40);
  assert.equal(new Set(questions.map((question) => question.id)).size, 40);
  assert.equal(perSkill.size, 16);
  assert.ok([...perSkill.values()].every((count) => count === 2 || count === 3));
  assert.ok(curriculum.every((skill) => new Set(questions.filter((question) => question.skillId === skill.id).map((question) => question.level)).size >= 2), "each skill should sample multiple levels");
});

test("mock test selection scales to the full unique question bank", () => {
  const questions = createMockTest(curriculum, { length: 240, random: () => 0.43 });
  assert.equal(questions.length, 240);
  assert.equal(new Set(questions.map((question) => question.id)).size, 240);
});

test("grading handles correct and unanswered questions and reports percent", () => {
  const questions = createLessonQuiz(curriculum[0], 1);
  const result = gradeQuiz(questions, { [questions[0].id]: questions[0].answer });
  assert.equal(result.correct, 1);
  assert.equal(result.total, 3);
  assert.equal(result.percent, 33);
  assert.equal(result.details[1].selected, null);
  assert.equal(result.details[1].correct, false);
});

test("stage check uses two of three as its review threshold and preserves old records", () => {
  assert.equal(isLessonPassed([{ correct: true }, { correct: true }, { correct: false }]), true);
  assert.equal(isLessonPassed([{ correct: true }, { correct: false }, { correct: false }]), false);
  assert.equal(isLessonPassed([{ correct: true }]), true);
  assert.equal(isLessonPassed([{ correct: false }]), false);
});

test("diagnostic requires two of three at each contiguous stage and stops at a gap", () => {
  const questions = createSkillDiagnostic(curriculum[0]);
  const results = questions.map((question, index) => ({ level: question.level, correct: index % 3 !== 2 && question.level < 4 }));
  assert.equal(estimateLevel(results), 3);
  assert.deepEqual(getLevelScores(results).map((score) => score.passed), [true, true, true, false, false]);
  assert.equal(estimateLevel([{ level: 1, correct: true }, { level: 2, correct: true }, { level: 3, correct: false }, { level: 4, correct: true }]), 2);
});

test("legacy five-question diagnostics still render and estimate by their original one-question rule", () => {
  const legacy = createLegacySkillDiagnostic(curriculum[0]);
  assert.equal(legacy.length, 5);
  assert.deepEqual(legacy.map((question) => question.id), ["git:1", "git:2", "git:3", "git:4", "git:5"]);
  assert.equal(estimateLevel(legacy.map((question, index) => ({ level: index + 1, correct: index < 2 }))), 2);
});

test("a fully answered mock test can be scored and reviewed", () => {
  const questions = createMockTest(curriculum, { length: 40, random: () => 0.37 });
  const answers = Object.fromEntries(questions.map((question) => [question.id, question.answer]));
  const result = gradeQuiz(questions, answers);
  assert.equal(result.total, 40);
  assert.equal(result.correct, 40);
  assert.equal(result.percent, 100);
  assert.ok(result.details.every((detail) => detail.correct));
});
