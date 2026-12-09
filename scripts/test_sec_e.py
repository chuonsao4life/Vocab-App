import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('src/data/grammar-curriculum.json', encoding='utf-8') as f:
    d = json.load(f)
des_b2 = next(b for b in d.get('books', []) if b.get('id') == 'destination-b2')
u4 = next(u for u in des_b2.get('units', []) if u.get('id') == 'des-b2-unit-4')

sec_e_kws = [
    'receiving informations about a spaceship',
    'large ship seems to be made of glasses',
    'eyewitness',
    'clothes was made of metal',
    'hairs was bright green',
    "sau khi sửa 'hairs' thành 'hair'",
    'wearing a jean',
    'police advice are to stay indoors',
    'under no circumstances approach the spaceship',
    'usual schedule to bring you an important news'
]

for i, kw in enumerate(sec_e_kws):
    matches = [ex for ex in u4['exercises'] if kw in ex.get('prompt', '').lower()]
    print(f"E Q{i+1}: kw='{kw}' -> matches={len(matches)}")
    if matches:
        ex = matches[0]
        print(f"   ID: {ex['id']} | Type: {ex.get('type')} | Opts: {ex.get('options')} | Ans: {ex.get('correctAnswer')}")
