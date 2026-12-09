import json

curriculum = json.load(open('src/data/grammar-curriculum.json', encoding='utf-8'))
b2 = next(b for b in curriculum['books'] if b['id'] == 'destination-b2')
u2 = b2['units'][1] # Unit 2

# Section F mappings: (short phrases, full sentence)
secF_enhancements = {
    1: ["I'd been painting", "had been painting", "I had paint on my shoes because I'd been painting my bedroom all morning.", "I had paint on my shoes because I had been painting my bedroom all morning."],
    2: ["was buying", "had been buying", "bought", "I missed the start of the film because I was buying popcorn.", "I missed the start of the film because I had been buying popcorn.", "I missed the start of the film because I bought popcorn."],
    3: ["had been working", "had worked", "It was obvious that Bill had been working because he was very tired when I saw him.", "It was obvious that Bill had worked because he was very tired when I saw him."],
    4: ["needed", "We had been tidying the garden for hours and I needed a rest."],
    5: ["arrived", "When the bus arrived, we missed it because we were talking."],
    6: ["ate / watched", "was eating / watching", "ate and watched", "During the Christmas holiday, I ate too much and watched too much TV!"],
    7: ["had learned", "had learnt", "Julian had learned all about computer games by the time he was six.", "Julian had learnt all about computer games by the time he was six."],
    8: ["owned", "My grandfather owned a hotel by the beach until he sold it last year."]
}

for ex in u2['exercises']:
    if ex.get('section') == 'F':
        q_num = ex['sectionQuestionNumber']
        if q_num in secF_enhancements:
            ex['correctAnswer'] = " | ".join(secF_enhancements[q_num])

# Section H mappings
secH_enhancements = {
    1: ["would walk more", "Fifty years ago, people would walk more than they do now."],
    2: ["didn't use to let", "never used to let", "used not to let", "My parents didn't use to let me stay out late when I was young.", "My parents never used to let me stay out late when I was young.", "My parents used not to let me stay out late when I was young."],
    3: ["used to play", "Did you know that Carol used to play basketball for her country?"],
    4: ["have got used to sending", "We have got used to sending messages around the world instantly."],
    5: ["would often get home", "When he was a teacher, my dad would often get home quite late."],
    6: ["get used to living", "Do you think you could get used to living without your mobile phone?"],
    7: ["didn't use to go", "did not use to go", "In the past, people didn't use to go as far away on holiday as they do today.", "In the past, people did not use to go as far away on holiday as they do today."],
    8: ["didn't use to have", "never used to have", "used not to have", "This town didn't use to have so many cinemas.", "This town never used to have so many cinemas.", "This town used not to have so many cinemas."]
}

for ex in u2['exercises']:
    if ex.get('section') == 'H':
        q_num = ex['sectionQuestionNumber']
        if q_num in secH_enhancements:
            ex['correctAnswer'] = " | ".join(secH_enhancements[q_num])

# Save curriculum
json.dump(curriculum, open('src/data/grammar-curriculum.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
print("Enriched Sec F and Sec H answers in grammar-curriculum.json!")
