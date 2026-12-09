import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('src/data/grammar-curriculum.json', encoding='utf-8') as f:
    data = json.load(f)

des_b2 = next(b for b in data.get('books', []) if b.get('id') == 'destination-b2')
u3 = next(u for u in des_b2.get('units', []) if u.get('id') == 'des-b2-unit-3')

with open('scripts/u3_details_utf8.txt', 'w', encoding='utf-8') as out:
    out.write("=== MAPPING DES-B2-UNIT-3 ===\n")
    for i, ex in enumerate(u3['exercises']):
        p = ex.get('prompt', '').replace('\n', ' ')
        ans = ex.get('correctAnswer', '')
        q_type = ex.get('type', '')
        out.write(f"[{i+1:02d}] ({q_type}) ans={ans[:25]} | prompt={p[:80]}\n")

