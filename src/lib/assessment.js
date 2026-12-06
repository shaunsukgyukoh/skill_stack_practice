function questionFrom(skill, level) {
  const { quiz } = skill.levels[level - 1];
  const id = `${skill.id}:${level}`;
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
  return skill.levels.map((_, index) => questionFrom(skill, index + 1));
}

function shuffle(items, random) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}

export function createMockTest(skills, { length = 20, random = Math.random } = {}) {
  const allQuestions = skills.flatMap((skill) => createSkillDiagnostic(skill));
  const firstPass = shuffle(skills, random).map((skill) => questionFrom(skill, Math.floor(random() * 5) + 1));
  const firstIds = new Set(firstPass.map((question) => question.id));
  const remaining = shuffle(allQuestions.filter((question) => !firstIds.has(question.id)), random);
  const count = Math.min(Math.max(1, length), allQuestions.length);
  const selected = [...firstPass.slice(0, count), ...remaining.slice(0, Math.max(0, count - firstPass.length))];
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

export function estimateLevel(questionResults) {
  const byLevel = new Map(questionResults.map((result) => [result.level, result.correct]));
  let level = 0;
  for (let step = 1; step <= 5; step += 1) {
    if (byLevel.get(step) !== true) break;
    level = step;
  }
  return level;
}

