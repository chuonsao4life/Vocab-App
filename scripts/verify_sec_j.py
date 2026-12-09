import json

curriculum = json.load(open('src/data/grammar-curriculum.json', encoding='utf-8'))
b2 = next(b for b in curriculum['books'] if b['id'] == 'destination-b2')
u1_web = b2['units'][0]

sec_j = [e for e in u1_web['exercises'] if e.get('section') == 'J']
print(f"Section J count: {len(sec_j)}")
for e in sec_j:
    print(f"Q{e['sectionQuestionNumber']}: ans='{e['correctAnswer']}'")
