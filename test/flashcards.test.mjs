import test from "node:test";
import assert from "node:assert/strict";
import { curriculum } from "../src/data/curriculum.js";
import { createLessonFlashcards, renderLessonFlashcard } from "../src/lib/flashcards.js";

test("all 240 lesson understanding checks are open-ended flashcards without choice options", () => {
  const cards = curriculum.flatMap((skill) => skill.levels.flatMap((_, index) => createLessonFlashcards(skill, index + 1)));

  assert.equal(cards.length, 240);
  assert.equal(new Set(cards.map((card) => card.id)).size, 240);
  for (const card of cards) {
    assert.ok(card.question.endsWith("?"), `${card.id} has a question prompt`);
    assert.ok(card.answer.length > 1, `${card.id} has a model-answer example`);
    assert.ok(card.explanation.length > 15, `${card.id} has an explanation`);
    assert.equal("options" in card, false, `${card.id} does not expose answer choices`);
  }
  assert.deepEqual(createLessonFlashcards(curriculum[0], 0), []);
  assert.deepEqual(createLessonFlashcards(curriculum[0], 6), []);

  const markup = renderLessonFlashcard(cards[0], 0, 3);
  assert.match(markup, /<textarea[^>]*autocomplete="off"[^>]*><\/textarea>/);
  assert.doesNotMatch(markup, /<textarea[^>]*\b(?:name|value)=/);
  assert.doesNotMatch(markup, /<form\b|localStorage/);
  assert.match(markup, /<details class="flashcard-answer">/);
  assert.doesNotMatch(markup, /<details[^>]*\bopen\b/);
  assert.ok(markup.indexOf("</textarea>") < markup.indexOf("<details class=\"flashcard-answer\">"));
  assert.match(markup, /저장되거나 전송되지 않아요/);
});
