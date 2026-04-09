const quizzes = require('../data/quizzes.json');

// GET /api/quizzes — return all quizzes (without questions for listing)
const getAllQuizzes = (req, res) => {
  const summary = quizzes.map(({ id, title, description, icon, duration, questions }) => ({
    id,
    title,
    description,
    icon,
    duration,
    questionCount: questions.length,
  }));
  res.json({ success: true, data: summary });
};

// GET /api/quiz/:id — return a single quiz with its questions
const getQuizById = (req, res) => {
  const quiz = quizzes.find((q) => q.id === req.params.id);
  if (!quiz) {
    return res.status(404).json({ success: false, message: 'Quiz not found' });
  }
  res.json({ success: true, data: quiz });
};

module.exports = { getAllQuizzes, getQuizById };
