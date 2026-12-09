import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('src/data/grammar-curriculum.json', encoding='utf-8') as f:
    d = json.load(f)

des_b2 = next(b for b in d['books'] if b['id'] == 'destination-b2')

for uid, fname in [('des-b2-unit-11', 'scripts/u11_web_dump.txt'), ('des-b2-unit-12', 'scripts/u12_web_dump.txt')]:
    u = next(x for x in des_b2['units'] if x['id'] == uid)
    with open(fname, 'w', encoding='utf-8') as f:
        f.write(f"Unit: {uid} - Title: {u.get('title')} ({u.get('title_vi')})\n")
        f.write(f"Total exercises: {len(u['exercises'])}\n")
        for i, ex in enumerate(u['exercises'], 1):
            p = ex.get('prompt', '').replace('\n', ' ')
            ans = ex.get('correctAnswer', '').replace('\n', ' ')
            t = ex.get('type')
            opts = ex.get('options', [])
            f.write(f"[{i:02d}] id={ex.get('id')} | ({t}) ans={ans} | opts={opts} | prompt={p}\n")
    print(f"Dumped {uid} to {fname}")
