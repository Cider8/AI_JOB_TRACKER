AI Job Tracker — Complete Project Guide

Table of Contents

Project Overview
Full Feature Scope
Tech Stack
Folder Structure
Database Schema
API Endpoints
AI Integration Guide
Environment Variables
Deployment Guide
README (Copy-Paste Ready)


1. Project Overview
AI Job Tracker is a full-stack MERN application that helps job seekers manage their applications intelligently. Unlike a plain spreadsheet, it uses AI (Gemini API) to analyse job descriptions, highlight skill gaps, generate match scores, and suggest interview prep tips — all in one place.
Target Users: Freshers and early-career developers actively applying for software roles.
Core Problem Solved: Job seekers lose track of applications, don't know which JDs match their profile, and don't prepare specifically per role. This app fixes all three.

2. Full Feature Scope
Module 1 — Authentication

User registration (name, email, password)
User login with JWT (JSON Web Token)
Protected routes — all job data is user-specific
Token stored in memory (not localStorage) for security
Auto-logout on token expiry

Module 2 — Job Management (CRUD)

Add a new job application (title, company, status, job description link, notes, date applied)
Edit any job detail inline
Delete a job application
Filter jobs by status (Applied / Interview / Offer / Rejected)
Search jobs by company name or role title

Module 3 — Kanban Board

Visual board with 4 columns: Applied → Interview → Offer → Rejected
Drag and drop job cards between columns (status auto-updates in DB)
Each card shows: company logo initial, role title, date applied, match score badge
Click card to expand full details + notes

Module 4 — AI-Powered JD Analysis ⭐

Paste any job description into the "Analyse JD" panel
Gemini API returns:

Match Score (0–100) based on your skill profile
Required Skills found in the JD
Missing Skills you should highlight or learn
3 Interview Prep Tips tailored to the role


Analysis result saved to MongoDB alongside the job
Re-analyse anytime if JD changes

Module 5 — Dashboard & Stats

Total applications count
Applications by status (pie/bar chart)
Weekly application activity (line chart)
Average match score across all applications
Top companies applied to

Module 6 — Notes & Timeline

Per-job activity log: add notes with timestamps
Log interview rounds (Round 1, HR, Technical, Final)
Mark important dates (interview date, deadline, offer expiry)

Module 7 — Profile (Skills Store)

User fills in their skills once (e.g. React, Node.js, MongoDB)
AI uses this profile for all match score calculations
Edit skills anytime — re-analysis updates scores


3. Tech Stack
LayerTechnologyWhyFrontendReact.js (Vite)Fast dev server, familiar from your workStylingTailwind CSSRapid UI, already in your skill setDrag & Drop@dnd-kit/coreLightweight, actively maintainedChartsRechartsSimple React-native chartsBackendNode.js + Express.jsYour core stackDatabaseMongoDB + MongooseFlexible schema, Atlas free tierAuthJWT + bcryptjsStateless auth, same as Book Store projectAIGoogle Gemini APIFree tier, simple REST call, no prior AI XP neededHTTP ClientAxiosInterceptors for auth headersDeploymentVercel (FE) + Render (BE) + Atlas (DB)All free tier

