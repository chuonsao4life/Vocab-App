import json
import sys

def get_items(page_num):
    with open(f'scripts/extracted_des_b2/raw_ocr_cache/page_{page_num}_key.json', encoding='utf-8') as f:
        return json.load(f)

def sort_columnar(items):
    def col_idx(it):
        x = it['box'][0][0]
        if x < 350: return 0
        if x < 700: return 1
        return 2
    return sorted(items, key=lambda it: (col_idx(it), it['box'][0][1]))

with open('scripts/u5_u7_keys_utf8.txt', 'w', encoding='utf-8') as out:
    out.write('=== PAGE 233 ===\n')
    for it in sort_columnar(get_items(233)):
        x = int(it['box'][0][0])
        y = int(it['box'][0][1])
        out.write(f"({x:3d},{y:4d}): {it['text']}\n")

    out.write('=== PAGE 234 (Top/Mid items) ===\n')
    for it in sort_columnar(get_items(234)):
        x = int(it['box'][0][0])
        y = int(it['box'][0][1])
        if y < 900: # before Unit 6
            out.write(f"({x:3d},{y:4d}): {it['text']}\n")

    out.write('=== PAGE 235 ===\n')
    for it in sort_columnar(get_items(235)):
        x = int(it['box'][0][0])
        y = int(it['box'][0][1])
        out.write(f"({x:3d},{y:4d}): {it['text']}\n")

    out.write('=== PAGE 236 (Top items before Unit 8) ===\n')
    for it in sort_columnar(get_items(236)):
        x = int(it['box'][0][0])
        y = int(it['box'][0][1])
        if y < 400:
            out.write(f"({x:3d},{y:4d}): {it['text']}\n")

