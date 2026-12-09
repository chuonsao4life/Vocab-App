import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('scripts/extracted_des_b2/raw_ocr_cache/book_u5_pdf_33.json', encoding='utf-8') as f:
    items = json.load(f)

for it in sorted(items, key=lambda x: x['box'][0][1]):
    if it['box'][0][1] > 1050:
        print(f"({it['box'][0][0]:.0f}, {it['box'][0][1]:.0f}): {it['text']}")
