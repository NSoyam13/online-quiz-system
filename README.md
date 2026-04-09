# QuizLab — Online Quiz System

A web-based quiz platform where users can take quizzes and receive scores instantly.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | HTML, CSS, Vanilla JavaScript |
| Backend | Node.js + Express |
| Data | JSON files (server-side) |

## Getting Started

### Prerequisites
- Node.js v18+ — [nodejs.org](https://nodejs.org)
- npm (comes with Node.js)

### Installation

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/online-quiz-system.git
cd online-quiz-system

# Install dependencies
npm install

# Run in development mode (auto-restarts on changes)
npm run dev

# OR run in production mode
npm start
```

Open your browser at **http://localhost:3000**

## Project Structure

```
online-quiz-system/
├── server/
│   ├── index.js                # Express entry point
│   ├── routes/
│   │   ├── quizRoutes.js       # GET /api/quizzes, /api/quiz/:id
│   │   └── submitRoutes.js     # POST /api/submit
│   ├── controllers/
│   │   ├── quizController.js   # Quiz fetch logic
│   │   └── scoreController.js  # Answer evaluation + grading
│   └── data/
│       ├── quizzes.json        # Quiz questions (public)
│       └── answers.json        # Correct answers (server-only)
│
├── public/
│   ├── index.html              # Home — quiz selection
│   ├── quiz.html               # Active quiz page
│   ├── result.html             # Score & review page
│   ├── css/style.css           # All styles
│   └── js/
│       ├── quiz.js             # Quiz logic + timer
│       └── result.js           # Results display
│
├── .gitignore
├── package.json
└── README.md
```

## API Reference

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/quizzes` | List all quizzes (no questions) |
| GET | `/api/quiz/:id` | Get a quiz with its questions |
| POST | `/api/submit` | Submit answers, receive score + breakdown |

### POST /api/submit

**Request body:**
```json
{
  "quizId": "general-knowledge",
  "answers": {
    "1": "Tokyo",
    "2": "7",
    "3": "Mars"
  }
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "score": 3,
    "totalQuestions": 5,
    "percentage": 60,
    "grade": { "label": "Average", "emoji": "📚" },
    "breakdown": [...]
  }
}
```

## Adding New Quizzes

1. Add a new quiz object to `server/data/quizzes.json`
2. Add the correct answers to `server/data/answers.json` using the same quiz `id`

## License

MIT
