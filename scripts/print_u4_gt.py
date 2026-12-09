import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('ground_truth_keys.json', encoding='utf-8') as f:
    gt = json.load(f)

u4 = gt['units'][3]
print(f"Unit {u4['unit']}: {u4.get('title')}")
for s in u4['sections']:
    print(f"--- Section {s['section']} ({len(s['questions'])} questions) ---")
    for q in s['questions']:
        print(f"  Q{q['question_number']}: {q['valid_answers']}")
