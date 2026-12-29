from __future__ import annotations

from io import BytesIO
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.platypus import (
    HRFlowable,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)

from portfolio_data import PORTFOLIO_DATA


def build_resume_pdf() -> BytesIO:
    """Generate a crisp, single-page ATS-friendly PDF resume directly from PORTFOLIO_DATA."""
    buffer = BytesIO()
    doc = SimpleDocTemplate(
        buffer,
        pagesize=A4,
        leftMargin=14 * mm,
        rightMargin=14 * mm,
        topMargin=12 * mm,
        bottomMargin=12 * mm,
        title="Abhinaya Sri Gasi - Resume",
        author="Abhinaya Sri Gasi",
    )

    navy = colors.HexColor("#0f2c59")
    cyan = colors.HexColor("#0b6fa4")
    dark = colors.HexColor("#1e293b")
    muted = colors.HexColor("#475569")
    border = colors.HexColor("#cbd5e1")
    tint = colors.HexColor("#f1f5f9")

    base = getSampleStyleSheet()
    name_style = ParagraphStyle(
        "Name", parent=base["Heading1"], fontSize=18, leading=21, textColor=navy, spaceAfter=2
    )
    role_style = ParagraphStyle(
        "Role", parent=base["Normal"], fontSize=9.5, leading=12, textColor=cyan, spaceAfter=2
    )
    contact_style = ParagraphStyle(
        "Contact", parent=base["Normal"], fontSize=8.2, leading=11, textColor=muted, spaceAfter=5
    )
    sec_style = ParagraphStyle(
        "Section",
        parent=base["Heading2"],
        fontSize=10,
        leading=12,
        textColor=navy,
        spaceBefore=7,
        spaceAfter=3,
    )
    body_style = ParagraphStyle(
        "Body", parent=base["Normal"], fontSize=8.2, leading=11, textColor=dark, spaceAfter=2
    )
    bullet_style = ParagraphStyle(
        "Bullet",
        parent=body_style,
        leftIndent=9,
        firstLineIndent=-5,
        spaceAfter=1.2,
    )
    bold_item_style = ParagraphStyle(
        "BoldItem", parent=body_style, spaceBefore=3, spaceAfter=1
    )

    profile = PORTFOLIO_DATA["profile"]
    story = [
        Paragraph(profile["name"].upper(), name_style),
        Paragraph(profile["title"], role_style),
        Paragraph(
            f"{profile['email']} | {profile['phone']} | {profile['location']} | "
            "LinkedIn | GitHub | LeetCode | GeeksforGeeks | HackerRank | Portfolio",
            contact_style,
        ),
        HRFlowable(width="100%", thickness=1, color=cyan, spaceAfter=4),
        Paragraph("PROFESSIONAL SUMMARY", sec_style),
        Paragraph(profile["summary"], body_style),
        Paragraph("EDUCATION", sec_style),
    ]

    edu_rows = [["Course", "Institution", "CGPA / %", "Year"]]
    for e in PORTFOLIO_DATA["education"]:
        edu_rows.append([e["course"], e["institution"], e["score"], e["year"]])

    edu_table = Table(edu_rows, colWidths=[28 * mm, 98 * mm, 32 * mm, 24 * mm])
    edu_table.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, 0), tint),
                ("TEXTCOLOR", (0, 0), (-1, 0), navy),
                ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
                ("FONTSIZE", (0, 0), (-1, -1), 8),
                ("GRID", (0, 0), (-1, -1), 0.4, border),
                ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
                ("TOPPADDING", (0, 0), (-1, -1), 3.5),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 3.5),
            ]
        )
    )
    story.append(edu_table)

    story.append(Paragraph("EXPERIENCE", sec_style))
    for exp in PORTFOLIO_DATA["experience"]:
        story.append(
            Paragraph(
                f"<b>{exp['role']}, {exp['company']}</b> | {exp['period']}",
                bold_item_style,
            )
        )
        story.append(
            Paragraph(f"<i>Tech:</i> {', '.join(exp['tech'])}", body_style)
        )
        for b in exp["bullets"]:
            story.append(Paragraph(f"• {b}", bullet_style))

    story.append(Paragraph("PROJECTS", sec_style))
    for proj in PORTFOLIO_DATA["projects"]:
        story.append(
            Paragraph(f"<b>{proj['title']}</b> | {proj['tag']}", bold_item_style)
        )
        story.append(
            Paragraph(f"<i>Tech:</i> {', '.join(proj['tech'])}", body_style)
        )
        for h in proj["highlights"]:
            story.append(Paragraph(f"• {h}", bullet_style))

    story.append(Paragraph("SKILLS", sec_style))
    for grp in PORTFOLIO_DATA["skills"]:
        story.append(
            Paragraph(
                f"<b>{grp['category'].title()}:</b> {', '.join(grp['items'])}",
                body_style,
            )
        )

    story.append(Paragraph("CERTIFICATIONS", sec_style))
    for cert in PORTFOLIO_DATA["certifications"]:
        story.append(
            Paragraph(
                f"• <b>{cert['title']}</b> | {cert['issuer']}: {cert['description']}",
                bullet_style,
            )
        )

    story.append(Paragraph("ACHIEVEMENTS & ACTIVITIES", sec_style))
    for ach in PORTFOLIO_DATA["achievements"]:
        story.append(Paragraph(f"• {ach['description']}", bullet_style))

    story.append(Spacer(1, 3))
    doc.build(story)
    buffer.seek(0)
    return buffer
