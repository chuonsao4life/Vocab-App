import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('src/data/grammar-curriculum.json', encoding='utf-8') as f:
    d = json.load(f)
des_b2 = next(b for b in d.get('books', []) if b.get('id') == 'destination-b2')
u4 = next(u for u in des_b2.get('units', []) if u.get('id') == 'des-b2-unit-4')

sec_c_kws = [
    'the many people who appear in the news',
    'find that a sudden fame',
    'the national press can be an unforgiving',
    'loss of the privacy that comes with fame',
    'difficult time. this is especially the case',
    'in the news because of a tragedy or the serious',
    'under a most stress',
    'microphones and the cameras',
    'public, but an innocent people',
    'responsibility to inform the public'
]

for i, kw in enumerate(sec_c_kws):
    matches = [ex for ex in u4['exercises'] if kw in ex.get('prompt', '').lower()]
    print(f"Q{i+1}: kw='{kw}' -> matches={len(matches)}")
    if matches:
        ex = matches[0]
        print(f"    ID: {ex['id']} | Ans: {ex.get('correctAnswer')} | Opts: {ex.get('options')}")
