export function filterInterviewQuestions(questions, { skillId = "", level = "", query = "", skillNames = {} } = {}) {
  const normalized = String(query).trim().toLocaleLowerCase("ko-KR");
  return questions.filter((item) => {
    if (skillId && !item.skills.includes(skillId)) return false;
    if (level && item.level !== Number(level)) return false;
    if (!normalized) return true;
    const searchable = [item.topic, item.question, item.answer, item.followUp, ...item.skills.map((id) => skillNames[id] || id)]
      .join(" ")
      .toLocaleLowerCase("ko-KR");
    return searchable.includes(normalized);
  });
}
