import json
import re

curriculum = json.load(open('src/data/grammar-curriculum.json', encoding='utf-8'))
b2 = next(b for b in curriculum['books'] if b['id'] == 'destination-b2')
u1_web = b2['units'][0]

gt = json.load(open('ground_truth_keys.json', encoding='utf-8'))
gt_u1 = gt['units'][0]

def norm(s):
    if not s: return ""
    return re.sub(r'[^a-z0-9]', '', s.lower())

print(f"Total web exercises in Unit 1: {len(u1_web['exercises'])}")

# Let's inspect each web exercise and see which book section & question it matches
matched_web = {} # ex_idx -> (sec, qnum)
book_to_web = {} # (sec, qnum) -> ex_idx

for sec in gt_u1['sections']:
    sec_name = sec['section']
    for q in sec['questions']:
        qnum = q['question_number']
        raw = q['raw_answer']
        variants = q['valid_answers']
        
        # Try matching web exercises
        best_match = None
        for idx, ex in enumerate(u1_web['exercises']):
            if idx in matched_web:
                continue
            ex_ans = ex.get('correctAnswer', '')
            ex_prompt = ex.get('prompt', '')
            
            # Match variants in correctAnswer
            ex_variants = [v.strip() for v in ex_ans.split('|')]
            ans_match = any(norm(v) in [norm(ev) for ev in ex_variants] for v in variants)
            
            # Or prompt contains question keywords
            if ans_match:
                best_match = idx
                break
                
        if best_match is not None:
            matched_web[best_match] = (sec_name, qnum)
            book_to_web[(sec_name, qnum)] = best_match

print(f"Matched {len(book_to_web)} / 96 book questions to web exercises.")

# Check unmatched book questions
unmatched_book = []
for sec in gt_u1['sections']:
    sec_name = sec['section']
    for q in sec['questions']:
        qnum = q['question_number']
        if (sec_name, qnum) not in book_to_web:
            unmatched_book.append((sec_name, qnum, q['raw_answer']))

print(f"Unmatched book questions ({len(unmatched_book)}):")
for item in unmatched_book:
    print(f"  Sec {item[0]} Q{item[1]}: raw='{item[2]}'")

# Check unmatched web exercises
unmatched_web = [i for i in range(len(u1_web['exercises'])) if i not in matched_web]
print(f"Unmatched web exercises ({len(unmatched_web)}):")
for i in unmatched_web:
    ex = u1_web['exercises'][i]
    print(f"  Web [{i}]: ans='{ex['correctAnswer'][:30]}' | prompt='{ex['prompt'][:50]}'")
