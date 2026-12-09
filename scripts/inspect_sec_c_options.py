import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('src/data/grammar-curriculum.json', encoding='utf-8') as f:
    d = json.load(f)

u4 = next(u for b in d['books'] for u in b['units'] if u['id'] == 'des-b2-unit-4')

sec_c_ids = [
    '1be2a8b2-eada-4035-9b31-94eacf05ac0c',
    'f51f66ba-5319-4815-85d2-8c024b811fba',
    '2f3744d4-b32a-4063-aaf2-eb957d2eec43',
    'd725bf7f-ee59-4552-8cd3-b0a464aa1cb9',
    '2312bad3-cdb2-4c33-b646-032ec3dd7197',
    'ad42de63-29c3-4f2e-b359-f3fd8024d49c',
    '1021516d-c403-4113-8e3b-b1e9ede4a5c9',
    '6ad920f7-5038-4ae3-98b3-220b9838eeed',
    '52f0bc2b-8bd5-4fd3-8c99-b72fca7665ad',
    '28b054b3-ead3-4f7e-9475-712937f4c539'
]

for i, xid in enumerate(sec_c_ids, 1):
    ex = next(e for e in u4['exercises'] if e['id'] == xid)
    print(f"Q{i}: id={xid}")
    print(f"  type={ex.get('type')}")
    print(f"  options={ex.get('options')}")
    print(f"  ans={ex.get('correctAnswer')}")
    print(f"  prompt={ex.get('prompt')}")
