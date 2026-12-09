import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('src/data/grammar-curriculum.json', encoding='utf-8') as f:
    d = json.load(f)
des_b2 = next(b for b in d.get('books', []) if b.get('id') == 'destination-b2')
u4 = next(u for u in des_b2.get('units', []) if u.get('id') == 'des-b2-unit-4')

sec_h_kws = [
    'end of the exam, check your answers',
    "give me ____ minutes and i'll be ready",
    "milk left so get some when you go",
    "practice every day and you'll soon be able",
    "disappointed that ___ of the members came",
    "sprinkle _______ sugar on the strawberries",
    "i have ______ hope of playing football",
    "could you help me with ____ exercises",
    "coffee left, if anyone wants some",
    "becoming an astronaut is so demanding",
    "meet you in half an hour - i've got ____ e-mails",
    "many people feel there's ______ point in voting"
]

for i, kw in enumerate(sec_h_kws):
    matches = [ex for ex in u4['exercises'] if kw in ex.get('prompt', '').lower()]
    print(f"H Q{i+1}: kw='{kw}' -> matches={len(matches)}")
    if matches:
        ex = matches[0]
        print(f"   ID: {ex['id']} | Opts: {ex.get('options')} | Ans: {ex.get('correctAnswer')}")
