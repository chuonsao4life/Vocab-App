import json
from rapidocr_onnxruntime import RapidOCR

engine = RapidOCR()

for p in [233, 234, 235, 236]:
    img_path = f'scripts/key_p{p}.png'
    res, _ = engine(img_path)
    items = [{'box': b, 'text': t, 'score': s} for b, t, s in res]
    with open(f'scripts/extracted_des_b2/raw_ocr_cache/page_{p}_key.json', 'w', encoding='utf-8') as f:
        json.dump(items, f, ensure_ascii=False, indent=2)
    print(f"Page {p}: saved {len(items)} items")
