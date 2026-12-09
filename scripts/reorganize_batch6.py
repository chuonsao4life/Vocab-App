import json
import uuid
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('src/data/grammar-curriculum.json', encoding='utf-8') as f:
    curr = json.load(f)

with open('ground_truth_keys.json', encoding='utf-8') as f:
    gt = json.load(f)

des_b2 = next(b for b in curr['books'] if b['id'] == 'destination-b2')
u11 = next(u for u in des_b2['units'] if u['id'] == 'des-b2-unit-11')
u12 = next(u for u in des_b2['units'] if u['id'] == 'des-b2-unit-12')

gt11 = next(u for u in gt['units'] if u['unit'] == 11)
gt12 = next(u for u in gt['units'] if u['unit'] == 12)

gt11_map = {(s['section'], q['question_number']): (s['section_title'], s['section_rubric'], q['valid_answers'])
            for s in gt11['sections'] for q in s['questions']}
gt12_map = {(s['section'], q['question_number']): (s['section_title'], s['section_rubric'], q['valid_answers'])
            for s in gt12['sections'] for q in s['questions']}

# ==================== MAP UNIT 11 EXERCISES ====================
u11_id_map = {ex['id']: ex for ex in u11['exercises']}
u11_assigned = {}

for ex in u11['exercises']:
    p = ex['prompt'].lower()
    eid = ex['id']
    # A
    if "stewart said" in p: u11_assigned[('A', 1)] = eid
    elif "derek said" in p: u11_assigned[('A', 2)] = eid
    elif "susie said" in p: u11_assigned[('A', 3)] = eid
    elif "marcus said" in p: u11_assigned[('A', 4)] = eid
    elif "debbie says" in p: u11_assigned[('A', 5)] = eid
    elif "shakespeare" in p: u11_assigned[('A', 6)] = eid
    elif "richard said" in p: u11_assigned[('A', 7)] = eid
    elif "charlotte said" in p: u11_assigned[('A', 8)] = eid
    elif "ollie said" in p: u11_assigned[('A', 9)] = eid
    elif "pete told" in p: u11_assigned[('A', 10)] = eid
    # B
    elif "monday, my boss said" in p: u11_assigned[('B', 1)] = eid
    elif "receptionist said" in p: u11_assigned[('B', 2)] = eid
    elif "andrew may get" in p: u11_assigned[('B', 3)] = eid
    elif "colin said" in p: u11_assigned[('B', 4)] = eid
    elif "lucy says" in p: u11_assigned[('B', 5)] = eid
    elif "jordan said" in p: u11_assigned[('B', 6)] = eid
    elif "philip said" in p: u11_assigned[('B', 7)] = eid
    elif "mrs morgan" in p: u11_assigned[('B', 8)] = eid
    elif "paul said" in p: u11_assigned[('B', 9)] = eid
    elif "dan said" in p: u11_assigned[('B', 10)] = eid
    # C
    elif "tonya said" in p: u11_assigned[('C', 1)] = eid
    elif "your father said" in p: u11_assigned[('C', 2)] = eid
    elif "dana told" in p: u11_assigned[('C', 3)] = eid
    elif "wendy said" in p: u11_assigned[('C', 4)] = eid
    elif "carsen told" in p: u11_assigned[('C', 5)] = eid
    elif "bob told us" in p: u11_assigned[('C', 6)] = eid
    elif "the pattersons" in p: u11_assigned[('C', 7)] = eid
    elif "grandpa said" in p: u11_assigned[('C', 8)] = eid
    # D
    elif "following" in p and "jerry" in p: u11_assigned[('D', 1)] = eid
    elif "before" in p and "liz" in p: u11_assigned[('D', 2)] = eid
    elif "gone" in p and "barry" in p: u11_assigned[('D', 3)] = eid
    elif "starting" in p and "jessie" in p: u11_assigned[('D', 4)] = eid
    elif "george and kevin" in p: u11_assigned[('D', 5)] = eid
    elif "going" in p and "toby" in p: u11_assigned[('D', 6)] = eid
    elif "dave's mum" in p: u11_assigned[('D', 7)] = eid
    elif "thought" in p and "greg" in p: u11_assigned[('D', 8)] = eid
    elif "said tine" in p or "tine said" in p: u11_assigned[('D', 9)] = eid
    elif "said ben" in p or "ben said" in p: u11_assigned[('D', 10)] = eid
    # F
    elif "ear pierced" in p: u11_assigned[('F', 1)] = eid
    elif "six o'clock tonight" in p: u11_assigned[('F', 2)] = eid
    elif "blackpool" in p: u11_assigned[('F', 3)] = eid
    elif "graham" in p: u11_assigned[('F', 4)] = eid
    elif "feed your cat" in p: u11_assigned[('F', 5)] = eid
    elif "lindsay" in p: u11_assigned[('F', 6)] = eid
    elif "gloria" in p: u11_assigned[('F', 7)] = eid
    elif "simon" in p: u11_assigned[('F', 8)] = eid
    elif "aylesford street" in p: u11_assigned[('F', 9)] = eid
    # G
    elif "quitting the gym" in p: u11_assigned[('G', 1)] = eid
    elif "refugee" in p: u11_assigned[('G', 2)] = eid
    elif "peter three days" in p: u11_assigned[('G', 3)] = eid
    elif "last been on holiday" in p: u11_assigned[('G', 4)] = eid
    elif "which of them he preferred" in p: u11_assigned[('G', 5)] = eid
    elif "get to manchester tomorrow" in p: u11_assigned[('G', 6)] = eid
    elif "out with the weekend before" in p: u11_assigned[('G', 7)] = eid
    elif "gave him the right" in p: u11_assigned[('G', 8)] = eid
    # H
    elif "put your hand up" in p: u11_assigned[('H', 1)] = eid
    elif "blackmailed by terrorists" in p: u11_assigned[('H', 2)] = eid
    elif "the general" in p: u11_assigned[('H', 3)] = eid
    elif "giraffe" in p: u11_assigned[('H', 4)] = eid
    elif "losing my cd player" in p: u11_assigned[('H', 5)] = eid
    elif "cooperate with the police" in p: u11_assigned[('H', 6)] = eid
    elif "waiting a few more days" in p: u11_assigned[('H', 7)] = eid
    elif "politician" in p: u11_assigned[('H', 8)] = eid
    elif "homework last night" in p: u11_assigned[('H', 9)] = eid
    elif "electricity meter readers" in p: u11_assigned[('H', 10)] = eid
    # I
    elif "someone told to me" in p: u11_assigned[('I', 1)] = eid
    elif "when i first went into the bank" in p: u11_assigned[('I', 2)] = eid
    elif "they refused that to answer" in p: u11_assigned[('I', 3)] = eid
    elif "actually find a house before they could tell me" in p: u11_assigned[('I', 4)] = eid
    elif "thought this was ridiculous and so told it" in p: u11_assigned[('I', 5)] = eid
    elif "had been already found a house" in p: u11_assigned[('I', 6)] = eid
    elif "told me that about a wonderful flat" in p: u11_assigned[('I', 7)] = eid
    elif "suggested to our buying it together" in p: u11_assigned[('I', 8)] = eid
    elif "said so i was planning to buy a flat" in p: u11_assigned[('I', 9)] = eid
    elif "bank manager denied doing that" in p: u11_assigned[('I', 10)] = eid
    elif "has had looked at my finances" in p: u11_assigned[('I', 11)] = eid
    elif "begged with him to have another look" in p: u11_assigned[('I', 12)] = eid
    elif "finally, he agreed me to reconsider" in p: u11_assigned[('I', 13)] = eid
    elif "bank would was quite happy" in p: u11_assigned[('I', 14)] = eid
    elif "by then, though, it was said too late" in p: u11_assigned[('I', 15)] = eid

