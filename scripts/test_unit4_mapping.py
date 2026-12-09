import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('src/data/grammar-curriculum.json', encoding='utf-8') as f:
    full_data = json.load(f)

des_b2 = next(b for b in full_data['books'] if b['id'] == 'destination-b2')
u4 = next(u for u in des_b2['units'] if u['id'] == 'des-b2-unit-4')
exs_u4 = u4['exercises']

# Import definitions from reorganize_by_id.py
from reorganize_by_id import u4_definitions

used = set()
for sec in u4_definitions:
    sec_letter = sec['section']
    for q_idx, (kws, ans) in enumerate(sec['items'], 1):
        found = None
        for ex in exs_u4:
            if ex['id'] in used: continue
            p = ex.get('prompt', '').lower()
            if all(k.lower() in p for k in kws):
                found = ex
                used.add(ex['id'])
                break
        if not found:
            print(f"❌ Unit 4 Sec {sec_letter} Q{q_idx} FAILED: {kws}")
        else:
            pass

print(f"Unit 4 matched: {len(used)} / {len(exs_u4)}")
