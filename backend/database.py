from __future__ import annotations

import sqlite3
from contextlib import closing
from pathlib import Path
from typing import Any

DB_PATH = Path(__file__).resolve().parent / "portfolio.db"


def get_connection() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db() -> None:
    with closing(get_connection()) as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS contact_messages (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL,
                subject TEXT NOT NULL,
                message TEXT NOT NULL,
                created_at TEXT NOT NULL DEFAULT (datetime('now'))
            )
            """
        )
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS chat_logs (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                session_id TEXT NOT NULL,
                user_message TEXT NOT NULL,
                assistant_reply TEXT NOT NULL,
                mode TEXT NOT NULL,
                created_at TEXT NOT NULL DEFAULT (datetime('now'))
            )
            """
        )
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS site_metrics (
                key TEXT PRIMARY KEY,
                value INTEGER NOT NULL DEFAULT 0
            )
            """
        )
        conn.execute(
            "INSERT OR IGNORE INTO site_metrics (key, value) VALUES ('visits', 0)"
        )
        conn.commit()


def increment_visits() -> int:
    with closing(get_connection()) as conn:
        conn.execute(
            "UPDATE site_metrics SET value = value + 1 WHERE key = 'visits'"
        )
        row = conn.execute(
            "SELECT value FROM site_metrics WHERE key = 'visits'"
        ).fetchone()
        conn.commit()
        return int(row["value"]) if row else 1


def save_contact_message(
    name: str, email: str, subject: str, message: str
) -> dict[str, Any]:
    with closing(get_connection()) as conn:
        cursor = conn.execute(
            """
            INSERT INTO contact_messages (name, email, subject, message)
            VALUES (?, ?, ?, ?)
            """,
            (name.strip(), email.strip(), subject.strip(), message.strip()),
        )
        row = conn.execute(
            "SELECT id, name, email, subject, message, created_at "
            "FROM contact_messages WHERE id = ?",
            (cursor.lastrowid,),
        ).fetchone()
        conn.commit()
        return dict(row)


def list_contact_messages(limit: int = 50) -> list[dict[str, Any]]:
    with closing(get_connection()) as conn:
        rows = conn.execute(
            "SELECT id, name, email, subject, message, created_at "
            "FROM contact_messages ORDER BY id DESC LIMIT ?",
            (limit,),
        ).fetchall()
        return [dict(row) for row in rows]


def log_chat(
    session_id: str, user_message: str, assistant_reply: str, mode: str
) -> None:
    with closing(get_connection()) as conn:
        conn.execute(
            """
            INSERT INTO chat_logs (session_id, user_message, assistant_reply, mode)
            VALUES (?, ?, ?, ?)
            """,
            (session_id, user_message, assistant_reply, mode),
        )
        conn.commit()


def get_stats_counts() -> dict[str, int]:
    with closing(get_connection()) as conn:
        visits_row = conn.execute(
            "SELECT value FROM site_metrics WHERE key = 'visits'"
        ).fetchone()
        messages_row = conn.execute(
            "SELECT COUNT(*) AS cnt FROM contact_messages"
        ).fetchone()
        chats_row = conn.execute(
            "SELECT COUNT(*) AS cnt FROM chat_logs"
        ).fetchone()
        return {
            "visits": int(visits_row["value"]) if visits_row else 0,
            "messages": int(messages_row["cnt"]) if messages_row else 0,
            "chat_queries": int(chats_row["cnt"]) if chats_row else 0,
        }