u11_reorganized = []
for (sec, qnum), eid in u11_assigned.items():
    ex = u11_id_map[eid]
    sec_title, sec_rubric, val_answers = gt11_map[(sec, qnum)]
    ex['section'] = sec
    ex['sectionTitle'] = sec_title
    ex['sectionRubric'] = sec_rubric
    ex['sectionQuestionNumber'] = qnum
    ex['correctAnswer'] = ' | '.join(val_answers)
    if ex['type'] == 'multiple_choice' and ex.get('options'):
        first_ans = val_answers[0]
        if first_ans not in ex['options']:
            ex['options'].append(first_ans)
    u11_reorganized.append(ex)

# Create missing Section E exercises for Unit 11 (The Excuses, 15 questions)
sec_e = next(s for s in gt11['sections'] if s['section'] == 'E')
for q in sec_e['questions']:
    qnum = q['question_number']
    val_answers = q['valid_answers']
    new_ex = {
        "id": str(uuid.uuid4()),
        "type": "fill_in_the_blank",
        "section": "E",
        "sectionTitle": sec_e['section_title'],
        "sectionRubric": sec_e['section_rubric'],
        "sectionQuestionNumber": qnum,
        "prompt": q.get('prompt', f"The Excuses gap ({qnum})"),
        "correctAnswer": ' | '.join(val_answers),
        "explanation": "Write one word in each gap.",
        "options": []
    }
    u11_reorganized.append(new_ex)

