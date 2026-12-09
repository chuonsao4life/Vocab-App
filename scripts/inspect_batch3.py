import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('src/data/grammar-curriculum.json', encoding='utf-8') as f:
    d = json.load(f)

des_b2 = next(b for b in d['books'] if b['id'] == 'destination-b2')

for uid in ['des-b2-unit-5', 'des-b2-unit-6']:
    u = next(x for x in des_b2['units'] if x['id'] == uid)
    exs = u['exercises']
    print(f"\n==================== {uid} ({len(exs)} exercises) ====================")
    # Check if section field already exists or what types are there
    sections = set(e.get('section') for e in exs)
    print("Existing sections:", sections)
    types = {}
    for e in exs:
        t = e.get('type')
        types[t] = types.get(t, 0) + 1
    print("Exercise types:", types)
    print("First 3 prompts:")
    for i, e in enumerate(exs[:3]):
        p = e.get('prompt', '').replace('\n', ' ')[:80]
        print(f"  [{i+1}] ans={e.get('correctAnswer')[:30]} | prompt={p}")
