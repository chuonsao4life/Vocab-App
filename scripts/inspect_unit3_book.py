import os
import json
from rapidocr_onnxruntime import RapidOCR

engine = RapidOCR()

for p in range(20, 24):
    png_path = f'scripts/page_{p:03d}.png'
    cache_path = f'scripts/extracted_des_b2/raw_ocr_cache/page_{p:03d}.json'
    
    # If image doesn't exist, we rendered it earlier, check
    if os.path.exists(png_path):
        result, elapse = engine(png_path)
        items = [{'box': box, 'text': text, 'score': score} for box, text, score in result]
        with open(cache_path, 'w', encoding='utf-8') as f:
            json.dump(items, f, ensure_ascii=False, indent=2)
        print(f"Page {p}: OCR completed, found {len(items)} items")
    else:
        print(f"Page {p}: image {png_path} not found")
