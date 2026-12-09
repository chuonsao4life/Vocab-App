import json

data = json.load(open('src/data/grammar-curriculum.json', encoding='utf-8'))
b2 = next(b for b in data['books'] if b['id'] == 'destination-b2')
u1 = b2['units'][0]

print(f"Total exercises in Unit 1: {len(u1['exercises'])}")
for i, ex in enumerate(u1['exercises']):
    print(f"Index {i:2d} (Q#{ex.get('questionNumber', i+1)}): ans='{ex['correctAnswer'][:25]}' | prompt='{ex['prompt'][:60].replace('\n', ' ')}'")
