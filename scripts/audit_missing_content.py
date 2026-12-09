import json

gt = json.load(open('ground_truth_keys.json', encoding='utf-8'))
web_curriculum = json.load(open('src/data/grammar-curriculum.json', encoding='utf-8'))
b2 = next(b for b in web_curriculum['books'] if b['id'] == 'destination-b2')

for u_idx, gt_unit in enumerate(gt['units']):
    unit_num = gt_unit['unit']
    web_u = b2['units'][u_idx]
    print(f"=== UNIT {unit_num} (Web ID: {web_u['id']}) ===")
    gt_sections = {s['section']: len(s['questions']) for s in gt_unit['sections']}
    print("  Book sections & counts:", gt_sections)
    print("  Book total questions:", sum(gt_sections.values()))
    
    web_exs = web_u.get('exercises', [])
    print("  Web total exercises:", len(web_exs))
    
    # Check section tags on web exercises if any
    web_sections = set(e.get('section') for e in web_exs if e.get('section'))
    print("  Web sections labeled:", web_sections)
