import json

p235 = json.load(open('scripts/extracted_des_b2/raw_ocr_cache/page_235_key.json', encoding='utf-8'))
p236 = json.load(open('scripts/extracted_des_b2/raw_ocr_cache/page_236_key.json', encoding='utf-8'))

u7_items = [it for it in p235 if 'Unit 7' in it['text'] or it['box'][0][1] > 330]
print(f"=== U7 Items on page 235 ({len(u7_items)}) ===")
for it in u7_items[:60]:
    print(f"x={it['box'][0][0]:.0f}, y={it['box'][0][1]:.0f}: {it['text']}")

print(f"\n=== Items on page 236 ({len(p236)}) ===")
for it in p236[:40]:
    print(f"x={it['box'][0][0]:.0f}, y={it['box'][0][1]:.0f}: {it['text']}")
