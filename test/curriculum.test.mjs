import test from "node:test";
import assert from "node:assert/strict";
import { curriculum, tracks } from "../src/data/curriculum.js";

const expectedIds = ["git", "docker-compose", "hugging-face", "mlflow", "evidently", "prometheus", "grafana", "sqlite", "fastapi", "postgresql", "redis-streams", "neo4j", "qdrant", "rag", "graphrag", "harness-engineering"];

test("curriculum covers every requested technology and all five levels", () => {
  assert.equal(curriculum.length, 16);
  assert.deepEqual([...curriculum.map((skill) => skill.id)].sort(), [...expectedIds].sort());
  assert.equal(tracks.length, 4);
  for (const skill of curriculum) {
    assert.equal(skill.levels.length, 5, `${skill.name} must have five levels`);
    assert.ok(skill.references.length >= 1, `${skill.name} needs a reference`);
    for (const reference of skill.references) assert.match(reference.url, /^https:\/\//);
  }
});

test("every lesson and quiz includes a teachable task, evidence, and a valid answer", () => {
  for (const skill of curriculum) {
    for (const [index, level] of skill.levels.entries()) {
      assert.ok(level.title.length > 3, `${skill.id} level ${index + 1} title`);
      assert.ok(level.lesson.length > 80, `${skill.id} level ${index + 1} explanation`);
      assert.ok(level.task.length > 10, `${skill.id} level ${index + 1} task`);
      assert.ok(level.evidence.length > 10, `${skill.id} level ${index + 1} evidence`);
      assert.ok(level.quiz.question.endsWith("?"), `${skill.id} level ${index + 1} question`);
      assert.equal(level.quiz.options.length, 4);
      assert.ok(level.quiz.options.every((option) => option.length >= 3));
      assert.ok(Number.isInteger(level.quiz.answer) && level.quiz.answer >= 0 && level.quiz.answer < 4);
      assert.ok(level.quiz.explanation.length > 15);
    }
  }
});

