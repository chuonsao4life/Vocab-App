import json

p233 = json.load(open('scripts/extracted_des_b2/raw_ocr_cache/page_233_key.json', encoding='utf-8'))
p234 = json.load(open('scripts/extracted_des_b2/raw_ocr_cache/page_234_key.json', encoding='utf-8'))

# Print all items in Col 2 and Col 3 of page 233
u5_items = [it for it in p233 if it['box'][0][0] >= 400]
u5_items.sort(key=lambda x: (0 if x['box'][0][0] < 700 else 1, x['box'][0][1]))

print(f"=== U5 Items on page 233 ({len(u5_items)}) ===")
for it in u5_items:
    x = it['box'][0][0]
    y = it['box'][0][1]
    print(f"x={x:.0f}, y={y:.0f}: {it['text']}")
