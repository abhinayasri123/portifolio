from __future__ import annotations

"""Single source of truth for Abhinaya Sri Gasi's portfolio data,
derived directly from her latest resume PDF.
"""

PORTFOLIO_DATA: dict = {
    "profile": {
        "name": "Abhinaya Sri Gasi",
        "firstName": "Abhinaya",
        "lastName": "Sri Gasi",
        "initials": "ASG",
        "title": "AI/ML Engineer",
        "roles": [
            "AI/ML ENGINEER",
            "PYTHON & NLP DEVELOPER",
            "COMPUTER VISION BUILDER",
            "MULTI-AGENT AI ARCHITECT",
        ],
        "quote": "Engineer by craft, storyteller by instinct.",
        "summary": (
            "Aspiring AI/ML Engineer skilled in Python, C, SQL, Machine Learning, NLP, "
            "and Software Development. Experienced in building AI-powered and real-time "
            "applications, including a multi-agent assistant, with strong problem-solving "
            "and analytical skills. Strong foundation in DSA, OOP, DBMS, and Operating "
            "Systems, with a passion for building reliable and scalable software systems."
        ),
        "shortSummary": (
            "Aspiring AI/ML Engineer skilled in Python, C, SQL, Machine Learning, NLP, "
            "and Software Development — experienced in building AI-powered applications "
            "including a multi-agent assistant."
        ),
        "email": "abhinayagasi@gmail.com",
        "phone": "+91 9346411092",
        "location": "Eluru, Andhra Pradesh",
        "country": "India",
        "availability": "Available for AI/ML & SWE roles",
        "currentBadgeLabel": "Recent Experience",
        "currentBadgeText": "Innovate — AI & ML Intern",
        "heroStats": [
            {"value": "9.25", "label": "CGPA / 10", "accent": "cyan"},
            {"value": "250+", "label": "Problems Solved", "accent": "emerald"},
            {"value": "6", "label": "Certifications", "accent": "amber"},
        ],
        "pillars": [
            {
                "id": "ai-first",
                "title": "AI-First Mindset",
                "description": (
                    "I think in pipelines, models, and intelligent workflows — from CNN "
                    "medical imaging and NLP summarization to supervisor–worker agent systems."
                ),
                "accent": "cyan",
                "icon": "brain",
            },
            {
                "id": "builder",
                "title": "Builder at Heart",
                "description": (
                    "From FastAPI backends and SQLite persistence to interactive web and desktop "
                    "GUIs, I build reliable, end-to-end applications."
                ),
                "accent": "emerald",
                "icon": "rocket",
            },
            {
                "id": "purpose",
                "title": "Purpose-Driven",
                "description": (
                    "Every project solves a real problem — collaborative healthcare screening, "
                    "intelligent gameplay, and multi-tool autonomous productivity."
                ),
                "accent": "rose",
                "icon": "heart",
            },
        ],
    },
    "education": [
        {
            "id": "edu-btech",
            "course": "B.Tech (CSE)",
            "degree": "B.Tech — Computer Science & Engineering",
            "institution": "Ramachandra College of Engineering, Eluru",
            "score": "9.25 CGPA",
            "year": "2027",
            "highlight": "Maintaining a CGPA of 9.25/10 in B.Tech (CSE)",
        },
        {
            "id": "edu-inter",
            "course": "Intermediate",
            "degree": "Intermediate Education",
            "institution": "Sri Chaitanya Junior College, Eluru",
            "score": "96.6%",
            "year": "2023",
            "highlight": "Strong academic foundation in Mathematics and Sciences",
        },
        {
            "id": "edu-ssc",
            "course": "SSC",
            "degree": "Secondary School Certificate (SSC)",
            "institution": "St. Theresa's High School, Eluru",
            "score": "97.6%",
            "year": "2021",
            "highlight": "Distinction in Secondary Board Examinations",
        },
    ],
    "skills": [
        {
            "category": "LANGUAGES",
            "accent": "cyan",
            "items": ["Python", "C", "SQL"],
        },
        {
            "category": "WEB",
            "accent": "emerald",
            "items": ["HTML", "CSS", "JavaScript"],
        },
        {
            "category": "AI / ML",
            "accent": "sky",
            "items": ["Machine Learning", "NLP", "Computer Vision", "Data Preprocessing"],
        },
        {
            "category": "CS FUNDAMENTALS",
            "accent": "amber",
            "items": ["DSA", "OOP", "DBMS", "Operating Systems", "Computer Networks"],
        },
        {
            "category": "SOFTWARE DEVELOPMENT",
            "accent": "rose",
            "items": ["Application Development", "Problem Solving", "Coding", "Debugging"],
        },
        {
            "category": "TOOLS & LIBRARIES",
            "accent": "violet",
            "items": ["NumPy", "Pandas", "Scikit-learn", "OpenCV", "Git", "GitHub", "VS Code"],
        },
    ],
    "experience": [
        {
            "id": "exp-innovate",
            "role": "AI & ML Intern",
            "company": "Innovate",
            "period": "Jun 2025 – Jul 2025",
            "tech": ["Python", "NLP", "Text Processing"],
            "demoUrl": "https://textsummarizer-bds8qcylapqxn26bxa7nag.streamlit.app/",
            "demoLabel": "Live Text Summarizer Demo",
            "bullets": [
                "Developed NLP-based Extractive Text Summarization system using Python.",
                "Applied tokenization, stop-word removal, and feature extraction techniques.",
                "Enhanced text analysis efficiency by 30%.",
            ],
        }
    ],
    "projects": [
        {
            "id": "proj-dr-portal",
            "title": "Diabetic Retinopathy Screening Portal",
            "tag": "AI Healthcare",
            "year": "AI Healthcare",
            "subtitle": "CNN Severity Classification & Federated Learning Simulation",
            "summary": (
                "An AI-powered healthcare portal for diabetic retinopathy classification "
                "using CNN and retinal fundus images with EHR integration, clinician-in-the-loop "
                "screening, and FedAvg collaborative training simulation."
            ),
            "highlights": [
                "Developed an AI-powered healthcare portal for diabetic retinopathy classification using CNN and retinal fundus images.",
                "Implemented image preprocessing, EHR integration, and deep learning-based severity classification.",
                "Designed a clinician-in-the-loop screening interface and federated learning simulation using the FedAvg algorithm for collaborative model training.",
            ],
            "tech": ["Python", "CNN", "Deep Learning", "OpenCV", "FastAPI", "HTML", "CSS", "JavaScript"],
            "mockupStack": ["Python", "CNN", "FastAPI"],
            "theme": "cyan",
            "githubUrl": "https://github.com/abhinayasrigasi",
            "demoUrl": "https://diabaticretinopathy.vercel.app",
        },
        {
            "id": "proj-chess-ai",
            "title": "AI-Powered Chess Game Using Python & Stockfish",
            "tag": "Desktop AI Game",
            "year": "Game AI",
            "subtitle": "Intelligent Move Prediction & Multimedia Desktop GUI",
            "summary": (
                "An interactive desktop chess game combining Python, Tkinter, python-chess, "
                "and Stockfish AI with legal move validation, intelligent move prediction, "
                "video backgrounds, sound effects, and animations."
            ),
            "highlights": [
                "Developed an AI-powered chess game using Python, Tkinter, and Stockfish AI.",
                "Implemented intelligent move prediction, legal move validation, and interactive gameplay features.",
                "Added multimedia enhancements, including video background, sound effects, animations, and a stylish GUI.",
            ],
            "tech": ["Python", "Tkinter", "Stockfish", "python-chess"],
            "mockupStack": ["Python", "Stockfish", "Tkinter"],
            "theme": "emerald",
            "githubUrl": "https://github.com/abhinayasrigasi",
            "demoUrl": "https://ultimate-chess-game-mqrmjodb6gyjh8p2eem4h4.streamlit.app/",
        },
        {
            "id": "proj-mindmesh",
            "title": "MindMesh AI",
            "tag": "PRAKALP Hackathon",
            "year": "Hackathon",
            "subtitle": "Supervisor–Worker Multi-Agent Assistant with 16 Tools",
            "summary": (
                "A multi-agent assistant built for PRAKALP Hackathon featuring supervisor–worker "
                "routing to 16 specialized tools, planner & critic agents, image/PDF analysis, "
                "SQLite history, user login, and goal-based step execution."
            ),
            "highlights": [
                "Built a supervisor–worker agent system that routes user queries to 16 specialised tools, including weather, news, search, currency and email.",
                "Implemented planner and critic agents to break down complex queries and review generated answers.",
                "Added image and PDF analysis, user login, and SQLite-based query and goal history.",
                "Built a goal mode that splits a user goal into steps, runs each tool and combines the results into one answer.",
            ],
            "tech": ["Python", "Streamlit", "Groq API", "Gemini API", "FAISS", "SQLite"],
            "mockupStack": ["Groq & Gemini", "FAISS", "SQLite"],
            "theme": "violet",
            "githubUrl": "https://github.com/abhinayasrigasi",
            "demoUrl": "https://mindmesh-5mcyxe4ymv2qr4cya8efmd.streamlit.app/",
        },
    ],
    "certifications": [
        {
            "id": "cert-oracle",
            "title": "AI Foundations",
            "issuer": "Oracle",
            "description": "Built fundamentals of AI",
            "badge": "Oracle",
        },
        {
            "id": "cert-simplilearn",
            "title": "Python",
            "issuer": "Simplilearn",
            "description": "Learned Python programming",
            "badge": "Simplilearn",
        },
        {
            "id": "cert-coursera",
            "title": "C Programming",
            "issuer": "Coursera",
            "description": "C programming fundamentals",
            "badge": "Coursera",
        },
        {
            "id": "cert-nptel",
            "title": "Introduction to IoT",
            "issuer": "NPTEL",
            "description": "Understood IoT architecture and applications",
            "badge": "NPTEL",
        },
        {
            "id": "cert-infosys",
            "title": "Machine Learning",
            "issuer": "Infosys",
            "description": "Learned machine learning basics",
            "badge": "Infosys",
        },
        {
            "id": "cert-deloitte",
            "title": "Data Analytics",
            "issuer": "Deloitte",
            "description": "Learned data visualization",
            "badge": "Deloitte",
        },
    ],
    "achievements": [
        {
            "id": "ach-problems",
            "label": "DSA",
            "title": "250+ Coding Problems Solved",
            "description": "Solved 250+ coding problems across coding platforms.",
        },
        {
            "id": "ach-cgpa",
            "label": "ACADEMIC",
            "title": "9.25 / 10 CGPA in B.Tech (CSE)",
            "description": "Maintaining a CGPA of 9.25/10 in B.Tech (CSE).",
        },
        {
            "id": "ach-hackathons",
            "label": "HACKATHONS",
            "title": "Vibe Hack 2.0 & Idea Hack 1.0",
            "description": "Participated in Vibe Hack 2.0 and received recognition at Idea Hack 1.0.",
        },
        {
            "id": "ach-workshop",
            "label": "WORKSHOP",
            "title": "Web Development with AI Workshop",
            "description": "Attended a workshop on Web Development with AI and explored AI-powered web solutions.",
        },
    ],
    "profiles": [
        {
            "id": "prof-linkedin",
            "name": "LinkedIn",
            "handle": "@abhinaya-sri-gasi",
            "url": "https://linkedin.com/in/abhinaya-sri-gasi",
            "icon": "linkedin",
            "accent": "cyan",
        },
        {
            "id": "prof-github",
            "name": "GitHub",
            "handle": "@abhinayasrigasi",
            "url": "https://github.com/abhinayasrigasi",
            "icon": "github",
            "accent": "emerald",
        },
        {
            "id": "prof-leetcode",
            "name": "LeetCode",
            "handle": "@abhinayasrigasi",
            "url": "https://leetcode.com/",
            "icon": "code",
            "accent": "amber",
        },
        {
            "id": "prof-gfg",
            "name": "GeeksforGeeks",
            "handle": "Profile Link",
            "url": "https://www.geeksforgeeks.org/",
            "icon": "terminal",
            "accent": "emerald",
        },
        {
            "id": "prof-hackerrank",
            "name": "HackerRank",
            "handle": "@abhinayasrigasi",
            "url": "https://www.hackerrank.com/",
            "icon": "award",
            "accent": "sky",
        },
        {
            "id": "prof-portfolio",
            "name": "Portfolio",
            "handle": "Live Website",
            "url": "https://premium-portfolio-we-2kuv.bolt.host",
            "icon": "globe",
            "accent": "violet",
        },
    ],
    "resumeMeta": {
        "updated": "Resume Synced • Class of 2027",
        "filename": "Abhinaya_Sri_Gasi_Resume.pdf",
        "description": (
            "A comprehensive resume covering education, technical skills, internship experience, "
            "AI/ML projects, certifications, achievements, and coding profiles."
        ),
    },
}


def get_content_counts() -> dict:
    """Return structured counts of resume-driven portfolio items."""
    total_skills = sum(len(group["items"]) for group in PORTFOLIO_DATA["skills"])
    return {
        "sections": 11,
        "education": len(PORTFOLIO_DATA["education"]),
        "skillCategories": len(PORTFOLIO_DATA["skills"]),
        "skillsTotal": total_skills,
        "experience": len(PORTFOLIO_DATA["experience"]),
        "projects": len(PORTFOLIO_DATA["projects"]),
        "certifications": len(PORTFOLIO_DATA["certifications"]),
        "achievements": len(PORTFOLIO_DATA["achievements"]),
        "profiles": len(PORTFOLIO_DATA["profiles"]),
    }
