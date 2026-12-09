import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('src/data/grammar-curriculum.json', encoding='utf-8') as f:
    data = json.load(f)

books = data.get('books', [])
des_b2 = next(b for b in books if b.get('id') == 'destination-b2')
u3 = next(u for u in des_b2.get('units', []) if u.get('id') == 'des-b2-unit-3')

print(f"Total exercises in des-b2-unit-3: {len(u3['exercises'])}")
for i, ex in enumerate(u3['exercises']):
    prompt = ex.get('prompt', '')[:60].replace('\n', ' ')
    ans = ex.get('correctAnswer', '')
    print(f"[{i+1:02d}] ans='{ans}' | prompt='{prompt}'")
