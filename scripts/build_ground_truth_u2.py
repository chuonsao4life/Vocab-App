import json

curriculum = json.load(open('src/data/grammar-curriculum.json', encoding='utf-8'))
b2 = next(b for b in curriculum['books'] if b['id'] == 'destination-b2')
uPast = b2['units'][1] # Unit 2

gt_data = json.load(open('ground_truth_keys.json', encoding='utf-8'))

# Keep Unit 1
u1_gt = next(u for u in gt_data['units'] if u['unit'] == 1)

# Build Unit 2 sections
u2_sections = []
sec_map = {}
for ex in uPast['exercises']:
    sec = ex['section']
    if sec not in sec_map:
        sec_map[sec] = []
    sec_map[sec].append(ex)

for sec, exs in sec_map.items():
    questions = []
    for ex in exs:
        q_num = ex['sectionQuestionNumber']
        raw_ans = ex.get('correctAnswer', '')
        
        # Split variants by | or /
        variants = []
        for part in raw_ans.split('|'):
            p = part.strip()
            if p and p not in variants:
                variants.append(p)
            # If prompt has a phrase format like 'did not / didn't have'
            if '/' in p:
                for sub in p.split('/'):
                    s = sub.strip()
                    if s and s not in variants:
                        variants.append(s)
        
        # Clean variants
        cleaned_variants = []
        for v in variants:
            # remove surrounding quotes
            v = v.strip(' "\'')
            if v and v not in cleaned_variants:
                cleaned_variants.append(v)
                
        questions.append({
            'question_number': q_num,
            'type': ex['type'],
            'valid_answers': cleaned_variants
        })
    
    u2_sections.append({
        'section': sec,
        'questions': questions
    })

# Add book answer key variants for special rewrite questions (Section H)
# E.g. in Section H, both the partial phrase and the full sentence are valid!
sec_H = next(s for s in u2_sections if s['section'] == 'H')
h_keys = {
    1: ["would walk more", "Fifty years ago, people would walk more than they do now."],
    2: ["didn't use to let", "never used to let", "used not to let", "My parents didn't use to let me stay out late when I was young."],
    3: ["used to play", "Did you know that Carol used to play basketball for her country?"],
    4: ["have got used to sending", "We have got used to sending messages around the world instantly."],
    5: ["would often get home", "When he was a teacher, my dad would often get home quite late."],
    6: ["get used to living", "Do you think you could get used to living without your mobile phone?"],
    7: ["didn't use to go", "did not use to go", "In the past, people didn't use to go as far away on holiday as they do today."],
    8: ["didn't use to have", "never used to have", "used not to have", "This town didn't use to have so many cinemas."]
}
for q in sec_H['questions']:
    q_num = q['question_number']
    if q_num in h_keys:
        for k in h_keys[q_num]:
            if k not in q['valid_answers']:
                q['valid_answers'].append(k)

# Add book answer key variants for Section F (rewrite)
sec_F = next(s for s in u2_sections if s['section'] == 'F')
f_keys = {
    1: ["I'd been painting", "had been painting", "I had paint on my shoes because I'd been painting my bedroom all morning."],
    2: ["was buying", "had been buying", "bought", "I missed the start of the film because I was buying popcorn."],
    3: ["had been working", "had worked", "It was obvious that Bill had been working because he was very tired when I saw him."],
    4: ["needed", "We had been tidying the garden for hours and I needed a rest."],
    5: ["arrived", "When the bus arrived, we missed it because we were talking."],
    6: ["ate / watched", "was eating / watching", "During the Christmas holiday, I ate too much and watched too much TV!"],
    7: ["had learned", "had learnt", "Julian had learned all about computer games by the time he was six."],
    8: ["owned", "My grandfather owned a hotel by the beach until he sold it last year."]
}
for q in sec_F['questions']:
    q_num = q['question_number']
    if q_num in f_keys:
        for k in f_keys[q_num]:
            if k not in q['valid_answers']:
                q['valid_answers'].append(k)

u2_gt = {
    'unit': 2,
    'title': uPast['title'],
    'sections': u2_sections
}

gt_data['units'] = [u1_gt, u2_gt]

json.dump(gt_data, open('ground_truth_keys.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
print("Updated ground_truth_keys.json with Unit 1 & Unit 2!")
