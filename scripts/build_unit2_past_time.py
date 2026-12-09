import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

# 1. Load curriculum
curriculum = json.load(open('src/data/grammar-curriculum.json', encoding='utf-8'))
b2 = next(b for b in curriculum['books'] if b['id'] == 'destination-b2')

# Remove any vocabulary unit (Travel and transport)
b2['units'] = [u for u in b2['units'] if 'Travel and transport' not in u['title']]

# Re-number all units
for i, u in enumerate(b2['units']):
    u['unitNumber'] = i + 1
    u['id'] = f'des-b2-unit-{i + 1}'

b2['totalUnits'] = len(b2['units'])
b2['totalExercises'] = sum(len(u.get('exercises', [])) for u in b2['units'])

uPast = b2['units'][1] # Unit 2: Past time
uPast['title'] = "Past time: past simple, past continuous, past perfect simple, past perfect continuous, would, used to, be/get used to"

# We have 99 exercises. Let's find each by id or index
old_exs = uPast['exercises']
print(f"Total old exercises: {len(old_exs)}")

# Define sections mapping
# Section A: 12 questions (idx 0 to 11)
sec_A = old_exs[0:12]
for idx, ex in enumerate(sec_A):
    ex['section'] = 'A'
    ex['sectionQuestionNumber'] = idx + 1
    ex['sectionTitle'] = 'Circle the correct word or phrase'
    ex['sectionRubric'] = 'Circle the correct word or phrase.'

# Section B: 10 questions (Q79, Q80, Q81, Q72, Q45, Q46, Q73, Q47, Q48, Q49)
# Map by indices: 78, 79, 80, 71, 44, 45, 72, 46, 47, 48
sec_B_indices = [78, 79, 80, 71, 44, 45, 72, 46, 47, 48]
sec_B = [old_exs[i] for i in sec_B_indices]
for idx, ex in enumerate(sec_B):
    ex['section'] = 'B'
    ex['sectionQuestionNumber'] = idx + 1
    ex['sectionTitle'] = 'Complete using the correct form of the verb in brackets'
    ex['sectionRubric'] = 'Complete using the correct form of the verb in brackets.'

# Section C: 16 questions (idx 12 to 27)
sec_C = old_exs[12:28]
for idx, ex in enumerate(sec_C):
    ex['section'] = 'C'
    ex['sectionQuestionNumber'] = idx + 1
    ex['sectionTitle'] = 'Complete using the correct form of the verbs in brackets'
    ex['sectionRubric'] = 'Complete using the correct form of the verbs in brackets.'
    ex['passageTitle'] = 'Letter to a friend'

# Section D: 10 questions (Q74, Q75, Q82, Q83, Q76, Q77, Q84, Q85, Q78, Q86)
# Indices: 73, 74, 81, 82, 75, 76, 83, 84, 77, 85
sec_D_indices = [73, 74, 81, 82, 75, 76, 83, 84, 77, 85]
sec_D = [old_exs[i] for i in sec_D_indices]
for idx, ex in enumerate(sec_D):
    ex['section'] = 'D'
    ex['sectionQuestionNumber'] = idx + 1
    ex['sectionTitle'] = 'Complete using the past perfect simple or past perfect continuous of the verbs in the box'
    ex['sectionRubric'] = 'Complete using the past perfect simple or past perfect continuous of the verbs in the box.'
    ex['wordBox'] = 'get • have • listen • not eat • not know • run • see • stay • wait • write'

# Section E: 8 questions (idx 28 to 35: Q29 to Q36)
sec_E = old_exs[28:36]
for idx, ex in enumerate(sec_E):
    ex['section'] = 'E'
    ex['sectionQuestionNumber'] = idx + 1
    ex['sectionTitle'] = 'Choose the correct answer'
    ex['sectionRubric'] = 'Choose the correct answer.'

# Section F: 8 questions (Q87, Q88, Q89, Q50, Q51, Q90, Q91, Q52)
# Indices: 86, 87, 88, 49, 50, 89, 90, 51
sec_F_indices = [86, 87, 88, 49, 50, 89, 90, 51]
sec_F = [old_exs[i] for i in sec_F_indices]
for idx, ex in enumerate(sec_F):
    ex['section'] = 'F'
    ex['sectionQuestionNumber'] = idx + 1
    ex['sectionTitle'] = 'Circle the incorrect words or phrases and rewrite them correctly'
    ex['sectionRubric'] = 'Circle the incorrect words or phrases and rewrite them correctly.'

# Section G: 8 questions (idx 36 to 43: Q37 to Q44)
sec_G = old_exs[36:44]
for idx, ex in enumerate(sec_G):
    ex['section'] = 'G'
    ex['sectionQuestionNumber'] = idx + 1
    ex['sectionTitle'] = 'Circle the correct word or phrase'
    ex['sectionRubric'] = 'Circle the correct word or phrase.'

# Section H: 8 questions (idx 91 to 98: Q92 to Q99)
sec_H = old_exs[91:99]
for idx, ex in enumerate(sec_H):
    ex['section'] = 'H'
    ex['sectionQuestionNumber'] = idx + 1
    ex['sectionTitle'] = 'Complete each second sentence using the word given'
    ex['sectionRubric'] = 'Complete each second sentence using the word given, so that it has a similar meaning to the first sentence. Write between two and five words in each gap.'

# Section I: 7 questions (idx 52 to 58: Q53 to Q59)
sec_I = old_exs[52:59]
for idx, ex in enumerate(sec_I):
    ex['section'] = 'I'
    ex['sectionQuestionNumber'] = idx + 1
    ex['sectionTitle'] = 'Find the extra word in each line'
    ex['sectionRubric'] = 'Find the extra word in each line.'
    ex['passageTitle'] = 'Childhood'

# Section J: 12 questions (idx 59 to 70: Q60 to Q71)
sec_J = old_exs[59:71]
for idx, ex in enumerate(sec_J):
    ex['section'] = 'J'
    ex['sectionQuestionNumber'] = idx + 1
    ex['sectionTitle'] = 'Write one word in each gap'
    ex['sectionRubric'] = 'Write one word in each gap.'
    ex['passageTitle'] = 'The night before'

all_ordered = sec_A + sec_B + sec_C + sec_D + sec_E + sec_F + sec_G + sec_H + sec_I + sec_J
print(f"Total reconstructed exercises: {len(all_ordered)}")
assert len(all_ordered) == 99, f"Expected 99 exercises but got {len(all_ordered)}"

uPast['exercises'] = all_ordered

# Update index JSON
index_data = json.load(open('src/data/grammar-curriculum-index.json', encoding='utf-8'))
b2_idx = next(b for b in index_data['books'] if b['id'] == 'destination-b2')
b2_idx['units'] = [u for u in b2_idx['units'] if 'Travel and transport' not in u['title']]
for i, u in enumerate(b2_idx['units']):
    u['unitNumber'] = i + 1
    u['id'] = f'des-b2-unit-{i + 1}'
b2_idx['totalUnits'] = len(b2_idx['units'])
b2_idx['totalExercises'] = b2['totalExercises']

# Save curriculum
json.dump(curriculum, open('src/data/grammar-curriculum.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
json.dump(index_data, open('src/data/grammar-curriculum-index.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
print("Saved curriculum files successfully!")
