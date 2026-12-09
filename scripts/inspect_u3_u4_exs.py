import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

data = json.load(open('src/data/grammar-curriculum.json', encoding='utf-8'))
b2 = next(b for b in data['books'] if b['id'] == 'destination-b2')

u3 = b2['units'][2] # Unit 3
u4 = b2['units'][3] # Unit 4

print(f"=== UNIT 3: {u3['title']} ({len(u3['exercises'])} exs) ===")
for i in range(min(15, len(u3['exercises']))):
    ex = u3['exercises'][i]
    print(f"  {i+1}: [{ex['type']}] ({ex['correctAnswer'][:25]}) {ex['prompt'][:60]}")

print(f"\n=== UNIT 4: {u4['title']} ({len(u4['exercises'])} exs) ===")
for i in range(min(15, len(u4['exercises']))):
    ex = u4['exercises'][i]
    print(f"  {i+1}: [{ex['type']}] ({ex['correctAnswer'][:25]}) {ex['prompt'][:60]}")
