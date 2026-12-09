import json

gt = json.load(open('ground_truth_keys.json', encoding='utf-8'))
u1 = gt['units'][0]

# Section E options text
sec_e_texts = {
    1: ["B", "is taking"],
    2: ["C", "Have you ever been"],
    3: ["C", "have already written", "have written already"],
    4: ["D", "Have you been watching"],
    5: ["A", "do you usually play"],
    6: ["C", "I have got"],
    7: ["A", "already"],
    8: ["B", "is sleeping"],
    9: ["A", "doesn't get"],
    10: ["A", "do drink", "drink"]
}

# Section G matching sentences text
sec_g_texts = {
    1: ["B", "I'm going to buy the new Racetrack CD.", "I'm going to buy the new Racetrack CD"],
    2: ["F", "of getting Dad a CD for his birthday.", "of getting Dad a CD for his birthday"],
    3: ["D", "for his glasses. Have you seen them?", "for his glasses"],
    4: ["H", "like he needs a holiday!", "like he needs a holiday"],
    5: ["A", "darker hair than her sister.", "darker hair than her sister"],
    6: ["C", "a haircut at the moment.", "a haircut at the moment"],
    7: ["E", "not old enough to drive a car.", "not old enough to drive a car"],
    8: ["G", "very annoying at the moment!", "very annoying at the moment"]
}

for sec in u1['sections']:
    if sec['section'] == 'E':
        for q in sec['questions']:
            qnum = q['question_number']
            if qnum in sec_e_texts:
                q['valid_answers'] = sec_e_texts[qnum]
    elif sec['section'] == 'G':
        for q in sec['questions']:
            qnum = q['question_number']
            if qnum in sec_g_texts:
                q['valid_answers'] = sec_g_texts[qnum]

with open('ground_truth_keys.json', 'w', encoding='utf-8') as f:
    json.dump(gt, f, ensure_ascii=False, indent=2)

print("Updated ground_truth_keys.json with enriched Section E and G variants.")
