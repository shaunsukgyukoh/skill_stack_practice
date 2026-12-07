import { curriculum, getSkill, tracks } from "./data/curriculum.js";
import { capstone, createCapstoneTemplate } from "./data/capstone.js";
import { createTeamProjectTemplate, teamProjectPractice } from "./data/team-project-practice.js";
import { renderPerformanceRubric } from "./data/performance-rubrics.js";
import { interviewQuestions } from "./data/interview-questions.js";
import { filterInterviewQuestions } from "./lib/interview.js";
import { levelCollaboration } from "./data/training-modules.js";
import { createLegacySkillDiagnostic, createMockTest, createSkillDiagnostic, estimateLevel, getLevelScores, gradeQuiz, isLessonPassed } from "./lib/assessment.js";
import { createLessonFlashcards, renderLessonFlashcard } from "./lib/flashcards.js";
import { addAttempt, buildLearningReport, emptyProgress, exportBackup, formatLearningReport, markLessonComplete, parseBackup, readProgress, validateProgress, writeProgress } from "./lib/progress.js";

const skillIds = curriculum.map((skill) => skill.id);
const skillNames = Object.fromEntries(curriculum.map((skill) => [skill.id, skill.name]));
const app = document.querySelector("#app");
const questionIndex = new Map(curriculum.flatMap((skill) => [
  ...createSkillDiagnostic(skill),
  ...createLegacySkillDiagnostic(skill),
].map((question) => [question.id, question])));
const initial = readProgress(undefined, skillIds);
let progress = initial.progress;
let storageError = initial.error;
let activeQuiz = null;
let toastTimer;

const html = (value = "") => String(value).replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
const href = (route) => `#${route}`;
const completedCount = () => Object.keys(progress.completedLessons).length;
const courseProgress = (skill) => skill.levels.filter((_, index) => progress.completedLessons[`${skill.id}:${index + 1}`]).length;
const route = () => decodeURIComponent(location.hash.slice(1) || "/home");
const findCurrentAttempt = (skillId) => progress.attempts.find((attempt) => attempt.kind === "diagnostic" && attempt.skillId === skillId);
const latestEstimate = (skillId) => {
  const attempt = findCurrentAttempt(skillId);
  return attempt ? estimateLevel(attempt.questions) : null;
};
const levelNames = ["시작 전", "기초", "사용", "응용", "운영", "설계"];
const interviewReferenceLinks = {
  "transformer-self-attention": [{ label: "Hugging Face Transformers · KV cache", url: "https://huggingface.co/docs/transformers/v5.15.1/cache_explanation" }],
  "hybrid-vector-keyword": [{ label: "Qdrant · Hybrid and Multi-Stage Queries", url: "https://qdrant.tech/documentation/search/hybrid-queries/" }],
  "mcp-trust-boundary": [{ label: "Model Context Protocol · Security", url: "https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/SECURITY.md" }],
};
const trackInfo = (trackId) => tracks.find((track) => track.id === trackId);

function persist(nextProgress) {
  try {
    progress = writeProgress(nextProgress, globalThis.localStorage, skillIds);
    storageError = null;
    return true;
  } catch {
    try {
      progress = validateProgress(nextProgress, skillIds);
    } catch {
      // Keep the last valid in-memory state when storage is unavailable.
    }
    storageError = "이 브라우저에서 진도를 저장하지 못했습니다. 브라우저 저장 공간을 확인해 주세요.";
    render();
    return false;
  }
}

function titleForRoute(currentRoute) {
  if (currentRoute.startsWith("/skill/")) return getSkill(currentRoute.split("/")[2])?.name || "학습 경로";
  if (currentRoute.startsWith("/lesson/")) return "단계별 학습";
  if (currentRoute.startsWith("/result/")) return "진단 결과";
  if (currentRoute === "/capstone") return "종합 프로젝트";
  return ({ "/home": "대시보드", "/catalog": "학습 과정", "/interview": "면접 준비", "/mock": "종합 모의고사", "/progress": "나의 기록", "/settings": "설정과 백업", "/quiz": "문제 풀이" })[currentRoute] || "Stack Path";
}

function shell(content, currentRoute) {
  const navItems = [
    ["/home", "⌂", "홈"],
    ["/catalog", "▦", "과정"],
    ["/interview", "◇", "면접"],
    ["/mock", "◉", "모의고사"],
    ["/progress", "↗", "기록"],
  ];
  const isActive = (path) => currentRoute === path || (path === "/catalog" && currentRoute.startsWith("/skill/")) || (path === "/progress" && currentRoute.startsWith("/result/"));
  return `
    <div class="app-shell">
      <aside class="sidebar" aria-label="주 메뉴">
        <a class="brand" href="${href("/home")}" aria-label="Stack Path 홈">
          <span class="brand-mark" aria-hidden="true">S</span><span><strong>stack path</strong><small>실무 역량 학습 지도</small></span>
        </a>
        <p class="nav-caption">WORKSPACE</p>
        <nav class="side-nav">${navItems.map(([path, icon, label]) => `<a class="nav-link ${isActive(path) ? "active" : ""}" href="${href(path)}" ${isActive(path) ? 'aria-current="page"' : ""}><span class="nav-icon" aria-hidden="true">${icon}</span>${label}</a>`).join("")}</nav>
        <div class="sidebar-bottom">
          <div class="privacy-note"><span aria-hidden="true">◈</span><p><strong>나의 기록은 내 기기에</strong><br>진도와 결과는 서버로 전송되지 않아요.</p></div>
          <a class="nav-link settings-link ${currentRoute === "/settings" ? "active" : ""}" href="${href("/settings")}"><span class="nav-icon" aria-hidden="true">⚙</span>설정과 백업</a>
          <div class="sidebar-footer">LEARN · BUILD · REFLECT</div>
        </div>
      </aside>
      <main class="main-area">
        <header class="topbar"><div class="mobile-brand"><span class="brand-mark" aria-hidden="true">S</span><strong>stack path</strong></div><span class="page-label">${html(titleForRoute(currentRoute))}</span><a href="${href("/progress")}" class="user-pill"><span class="avatar">나</span><span>나의 학습</span></a></header>
        <section class="page-content" id="page-content" tabindex="-1">${content}</section>
        <footer class="page-footer"><span>매일 한 단계, 직접 해 본 흔적이 실력입니다.</span><span>Stack Path <b>·</b> 개인 학습 공간</span></footer>
      </main>
      <nav class="mobile-nav" aria-label="모바일 주 메뉴">${navItems.map(([path, icon, label]) => `<a href="${href(path)}" class="${isActive(path) ? "active" : ""}" ${isActive(path) ? 'aria-current="page"' : ""}><span aria-hidden="true">${icon}</span><small>${label}</small></a>`).join("")}</nav>
    </div>`;
}

function skillCard(skill) {
  const track = trackInfo(skill.track);
  const done = courseProgress(skill);
  const estimate = latestEstimate(skill.id);
  return `<a class="skill-card" href="${href(`/skill/${skill.id}`)}">
    <div class="skill-card-top"><span class="skill-mark ${track.color}">${html(skill.mark)}</span><span class="skill-level-tag">${estimate === null ? "진단 전" : `추정 ${estimate}단계`}</span></div>
    <h3>${html(skill.name)}</h3><p>${html(skill.summary)}</p>
    <div class="skill-card-foot"><span>${done}/5 단계 완료</span><span class="arrow" aria-hidden="true">↗</span></div>
    <div class="mini-progress"><span style="width:${done * 20}%"></span></div>
  </a>`;
}

