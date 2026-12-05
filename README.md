# InterviewCracker AI — Full Stack AI Interview Platform

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB Atlas account
- Google Gemini API key (free at aistudio.google.com)

---

## ⚙️ Backend Setup

```bash
cd backend

# 1. Install dependencies
npm install

# 2. Create .env file (copy from .env.example)
cp .env.example .env
# Fill in your MONGODB_URI, JWT_SECRET, GEMINI_API_KEY

# 3. Seed database with company & coding question data
node src/utils/seed.js

# 4. Start development server
npm run dev
```

Backend runs on: `http://localhost:5000`  
Health check: `http://localhost:5000/api/health`

---

## 🎨 Frontend Setup

```bash
cd frontend

# 1. Install dependencies
npm install

# 2. Set environment variable (already done)
# VITE_API_URL=http://localhost:5000/api

# 3. Start dev server
npm run dev
```

Frontend runs on: `http://localhost:5173`

---

## 🗃️ Project Structure

```
InterviewCracker-AI/
├── backend/
│   ├── src/
│   │   ├── config/          # DB connection
│   │   ├── controllers/     # Business logic
│   │   ├── middleware/      # Auth, upload, error handler
│   │   ├── models/          # MongoDB schemas
│   │   ├── routes/          # API routes
│   │   ├── services/        # Gemini AI service
│   │   ├── utils/           # Seed script
│   │   └── server.js        # Entry point
│   └── uploads/             # Uploaded resumes
│
└── frontend/
    └── src/
        ├── api/             # Axios API client
        ├── context/         # Auth context
        ├── components/
        │   └── layout/      # DashboardLayout
        └── pages/
            ├── auth/        # Login, Register
            ├── dashboard/   # Dashboard
            ├── interview/   # Mock Interview, Session, Result, History
            ├── resume/      # Resume Analyzer
            ├── company/     # Company List & Detail
            ├── coding/      # Practice & Problem
            ├── mentor/      # AI Chat
            └── admin/       # Admin Panel
```

---

## 🌐 Deployment

### Backend → Render
1. Push `backend/` to GitHub
2. Create new Web Service on render.com
3. Set environment variables in Render dashboard
4. Build command: `npm install`
5. Start command: `npm start`

### Frontend → Vercel
1. Push `frontend/` to GitHub
2. Import project on vercel.com
3. Set `VITE_API_URL=https://your-backend.onrender.com/api`
4. Deploy!

---

## 🔑 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/profile` | Get profile |
| POST | `/api/interviews/generate` | AI questions |
| POST | `/api/interviews/evaluate` | Evaluate answer |
| POST | `/api/interviews/complete` | Finish interview |
| GET | `/api/interviews/history` | Interview history |
| POST | `/api/resume/upload` | Upload & analyze resume |
| GET | `/api/company/list` | All companies |
| GET | `/api/company/:slug` | Company details |
| GET | `/api/dashboard/stats` | Dashboard stats |
| POST | `/api/mentor/chat` | AI mentor chat |
| GET | `/api/coding/questions` | Coding problems |
| GET | `/api/admin/stats` | Platform stats |

---

## 🤖 AI Features (Google Gemini 1.5 Flash)

- **Interview Generation**: Role + experience + skills → personalized questions
- **Answer Evaluation**: Detailed scoring (0-10), strengths, weaknesses, suggestions
- **Resume Analysis**: ATS score, keyword gaps, improvement tips
- **Career Mentor**: Conversational AI for career guidance

---

## 📝 Environment Variables

### Backend (.env)
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://...
JWT_SECRET=your_super_secret_key
JWT_EXPIRE=30d
GEMINI_API_KEY=your_gemini_key
CLIENT_URL=http://localhost:5173
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
```