# Sort u11_reorganized
u11_reorganized.sort(key=lambda x: (x['section'], x['sectionQuestionNumber']))
u11['exercises'] = u11_reorganized
u11['title'] = gt11['title']
print(f"Unit 11 reorganized: {len(u11['exercises'])} exercises")

# ==================== MAP UNIT 12 EXERCISES ====================
u12_id_map = {ex['id']: ex for ex in u12['exercises']}
u12_assigned = {}

for ex in u12['exercises']:
    p = ex['prompt'].lower()
    eid = ex['id']
    # A
    if "minister" in p: u12_assigned[('A', 1)] = eid
    elif "spot" in p and "accident" in p: u12_assigned[('A', 2)] = eid
    elif "human brain" in p: u12_assigned[('A', 3)] = eid
    elif "michael" in p: u12_assigned[('A', 4)] = eid
    elif "office" in p: u12_assigned[('A', 5)] = eid
    elif "alexandra" in p: u12_assigned[('A', 6)] = eid
    elif "titanic" in p: u12_assigned[('A', 7)] = eid
    elif "e-mail" in p: u12_assigned[('A', 8)] = eid
    elif "april 1st" in p: u12_assigned[('A', 9)] = eid
    elif "harry hill" in p: u12_assigned[('A', 10)] = eid
    elif "german shepherd" in p: u12_assigned[('A', 11)] = eid
    elif "blackpool tower" in p: u12_assigned[('A', 12)] = eid
    # B
    elif "guy fawkes" in p: u12_assigned[('B', 1)] = eid
    elif "favourite biscuits" in p: u12_assigned[('B', 2)] = eid
    elif "new webcam" in p: u12_assigned[('B', 3)] = eid
    elif "godfather" in p: u12_assigned[('B', 4)] = eid
    elif "cathy" in p: u12_assigned[('B', 5)] = eid
    elif "beijing" in p: u12_assigned[('B', 6)] = eid
    elif "moon" in p: u12_assigned[('B', 7)] = eid
    elif "first occasion" in p: u12_assigned[('B', 8)] = eid
    elif "sympathy" in p: u12_assigned[('B', 9)] = eid
    elif "hero" in p: u12_assigned[('B', 10)] = eid
    elif "three legs" in p: u12_assigned[('B', 11)] = eid
    elif "my new school" in p: u12_assigned[('B', 12)] = eid
    # C
    elif "plays the guitar" in p: u12_assigned[('C', 1)] = eid
    elif "prince charles" in p: u12_assigned[('C', 2)] = eid
    elif "microsoft" in p: u12_assigned[('C', 3)] = eid
    elif "the euro" in p: u12_assigned[('C', 4)] = eid
    elif "friends ran for ten years" in p: u12_assigned[('C', 5)] = eid
    elif "venus is a very hot place" in p: u12_assigned[('C', 6)] = eid
    elif "cricket is popular" in p: u12_assigned[('C', 7)] = eid
    elif "buckingham palace" in p: u12_assigned[('C', 8)] = eid
    elif "the greyhound" in p: u12_assigned[('C', 9)] = eid
    elif "1984 was written" in p: u12_assigned[('C', 10)] = eid
    # D
    elif "không được dùng 'that'" in p and "reviewer" in p: u12_assigned[('D', 1)] = eid
    elif "không được dùng 'that'" in p and "classic shows" in p: u12_assigned[('D', 2)] = eid
    elif "không được dùng 'that'" in p and "presenters" in p: u12_assigned[('D', 3)] = eid
    elif "không được dùng 'that'" in p and "bored me to tears" in p: u12_assigned[('D', 4)] = eid
    elif "không được dùng 'that'" in p and "channel 7" in p: u12_assigned[('D', 5)] = eid
    elif "không được dùng 'that'" in p and "parents have had enough" in p: u12_assigned[('D', 6)] = eid
    elif "không được dùng 'that'" in p and "aimed at" in p: u12_assigned[('D', 7)] = eid
    elif "không được dùng 'that'" in p and "parents ___ watch" in p: u12_assigned[('D', 8)] = eid
    elif "không được dùng 'that'" in p and "moment ___" in p: u12_assigned[('D', 9)] = eid
    elif "không được dùng 'that'" in p and "first five minutes" in p: u12_assigned[('D', 10)] = eid
    elif "không được dùng 'that'" in p and "blame anybody" in p: u12_assigned[('D', 11)] = eid
    elif "không được dùng 'that'" in p and "in the bin" in p: u12_assigned[('D', 12)] = eid
    # E
    elif "chỗ trống (1)" in p: u12_assigned[('E', 1)] = eid
    elif "chỗ trống (2)" in p: u12_assigned[('E', 2)] = eid
    elif "chỗ trống (3)" in p: u12_assigned[('E', 3)] = eid
    elif "chỗ trống (4)" in p: u12_assigned[('E', 4)] = eid
    elif "chỗ trống (5)" in p: u12_assigned[('E', 5)] = eid
    elif "chỗ trống (6)" in p: u12_assigned[('E', 6)] = eid
    elif "chỗ trống (7)" in p: u12_assigned[('E', 7)] = eid
    elif "chỗ trống (8)" in p: u12_assigned[('E', 8)] = eid
    elif "chỗ trống (9)" in p: u12_assigned[('E', 9)] = eid
    elif "chỗ trống (10)" in p: u12_assigned[('E', 10)] = eid
    elif "chỗ trống (11)" in p: u12_assigned[('E', 11)] = eid
    elif "chỗ trống (12)" in p: u12_assigned[('E', 12)] = eid
    # F
    elif "our new teacher" in p: u12_assigned[('F', 1)] = eid
    elif "marcus in the end" in p: u12_assigned[('F', 2)] = eid
    elif "valentine's card" in p: u12_assigned[('F', 3)] = eid
    elif "jason green" in p: u12_assigned[('F', 4)] = eid
    elif "tania" in p: u12_assigned[('F', 5)] = eid
    elif "lionel's" in p: u12_assigned[('F', 6)] = eid
    elif "lend me some money" in p: u12_assigned[('F', 7)] = eid
    elif "summer" in p: u12_assigned[('F', 8)] = eid
    # G
    elif "available to us with" in p: u12_assigned[('G', 1)] = eid
    elif "who lived before the electronic age" in p: u12_assigned[('G', 2)] = eid
    elif "played to pass the time" in p: u12_assigned[('G', 3)] = eid
    elif "whose teenagers spend" in p: u12_assigned[('G', 4)] = eid
    elif "which it is having on them" in p: u12_assigned[('G', 5)] = eid
    elif "which is becoming more important" in p: u12_assigned[('G', 6)] = eid
    elif "which we watch" in p: u12_assigned[('G', 7)] = eid
    elif "that we play" in p: u12_assigned[('G', 8)] = eid
    elif "to whom they seem" in p: u12_assigned[('G', 9)] = eid
    elif "that they have on society" in p: u12_assigned[('G', 10)] = eid
    elif "which we all need" in p: u12_assigned[('G', 11)] = eid
    elif "who is willing to provide it" in p: u12_assigned[('G', 12)] = eid
    # H
    elif "before meeting / met" in p: u12_assigned[('H', 1)] = eid
    elif "after passing / passed" in p: u12_assigned[('H', 2)] = eid
    elif "having finishing / finished" in p: u12_assigned[('H', 3)] = eid
    elif "looking / looked through the window" in p: u12_assigned[('H', 4)] = eid
    elif "doing / having done" in p: u12_assigned[('H', 5)] = eid
    elif "hearing / heard a noise" in p: u12_assigned[('H', 6)] = eid
    elif "having lost / losing" in p: u12_assigned[('H', 7)] = eid
    elif "having been / being quite intelligent" in p: u12_assigned[('H', 8)] = eid
    elif "having missed / missing" in p: u12_assigned[('H', 9)] = eid
    elif "after making / made" in p: u12_assigned[('H', 10)] = eid
    # I
    elif "waiting" in p and "keys" in p: u12_assigned[('I', 1)] = eid
    elif "trying" in p and "slipped" in p: u12_assigned[('I', 2)] = eid
    elif "seeing" in p and "sorry for tim" in p: u12_assigned[('I', 3)] = eid
    elif "knowing" in p and "exam" in p: u12_assigned[('I', 4)] = eid
    elif "being" in p and "basketball" in p: u12_assigned[('I', 5)] = eid
    elif "not" in p and "japanese" in p: u12_assigned[('I', 6)] = eid
    elif "having" in p and "holidays abroad" in p: u12_assigned[('I', 7)] = eid
    elif "realising" in p and "lost" in p: u12_assigned[('I', 8)] = eid
    # J
    elif "a plane was passing overhead" in p: u12_assigned[('J', 1)] = eid
    elif "ran all the way home" in p: u12_assigned[('J', 2)] = eid
    elif "given a prescription" in p: u12_assigned[('J', 3)] = eid
    elif "newsreader said" in p: u12_assigned[('J', 4)] = eid
    elif "mrs moorcroft" in p: u12_assigned[('J', 5)] = eid
    elif "practised the piano" in p: u12_assigned[('J', 6)] = eid
    # K
    elif "game show who you" in p: u12_assigned[('K', 1)] = eid
    elif "having been won" in p: u12_assigned[('K', 2)] = eid
    elif "sports car" in p: u12_assigned[('K', 3)] = eid
    elif "having got her this far" in p: u12_assigned[('K', 4)] = eid
    elif "difficult which it can be" in p: u12_assigned[('K', 5)] = eid
    elif "pat's husband, frank" in p: u12_assigned[('K', 6)] = eid

u12_reorganized = []
for (sec, qnum), eid in u12_assigned.items():
    ex = u12_id_map[eid]
    sec_title, sec_rubric, val_answers = gt12_map[(sec, qnum)]
    ex['section'] = sec
    ex['sectionTitle'] = sec_title
    ex['sectionRubric'] = sec_rubric
    ex['sectionQuestionNumber'] = qnum
    ex['correctAnswer'] = ' | '.join(val_answers)
    if ex['type'] == 'multiple_choice' and ex.get('options'):
        first_ans = val_answers[0]
        if first_ans not in ex['options']:
            ex['options'].append(first_ans)
    u12_reorganized.append(ex)

u12_reorganized.sort(key=lambda x: (x['section'], x['sectionQuestionNumber']))
u12['exercises'] = u12_reorganized
u12['title'] = gt12['title']
print(f"Unit 12 reorganized: {len(u12['exercises'])} exercises")

# Save updated curriculum
with open('src/data/grammar-curriculum.json', 'w', encoding='utf-8') as f:
    json.dump(curr, f, ensure_ascii=False, indent=2)

print("Saved reorganized Batch 6 to src/data/grammar-curriculum.json!")
