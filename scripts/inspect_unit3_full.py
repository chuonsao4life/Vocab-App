import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

curriculum = json.load(open('src/data/grammar-curriculum.json', encoding='utf-8'))
b2 = next(b for b in curriculum['books'] if b['id'] == 'destination-b2')
u3 = b2['units'][2] # Web Unit 3 (Book Unit 5)

print(f"=== Web Unit 3: {u3['title']} ({len(u3['exercises'])} exercises) ===")
with open('scripts/u3_curriculum_dump.txt', 'w', encoding='utf-8') as f:
    for i, ex in enumerate(u3['exercises']):
        f.write(f"{i+1:02d}: [{ex['type']}] ({ex.get('correctAnswer', '')[:35]}) {ex.get('prompt', '')[:65]}\n")

print("Dumped to scripts/u3_curriculum_dump.txt")
