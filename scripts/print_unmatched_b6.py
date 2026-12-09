import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('src/data/grammar-curriculum.json', encoding='utf-8') as f:
    curr = json.load(f)

des_b2 = next(b for b in curr['books'] if b['id'] == 'destination-b2')
u11 = next(u for u in des_b2['units'] if u['id'] == 'des-b2-unit-11')
u12 = next(u for u in des_b2['units'] if u['id'] == 'des-b2-unit-12')

with open('scripts/batch6_ground_truth.json', encoding='utf-8') as f:
    b6 = json.load(f)

# check unmatched u11
from test_mapping_batch6 import u11_matched, u12_matched

print("=== U11 UNMATCHED ===")
for ex in u11['exercises']:
    if ex['id'] not in u11_matched.values():
        print(ex['id'], ex['prompt'])

print("=== U12 UNMATCHED ===")
for ex in u12['exercises']:
    if ex['id'] not in u12_matched.values():
        print(ex['id'], ex['prompt'])
