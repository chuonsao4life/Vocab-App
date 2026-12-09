import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('src/data/grammar-curriculum.json', encoding='utf-8') as f:
    d = json.load(f)
des_b2 = next(b for b in d.get('books', []) if b.get('id') == 'destination-b2')
u4 = next(u for u in des_b2.get('units', []) if u.get('id') == 'des-b2-unit-4')

sec_d_kws = [
    'clothes you bought me for my birthday',
    'information we had received',
    'my new jeans',
    'luggage on a plane',
    'your hair',
    'look on her face that the news',
    'my money'
]

for i, kw in enumerate(sec_d_kws):
    matches = [ex for ex in u4['exercises'] if kw in ex.get('prompt', '').lower()]
    print(f"D Q{i+1}: kw='{kw}' -> matches={len(matches)}")
    if matches:
        ex = matches[0]
        print(f"   ID: {ex['id']} | Type: {ex.get('type')} | Opts: {ex.get('options')} | Ans: {ex.get('correctAnswer')}")
