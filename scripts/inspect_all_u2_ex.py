import json

data = json.load(open('src/data/grammar-curriculum.json', encoding='utf-8'))
b2 = next(b for b in data['books'] if b['id'] == 'destination-b2')
u2 = b2['units'][1]

print(f"Total exercises in Unit 2: {len(u2['exercises'])}")
for i, ex in enumerate(u2['exercises']):
    print(f"Index {i:2d}: ans='{ex['correctAnswer'][:25]}' | prompt='{ex['prompt'][:60].replace(chr(10), ' ')}'")
