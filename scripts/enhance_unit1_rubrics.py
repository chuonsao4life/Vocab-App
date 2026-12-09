import json

curriculum = json.load(open('src/data/grammar-curriculum.json', encoding='utf-8'))
b2 = next(b for b in curriculum['books'] if b['id'] == 'destination-b2')
u1 = b2['units'][0]

rubrics = {
    'A': ('Circle the correct word or phrase.', None, None),
    'B': ('Rewrite correctly. Change the words or phrases in bold.', None, None),
    'C': ('Complete using the correct form of the verb in brackets.', None, None),
    'D': ('Complete using the words in the box.', 'already • before • ever • for • just • rarely • seldom • since • so far • still • yet', None),
    'E': ('Choose the correct answer.', None, None),
    'F': ('Complete using the correct form of the words in the box.', 'agree • appear • believe • consider • disagree • find • include • know • look • see • seem • understand', 'Ancient aviators?'),
    'G': ('Match to make sentences.', None, None),
    'H': ('Find the extra word in each line.', None, 'International friends'),
    'I': ('Write one word in each gap.', None, 'Holiday Blues'),
    'J': ('Complete each second sentence using the word given, so that it has a similar meaning to the first sentence. Write between two and five words in each gap.', None, None)
}

for ex in u1['exercises']:
    sec = ex.get('section', 'A')
    if sec in rubrics:
        rubric, wordbox, passage = rubrics[sec]
        ex['sectionRubric'] = rubric
        if wordbox:
            ex['wordBox'] = wordbox
        if passage:
            ex['passageTitle'] = passage

with open('src/data/grammar-curriculum.json', 'w', encoding='utf-8') as f:
    json.dump(curriculum, f, ensure_ascii=False, indent=2)

print("Updated Unit 1 exercises with exact rubrics, word boxes, and passage titles.")
