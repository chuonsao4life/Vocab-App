import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('src/data/grammar-curriculum.json', encoding='utf-8') as f:
    d = json.load(f)
des_b2 = next(b for b in d.get('books', []) if b.get('id') == 'destination-b2')
u4 = next(u for u in des_b2.get('units', []) if u.get('id') == 'des-b2-unit-4')

sec_f_kws = [
    'not many people came to the party',
    'witness described the mugger to the police',
    "there isn't much sugar left",
    'becoming a firefighter when i leave school',
    "shocked by the news and didn't know what to do",
    "aren't many good films out at the moment",
    "didn't eat much dessert because i'm on a diet",
    'you have lots of hats'
]

for i, kw in enumerate(sec_f_kws):
    matches = [ex for ex in u4['exercises'] if kw in ex.get('prompt', '').lower()]
    print(f"F Q{i+1}: kw='{kw}' -> matches={len(matches)}")
    if matches:
        ex = matches[0]
        print(f"   ID: {ex['id']} | Ans: {ex.get('correctAnswer')}")
