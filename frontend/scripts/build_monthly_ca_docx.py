"""Build the Word (.docx) download for a monthly current affairs MCQ page.

Usage:
  node --no-warnings -e "import('./src/data/monthlyCurrentAffairs/december2026.js').then(m=>process.stdout.write(JSON.stringify(m.december2026)))" > page.json
  python scripts/build_monthly_ca_docx.py page.json public/downloads/current-affairs-mcqs-december-2026.docx
"""
import json
import re
import sys
from datetime import date

from docx import Document
from docx.shared import Pt, RGBColor

SITE = "https://paklearners.com"
BLUE = RGBColor(0x15, 0x65, 0xC0)
GREEN = RGBColor(0x06, 0x5F, 0x46)
GREY = RGBColor(0x64, 0x74, 0x8B)
LETTERS = "ABCD"


def d(iso):
    return date.fromisoformat(iso).strftime("%d %B %Y").lstrip("0")


def plain(text):
    """[label](/path) -> label (https://paklearners.com/path)."""
    return re.sub(
        r"\[([^\]]+)\]\(([^)]+)\)",
        lambda m: f"{m.group(1)} ({m.group(2) if m.group(2).startswith('http') else SITE + m.group(2)})",
        text,
    )


def main(src, out):
    page = json.load(open(src, encoding="utf-8"))
    doc = Document()
    doc.styles["Normal"].font.name = "Calibri"
    doc.styles["Normal"].font.size = Pt(11)

    doc.add_heading(page["h1"], level=0)
    r = doc.add_paragraph().add_run(
        f'{page["author"]} | Last updated: {d(page["dateModified"])} | {SITE}/current-affairs/{page["slug"]}'
    )
    r.italic = True
    r.font.color.rgb = BLUE
    for p in page["intro"]:
        doc.add_paragraph(plain(p))

    total = sum(len(c["mcqs"]) for c in page["categories"])
    doc.add_heading("Quick summary", level=2)
    for line in [
        f"MCQs: {total}, with answers and explanations",
        f'Period: {d(page["coverage"]["from"])} to {d(page["coverage"]["to"])}',
        f'Categories: {", ".join(c["title"] for c in page["categories"])}',
    ]:
        doc.add_paragraph(line, style="List Bullet")

    n = 0
    for cat in page["categories"]:
        doc.add_heading(cat["title"], level=1)
        if cat.get("note"):
            doc.add_paragraph(plain(cat["note"]))
        for m in cat["mcqs"]:
            n += 1
            q = doc.add_paragraph()
            q.add_run(f"Q{n}. {m['q']}").bold = True
            for i, opt in enumerate(m["options"]):
                doc.add_paragraph(f"{LETTERS[i]}. {opt}")
            a = doc.add_paragraph()
            ar = a.add_run(f"Answer: {LETTERS[m['answer']]}. {m['options'][m['answer']]}")
            ar.bold = True
            ar.font.color.rgb = GREEN
            doc.add_paragraph(m["explanation"])
            s = doc.add_paragraph().add_run(f"Source: {m['source']['name']}, {d(m['source']['date'])}")
            s.font.size = Pt(9)
            s.font.color.rgb = GREY

    doc.add_heading("How to revise monthly current affairs", level=1)
    for t in page["revisionTips"]:
        doc.add_paragraph(plain(t), style="List Number")
    doc.add_heading("Common mistakes", level=1)
    for t in page["mistakes"]:
        doc.add_paragraph(plain(t), style="List Bullet")
    doc.add_heading("Continue your preparation", level=1)
    for l in page["continueLinks"]:
        doc.add_paragraph(f'{l["name"]}: {SITE}{l["path"]}', style="List Bullet")
    doc.add_heading("Frequently asked questions", level=1)
    for f in page["faqs"]:
        doc.add_heading(f["q"], level=3)
        doc.add_paragraph(f["a"])
    doc.add_heading("Disclaimer", level=2)
    doc.add_paragraph(plain(page["disclaimer"]))

    doc.core_properties.title = page["h1"]
    doc.core_properties.author = page["author"]
    doc.save(out)
    print(f"saved {out} ({n} MCQs)")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
