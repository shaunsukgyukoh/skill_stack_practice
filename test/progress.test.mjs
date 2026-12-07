import test from "node:test";
import assert from "node:assert/strict";
import { curriculum } from "../src/data/curriculum.js";
import { createLegacySkillDiagnostic, createLessonQuiz, createSkillDiagnostic, gradeQuiz } from "../src/lib/assessment.js";
import { addAttempt, buildLearningReport, emptyProgress, exportBackup, formatLearningReport, markLessonComplete, parseBackup, readProgress, writeProgress } from "../src/lib/progress.js";

const skillIds = curriculum.map((skill) => skill.id);
const memoryStorage = () => {
  const values = new Map();
  return { getItem: (key) => values.get(key) ?? null, setItem: (key, value) => values.set(key, value), removeItem: (key) => values.delete(key) };
};
const attemptFor = (kind, skillId, questions, id = "a1") => ({
  id,
  kind,
  skillId,
  createdAt: "2026-12-06T09:00:00.000Z",
  questions: gradeQuiz(questions, Object.fromEntries(questions.map((question) => [question.id, question.answer]))).details,
});

test("15-question diagnostics and historical scored stage results survive a storage round trip", () => {
  const storage = memoryStorage();
  const diagnostic = attemptFor("diagnostic", "git", createSkillDiagnostic(curriculum[0]));
  const lesson = attemptFor("lesson", "git", createLessonQuiz(curriculum[0], 2), "a2");
  let updated = markLessonComplete(emptyProgress(), "git", 1, diagnostic.createdAt);
  updated = addAttempt(updated, diagnostic);
  updated = addAttempt(updated, lesson);
  writeProgress(updated, storage, skillIds);
  const loaded = readProgress(storage, skillIds);
  assert.equal(loaded.error, null);
  assert.equal(loaded.progress.completedLessons["git:1"], diagnostic.createdAt);
  assert.equal(loaded.progress.attempts.find((attempt) => attempt.kind === "diagnostic").questions.length, 15);
  assert.equal(loaded.progress.attempts.find((attempt) => attempt.kind === "lesson").questions.length, 3);
  assert.deepEqual(loaded.progress.attempts[0].questions.map((question) => question.questionId), ["git:2:0", "git:2:1", "git:2:2"]);
});

test("old five-question version-1 backups remain readable and renderable", () => {
  const legacyQuestions = createLegacySkillDiagnostic(curriculum[0]).map((question) => ({
    questionId: question.id,
    skillId: question.skillId,
    level: question.level,
    selected: question.answer,
    correct: true,
  }));
  const legacy = {
    schemaVersion: 1,
    completedLessons: { "git:1": "2026-12-06T09:00:00.000Z" },
    attempts: [{ id: "old-1", kind: "diagnostic", skillId: "git", createdAt: "2026-12-06T09:00:00.000Z", questions: legacyQuestions }],
  };
  const loaded = parseBackup(JSON.stringify(legacy), skillIds);
  assert.equal(loaded.attempts[0].questions.length, 5);
  assert.equal(loaded.attempts[0].questions[0].questionId, "git:1");
  const report = buildLearningReport(loaded, curriculum);
  assert.equal(report.skills.find((skill) => skill.skillId === "git").estimatedLevel, 5);
});

test("backup export and import preserve valid progress and reject corrupt records", () => {
  const storage = memoryStorage();
  const progress = markLessonComplete(emptyProgress(), "fastapi", 2);
  const backup = exportBackup(progress);
  assert.deepEqual(parseBackup(backup, skillIds), progress);
  assert.throws(() => parseBackup("{not json", skillIds), /JSON/);
  assert.throws(() => parseBackup(JSON.stringify({ schemaVersion: 99 }), skillIds), /지원하지 않는/);
  assert.throws(() => parseBackup(JSON.stringify({ ...progress, completedLessons: { "unknown:1": "2026-01-01" } }), skillIds), /단계 진도/);
});

test("malformed local storage reports an error without overwriting the source", () => {
  const storage = memoryStorage();
  storage.setItem("stack-path-progress", "broken");
  const result = readProgress(storage, skillIds);
  assert.ok(result.error);
  assert.deepEqual(result.progress, emptyProgress());
  assert.equal(storage.getItem("stack-path-progress"), "broken");
});

test("resume report contains stage-level scores and states its limitations", () => {
  const questions = createSkillDiagnostic(curriculum[0]);
  const answers = Object.fromEntries(questions.map((question, index) => [question.id, index < 6 ? question.answer : (question.answer + 1) % 4]));
  const attempt = attemptFor("diagnostic", "git", questions, "report-1");
  attempt.questions = gradeQuiz(questions, answers).details;
  const report = buildLearningReport(addAttempt(emptyProgress(), attempt), curriculum);
  const git = report.skills.find((skill) => skill.skillId === "git");
  assert.equal(git.estimatedLevel, 2);
  assert.deepEqual(git.stageScores.slice(0, 3).map((score) => score.total), [3, 3, 3]);
  assert.equal(report.skills.find((skill) => skill.skillId === "qdrant").estimatedLevel, null);
  assert.match(formatLearningReport(report), /공인 자격을 증명하지 않습니다/);
  assert.match(formatLearningReport(report), /단계별 L1 3\/3/);
});
