import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('ground_truth_keys.json', encoding='utf-8') as f:
    gt = json.load(f)

# Keep units 1, 2, 3, 4, replace 5 & 6 if exist
gt['units'] = [u for u in gt['units'] if u['unit'] not in [5, 6]]

# ==================== UNIT 5 ====================
u5_data = {
    "unit": 5,
    "title": "Conditionals: zero, first, second, third, mixed, inverted / unless, in case, as long as, provided (that)",
    "sections": [
        {
            "section": "A",
            "section_title": "Conditionals: Basic concepts",
            "section_rubric": "A. Read each sentence and decide whether the condition is likely, unlikely, or true.",
            "questions": [
                {"question_number": 1, "valid_answers": ["Yes"]},
                {"question_number": 2, "valid_answers": ["unlikely"]},
                {"question_number": 3, "valid_answers": ["thấp"]},
                {"question_number": 4, "valid_answers": ["Yes"]},
                {"question_number": 5, "valid_answers": ["No"]},
                {"question_number": 6, "valid_answers": ["No"]},
                {"question_number": 7, "valid_answers": ["Yes"]},
                {"question_number": 8, "valid_answers": ["Yes"]},
                {"question_number": 9, "valid_answers": ["No"]},
                {"question_number": 10, "valid_answers": ["Yes"]},
                {"question_number": 11, "valid_answers": ["Yes"]},
                {"question_number": 12, "valid_answers": ["Yes"]},
            ]
        },
        {
            "section": "B",
            "section_title": "unless, in case, as long as, provided (that)",
            "section_rubric": "B. Choose the correct word or phrase.",
            "questions": [
                {"question_number": 1, "valid_answers": ["unless"]},
                {"question_number": 2, "valid_answers": ["in case"]},
                {"question_number": 3, "valid_answers": ["as long as"]},
                {"question_number": 4, "valid_answers": ["if"]},
                {"question_number": 5, "valid_answers": ["So long as", "so long as"]},
                {"question_number": 6, "valid_answers": ["in case"]},
                {"question_number": 7, "valid_answers": ["provided"]},
                {"question_number": 8, "valid_answers": ["unless"]},
            ]
        },
        {
            "section": "C",
            "section_title": "Parallel Universes Cloze",
            "section_rubric": "C. Complete using the correct form of the verbs in brackets.",
            "questions": [
                {"question_number": 1, "valid_answers": ["is"]},
                {"question_number": 2, "valid_answers": ["means"]},
                {"question_number": 3, "valid_answers": ["were", "was"]},
                {"question_number": 4, "valid_answers": ["knew"]},
                {"question_number": 5, "valid_answers": ["had won"]},
                {"question_number": 6, "valid_answers": ["had won"]},
                {"question_number": 7, "valid_answers": ["will have"]},
                {"question_number": 8, "valid_answers": ["don't", "do not"]},
                {"question_number": 9, "valid_answers": ["to think", "thinking"]},
                {"question_number": 10, "valid_answers": ["I'll be", "I will be", "i'll be", "i will be"]},
            ]
        },
        {
            "section": "D",
            "section_title": "Zero, First and Second Conditionals",
            "section_rubric": "D. Complete using the correct form of the verbs in brackets.",
            "questions": [
                {"question_number": 1, "valid_answers": ["leaves"]},
                {"question_number": 2, "valid_answers": ["will call"]},
                {"question_number": 3, "valid_answers": ["are taking", "take"]},
                {"question_number": 4, "valid_answers": ["have been"]},
                {"question_number": 5, "valid_answers": ["find", "see"]},
                {"question_number": 6, "valid_answers": ["have seen", "have got", "got"]},
                {"question_number": 7, "valid_answers": ["has been working", "has worked"]},
                {"question_number": 8, "valid_answers": ["take"]},
                {"question_number": 9, "valid_answers": ["remember"]},
                {"question_number": 10, "valid_answers": ["don't want", "do not want"]},
            ]
        },
        {
            "section": "E",
            "section_title": "Second Conditional Rewrites",
            "section_rubric": "E. Write sentences using the second conditional.",
            "questions": [
                {"question_number": 1, "valid_answers": ["If I lived alone, I would get lonely", "If I lived alone, I would get lonely.", "If I lived alone, I'd get lonely", "If I lived alone, I'd get lonely."]},
                {"question_number": 2, "valid_answers": ["If Don didn't have so much homework, he would play football tonight", "If Don didn't have so much homework, he would play football tonight.", "If Don didn't have such a lot of homework, he would play football tonight", "If Don didn't have such a lot of homework, he would play football tonight."]},
                {"question_number": 3, "valid_answers": ["If I could swim, I would go scuba diving with Terry", "If I could swim, I would go scuba diving with Terry.", "If I were able to swim, I would go scuba diving with Terry", "If I were able to swim, I would go scuba diving with Terry.", "If I knew how to swim, I would go scuba diving with Terry", "If I knew how to swim, I would go scuba diving with Terry."]},
                {"question_number": 4, "valid_answers": ["If we had enough money, we would order a pizza", "If we had enough money, we would order a pizza.", "We'd order pizza if we had enough money", "We'd order pizza if we had enough money."]},
                {"question_number": 5, "valid_answers": ["If we were staying in the same hotel, we could share a room", "If we were staying in the same hotel, we could share a room.", "If we stayed in the same hotel, we could share a room", "If we stayed in the same hotel, we could share a room."]},
                {"question_number": 6, "valid_answers": ["If I were you, I would call Antony right now", "If I were you, I would call Antony right now.", "If I were you, I'd call Antony right now", "If I were you, I'd call Antony right now."]},
                {"question_number": 7, "valid_answers": ["If I didn't have to help my dad with something, I could come", "If I didn't have to help my dad with something, I could come.", "If I didn't have to help my dad, I could come", "If I didn't have to help my dad, I could come.", "I'd come if I didn't have to help my dad with something", "I'd come if I didn't have to help my dad with something."]},
                {"question_number": 8, "valid_answers": ["If I went to bed as late as you, I wouldn't be able to get up early in the morning", "If I went to bed as late as you, I wouldn't be able to get up early in the morning.", "I wouldn't be able to get up early in the morning if I went to bed as late as you", "I wouldn't be able to get up early in the morning if I went to bed as late as you."]},
            ]
        },
        {
            "section": "F",
            "section_title": "Third Conditional Rewrites",
            "section_rubric": "F. Write sentences using the third conditional.",
            "questions": [
                {"question_number": 1, "valid_answers": ["If you hadn't started learning English a year earlier, you wouldn't have done this book last year", "If you hadn't started learning English a year earlier, you wouldn't have done this book last year."]},
                {"question_number": 2, "valid_answers": ["If a meteor had struck the Earth, the dinosaurs wouldn't have become extinct", "If a meteor had struck the Earth, the dinosaurs wouldn't have become extinct.", "The dinosaurs wouldn't have become extinct if a meteor had struck the Earth", "The dinosaurs wouldn't have become extinct if a meteor had struck the Earth."]},
                {"question_number": 3, "valid_answers": ["If your best friend hadn't won the lottery last summer, they wouldn't have moved to a bigger house", "If your best friend hadn't won the lottery last summer, they wouldn't have moved to a bigger house."]},
                {"question_number": 4, "valid_answers": ["If your parents had met, you would have been born", "If your parents had met, you would have been born."]},
                {"question_number": 5, "valid_answers": ["If there hadn't been enough lifeboats on the Titanic, not everyone on board would have survived", "If there hadn't been enough lifeboats on the Titanic, not everyone on board would have survived."]},
                {"question_number": 6, "valid_answers": ["If Van Gogh hadn't been recognised as a great painter during his lifetime, he would have died in poverty", "If Van Gogh hadn't been recognised as a great painter during his lifetime, he would have died in poverty.", "Van Gogh would have died in poverty if he hadn't been recognised as a great painter during his lifetime", "Van Gogh would have died in poverty if he hadn't been recognised as a great painter during his lifetime."]},
                {"question_number": 7, "valid_answers": ["If Madonna had been discovered, she would have made records", "If Madonna had been discovered, she would have made records.", "Madonna would have made records if she had been discovered", "Madonna would have made records if she had been discovered."]},
            ]
        },
        {
            "section": "G",
            "section_title": "Mixed Conditionals",
            "section_rubric": "G. Complete using the correct form of the verbs in brackets.",
            "questions": [
                {"question_number": 1, "valid_answers": ["you had done", "you'd done"]},
                {"question_number": 2, "valid_answers": ["wouldn't be standing / had brought", "wouldn't be standing / we'd brought"]},
                {"question_number": 3, "valid_answers": ["hadn't stayed up / wouldn't feel", "hadn't stayed up / wouldn't be feeling"]},
                {"question_number": 4, "valid_answers": ["I'd be / hadn't helped", "I would be / hadn't helped"]},
                {"question_number": 5, "valid_answers": ["I would have recorded", "I'd have recorded"]},
                {"question_number": 6, "valid_answers": ["I would have asked / hadn't already had", "I'd have asked / didn't already have"]},
                {"question_number": 7, "valid_answers": ["didn't live / wouldn't have been", "hadn't lived / wouldn't have been"]},
                {"question_number": 8, "valid_answers": ["wouldn't have needed / were", "wouldn't have needed / was"]},
                {"question_number": 9, "valid_answers": ["Would you have got / hadn't offered"]},
                {"question_number": 10, "valid_answers": ["had / would you have retired"]},
            ]
        },
        {
            "section": "H",
            "section_title": "Inverted Conditionals",
            "section_rubric": "H. Rewrite the sentences using inverted conditional structures (Should / Were / Had).",
            "questions": [
                {"question_number": 1, "valid_answers": ["Should her condition improve, we'll inform you immediately", "Should her condition improve, we'll inform you immediately.", "We'll inform you immediately should her condition improve", "We'll inform you immediately should her condition improve."]},
                {"question_number": 2, "valid_answers": ["Should Jade get to interview a famous politician, she will ask lots of difficult questions", "Should Jade get to interview a famous politician, she will ask lots of difficult questions.", "Jade will ask lots of difficult questions should she get to interview a famous politician", "Jade will ask lots of difficult questions should she get to interview a famous politician."]},
                {"question_number": 3, "valid_answers": ["Were you able to go abroad for the summer, where would you go?", "Where would you go were you able to go abroad for the summer?"]},
                {"question_number": 4, "valid_answers": ["Were I to become a vet, I'd find putting animals down very difficult", "Were I to become a vet, I'd find putting animals down very difficult.", "Were I to become a vet, I would find putting animals down very difficult", "Were I to become a vet, I would find putting animals down very difficult.", "I'd find putting animals down very difficult were I to become a vet", "I'd find putting animals down very difficult were I to become a vet.", "I would find putting animals down very difficult were I to become a vet", "I would find putting animals down very difficult were I to become a vet."]},
                {"question_number": 5, "valid_answers": ["Were all environmental pollution to stop today, the world would be much better off", "Were all environmental pollution to stop today, the world would be much better off.", "The world would be much better off were all environmental pollution to stop today", "The world would be much better off were all environmental pollution to stop today."]},
                {"question_number": 6, "valid_answers": ["Had the hole in the ozone layer been discovered sooner, fewer people would have got skin cancer", "Had the hole in the ozone layer been discovered sooner, fewer people would have got skin cancer.", "Fewer people would have got skin cancer had the hole in the ozone layer been discovered sooner", "Fewer people would have got skin cancer had the hole in the ozone layer been discovered sooner."]},
                {"question_number": 7, "valid_answers": ["Had I not had such a good English teacher at school, I wouldn't have become a teacher", "Had I not had such a good English teacher at school, I wouldn't have become a teacher.", "Had I not had such a good English teacher at school, I would not have become a teacher", "Had I not had such a good English teacher at school, I would not have become a teacher.", "I wouldn't have become a teacher had I not had such a good English teacher at school", "I wouldn't have become a teacher had I not had such a good English teacher at school.", "I would not have become a teacher had I not had such a good English teacher at school", "I would not have become a teacher had I not had such a good English teacher at school."]},
            ]
        },
        {
            "section": "I",
            "section_title": "Only Child Passage (Extra Word / Correct)",
            "section_rubric": "I. If a line is correct, choose 'correct'. If there is an extra word, choose the extra word.",
            "questions": [
                {"question_number": 1, "valid_answers": ["correct"]},
                {"question_number": 2, "valid_answers": ["have"]},
                {"question_number": 3, "valid_answers": ["correct"]},
                {"question_number": 4, "valid_answers": ["correct"]},
                {"question_number": 5, "valid_answers": ["for"]},
                {"question_number": 6, "valid_answers": ["would"]},
                {"question_number": 7, "valid_answers": ["except"]},
                {"question_number": 8, "valid_answers": ["it"]},
                {"question_number": 9, "valid_answers": ["correct"]},
                {"question_number": 10, "valid_answers": ["will"]},
                {"question_number": 11, "valid_answers": ["correct"]},
            ]
        }
    ]
}

