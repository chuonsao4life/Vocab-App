import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('src/data/grammar-curriculum.json', encoding='utf-8') as f:
    d = json.load(f)

des_b2 = next(b for b in d['books'] if b['id'] == 'destination-b2')
u6 = next(u for u in des_b2['units'] if u['id'] == 'des-b2-unit-6')

with open('scripts/u6_web_dump.txt', 'w', encoding='utf-8') as f:
    f.write(f"Total exercises: {len(u6['exercises'])}\n")
    for i, ex in enumerate(u6['exercises'], 1):
        p = ex.get('prompt', '').replace('\n', ' ')
        ans = ex.get('correctAnswer', '').replace('\n', ' ')
        t = ex.get('type')
        opts = ex.get('options', [])
        f.write(f"[{i:02d}] ({t}) ans={ans} | opts={opts} | prompt={p}\n")

print("Dumped U6 to scripts/u6_web_dump.txt")
