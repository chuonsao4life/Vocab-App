import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

# Load full curriculum
with open('src/data/grammar-curriculum.json', encoding='utf-8') as f:
    curriculum = json.load(f)

des_b2 = next(b for b in curriculum['books'] if b['id'] == 'destination-b2')
u3 = next(u for u in des_b2['units'] if u['id'] == 'des-b2-unit-3')
u4 = next(u for u in des_b2['units'] if u['id'] == 'des-b2-unit-4')

print(f"Loaded Unit 3 ({len(u3['exercises'])} exs) and Unit 4 ({len(u4['exercises'])} exs)")
