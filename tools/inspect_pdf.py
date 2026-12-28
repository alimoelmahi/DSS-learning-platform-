from pypdf import PdfReader

pdfs = [
    "print-schedule-cdp.pdf",
    "print-evaluation-cdp.pdf",
]

for pdf in pdfs:
    reader = PdfReader(pdf)
    print(f"PDF {pdf} pages={len(reader.pages)}")
    for index, page in enumerate(reader.pages, start=1):
        text = page.extract_text() or ""
        print(f"PAGE {index} size={tuple(page.mediabox)} chars={len(text)}")
        print(text[:220].replace("\n", " "))
