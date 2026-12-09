import json

# 1. Update ground_truth_keys.json for Unit 2
gt = json.load(open('ground_truth_keys.json', encoding='utf-8'))
u2_gt = gt['units'][1]

# Enriched valid answers for Unit 2 Section A
u2_sec_a_answers = {
    1: ["C", "border"],
    2: ["D", "staying"],
    3: ["C", "reach"],
    4: ["A", "season"],
    5: ["B", "takes"],
    6: ["C", "trip"],
    7: ["B", "miss"],
    8: ["D", "view"],
    9: ["C", "bring"],
    10: ["D", "distance"],
    11: ["A", "book"],
    12: ["B", "home"]
}

# Enriched valid answers for Unit 2 Section F
u2_sec_f_answers = {
    1: ["B", "of visiting"],
    2: ["C", "to stay"],
    3: ["B", "not travelling"],
    4: ["D", "to learn"],
    5: ["A", "me"],
    6: ["D", "at the airport"],
    7: ["D", "to go"],
    8: ["B", "from"]
}

for sec in u2_gt['sections']:
    if sec['section'] == 'A':
        for q in sec['questions']:
            qnum = q['question_number']
            if qnum in u2_sec_a_answers:
                q['valid_answers'] = u2_sec_a_answers[qnum]
    elif sec['section'] == 'F':
        for q in sec['questions']:
            qnum = q['question_number']
            if qnum in u2_sec_f_answers:
                q['valid_answers'] = u2_sec_f_answers[qnum]
    elif sec['section'] == 'D':
        for q in sec['questions']:
            if q['question_number'] == 4:
                q['valid_answers'] = ["turn round", "turn back"]
    elif sec['section'] == 'G':
        for q in sec['questions']:
            if q['question_number'] == 8:
                q['valid_answers'] = ["is", "been"]

with open('ground_truth_keys.json', 'w', encoding='utf-8') as f:
    json.dump(gt, f, ensure_ascii=False, indent=2)

print("Updated ground_truth_keys.json for Unit 2.")