function dashboard() {
  const next = curriculum.flatMap((skill) => skill.levels.map((level, index) => ({ skill, level, number: index + 1 }))).find(({ skill, number }) => !progress.completedLessons[`${skill.id}:${number}`]);
  const latestAttempt = progress.attempts[0];
  const firstTrack = tracks[0];
  return `<div class="dashboard-page">
    <section class="hero-card">
      <div class="hero-copy"><span class="eyebrow"><i></i> YOUR PRACTICAL LEARNING PATH</span><h1>기초에서 실무까지,<br><em>한 단계씩 쌓아가요.</em></h1><p>작은 개념을 배우고, 직접 만들고, 내가 할 수 있는 일로 남겨요.</p>
        <div class="hero-actions"><a class="button button-dark" href="${href(next ? `/lesson/${next.skill.id}/${next.number}` : "/catalog")}">${next ? "이어서 학습하기" : "과정 둘러보기"}<span aria-hidden="true">→</span></a><a class="button button-plain" href="${href("/mock")}">현재 역량 진단해 보기 <span aria-hidden="true">↗</span></a></div>
      </div><div class="hero-art" aria-hidden="true"><div class="orbit orbit-one"></div><div class="orbit orbit-two"></div><div class="hero-chip chip-git">git</div><div class="hero-chip chip-data">DB</div><div class="hero-chip chip-ai">AI</div><div class="hero-center"><span>16</span><small>SKILLS</small></div><span class="hero-spark spark-one">✳</span><span class="hero-spark spark-two">✦</span><span class="hero-spark spark-three">·</span></div>
      <div class="hero-stats"><div><strong>16</strong><span>실무 기술</span></div><div><strong>240</strong><span>학습 단원</span></div><div><strong>${completedCount()}</strong><span>완료한 단계 / 80</span></div><div class="stat-note">학습 기록은<br>이 기기에 저장돼요.</div></div>
    </section>
    ${storageError ? `<div class="notice notice-warn" role="status">${html(storageError)}</div>` : ""}
    <a class="interview-shortcut" href="${href("/interview")}"><span class="interview-shortcut-icon" aria-hidden="true">◇</span><span class="interview-shortcut-copy"><span class="eyebrow">INTERVIEW PRACTICE · ${interviewQuestions.length} QUESTIONS</span><strong>기술 면접 질문으로 설명하는 연습</strong><small>첨부한 질문과 16개 기술의 단계별 질문·답변을 살펴보세요.</small></span><span class="interview-shortcut-arrow" aria-hidden="true">→</span></a>
    <div class="dashboard-columns"><section class="section-block"><div class="section-heading"><div><span class="eyebrow">LEARNING TRACKS</span><h2>어디부터 시작할까요?</h2></div><a class="text-link" href="${href("/catalog")}">전체 과정 <span aria-hidden="true">→</span></a></div>
      <div class="track-grid">${tracks.map((track) => { const skills = curriculum.filter((skill) => skill.track === track.id); const count = skills.reduce((sum, skill) => sum + courseProgress(skill), 0); return `<a href="${href("/catalog")}" class="track-card track-${track.color}"><span class="track-icon" aria-hidden="true">${{ foundations: "⌘", mlops: "◒", backend: "▤", "ai-systems": "✳" }[track.id]}</span><span class="track-count">${skills.length}개 주제</span><h3>${html(track.name)}</h3><p>${html(track.subtitle)}</p><div class="track-bottom"><span>${count}/${skills.length * 5} 단계</span><span aria-hidden="true">↗</span></div></a>`; }).join("")}</div>
      <div class="section-heading skills-heading"><div><span class="eyebrow">SKILL LIBRARY</span><h2>배우고 싶은 기술</h2></div><span class="muted">원하는 주제부터 열어도 괜찮아요.</span></div>
      <div class="skill-grid">${curriculum.map(skillCard).join("")}</div>
    </section><aside class="dashboard-rail"><div class="rail-card next-card"><div class="rail-top"><span class="rail-icon mint">✦</span><span class="eyebrow">NEXT STEP</span></div><h3>${next ? html(next.skill.name) : "모든 단계를 완료했어요"}</h3><p>${next ? `Level ${next.number} · ${html(next.level.title)}` : "과정 복습 또는 모의고사로 지식을 점검해 보세요."}</p><a href="${href(next ? `/lesson/${next.skill.id}/${next.number}` : "/mock")}" class="button button-small">${next ? "계속하기" : "모의고사 보기"}<span>→</span></a></div>
      <div class="rail-card checkpoint-card"><div class="rail-top"><span class="rail-icon lavender">◎</span><span class="eyebrow">QUICK CHECK</span></div><h3>지금 내 위치 알아보기</h3><p>기술별 15문항, 단계마다 3문항으로 다섯 레벨을 진단해요.</p><a href="${href("/catalog")}" class="text-link">기술 선택하기 <span>→</span></a><small>퀴즈 기반 추정이며 실제 업무 수행 증거를 대체하지 않아요.</small></div>
      <div class="recent-card"><span class="eyebrow">RECENT ACTIVITY</span>${latestAttempt ? `<a href="${href(`/result/${latestAttempt.id}`)}"><span class="recent-dot"></span><span><strong>${latestAttempt.kind === "mock" ? "종합 모의고사" : latestAttempt.kind === "diagnostic" ? `${html(getSkill(latestAttempt.skillId)?.name || "기술")} 진단` : "이전 단계 점검"}</strong><small>${new Date(latestAttempt.createdAt).toLocaleDateString("ko-KR")} · ${latestAttempt.questions.filter((question) => question.correct).length}/${latestAttempt.questions.length} 정답</small></span><span class="arrow">↗</span></a>` : `<p class="empty-small">첫 진단이나 모의고사를 마치면 결과가 여기에 보여요.</p>`}</div>
    </aside></div>
    <section class="trust-strip"><span class="trust-icon">◎</span><div><strong>점수보다 더 중요한 건 직접 만든 결과물이에요.</strong><p>진단 점수는 작은 문제 표본에 대한 추정치입니다. 실무 역량은 과제, 운영, 문제 해결 경험으로 함께 확인하세요.</p></div><a href="${href("/progress")}">내 기록 확인 <span>→</span></a></section>
    <section class="capstone-callout"><div class="capstone-glyph" aria-hidden="true">⌘</div><div><span class="eyebrow">FINAL PROJECT · CONNECT THE STACK</span><h2>문서 지식 탐색 서비스</h2><p>API, 데이터, RAG, 관측 도구를 하나의 작은 서비스로 연결해 보세요.</p></div><a class="button button-outline" href="${href("/capstone")}">종합 프로젝트 보기 <span>→</span></a></section>
  </div>`;
}

function catalogPage() {
  return `<div class="subpage"><div class="page-intro"><span class="eyebrow">COURSE LIBRARY · 16 SKILLS</span><h1>실무 스택을<br><em>차근차근 연결해요.</em></h1><p>기초 개념부터 운영·설계 연습까지 5단계로 이어집니다. 처음 시작하는 학습자는 기본 동작을 익히고, 실무자는 판단 근거와 trade-off를 점검할 수 있어요.</p></div>
    ${tracks.map((track) => { const skills = curriculum.filter((skill) => skill.track === track.id); return `<section class="catalog-track"><div class="catalog-track-heading"><span class="track-icon track-icon-${track.color}" aria-hidden="true">${{ foundations: "⌘", mlops: "◒", backend: "▤", "ai-systems": "✳" }[track.id]}</span><div><span class="eyebrow">${html(track.name.toUpperCase())}</span><h2>${html(track.subtitle)}</h2></div><span class="muted">${skills.length}개 기술</span></div><div class="skill-grid">${skills.map(skillCard).join("")}</div></section>`; }).join("")}
  </div>`;
}

