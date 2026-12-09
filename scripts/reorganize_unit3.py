import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('src/data/grammar-curriculum.json', encoding='utf-8') as f:
    full_data = json.load(f)

des_b2 = next(b for b in full_data.get('books', []) if b.get('id') == 'destination-b2')
u3 = next(u for u in des_b2.get('units', []) if u.get('id') == 'des-b2-unit-3')
exs = u3['exercises']

print(f"Original Unit 3 exercises: {len(exs)}")

# Define the sections and question mappings (0-indexed into original exs)
# Section A: 12 questions (PDF page 33 top)
# Rubric: If a word or phrase in bold is correct, put a tick (✓). If it is incorrect, rewrite it correctly on the line, including all possibilities.
sec_a_indices = [53, 58, 54, 10, 59, 11, 60, 61, 12, 13, 14, 62]

# Section B: 10 questions (PDF page 33 mid)
# Rubric: Circle the correct word or phrase. If both options are correct, circle both.
sec_b_indices = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]

# Section C: 7 questions (PDF page 33 bottom)
# Rubric: Write a word or short phrase in each gap.
# Passage: At the end of this month, I'll (1)...
sec_c_indices = [55, 15, 56, 16, 57] # wait, let's verify how many questions are in C
# Let's inspect which ones are in Section C:
