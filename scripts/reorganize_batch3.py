import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('src/data/grammar-curriculum.json', encoding='utf-8') as f:
    curr = json.load(f)

with open('ground_truth_keys.json', encoding='utf-8') as f:
    gt = json.load(f)

des_b2 = next(b for b in curr['books'] if b['id'] == 'destination-b2')
u5 = next(u for u in des_b2['units'] if u['id'] == 'des-b2-unit-5')
u6 = next(u for u in des_b2['units'] if u['id'] == 'des-b2-unit-6')

gt5 = next(u for u in gt['units'] if u['unit'] == 5)
gt6 = next(u for u in gt['units'] if u['unit'] == 6)

gt5_map = {(s['section'], q['question_number']): (s['section_title'], s['section_rubric'], q['valid_answers'])
           for s in gt5['sections'] for q in s['questions']}
gt6_map = {(s['section'], q['question_number']): (s['section_title'], s['section_rubric'], q['valid_answers'])
           for s in gt6['sections'] for q in s['questions']}

# ==================== MAP & REORGANIZE UNIT 5 ====================
u5_id_map = {ex['id']: ex for ex in u5['exercises']}
u5_assigned = {}

for ex in u5['exercises']:
    p = ex['prompt'].lower()
    eid = ex['id']
    
    # Sec A: Carl (1), neighbour likely/unlikely (2), neighbour cao/thap (3), Helen (4), Tarek money (5), Tarek buy car (6), Debbie UK (7), Debbie Will (8), police investigate (9), police arrest (10), uni (11), business (12)
    if "carl doesn't come to the party" in p: u5_assigned[('A', 1)] = eid
    elif "neighbour became prime minister" in p and "'likely' hay 'unlikely'" in p: u5_assigned[('A', 2)] = eid
    elif "neighbour became prime minister" in p and "'cao' hoặc 'thấp'" in p: u5_assigned[('A', 3)] = eid
    elif "helen weren't here" in p: u5_assigned[('A', 4)] = eid
    elif "tarek had had enough money" in p and "đủ tiền không" in p: u5_assigned[('A', 5)] = eid
    elif "tarek had had enough money" in p and "mua xe không" in p: u5_assigned[('A', 6)] = eid
    elif "debbie hadn't gone to the uk" in p and "có đi anh không" in p: u5_assigned[('A', 7)] = eid
    elif "debbie hadn't gone to the uk" in p and "gặp will không" in p: u5_assigned[('A', 8)] = eid
    elif "police had investigated the case" in p and "kỹ lưỡng không" in p: u5_assigned[('A', 9)] = eid
    elif "police had investigated the case" in p and "bắt keren không" in p: u5_assigned[('A', 10)] = eid
    elif "had she not gone to university" in p and "học đại học không" in p: u5_assigned[('A', 11)] = eid
    elif "had she not gone to university" in p and "kinh doanh riêng" in p: u5_assigned[('A', 12)] = eid
    
    # Sec B: unless / in case / as long as / if
    elif "decide to take a year off first" in p: u5_assigned[('B', 1)] = eid
    elif "there's a lot of traffic when we get to doncaster" in p: u5_assigned[('B', 2)] = eid
    elif "you promise to go straight to bed" in p: u5_assigned[('B', 3)] = eid
    elif "let's go to mirabella's tonight" in p: u5_assigned[('B', 4)] = eid
    elif "i've still got my health" in p: u5_assigned[('B', 5)] = eid
    elif "take a sweater with you now" in p: u5_assigned[('B', 6)] = eid
    elif "do what you like ________ you don't make any noise" in p: u5_assigned[('B', 7)] = eid
    elif "she hasn't called by midnight" in p: u5_assigned[('B', 8)] = eid
    
    # Sec C: Parallel universes cloze (1..10)
    elif "if this theory about parallel universes __ correct" in p: u5_assigned[('C', 1)] = eid
    elif "if this theory about parallel universes is correct, it _____ that" in p: u5_assigned[('C', 2)] = eid
    elif "but if that ____ true" in p: u5_assigned[('C', 3)] = eid
    elif "and if i _____ about it, how could it be me" in p: u5_assigned[('C', 4)] = eid
    elif "lottery last year in a parallel universe, and decided" in p and "it doesn't make sense" in p: u5_assigned[('C', 5)] = eid
    elif "lottery last year in a parallel universe, and decided" in p and "how is that me" in p: u5_assigned[('C', 6)] = eid
    elif "if i do something, it ________ consequences" in p: u5_assigned[('C', 7)] = eid
    elif "for example, if i _____ study, i might not pass" in p: u5_assigned[('C', 8)] = eid
    elif "i can't start _______ about different universes" in p: u5_assigned[('C', 9)] = eid
    elif "if i just ______ about the universe i actually live in" in p: u5_assigned[('C', 10)] = eid
    
    # Sec D: Zero/First/Second conditionals (10)
    elif "if she ______ at five o'clock" in p: u5_assigned[('D', 1)] = eid
    elif "we ________ you if we have any problems" in p: u5_assigned[('D', 2)] = eid
    elif "it might not be a good idea to go out tonight" in p: u5_assigned[('D', 3)] = eid
    elif "if you ________ ill all day" in p: u5_assigned[('D', 4)] = eid
    elif "if you should ____ my wallet" in p: u5_assigned[('D', 5)] = eid
    elif "let's get a different dvd" in p: u5_assigned[('D', 6)] = eid
    elif "if sean ______________ so hard lately" in p: u5_assigned[('D', 7)] = eid
    elif "if you're going into town, ____ a video" in p: u5_assigned[('D', 8)] = eid
    elif "if you see carol tonight, ________ to say hello" in p: u5_assigned[('D', 9)] = eid
    elif "don't feel you have to come if you _________ to" in p: u5_assigned[('D', 10)] = eid
    
    # Sec E: Second conditional rewrites (8)
    elif "i don't live alone so i don't get lonely" in p: u5_assigned[('E', 1)] = eid
    elif "don's got such a lot of homework" in p: u5_assigned[('E', 2)] = eid
    elif "i can't swim so i'm not going scuba diving" in p: u5_assigned[('E', 3)] = eid
    elif "we're not going to order a pizza" in p: u5_assigned[('E', 4)] = eid
    elif "we're not staying in the same hotel" in p: u5_assigned[('E', 5)] = eid
    elif "i'm not you, but i think you should call antony" in p: u5_assigned[('E', 6)] = eid
    elif "i can't come because i have to help my dad" in p: u5_assigned[('E', 7)] = eid
    elif "i don't go to bed as late as you" in p: u5_assigned[('E', 8)] = eid
    
    # Sec F: Third conditional rewrites (7)
    elif "you started learning english a year earlier" in p: u5_assigned[('F', 1)] = eid
    elif "a meteor didn't strike the earth" in p: u5_assigned[('F', 2)] = eid
    elif "your best friend won the lottery last summer" in p: u5_assigned[('F', 3)] = eid
    elif "your parents didn't meet" in p: u5_assigned[('F', 4)] = eid
    elif "there were enough lifeboats on the titanic" in p: u5_assigned[('F', 5)] = eid
    elif "van gogh was recognised as a great painter" in p: u5_assigned[('F', 6)] = eid
    elif "madonna wasn't discovered" in p: u5_assigned[('F', 7)] = eid
    
    # Sec G: Mixed conditionals (10)
    elif "if __________ (you / do) your homework last night" in p: u5_assigned[('G', 1)] = eid
    elif "we __________________ (not / stand) by the side of the road" in p: u5_assigned[('G', 2)] = eid
    elif "if i ______________ (not / stay up) so late last night" in p: u5_assigned[('G', 3)] = eid
    elif "_____ (i / be) in terrible trouble right now" in p: u5_assigned[('G', 4)] = eid
    elif "if i had a video recorder, __________________ (i / record)" in p: u5_assigned[('G', 5)] = eid
    elif "_______________ (i / ask) for andy's phone number" in p: u5_assigned[('G', 6)] = eid
    elif "if cody ___________________________ (not / live) so far away" in p: u5_assigned[('G', 7)] = eid
    elif "tracy _______________________ (not / need) extra lessons" in p: u5_assigned[('G', 8)] = eid
    elif "_____________________________ (you / got) a job when you left school" in p: u5_assigned[('G', 9)] = eid
    elif "if you _______________________ (have) as much money as she does" in p: u5_assigned[('G', 10)] = eid
    
    # Sec H: Inverted conditionals (7)
    elif "if her condition should improve" in p: u5_assigned[('H', 1)] = eid
    elif "jade will ask lots of difficult questions" in p: u5_assigned[('H', 2)] = eid
    elif "if you were able to go abroad for the summer" in p: u5_assigned[('H', 3)] = eid
    elif "if i was to become a vet" in p: u5_assigned[('H', 4)] = eid
    elif "if all environmental pollution stopped today" in p: u5_assigned[('H', 5)] = eid
    elif "if the hole in the ozone layer had been discovered" in p: u5_assigned[('H', 6)] = eid
    elif "if i hadn't had such a good english teacher" in p: u5_assigned[('H', 7)] = eid
    
    # Sec I: Only child passage (11)
    elif "i have never once wished that things were different" in p: u5_assigned[('I', 1)] = eid
    elif "wouldn't you be a lot happier if you have had brothers" in p: u5_assigned[('I', 2)] = eid
    elif "i would have someone closer to my own age" in p: u5_assigned[('I', 3)] = eid
    elif "i don't think that a brother or sister is the most important part" in p: u5_assigned[('I', 4)] = eid
    elif "doesn't matter provided for you have close friends" in p: u5_assigned[('I', 5)] = eid
    elif "if my parents would had more children" in p: u5_assigned[('I', 6)] = eid
    elif "also, except if i were part of a big family" in p: u5_assigned[('I', 7)] = eid
    elif "i'd have it to share a bedroom with her" in p: u5_assigned[('I', 8)] = eid
    elif "what would happen if i wanted to play my cds" in p: u5_assigned[('I', 9)] = eid
    elif "unless it will happens, of course" in p: u5_assigned[('I', 10)] = eid
    elif "if a baby brother ever arrives, i'll think it's the best" in p: u5_assigned[('I', 11)] = eid

