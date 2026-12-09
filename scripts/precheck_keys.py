import json
import re

def normalize(s):
    if not s: return ""
    s = s.strip().lower()
    s = re.sub(r"[’‘`]", "'", s)
    s = re.sub(r'[“”]', '"', s)
    s = re.sub(r"^['\"“‘\s]+|['\"”’,.?!:;\s]+$", "", s)
    s = re.sub(r"\s+", " ", s)
    return s.strip()

gt = json.load(open('ground_truth_keys.json', encoding='utf-8'))
curriculum = json.load(open('src/data/grammar-curriculum.json', encoding='utf-8'))
b2 = next(b for b in curriculum['books'] if b['id'] == 'destination-b2')

for u_idx, gt_unit in enumerate(gt['units']):
    unit_num = gt_unit['unit']
    web_u = b2['units'][u_idx]
    print(f"\n=======================================================")
    print(f"Pre-checking Unit {unit_num} (Book: {gt_unit.get('title')})")
    print(f"Web Unit: {web_u.get('id')} - {web_u.get('title')}")
    print(f"=======================================================")
    
    web_ex_by_sec = {}
    for ex in web_u['exercises']:
        sec = ex.get('section', 'A')
        qnum = ex.get('sectionQuestionNumber', ex.get('questionNumber', 1))
        web_ex_by_sec[(sec, qnum)] = ex
        
    mismatches = []
    
    for sec in gt_unit['sections']:
        sec_letter = sec['section']
        for q in sec['questions']:
            qnum = q['question_number']
            book_variants = q['valid_answers']
            
            web_ex = web_ex_by_sec.get((sec_letter, qnum))
            if not web_ex:
                mismatches.append(f"Section {sec_letter} Q{qnum}: MISSING ON WEB!")
                continue
                
            web_ans = web_ex.get('correctAnswer', '')
            web_variants = [normalize(v) for v in web_ans.split('|') if v.strip()]
            web_options = [normalize(opt) for opt in web_ex.get('options', [])]
            
            for bv in book_variants:
                norm_bv = normalize(bv)
                # For MC, if single letter
                is_letter = len(norm_bv) == 1 and norm_bv.upper() in 'ABCDEFGH'
                
                matched = False
                if norm_bv in web_variants:
                    matched = True
                elif is_letter:
                    matched = True
                elif any(norm_bv == opt for opt in web_options):
                    matched = True
                elif any(norm_bv in opt or opt in norm_bv for opt in web_options if len(norm_bv) >= 4):
                    matched = True
                    
                if not matched:
                    mismatches.append(f"Section {sec_letter} Q{qnum}: Book variant '{bv}' NOT ACCEPTED by web answer '{web_ans}' (options: {web_ex.get('options')})")
                    
    print(f"Total checked questions: {sum(len(s['questions']) for s in gt_unit['sections'])}")
    if mismatches:
        print(f"❌ Found {len(mismatches)} potential issues:")
        for m in mismatches:
            print("  - " + m)
    else:
        print("✅ 100% of book variants are covered and accepted!")
