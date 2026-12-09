import json

gt = json.load(open('ground_truth_keys.json', encoding='utf-8'))
for u in gt['units']:
    print(f"Unit {u['unit']}: {u.get('title')} | {len(u['sections'])} sections | total {sum(len(s['questions']) for s in u['sections'])} questions")
    for s in u['sections']:
        raw_ans = [q['raw_answer'] for q in s['questions']]
        print(f"   Section {s['section']}: {len(s['questions'])} questions ({s.get('type')}) -> sample ans: {raw_ans[:3]}")
