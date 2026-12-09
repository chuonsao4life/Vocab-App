import json

curriculum = json.load(open('src/data/grammar-curriculum.json', encoding='utf-8'))
b2 = next(b for b in curriculum['books'] if b['id'] == 'destination-b2')
u2_web = b2['units'][1]

print(f"Unit 2 title: {u2_web['title']}, total exercises: {len(u2_web['exercises'])}")
for i in range(15):
    ex = u2_web['exercises'][i]
    print(f"[{i:2d}] ans='{ex['correctAnswer'][:25]}' | prompt='{ex['prompt'][:60].replace(chr(10), ' ')}'")
