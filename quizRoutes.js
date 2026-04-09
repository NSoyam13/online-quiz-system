const express = require('express');
const router = express.Router();
const { getAllQuizzes, getQuizById } = require('../controllers/quizController');

router.get('/quizzes', getAllQuizzes);
router.get('/quiz/:id', getQuizById);

module.exports = router;
