import json

curriculum = json.load(open('src/data/grammar-curriculum.json', encoding='utf-8'))
b2 = next(b for b in curriculum['books'] if b['id'] == 'destination-b2')
u1 = b2['units'][0]

for ex in u1['exercises']:
    if ex.get('section') == 'A' and ex.get('sectionQuestionNumber') == 8:
        variants = [v.strip() for v in ex['correctAnswer'].split('|')]
        for extra in ["I don't go / I always try", "don't go / I always try", "don't go / always try"]:
            if extra not in variants:
                variants.append(extra)
        ex['correctAnswer'] = " | ".join(variants)
        print(f"Patched A8: {ex['correctAnswer']}")

with open('src/data/grammar-curriculum.json', 'w', encoding='utf-8') as f:
    json.dump(curriculum, f, ensure_ascii=False, indent=2)
