import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('src/data/grammar-curriculum.json', encoding='utf-8') as f:
    d = json.load(f)

u4 = next(u for b in d['books'] for u in b['units'] if u['id'] == 'des-b2-unit-4')

for ex in u4['exercises']:
    if ex.get('section') == 'C':
        print(f"Sec C Q{ex.get('sectionQuestionNumber')}: type={ex.get('type')}")
        print(f"  prompt={ex.get('prompt')[:60]}")
        print(f"  options={ex.get('options')}")
        print(f"  correctAnswer={ex.get('correctAnswer')}")
