# Fullstack Assignment

Local setup

1. Copy `.env.example` to `.env` and fill `MONGODB_URI` and `PORT` if necessary.

2. Start backend

```powershell
cd backend
npm install
npm run dev
```

3. Start frontend

```powershell
cd frontend
npm install
npm run dev
```

Notes

- **Important:** I replaced the hard-coded MongoDB connection string with an environment variable in `backend/server.js`. If credentials were previously committed, rotate passwords/keys in your database provider.
- The repository contains a `.env.example` showing the required env vars. Do NOT commit your real `.env` file.
