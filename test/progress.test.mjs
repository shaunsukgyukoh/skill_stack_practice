import test from "node:test";
import assert from "node:assert/strict";
import { curriculum } from "../src/data/curriculum.js";
import { createSkillDiagnostic, gradeQuiz } from "../src/lib/assessment.js";
import { addAttempt, buildLearningReport, emptyProgress, exportBackup, formatLearningReport, markLessonComplete, parseBackup, readProgress, writeProgress } from "../src/lib/progress.js";

const skillIds = curriculum.map((skill) => skill.id);
const memoryStorage = () => {
  const values = new Map();
  return { getItem: (key) => values.get(key) ?? null, setItem: (key, value) => values.set(key, value), removeItem: (key) => values.delete(key) };
};

test("lesson completion and attempt records survive a storage round trip", () => {
  const storage = memoryStorage();
  const questions = createSkillDiagnostic(curriculum[0]);
  const graded = gradeQuiz(questions, Object.fromEntries(questions.map((question) => [question.id, question.answer])));
  const attempt = { id: "a1", kind: "diagnostic", skillId: "git", createdAt: "2026-12-06T09:00:00.000Z", questions: graded.details };
  const updated = addAttempt(markLessonComplete(emptyProgress(), "git", 1, attempt.createdAt), attempt);
  writeProgress(updated, storage, skillIds);
  const loaded = readProgress(storage, skillIds);
  assert.equal(loaded.error, null);
  assert.equal(loaded.progress.completedLessons["git:1"], attempt.createdAt);
  assert.equal(loaded.progress.attempts[0].questions.length, 5);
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

test("resume report distinguishes undiagnosed skills and states its limitations", () => {
  const questions = createSkillDiagnostic(curriculum[0]);
  const attempt = { id: "a1", kind: "diagnostic", skillId: "git", createdAt: "2026-12-06T09:00:00.000Z", questions: gradeQuiz(questions, { [questions[0].id]: questions[0].answer }).details };
  const progress = addAttempt(emptyProgress(), attempt);
  const report = buildLearningReport(progress, curriculum);
  assert.equal(report.skills.find((skill) => skill.skillId === "git").estimatedLevel, 1);
  assert.equal(report.skills.find((skill) => skill.skillId === "qdrant").estimatedLevel, null);
  assert.match(formatLearningReport(report), /공인 자격을 증명하지 않습니다/);
});

