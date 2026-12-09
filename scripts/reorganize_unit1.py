import json

# Load curriculum
curriculum = json.load(open('src/data/grammar-curriculum.json', encoding='utf-8'))
b2 = next(b for b in curriculum['books'] if b['id'] == 'destination-b2')
u1_web = b2['units'][0]

old_exs = u1_web['exercises']
print(f"Original Unit 1 exercises count: {len(old_exs)}")

# Based on our exhaustive analysis of indices:
# Section A (10 questions): indices 0 to 9
# Section B (8 questions): indices 73 to 80
# Section C (10 questions): index 81 (Q1), index 69 (Q2), index 70 (Q3), indices 82 to 88 (Q4 to Q10)
# Section D (10 questions): indices 28 to 37
# Section E (10 questions): indices 10 to 19
# Section F (9 questions): indices 38 to 46
# Section G (8 questions): indices 20 to 27
# Section H (10 questions): indices 47 to 56
# Section I (12 questions): indices 57 to 68
# Section J (9 questions): index 89 (Q1), index 90 (Q2), index 71 (Q3), index 91 (Q4), index 92 (Q5), index 93 (Q6), index 94 (Q7), index 95 (Q8), index 72 (Q9)

section_indices = {
    'A': [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
    'B': [73, 74, 75, 76, 77, 78, 79, 80],
    'C': [81, 69, 70, 82, 83, 84, 85, 86, 87, 88],
    'D': [28, 29, 30, 31, 32, 33, 34, 35, 36, 37],
    'E': [10, 11, 12, 13, 14, 15, 16, 17, 18, 19],
    'F': [38, 39, 40, 41, 42, 43, 44, 45, 46],
    'G': [20, 21, 22, 23, 24, 25, 26, 27],
    'H': [47, 48, 49, 50, 51, 52, 53, 54, 55, 56],
    'I': [57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68],
    'J': [89, 90, 71, 91, 92, 93, 94, 95, 72]
}

# Verify all 96 indices are accounted for exactly once
all_mapped = []
for sec, idxs in section_indices.items():
    all_mapped.extend(idxs)

print(f"Total mapped: {len(all_mapped)}, unique: {len(set(all_mapped))}")
assert sorted(all_mapped) == list(range(96)), "Mismatch in indices!"

section_titles = {
    'A': 'Circle the correct word or phrase',
    'B': 'Rewrite correctly. Change the words or phrases in bold',
    'C': 'Complete using the correct form of the verb in brackets',
    'D': 'Complete using the words in the box',
    'E': 'Choose the correct answer',
    'F': 'Complete using the correct form of the words in the box',
    'G': 'Match to make sentences',
    'H': 'Find the extra word in each line',
    'I': 'Write one word in each gap',
    'J': 'Complete each second sentence using the word given'
}

# Load ground truth to cross-reference valid answers
gt = json.load(open('ground_truth_keys.json', encoding='utf-8'))
gt_u1 = gt['units'][0]
gt_map = {}
for sec in gt_u1['sections']:
    for q in sec['questions']:
        gt_map[(sec['section'], q['question_number'])] = q

new_exercises = []
global_qnum = 1

for sec_letter in ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J']:
    idxs = section_indices[sec_letter]
    for sec_qnum, idx in enumerate(idxs, 1):
        ex = dict(old_exs[idx]) # copy
        ex['section'] = sec_letter
        ex['sectionTitle'] = section_titles[sec_letter]
        ex['sectionQuestionNumber'] = sec_qnum
        ex['questionNumber'] = sec_qnum # question number within section
        ex['globalQuestionNumber'] = global_qnum
        
        # Merge ground truth valid answers into correctAnswer
        gt_entry = gt_map.get((sec_letter, sec_qnum))
        if gt_entry:
            book_variants = gt_entry['valid_answers']
            existing_variants = [v.strip() for v in ex.get('correctAnswer', '').split('|') if v.strip()]
            # Combine variants, preserving uniqueness case-insensitively
            combined = list(book_variants)
            for ev in existing_variants:
                if not any(ev.lower().strip() == bv.lower().strip() for bv in combined):
                    combined.append(ev)
            ex['correctAnswer'] = ' | '.join(combined)
            ex['bookValidAnswers'] = book_variants
            
        new_exercises.append(ex)
        global_qnum += 1

print(f"Reorganized {len(new_exercises)} exercises.")
for sec_letter in ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J']:
    sec_exs = [e for e in new_exercises if e['section'] == sec_letter]
    print(f"  Section {sec_letter}: {len(sec_exs)} questions")

# Update curriculum
u1_web['exercises'] = new_exercises

# Save curriculum
with open('src/data/grammar-curriculum.json', 'w', encoding='utf-8') as f:
    json.dump(curriculum, f, ensure_ascii=False, indent=2)

print("Saved updated src/data/grammar-curriculum.json")

# Also sync to grammar-curriculum-index.json if units summary has it
curriculum_index = json.load(open('src/data/grammar-curriculum-index.json', encoding='utf-8'))
b2_idx = next((b for b in curriculum_index['books'] if b['id'] == 'destination-b2'), None)
if b2_idx:
    u1_idx = b2_idx['units'][0]
    u1_idx['exercisesCount'] = len(new_exercises)
    with open('src/data/grammar-curriculum-index.json', 'w', encoding='utf-8') as f:
        json.dump(curriculum_index, f, ensure_ascii=False, indent=2)
    print("Saved updated src/data/grammar-curriculum-index.json")
