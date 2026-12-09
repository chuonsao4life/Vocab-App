import json

# Page 231 key: Column 3 is Unit 3
p231 = json.load(open('scripts/extracted_des_b2/raw_ocr_cache/page_231_key.json', encoding='utf-8'))
col3 = [it for it in p231 if it['box'][0][0] >= 750]
col3.sort(key=lambda it: it['box'][0][1])

print("=== PAGE 231 KEY (Col 3: Unit 3) ===")
for it in col3:
    print(f"y={it['box'][0][1]:.0f}: {it['text']}")

# Page 232 key: Column 1 and Column 2 before Unit 4
p232 = json.load(open('scripts/extracted_des_b2/raw_ocr_cache/page_232_key.json', encoding='utf-8'))
col1 = [it for it in p232 if it['box'][0][0] < 400]
col1.sort(key=lambda it: it['box'][0][1])
col2 = [it for it in p232 if 400 <= it['box'][0][0] < 750]
col2.sort(key=lambda it: it['box'][0][1])

print("\n=== PAGE 232 KEY (Col 1) ===")
for it in col1:
    print(f"y={it['box'][0][1]:.0f}: {it['text']}")

print("\n=== PAGE 232 KEY (Col 2 before Unit 4) ===")
for it in col2:
    if 'Unit 4' in it['text']:
        print("--- REACHED UNIT 4 ---")
        break
    print(f"y={it['box'][0][1]:.0f}: {it['text']}")
