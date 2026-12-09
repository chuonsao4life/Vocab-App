from rapidocr_onnxruntime import RapidOCR
import json
import sys

sys.stdout.reconfigure(encoding='utf-8')
engine = RapidOCR()

for pdf_p in [33, 34, 35, 36]:
    img_path = f"scripts/des_page_{pdf_p}.png"
    res, _ = engine(img_path)
    # sort by y, then x
    items = [{'box': b, 'text': t, 'score': s} for b, t, s in (res or [])]
    with open(f"scripts/extracted_des_b2/raw_ocr_cache/book_u5_pdf_{pdf_p}.json", 'w', encoding='utf-8') as f:
        json.dump(items, f, ensure_ascii=False, indent=2)
    print(f"PDF {pdf_p}: saved {len(items)} items")

for pdf_p in [45, 46, 47, 48]:
    img_path = f"scripts/des_page_{pdf_p}.png"
    res, _ = engine(img_path)
    items = [{'box': b, 'text': t, 'score': s} for b, t, s in (res or [])]
    with open(f"scripts/extracted_des_b2/raw_ocr_cache/book_u7_pdf_{pdf_p}.json", 'w', encoding='utf-8') as f:
        json.dump(items, f, ensure_ascii=False, indent=2)
    print(f"PDF {pdf_p}: saved {len(items)} items")