4. Folder Structure
ai-job-tracker/
│
├── client/                          # React frontend (Vite)
│   ├── public/
│   │   └── favicon.ico
│   ├── src/
│   │   ├── api/                     # All axios API calls (no fetch in components)
│   │   │   ├── axiosInstance.js     # Base axios config + auth interceptor
│   │   │   ├── jobsApi.js           # getJobs, addJob, updateJob, deleteJob, analyseJob
│   │   │   └── authApi.js           # login, register
│   │   │
│   │   ├── components/              # Reusable UI components
│   │   │   ├── board/
│   │   │   │   ├── KanbanBoard.jsx  # DnD context wrapper, renders 4 columns
│   │   │   │   ├── KanbanColumn.jsx # Single column (droppable)
│   │   │   │   └── JobCard.jsx      # Draggable card with match score badge
│   │   │   ├── jobs/
│   │   │   │   ├── JobForm.jsx      # Add / edit job modal form
│   │   │   │   ├── JobDetail.jsx    # Expanded job panel (notes + AI result)
│   │   │   │   └── AnalysePanel.jsx # Paste JD + show AI analysis result
│   │   │   ├── dashboard/
│   │   │   │   ├── StatCard.jsx     # Metric card (count, percentage)
│   │   │   │   └── ActivityChart.jsx# Recharts line chart
│   │   │   └── shared/
│   │   │       ├── Navbar.jsx
│   │   │       ├── Spinner.jsx
│   │   │       ├── Badge.jsx        # Status / match score badge
│   │   │       └── ProtectedRoute.jsx
│   │   │
│   │   ├── context/
│   │   │   └── AuthContext.jsx      # Global user state + login/logout
│   │   │
│   │   ├── hooks/                   # Custom React hooks
│   │   │   ├── useJobs.js           # Fetch, add, update, delete jobs
│   │   │   ├── useAuth.js           # Login, register, current user
│   │   │   └── useAnalyse.js        # Trigger AI analysis, handle loading state
│   │   │
│   │   ├── pages/
│   │   │   ├── Board.jsx            # Kanban board page
│   │   │   ├── Dashboard.jsx        # Stats overview page
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── Profile.jsx          # Edit user skills
│   │   │
│   │   ├── utils/
│   │   │   ├── constants.js         # STATUS_COLUMNS, API_BASE_URL
│   │   │   └── helpers.js           # formatDate, getMatchColor
│   │   │
│   │   ├── App.jsx                  # Routes setup (React Router v6)
│   │   ├── main.jsx
│   │   └── index.css                # Tailwind base imports
│   │
│   ├── .env                         # VITE_API_BASE_URL
│   ├── vite.config.js
│   └── package.json
│
├── server/                          # Express backend
│   ├── config/
│   │   └── db.js                    # Mongoose connect()
│   │
│   ├── models/
│   │   ├── User.js                  # User schema (name, email, password, skills[])
│   │   └── Job.js                   # Job schema (see Section 5)
│   │
│   ├── routes/
│   │   ├── auth.routes.js           # POST /api/auth/register, /login
│   │   ├── job.routes.js            # CRUD routes for /api/jobs
│   │   └── ai.routes.js             # POST /api/jobs/:id/analyse
│   │
│   ├── controllers/
│   │   ├── auth.controller.js       # register(), login()
│   │   ├── job.controller.js        # getAllJobs(), createJob(), updateJob(), deleteJob()
│   │   └── ai.controller.js         # analyseJob()
│   │
│   ├── middleware/
│   │   ├── auth.middleware.js       # verifyToken — protect routes
│   │   └── error.middleware.js      # Global error handler
│   │
│   ├── services/
│   │   └── gemini.service.js        # Gemini API call logic (isolated, easy to swap)
│   │
│   ├── .env                         # MONGO_URI, JWT_SECRET, GEMINI_API_KEY, PORT
│   ├── server.js                    # Express app entry point
│   └── package.json
│
├── .gitignore
└── README.md

