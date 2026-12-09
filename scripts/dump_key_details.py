import fitz
import sys
import json
from rapidocr_onnxruntime import RapidOCR

sys.stdout.reconfigure(encoding='utf-8')
engine = RapidOCR()
doc = fitz.open('destination_b2_key_only.pdf')

pages_data = {}
for p in [16, 17, 18, 19]: # Key pages 17, 18, 19, 20
    print(f"Scanning page {p+1}...", flush=True)
    pix = doc[p].get_pixmap(dpi=200)
    res, _ = engine(pix.tobytes('png'))
    items = []
    for box, text, score in (res or []):
        x0 = min(pt[0] for pt in box)
        y0 = min(pt[1] for pt in box)
        x1 = max(pt[0] for pt in box)
        y1 = max(pt[1] for pt in box)
        items.append({"x0": x0, "y0": y0, "x1": x1, "y1": y1, "text": text})
    # sort primarily by column (3 columns: <550, 550-1050, >1050) then y0
    def col_idx(it):
        if it['x0'] < 550: return 1
        elif it['x0'] < 1050: return 2
        else: return 3
    items.sort(key=lambda it: (col_idx(it), it['y0']))
    pages_data[f"page_{p+1}"] = items
    print(f"Page {p+1}: {len(items)} items", flush=True)

with open('scripts/key_p17_p20_ocr.json', 'w', encoding='utf-8') as f:
    json.dump(pages_data, f, ensure_ascii=False, indent=2)

print("Saved scripts/key_p17_p20_ocr.json successfully!", flush=True)
