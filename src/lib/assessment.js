function questionFrom(skill, level, moduleIndex = -1, legacyId = false) {
  const stage = skill.levels[level - 1];
  const quiz = moduleIndex < 0 ? stage.quiz : stage.modules[moduleIndex].quiz;
  const slot = moduleIndex + 1;
  const id = legacyId ? `${skill.id}:${level}` : `${skill.id}:${level}:${slot}`;
  const shift = [...id].reduce((sum, character) => sum + character.charCodeAt(0), 0) % quiz.options.length;
  const options = [...quiz.options.slice(shift), ...quiz.options.slice(0, shift)];
  return {
    id,
    skillId: skill.id,
    skillName: skill.name,
    level,
    question: quiz.question,
    options,
    answer: (quiz.answer - shift + quiz.options.length) % quiz.options.length,
    explanation: quiz.explanation,
  };
}

export function createSkillDiagnostic(skill) {
  return skill.levels.flatMap((_, index) => [
    questionFrom(skill, index + 1),
    ...skill.levels[index].modules.map((__, moduleIndex) => questionFrom(skill, index + 1, moduleIndex)),
  ]);
}

// Kept for rendering and validating stage-check records saved before flashcards replaced the lesson quiz.
export function createLessonQuiz(skill, level) {
  const stage = skill.levels[level - 1];
  if (!stage) return [];
  return [
    questionFrom(skill, level),
    ...stage.modules.map((_, moduleIndex) => questionFrom(skill, level, moduleIndex)),
  ];
}

export function createLegacySkillDiagnostic(skill) {
  return skill.levels.map((_, index) => questionFrom(skill, index + 1, -1, true));
}

function shuffle(items, random) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}

export function createMockTest(skills, { length = 40, random = Math.random } = {}) {
  if (skills.length === 0) return [];
  const count = Math.min(Math.max(1, length), skills.length * 15);
  const banks = new Map(skills.map((skill) => [skill.id, createSkillDiagnostic(skill)]));
  const selected = [];
  const skillOrder = shuffle(skills, random);
  const baseline = Math.floor(count / skillOrder.length);
  const extras = count % skillOrder.length;
  skillOrder.forEach((skill, skillIndex) => {
    const quota = baseline + (skillIndex < extras ? 1 : 0);
    const bank = banks.get(skill.id);
    const levelOrder = shuffle([1, 2, 3, 4, 5], random);
    const chosen = [];
    for (const level of levelOrder.slice(0, Math.min(quota, 5))) {
      const levelQuestions = bank.filter((question) => question.level === level);
      chosen.push(levelQuestions[Math.floor(random() * levelQuestions.length)]);
    }
    const chosenIds = new Set(chosen.map((question) => question.id));
    const remaining = shuffle(bank.filter((question) => !chosenIds.has(question.id)), random);
    chosen.push(...remaining.slice(0, quota - chosen.length));
    selected.push(...chosen);
  });
  if (count < skillOrder.length) {
    selected.length = 0;
    for (const skill of skillOrder.slice(0, count)) {
      const bank = banks.get(skill.id);
      selected.push(bank[Math.floor(random() * bank.length)]);
    }
  }
  return shuffle(selected, random);
}

export function gradeQuiz(questions, answers) {
  const details = questions.map((question) => {
    const selected = answers[question.id];
    return {
      questionId: question.id,
      skillId: question.skillId,
      level: question.level,
      selected: Number.isInteger(selected) ? selected : null,
      correct: selected === question.answer,
    };
  });
  const correct = details.filter((detail) => detail.correct).length;
  const total = questions.length;
  return { details, correct, total, percent: total ? Math.round((correct / total) * 100) : 0 };
}

export function isLessonPassed(questionResults) {
  const correct = questionResults.filter((question) => question.correct).length;
  if (questionResults.length === 1) return correct === 1;
  return questionResults.length === 3 && correct >= 2;
}

export function getLevelScores(questionResults) {
  return Array.from({ length: 5 }, (_, index) => {
    const level = index + 1;
    const results = questionResults.filter((result) => result.level === level);
    return {
      level,
      correct: results.filter((result) => result.correct).length,
      total: results.length,
      passed: results.length === 1 ? results[0].correct === true : results.length > 1 && results.filter((result) => result.correct).length >= Math.ceil(results.length * (2 / 3)),
    };
  });
}

export function estimateLevel(questionResults) {
  const scores = getLevelScores(questionResults);
  let level = 0;
  for (const score of scores) {
    if (!score.total || !score.passed) break;
    level = score.level;
  }
  return level;
}
