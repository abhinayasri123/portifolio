from __future__ import annotations

import os
from contextlib import asynccontextmanager
from pathlib import Path
from typing import Optional

from fastapi import FastAPI, Header, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, StreamingResponse
from fastapi.staticfiles import StaticFiles

from ai_presenter import generate_presenter_reply
from database import (
    get_stats_counts,
    increment_visits,
    init_db,
    list_contact_messages,
    log_chat,
    save_contact_message,
)
from models import ChatMessageIn, ChatMessageOut, ContactMessageIn, ContactMessageOut, StatsOut
from portfolio_data import PORTFOLIO_DATA, get_content_counts
from resume_pdf import build_resume_pdf

FRONTEND_DIST = Path(__file__).resolve().parent.parent / "frontend" / "dist"


@asynccontextmanager
async def lifespan(_app: FastAPI):
    init_db()
    yield


app = FastAPI(
    title="Abhinaya Sri Gasi — Portfolio API",
    version="1.0.0",
    description="FastAPI + SQLite backend powering Abhinaya Sri Gasi's AI/ML Portfolio.",
    lifespan=lifespan,
)

allowed_origins = [
    origin.strip()
    for origin in os.getenv(
        "CORS_ORIGINS",
        "http://localhost:5173,http://127.0.0.1:5173,http://localhost:8000,http://127.0.0.1:8000",
    ).split(",")
    if origin.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/health")
def health_check() -> dict:
    return {
        "status": "ok",
        "service": "abhinaya-portfolio-backend",
        "database": "sqlite",
        "frontend_built": FRONTEND_DIST.exists(),
    }


@app.get("/api/portfolio")
def get_portfolio() -> dict:
    return {
        **PORTFOLIO_DATA,
        "counts": get_content_counts(),
    }


@app.get("/api/stats", response_model=StatsOut)
def get_stats() -> StatsOut:
    db_counts = get_stats_counts()
    return StatsOut(
        visits=db_counts["visits"],
        messages=db_counts["messages"],
        chat_queries=db_counts["chat_queries"],
        content_counts=get_content_counts(),
    )


@app.post("/api/visit")
def record_visit() -> dict:
    total = increment_visits()
    return {"visits": total}


@app.post("/api/contact", response_model=ContactMessageOut, status_code=201)
def submit_contact(payload: ContactMessageIn) -> ContactMessageOut:
    if "@" not in payload.email or "." not in payload.email.split("@")[-1]:
        raise HTTPException(status_code=422, detail="Please enter a valid email address.")
    saved = save_contact_message(
        name=payload.name,
        email=payload.email,
        subject=payload.subject,
        message=payload.message,
    )
    return ContactMessageOut(**saved)


@app.get("/api/messages", response_model=list[ContactMessageOut])
def get_messages(
    limit: int = Query(default=50, ge=1, le=200),
    x_admin_token: Optional[str] = Header(default=None),
) -> list[ContactMessageOut]:
    expected = os.getenv("CONTACT_ADMIN_TOKEN")
    if expected and x_admin_token != expected:
        raise HTTPException(status_code=401, detail="Invalid admin token.")
    return [ContactMessageOut(**row) for row in list_contact_messages(limit=limit)]


@app.post("/api/chat", response_model=ChatMessageOut)
async def presenter_chat(payload: ChatMessageIn) -> ChatMessageOut:
    result = await generate_presenter_reply(payload.message)
    log_chat(
        session_id=payload.session_id or "default",
        user_message=payload.message,
        assistant_reply=result["reply"],
        mode=result["mode"],
    )
    return ChatMessageOut(**result)


@app.get("/api/resume")
def get_resume_json() -> dict:
    return {
        "profile": PORTFOLIO_DATA["profile"],
        "education": PORTFOLIO_DATA["education"],
        "experience": PORTFOLIO_DATA["experience"],
        "projects": PORTFOLIO_DATA["projects"],
        "skills": PORTFOLIO_DATA["skills"],
        "certifications": PORTFOLIO_DATA["certifications"],
        "achievements": PORTFOLIO_DATA["achievements"],
        "profiles": PORTFOLIO_DATA["profiles"],
        "meta": PORTFOLIO_DATA["resumeMeta"],
    }


@app.get("/api/resume/download")
def download_resume_pdf() -> StreamingResponse:
    pdf_buffer = build_resume_pdf()
    filename = PORTFOLIO_DATA["resumeMeta"]["filename"]
    return StreamingResponse(
        pdf_buffer,
        media_type="application/pdf",
        headers={"Content-Disposition": f'attachment; filename="{filename}"'},
    )


if (FRONTEND_DIST / "assets").exists():
    app.mount("/assets", StaticFiles(directory=FRONTEND_DIST / "assets"), name="assets")


@app.get("/{full_path:path}", include_in_schema=False)
def serve_spa(full_path: str):
    if full_path.startswith("api/"):
        raise HTTPException(status_code=404, detail="API route not found.")
    if not FRONTEND_DIST.exists():
        return {
            "message": "Backend is running. Build the frontend (`npm run build`) to serve the UI here.",
            "api_docs": "/docs",
        }
    target = FRONTEND_DIST / full_path
    if full_path and target.is_file():
        return FileResponse(target)
    return FileResponse(FRONTEND_DIST / "index.html")
