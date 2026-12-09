import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

# Read current curriculum
with open('src/data/grammar-curriculum.json', 'r', encoding='utf-8') as f:
    full_data = json.load(f)

des_b2 = next(b for b in full_data['books'] if b['id'] == 'destination-b2')
u3 = next(u for u in des_b2['units'] if u['id'] == 'des-b2-unit-3')
u4 = next(u for u in des_b2['units'] if u['id'] == 'des-b2-unit-4')

exs_u3 = u3['exercises']
exs_u4 = u4['exercises']

def find_ex(ex_list, keywords):
    for ex in ex_list:
        p = ex.get('prompt', '').lower()
        if all(k.lower() in p for k in keywords):
            return ex
    return None

# Test Section A of Unit 3
u3_sec_a = [
    ["universe", "continue to expand"],
    ["look out", "car in front"],
    ["washing-up tonight"],
    ["hundreds of years old"],
    ["shall i carry"],
    ["barbecue on my birthday"],
    ["hold this door open"],
    ["decided", "restaurant"],
    ["fly to jamaica"],
    ["shall we invite"],
    ["are we going to invite"],
    ["jason's party"]
]

print("--- Testing Unit 3 Section A ---")
for i, kws in enumerate(u3_sec_a, 1):
    found = find_ex(exs_u3, kws)
    if found:
        print(f"Q{i} OK: {found['prompt'][:60]}")
    else:
        print(f"Q{i} NOT FOUND: {kws}")
