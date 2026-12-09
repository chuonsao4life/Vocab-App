import json
import re
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('src/data/grammar-curriculum.json', encoding='utf-8') as f:
    curriculum = json.load(f)

with open('ground_truth_keys.json', encoding='utf-8') as f:
    ground_truth = json.load(f)

def normalize(s):
    if not s: return ""
    s = s.strip().lower()
    s = re.sub(r"[’‘`]", "'", s)
    s = re.sub(r'[“”]', '"', s)
    s = re.sub(r"^['\"“‘\s]+|['\"”’,.?!:;\s]+$", "", s)
    s = re.sub(r"\s+", " ", s)
    return s.strip()

des_b2 = next(b for b in curriculum['books'] if b['id'] == 'destination-b2')

for unit_num in [11, 12]:
    u_curr = next(u for u in des_b2['units'] if u['id'] == f'des-b2-unit-{unit_num}')
    u_gt = next(u for u in ground_truth['units'] if u['unit'] == unit_num)
    
    curr_exs = u_curr['exercises']
    gt_sections = u_gt['sections']
    
    print(f"\n==================== UNIT {unit_num} ====================")
    print(f"Curriculum exercises: {len(curr_exs)}")
    
    curr_map = {}
    for ex in curr_exs:
        key = (ex.get('section'), ex.get('sectionQuestionNumber'))
        curr_map[key] = ex
    
    total_checked = 0
    total_passed = 0
    errors = []
    
    for sec_data in gt_sections:
        sec = sec_data['section']
        for q in sec_data['questions']:
            q_num = q['question_number']
            total_checked += 1
            key = (sec, q_num)
            if key not in curr_map:
                errors.append(f"Missing in curriculum: Sec {sec} Q{q_num}")
                continue
            ex = curr_map[key]
            candidates = [normalize(c) for c in ex['correctAnswer'].split('|')]
            for v in q['valid_answers']:
                norm_v = normalize(v)
                if norm_v not in candidates:
                    errors.append(f"Variant '{v}' (norm: '{norm_v}') not accepted in Sec {sec} Q{q_num}! Candidates: {candidates}")
                else:
                    total_passed += 1
                    
    print(f"Total checked: {total_checked}, Passed: {total_passed}")
    if errors:
        print(f"ERRORS ({len(errors)}):")
        for e in errors[:10]:
            print(" ", e)
    else:
        print("ALL VARIANTS 100% VALIDATED!")
