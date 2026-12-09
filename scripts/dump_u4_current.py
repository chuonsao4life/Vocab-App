import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('src/data/grammar-curriculum.json', encoding='utf-8') as f:
    d = json.load(f)

u4 = next(u for b in d['books'] for u in b['units'] if u['id'] == 'des-b2-unit-4')

for i, ex in enumerate(u4['exercises']):
    print(f"[{i:02d}] {ex['id']} | {ex.get('prompt')[:70]}")
