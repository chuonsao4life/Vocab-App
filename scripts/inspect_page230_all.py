import json

for p in ['page_230.json']:
    data = json.load(open('scripts/extracted_des_b2/raw_ocr_cache/' + p, encoding='utf-8'))
    # Find all items in col 3
    col3 = [it for it in data if it['box'][0][0] >= 510]
    col3.sort(key=lambda it: it['box'][0][1])
    print(f"=== {p} Col 3 ===")
    for it in col3:
        print(f"  y={it['box'][0][1]:.0f}: {it['text']}")
