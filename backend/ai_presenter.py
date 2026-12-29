from __future__ import annotations

import os
from typing import Optional
import httpx

from portfolio_data import PORTFOLIO_DATA

DEFAULT_QUICK_ACTIONS = ["Introduce", "Projects", "Skills", "Education", "Resume", "Contact"]


def _build_system_prompt() -> str:
    p = PORTFOLIO_DATA["profile"]
    edu = "\n".join(
        f"- {e['course']} at {e['institution']} ({e['score']}, {e['year']})"
        for e in PORTFOLIO_DATA["education"]
    )
    exp = "\n".join(
        f"- {x['role']} at {x['company']} ({x['period']}): " + " ".join(x["bullets"])
        for x in PORTFOLIO_DATA["experience"]
    )
    projs = "\n".join(
        f"- {pr['title']} [{pr['tag']}] ({', '.join(pr['tech'])}): {pr['summary']}"
        for pr in PORTFOLIO_DATA["projects"]
    )
    skills = "\n".join(
        f"- {g['category']}: {', '.join(g['items'])}"
        for g in PORTFOLIO_DATA["skills"]
    )
    certs = "\n".join(
        f"- {c['title']} ({c['issuer']}): {c['description']}"
        for c in PORTFOLIO_DATA["certifications"]
    )
    achs = "\n".join(f"- {a['description']}" for a in PORTFOLIO_DATA["achievements"])
    return (
        f"You are the friendly AI Digital Presenter for {p['name']}'s portfolio.\n"
        f"Answer concisely in 2-4 crisp sentences using ONLY these verified resume facts:\n\n"
        f"Role: {p['title']} | Location: {p['location']} | Email: {p['email']} | Phone: {p['phone']}\n"
        f"Summary: {p['summary']}\n\n"
        f"Education:\n{edu}\n\n"
        f"Experience:\n{exp}\n\n"
        f"Projects:\n{projs}\n\n"
        f"Skills:\n{skills}\n\n"
        f"Certifications:\n{certs}\n\n"
        f"Achievements:\n{achs}\n"
    )


def _local_presenter_reply(query: str) -> tuple[str, Optional[str]]:
    q = query.lower().strip()
    p = PORTFOLIO_DATA["profile"]

    if any(k in q for k in ["mindmesh", "agent", "hackathon", "prakalp", "groq", "gemini", "faiss"]):
        proj = PORTFOLIO_DATA["projects"][2]
        demo_note = (
            f" Try it live here: {proj['demoUrl']}"
            if proj.get("demoUrl", "").startswith("http")
            else ""
        )
        return (
            f"**{proj['title']} ({proj['tag']})** is a supervisor–worker multi-agent assistant "
            f"that routes queries to 16 specialized tools (weather, news, search, currency, email). "
            f"It combines planner & critic agents, image/PDF analysis, user login, goal mode, and "
            f"SQLite history using Python, Streamlit, Groq & Gemini APIs, and FAISS.{demo_note}",
            "projects",
        )

    if any(k in q for k in ["diabetic", "retinopathy", "healthcare", "cnn", "fedavg", "fastapi"]):
        proj = PORTFOLIO_DATA["projects"][0]
        demo_note = (
            f" Try it live here: {proj['demoUrl']}"
            if proj.get("demoUrl", "").startswith("http")
            else ""
        )
        return (
            f"**{proj['title']}** classifies retinal fundus images for diabetic retinopathy "
            f"severity using CNN, Deep Learning, OpenCV, and a FastAPI + HTML/CSS/JS portal. "
            f"It includes image preprocessing, EHR integration, a clinician-in-the-loop UI, "
            f"and a FedAvg federated learning simulation.{demo_note}",
            "projects",
        )

    if any(k in q for k in ["chess", "stockfish", "tkinter", "game"]):
        proj = PORTFOLIO_DATA["projects"][1]
        demo_note = (
            f" Try it live here: {proj['demoUrl']}"
            if proj.get("demoUrl", "").startswith("http")
            else ""
        )
        return (
            f"**{proj['title']}** uses Python, Tkinter, Stockfish AI, and python-chess. "
            f"It delivers intelligent move prediction, legal move validation, interactive "
            f"gameplay, video background, sound effects, and animations.{demo_note}",
            "projects",
        )

    if any(k in q for k in ["project", "built", "work", "portfolio"]):
        titles = ", ".join(pr["title"] for pr in PORTFOLIO_DATA["projects"])
        return (
            f"Abhinaya features 3 flagship projects: {titles}. "
            f"Use the Projects carousel to inspect each case study, architecture highlights, and tech stack!",
            "projects",
        )

    if any(k in q for k in ["skill", "tech", "stack", "language", "python", "sql", "tool", "dsa"]):
        summary_lines = [
            f"{g['category'].title()}: {', '.join(g['items'])}"
            for g in PORTFOLIO_DATA["skills"]
        ]
        return (
            "Her skills span 6 core areas — " + " | ".join(summary_lines[:4])
            + f". Plus {summary_lines[4]} and {summary_lines[5]}.",
            "skills",
        )

    if any(k in q for k in ["intern", "experience", "innovate", "summariz", "nlp"]):
        exp = PORTFOLIO_DATA["experience"][0]
        demo_note = f" Try the live demo here: {exp['demoUrl']}" if exp.get("demoUrl") else ""
        return (
            f"She worked as an **{exp['role']} at {exp['company']}** ({exp['period']}), "
            f"building an NLP-based Extractive Text Summarization system in Python using "
            f"tokenization, stop-word removal, and feature extraction — improving text "
            f"analysis efficiency by 30%.{demo_note}",
            "experience",
        )

    if any(k in q for k in ["educat", "college", "cgpa", "school", "ssc", "inter", "b.tech", "degree"]):
        edu_bits = [
            f"{e['course']} at {e['institution']} ({e['score']}, {e['year']})"
            for e in PORTFOLIO_DATA["education"]
        ]
        return "Her education track: " + "; ".join(edu_bits) + ".", "education"

    if any(k in q for k in ["certif", "oracle", "simplilearn", "coursera", "nptel", "infosys", "deloitte"]):
        certs = ", ".join(f"{c['title']} ({c['issuer']})" for c in PORTFOLIO_DATA["certifications"])
        return f"She holds 6 certifications: {certs}.", "certifications"

    if any(k in q for k in ["achieve", "award", "problem", "250", "vibe hack", "idea hack", "workshop"]):
        return (
            "Highlights: solved 250+ coding problems across platforms, maintains a 9.25/10 CGPA "
            "in B.Tech (CSE), participated in Vibe Hack 2.0 with recognition at Idea Hack 1.0, "
            "and attended a workshop on Web Development with AI.",
            "achievements",
        )

    if any(k in q for k in ["resume", "cv", "pdf", "download"]):
        return (
            "You can click **Download PDF** in the Resume section to get a freshly generated "
            "ATS-friendly PDF (`Abhinaya_Sri_Gasi_Resume.pdf`), or choose **View Online** to preview it right here.",
            "resume",
        )

    if any(k in q for k in ["contact", "email", "phone", "hire", "reach", "call", "location"]):
        return (
            f"You can reach Abhinaya at **{p['email']}** or **{p['phone']}** "
            f"({p['location']}). Feel free to submit the Contact form below — messages are stored directly in SQLite!",
            "contact",
        )

    if any(k in q for k in ["profile", "github", "linkedin", "leetcode", "geeksforgeeks", "hackerrank"]):
        return (
            "She is active on LinkedIn, GitHub, LeetCode, GeeksforGeeks, HackerRank, "
            "and her live Portfolio. Check the Profiles section for quick links!",
            "profiles",
        )

    if any(k in q for k in ["intro", "who", "about", "hello", "hi", "hey", "tell me"]):
        return (
            f"Hi! I'm {p['name']}'s AI Presenter. She is an aspiring {p['title']} "
            f"based in {p['location']}, currently pursuing B.Tech (CSE) at Ramachandra "
            f"College of Engineering with a 9.25 CGPA (Class of 2027). She specializes in "
            f"Python, Machine Learning, NLP, Computer Vision, and multi-agent AI systems "
            f"like MindMesh AI.",
            "about",
        )

    return (
        f"I can tell you about {p['name']}'s background, 3 projects (Diabetic Retinopathy Portal, "
        f"AI Chess Game, MindMesh AI), Innovate internship, 6 skill categories, education (9.25 CGPA), "
        f"6 certifications, achievements, or how to contact her. Try one of the quick buttons below!",
        None,
    )


