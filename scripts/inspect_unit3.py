import json

data = json.load(open('scripts/extracted_des_b2/raw_ocr_cache/page_230.json', encoding='utf-8'))

# Col 3: x >= 520
col3 = [it for it in data if it['box'][0][0] >= 510]
col3.sort(key=lambda it: it['box'][0][1])

print("=== Col 3 of Page 230 (Unit 3) ===")
for it in col3[:50]:
    print(f"  y={it['box'][0][1]:.0f}: {it['text']}")
