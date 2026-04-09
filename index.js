const express = require('express');
const cors = require('cors');
const path = require('path');

const quizRoutes = require('./routes/quizRoutes');
const submitRoutes = require('./routes/submitRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// API Routes
app.use('/api', quizRoutes);
app.use('/api', submitRoutes);

// Serve frontend pages
app.get('/quiz', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/quiz.html'));
});
app.get('/result', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/result.html'));
});

// Fallback — serve index for any unmatched route
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

app.listen(PORT, () => {
  console.log(`\n🚀  Quiz server running at http://localhost:${PORT}`);
  console.log(`    API: http://localhost:${PORT}/api/quizzes\n`);
});
