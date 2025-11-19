# StudySync AI - Personalized Study Companion

A full-stack MERN application powered by AI to help students plan study schedules, track progress, and improve performance with personalized insights.

![StudySync AI](https://img.shields.io/badge/StudySync-AI-purple)
![MERN Stack](https://img.shields.io/badge/Stack-MERN-green)
![AI Powered](https://img.shields.io/badge/AI-Powered-blue)

## ✨ Features

### 🧠 AI-Powered Features

- **AI Weakness Detector** - Analyzes test results to identify weak topics with difficulty heatmaps
- **AI Study Plan Generator** - Creates personalized daily study schedules based on syllabus, weak topics, and exam dates
- **AI Flashcard Generator** - Upload PDFs and automatically generate question-answer flashcards
- **Smart Recommendations** - Get AI-driven study suggestions based on your performance

### 📚 Core Features

- **Daily Planner** - Schedule and track daily study tasks with time slots
- **Progress Tracking** - Beautiful charts and analytics for study time, tasks, and Pomodoro sessions
- **Mock Tests** - Create and take tests with instant feedback and topic-wise analysis
- **Flashcards** - Manual creation and AI-generated flashcards with flip animations
- **Pomodoro Timer** - Focus timer with customizable work/break intervals
- **Profile Management** - Customize learning style and study preferences

### 🎨 UI/UX

- Beautiful gradient-based, colorful design
- Smooth animations with Framer Motion
- Fully responsive (mobile + desktop)
- Modern glassmorphism effects
- Clean, intuitive navigation

## 🛠️ Tech Stack

### Backend

- **Node.js** & **Express.js** - Server framework
- **MongoDB** & **Mongoose** - Database
- **JWT** - Authentication
- **Multer** - File upload handling
- **pdf-parse** - PDF text extraction
- **OpenAI API** - AI features
- **bcryptjs** - Password hashing

### Frontend

- **React.js** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Zustand** - State management
- **React Router** - Navigation
- **Recharts** - Data visualization
- **Axios** - HTTP client
- **React Hot Toast** - Notifications

## 📁 Project Structure

```
StudySync-AI/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── aiController.js
│   │   ├── plannerController.js
│   │   ├── flashcardController.js
│   │   ├── mockTestController.js
│   │   └── progressController.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Planner.js
│   │   ├── StudyPlan.js
│   │   ├── Flashcard.js
│   │   ├── MockTest.js
│   │   └── Progress.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── ai.js
│   │   ├── planner.js
│   │   ├── flashcards.js
│   │   ├── mockTests.js
│   │   └── progress.js
│   ├── middlewares/
│   │   ├── auth.js
│   │   ├── errorHandler.js
│   │   ├── upload.js
│   │   └── validator.js
│   ├── services/
│   │   ├── aiService.js
│   │   └── pdfService.js
│   ├── utils/
│   │   └── helpers.js
│   ├── uploads/
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/
    │   │   ├── UI.jsx
    │   │   ├── Sidebar.jsx
    │   │   ├── Layout.jsx
    │   │   └── ProtectedRoute.jsx
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── Dashboard.jsx
    │   │   ├── Planner.jsx
    │   │   ├── Progress.jsx
    │   │   ├── MockTests.jsx
    │   │   ├── Flashcards.jsx
    │   │   ├── Pomodoro.jsx
    │   │   ├── AIFlashcards.jsx
    │   │   └── Profile.jsx
    │   ├── store/
    │   │   └── index.js
    │   ├── hooks/
    │   │   ├── useAuth.js
    │   │   ├── usePomodoro.js
    │   │   └── useFetch.js
    │   ├── utils/
    │   │   ├── api.js
    │   │   └── helpers.js
    │   ├── lib/
    │   │   └── utils.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── .env.example
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    └── index.html
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- OpenAI API Key

### Backend Setup

1. **Navigate to backend directory**

```bash
cd backend
```

2. **Install dependencies**

```bash
npm install
```

3. **Create environment file**

```bash
cp .env.example .env
```

4. **Configure environment variables**
   Edit `.env` file:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/studysync-ai
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d
OPENAI_API_KEY=your-openai-api-key-here
OPENAI_MODEL=gpt-3.5-turbo
FRONTEND_URL=http://localhost:3000
MAX_FILE_SIZE=10485760
UPLOAD_PATH=./uploads
```

5. **Start MongoDB**

```bash
# If using local MongoDB
mongod
```

6. **Run backend server**

```bash
# Development mode
npm run dev

# Production mode
npm start
```

Server will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory**

```bash
cd frontend
```

2. **Install dependencies**

```bash
npm install
```

3. **Create environment file**

```bash
cp .env.example .env
```

4. **Configure environment variables**
   Edit `.env` file:

```env
VITE_API_URL=http://localhost:5000/api
```

5. **Run frontend server**

```bash
npm run dev
```

Frontend will run on `http://localhost:3000`

## 📡 API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update user profile

### AI Features

- `POST /api/ai/weakness-detector` - Analyze test results
- `POST /api/ai/study-plan` - Generate study plan
- `POST /api/ai/generate-flashcards` - Generate flashcards from PDF
- `POST /api/ai/generate-mock-test` - Generate mock test questions

### Planner

- `GET /api/planner?date=YYYY-MM-DD` - Get planner for date
- `POST /api/planner` - Create new planner
- `PUT /api/planner/:id` - Update planner
- `DELETE /api/planner/:id` - Delete planner

### Flashcards

- `GET /api/flashcards` - Get all flashcards
- `POST /api/flashcards` - Create flashcard
- `PUT /api/flashcards/:id` - Update flashcard
- `DELETE /api/flashcards/:id` - Delete flashcard

### Mock Tests

- `GET /api/mock-tests` - Get all mock tests
- `GET /api/mock-tests/:id` - Get test details
- `POST /api/mock-tests` - Create mock test
- `POST /api/mock-tests/:id/submit` - Submit test answers

### Progress

- `GET /api/progress` - Get progress data
- `POST /api/progress` - Update progress
- `GET /api/progress/weekly-stats` - Get weekly statistics

## 🎯 Usage Guide

### 1. **Create an Account**

- Navigate to `/register`
- Fill in your details
- Login with credentials

### 2. **Set Up Your Profile**

- Go to Profile page
- Select your learning style (Visual/Auditory/Reading/Kinesthetic)
- Set daily study hours and Pomodoro preferences

### 3. **Plan Your Study**

- Use Daily Planner to schedule tasks
- Or generate AI study plan with exam date and syllabus

### 4. **Track Your Progress**

- View beautiful charts on Progress page
- Monitor study time, tasks, and Pomodoro sessions

### 5. **Use AI Features**

- Upload PDFs to generate flashcards
- Take mock tests and analyze weak topics
- Get personalized study recommendations

### 6. **Study with Pomodoro**

- Use the built-in timer for focused study sessions
- Track completed Pomodoro sessions

## 🔐 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Protected API routes
- Input validation
- File upload restrictions

## 🎨 Color Scheme

- **Primary**: Purple (#a855f7) → Pink (#ec4899)
- **Secondary**: Blue (#3b82f6) → Cyan (#06b6d4)
- **Accent**: Orange (#f97316) → Red (#ef4444)
- **Success**: Green (#10b981)

## 📝 Sample Data

### Sample Weakness Detector Request

```json
{
  "scores": [8, 5, 9, 3, 7],
  "topics": ["Algebra", "Calculus", "Geometry", "Statistics", "Trigonometry"],
  "totalQuestions": [10, 10, 10, 10, 10]
}
```

### Sample Study Plan Request

```json
{
  "title": "Final Exam Preparation",
  "syllabus": "Algebra, Calculus, Geometry, Statistics",
  "examDate": "2025-12-31",
  "weakTopics": [
    { "topic": "Calculus", "difficultyLevel": 8 },
    { "topic": "Statistics", "difficultyLevel": 9 }
  ],
  "hoursPerDay": 4
}
```

## 🐛 Troubleshooting

### Common Issues

**MongoDB Connection Error**

```bash
# Check if MongoDB is running
sudo systemctl status mongod

# Start MongoDB
sudo systemctl start mongod
```

**Port Already in Use**

```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Or change PORT in .env file
```

**OpenAI API Errors**

- Verify API key is correct
- Check API quota/billing
- Ensure OPENAI_API_KEY is set in .env

## 🚀 Deployment

### Backend (Render/Railway/Heroku)

1. Create new web service
2. Connect GitHub repository
3. Set environment variables
4. Deploy

### Frontend (Vercel/Netlify)

1. Connect GitHub repository
2. Set build command: `npm run build`
3. Set output directory: `dist`
4. Add environment variable: `VITE_API_URL`
5. Deploy

### Database (MongoDB Atlas)

1. Create free cluster
2. Get connection string
3. Update MONGODB_URI in backend .env

## 📄 License

MIT License - feel free to use this project for learning and development.

## 👥 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For issues or questions, please open an issue on GitHub.

---

**Made with ❤️ for students worldwide**

🌟 Star this repo if you find it helpful!
