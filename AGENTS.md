# Repository working agreement

## Goal
Build a Korean, mobile-first learning product for learners at every experience level, covering 16 technologies from first principles through professional practice and assessing skill stages from 1 to 5.

## Source of truth
- `docs/PROJECT_CONTEXT.md` is the durable handoff and current-state record. Read it before continuing work.
- `docs/requirements.md` defines product behavior.
- `src/data/curriculum.js` is the source of truth for lessons, diagnostic/stage questions, answer keys, and official skill references.
- `src/data/interview-questions.js` is the source of truth for interview prompts, model-answer examples, evaluation points, and follow-up prompts.
- `src/lib/interview.js` is the pure filter logic for the interview page.
- Keep learning estimates clearly separate from job experience, credentials, and verified work evidence.

## Content quality
- Prefer official documentation for tool behavior. Link sources next to the related course.
- Explain one concept at a time in plain Korean, then show a realistic task and evidence of completion.
- Never state that one quiz result proves professional competence. Label diagnostics as estimates and retain the question count.
- Present interview answers as study examples. Preserve user-supplied prompts and link interview topics to relevant official references.
- Do not fabricate feature support, command output, benchmark results, or external deployments.

## Implementation rules
- Keep the core app dependency-free unless an approved requirement justifies a new runtime dependency.
- Persist only learner progress locally. Never put secrets or personal details in source control.
- Keep the app usable at 320 CSS pixels, with keyboard navigation, visible focus, semantic controls, and reduced-motion support.
- Use relative URLs so the static app works at a repository subpath on GitHub Pages.
- Update the requirements, checklist, and `docs/PROJECT_CONTEXT.md` when behavior or delivery status changes.

## Quality gates
Run `npm test` and `npm run build` before claiming completion. Record the observed results in `docs/quality-report.md`. Fix failures before release.
