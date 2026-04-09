const raw = sessionStorage.getItem('quizResult');

if (!raw) {
  location.href = '/';
}

const result = JSON.parse(raw);
sessionStorage.removeItem('quizResult'); // Clean up

function render() {
  const { score, totalQuestions, percentage, grade, breakdown, quizId } = result;

  const correct = breakdown.filter(b => b.isCorrect).length;
  const incorrect = breakdown.filter(b => !b.isCorrect).length;

  document.title = `QuizLab — ${percentage}% — Results`;

  document.getElementById('app').innerHTML = `
    <div class="container result-page">

      <div class="result-hero">
        <span class="result-emoji">${grade.emoji}</span>
        <div class="result-grade">${grade.label}</div>
        <div class="result-score">${percentage}<span>%</span></div>
        <div class="result-sub">You answered ${score} out of ${totalQuestions} questions correctly.</div>
      </div>

      <div class="result-stats">
        <div class="stat-card">
          <span class="stat-val" style="color: var(--green)">${correct}</span>
          <span class="stat-lbl">Correct</span>
        </div>
        <div class="stat-card">
          <span class="stat-val" style="color: var(--red)">${incorrect}</span>
          <span class="stat-lbl">Incorrect</span>
        </div>
        <div class="stat-card">
          <span class="stat-val">${totalQuestions}</span>
          <span class="stat-lbl">Total</span>
        </div>
      </div>

      <div class="review-header">Answer Review</div>

      <div id="review-list">
        ${breakdown.map((item, i) => `
          <div class="review-item">
            <div class="review-icon ${item.isCorrect ? 'correct' : 'incorrect'}">
              ${item.isCorrect ? '✓' : '✗'}
            </div>
            <div>
              <div class="review-q">Q${i + 1}. ${item.questionText}</div>
              <div class="review-answers">
                ${item.isCorrect
                  ? `<div class="review-answer you-correct">
                       <span class="lbl">Your answer</span>
                       <span class="val">${item.userAnswer ?? 'No answer'}</span>
                     </div>`
                  : `<div class="review-answer your-answer">
                       <span class="lbl">Your answer</span>
                       <span class="val">${item.userAnswer ?? 'No answer (timed out)'}</span>
                     </div>
                     <div class="review-answer correct-answer">
                       <span class="lbl">Correct answer</span>
                       <span class="val">${item.correctAnswer}</span>
                     </div>`
                }
              </div>
            </div>
          </div>
        `).join('')}
      </div>

      <div class="result-actions">
        <a href="/quiz?id=${quizId}" class="btn btn-primary">↺ Retake Quiz</a>
        <a href="/" class="btn btn-secondary">← All Quizzes</a>
      </div>

    </div>
  `;
}

render();
