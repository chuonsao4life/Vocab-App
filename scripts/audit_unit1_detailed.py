import json
import re

curriculum = json.load(open('src/data/grammar-curriculum.json', encoding='utf-8'))
b2 = next(b for b in curriculum['books'] if b['id'] == 'destination-b2')
u1_web = b2['units'][0]

gt = json.load(open('ground_truth_keys.json', encoding='utf-8'))
gt_u1 = gt['units'][0]

print(f"Auditing Unit 1: Book total sections = {len(gt_u1['sections'])}, Web total exercises = {len(u1_web['exercises'])}")

def norm(s):
    if not s: return ""
    return re.sub(r'[^a-z0-9]', '', s.lower())

for sec in gt_u1['sections']:
    sec_name = sec['section']
    sec_questions = sec['questions']
    found_count = 0
    missing_qnums = []
    missing_details = {}
    
    for q in sec_questions:
        qnum = q['question_number']
        raw = q['raw_answer']
        variants = q['valid_answers']
        
        # Search web exercises for this question
        matched_ex = None
        for idx, ex in enumerate(u1_web['exercises']):
            ex_ans = ex.get('correctAnswer', '')
            ex_prompt = ex.get('prompt', '')
            
            # Check answer match
            ex_variants = [v.strip() for v in ex_ans.split('|')]
            if any(norm(v) in [norm(ev) for ev in ex_variants] for v in variants):
                matched_ex = (idx, ex)
                break
            # Check prompt match
            if norm(raw) in norm(ex_prompt) or any(norm(v) in norm(ex_prompt) for v in variants):
                matched_ex = (idx, ex)
                break
                
        if matched_ex:
            found_count += 1
        else:
            missing_qnums.append(qnum)
            missing_details[str(qnum)] = variants
            
    print(f"Section {sec_name}: Book has {len(sec_questions)} questions | Web found: {found_count} questions | Missing: {missing_qnums}")
    if missing_qnums:
        print(f"  Missing details: {missing_details}")
