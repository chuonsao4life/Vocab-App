import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('src/data/grammar-curriculum.json', encoding='utf-8') as f:
    d = json.load(f)

des_b2 = next(b for b in d['books'] if b['id'] == 'destination-b2')
u3 = next(u for u in des_b2['units'] if u['id'] == 'des-b2-unit-3')
u4 = next(u for u in des_b2['units'] if u['id'] == 'des-b2-unit-4')

print(f"U3 unique IDs: {len(set(e['id'] for e in u3['exercises']))} / {len(u3['exercises'])}")
print(f"U4 unique IDs: {len(set(e['id'] for e in u4['exercises']))} / {len(u4['exercises'])}")
