import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

for p in [45, 46, 47, 48]:
    with open(f"scripts/extracted_des_b2/raw_ocr_cache/book_u7_pdf_{p}.json", encoding='utf-8') as f:
        items = json.load(f)
    print(f"=== Book U7 Page PDF {p} ===")
    for it in sorted(items, key=lambda x: x['box'][0][1]):
        t = it['text'].strip()
        if len(t) < 80 and (t.startswith(('A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J')) or 'gap' in t or 'Circle' in t or 'Complete' in t or 'Write' in t or 'Rewrite' in t or 'Match' in t or 'Choose' in t):
            print(f"  ({it['box'][0][0]:.0f}, {it['box'][0][1]:.0f}): {t}")
