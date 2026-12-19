"""Build a Word (.docx) copy of a blog post from its JSON export.

Usage:
  node scripts/export-blog-json.mjs <slug> > post.json
  python scripts/build_blog_docx.py post.json public/downloads/<slug>.docx
"""
import json
import sys
from datetime import date

from docx import Document
from docx.shared import Pt, RGBColor

SITE = "https://paklearners.com"
BLUE = RGBColor(0x15, 0x65, 0xC0)


def link_text(text, links):
    """Append absolute URLs after each linked label so the Word copy keeps the references."""
    for link in links or []:
        href = link["href"]
        url = href if href.startswith("http") else SITE + href
        text = text.replace(link["label"], f'{link["label"]} ({url})', 1)
    return text


def main(src, out):
    post = json.load(open(src, encoding="utf-8"))
    doc = Document()
    style = doc.styles["Normal"]
    style.font.name = "Calibri"
    style.font.size = Pt(11)

    doc.add_heading(post["headline"], level=0)
    meta = doc.add_paragraph()
    run = meta.add_run(
        f'{post["author"]} | Last updated: {date.fromisoformat(post["dateModified"]).strftime("%d %B %Y")} | '
        f'{SITE}/blog/{post["slug"]}'
    )
    run.italic = True
    run.font.color.rgb = BLUE

    doc.add_paragraph(post["intro"])
    if post.get("lead"):
        doc.add_paragraph(post["lead"])

    if post.get("shortAnswer"):
        doc.add_heading(post["shortAnswer"]["title"], level=2)
        for item in post["shortAnswer"]["items"]:
            doc.add_paragraph(item, style="List Bullet")

    for section in post["sections"]:
        doc.add_heading(section["title"], level=1)
        for block in section["blocks"]:
            kind = block["type"]
            if kind == "paragraph":
                doc.add_paragraph(link_text(block["text"], block.get("links")))
            elif kind == "highlight":
                p = doc.add_paragraph()
                p.add_run(block["text"]).bold = True
            elif kind in ("bullets", "checklist"):
                for item in block["items"]:
                    doc.add_paragraph(item, style="List Bullet")
            elif kind == "numbered":
                for item in block["items"]:
                    p = doc.add_paragraph(style="List Number")
                    p.add_run(item.get("title", "") + " ").bold = True
                    p.add_run(item.get("text", ""))
            elif kind == "plans":
                for plan in block["items"]:
                    doc.add_heading(plan["title"], level=2)
                    for b in plan["bullets"]:
                        doc.add_paragraph(b, style="List Bullet")
            elif kind == "timeline":
                for item in block["items"]:
                    p = doc.add_paragraph()
                    p.add_run(f'{item["label"]}: {item["title"]}. ').bold = True
                    p.add_run(item["text"])
            elif kind == "subsections":
                for sub in block["items"]:
                    doc.add_heading(sub["title"], level=2)
                    doc.add_paragraph(sub["text"])
            elif kind == "table":
                table = doc.add_table(rows=1, cols=len(block["headers"]))
                table.style = "Light Grid Accent 1"
                for i, h in enumerate(block["headers"]):
                    table.rows[0].cells[i].text = h
                for row in block["rows"]:
                    cells = table.add_row().cells
                    for i, value in enumerate(row):
                        cells[i].text = value
                doc.add_paragraph()

    if post.get("faqs"):
        doc.add_heading("Frequently Asked Questions", level=1)
        for faq in post["faqs"]:
            doc.add_heading(faq["q"], level=3)
            doc.add_paragraph(faq["a"])

    if post.get("relatedLinks"):
        doc.add_heading("Related reading", level=1)
        for link in post["relatedLinks"]:
            doc.add_paragraph(f'{link["name"]}: {SITE}{link["path"]}', style="List Bullet")

    doc.core_properties.title = post["headline"]
    doc.core_properties.author = post["author"]
    doc.save(out)
    print(f"saved {out}")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