function skillPage(skill) {
  const track = trackInfo(skill.track);
  const done = courseProgress(skill);
  const estimate = latestEstimate(skill.id);
  return `<div class="subpage skill-page"><a class="back-link" href="${href("/catalog")}">← 학습 과정</a>
    <section class="skill-hero track-${track.color}"><div class="skill-mark large ${track.color}">${html(skill.mark)}</div><div class="skill-hero-copy"><span class="eyebrow">${html(track.name)} · 5 LEVELS · 15 UNITS</span><h1>${html(skill.name)}</h1><p>${html(skill.summary)}</p><div class="skill-meta"><span>✓ ${done}/5 단계 완료</span><span>◉ ${estimate === null ? "진단 전" : `퀴즈 추정 ${estimate}단계`}</span></div></div><a class="button button-outline" href="${href(`/diagnostic/${skill.id}`)}">15문항 레벨 진단 <span>→</span></a></section>
    <div class="notice notice-info"><strong>원하는 레벨에서 시작하세요.</strong> 단계는 잠겨 있지 않습니다. 각 단계에 세 단원과 주관식 이해 카드 3장, 실무 협업 과제가 있습니다. 카드는 점수를 매기지 않으며 스스로 설명한 뒤 예시 답과 비교합니다.</div>
    <div class="level-list">${skill.levels.map((level, index) => { const number = index + 1; const doneAt = progress.completedLessons[`${skill.id}:${number}`]; return `<article class="level-row ${doneAt ? "is-done" : ""}"><div class="level-number">${doneAt ? "✓" : String(number).padStart(2, "0")}</div><div class="level-copy"><span class="eyebrow">LEVEL ${number} · ${["FOUNDATION", "PRACTICE", "APPLY", "OPERATE", "DESIGN"][index]}</span><h2>${html(level.title)}</h2><p>${html(level.lesson)}</p><div class="level-tags"><span>학습 단원 ${1 + level.modules.length}개</span><span>이해 카드 3장</span><span>팀 실무 과제</span>${doneAt ? `<span>완료 ${new Date(doneAt).toLocaleDateString("ko-KR")}</span>` : ""}</div><ul class="module-preview">${level.modules.map((module) => `<li>${html(module.title)}</li>`).join("")}</ul></div><a class="level-open" href="${href(`/lesson/${skill.id}/${number}`)}" aria-label="${html(skill.name)} 레벨 ${number} ${html(level.title)} 열기">${doneAt ? "복습" : "시작"}<span aria-hidden="true">↗</span></a></article>`; }).join("")}</div>
    <section class="reference-box"><div><span class="eyebrow">OFFICIAL REFERENCES</span><h2>더 깊게 읽기</h2></div><ul>${skill.references.map((reference) => `<li><a href="${html(reference.url)}" target="_blank" rel="noreferrer">${html(reference.label)} <span aria-hidden="true">↗</span></a></li>`).join("")}</ul></section>
  </div>`;
}

function lessonPage(skill, number) {
  const level = skill.levels[number - 1];
  if (!level) return `<div class="empty-state"><h1>단계를 찾지 못했어요.</h1><a href="${href(`/skill/${skill.id}`)}">과정으로 돌아가기</a></div>`;
  const done = Boolean(progress.completedLessons[`${skill.id}:${number}`]);
  const units = [
    { title: level.title, objective: `${level.title}의 핵심 개념을 설명하고 과제 결과를 근거로 검토합니다.`, lesson: level.lesson, task: level.task, evidence: level.evidence, quiz: level.quiz },
    ...level.modules,
  ];
  const flashcards = createLessonFlashcards(skill, number);
  const collaboration = levelCollaboration[number - 1];
  return `<div class="subpage lesson-page"><a class="back-link" href="${href(`/skill/${skill.id}`)}">← ${html(skill.name)} 과정</a>
    <div class="lesson-layout"><article class="lesson-main"><div class="lesson-overline"><span class="skill-mark small ${trackInfo(skill.track).color}">${html(skill.mark)}</span><span>${html(skill.name)}</span><span class="slash">/</span><span>LEVEL ${number}</span></div>
      <div class="lesson-heading"><span class="eyebrow">${["FOUNDATION", "PRACTICE", "APPLY", "OPERATE", "DESIGN"][number - 1]} · 학습 단원 3개</span><h1>${html(level.title)}</h1><p>${html(skill.summary)}</p></div>
      ${units.map((unit, index) => { const card = flashcards[index]; return `<article class="lesson-unit"><div class="lesson-unit-heading"><span class="lesson-section-number">${String(index + 1).padStart(2, "0")}</span><div><span class="eyebrow">${index === 0 ? "STAGE FOUNDATION" : `PRACTICE MODULE ${index}`}</span><h2>${html(unit.title)}</h2></div></div><div class="lesson-objective"><strong>학습 목표</strong><p>${html(unit.objective || `${unit.title}의 동작 원리와 적용 기준을 설명하고 검증 가능한 결과물을 만듭니다.`)}</p></div><div class="lesson-copy"><h3>개념 이해</h3><p>${html(unit.lesson)}</p></div>${unit.example ? `<div class="lesson-example"><strong>작업 예시</strong><pre><code>${html(unit.example)}</code></pre></div>` : ""}<div class="lesson-task"><h3>실습 과제</h3><p>${html(unit.task)}</p><div class="practice-check"><span>✓</span><span><strong>제출 증거</strong><br>${html(unit.evidence)}</span></div></div>${renderLessonFlashcard(card, index, flashcards.length)}</article>`; }).join("")}
      ${renderPerformanceRubric(number, html)}
      <section class="team-practice"><span class="eyebrow">TEAM PRACTICE · LEVEL ${number}</span><h2>${html(collaboration.title)}</h2><p>${html(collaboration.lesson)}</p><h3>연습</h3><p>${html(collaboration.task)}</p><div class="practice-check"><span>✓</span><span><strong>공유할 결과</strong><br>${html(collaboration.evidence)}</span></div></section>
      <section class="reflection-box"><span class="reflection-mark">✳</span><div><strong>실무 회고</strong><p>이번 단계에서 선택한 대안, 확인하지 못한 가정, 다음 단계에 넘길 위험을 팀원이 이해할 수 있게 기록하세요.</p></div></section>
      <div class="lesson-actions"><button class="button ${done ? "button-complete" : "button-dark"}" data-action="complete-lesson" data-skill="${skill.id}" data-level="${number}">${done ? "✓ 완료 기록됨" : "이 단계 학습 완료로 표시"}</button><span class="lesson-check-note">주관식 카드 3장으로 개념을 복습하세요. 정답 점수는 매기지 않습니다.</span></div>
      <nav class="lesson-pager" aria-label="단계 탐색">${number > 1 ? `<a href="${href(`/lesson/${skill.id}/${number - 1}`)}">← 이전 단계</a>` : `<span>첫 번째 단계</span>`}${number < 5 ? `<a href="${href(`/lesson/${skill.id}/${number + 1}`)}">다음 단계 →</a>` : `<a href="${href(`/diagnostic/${skill.id}`)}">레벨 진단 →</a>`}</nav>
    </article><aside class="lesson-rail"><div class="lesson-rail-card"><span class="eyebrow">YOUR CHECKLIST</span><h3>학습 후 확인</h3><ul class="check-list"><li><span>1</span> 세 단원을 학습했어요</li><li><span>2</span> 이해 카드 3장에 내 말로 답했어요</li><li><span>3</span> 실습 결과물을 만들었어요</li><li><span>4</span> 팀 공유 기록을 남겼어요</li></ul><p>카드 답변은 저장되지 않습니다. 완료 표시는 자기 학습 기록이며, 역량 근거는 제출 결과물과 실제 검토 범위로 확인하세요.</p></div><div class="lesson-rail-card reference-rail"><span class="eyebrow">SOURCE</span><h3>공식 문서 읽기</h3>${skill.references.map((reference) => `<a href="${html(reference.url)}" target="_blank" rel="noreferrer">${html(reference.label)} ↗</a>`).join("")}</div></aside></div>
  </div>`;
}

