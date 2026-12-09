import json
import re

curriculum = json.load(open('src/data/grammar-curriculum.json', encoding='utf-8'))
b2 = next(b for b in curriculum['books'] if b['id'] == 'destination-b2')
u1_web = b2['units'][0]

gt = json.load(open('ground_truth_keys.json', encoding='utf-8'))
gt_u1 = gt['units'][0]

print(f"Total exercises in Unit 1: {len(u1_web['exercises'])}")
for i, ex in enumerate(u1_web['exercises']):
    print(f"[{i:2d}] prompt: {ex['prompt'][:45]} | ans: {ex['correctAnswer'][:25]}")
