import json

data = json.load(open('src/data/grammar-curriculum.json', encoding='utf-8'))
b2 = next(b for b in data['books'] if b['id'] == 'destination-b2')
uPast = next(u for u in b2['units'] if 'quá khứ' in u['title'])

print("Inspecting all 99 questions of Past time...")
# Let's write a mapping script
