import fitz
import sys
from rapidocr_onnxruntime import RapidOCR

sys.stdout.reconfigure(encoding='utf-8')
engine = RapidOCR()
doc = fitz.open('docs/destination-b2.pdf')

for p in [107, 108]: # PDF 108, 109
    print(f"OCR PDF page {p+1}...", flush=True)
    pix = doc[p].get_pixmap(dpi=200)
    res, _ = engine(pix.tobytes('png'))
    lines = []
    for box, text, score in (res or []):
        x0 = int(min(pt[0] for pt in box))
        y0 = int(min(pt[1] for pt in box))
        lines.append((x0, y0, text))
    lines.sort(key=lambda it: it[1])
    with open(f"scripts/book_u17_p{p+1}.txt", 'w', encoding='utf-8') as f:
        for x, y, t in lines:
            f.write(f"({x:4d}, {y:4d}) {t}\n")
    print(f"PDF page {p+1} saved with {len(lines)} lines", flush=True)
