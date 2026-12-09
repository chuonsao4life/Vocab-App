import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('src/data/grammar-curriculum.json', encoding='utf-8') as f:
    full_data = json.load(f)

des_b2 = next(b for b in full_data['books'] if b['id'] == 'destination-b2')
u3 = next(u for u in des_b2['units'] if u['id'] == 'des-b2-unit-3')
u4 = next(u for u in des_b2['units'] if u['id'] == 'des-b2-unit-4')

exs_u3 = u3['exercises']
exs_u4 = u4['exercises']

def test_keywords(name, exs, definitions):
    print(f"\nTesting {name} ({len(exs)} exercises)...")
    used = set()
    all_ok = True
    for sec in definitions:
        sec_letter = sec['section']
        for q_idx, (kws, ans) in enumerate(sec['items'], 1):
            found = None
            for ex in exs:
                if ex['id'] in used:
                    continue
                p = ex.get('prompt', '').lower()
                if all(k.lower() in p for k in kws):
                    found = ex
                    used.add(ex['id'])
                    break
            if not found:
                print(f"❌ Sec {sec_letter} Q{q_idx} FAILED to match: {kws}")
                all_ok = False
            else:
                pass
    if all_ok:
        print(f"✅ ALL {len(used)} questions matched cleanly!")
    else:
        print(f"⚠️ Only matched {len(used)} questions.")

# Let's import the definitions from a test script
