import fitz
import sys
from rapidocr_onnxruntime import RapidOCR

sys.stdout.reconfigure(encoding='utf-8')
engine = RapidOCR()
doc = fitz.open('docs/destination-b2.pdf')

print(f"Total pages: {len(doc)}", flush=True)

# Scan from page 100 to 130
for p in range(100, 130):
    pix = doc[p].get_pixmap(dpi=150)
    # crop top 15% where "Unit X" header always is
    crop_rect = fitz.Rect(0, 0, pix.width, int(pix.height * 0.15))
    # render just the crop
    pix_crop = doc[p].get_pixmap(dpi=150, clip=fitz.Rect(0, 0, doc[p].rect.width, doc[p].rect.height * 0.15))
    res, _ = engine(pix_crop.tobytes('png'))
    txt = " ".join(it[1] for it in (res or []))
    if any(k in txt for k in ["Unit 16", "Unit 17", "Unit 18", "Unit 19", "Unit 20"]):
        print(f"Page {p+1} (PDF): {txt}", flush=True)
