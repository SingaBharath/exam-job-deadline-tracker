# Exam and Job Deadline Tracker

Students often miss application deadlines because exam and job notices are scattered across websites, PDFs, and messaging apps. This MERN stack web application lets students save notices and track upcoming deadlines in one place.

## Live Links

- **Frontend**: https://exam-job-deadline-tracker.vercel.app
- **Backend API Base URL**: `https://exam-job-deadline-tracker-api.vercel.app/api` *(serves `/api/auth/*` and `/api/notices/*`)*
- **Health Check**: https://exam-job-deadline-tracker-api.vercel.app/api/health
- **GitHub Repository**: https://github.com/SingaBharath/exam-job-deadline-tracker

## Features

1. **Authentication**: Register, log in, and log out using JWT and bcrypt.
2. **Notice Management (CRUD)**: Create, view, edit, and delete notices with:
   - Title
   - Organisation
   - Category (`exam` / `job`)
   - Deadline
   - Official link (optional)
   - Notes (optional)
   - Status (`saved` / `applied` / `done`)
3. **Search, Filter & Sort**: Search by title, filter by category and status, and sort by deadline (soonest or latest first).
4. **Deadline Highlights**: Automatically highlights notices due within **7 days** (amber) and marks **expired** notices (red).
5. **User Isolation**: Every user can access only their own notices.

## Tech Stack

- **Frontend (`client/`)**: React, Vite, React Router, plain CSS
- **Backend (`server/`)**: Node.js, Express, Mongoose
- **Database**: MongoDB Atlas (free tier)
- **Authentication**: JWT (`jsonwebtoken`) and `bcryptjs`
- **Testing**: Jest, Supertest, `mongodb-memory-server`

## Architecture

```text
.
├── client/src/
│   ├── api/            # Fetch wrapper and auth/notice API helpers
│   ├── components/     # Navbar, ProtectedRoute, FilterBar, NoticeCard, NoticeForm
│   ├── context/        # AuthContext (session state)
│   └── pages/          # LoginPage, RegisterPage, DashboardPage, NoticeFormPage
└── server/
    ├── src/
    │   ├── config/     # Environment config and MongoDB connection
    │   ├── models/     # Mongoose schemas (User, Notice)
    │   ├── routes/     # Express route definitions
    │   ├── controllers/# HTTP request/response handlers
    │   ├── services/   # Business logic and database queries
    │   ├── middleware/ # JWT auth guard, input validation, central error handler
    │   ├── app.js      # Express app (exported for Supertest)
    │   └── server.js   # Connects to MongoDB and starts HTTP server
    └── tests/          # Automated API tests
```

## Setup

### Prerequisites
- Node.js (LTS version recommended)
- A free [MongoDB Atlas](https://www.mongodb.com/atlas) account and cluster

### 1. Environment Variables

**Server** (`server/.env`):
```powershell
cd server
Copy-Item .env.example .env
```
Edit `server/.env` and fill in:
- `MONGO_URI`: Your MongoDB Atlas connection string
- `JWT_SECRET`: A long random string
- `CLIENT_URL`: `http://localhost:5173` (default)

**Client** (`client/.env`):
```powershell
cd client
Copy-Item .env.example .env
```
`VITE_API_URL` defaults to `http://localhost:5000/api`.

### 2. Install Dependencies

```powershell
# Backend
cd server
npm install

# Frontend
cd ..\client
npm install
```

## Running the App

Start the backend and frontend in two separate terminals:

```powershell
# Terminal 1 - Backend (http://localhost:5000)
cd server
npm run dev

# Terminal 2 - Frontend (http://localhost:5173)
cd client
npm run dev
```

## Running Automated Tests

```powershell
cd server
npm test
```

Tests run against an in-memory MongoDB instance (`mongodb-memory-server`), so they do not modify your Atlas database.

## Screenshots

- **Login / Register**: `![Login Screen](docs/screenshots/login.png)` *(placeholder)*
- **Dashboard with Urgent & Expired Deadlines**: `![Dashboard](docs/screenshots/dashboard.png)` *(placeholder)*
- **Add / Edit Notice Form**: `![Notice Form](docs/screenshots/notice-form.png)` *(placeholder)*

## Known Limitations

- Logout is handled client-side by removing the JWT from `localStorage` (no server-side token blocklist).
- No email/push notifications or calendar sync for upcoming deadlines.
- Notice search uses a MongoDB regex match on the title field rather than full-text indexing.
- Deadline highlighting is calculated using the browser's local date.

## AI Development Experience

I used an AI coding assistant throughout this project in structured phases—planning the architecture and data models, building the backend and frontend, writing automated tests, configuring MongoDB Atlas, pushing to GitHub, and deploying to Vercel.

**What helped the most:**
- Breaking the work into clear phases made it easy to understand how the MERN layers (`config`, `models`, `routes`, `controllers`, `services`, `middleware`) fit together.
- MongoDB concepts (collections, documents, schemas, `ObjectId`, and user-scoped queries) were explained in plain terms as each file was written.
- Setting up automated tests with Jest, Supertest, and `mongodb-memory-server` caught issues quickly without touching the live Atlas database.

**Real issues we ran into and fixed:**
- **Missing Node.js/npm**: Installed Node.js LTS via `winget`, refreshed `PATH`, and verified versions before installing dependencies.
- **Jest hook timeout**: `tests/notices.test.js` initially hit Jest's default 5-second `beforeAll` timeout while `mongodb-memory-server` started up; increasing the hook timeout to 30 seconds fixed it, and all 13/13 tests passed.
- **MongoDB Atlas auth error**: The first connection failed with `bad auth : authentication failed` because the `<` and `>` angle brackets were still around the password in `server/.env`. Removing them fixed the connection immediately.
- **Nested Git repository**: `C:\Users\hp` already had a parent `.git` repo for a different project, so we initialized a separate repository inside the project folder before pushing to GitHub.
- **Vercel serverless setup**: Added MongoDB connection caching across serverless invocations, CORS configuration via `CLIENT_URL`, and a SPA rewrite in `client/vercel.json` so refreshing React routes does not return a 404.

**Takeaway:**
Working with an AI assistant sped up scaffolding and troubleshooting, while still requiring me to verify every step—setting up Atlas and Vercel secrets safely in the dashboards, checking real test output, and testing the live deployed app in the browser.
