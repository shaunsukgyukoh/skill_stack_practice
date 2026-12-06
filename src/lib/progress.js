import { estimateLevel, getLevelScores } from "./assessment.js";

export const STORAGE_KEY = "stack-path-progress";
export const SCHEMA_VERSION = 1;

export function emptyProgress() {
  return { schemaVersion: SCHEMA_VERSION, completedLessons: {}, attempts: [] };
}

function defaultStorage() {
  try {
    return globalThis.localStorage;
  } catch {
    return null;
  }
}

function isTimestamp(value) {
  return typeof value === "string" && Number.isFinite(Date.parse(value));
}

export function validateProgress(value, validSkillIds) {
  if (!value || typeof value !== "object" || value.schemaVersion !== SCHEMA_VERSION) {
    throw new Error("지원하지 않는 백업 형식입니다.");
  }
  const completedLessons = value.completedLessons;
  const attempts = value.attempts;
  if (!completedLessons || typeof completedLessons !== "object" || Array.isArray(completedLessons) || !Array.isArray(attempts)) {
    throw new Error("진도 데이터 구조를 확인할 수 없습니다.");
  }
  const validLessonKey = /^[a-z0-9-]+:[1-5]$/;
  const cleanLessons = {};
  for (const [key, timestamp] of Object.entries(completedLessons)) {
    const [skillId] = key.split(":");
    if (!validLessonKey.test(key) || !validSkillIds.includes(skillId) || !isTimestamp(timestamp)) {
      throw new Error("단계 진도 항목이 올바르지 않습니다.");
    }
    cleanLessons[key] = timestamp;
  }
  if (attempts.length > 500) throw new Error("응시 기록이 너무 많습니다.");
  const cleanAttempts = attempts.map((attempt) => {
    if (!attempt || typeof attempt !== "object" || typeof attempt.id !== "string" || !/^[a-zA-Z0-9-]{1,100}$/.test(attempt.id) ||
        !["lesson", "diagnostic", "mock"].includes(attempt.kind) || !isTimestamp(attempt.createdAt) ||
        !Array.isArray(attempt.questions) || attempt.questions.length > 240) {
      throw new Error("응시 기록 형식이 올바르지 않습니다.");
    }
    if ((attempt.kind === "mock" && attempt.skillId !== null) ||
        (attempt.kind !== "mock" && !validSkillIds.includes(attempt.skillId))) {
      throw new Error("알 수 없는 기술의 응시 기록이 있습니다.");
    }
    const questions = attempt.questions.map((question) => {
      if (!question || !validSkillIds.includes(question.skillId) || !Number.isInteger(question.level) || question.level < 1 || question.level > 5 ||
          !(question.selected === null || (Number.isInteger(question.selected) && question.selected >= 0 && question.selected <= 3)) ||
          typeof question.correct !== "boolean") {
        throw new Error("문항 답변 데이터가 올바르지 않습니다.");
      }
      const legacyId = `${question.skillId}:${question.level}`;
      const questionId = question.questionId ?? legacyId;
      if (typeof questionId !== "string" || !new RegExp(`^${question.skillId}:${question.level}(?::[0-2])?$`).test(questionId)) {
        throw new Error("문항 식별자가 올바르지 않습니다.");
      }
      return { questionId, skillId: question.skillId, level: question.level, selected: question.selected, correct: question.correct };
    });
    const countsByLevel = Array.from({ length: 5 }, (_, index) => questions.filter((question) => question.level === index + 1).length);
    const validLegacyDiagnostic = questions.length === 5 && countsByLevel.every((count) => count === 1) && questions.every((question) => question.questionId === `${question.skillId}:${question.level}`);
    const validCurrentDiagnostic = questions.length === 15 && countsByLevel.every((count) => count === 3) && countsByLevel.every((_, index) => {
      const slots = questions.filter((question) => question.level === index + 1).map((question) => question.questionId.split(":")[2]).sort();
      return slots.join(",") === "0,1,2";
    });
    const validDiagnosticSize = validLegacyDiagnostic || validCurrentDiagnostic;
    const lessonSlots = questions.map((question) => question.questionId.split(":")[2]).sort();
    const validLessonIds = questions.length === 1 ? lessonSlots[0] === undefined : lessonSlots.join(",") === "0,1,2";
    if ((attempt.kind === "lesson" && (![1, 3].includes(questions.length) || !validLessonIds || questions.some((question) => question.skillId !== attempt.skillId) || new Set(questions.map((question) => question.level)).size !== 1)) ||
        (attempt.kind === "diagnostic" && (!validDiagnosticSize || questions.some((question) => question.skillId !== attempt.skillId))) ||
        (attempt.kind === "mock" && questions.length === 0)) {
      throw new Error("문항과 시험 유형이 일치하지 않습니다.");
    }
    if (new Set(questions.map((question) => question.questionId)).size !== questions.length) {
      throw new Error("중복된 문항이 있습니다.");
    }
    return { id: attempt.id, kind: attempt.kind, skillId: attempt.skillId, createdAt: attempt.createdAt, questions };
  });
  return { schemaVersion: SCHEMA_VERSION, completedLessons: cleanLessons, attempts: cleanAttempts };
}

