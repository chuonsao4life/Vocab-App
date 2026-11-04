import json
from test_expander import normalize_apostrophes

gt = json.load(open('ground_truth_keys.json', encoding='utf-8'))
curriculum = json.load(open('src/data/grammar-curriculum.json', encoding='utf-8'))
index_data = json.load(open('src/data/grammar-curriculum-index.json', encoding='utf-8'))

b2_curriculum = next(b for b in curriculum['books'] if b['id'] == 'destination-b2')
b2_index = next(b for b in index_data['books'] if b['id'] == 'destination-b2')

fixed_count = 0

for gt_unit in gt['units']:
    unit_num = gt_unit['unit']
    unit_id = f"des-b2-unit-{unit_num}"
    
    web_unit = next((u for u in b2_curriculum['units'] if u['id'] == unit_id), None)
    if not web_unit:
        continue
        
    for ex in web_unit.get('exercises', []):
        curr_ans = ex.get('correctAnswer', '')
        curr_variants = [normalize_apostrophes(v.strip()) for v in curr_ans.split('|')]
        
        # Look for matching question in ground truth
        matched_gt_q = None
        for sec in gt_unit['sections']:
            for q in sec['questions']:
                # If any variant matches
                if any(normalize_apostrophes(v).lower() in [cv.lower() for cv in curr_variants] for v in q['valid_answers']):
                    matched_gt_q = q
                    break
            if matched_gt_q:
                break
                
        if matched_gt_q:
            # Merge all valid answers into correctAnswer
            new_variants = list(curr_variants)
            for va in matched_gt_q['valid_answers']:
                norm_va = normalize_apostrophes(va)
                if not any(norm_va.lower() == cv.lower() for cv in new_variants):
                    new_variants.append(norm_va)
                    
            if len(new_variants) > len(curr_variants):
                ex['correctAnswer'] = " | ".join(new_variants)
                fixed_count += 1
                print(f"Updated [Unit {unit_num}] Q#{ex.get('questionNumber')}: {ex['correctAnswer']}")

print(f"\nTotal exercises enhanced with valid alternatives: {fixed_count}")

# Save back to curriculum and index
with open('src/data/grammar-curriculum.json', 'w', encoding='utf-8') as f:
    json.dump(curriculum, f, indent=2, ensure_ascii=False)

# Sync to index
for u in b2_index.get('units', []):
    full_u = next((fu for fu in b2_curriculum['units'] if fu['id'] == u['id']), None)
    if full_u and 'exercises' in u:
        u['exercises'] = full_u['exercises']

with open('src/data/grammar-curriculum-index.json', 'w', encoding='utf-8') as f:
    json.dump(index_data, f, indent=2, ensure_ascii=False)

print("Saved updated curriculum and index files successfully.")