function quizPage() {
  if (!activeQuiz) return `<div class="empty-state"><span class="empty-icon">◎</span><h1>진단을 시작해 볼까요?</h1><p>기술별 15문항 진단 또는 40문항 종합 모의고사를 시작하면 여기에서 문제를 풀 수 있어요.</p><a class="button button-dark" href="${href("/catalog")}">학습 과정 보기</a></div>`;
  const { questions, index, answers, revealed } = activeQuiz;
  const question = questions[index];
  const selected = answers[question.id];
  const correctSelection = selected === question.answer;
  const track = trackInfo(getSkill(question.skillId).track);
  return `<div class="quiz-wrap"><div class="quiz-topline"><span class="eyebrow">${html(activeQuiz.title)}</span><button class="close-quiz" data-action="leave-quiz">나중에 하기</button></div><div class="quiz-progress-label"><span>${index + 1} <small>/ ${questions.length}</small></span><span>${html(question.skillName)} · Level ${question.level}</span></div><div class="quiz-progress"><span style="width:${((index + (revealed ? 1 : 0)) / questions.length) * 100}%"></span></div>
    <article class="question-card"><div class="question-kicker"><span class="skill-mark small ${track.color}">${html(getSkill(question.skillId).mark)}</span><span>QUESTION ${String(index + 1).padStart(2, "0")}</span></div><h1>${html(question.question)}</h1><fieldset class="answer-options" ${revealed ? "disabled" : ""}><legend class="sr-only">정답을 하나 고르세요</legend>${question.options.map((option, optionIndex) => { const chosen = selected === optionIndex; const isAnswer = revealed && question.answer === optionIndex; const isWrong = revealed && chosen && !correctSelection; return `<label class="answer-option ${chosen ? "selected" : ""} ${isAnswer ? "answer-correct" : ""} ${isWrong ? "answer-wrong" : ""}"><input type="radio" name="answer" value="${optionIndex}" ${chosen ? "checked" : ""} ${revealed ? "disabled" : ""}><span class="option-letter">${String.fromCharCode(65 + optionIndex)}</span><span>${html(option)}</span>${isAnswer ? `<span class="answer-icon">✓</span>` : isWrong ? `<span class="answer-icon">×</span>` : ""}</label>`; }).join("")}</fieldset>
      ${revealed ? `<div class="answer-explanation ${correctSelection ? "is-correct" : "is-incorrect"}" role="status"><strong>${correctSelection ? "좋아요, 정답이에요." : "괜찮아요. 답을 확인해 봐요."}</strong><p>${html(question.explanation)}</p></div>` : ""}
      <div class="quiz-actions">${revealed ? `<button class="button button-dark" data-action="quiz-next">${index + 1 === questions.length ? "결과 확인하기" : "다음 문제"}<span>→</span></button>` : `<button class="button button-dark" data-action="quiz-check" ${selected === undefined ? "disabled" : ""}>답 확인하기 <span>→</span></button>`}</div>
    </article><p class="quiz-note">정답과 해설은 답을 확인한 뒤 표시돼요. 외부에 기록을 전송하지 않습니다.</p></div>`;
}

function resultPage(attemptId) {
  const attempt = progress.attempts.find((item) => item.id === attemptId);
  if (!attempt) return `<div class="empty-state"><h1>결과를 찾지 못했어요.</h1><a href="${href("/progress")}">나의 기록으로</a></div>`;
  const score = attempt.questions.filter((question) => question.correct).length;
  const percent = Math.round((score / attempt.questions.length) * 100);
  const detail = attempt.questions.map((result, index) => {
    const question = questionIndex.get(result.questionId);
    if (!question) return "";
    return `<details class="result-question"><summary><span class="result-check ${result.correct ? "good" : "bad"}">${result.correct ? "✓" : "×"}</span><span>${index + 1}. ${html(question.question)}</span><span class="summary-chevron">⌄</span></summary><div class="result-answer"><p><strong>내 답:</strong> ${result.selected === null ? "미응답" : html(question.options[result.selected])}</p><p><strong>정답:</strong> ${html(question.options[question.answer])}</p><p>${html(question.explanation)}</p></div></details>`;
  }).join("");
  const estimate = attempt.kind === "diagnostic" ? estimateLevel(attempt.questions) : null;
  const stageScores = attempt.kind === "diagnostic" ? getLevelScores(attempt.questions) : [];
  const lessonPassed = attempt.kind === "lesson" ? isLessonPassed(attempt.questions) : false;
  return `<div class="subpage result-page"><a class="back-link" href="${href("/progress")}">← 나의 기록</a><section class="result-hero"><div class="result-score-ring" style="--score:${percent}%"><div><strong>${score}<small>/${attempt.questions.length}</small></strong><span>정답</span></div></div><div class="result-copy"><span class="eyebrow">${attempt.kind === "diagnostic" ? "SKILL DIAGNOSTIC" : attempt.kind === "mock" ? "FULL MOCK TEST" : "LESSON CHECK"}</span><h1>${attempt.kind === "diagnostic" ? `${html(getSkill(attempt.skillId)?.name || "기술")} 진단 완료` : attempt.kind === "mock" ? "모의고사를 마쳤어요" : "단계 점검 완료"}</h1><p>${new Date(attempt.createdAt).toLocaleString("ko-KR")} · ${percent}%</p>${estimate !== null ? `<div class="estimate-banner"><span class="estimate-medal">◎</span><span>퀴즈 기반 현재 추정 <strong>${estimate === 0 ? "레벨 1 단계부터 복습" : `${estimate}단계 · ${levelNames[estimate]}`}</strong></span></div><p class="estimate-method">각 단계 3문항 중 2문항 이상을 맞힌 레벨이 앞 단계부터 연속될 때 해당 레벨까지 추정합니다.</p>` : attempt.kind === "lesson" ? `<div class="estimate-banner"><span class="estimate-medal">◎</span><span>이 단계 점검 <strong>${lessonPassed ? "통과 · 복습 기준 2/3 이상" : "복습 권장 · 복습 기준 2/3 이상"}</strong></span></div><p class="estimate-method">결과와 관계없이 제출 증거와 팀 피드백으로 실제 이해를 확인하세요.</p>` : `<p class="result-message">${percent >= 80 ? "잘 해냈어요. 직접 만든 결과물과 팀 리뷰로 이해를 확인해 보세요." : "해설을 확인한 뒤 관련 강의와 실습을 다시 살펴보세요."}</p>`}</div></section>
    ${estimate !== null ? `<section class="stage-score-list" aria-label="레벨별 진단 점수">${stageScores.map((stage) => `<div class="stage-score ${stage.passed ? "passed" : ""}"><span>LEVEL ${stage.level}</span><strong>${stage.correct}/${stage.total}</strong><small>${stage.passed ? "기준 통과" : "복습 권장"}</small></div>`).join("")}</section>` : ""}
    ${storageError ? `<div class="notice notice-warn" role="alert">현재 브라우저 저장이 꺼져 있어요. 이 결과는 화면에 남아 있지만 새로고침 뒤에는 복구되지 않을 수 있습니다.</div>` : ""}<div class="notice notice-info"><strong>결과 해석:</strong> 이 결과는 ${attempt.questions.length}문항의 학습 점검이에요. 신규 단계 점검은 3문항 중 2개 이상 정답을 복습 통과 기준으로 보고, 예전 1문항 기록은 기존 1/1 규칙으로 표시합니다. 기술 진단은 신규 15문항에서 레벨별 2/3 이상 정답인 연속 구간을 추정합니다. 이전 5문항 진단 기록도 호환됩니다. 실제 프로젝트 수행 능력·경력·공인 자격은 결과물, 리뷰, 운영 경험으로 확인해야 합니다.</div>
    <section class="result-review"><div class="section-heading"><div><span class="eyebrow">REVIEW ANSWERS</span><h2>문항별 해설</h2></div><span class="muted">눌러서 답과 해설 보기</span></div>${detail}</section>
    <div class="result-actions">${attempt.kind === "diagnostic" ? `<a class="button button-dark" href="${href(`/skill/${attempt.skillId}`)}">과정 이어 배우기 <span>→</span></a>` : `<a class="button button-dark" href="${href("/catalog")}">과정 둘러보기 <span>→</span></a>`}<a class="button button-outline" href="${href("/progress")}">학습 기록 보기</a></div>
  </div>`;
}

