const LETTERS = ['A', 'B', 'C', 'D'];

let quiz = null;
let currentIndex = 0;
let userAnswers = {};
let timer = null;
let timeLeft = 0;

const params = new URLSearchParams(location.search);
const quizId = params.get('id');

if (!quizId) {
  location.href = '/';
}

async function init() {
  try {
    const res = await fetch(`/api/quiz/${quizId}`);
    const { data } = await res.json();
    quiz = data;
    renderQuestion();
  } catch (err) {
    document.getElementById('app').innerHTML = `
      <div class="container">
        <div class="error-state">
          <h2>Quiz not found</h2>
          <p>Could not load the quiz. <a href="/" style="color:var(--accent)">Go back</a></p>
        </div>
      </div>`;
  }
}

function renderQuestion() {
  const q = quiz.questions[currentIndex];
  const total = quiz.questions.length;
  const progress = ((currentIndex) / total) * 100;

  document.title = `QuizLab — ${quiz.title}`;

  document.getElementById('app').innerHTML = `
    <div class="quiz-progress-bar-wrap">
      <div class="quiz-progress-bar" id="progress-bar" style="width:${progress}%"></div>
    </div>

    <div class="container quiz-page">
      <div class="quiz-top">
        <div class="quiz-info">
          <span class="quiz-category">${quiz.title}</span>
          <span class="quiz-counter">Question ${currentIndex + 1} of ${total}</span>
        </div>
        <div class="timer" id="timer">
          <span class="timer-dot"></span>
          <span id="timer-val">${quiz.duration}s</span>
        </div>
      </div>

      <div class="question-block">
        <div class="question-number">Question ${currentIndex + 1}</div>
        <div class="question-text">${q.text}</div>
      </div>

      <div class="options-grid" id="options-grid">
        ${q.options.map((opt, i) => `
          <button class="option-btn" data-answer="${opt}" onclick="selectAnswer('${escapeAttr(opt)}', this)">
            <span class="option-letter">${LETTERS[i]}</span>
            <span class="option-text">${opt}</span>
          </button>
        `).join('')}
      </div>

      <div class="quiz-nav">
        <a href="/" class="btn btn-ghost">✕ Quit</a>
        <button class="btn btn-primary" id="next-btn" onclick="nextQuestion()" disabled>
          ${currentIndex + 1 < total ? 'Next Question →' : 'Submit Quiz →'}
        </button>
      </div>
    </div>
  `;

  startTimer();

  // If user already answered this question (going back isn't supported but guard anyway)
  const existing = userAnswers[q.id];
  if (existing) {
    markSelected(existing, false);
  }
}

function escapeAttr(str) {
  return str.replace(/'/g, "\\'").replace(/"/g, '&quot;');
}

function startTimer() {
  clearInterval(timer);
  timeLeft = quiz.duration;
  updateTimerDisplay();

  timer = setInterval(() => {
    timeLeft--;
    updateTimerDisplay();
    if (timeLeft <= 5) {
      document.getElementById('timer')?.classList.add('warning');
    }
    if (timeLeft <= 0) {
      clearInterval(timer);
      autoAdvance();
    }
  }, 1000);
}

function updateTimerDisplay() {
  const el = document.getElementById('timer-val');
  if (el) el.textContent = `${timeLeft}s`;
}

function autoAdvance() {
  // Mark unanswered as null
  const q = quiz.questions[currentIndex];
  if (!userAnswers[q.id]) {
    userAnswers[q.id] = null;
  }
  // Disable all options
  document.querySelectorAll('.option-btn').forEach(b => b.classList.add('disabled'));
  document.getElementById('next-btn')?.removeAttribute('disabled');

  // Brief pause then advance
  setTimeout(() => nextQuestion(), 800);
}

function selectAnswer(answer, btnEl) {
  clearInterval(timer);

  const q = quiz.questions[currentIndex];
  userAnswers[q.id] = answer;

  // Clear all selected states
  document.querySelectorAll('.option-btn').forEach(b => {
    b.classList.remove('selected');
    b.classList.add('disabled');
  });

  btnEl.classList.add('selected');
  btnEl.classList.remove('disabled');

  document.getElementById('next-btn')?.removeAttribute('disabled');
}

function markSelected(answer, withFeedback) {
  document.querySelectorAll('.option-btn').forEach(btn => {
    if (btn.dataset.answer === answer) {
      btn.classList.add('selected');
    }
    btn.classList.add('disabled');
  });
  document.getElementById('next-btn')?.removeAttribute('disabled');
}

function nextQuestion() {
  clearInterval(timer);

  // Ensure current question has an answer recorded (could be null for timeout)
  const q = quiz.questions[currentIndex];
  if (!(q.id in userAnswers)) {
    userAnswers[q.id] = null;
  }

  currentIndex++;

  if (currentIndex < quiz.questions.length) {
    renderQuestion();
  } else {
    submitQuiz();
  }
}

async function submitQuiz() {
  document.getElementById('app').innerHTML = `
    <div class="loading">
      <div class="spinner"></div>
      <span>Submitting your answers…</span>
    </div>`;

  try {
    const res = await fetch('/api/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ quizId, answers: userAnswers }),
    });
    const { data } = await res.json();

    // Store result in sessionStorage and redirect
    sessionStorage.setItem('quizResult', JSON.stringify(data));
    location.href = '/result';
  } catch (err) {
    document.getElementById('app').innerHTML = `
      <div class="container">
        <div class="error-state">
          <h2>Submission failed</h2>
          <p>There was a problem submitting your answers. <a href="/" style="color:var(--accent)">Try again</a></p>
        </div>
      </div>`;
  }
}

init();
