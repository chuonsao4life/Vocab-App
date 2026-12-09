import fitz
import sys
from rapidocr_onnxruntime import RapidOCR

sys.stdout.reconfigure(encoding='utf-8')
engine = RapidOCR()
doc = fitz.open('destination_b2_key_only.pdf')

def dump_columns(page_idx, out_prefix):
    pix = doc[page_idx].get_pixmap(dpi=200)
    res, _ = engine(pix.tobytes('png'))
    # Each item has box: [[x1,y1], [x2,y1], [x2,y2], [x1,y2]]
    items = []
    for box, text, score in (res or []):
        x = min(pt[0] for pt in box)
        y = min(pt[1] for pt in box)
        items.append((x, y, text))
    
    # Check width
    w = pix.width
    print(f"Page {page_idx+1}: width={w}, items={len(items)}")
    # Usually 3 columns: col 0: x < w/3, col 1: w/3 <= x < 2w/3, col 2: x >= 2w/3
    col1 = sorted([it for it in items if it[0] < w * 0.35], key=lambda it: it[1])
    col2 = sorted([it for it in items if w * 0.35 <= it[0] < w * 0.68], key=lambda it: it[1])
    col3 = sorted([it for it in items if it[0] >= w * 0.68], key=lambda it: it[1])
    
    with open(f"{out_prefix}_col1.txt", 'w', encoding='utf-8') as f:
        for it in col1: f.write(f"({it[0]:4.0f}, {it[1]:4.0f}): {it[2]}\n")
    with open(f"{out_prefix}_col2.txt", 'w', encoding='utf-8') as f:
        for it in col2: f.write(f"({it[0]:4.0f}, {it[1]:4.0f}): {it[2]}\n")
    with open(f"{out_prefix}_col3.txt", 'w', encoding='utf-8') as f:
        for it in col3: f.write(f"({it[0]:4.0f}, {it[1]:4.0f}): {it[2]}\n")

# Key page 9 (index 8), 10 (index 9), 11 (index 10)
dump_columns(8, "scripts/p9")
dump_columns(9, "scripts/p10")
dump_columns(10, "scripts/p11")
