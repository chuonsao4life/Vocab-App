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

# ==================== MAP UNIT 6 ====================
u6_exs = u6['exercises']
u6_assigned = {}

for ex in u6_exs:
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

print(f"U6 assigned count: {len(u6_assigned)} / {len(u6_exs)}")
missing_u6 = set(gt6_map.keys()) - set(u6_assigned.keys())
print("U6 missing from assignment:", missing_u6)
