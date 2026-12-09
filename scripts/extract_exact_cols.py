import fitz
import sys
from rapidocr_onnxruntime import RapidOCR

sys.stdout.reconfigure(encoding='utf-8')
engine = RapidOCR()
doc = fitz.open('destination_b2_key_only.pdf')

def extract_3_cols(page_idx):
    pix = doc[page_idx].get_pixmap(dpi=200)
    res, _ = engine(pix.tobytes('png'))
    items = []
    for box, text, score in (res or []):
        x = min(pt[0] for pt in box)
        y = min(pt[1] for pt in box)
        items.append((x, y, text))
    
    col1 = sorted([it for it in items if it[0] < 550], key=lambda it: it[1])
    col2 = sorted([it for it in items if 550 <= it[0] < 1050], key=lambda it: it[1])
    col3 = sorted([it for it in items if it[0] >= 1050], key=lambda it: it[1])
    return col1, col2, col3

for p in [8, 9, 10, 11]:
    c1, c2, c3 = extract_3_cols(p)
    for c_idx, c in enumerate([c1, c2, c3], 1):
        with open(f"scripts/page_{p+1}_col_{c_idx}.txt", 'w', encoding='utf-8') as f:
            for it in c:
                f.write(f"{it[2]}\n")
    print(f"Page {p+1}: c1={len(c1)}, c2={len(c2)}, c3={len(c3)}")
