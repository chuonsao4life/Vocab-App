import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('src/data/grammar-curriculum.json', encoding='utf-8') as f:
    data = json.load(f)
des_b2 = next(b for b in data.get('books', []) if b.get('id') == 'destination-b2')
u4 = next(u for u in des_b2.get('units', []) if u.get('id') == 'des-b2-unit-4')

clozes = [ex for ex in u4['exercises'] if 'mạo từ thích hợp' in ex.get('prompt', '')]
print(f'Total clozes: {len(clozes)}')
for i, ex in enumerate(clozes):
    p = ex.get('prompt', '').replace('\n', ' ')
    print(f"[{i:02d}] ID: {ex['id']} | Options: {ex.get('options')} | Prompt: {p}")
