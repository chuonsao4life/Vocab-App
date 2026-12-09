import fitz
import sys
import json
from rapidocr_onnxruntime import RapidOCR

sys.stdout.reconfigure(encoding='utf-8')
engine = RapidOCR()
doc = fitz.open('docs/destination-b2.pdf')

def ocr_page(p_idx):
    pix = doc[p_idx].get_pixmap(dpi=200)
    res, _ = engine(pix.tobytes('png'))
    lines = []
    for box, text, score in (res or []):
        x0 = int(min(pt[0] for pt in box))
        y0 = int(min(pt[1] for pt in box))
        lines.append((x0, y0, text))
    # sort by y0
    lines.sort(key=lambda it: it[1])
    return lines

for p in [109, 110, 111, 112]: # Book Unit 17 exercise pages (PDF 110, 111, 112, 113)
    print(f"OCR Unit 17 PDF page {p+1}...", flush=True)
    res = ocr_page(p)
    with open(f"scripts/book_u17_p{p+1}.txt", 'w', encoding='utf-8') as f:
        for x, y, t in res:
            f.write(f"({x:4d}, {y:4d}) {t}\n")
    print(f"PDF page {p+1} saved with {len(res)} lines", flush=True)

print("Unit 17 pages complete!", flush=True)
