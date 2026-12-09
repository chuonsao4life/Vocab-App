import json

gt = json.load(open('ground_truth_keys.json', encoding='utf-8'))
u2 = gt['units'][1]

print(f"Unit 2: {u2.get('title')}")
for sec in u2['sections']:
    print(f"\n--- Section {sec['section']} ({len(sec['questions'])} Qs) ---")
    for q in sec['questions']:
        print(f"  Q{q['question_number']}: raw='{q['raw_answer']}' | valid={q['valid_answers']}")
