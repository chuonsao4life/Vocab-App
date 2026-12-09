import json

data = json.load(open('src/data/grammar-curriculum.json', encoding='utf-8'))
b2 = next(b for b in data['books'] if b['id'] == 'destination-b2')
u1 = b2['units'][0]

gt = json.load(open('ground_truth_keys.json', encoding='utf-8'))
gt_u1 = gt['units'][0]
gt_sec_j = next(s for s in gt_u1['sections'] if s['section'] == 'J')

print("=== GROUND TRUTH UNIT 1 SECTION J ===")
for q in gt_sec_j['questions']:
    print(f"  Q{q['question_number']}: {q['valid_answers']}")

print("\n=== WEB UNIT 1 QUESTIONS 90-96 ===")
for i in range(89, len(u1['exercises'])):
    ex = u1['exercises'][i]
    print(f"  Web Q{i+1}: ans='{ex['correctAnswer']}' | prompt='{ex['prompt'][:70]}'")

print("\n=== SEARCH ALL WEB UNIT 1 FOR EACH SECTION J ANSWER ===")
for q in gt_sec_j['questions']:
    qnum = q['question_number']
    found = []
    for i, ex in enumerate(u1['exercises']):
        ans = ex['correctAnswer'].lower()
        prompt = ex['prompt'].lower()
        if any(va.lower() in ans or va.lower() in prompt for va in q['valid_answers']):
            found.append((i+1, ex['correctAnswer']))
    print(f"  Section J #{qnum} ({q['raw_answer']}): found on web at {found}")
