import json
import re
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('scripts/extracted_des_b2/raw_ocr_cache/page_235_key.json', encoding='utf-8') as f:
    p235 = json.load(f)

# Sort by column, then y
def get_cols(items):
    c1, c2, c3 = [], [], []
    for it in items:
        x = it['box'][0][0]
        if x < 350: c1.append(it)
        elif x < 700: c2.append(it)
        else: c3.append(it)
    return (sorted(c1, key=lambda x: x['box'][0][1]),
            sorted(c2, key=lambda x: x['box'][0][1]),
            sorted(c3, key=lambda x: x['box'][0][1]))

c1, c2, c3 = get_cols(p235)

print("=== PAGE 235: Col 1 (x < 350) ===")
for it in c1:
    print(f"  ({it['box'][0][0]:.0f}, {it['box'][0][1]:.0f}): {it['text']}")

print("\n=== PAGE 235: Col 2 (350 <= x < 700) ===")
for it in c2:
    print(f"  ({it['box'][0][0]:.0f}, {it['box'][0][1]:.0f}): {it['text']}")

print("\n=== PAGE 235: Col 3 (x >= 700) ===")
for it in c3:
    print(f"  ({it['box'][0][0]:.0f}, {it['box'][0][1]:.0f}): {it['text']}")
