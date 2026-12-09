import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

# 1. Page 233 key: Find Unit 5
p233 = json.load(open('scripts/extracted_des_b2/raw_ocr_cache/page_233_key.json', encoding='utf-8'))
print(f"=== PAGE 233 KEY ({len(p233)} items) ===")
u5_found = False
for it in p233:
    t = it['text']
    if 'Unit 5' in t:
        u5_found = True
    if u5_found:
        if 'Unit 6' in t:
            print("--- REACHED UNIT 6 ---")
            break
        print(f"x={it['box'][0][0]:.0f}, y={it['box'][0][1]:.0f}: {t}")

# 2. Page 235 key: Find Unit 7
p235 = json.load(open('scripts/extracted_des_b2/raw_ocr_cache/page_235_key.json', encoding='utf-8'))
print(f"\n=== PAGE 235 KEY ({len(p235)} items) ===")
u7_found = False
for it in p235:
    t = it['text']
    if 'Unit 7' in t:
        u7_found = True
    if u7_found:
        if 'Unit 8' in t:
            print("--- REACHED UNIT 8 ---")
            break
        print(f"x={it['box'][0][0]:.0f}, y={it['box'][0][1]:.0f}: {t}")
