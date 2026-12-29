from __future__ import annotations

from typing import Literal, Optional
from pydantic import BaseModel, Field


class ContactMessageIn(BaseModel):
    name: str = Field(..., min_length=2, max_length=120)
    email: str = Field(..., min_length=5, max_length=160)
    subject: str = Field(..., min_length=2, max_length=180)
    message: str = Field(..., min_length=10, max_length=4000)


class ContactMessageOut(BaseModel):
    id: int
    name: str
    email: str
    subject: str
    message: str
    created_at: str


class ChatMessageIn(BaseModel):
    message: str = Field(..., min_length=1, max_length=1000)
    session_id: Optional[str] = Field(default="default", max_length=80)


class ChatMessageOut(BaseModel):
    reply: str
    mode: Literal["local-rag", "groq", "gemini"]
    suggested_section: Optional[str] = None
    quick_actions: list[str]


class StatsOut(BaseModel):
    visits: int
    messages: int
    chat_queries: int
    content_counts: dict
