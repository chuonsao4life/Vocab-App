import json
import re

gt = json.load(open('ground_truth_keys.json', encoding='utf-8'))
gt_u1 = gt['units'][0]

curriculum = json.load(open('src/data/grammar-curriculum.json', encoding='utf-8'))
b2 = next(b for b in curriculum['books'] if b['id'] == 'destination-b2')
u1_web = b2['units'][0]

print(f"Total exercises in web Unit 1: {len(u1_web['exercises'])}")

# Let's inspect each exercise: prompt, correctAnswer, type
for i, ex in enumerate(u1_web['exercises']):
    sec = ex.get('section', 'NONE')
    qnum = ex.get('questionNumber', i+1)
    prompt = ex.get('prompt', '')[:50].replace('\n', ' ')
    ans = ex.get('correctAnswer', '')[:30]
    print(f"[{i:2d}] (sec={sec}, qNum={qnum}) ans='{ans}' | prompt='{prompt}'")
