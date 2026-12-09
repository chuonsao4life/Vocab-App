import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('scripts/batch5_ground_truth.json', encoding='utf-8') as f:
    b5_units = json.load(f)

with open('ground_truth_keys.json', encoding='utf-8') as f:
    gt = json.load(f)

# format b5_units to conform to ground_truth_keys.json standard
formatted_units = []
for u in b5_units:
    unit_entry = {
        "unit": u["unit"],
        "title": u["title"],
        "sections": []
    }
    for s in u["sections"]:
        sec_entry = {
            "section": s["section"],
            "section_title": s["title"],
            "title": s["title"],
            "section_rubric": s["rubric"],
            "rubric": s["rubric"],
            "questions": []
        }
        for q in s["questions"]:
            q_entry = {
                "question_number": q["question_number"],
                "valid_answers": q["valid_answers"]
            }
            sec_entry["questions"].append(q_entry)
        unit_entry["sections"].append(sec_entry)
    formatted_units.append(unit_entry)

# Filter out any existing unit 9 or 10 if present
gt["units"] = [u for u in gt["units"] if u["unit"] not in [9, 10]]
gt["units"].extend(formatted_units)
gt["units"].sort(key=lambda u: u["unit"])

with open('ground_truth_keys.json', 'w', encoding='utf-8') as f:
    json.dump(gt, f, ensure_ascii=False, indent=2)

print("Updated ground_truth_keys.json with Units 9 & 10!")
for u in gt["units"]:
    total_q = sum(len(s["questions"]) for s in u["sections"])
    print(f"Unit {u['unit']}: {len(u['sections'])} sections, {total_q} questions")
