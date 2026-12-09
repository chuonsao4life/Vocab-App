import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('src/data/grammar-curriculum.json', encoding='utf-8') as f:
    data = json.load(f)

des_b2 = next(b for b in data.get('books', []) if b.get('id') == 'destination-b2')
u3 = next(u for u in des_b2.get('units', []) if u.get('id') == 'des-b2-unit-3')
u4 = next(u for u in des_b2.get('units', []) if u.get('id') == 'des-b2-unit-4')

print(f"U3 exercises: {len(u3['exercises'])}")
print(f"U4 exercises: {len(u4['exercises'])}")
