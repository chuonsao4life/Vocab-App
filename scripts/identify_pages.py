from rapidocr_onnxruntime import RapidOCR
import cv2
import sys

sys.stdout.reconfigure(encoding='utf-8')
engine = RapidOCR()

for p in range(31, 53):
    img = cv2.imread(f"scripts/des_page_{p}.png")
    h, w, _ = img.shape
    # crop header: top 15%
    top = img[0:int(h*0.15), 0:w]
    res, _ = engine(top)
    txts = [t for b, t, s in (res or [])]
    print(f"PDF {p}: {' | '.join(txts)}")