u5_reorganized = []
for (sec, q_num), (title, rubric, valid_ans) in sorted(gt5_map.items()):
    eid = u5_assigned.get((sec, q_num))
    if not eid:
        raise ValueError(f"U5 missing: Sec {sec} Q{q_num}")
    ex = u5_id_map[eid]
    ex['section'] = sec
    ex['sectionTitle'] = title
    ex['sectionRubric'] = rubric
    ex['sectionQuestionNumber'] = q_num
    
    # Build correctAnswer
    ans_list = []
    for a in valid_ans:
        if a not in ans_list:
            ans_list.append(a)
    # Ensure options match
    for opt in ex.get('options', []):
        for v in valid_ans:
            if opt.strip().lower() == v.strip().lower() and opt not in ans_list:
                ans_list.append(opt)
    ex['correctAnswer'] = ' | '.join(ans_list)
    u5_reorganized.append(ex)

assert len(u5_reorganized) == 83
u5['exercises'] = u5_reorganized
print("Reorganized U5:", len(u5_reorganized))


# ==================== MAP & REORGANIZE UNIT 6 ====================
u6_id_map = {ex['id']: ex for ex in u6['exercises']}
u6_assigned = {}

for ex in u6['exercises']:
    p = ex['prompt'].lower()
    eid = ex['id']
    
    # Sec A: Comparative adj & adv (15)
    if "tính từ tall vào chỗ trống" in p: u6_assigned[('A', 1)] = eid
    elif "tính từ green vào chỗ trống" in p: u6_assigned[('A', 2)] = eid
    elif "tính từ fit vào chỗ trống" in p: u6_assigned[('A', 3)] = eid
    elif "tính từ happy vào chỗ trống" in p: u6_assigned[('A', 4)] = eid
    elif "tính từ trendy vào chỗ trống" in p: u6_assigned[('A', 5)] = eid
    elif "tính từ nervous vào chỗ trống" in p: u6_assigned[('A', 6)] = eid
    elif "tính từ wise vào chỗ trống" in p: u6_assigned[('A', 7)] = eid
    elif "tính từ cheap vào chỗ trống" in p: u6_assigned[('A', 8)] = eid
    elif "tính từ lazy vào chỗ trống" in p: u6_assigned[('A', 9)] = eid
    elif "tính từ serious vào chỗ trống" in p: u6_assigned[('A', 10)] = eid
    elif "trạng từ quickly vào chỗ trống" in p: u6_assigned[('A', 11)] = eid
    elif "tính từ well vào chỗ trống" in p: u6_assigned[('A', 12)] = eid
    elif "tính từ little vào chỗ trống" in p and "so sánh hơn" in p: u6_assigned[('A', 13)] = eid
    elif "tính từ bad vào chỗ trống" in p and "so sánh hơn" in p: u6_assigned[('A', 14)] = eid
    elif "trạng từ far vào chỗ trống" in p and "so sánh hơn" in p: u6_assigned[('A', 15)] = eid
    
    # Sec B: Superlative adj & adv (15)
    elif "tính từ great vào chỗ trống" in p: u6_assigned[('B', 1)] = eid
    elif "tính từ boring vào chỗ trống" in p: u6_assigned[('B', 2)] = eid
    elif "tính từ high vào chỗ trống" in p: u6_assigned[('B', 3)] = eid
    elif "tính từ lucky vào chỗ trống" in p: u6_assigned[('B', 4)] = eid
    elif "trạng từ often vào chỗ trống" in p: u6_assigned[('B', 5)] = eid
    elif "tính từ deep vào chỗ trống" in p: u6_assigned[('B', 6)] = eid
    elif "tính từ ugly vào chỗ trống" in p: u6_assigned[('B', 7)] = eid
    elif "trạng từ badly vào chỗ trống" in p: u6_assigned[('B', 8)] = eid
    elif "trạng từ far vào chỗ trống" in p and "so sánh nhất" in p: u6_assigned[('B', 9)] = eid
    elif "tính từ lovely vào chỗ trống" in p: u6_assigned[('B', 10)] = eid
    elif "tính từ crazy vào chỗ trống" in p: u6_assigned[('B', 11)] = eid
    elif "tính từ modern vào chỗ trống" in p: u6_assigned[('B', 12)] = eid
    elif "tính từ bad vào chỗ trống" in p and "so sánh nhất" in p: u6_assigned[('B', 13)] = eid
    elif "tính từ little vào chỗ trống" in p and "so sánh nhất" in p: u6_assigned[('B', 14)] = eid
    elif "trạng từ well vào chỗ trống" in p: u6_assigned[('B', 15)] = eid
    
    # Sec C: Crime Does Pay (8)
    elif "director sam martin" in p: u6_assigned[('C', 1)] = eid
    elif "story is much ... than martin's other flop" in p: u6_assigned[('C', 2)] = eid
    elif "expensive than any other film this year" in p: u6_assigned[('C', 3)] = eid
    elif "steal the ... valuable painting in the world" in p: u6_assigned[('C', 4)] = eid
    elif "these criminals are far ... amusing" in p: u6_assigned[('C', 5)] = eid
    elif "even ... members of the audience thought" in p: u6_assigned[('C', 6)] = eid
    elif "dean richards, playing the lead" in p: u6_assigned[('C', 7)] = eid
    elif "as ticket prices get ..., more people are finding" in p: u6_assigned[('C', 8)] = eid
    
    # Sec D: Sentence transformations (10)
    elif "never read a better book than this one" in p: u6_assigned[('D', 1)] = eid
    elif "nobody has ever been this far into the jungle" in p: u6_assigned[('D', 2)] = eid
    elif "never worked so hard in my whole life" in p: u6_assigned[('D', 3)] = eid
    elif "liam is the tallest boy in the class" in p: u6_assigned[('D', 4)] = eid
    elif "nicest beach along this part of the coast" in p: u6_assigned[('D', 5)] = eid
    elif "mount everest is the highest mountain" in p: u6_assigned[('D', 6)] = eid
    elif "has anyone ever been this far north before" in p: u6_assigned[('D', 7)] = eid
    elif "painting ed did is the ugliest one you can imagine" in p: u6_assigned[('D', 8)] = eid
    elif "this stamp is rarer than any other" in p: u6_assigned[('D', 9)] = eid
    elif "nobody in the class runs as fast as pedro" in p: u6_assigned[('D', 10)] = eid
    
    # Sec E: so... that rewrites (8)
    elif "john can see over the wall because he is tall" in p: u6_assigned[('E', 1)] = eid
    elif "sure my sister will go to university because she is clever" in p: u6_assigned[('E', 2)] = eid
    elif "winter started so (suddenly / that / many / people" in p: u6_assigned[('E', 3)] = eid
    elif "there were so (many / storms / that / we / have" in p: u6_assigned[('E', 4)] = eid
    elif "we had such (a / cold / winter / that / i / have to" in p: u6_assigned[('E', 5)] = eid
    elif "there was so (much / snow / that / i / ski" in p: u6_assigned[('E', 6)] = eid
    elif "there was such a lot of (snow / that / many / wild" in p: u6_assigned[('E', 7)] = eid
    elif "last winter was so (cold / that / the / water" in p: u6_assigned[('E', 8)] = eid
    
    # Sec F: so / such / enough / too (10)
    elif "it was __ windy that i couldn't stand up" in p: u6_assigned[('F', 1)] = eid
    elif "good time when we went bowling" in p: u6_assigned[('F', 2)] = eid
    elif "emma and karen used to be ____ good friends" in p: u6_assigned[('F', 3)] = eid
    elif "i hope i've got ______ money to pay for this meal" in p: u6_assigned[('F', 4)] = eid
    elif "i've got __ much work to do that i can't come to the beach" in p: u6_assigned[('F', 5)] = eid
    elif "my mum was __ angry that i knew i'd better" in p: u6_assigned[('F', 6)] = eid
    elif "they were ____ beautiful shoes that i decided" in p: u6_assigned[('F', 7)] = eid
    elif "the earthquake was __ powerful that the town" in p: u6_assigned[('F', 8)] = eid
    elif "the shot was ___ quick for the goalkeeper" in p: u6_assigned[('F', 9)] = eid
    elif "i had ____ a bad headache that i went to lie down" in p: u6_assigned[('F', 10)] = eid
    
    # Sec G: enough (10)
    elif "enough pizza / pizza enough" in p: u6_assigned[('G', 1)] = eid
    elif "enough old / old enough" in p: u6_assigned[('G', 2)] = eid
    elif "enough early / early enough" in p: u6_assigned[('G', 3)] = eid
    elif "enough sensible / sensible enough" in p: u6_assigned[('G', 4)] = eid
    elif "enough hard / hard enough" in p: u6_assigned[('G', 5)] = eid
    elif "enough credits / credits enough" in p: u6_assigned[('G', 6)] = eid
    elif "enough warm / warm enough" in p: u6_assigned[('G', 7)] = eid
    elif "for getting / to get" in p: u6_assigned[('G', 8)] = eid
    elif "for us all to sit down / we all sit down" in p: u6_assigned[('G', 9)] = eid
    elif "for pull / to pull" in p: u6_assigned[('G', 10)] = eid
    
    # Sec H: too vs very (9)
    elif "they were too expensive" in p: u6_assigned[('H', 1)] = eid
    elif "japanese is a too difficult language" in p: u6_assigned[('H', 2)] = eid
    elif "daniel's too good at art" in p: u6_assigned[('H', 3)] = eid
    elif "don't invite too many people to the party" in p: u6_assigned[('H', 4)] = eid
    elif "write your essay too quickly" in p: u6_assigned[('H', 5)] = eid
    elif "my new computer is too fast" in p: u6_assigned[('H', 6)] = eid
    elif "joanne was fined for driving too fast" in p: u6_assigned[('H', 7)] = eid
    elif "couldn't climb over the wall because it was too high" in p: u6_assigned[('H', 8)] = eid
    elif "cornwall is too beautiful" in p: u6_assigned[('H', 9)] = eid
    
    # Sec I: story cloze (9)
    elif "had __ a lot of letters this week" in p: u6_assigned[('I', 1)] = eid
    elif "far to walk so they went to the bus stop" in p: u6_assigned[('I', 2)] = eid
    elif "they waited ____ a long time that baby caroline" in p: u6_assigned[('I', 3)] = eid
    elif "busy she didn't notice the man beside her" in p: u6_assigned[('I', 4)] = eid
    elif "by then it was ___ late to move away" in p: u6_assigned[('I', 5)] = eid
    elif "grabbed her handbag and ran off ___ quickly" in p: u6_assigned[('I', 6)] = eid
    elif "it all happened __ fast that there was nothing" in p: u6_assigned[('I', 7)] = eid
    elif "what you saw is __ unimportant that the police" in p: u6_assigned[('I', 8)] = eid
    elif "no detail is ___ small to be useful" in p: u6_assigned[('I', 9)] = eid

u6_reorganized = []
for (sec, q_num), (title, rubric, valid_ans) in sorted(gt6_map.items()):
    eid = u6_assigned.get((sec, q_num))
    if not eid:
        raise ValueError(f"U6 missing: Sec {sec} Q{q_num}")
    ex = u6_id_map[eid]
    ex['section'] = sec
    ex['sectionTitle'] = title
    ex['sectionRubric'] = rubric
    ex['sectionQuestionNumber'] = q_num
    
    # Build correctAnswer
    ans_list = []
    for a in valid_ans:
        if a not in ans_list:
            ans_list.append(a)
    for opt in ex.get('options', []):
        for v in valid_ans:
            if opt.strip().lower() == v.strip().lower() and opt not in ans_list:
                ans_list.append(opt)
    ex['correctAnswer'] = ' | '.join(ans_list)
    u6_reorganized.append(ex)

assert len(u6_reorganized) == 94
u6['exercises'] = u6_reorganized
print("Reorganized U6:", len(u6_reorganized))

with open('src/data/grammar-curriculum.json', 'w', encoding='utf-8') as f:
    json.dump(curr, f, ensure_ascii=False, indent=2)

print("SUCCESS: Both Unit 5 and Unit 6 reorganized and saved!")
