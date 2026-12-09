import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('src/data/grammar-curriculum.json', encoding='utf-8') as f:
    data = json.load(f)

des_b2 = next(b for b in data.get('books', []) if b.get('id') == 'destination-b2')
u3 = next(u for u in des_b2.get('units', []) if u.get('id') == 'des-b2-unit-3')
exs = u3['exercises']

for idx in [15, 16, 55, 56, 57]:
    ex = exs[idx]
    print(f"Index {idx+1}: ans={ex.get('correctAnswer')}")
    print(f"  prompt={ex.get('prompt')}")
