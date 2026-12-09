import json
import sys

sys.stdout.reconfigure(encoding='utf-8')
data = json.load(open('src/data/grammar-curriculum.json', encoding='utf-8'))
b2 = next(b for b in data['books'] if b['id'] == 'destination-b2')
uPast = next(u for u in b2['units'] if 'quá khứ' in u['title'])

exs = uPast['exercises']
print(f"Total exercises in web Past time: {len(exs)}")

with open('scripts/u3_exs_dump.txt', 'w', encoding='utf-8') as f:
    for i, ex in enumerate(exs):
        p = ex.get('prompt', '')
        ans = ex.get('correctAnswer', '')
        f.write(f"{i+1:02d}: {p} | ANS: {ans}\n")
print("Written to scripts/u3_exs_dump.txt")
