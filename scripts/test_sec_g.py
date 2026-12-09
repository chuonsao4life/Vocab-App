import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('src/data/grammar-curriculum.json', encoding='utf-8') as f:
    d = json.load(f)
des_b2 = next(b for b in d.get('books', []) if b.get('id') == 'destination-b2')
u4 = next(u for u in des_b2.get('units', []) if u.get('id') == 'des-b2-unit-4')

sec_g_kws = [
    'very little time',
    'happily',
    'my dad just got a good job',
    'pollution is improving',
    'my mum has lost her job',
    "my lesson's been cancelled",
    "it's a shame that",
    'unfortunately'
]

for i, kw in enumerate(sec_g_kws):
    matches = [ex for ex in u4['exercises'] if kw in ex.get('prompt', '').lower()]
    print(f"G Q{i+1}: kw='{kw}' -> matches={len(matches)}")
    if matches:
        ex = matches[0]
        print(f"   ID: {ex['id']} | Ans: {ex.get('correctAnswer')}")