function interviewPage() {
  const cards = interviewQuestions.map((question) => {
    const relatedSkills = question.skills.map(getSkill).filter(Boolean);
    const search = [question.topic, question.question, question.answer, question.followUp, ...relatedSkills.map((skill) => skill.name)].join(' ').toLocaleLowerCase('ko-KR');
    const skillTags = relatedSkills.map((skill) => `<span class="interview-skill-tag">${html(skill.name)}</span>`).join('');
    const references = [...new Map([
      ...relatedSkills.flatMap((skill) => skill.references.map((reference) => [reference.url, reference])),
      ...(interviewReferenceLinks[question.id] || []).map((reference) => [reference.url, reference]),
    ]).values()];
    return `<article class="interview-card" data-interview-card data-question-id="${html(question.id)}" data-skills="${html(question.skills.join(','))}" data-level="${question.level}" data-search="${html(search)}">
      <div class="interview-card-meta"><span class="interview-level">LEVEL ${question.level}</span><span>${html(question.topic)}</span>${question.origin === 'provided' ? '<span class="interview-origin">첨부 질문</span>' : ''}</div>
      <h2>${html(question.question)}</h2><div class="interview-skill-tags" aria-label="관련 학습 과정">${skillTags}</div>
      <p class="interview-prompt">먼저 60~90초로 직접 설명해 보세요. 이후 답변과 평가 포인트를 비교합니다.</p>
      <details class="interview-answer"><summary>답변 예시와 평가 포인트 보기</summary><div class="interview-answer-body"><h3>답변 예시</h3><p>${html(question.answer)}</p><h3>면접관의 평가 포인트</h3><ul>${question.checkpoints.map((point) => `<li>${html(point)}</li>`).join('')}</ul><h3>이어질 질문</h3><p>${html(question.followUp)}</p><div class="interview-reference-list"><strong>더 확인할 공식 문서</strong>${references.map((reference) => `<a href="${html(reference.url)}" target="_blank" rel="noreferrer">${html(reference.label)} ↗</a>`).join('')}</div></div></details>
    </article>`;
  }).join('');
  return `<div class="subpage interview-page"><div class="page-intro"><span class="eyebrow">INTERVIEW PRACTICE · ${interviewQuestions.length} QUESTIONS</span><h1>기술을 이해한 만큼<br><em>내 말로 설명해 봐요.</em></h1><p>첨부해 주신 면접 질문 30개와 16개 기술의 질문·답변을 학습 레벨별로 연습합니다. 먼저 소리 내어 답하고 평가 포인트와 근거 문서를 확인하세요.</p><p class="disclaimer-line">답변 예시는 공부를 돕는 한 가지 설명입니다. 면접에서는 실제로 수행한 경험과 결정 근거를 본인의 사례로 보완하세요.</p></div>
    <section class="interview-filter" aria-label="면접 질문 필터"><label>기술<select id="interview-skill"><option value="">전체 기술</option>${curriculum.map((skill) => `<option value="${skill.id}">${html(skill.name)}</option>`).join('')}</select></label><label>레벨<select id="interview-level"><option value="">전체 레벨</option>${[1,2,3,4,5].map((level) => `<option value="${level}">Level ${level}</option>`).join('')}</select></label><label class="interview-search-label">질문 검색<input id="interview-search" type="search" placeholder="주제나 질문 검색" autocomplete="off"></label><p id="interview-result-count" role="status" aria-live="polite">${interviewQuestions.length}개 질문</p></section>
    <div class="interview-list">${cards}</div><p id="interview-empty" class="empty-state interview-empty" hidden>조건에 맞는 질문이 없어요. 검색어나 필터를 바꿔 보세요.</p>
  </div>`;
}

function mockPage() {
  return `<div class="subpage mock-page"><div class="page-intro"><span class="eyebrow">MOCK TEST</span><h1>실무 스택, 내 위치를<br><em>가볍게 점검해요.</em></h1><p>답을 고르고 해설을 확인해 보세요. 점수보다 어떤 단계의 문제를 풀었는지 살펴보는 게 중요해요.</p></div><div class="mock-panel"><div class="mock-illustration" aria-hidden="true"><div class="mock-circle">◎</div><span>?</span><span>✓</span><span>✳</span></div><div class="mock-copy"><span class="eyebrow">40 QUESTIONS · SELF-PACED</span><h2>종합 모의고사</h2><p>16개 기술의 학습 문항 은행에서 중복 없이 40문항을 고르게 뽑습니다. 모든 기술이 포함되며 결과에서 기술·레벨·정답 근거를 확인할 수 있습니다.</p><div class="mock-tags"><span>16개 기술 커버</span><span>난이도 혼합</span><span>즉시 해설</span></div><button class="button button-dark" data-action="start-mock">모의고사 시작하기 <span>→</span></button></div></div>
    <div class="diagnostic-grid"><article><span class="diagnostic-icon">◉</span><h3>기술별 레벨 진단</h3><p>기술 하나당 15문항을 풀고, 각 레벨 3문항의 통과 결과로 단계를 추정합니다.</p><a href="${href("/catalog")}" class="text-link">기술을 선택하기 →</a></article><article><span class="diagnostic-icon warm">✳</span><h3>과정으로 실력 만들기</h3><p>읽고 끝내지 않고 실습·팀 산출물·리뷰 근거를 남겨 실제 역량을 확인하세요.</p><a href="${href("/catalog")}" class="text-link">과정 둘러보기 →</a></article></div>
    <section class="capstone-callout"><div class="capstone-glyph" aria-hidden="true">⌘</div><div><span class="eyebrow">BUILD A PORTFOLIO</span><h2>문서 지식 탐색 서비스</h2><p>단계별 학습을 실제 서비스 설계와 결과물로 이어 보세요.</p></div><a class="button button-outline" href="${href("/capstone")}">프로젝트 가이드 <span>→</span></a></section>
    <p class="disclaimer-line">모의고사 점수는 자기 학습용 추정치이며 외부 인증이나 경력 판단에 사용할 수 없습니다.</p></div>`;
}

