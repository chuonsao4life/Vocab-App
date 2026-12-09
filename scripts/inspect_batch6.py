import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('src/data/grammar-curriculum.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

for unit_id in ['des-b2-unit-11', 'des-b2-unit-12']:
    u = next(x for x in data if x['id'] == unit_id)
    exs = u.get('exercises', [])
    print(f"=== {unit_id}: {u.get('title')} ({len(exs)} exercises) ===")
    sec_counts = {}
    for ex in exs:
        s = ex.get('section', 'None')
        sec_counts[s] = sec_counts.get(s, 0) + 1
    print('Sections:', sec_counts)
