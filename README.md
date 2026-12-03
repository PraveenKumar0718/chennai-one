# Chennai One Capstone

Intermediate-level individual project starter using:
- Frontend: React + Vite
- Backend: Node.js + Express
- Database/Auth: Supabase (PostgreSQL)
- Map: Leaflet + OpenStreetMap (map integration can be added next)

## 1. Requirements
Install Node.js (LTS) and VS Code.

## 2. Configure Supabase
1. Create a project at https://supabase.com/.
2. Open Project Settings -> API.
3. Copy the Project URL and `anon` key into `frontend/.env`.
4. Copy the Project URL and `service_role` key into `backend/.env`.
5. In Supabase SQL Editor, run `database/schema.sql`.

Never expose the Supabase `service_role` key in frontend code or commit either `.env` file to GitHub.

## 3. Install dependencies
Open two terminals from the project root.

Terminal 1:
```bash
cd backend
npm install
copy .env.example .env
npm run dev
```

Terminal 2:
```bash
cd frontend
npm install
copy .env.example .env
npm run dev
```
On Windows PowerShell, `Copy-Item .env.example .env` also works.

Frontend: http://localhost:5173
Backend: http://localhost:5000
Backend health check: http://localhost:5000/api/health

## 4. What is included
- Responsive React starter page
- Express API health endpoint and example places endpoint
- Supabase browser client for safe anon-key access under Row Level Security
- Supabase SQL schema for places, categories, and reports
- Environment variable templates

This is a starter foundation, not a finished city-services application. Add authentication, CRUD screens, map views, validation, and role-based access as project milestones.
