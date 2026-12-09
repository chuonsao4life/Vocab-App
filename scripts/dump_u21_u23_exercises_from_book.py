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

# Book Unit 21 exercise pages: PDF 134, 135, 136, 137 (0-indexed 133, 134, 135, 136)
for p in [133, 134, 135, 136]:
    print(f"OCR Unit 21 PDF page {p+1}...", flush=True)
    res = ocr_page(p)
    with open(f"scripts/book_u21_p{p+1}.txt", 'w', encoding='utf-8') as f:
        for x, y, t in res:
            f.write(f"({x:4d}, {y:4d}) {t}\n")
    print(f"PDF page {p+1} saved with {len(res)} lines", flush=True)

# Book Unit 23 exercise pages: PDF 146, 147, 148, 149 (0-indexed 145, 146, 147, 148)
for p in [145, 146, 147, 148]:
    print(f"OCR Unit 23 PDF page {p+1}...", flush=True)
    res = ocr_page(p)
    with open(f"scripts/book_u23_p{p+1}.txt", 'w', encoding='utf-8') as f:
        for x, y, t in res:
            f.write(f"({x:4d}, {y:4d}) {t}\n")
    print(f"PDF page {p+1} saved with {len(res)} lines", flush=True)

print("Batch 6 book exercise pages complete!", flush=True)
