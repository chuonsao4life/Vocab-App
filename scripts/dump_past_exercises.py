import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

data = json.load(open('src/data/grammar-curriculum.json', encoding='utf-8'))
b2 = next(b for b in data['books'] if b['id'] == 'destination-b2')
uPast = next(u for u in b2['units'] if 'quá khứ' in u['title'])

print(f"Total exercises in Past time: {len(uPast['exercises'])}")
for i, ex in enumerate(uPast['exercises']):
    ans = ex.get('correctAnswer', '')[:30]
    prompt = ex.get('prompt', '')[:65]
    print(f"{i+1:02d}: [{ex['type']}] ({ans}) {prompt}")
