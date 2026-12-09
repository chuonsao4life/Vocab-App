import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('src/data/grammar-curriculum.json', encoding='utf-8') as f:
    data = json.load(f)

des_b2 = next(b for b in data['books'] if b['id'] == 'destination-b2')
u3 = next(u for u in des_b2['units'] if u['id'] == 'des-b2-unit-3')

for ex in u3['exercises'][:12]:
    print(f"Sec {ex.get('section')} Q{ex.get('sectionQuestionNumber')}: id={ex.get('id')}")
    print(f"  prompt={ex.get('prompt')}")
    print(f"  options={ex.get('options')}")
    print(f"  correctAnswer={ex.get('correctAnswer')}")