5. Database Schema
User Model (models/User.js)
javascriptconst UserSchema = new mongoose.Schema({
  name:      { type: String, required: true, trim: true },
  email:     { type: String, required: true, unique: true, lowercase: true },
  password:  { type: String, required: true },           // bcrypt hashed
  skills:    { type: [String], default: [] },            // ['React', 'Node.js', 'MongoDB']
}, { timestamps: true });
Job Model (models/Job.js)
javascriptconst NoteSchema = new mongoose.Schema({
  text:      { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

const AIResultSchema = new mongoose.Schema({
  matchScore:     { type: Number },                      // 0–100
  requiredSkills: { type: [String], default: [] },
  missingSkills:  { type: [String], default: [] },
  prepTips:       { type: [String], default: [] },
  analysedAt:     { type: Date },
});

const JobSchema = new mongoose.Schema({
  user:           { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title:          { type: String, required: true },
  company:        { type: String, required: true },
  status:         {
    type: String,
    enum: ['Applied', 'Interview', 'Offer', 'Rejected'],
    default: 'Applied',
  },
  jobDescription: { type: String, default: '' },         // full JD text pasted by user
  jdLink:         { type: String, default: '' },         // optional URL
  notes:          { type: [NoteSchema], default: [] },
  aiResult:       { type: AIResultSchema, default: null },
  appliedDate:    { type: Date, default: Date.now },
  interviewDate:  { type: Date, default: null },
}, { timestamps: true });

6. API Endpoints
Auth Routes — /api/auth
MethodEndpointDescriptionAuth RequiredPOST/registerCreate new userNoPOST/loginLogin, returns JWTNo
Job Routes — /api/jobs
MethodEndpointDescriptionAuth RequiredGET/Get all jobs for logged-in userYesPOST/Create new jobYesGET/:idGet single jobYesPATCH/:idUpdate job (status, notes, etc.)YesDELETE/:idDelete jobYesPOST/:id/analyseTrigger Gemini AI analysisYesPOST/:id/notesAdd a note to job timelineYes
User Routes — /api/user
MethodEndpointDescriptionAuth RequiredGET/profileGet user + skillsYesPATCH/skillsUpdate skills arrayYes

7. AI Integration Guide
Getting your Gemini API Key (free)

Go to https://aistudio.google.com/app/apikey
Sign in with Google → click "Create API Key"
Copy the key → paste into server/.env as GEMINI_API_KEY

The Gemini Service (services/gemini.service.js)
javascriptconst { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function analyseJobDescription(jobDescription, userSkills) {
  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

  const prompt = `
You are a career coach and technical recruiter.

A candidate has these skills: ${userSkills.join(', ')}.

Here is a job description:
"""
${jobDescription}
"""

Respond ONLY with valid JSON (no markdown, no explanation):
{
  "matchScore": <number 0-100>,
  "requiredSkills": [<list of technical skills mentioned in the JD>],
  "missingSkills": [<skills in requiredSkills that the candidate does NOT have>],
  "prepTips": [<3 specific interview prep tips for this exact role>]
}
`;

  const result = await model.generateContent(prompt);
  const text = result.response.text();

  // Strip markdown code fences if Gemini adds them
  const clean = text.replace(/```json|```/g, '').trim();
  return JSON.parse(clean);
}

module.exports = { analyseJobDescription };
The AI Controller (controllers/ai.controller.js)
javascriptconst Job  = require('../models/Job');
const User = require('../models/User');
const { analyseJobDescription } = require('../services/gemini.service');

exports.analyseJob = async (req, res) => {
  try {
    const job  = await Job.findOne({ _id: req.params.id, user: req.user.id });
    if (!job) return res.status(404).json({ message: 'Job not found' });

    const user = await User.findById(req.user.id);
    if (!user.skills.length)
      return res.status(400).json({ message: 'Please add your skills in Profile first' });

    const aiResult = await analyseJobDescription(job.jobDescription, user.skills);

    job.aiResult = { ...aiResult, analysedAt: new Date() };
    await job.save();

    res.json({ success: true, aiResult: job.aiResult });
  } catch (err) {
    console.error('Gemini error:', err.message);
    res.status(500).json({ message: 'AI analysis failed. Try again.' });
  }
};

8. Environment Variables
server/.env
PORT=5000
MONGO_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/ai-job-tracker
JWT_SECRET=your_super_secret_key_here
GEMINI_API_KEY=your_gemini_api_key_here
CLIENT_URL=http://localhost:5173
client/.env
VITE_API_BASE_URL=http://localhost:5000/api

9. Deployment Guide
Step 1 — MongoDB Atlas (Database)

Create free account at https://cloud.mongodb.com
Create a free M0 cluster
Create a database user → whitelist IP 0.0.0.0/0 (for Render)
Copy connection string → paste as MONGO_URI in Render env vars

Step 2 — Render (Backend)

Push your server/ folder to GitHub
Go to https://render.com → New → Web Service
Connect your GitHub repo → set root directory to server
Build command: npm install
Start command: node server.js
Add all env vars from server/.env in the Render dashboard
Copy the Render URL (e.g. https://ai-job-tracker-api.onrender.com)

Step 3 — Vercel (Frontend)

Go to https://vercel.com → Import your GitHub repo
Set root directory to client
Framework preset: Vite
Add env var: VITE_API_BASE_URL=https://ai-job-tracker-api.onrender.com/api
Deploy → copy your Vercel URL

Step 4 — Update CORS
In server.js, update CLIENT_URL env var to your Vercel URL so cross-origin requests work.

10. README (Copy-Paste Ready)

AI Job Tracker

A full-stack MERN application that helps you manage job applications and uses AI to analyse job descriptions, score your match, and suggest interview prep — all in one place.

Live Demo: your-vercel-url.vercel.app

Features

Kanban Board — drag and drop applications across Applied, Interview, Offer, and Rejected columns
AI JD Analyser — paste any job description to get a match score, skill gap analysis, and tailored prep tips powered by Google Gemini
Dashboard — real-time stats showing your application pipeline, weekly activity, and average match score
Notes & Timeline — log interview rounds, feedback, and important dates per application
Skill Profile — store your skills once; the AI uses them for every analysis
JWT Auth — secure, user-specific data with token-based authentication


Tech Stack
Frontend: React.js (Vite), Tailwind CSS, @dnd-kit/core, Recharts, Axios
Backend: Node.js, Express.js, MongoDB, Mongoose, JWT, bcryptjs
AI: Google Gemini 1.5 Flash API
Deployed on: Vercel (frontend) · Render (backend) · MongoDB Atlas (database)

Getting Started
Prerequisites

Node.js v18+
MongoDB Atlas account (free)
Google Gemini API key (free at aistudio.google.com)

Installation
bash# Clone the repository
git clone https://github.com/yourusername/ai-job-tracker.git
cd ai-job-tracker

# Install backend dependencies
cd server && npm install

# Install frontend dependencies
cd ../client && npm install
Environment Setup
Create server/.env:
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
CLIENT_URL=http://localhost:5173
Create client/.env:
VITE_API_BASE_URL=http://localhost:5000/api
Running Locally
bash# Terminal 1 — Backend
cd server && node server.js

# Terminal 2 — Frontend
cd client && npm run dev
App runs at http://localhost:5173

How the AI Works

Add a job and paste the full job description into the "Analyse JD" field
Go to your Profile and add your skills (e.g. React, Node.js, MongoDB)
Click "Analyse" on any job card
The Gemini API reads the JD against your skill profile and returns:

A match score (0–100)
Required skills extracted from the JD
Skills you're missing to target in your prep
3 interview prep tips specific to that role




Project Structure
ai-job-tracker/
├── client/          # React + Vite frontend
│   └── src/
│       ├── api/     # Axios API calls
│       ├── components/
│       ├── context/ # Auth context
│       ├── hooks/   # Custom hooks
│       └── pages/
└── server/          # Node + Express backend
    ├── controllers/
    ├── models/      # Mongoose schemas
    ├── routes/
    ├── middleware/
    └── services/    # Gemini API service

API Reference
MethodEndpointDescriptionPOST/api/auth/registerRegister a new userPOST/api/auth/loginLogin and receive JWTGET/api/jobsGet all jobs for current userPOST/api/jobsCreate a new jobPATCH/api/jobs/:idUpdate job details or statusDELETE/api/jobs/:idDelete a jobPOST/api/jobs/:id/analyseRun AI analysis on a jobPATCH/api/user/skillsUpdate user skill profile

Screenshots

Add screenshots of your Kanban board, Dashboard, and AI analysis panel here after building.


What I Learned

Integrating a generative AI API (Google Gemini) into a production-style MERN app for the first time
Designing prompts that return structured JSON reliably and parsing them defensively
Building a drag-and-drop Kanban board with @dnd-kit and syncing state to MongoDB
Structuring a scalable Express backend with separated controllers, services, and middleware


Future Improvements

Email reminders for upcoming interview dates
Resume upload — AI compares resume directly to JD (no manual skill entry)
Chrome extension to auto-import JDs from LinkedIn / Naukri
Export application history to CSV


