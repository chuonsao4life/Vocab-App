import json
import re
import sys

sys.stdout.reconfigure(encoding='utf-8')

def analyze_unit(name, pdf_pages):
    print(f"\n==================== {name} ====================")
    for p in pdf_pages:
        path = f"scripts/extracted_des_b2/raw_ocr_cache/{p}.json"
        with open(path, encoding='utf-8') as f:
            items = json.load(f)
        print(f"\n--- Page {p} ---")
        for it in items:
            t = it['text'].strip()
            # find section letters A, B, C, D... or instructions
            if re.match(r'^[A-J]\b', t) or any(k in t.lower() for k in ['circle', 'complete', 'match', 'read', 'write', 'underline', 'if a word']):
                print(f"  [y={it['box'][0][1]:.0f}] {t}")

analyze_unit("BOOK UNIT 5 (Future time)", ["book_u5_pdf_33", "book_u5_pdf_34", "book_u5_pdf_35", "book_u5_pdf_36"])
analyze_unit("BOOK UNIT 7 (Articles & Nouns)", ["book_u7_pdf_45", "book_u7_pdf_46", "book_u7_pdf_47", "book_u7_pdf_48"])