function capstonePage() {
  return `<div class="subpage capstone-page"><div class="page-intro"><a class="back-link" href="${href("/home")}">← 홈으로</a><span class="eyebrow">FINAL PROJECT · INTEGRATE YOUR SKILLS</span><h1>${html(capstone.title)}<br><em>전체 스택을 연결해 봐요.</em></h1><p>${html(capstone.tagline)} ${html(capstone.brief)}</p><button class="button button-dark" data-action="download-capstone-template">프로젝트 실습 기록 양식 저장 <span>↓</span></button> <button class="button button-outline" data-action="download-team-template">팀 운영 템플릿 저장 <span>↓</span></button></div>
    <section class="system-map"><span class="eyebrow">REFERENCE ARCHITECTURE</span><h2>한 번의 질문이 흐르는 길</h2><div class="map-flow"><span>Hugging Face 문서</span><b>→</b><span>FastAPI 접수</span><b>→</b><span>PostgreSQL + Redis Streams</span><b>→</b><span>Qdrant · Neo4j</span><b>→</b><span>근거 포함 RAG 답변</span></div><div class="map-foundation"><span>Docker Compose 로컬 환경</span><span>MLflow + Evidently 평가</span><span>Prometheus + Grafana 관측</span><span>Git + Harness Engineering 품질 gate</span></div></section>
    <div class="capstone-steps">${capstone.stages.map((stage) => `<article class="capstone-stage"><div class="capstone-stage-number">${String(stage.number).padStart(2, "0")}</div><div class="capstone-stage-content"><span class="eyebrow">MILESTONE ${stage.number}</span><h2>${html(stage.title)}</h2><p>${html(stage.work)}</p><div class="capstone-tags">${stage.skills.map((skill) => `<span>${html(skill)}</span>`).join("")}</div><div class="capstone-evidence"><strong>완료 증거</strong><span>${html(stage.evidence)}</span></div><div class="capstone-exit"><strong>통과 기준</strong><span>${html(stage.exit)}</span></div></div></article>`).join("")}</div>
    <section class="team-project-section"><div class="section-heading"><div><span class="eyebrow">TEAM DELIVERY · 7 PRACTICES</span><h2>프로젝트 참여·소통·운영</h2></div><p>${html(teamProjectPractice.purpose)}</p></div><div class="team-lifecycle">${teamProjectPractice.lifecycle.map((stage) => `<article class="team-lifecycle-card"><h3>${html(stage.title)}</h3><p>${html(stage.goal)}</p><details><summary>실행 방법과 산출물</summary><p>${html(stage.practice)}</p><p><strong>산출물:</strong> ${html(stage.artifact)}</p><p><strong>완료 조건:</strong> ${html(stage.exit)}</p></details></article>`).join("")}</div><div class="team-roles"><h3>작은 팀의 역할 예시</h3>${teamProjectPractice.roles.map(([role, responsibility]) => `<div><strong>${html(role)}</strong><span>${html(responsibility)}</span></div>`).join("")}</div><div class="team-rubric"><h3>결과물 동료 검토 기준</h3><ul>${teamProjectPractice.rubric.map(([name, description]) => `<li><strong>${html(name)}</strong><span>${html(description)}</span></li>`).join("")}</ul><p>점검표는 프로젝트 산출물을 개선하는 도구입니다. 점수만으로 실무 역량이나 자격을 인증하지 않습니다.</p></div></section>
    <div class="notice notice-warn"><strong>데이터 안전:</strong> ${html(capstone.note)}</div><section class="capstone-resume"><h2>이력서에 적을 때</h2><p>직접 만든 결과물과 사용한 데이터, 평가 방법, 실제로 디버깅·검토한 내용을 분리해 기록하세요. 보지 않은 코드를 썼거나 확인하지 않은 배포를 했다고 쓰지 않습니다.</p><a class="text-link" href="${href("/progress")}">나의 학습 기록 보기 →</a></section>
  </div>`;
}

function latestDiagnosticMap() {
  const map = new Map();
  for (const attempt of progress.attempts) {
    if (attempt.kind === "diagnostic" && !map.has(attempt.skillId)) map.set(attempt.skillId, attempt);
  }
  return map;
}

function reportText() {
  return formatLearningReport(buildLearningReport(progress, curriculum), "ko-KR");
}

function progressPage() {
  const diagnostics = latestDiagnosticMap();
  const totalStages = curriculum.reduce((sum, skill) => sum + skill.levels.length, 0);
  const recent = progress.attempts.slice(0, 8);
  return `<div class="subpage progress-page"><div class="page-intro compact-intro"><span class="eyebrow">MY LEARNING LOG</span><h1>내가 쌓아 온<br><em>학습 기록.</em></h1><p>완료한 단계와 퀴즈 결과를 확인해요. 각 완료 단계에는 세 학습 단원과 실무 협업 과제가 있습니다. 실제 역량은 과제 결과물과 경험으로 보완해 주세요.</p></div><div class="progress-summary"><div><span class="eyebrow">STAGES COMPLETED</span><strong>${completedCount()}<small> / ${totalStages}</small></strong><div class="summary-progress"><span style="width:${Math.min(100, completedCount() / totalStages * 100)}%"></span></div><p>완료한 단계 · 전체 240 학습 단원</p></div><div><span class="eyebrow">ASSESSMENTS</span><strong>${progress.attempts.length}<small> 회</small></strong><p>기기에 저장된 응시 기록</p></div><div><span class="eyebrow">SKILLS CHECKED</span><strong>${diagnostics.size}<small> / 16</small></strong><p>기술별 진단 완료</p></div></div>
    <section class="level-report"><div class="section-heading"><div><span class="eyebrow">SKILL SNAPSHOT</span><h2>기술별 학습 현황</h2></div><button class="text-button" data-action="download-report">이력서 참고용 요약 저장 <span>↓</span></button></div><p class="section-note">신규 진단은 기술별 15문항(레벨마다 3개)입니다. 각 레벨 2/3 이상 정답인 구간이 앞에서부터 연속될 때 추정하며, 제한된 퀴즈 표본은 실무 능력을 증명하지 않습니다.</p><div class="report-table-wrap"><table class="report-table"><thead><tr><th>학습 기술</th><th>진단 추정</th><th>진단 점수</th><th>단계별 점수</th><th>학습 진행</th><th>결과</th></tr></thead><tbody>${curriculum.map((skill) => { const attempt = diagnostics.get(skill.id); const estimate = attempt ? estimateLevel(attempt.questions) : null; const correct = attempt ? attempt.questions.filter((question) => question.correct).length : null; const scores = attempt ? getLevelScores(attempt.questions) : []; return `<tr><td><span class="table-skill"><span class="skill-mark tiny ${trackInfo(skill.track).color}">${html(skill.mark)}</span><strong>${html(skill.name)}</strong></span></td><td>${estimate === null ? `<span class="status-muted">미진단</span>` : `<span class="stage-pill">${estimate}단계</span>`}</td><td>${correct === null ? "—" : `${correct}/${attempt.questions.length}`}</td><td>${scores.filter((stage) => stage.total).map((stage) => `L${stage.level} ${stage.correct}/${stage.total}`).join(" · ") || "—"}</td><td><span class="table-progress"><span style="width:${courseProgress(skill) * 20}%"></span></span><small>${courseProgress(skill)}/5</small></td><td>${attempt ? `<a class="table-link" href="${href(`/result/${attempt.id}`)}">보기 ↗</a>` : `<a class="table-link" href="${href(`/diagnostic/${skill.id}`)}">진단 →</a>`}</td></tr>`; }).join("")}</tbody></table></div></section>
    <section class="history-section"><div class="section-heading"><div><span class="eyebrow">RECENT ASSESSMENTS</span><h2>최근 결과</h2></div><a href="${href("/settings")}" class="text-link">기록 백업 <span>→</span></a></div>${recent.length ? `<div class="history-list">${recent.map((attempt) => { const skill = attempt.skillId ? getSkill(attempt.skillId) : null; const correct = attempt.questions.filter((question) => question.correct).length; return `<a class="history-row" href="${href(`/result/${attempt.id}`)}"><span class="history-icon ${attempt.kind === "mock" ? "violet" : "mint"}">${attempt.kind === "mock" ? "◎" : "✓"}</span><span class="history-copy"><strong>${attempt.kind === "mock" ? "종합 모의고사" : attempt.kind === "diagnostic" ? `${html(skill?.name || "기술")} 진단` : `${html(skill?.name || "기술")} 단계 점검`}</strong><small>${new Date(attempt.createdAt).toLocaleString("ko-KR")} · ${attempt.questions.length}문항</small></span><span class="history-score">${correct}/${attempt.questions.length}</span><span class="arrow">↗</span></a>`; }).join("")}</div>` : `<div class="empty-inline"><span>◎</span><p>아직 퀴즈 결과가 없어요. 과정 하나를 공부하거나 진단을 시작해 보세요.</p><a href="${href("/catalog")}" class="text-link">학습 시작하기 →</a></div>`}</section>
    <div class="resume-note"><strong>이력서에 쓸 때 기억해 주세요</strong><p>“앱에서 4단계 추정”만 쓰기보다, 실제 수행한 과제·사용한 도구·만든 결과물·문제 해결 범위를 함께 적으면 신뢰할 수 있어요.</p></div>
  </div>`;
}