# ==================== UNIT 6 ====================
u6_data = {
    "unit": 6,
    "title": "Comparatives and superlatives / so, such, enough, too",
    "sections": [
        {
            "section": "A",
            "section_title": "Comparative Adjectives and Adverbs",
            "section_rubric": "A. Complete using the comparative forms of the words in capitals.",
            "questions": [
                {"question_number": 1, "valid_answers": ["taller"]},
                {"question_number": 2, "valid_answers": ["greener"]},
                {"question_number": 3, "valid_answers": ["fitter"]},
                {"question_number": 4, "valid_answers": ["happier"]},
                {"question_number": 5, "valid_answers": ["trendier", "more trendy"]},
                {"question_number": 6, "valid_answers": ["more nervous"]},
                {"question_number": 7, "valid_answers": ["wiser"]},
                {"question_number": 8, "valid_answers": ["cheaper"]},
                {"question_number": 9, "valid_answers": ["lazier"]},
                {"question_number": 10, "valid_answers": ["more serious"]},
                {"question_number": 11, "valid_answers": ["more quickly"]},
                {"question_number": 12, "valid_answers": ["better"]},
                {"question_number": 13, "valid_answers": ["less"]},
                {"question_number": 14, "valid_answers": ["worse"]},
                {"question_number": 15, "valid_answers": ["farther/further", "farther", "further"]},
            ]
        },
        {
            "section": "B",
            "section_title": "Superlative Adjectives and Adverbs",
            "section_rubric": "B. Complete using the superlative forms of the words in capitals.",
            "questions": [
                {"question_number": 1, "valid_answers": ["greatest"]},
                {"question_number": 2, "valid_answers": ["most boring"]},
                {"question_number": 3, "valid_answers": ["highest"]},
                {"question_number": 4, "valid_answers": ["luckiest"]},
                {"question_number": 5, "valid_answers": ["most often/the most often", "most often", "the most often"]},
                {"question_number": 6, "valid_answers": ["deepest"]},
                {"question_number": 7, "valid_answers": ["ugliest"]},
                {"question_number": 8, "valid_answers": ["worst/the worst", "worst", "the worst"]},
                {"question_number": 9, "valid_answers": ["farthest/furthest", "farthest", "furthest"]},
                {"question_number": 10, "valid_answers": ["loveliest"]},
                {"question_number": 11, "valid_answers": ["craziest"]},
                {"question_number": 12, "valid_answers": ["most modern"]},
                {"question_number": 13, "valid_answers": ["worst"]},
                {"question_number": 14, "valid_answers": ["least"]},
                {"question_number": 15, "valid_answers": ["best/the best", "best", "the best"]},
            ]
        },
        {
            "section": "C",
            "section_title": "Crime Does Pay Film Review",
            "section_rubric": "C. Complete using the correct comparative or superlative form of the words in brackets.",
            "questions": [
                {"question_number": 1, "valid_answers": ["latest / least", "latest", "least"]},
                {"question_number": 2, "valid_answers": ["worse"]},
                {"question_number": 3, "valid_answers": ["more"]},
                {"question_number": 4, "valid_answers": ["most"]},
                {"question_number": 5, "valid_answers": ["less"]},
                {"question_number": 6, "valid_answers": ["younger"]},
                {"question_number": 7, "valid_answers": ["better"]},
                {"question_number": 8, "valid_answers": ["higher / best", "higher", "best"]},
            ]
        },
        {
            "section": "D",
            "section_title": "Sentence Transformations",
            "section_rubric": "D. Complete the second sentence so that it has a similar meaning to the first sentence, using the word given.",
            "questions": [
                {"question_number": 1, "valid_answers": ["This is the best book I have ever read", "This is the best book I have ever read.", "best book I have ever", "best book I have ever read"]},
                {"question_number": 2, "valid_answers": ["This is the farthest anyone has ever been into the jungle", "This is the farthest anyone has ever been into the jungle.", "This is the furthest anyone has ever been into the jungle", "This is the furthest anyone has ever been into the jungle.", "This is the farthest anybody has ever been into the jungle", "This is the farthest anybody has ever been into the jungle.", "This is the furthest anybody has ever been into the jungle", "This is the furthest anybody has ever been into the jungle."]},
                {"question_number": 3, "valid_answers": ["It was the hardest I have ever worked in my whole life", "It was the hardest I have ever worked in my whole life."]},
                {"question_number": 4, "valid_answers": ["Every other boy in the class is shorter than Liam", "Every other boy in the class is shorter than Liam."]},
                {"question_number": 5, "valid_answers": ["This is nicer than the others along this part of the coast", "This is nicer than the others along this part of the coast.", "This beach is nicer than the others along this part of the coast", "This beach is nicer than the others along this part of the coast."]},
                {"question_number": 6, "valid_answers": ["I read that no mountain is higher than Mount Everest", "I read that no mountain is higher than Mount Everest."]},
                {"question_number": 7, "valid_answers": ["Is this the farthest north anyone has ever been?", "Is this the furthest north anyone has ever been?", "Is this the farthest north anybody has ever been?", "Is this the furthest north anybody has ever been?"]},
                {"question_number": 8, "valid_answers": ["You can't imagine an uglier painting than the one Ed did", "You can't imagine an uglier painting than the one Ed did.", "You can't imagine a painting uglier than the one Ed did", "You can't imagine a painting uglier than the one Ed did."]},
                {"question_number": 9, "valid_answers": ["The other stamps in my collection are more common than this one", "The other stamps in my collection are more common than this one.", "The other stamps in my collection are commoner than this one", "The other stamps in my collection are commoner than this one."]},
                {"question_number": 10, "valid_answers": ["Pedro is the fastest runner in the class", "Pedro is the fastest runner in the class."]},
            ]
        },
        {
            "section": "E",
            "section_title": "so... that / such... that",
            "section_rubric": "E. Rewrite the sentences using 'so' or 'such'.",
            "questions": [
                {"question_number": 1, "valid_answers": ["John is so tall that he can see over the wall", "John is so tall that he can see over the wall.", "John is so tall he can see over the wall", "John is so tall he can see over the wall."]},
                {"question_number": 2, "valid_answers": ["My sister is so clever that I'm sure she will go to university", "My sister is so clever that I'm sure she will go to university.", "My sister is so clever I'm sure she will go to university", "My sister is so clever I'm sure she will go to university."]},
                {"question_number": 3, "valid_answers": ["Last year, winter started so suddenly that many people were taken by surprise", "Last year, winter started so suddenly that many people were taken by surprise."]},
                {"question_number": 4, "valid_answers": ["Last winter, there were so many storms that we had floods", "Last winter, there were so many storms that we had floods."]},
                {"question_number": 5, "valid_answers": ["Last year, we had such a cold winter that I had to sleep with a hat on!", "Last year, we had such a cold winter that I had to sleep with a hat on"]},
                {"question_number": 6, "valid_answers": ["Last winter, there was so much snow that I skied nearly every day", "Last winter, there was so much snow that I skied nearly every day."]},
                {"question_number": 7, "valid_answers": ["Last winter, there was such a lot of snow that many wild animals died", "Last winter, there was such a lot of snow that many wild animals died."]},
                {"question_number": 8, "valid_answers": ["Last winter was so cold that the water in the pipes froze", "Last winter was so cold that the water in the pipes froze."]},
            ]
        },
        {
            "section": "F",
            "section_title": "so / such / enough / too",
            "section_rubric": "F. Choose the correct word.",
            "questions": [
                {"question_number": 1, "valid_answers": ["so"]},
                {"question_number": 2, "valid_answers": ["such"]},
                {"question_number": 3, "valid_answers": ["such"]},
                {"question_number": 4, "valid_answers": ["enough"]},
                {"question_number": 5, "valid_answers": ["so"]},
                {"question_number": 6, "valid_answers": ["so"]},
                {"question_number": 7, "valid_answers": ["such"]},
                {"question_number": 8, "valid_answers": ["so"]},
                {"question_number": 9, "valid_answers": ["too"]},
                {"question_number": 10, "valid_answers": ["such"]},
            ]
        },
        {
            "section": "G",
            "section_title": "enough",
            "section_rubric": "G. Choose the correct phrase or word.",
            "questions": [
                {"question_number": 1, "valid_answers": ["enough pizza"]},
                {"question_number": 2, "valid_answers": ["old enough"]},
                {"question_number": 3, "valid_answers": ["early enough"]},
                {"question_number": 4, "valid_answers": ["sensible enough"]},
                {"question_number": 5, "valid_answers": ["hard enough"]},
                {"question_number": 6, "valid_answers": ["enough credits"]},
                {"question_number": 7, "valid_answers": ["warm enough"]},
                {"question_number": 8, "valid_answers": ["to get"]},
                {"question_number": 9, "valid_answers": ["for us all to sit down", "us all to sit down"]},
                {"question_number": 10, "valid_answers": ["to pull"]},
            ]
        },
        {
            "section": "H",
            "section_title": "too vs very",
            "section_rubric": "H. Decide if the sentence is correct ('đúng') or replace 'too' with 'very'.",
            "questions": [
                {"question_number": 1, "valid_answers": ["đúng", "dung", "correct"]},
                {"question_number": 2, "valid_answers": ["very"]},
                {"question_number": 3, "valid_answers": ["very"]},
                {"question_number": 4, "valid_answers": ["đúng", "dung", "correct"]},
                {"question_number": 5, "valid_answers": ["đúng", "dung", "correct"]},
                {"question_number": 6, "valid_answers": ["very"]},
                {"question_number": 7, "valid_answers": ["đúng", "dung", "correct"]},
                {"question_number": 8, "valid_answers": ["đúng", "dung", "correct"]},
                {"question_number": 9, "valid_answers": ["very"]},
            ]
        },
        {
            "section": "I",
            "section_title": "The Mugging Story Cloze",
            "section_rubric": "I. Complete using 'so', 'such', or 'too'.",
            "questions": [
                {"question_number": 1, "valid_answers": ["such"]},
                {"question_number": 2, "valid_answers": ["too"]},
                {"question_number": 3, "valid_answers": ["such"]},
                {"question_number": 4, "valid_answers": ["so"]},
                {"question_number": 5, "valid_answers": ["too"]},
                {"question_number": 6, "valid_answers": ["too"]},
                {"question_number": 7, "valid_answers": ["so"]},
                {"question_number": 8, "valid_answers": ["so"]},
                {"question_number": 9, "valid_answers": ["too"]},
            ]
        }
    ]
}

gt['units'].append(u5_data)
gt['units'].append(u6_data)

with open('ground_truth_keys.json', 'w', encoding='utf-8') as f:
    json.dump(gt, f, ensure_ascii=False, indent=2)

print("Saved Units 5 and 6 to ground_truth_keys.json!")
print("U5 sections:", len(u5_data['sections']), "total Qs:", sum(len(s['questions']) for s in u5_data['sections']))
print("U6 sections:", len(u6_data['sections']), "total Qs:", sum(len(s['questions']) for s in u6_data['sections']))
