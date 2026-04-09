const answers = require('../data/answers.json');
const quizzes = require('../data/quizzes.json');

// POST /api/submit
// Body: { quizId: "general-knowledge", answers: { "1": "Tokyo", "2": "7", ... } }
const submitQuiz = (req, res) => {
  const { quizId, answers: userAnswers } = req.body;

  if (!quizId || !userAnswers) {
    return res.status(400).json({ success: false, message: 'quizId and answers are required' });
  }

  const correctAnswers = answers[quizId];
  if (!correctAnswers) {
    return res.status(404).json({ success: false, message: 'Quiz not found' });
  }

  const quiz = quizzes.find((q) => q.id === quizId);
  const totalQuestions = quiz ? quiz.questions.length : Object.keys(correctAnswers).length;

  let score = 0;
  const breakdown = [];

  for (const [questionId, correctAnswer] of Object.entries(correctAnswers)) {
    const userAnswer = userAnswers[questionId] || null;
    const isCorrect = userAnswer === correctAnswer;
    if (isCorrect) score++;

    const question = quiz?.questions.find((q) => String(q.id) === questionId);
    breakdown.push({
      questionId,
      questionText: question?.text || '',
      userAnswer,
      correctAnswer,
      isCorrect,
    });
  }

  const percentage = Math.round((score / totalQuestions) * 100);
  const grade = getGrade(percentage);

  res.json({
    success: true,
    data: {
      quizId,
      score,
      totalQuestions,
      percentage,
      grade,
      breakdown,
    },
  });
};

const getGrade = (pct) => {
  if (pct >= 90) return { label: 'Excellent', emoji: '🏆' };
  if (pct >= 70) return { label: 'Good', emoji: '🎯' };
  if (pct >= 50) return { label: 'Average', emoji: '📚' };
  return { label: 'Keep Practising', emoji: '💪' };
};

module.exports = { submitQuiz };
