const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);

export function createLessonFlashcards(skill, levelNumber) {
  const level = skill?.levels?.[levelNumber - 1];
  if (!level) return [];

  return [level, ...level.modules].map((unit, index) => ({
    id: `${skill.id}-${levelNumber}-${index + 1}`,
    skillId: skill.id,
    skillName: skill.name,
    level: levelNumber,
    unitTitle: index === 0 ? level.title : unit.title,
    question: unit.quiz.question,
    answer: unit.quiz.options[unit.quiz.answer],
    explanation: unit.quiz.explanation,
  }));
}

export function renderLessonFlashcard(card, index, total) {
  const id = escapeHtml(card.id);
  return `<section class="understanding-flashcard" aria-labelledby="${id}-question">
    <div class="flashcard-meta"><span class="eyebrow">주관식 이해 카드</span><span>카드 ${index + 1} / ${total}</span></div>
    <h3 id="${id}-question">${escapeHtml(card.question)}</h3>
    <label class="flashcard-response" for="${id}-response">먼저 내 말로 답해 보세요<textarea id="${id}-response" rows="3" autocomplete="off" placeholder="핵심 개념과 이유를 짧게 설명해 보세요."></textarea></label>
    <details class="flashcard-answer"><summary>답안 예시 펼쳐 보기</summary><div class="flashcard-answer-copy"><p><strong>답안 예시</strong><br>${escapeHtml(card.answer)}</p><p><strong>설명</strong><br>${escapeHtml(card.explanation)}</p></div></details>
    <p class="flashcard-note">직접 답을 적은 뒤 예시와 비교해 보세요. 작성 내용은 저장되거나 전송되지 않아요.</p>
  </section>`;
}
