import json

# 1. Load curriculum
curriculum = json.load(open('src/data/grammar-curriculum.json', encoding='utf-8'))
b2 = next(b for b in curriculum['books'] if b['id'] == 'destination-b2')

# Remove any vocabulary unit (Travel and transport)
b2['units'] = [u for u in b2['units'] if 'Travel and transport' not in u['title']]

# Re-number all units from 1 to 14
for i, u in enumerate(b2['units']):
    u['unitNumber'] = i + 1
    u['id'] = f'des-b2-unit-{i + 1}'

b2['totalUnits'] = len(b2['units'])
b2['totalExercises'] = sum(len(u.get('exercises', [])) for u in b2['units'])

print(f"Destination B2 units count: {len(b2['units'])}")
for u in b2['units']:
    print(f"  {u['unitNumber']}: {u['id']} - {u['title'][:40]}")