function settingsPage() {
  const exportedAt = new Date().toISOString().slice(0, 10);
  return `<div class="subpage settings-page"><div class="page-intro compact-intro"><span class="eyebrow">YOUR DEVICE · YOUR DATA</span><h1>진도와 결과를<br><em>직접 관리해요.</em></h1><p>데이터는 이 브라우저의 저장 공간에 있습니다. 기기를 바꾸기 전에 백업 파일을 내려받아 주세요.</p></div>${storageError ? `<div class="notice notice-warn" role="alert">${html(storageError)}</div>` : ""}
    <div class="settings-grid"><section class="settings-card"><span class="settings-card-icon mint">↓</span><span class="eyebrow">EXPORT BACKUP</span><h2>백업 내려받기</h2><p>완료 단계와 시험 결과를 JSON으로 저장해요. 파일을 안전한 곳에 보관하세요.</p><button class="button button-dark" data-action="export-backup">진도 백업 저장 <span>↓</span></button></section><section class="settings-card"><span class="settings-card-icon lavender">↑</span><span class="eyebrow">RESTORE BACKUP</span><h2>백업 복원하기</h2><p>Stack Path에서 받은 JSON 백업을 불러옵니다. 현재 기록은 백업 내용으로 교체됩니다.</p><label class="button button-outline file-button">백업 파일 선택 <span>↑</span><input id="backup-file" type="file" accept="application/json,.json" aria-label="백업 JSON 파일 선택"></label></section></div>
    <section class="data-note install-note"><h2>iPhone 홈 화면에 추가하기</h2><ol><li>이 사이트를 Safari에서 열고 공유 버튼을 탭하세요.</li><li><strong>홈 화면에 추가</strong>를 선택하고, 옵션이 보이면 “웹 앱으로 열기”를 켭니다.</li><li>홈 화면 아이콘을 눌러 전체 화면으로 시작해요.</li></ol><p>처음 접속할 때와 새 콘텐츠를 받을 때는 인터넷이 필요합니다.</p></section>
    <section class="data-note"><h2>기록과 개인정보</h2><ul><li>학습 진행과 객관식 응답·결과는 이 기기의 브라우저 저장 공간에만 기록합니다. 주관식 이해 카드에 적은 답은 저장하지 않습니다.</li><li>저장된 데이터는 암호화되지 않으니 민감한 개인 정보는 입력하지 마세요.</li><li>회원 계정과 서버 동기화 기능은 없습니다.</li><li>브라우저 데이터를 지우거나 다른 기기에서 학습하면 백업 파일로 옮기세요.</li><li>같은 백업 복원은 현재 기기 기록을 덮어씁니다.</li></ul></section>
    <section class="settings-bottom"><div><span class="eyebrow">LOCAL LEARNING DATA</span><strong>${completedCount()}개 완료 · ${progress.attempts.length}회 응시</strong></div><button class="text-button danger-text" data-action="reset-progress">이 기기 기록 모두 지우기</button></section>
    <p class="settings-footnote">현재 앱 버전은 ${exportedAt} 기준의 정적 과정 파일을 사용해요. 과정 업데이트 후 오래된 백업을 복원할 때에는 호환되지 않는 형식인지 검사합니다.</p>
  </div>`;
}

function renderPage(currentRoute) {
  if (currentRoute === "/home" || currentRoute === "/") return dashboard();
  if (currentRoute === "/catalog") return catalogPage();
  if (currentRoute === "/interview") return interviewPage();
  if (currentRoute === "/mock") return mockPage();
  if (currentRoute === "/progress") return progressPage();
  if (currentRoute === "/settings") return settingsPage();
  if (currentRoute === "/capstone") return capstonePage();
  if (currentRoute === "/quiz") return quizPage();
  const parts = currentRoute.split("/");
  if (parts[1] === "skill") {
    const skill = getSkill(parts[2]);
    return skill ? skillPage(skill) : `<div class="empty-state"><h1>과정을 찾지 못했어요.</h1><a href="${href("/catalog")}">과정 목록으로</a></div>`;
  }
  if (parts[1] === "lesson") {
    const skill = getSkill(parts[2]);
    return skill ? lessonPage(skill, Number(parts[3])) : `<div class="empty-state"><h1>과정을 찾지 못했어요.</h1><a href="${href("/catalog")}">과정 목록으로</a></div>`;
  }
  if (parts[1] === "diagnostic") {
    const skill = getSkill(parts[2]);
    return skill ? `<div class="subpage diagnostic-intro"><a class="back-link" href="${href(`/skill/${skill.id}`)}">← ${html(skill.name)} 과정</a><div class="page-intro"><span class="eyebrow">SKILL DIAGNOSTIC · 15 QUESTIONS</span><h1>${html(skill.name)}<br><em>현재 역량 범위를 살펴봐요.</em></h1><p>${html(skill.summary)}<br>5개 레벨에서 각각 3문항을 풀고, 레벨마다 2문항 이상 맞힌 단계가 앞에서부터 이어지는 구간을 추정합니다.</p><button class="button button-dark" data-action="start-diagnostic" data-skill="${skill.id}">15문항 진단 시작 <span>→</span></button><p class="disclaimer-line">학습 방향 설정을 위한 제한된 문항 평가입니다. 실제 프로젝트 수행 능력이나 자격을 단독으로 증명하지 않습니다.</p></div></div>` : `<div class="empty-state"><h1>기술을 찾지 못했어요.</h1><a href="${href("/catalog")}">과정 목록으로</a></div>`;
  }
  if (parts[1] === "result") return resultPage(parts[2]);
  return `<div class="empty-state"><h1>페이지를 찾지 못했어요.</h1><a href="${href("/home")}">홈으로</a></div>`;
}

