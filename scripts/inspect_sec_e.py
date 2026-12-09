import json

curriculum = json.load(open('src/data/grammar-curriculum.json', encoding='utf-8'))
b2 = next(b for b in curriculum['books'] if b['id'] == 'destination-b2')
u1 = b2['units'][0]

sec_e = [e for e in u1['exercises'] if e.get('section') == 'E']
print(f"Section E count: {len(sec_e)}")
for e in sec_e:
    print(f"Q{e['sectionQuestionNumber']}: ans='{e['correctAnswer']}' | options={e.get('options')}")
