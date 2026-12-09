import json

gt = json.load(open('ground_truth_keys.json', encoding='utf-8'))
u1 = gt['units'][0]

for sec in u1['sections']:
    if sec['section'] == 'A':
        for q in sec['questions']:
            if q['question_number'] == 8:
                q['valid_answers'] = [
                    "don't go / always try",
                    "I don't go / I always try",
                    "don't go / I always try",
                    "I don't go / always try"
                ]
    elif sec['section'] == 'I':
        for q in sec['questions']:
            if q['question_number'] == 2:
                q['valid_answers'] = ["do", "really", "just", "simply"]
            elif q['question_number'] == 10:
                q['valid_answers'] = ["suppose", "think"]

with open('ground_truth_keys.json', 'w', encoding='utf-8') as f:
    json.dump(gt, f, ensure_ascii=False, indent=2)

print("Patched Unit 1 questions A8, I2, I10 in ground_truth_keys.json")
