import fitz
import sys
from rapidocr_onnxruntime import RapidOCR

sys.stdout.reconfigure(encoding='utf-8')
engine = RapidOCR()
doc = fitz.open('destination_b2_key_only.pdf')

for p in range(11, 18):
    pix = doc[p].get_pixmap(dpi=150)
    res, _ = engine(pix.tobytes('png'))
    lines = [t for _, t, _ in (res or [])]
    print(f"\n==================== KEY PAGE {p+1} (PDF {228+p}) ====================")
    for line in lines:
        if any(w in line for w in ['Unit', 'Review', 'Progress']):
            print("HEADER:", line)
