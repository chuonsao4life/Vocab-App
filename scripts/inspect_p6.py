import json

data = json.load(open('scripts/extracted_des_b2/raw_ocr_cache/page_006.json', encoding='utf-8'))
print(f"Page 006 has {len(data)} items")
for item in data[:20]:
    print(f"  y={item['box'][0][1]:.0f}, x={item['box'][0][0]:.0f}: {item['text']}")
