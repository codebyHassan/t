import { initLayout } from '../layout.js';
import { icon } from '../icons.js';

initLayout('academy');

async function initAcademy() {
  const res = await fetch('../data/lessons.json');
  const json = await res.json();
  const lessons = json.lessons || [];
  const navEl = document.getElementById('lesson-nav');
  const viewerEl = document.getElementById('lesson-viewer');

  let activeIdx = 0;

  function renderLesson(idx) {
    activeIdx = idx;
    const lesson = lessons[idx];
    if (!lesson) return;

    navEl.querySelectorAll('.lesson-nav-btn').forEach((b, i) => {
      b.classList.toggle('active', i === idx);
    });

    const termsHtml = (lesson.keyTerms || [])
      .map((t) => `<span class="badge badge-neutral" style="margin-right:0.35rem;">${t}</span>`)
      .join('');

    const quizHtml = (lesson.quiz || [])
      .map(
        (q, qi) => `
      <div class="quiz-q" data-qi="${qi}">
        <p style="margin:0 0 0.5rem;font-weight:700;">${qi + 1}. ${q.q}</p>
        ${q.options
          .map(
            (opt, oi) => `
          <label class="quiz-opt">
            <input type="radio" name="q-${qi}" value="${oi}"> ${opt}
          </label>
        `
          )
          .join('')}
        <div class="quiz-feedback" style="margin-top:0.45rem;font-size:0.85rem;"></div>
      </div>
    `
      )
      .join('');

    viewerEl.innerHTML = `
      <span class="badge badge-updated" style="margin-bottom:0.5rem;">${lesson.path}</span>
      <h2 class="display-heading" style="margin:0 0 0.4rem;font-size:1.8rem;">${lesson.title}</h2>
      <p style="margin:0 0 1rem;color:#0e7490;font-weight:600;">Objective: ${lesson.objective}</p>
      <p style="margin:0 0 1rem;color:#334155;">${lesson.summary}</p>

      <div style="background:#f1f5f9;border-left:4px solid var(--tz-pacific);padding:0.85rem 1rem;border-radius:4px;margin-bottom:1rem;">
        <div style="font-size:0.78rem;font-weight:700;text-transform:uppercase;color:#475569;">Visual / Dispatch Example</div>
        <div style="margin-top:0.25rem;font-weight:600;color:#0f172a;">${lesson.visualExample}</div>
      </div>

      <div style="margin-bottom:1.25rem;">
        <div class="field-label">Key Terms</div>
        <div>${termsHtml}</div>
      </div>

      <hr style="border:none;border-top:1px solid #e2e8f0;margin:1.25rem 0;">

      <h3 style="margin:0 0 0.75rem;">Quick Check Quiz</h3>
      <form id="lesson-quiz-form">
        ${quizHtml}
        <div style="display:flex;align-items:center;gap:1rem;flex-wrap:wrap;">
          <button type="submit" class="btn btn-primary">Check Answers</button>
          <span id="quiz-score" style="font-weight:700;color:#0f172a;"></span>
        </div>
      </form>

      <p style="margin:1.25rem 0 0;font-size:0.8rem;color:#64748b;">Source / Reference: ${lesson.sourceRef}</p>
    `;

    document.getElementById('lesson-quiz-form').addEventListener('submit', (e) => {
      e.preventDefault();
      let correct = 0;
      lesson.quiz.forEach((q, qi) => {
        const chosen = viewerEl.querySelector(`input[name="q-${qi}"]:checked`);
        const fb = viewerEl.querySelector(`.quiz-q[data-qi="${qi}"] .quiz-feedback`);
        if (!chosen) {
          fb.innerHTML = `<span style="color:#b45309;">Please select an answer.</span>`;
          return;
        }
        if (Number(chosen.value) === q.answer) {
          correct++;
          fb.innerHTML = `<span style="color:#065f46;font-weight:600;display:inline-flex;align-items:center;gap:0.35rem;">${icon('check', 15)} Correct! ${q.explanation}</span>`;
        } else {
          fb.innerHTML = `<span style="color:#991b1b;font-weight:600;display:inline-flex;align-items:center;gap:0.35rem;">${icon('x', 15)} Not quite. ${q.explanation}</span>`;
        }
      });
      document.getElementById('quiz-score').textContent = `Score: ${correct} / ${lesson.quiz.length}`;
    });
  }

  navEl.innerHTML = lessons
    .map(
      (l, i) => `
      <button type="button" class="lesson-nav-btn${i === 0 ? ' active' : ''}" data-idx="${i}">
        <div style="font-size:0.72rem;font-weight:700;color:#0e7490;text-transform:uppercase;">${l.path}</div>
        <div style="font-size:0.9rem;font-weight:700;color:#0f172a;">${l.title}</div>
      </button>
    `
    )
    .join('');

  navEl.querySelectorAll('.lesson-nav-btn').forEach((btn) => {
    btn.addEventListener('click', () => renderLesson(Number(btn.dataset.idx)));
  });

  renderLesson(0);
}

initAcademy();
