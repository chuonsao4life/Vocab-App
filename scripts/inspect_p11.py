import json

data = json.load(open('scripts/extracted_des_b2/raw_ocr_cache/page_011.json', encoding='utf-8'))
for item in data:
    txt = item['text']
    y = item['box'][0][1]
    x = item['box'][0][0]
    print(f"y={y:.0f}, x={x:.0f}: {txt}")
