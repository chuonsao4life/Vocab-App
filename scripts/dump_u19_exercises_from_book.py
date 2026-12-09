import fitz
import sys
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
    lines.sort(key=lambda it: it[1])
    return lines

for p in [121, 122, 123, 124]: # Book Unit 19 exercise pages (PDF 122, 123, 124, 125)
    print(f"OCR Unit 19 PDF page {p+1}...", flush=True)
    res = ocr_page(p)
    with open(f"scripts/book_u19_p{p+1}.txt", 'w', encoding='utf-8') as f:
        for x, y, t in res:
            f.write(f"({x:4d}, {y:4d}) {t}\n")
    print(f"PDF page {p+1} saved with {len(res)} lines", flush=True)

print("Unit 19 pages complete!", flush=True)
