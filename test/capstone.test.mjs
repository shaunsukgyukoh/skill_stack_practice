import test from "node:test";
import assert from "node:assert/strict";
import { curriculum } from "../src/data/curriculum.js";
import { capstone, createCapstoneTemplate } from "../src/data/capstone.js";
import { createTeamProjectTemplate, teamProjectPractice } from "../src/data/team-project-practice.js";

test("capstone integrates the full requested stack into six reviewable milestones", () => {
  assert.equal(capstone.stages.length, 6);
  const covered = new Set(capstone.stages.flatMap((stage) => stage.skills));
  for (const skill of curriculum) assert.ok(covered.has(skill.name), `${skill.name} should appear in the capstone`);
  for (const stage of capstone.stages) {
    assert.ok(stage.work.length > 50);
    assert.ok(stage.evidence.length > 15);
    assert.ok(stage.exit.length > 15);
  }
});

test("capstone notes template distinguishes actual work from claims", () => {
  const template = createCapstoneTemplate();
  assert.match(template, /내가 직접 수행하고 검증한 사실만/);
  assert.match(template, /테스트 환경과 결과/);
  assert.match(template, /미완료 항목/);
  assert.match(template, /Incident update template/);
  assert.match(template, /재현 가능한 이슈/);
});

test("team project curriculum covers delivery, communication, operations, and handoff", () => {
  assert.equal(teamProjectPractice.lifecycle.length, 7);
  assert.ok(teamProjectPractice.lifecycle.every((stage) => stage.goal && stage.practice.length > 80 && stage.artifact && stage.exit));
  assert.ok(teamProjectPractice.roles.length >= 4);
  assert.deepEqual(Object.keys(teamProjectPractice.templates).sort(), ["adr", "incident", "issue", "pr", "status"]);
  assert.ok(teamProjectPractice.rubric.length >= 6);
  const template = createTeamProjectTemplate();
  for (const heading of ["Issue template", "PR template", "ADR template", "Incident update template", "Async status template", "결과물 review rubric"]) {
    assert.ok(template.includes(heading), `team playbook must include ${heading}`);
  }
});
