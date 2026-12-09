import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

curriculum = json.load(open('src/data/grammar-curriculum.json', encoding='utf-8'))
b2 = next(b for b in curriculum['books'] if b['id'] == 'destination-b2')
u4 = b2['units'][3] # Web Unit 4 (Book Unit 7)

print(f"=== Web Unit 4: {u4['title']} ({len(u4['exercises'])} exercises) ===")
with open('scripts/u4_curriculum_dump.txt', 'w', encoding='utf-8') as f:
    for i, ex in enumerate(u4['exercises']):
        f.write(f"{i+1:02d}: [{ex['type']}] ({ex.get('correctAnswer', '')[:35]}) {ex.get('prompt', '')[:65]}\n")

print("Dumped to scripts/u4_curriculum_dump.txt")