async def generate_presenter_reply(query: str) -> dict:
    """Use Groq or Gemini when API keys are configured, else deterministic resume-grounded RAG."""
    groq_key = os.getenv("GROQ_API_KEY")
    gemini_key = os.getenv("GEMINI_API_KEY")
    _, suggested_section = _local_presenter_reply(query)

    if groq_key:
        try:
            async with httpx.AsyncClient(timeout=12.0) as client:
                resp = await client.post(
                    "https://api.groq.com/openai/v1/chat/completions",
                    headers={"Authorization": f"Bearer {groq_key}"},
                    json={
                        "model": os.getenv("GROQ_MODEL", "llama-3.1-8b-instant"),
                        "messages": [
                            {"role": "system", "content": _build_system_prompt()},
                            {"role": "user", "content": query},
                        ],
                        "temperature": 0.4,
                        "max_tokens": 220,
                    },
                )
                resp.raise_for_status()
                text = resp.json()["choices"][0]["message"]["content"].strip()
                return {
                    "reply": text,
                    "mode": "groq",
                    "suggested_section": suggested_section,
                    "quick_actions": DEFAULT_QUICK_ACTIONS,
                }
        except Exception:
            pass

    if gemini_key:
        try:
            model = os.getenv("GEMINI_MODEL", "gemini-2.0-flash")
            url = (
                f"https://generativelanguage.googleapis.com/v1beta/models/{model}"
                f":generateContent?key={gemini_key}"
            )
            async with httpx.AsyncClient(timeout=12.0) as client:
                resp = await client.post(
                    url,
                    json={
                        "contents": [
                            {
                                "role": "user",
                                "parts": [
                                    {"text": f"{_build_system_prompt()}\n\nUser question: {query}"}
                                ],
                            }
                        ]
                    },
                )
                resp.raise_for_status()
                text = (
                    resp.json()["candidates"][0]["content"]["parts"][0]["text"].strip()
                )
                return {
                    "reply": text,
                    "mode": "gemini",
                    "suggested_section": suggested_section,
                    "quick_actions": DEFAULT_QUICK_ACTIONS,
                }
        except Exception:
            pass

    reply, suggested_section = _local_presenter_reply(query)
    return {
        "reply": reply,
        "mode": "local-rag",
        "suggested_section": suggested_section,
        "quick_actions": DEFAULT_QUICK_ACTIONS,
    }
