# Exam and Job Deadline Tracker

Students often miss application deadlines because exam and job notices are scattered across websites, PDFs, and messaging apps. This MERN stack web application lets students save notices and track upcoming deadlines in one place.

## Live Links

- **Frontend**: https://exam-job-deadline-tracker.vercel.app
- **Backend API**: https://exam-job-deadline-tracker-api.vercel.app/api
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

*(Write your own reflection here.)*
