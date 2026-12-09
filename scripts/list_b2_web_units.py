import json

data = json.load(open('src/data/grammar-curriculum.json', encoding='utf-8'))
b2 = next(b for b in data['books'] if b['id'] == 'destination-b2')

print(f"Total units in destination-b2 on web: {len(b2['units'])}")
for u in b2['units']:
    print(f"ID: {u['id']}, Title: {u['title']}, Exercises: {len(u['exercises'])}")
