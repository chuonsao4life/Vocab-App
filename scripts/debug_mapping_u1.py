import json
import re

gt = json.load(open('ground_truth_keys.json', encoding='utf-8'))
gt_u1 = gt['units'][0]

curriculum = json.load(open('src/data/grammar-curriculum.json', encoding='utf-8'))
b2 = next(b for b in curriculum['books'] if b['id'] == 'destination-b2')
u1_web = b2['units'][0]

def norm(s):
    if not s: return ""
    return re.sub(r'[^a-z0-9]', '', s.lower())

print("=== MAPPING UNIT 1 ===")
# Sách Destination B2 Unit 1 sections:
# A: 10 questions (Present simple vs continuous)
# B: 8 questions (Rewrite correctly / error correction)
# C: 10 questions (Present perfect simple vs continuous)
# D: 10 questions (Fill in time words: ever, yet, since...)
# E: 10 questions (Multiple choice)
# F: 9 questions (Stative verbs cloze)
# G: 8 questions (Matching sentences)
# H: 10 questions (Find extra word)
# I: 12 questions (Cloze text)
# J: 9 questions (Key word transformation)

# Let's inspect where each section is currently in u1_web['exercises']
for sec in gt_u1['sections']:
    sec_name = sec['section']
    questions = sec['questions']
    print(f"\n--- Section {sec_name} ({len(questions)} questions in book) ---")
    for q in questions:
        qnum = q['question_number']
        raw = q['raw_answer']
        variants = q['valid_answers']
        
        # Find in u1_web
        found = []
        for idx, ex in enumerate(u1_web['exercises']):
            ex_ans = ex.get('correctAnswer', '')
            ex_prompt = ex.get('prompt', '')
            ex_variants = [v.strip() for v in ex_ans.split('|')]
            
            # Check answer variants
            if any(norm(v) in [norm(ev) for ev in ex_variants] for v in variants):
                found.append((idx, ex))
                continue
            # Check prompt
            if norm(raw) in norm(ex_prompt):
                found.append((idx, ex))
                continue
            # For section G matching
            if sec_name == 'G' and f"nối câu: " in ex_prompt.lower():
                pass
            # For section J
            if sec_name == 'J' and "viết lại câu hoàn chỉnh" in ex_prompt.lower():
                if any(norm(v) in norm(ex_ans) for v in variants):
                    found.append((idx, ex))
                    continue
        
        if found:
            indices = [f[0] for f in found]
            print(f"  Q{qnum}: raw='{raw}' -> Web Index {indices}")
        else:
            print(f"  Q{qnum}: raw='{raw}' -> NOT FOUND")
