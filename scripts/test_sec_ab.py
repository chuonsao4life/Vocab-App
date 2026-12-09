import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('src/data/grammar-curriculum.json', encoding='utf-8') as f:
    d = json.load(f)
des_b2 = next(b for b in d.get('books', []) if b.get('id') == 'destination-b2')
u4 = next(u for u in des_b2.get('units', []) if u.get('id') == 'des-b2-unit-4')

sec_a_kws = [
    ('time in', 'sun'),
    ('south africa', 'eleven players'),
    ('catch', '(bus)'),
    ('had', '(headache)'),
    ('sent to', 'three years'),
    ('works as', '(waiter)'),
    ("underground doesn't run",),
    ('listen to _____ in my free time',),
    ('favourite subject at school is',),
    ('jazz music appeared',),
]

for i, kws in enumerate(sec_a_kws):
    matches = [ex for ex in u4['exercises'] if all(k in ex.get('prompt', '').lower() for k in kws)]
    print(f"A Q{i+1}: matches={len(matches)}")
    if matches:
        ex = matches[0]
        print(f"   ID: {ex['id']} | Opts: {ex.get('options')} | Ans: {ex.get('correctAnswer')}")

sec_b_kws = [
    "we've got _ new english teacher",
    "here's ___ dvd",
    "we're out of ______ coffee",
    "prize is _ unique opportunity",
    "glass in your bedroom window",
    "honour to be here",
    "good chance we'll be late",
    "major oil spill in ___ mediterranean",
    "finding it difficult to sleep at ______ night",
    "manned mission to ______"
]

for i, kw in enumerate(sec_b_kws):
    matches = [ex for ex in u4['exercises'] if kw in ex.get('prompt', '').lower()]
    print(f"B Q{i+1}: matches={len(matches)}")
    if matches:
        ex = matches[0]
        print(f"   ID: {ex['id']} | Opts: {ex.get('options')} | Ans: {ex.get('correctAnswer')}")
