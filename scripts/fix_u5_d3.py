import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

# 1. Update ground_truth_keys.json
with open('ground_truth_keys.json', encoding='utf-8') as f:
    gt = json.load(f)

u5_gt = next(u for u in gt['units'] if u['unit'] == 5)
sec_d = next(s for s in u5_gt['sections'] if s['section'] == 'D')
q3 = next(q for q in sec_d['questions'] if q['question_number'] == 3)
q3['valid_answers'] = ['have', 'are taking', 'take']

with open('ground_truth_keys.json', 'w', encoding='utf-8') as f:
    json.dump(gt, f, ensure_ascii=False, indent=2)

# 2. Update grammar-curriculum.json
with open('src/data/grammar-curriculum.json', encoding='utf-8') as f:
    curr = json.load(f)

des = next(b for b in curr['books'] if b['id'] == 'destination-b2')
u5_curr = next(u for u in des['units'] if u['id'] == 'des-b2-unit-5')
ex_d3 = next(e for e in u5_curr['exercises'] if e.get('section') == 'D' and e.get('sectionQuestionNumber') == 3)
ex_d3['correctAnswer'] = 'have | are taking | take'

with open('src/data/grammar-curriculum.json', 'w', encoding='utf-8') as f:
    json.dump(curr, f, ensure_ascii=False, indent=2)

print("Updated Unit 5 Sec D Q3 to accept 'have' in both ground truth and curriculum!")
