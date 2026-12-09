import json
import re

for p in ['page_008.json', 'page_009.json', 'page_010.json', 'page_011.json']:
    data = json.load(open('scripts/extracted_des_b2/raw_ocr_cache/' + p, encoding='utf-8'))
    print(f"=== {p} ===")
    for item in data:
        txt = item['text'].strip()
        # look for single letters A, B, C, D, E, F, G, H, I, J at start
        if re.match(r'^[A-J]\b', txt) or 'Exercise' in txt or 'Unit 1' in txt:
            print(f"  y={item['box'][0][1]:.0f}, x={item['box'][0][0]:.0f}: {txt}")
