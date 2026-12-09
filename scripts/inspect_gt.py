import json

gt = json.load(open('ground_truth_keys.json', encoding='utf-8'))
print('Units in ground_truth_keys.json:', len(gt['units']))
for u in gt['units']:
    sec_names = [s['section'] for s in u['sections']]
    total_q = sum(len(s['questions']) for s in u['sections'])
    print(f"Unit {u['unit']} ({u.get('title','')}): {len(u['sections'])} sections: {sec_names} (total: {total_q} questions)")
