import json

data = json.load(open('scripts/extracted_des_b2/raw_ocr_cache/page_229.json', encoding='utf-8'))

for col_idx, (x_min, x_max) in enumerate([(0, 275), (275, 520), (520, 800)]):
    col = [it for it in data if x_min <= it['box'][0][0] < x_max]
    col.sort(key=lambda it: it['box'][0][1])
    print(f'=== COL {col_idx+1} ===')
    for it in col:
        print(f"  y={it['box'][0][1]:.0f}: {it['text']}")
