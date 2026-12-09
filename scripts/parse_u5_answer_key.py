import json
import re
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('scripts/extracted_des_b2/raw_ocr_cache/page_233_key.json', encoding='utf-8') as f:
    p233 = json.load(f)

with open('scripts/extracted_des_b2/raw_ocr_cache/page_234_key.json', encoding='utf-8') as f:
    p234 = json.load(f)

# On page 233, Unit 5 is in column 2 and column 3!
# Let's inspect all items in col 2 (350 <= x < 700) where y >= 150
# and col 3 (x >= 700)
print("=== PAGE 233: Column 2 (x: 350-700) ===")
for it in sorted(p233, key=lambda x: x['box'][0][1]):
    x = it['box'][0][0]
    y = it['box'][0][1]
    if 350 <= x < 700 and y >= 150:
        print(f"  ({x:.0f}, {y:.0f}): {it['text']}")

print("\n=== PAGE 233: Column 3 (x >= 700) ===")
for it in sorted(p233, key=lambda x: x['box'][0][1]):
    x = it['box'][0][0]
    y = it['box'][0][1]
    if x >= 700:
        print(f"  ({x:.0f}, {y:.0f}): {it['text']}")

print("\n=== PAGE 234: Column 1 (x < 350) ===")
for it in sorted(p234, key=lambda x: x['box'][0][1]):
    x = it['box'][0][0]
    y = it['box'][0][1]
    if x < 350 and y < 850:
        print(f"  ({x:.0f}, {y:.0f}): {it['text']}")
