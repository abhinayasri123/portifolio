# Abhinaya Sri Gasi — Resume-Synced Full-Stack Portfolio

Redesigned and updated from `https://premium-portfolio-we-2kuv.bolt.host` to match Abhinaya Sri Gasi's latest PDF resume, with a complete **React + Vite + Tailwind CSS frontend** and **Python FastAPI + SQLite backend**.

## Structure

- `backend/` — FastAPI REST API, SQLite persistence (`portfolio.db`), resume-grounded AI Presenter (`/api/chat` with optional Groq/Gemini LLM upgrade), and ReportLab ATS-friendly PDF resume generator (`/api/resume/download`).
- `frontend/` — React 18 + Vite + Tailwind CSS single-page app replicating the midnight navy (`#060d2a`) + electric cyan (`#00d4ff`) + `Inter` / `Playfair Display` / `JetBrains Mono` visual system with all 11 resume-synced sections, particle canvas, AI Digital Presenter entry splash, floating AI chat widget, interactive project carousel + modal, and live online resume preview.

## Quick Start

```powershell
# 1. Install frontend packages & build
cd frontend
npm install
npm run build

# 2. Run unified server (serves both API and built UI on http://127.0.0.1:8000)
cd ..\backend
python -m uvicorn main:app --host 127.0.0.1 --port 8000 --reload
```

Or simply run `.\run.ps1` from the project root.

### Optional Custom Portrait
Place your portrait photo at `frontend/public/avatar.jpg`. If omitted, the UI displays the glowing `ASG` monogram avatar automatically.

## Backend API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Health check & DB/build status |
| `GET` | `/api/portfolio` | Complete resume-synced portfolio JSON + counts |
| `GET` | `/api/stats` | Live visits, contact messages, chat logs & content counts |
| `POST` | `/api/visit` | Increments visitor counter in SQLite |
| `POST` | `/api/contact` | Validates & saves contact message in SQLite |
| `GET` | `/api/messages` | Lists saved messages (optional `X-Admin-Token` guard) |
| `POST` | `/api/chat` | AI Digital Presenter Q&A (Groq/Gemini or local resume RAG) |
| `GET` | `/api/resume` | Structured resume JSON |
| `GET` | `/api/resume/download` | Streams freshly generated `Abhinaya_Sri_Gasi_Resume.pdf` |