function filterInterviewCards() {
  const cards = [...document.querySelectorAll("[data-interview-card]")];
  if (cards.length === 0) return;
  const skill = document.querySelector("#interview-skill")?.value || "";
  const level = document.querySelector("#interview-level")?.value || "";
  const query = document.querySelector("#interview-search")?.value || "";
  const matches = new Set(filterInterviewQuestions(interviewQuestions, { skillId: skill, level, query, skillNames }).map((question) => question.id));
  for (const card of cards) {
    card.hidden = !matches.has(card.dataset.questionId);
  }
  const count = document.querySelector("#interview-result-count");
  if (count) count.textContent = `${matches.size}개 질문`;
  const empty = document.querySelector("#interview-empty");
  if (empty) empty.hidden = matches.size !== 0;
}

function render() {
  const currentRoute = route();
  app.innerHTML = shell(renderPage(currentRoute), currentRoute);
  document.title = `${titleForRoute(currentRoute)} · Stack Path`;
  document.querySelector("#page-content")?.focus({ preventScroll: true });
}

document.addEventListener("input", (event) => {
  if (event.target.id === "interview-search") filterInterviewCards();
});

document.addEventListener("change", (event) => {
  if (["interview-skill", "interview-level"].includes(event.target.id)) filterInterviewCards();
});

function toast(message, type = "success") {
  document.querySelector(".toast")?.remove();
  const element = document.createElement("div");
  element.className = `toast toast-${type}`;
  element.setAttribute("role", type === "error" ? "alert" : "status");
  element.textContent = message;
  document.body.append(element);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => element.remove(), 3800);
}

function beginQuiz({ kind, title, skillId = null, questions }) {
  activeQuiz = { kind, title, skillId, questions, index: 0, answers: {}, revealed: false };
  location.hash = "/quiz";
  render();
}

function finishQuiz() {
  const { details, correct, total, percent } = gradeQuiz(activeQuiz.questions, activeQuiz.answers);
  const attempt = {
    id: globalThis.crypto?.randomUUID?.() || `attempt-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    kind: activeQuiz.kind,
    skillId: activeQuiz.skillId,
    createdAt: new Date().toISOString(),
    questions: details,
  };
  const next = addAttempt(progress, attempt);
  const saved = persist(next);
  activeQuiz = null;
  location.hash = `/result/${attempt.id}`;
  render();
  if (saved) toast(`점검 완료 · ${correct}/${total} 정답 (${percent}%)`);
}

function downloadFile(filename, content, type) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

document.addEventListener("click", (event) => {
  const actionButton = event.target.closest("[data-action]");
  if (!actionButton) return;
  const action = actionButton.dataset.action;
  if (action === "complete-lesson") {
    const next = markLessonComplete(progress, actionButton.dataset.skill, Number(actionButton.dataset.level));
    if (persist(next)) {
      render();
      toast("학습 단계를 완료로 기록했어요.");
    }
  } else if (action === "start-diagnostic") {
    const skill = getSkill(actionButton.dataset.skill);
    beginQuiz({ kind: "diagnostic", title: `${skill.name} · 기술 진단`, skillId: skill.id, questions: createSkillDiagnostic(skill) });
  } else if (action === "start-mock") {
    beginQuiz({ kind: "mock", title: "종합 모의고사", questions: createMockTest(curriculum) });
  } else if (action === "quiz-check") {
    const selected = document.querySelector('input[name="answer"]:checked');
    if (!selected) return;
    activeQuiz.answers[activeQuiz.questions[activeQuiz.index].id] = Number(selected.value);
    activeQuiz.revealed = true;
    render();
  } else if (action === "quiz-next") {
    if (activeQuiz.index + 1 === activeQuiz.questions.length) finishQuiz();
    else {
      activeQuiz.index += 1;
      activeQuiz.revealed = false;
      render();
    }
  } else if (action === "leave-quiz") {
    activeQuiz = null;
    location.hash = "/mock";
    render();
  } else if (action === "export-backup") {
    downloadFile(`stack-path-backup-${new Date().toISOString().slice(0, 10)}.json`, exportBackup(progress), "application/json;charset=utf-8");
    toast("백업 파일을 저장했어요.");
  } else if (action === "download-report") {
    downloadFile(`stack-path-learning-report-${new Date().toISOString().slice(0, 10)}.txt`, reportText(), "text/plain;charset=utf-8");
    toast("학습 요약 파일을 저장했어요.");
  } else if (action === "download-capstone-template") {
    downloadFile("stack-path-capstone-notes.md", createCapstoneTemplate(), "text/markdown;charset=utf-8");
    toast("종합 프로젝트 실습 양식을 저장했어요.");
  } else if (action === "download-team-template") {
    downloadFile("stack-path-team-project-playbook.md", createTeamProjectTemplate(), "text/markdown;charset=utf-8");
    toast("팀 운영 템플릿을 저장했어요.");
  } else if (action === "reset-progress") {
    if (confirm("이 기기의 완료 단계와 시험 기록을 모두 지울까요? 저장된 백업 파일은 그대로 남습니다.")) {
      try {
        globalThis.localStorage?.removeItem("stack-path-progress");
        progress = emptyProgress();
        storageError = null;
        render();
        toast("이 기기의 학습 기록을 지웠어요.");
      } catch {
        toast("브라우저 저장 공간을 초기화하지 못했어요.", "error");
      }
    }
  }
});

document.addEventListener("change", async (event) => {
  const target = event.target;
  if (target.matches('input[name="answer"]') && activeQuiz && !activeQuiz.revealed) {
    activeQuiz.answers[activeQuiz.questions[activeQuiz.index].id] = Number(target.value);
    document.querySelector('[data-action="quiz-check"]')?.removeAttribute("disabled");
    return;
  }
  if (target.id !== "backup-file" || !target.files?.[0]) return;
  try {
    const serialized = await target.files[0].text();
    const imported = parseBackup(serialized, skillIds);
    if (!confirm("현재 이 기기 기록을 백업 파일 내용으로 교체할까요?")) return;
    if (persist(imported)) {
      render();
      toast("백업을 복원했어요.");
    }
  } catch (error) {
    toast(error instanceof Error ? error.message : "백업 파일을 복원하지 못했어요.", "error");
  } finally {
    target.value = "";
  }
});

window.addEventListener("hashchange", render);
window.addEventListener("storage", (event) => {
  if (event.key === "stack-path-progress") {
    const refreshed = readProgress(undefined, skillIds);
    progress = refreshed.progress;
    storageError = refreshed.error;
    render();
  }
});

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register(new URL("./sw.js", document.baseURI), { scope: new URL("./", document.baseURI).pathname }).catch(() => {});
  });
}

render();