export function readProgress(storage = defaultStorage(), validSkillIds = []) {
  try {
    if (!storage) return { progress: emptyProgress(), error: "브라우저 저장 공간을 사용할 수 없습니다." };
    const serialized = storage?.getItem(STORAGE_KEY);
    if (!serialized) return { progress: emptyProgress(), error: null };
    return { progress: validateProgress(JSON.parse(serialized), validSkillIds), error: null };
  } catch (error) {
    return { progress: emptyProgress(), error: error instanceof Error ? error.message : "저장된 진도를 읽지 못했습니다." };
  }
}

export function writeProgress(progress, storage = defaultStorage(), validSkillIds = []) {
  const validated = validateProgress(progress, validSkillIds);
  if (!storage) throw new Error("브라우저 저장 공간을 사용할 수 없습니다.");
  storage.setItem(STORAGE_KEY, JSON.stringify(validated));
  return validated;
}

export function markLessonComplete(progress, skillId, level, timestamp = new Date().toISOString()) {
  return {
    ...progress,
    completedLessons: { ...progress.completedLessons, [`${skillId}:${level}`]: timestamp },
  };
}

export function addAttempt(progress, attempt) {
  return { ...progress, attempts: [attempt, ...progress.attempts].slice(0, 500) };
}

export function exportBackup(progress) {
  return JSON.stringify({ exportedAt: new Date().toISOString(), ...progress }, null, 2);
}

export function parseBackup(serialized, validSkillIds) {
  if (typeof serialized !== "string" || serialized.length > 2_000_000) throw new Error("백업 파일은 2MB 이하여야 합니다.");
  let parsed;
  try {
    parsed = JSON.parse(serialized);
  } catch {
    throw new Error("JSON 형식의 파일이 아닙니다.");
  }
  return validateProgress(parsed, validSkillIds);
}

export function buildLearningReport(progress, skills) {
  const latest = new Map();
  for (const attempt of progress.attempts) {
    if (attempt.kind === "diagnostic" && !latest.has(attempt.skillId)) latest.set(attempt.skillId, attempt);
  }
  return {
    exportedAt: new Date().toISOString(),
    completedCount: Object.keys(progress.completedLessons).length,
    attemptCount: progress.attempts.length,
    skills: skills.map((skill) => {
      const attempt = latest.get(skill.id);
      const estimate = attempt ? estimateLevel(attempt.questions) : null;
      return {
        skillId: skill.id,
        name: skill.name,
        completedLessons: skill.levels.filter((_, index) => progress.completedLessons[`${skill.id}:${index + 1}`]).length,
        estimatedLevel: estimate,
        stageScores: attempt ? getLevelScores(attempt.questions) : [],
        diagnosticCorrect: attempt ? attempt.questions.filter((question) => question.correct).length : null,
        diagnosticTotal: attempt ? attempt.questions.length : 0,
        diagnosedAt: attempt?.createdAt || null,
      };
    }),
    note: "점수는 앱 내 제한된 문항에 대한 개인 학습용 추정치입니다. 경력, 실무전문가 여부, 공인 자격을 증명하지 않습니다. 이력서에는 직접 만든 결과물과 실제 수행 범위를 함께 기재하세요.",
  };
}

export function formatLearningReport(report, locale = "ko-KR") {
  const lines = ["STACK PATH — 학습 진단 요약", `내보낸 날짜: ${new Date(report.exportedAt).toLocaleDateString(locale)}`, "", "기술별 결과 (신규 진단은 단계마다 3문항, 총 15문항; 이전 5문항 기록은 호환 표시)"];
  for (const skill of report.skills) {
    const result = skill.estimatedLevel === null ? "미진단" : `${skill.estimatedLevel}단계 추정`;
    const score = skill.diagnosedAt ? ` · 진단 ${skill.diagnosticCorrect}/${skill.diagnosticTotal} · ${new Date(skill.diagnosedAt).toLocaleDateString(locale)}` : "";
    const stageScores = skill.stageScores?.filter((stage) => stage.total).map((stage) => `L${stage.level} ${stage.correct}/${stage.total}`).join(", ");
    lines.push(`- ${skill.name}: ${result} · ${skill.completedLessons}/5 단계 완료${score}${stageScores ? ` · 단계별 ${stageScores}` : ""}`);
  }
  lines.push("", report.note);
  return lines.join("\n");
}

