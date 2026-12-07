import test from "node:test";
import assert from "node:assert/strict";
import { curriculum, tracks } from "../src/data/curriculum.js";
import { levelCollaboration, trainingModules } from "../src/data/training-modules.js";
import { performanceRubrics, renderPerformanceRubric, scorePerformanceRubric } from "../src/data/performance-rubrics.js";

const expectedIds = ["git", "docker-compose", "hugging-face", "mlflow", "evidently", "prometheus", "grafana", "sqlite", "fastapi", "postgresql", "redis-streams", "neo4j", "qdrant", "rag", "graphrag", "harness-engineering"];

test("curriculum covers every requested technology, five stages and 15 learning units each", () => {
  assert.equal(curriculum.length, 16);
  assert.deepEqual([...curriculum.map((skill) => skill.id)].sort(), [...expectedIds].sort());
  assert.equal(tracks.length, 4);
  assert.deepEqual(Object.keys(trainingModules).sort(), [...expectedIds].sort());
  assert.equal(curriculum.reduce((total, skill) => total + skill.levels.reduce((sum, level) => sum + 1 + level.modules.length, 0), 0), 240);
  for (const skill of curriculum) {
    assert.equal(skill.levels.length, 5, `${skill.name} must have five stages`);
    assert.ok(skill.references.length >= 1, `${skill.name} needs official references`);
    for (const reference of skill.references) assert.match(reference.url, /^https:\/\//);
    for (const [index, level] of skill.levels.entries()) {
      assert.equal(level.modules.length, 2, `${skill.id} level ${index + 1} supplementary modules`);
    }
  }
});

test("all 160 supplementary modules teach, demonstrate, practice, and assess their topic", () => {
  const modules = curriculum.flatMap((skill) => skill.levels.flatMap((level) => level.modules.map((module) => ({ skill, level, module }))));
  assert.equal(modules.length, 160);
  for (const { skill, level, module } of modules) {
    const context = `${skill.id} level ${level.title} module ${module.title}`;
    assert.ok(module.title.length > 3, `${context} title`);
    assert.ok(module.objective.length >= 40, `${context} learning objective`);
    assert.ok(module.lesson.length >= 80, `${context} lesson`);
    assert.ok(module.example.length >= 8, `${context} worked example`);
    assert.ok(module.task.length >= 20, `${context} practical task`);
    assert.ok(module.evidence.length >= 15, `${context} evidence`);
    assert.ok(module.quiz.question.endsWith("?"), `${context} question`);
    assert.equal(module.quiz.options.length, 4, `${context} option count`);
    assert.ok(new Set(module.quiz.options).size === 4, `${context} distinct options`);
    assert.ok(Number.isInteger(module.quiz.answer) && module.quiz.answer >= 0 && module.quiz.answer < 4, `${context} answer key`);
    assert.ok(module.quiz.explanation.length >= 20, `${context} explanation`);
  }
});

test("stage overview diagnostic questions, sources and five collaboration practices are complete", () => {
  for (const skill of curriculum) {
    for (const [index, level] of skill.levels.entries()) {
      assert.ok(level.title.length > 3, `${skill.id} level ${index + 1} title`);
      assert.ok(level.lesson.length > 80, `${skill.id} level ${index + 1} explanation`);
      assert.ok(level.task.length > 10, `${skill.id} level ${index + 1} task`);
      assert.ok(level.evidence.length > 10, `${skill.id} level ${index + 1} evidence`);
      assert.ok(level.quiz.question.endsWith("?"));
      assert.equal(level.quiz.options.length, 4);
      assert.ok(Number.isInteger(level.quiz.answer) && level.quiz.answer >= 0 && level.quiz.answer < 4);
      assert.ok(level.quiz.explanation.length > 15);
    }
  }
  assert.equal(levelCollaboration.length, 5);
  assert.ok(levelCollaboration.every((practice) => practice.title && practice.lesson.length > 100 && practice.task.length > 80 && practice.evidence.length > 30));
});

test("each level has a practical evidence rubric and conservative peer-review readiness rule", () => {
  assert.equal(performanceRubrics.length, 5);
  for (const rubric of performanceRubrics) {
    assert.ok(rubric.title.length > 3);
    assert.equal(rubric.criteria.length, 4);
    assert.ok(rubric.criteria.every((criterion) => criterion.length > 20));
  }
  assert.deepEqual(scorePerformanceRubric([2, 2, 1, 1]), { total: 6, maximum: 8, readyForPeerReview: true });
  assert.equal(scorePerformanceRubric([2, 2, 2, 0]).readyForPeerReview, false);
  assert.equal(scorePerformanceRubric([1, 1, 1, 1]).readyForPeerReview, false);
  assert.equal(scorePerformanceRubric([2, 2, 1]), null);
  assert.equal(scorePerformanceRubric([2, 2, 3, 1]), null);
  const markup = renderPerformanceRubric(5, (value) => String(value));
  assert.match(markup, /설계·거버넌스·수명주기/);
  assert.match(markup, /공식 인증하지 않습니다/);
});
