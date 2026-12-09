import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('src/data/grammar-curriculum.json', encoding='utf-8') as f:
    curr = json.load(f)

with open('ground_truth_keys.json', encoding='utf-8') as f:
    gt = json.load(f)

des_b2 = next(b for b in curr['books'] if b['id'] == 'destination-b2')
u7 = next(u for u in des_b2['units'] if u['id'] == 'des-b2-unit-7')
u8 = next(u for u in des_b2['units'] if u['id'] == 'des-b2-unit-8')

gt7 = next(u for u in gt['units'] if u['unit'] == 7)
gt8 = next(u for u in gt['units'] if u['unit'] == 8)

gt7_map = {(s['section'], q['question_number']): (s['section_title'], s['section_rubric'], q['valid_answers'])
           for s in gt7['sections'] for q in s['questions']}
gt8_map = {(s['section'], q['question_number']): (s['section_title'], s['section_rubric'], q['valid_answers'])
           for s in gt8['sections'] for q in s['questions']}

# ==================== MAP & REORGANIZE UNIT 7 ====================
u7_id_map = {ex['id']: ex for ex in u7['exercises']}
u7_assigned = {}

for ex in u7['exercises']:
    p = ex['prompt'].lower()
    eid = ex['id']
    
    # Sec A: Circle correct word/phrase (11)
    if "could / can i speak to mrs johnson" in p: u7_assigned[('A', 1)] = eid
    elif "could / were allowed to go home early yesterday" in p: u7_assigned[('A', 2)] = eid
    elif "head teacher said we could / were allowed to go home" in p: u7_assigned[('A', 3)] = eid
    elif "do you think i should / could be worried" in p: u7_assigned[('A', 4)] = eid
    elif "you ought to / should enter that talent contest" in p: u7_assigned[('A', 5)] = eid
    elif "you couldn't / shouldn't talk to people like that" in p: u7_assigned[('A', 6)] = eid
    elif "alan should write / should have written two essays" in p: u7_assigned[('A', 7)] = eid
    elif "no, you may / should not go out tonight" in p: u7_assigned[('A', 8)] = eid
    elif "diana should have waited / should have been waiting" in p: u7_assigned[('A', 9)] = eid
    elif "you ought to have done / ought to have been doing" in p: u7_assigned[('A', 10)] = eid
    elif "you can / are able to open the window" in p: u7_assigned[('A', 11)] = eid
    
    # Sec B: Correct mistakes (7)
    elif "can you to speak french" in p: u7_assigned[('B', 1)] = eid
    elif "i'll can take my driving test" in p: u7_assigned[('B', 2)] = eid
    elif "jack can play the guitar before he learnt" in p: u7_assigned[('B', 3)] = eid
    elif "if only i can afford to buy that top" in p: u7_assigned[('B', 4)] = eid
    elif "we can have gone up the eiffel tower" in p: u7_assigned[('B', 5)] = eid
    elif "i bet you'd love to be can to get satellite tv" in p: u7_assigned[('B', 6)] = eid
    elif "tell the coach if you can't playing on saturday" in p: u7_assigned[('B', 7)] = eid
    
    # Sec C: must, have to, need, need to (10)
    elif "remember to get some potatoes on the way home" in p: u7_assigned[('C', 1)] = eid
    elif "jason __________________ see the headmaster" in p: u7_assigned[('C', 2)] = eid
    elif "light lots of candles during the power cut" in p: u7_assigned[('C', 3)] = eid
    elif "start doing my christmas cards soon" in p: u7_assigned[('C', 4)] = eid
    elif "carl, you _______________ run into the street" in p: u7_assigned[('C', 5)] = eid
    elif "people with solar-powered cars _______________________________ worry" in p: u7_assigned[('C', 6)] = eid
    elif "do any washing-up after the picnic" in p: u7_assigned[('C', 7)] = eid
    elif "do professional musicians _____________ practise" in p: u7_assigned[('C', 8)] = eid
    elif "have bothered cooking all that food" in p: u7_assigned[('C', 9)] = eid
    elif "wouldn't like to ______ get up at five o'clock" in p: u7_assigned[('C', 10)] = eid
    
    # Sec D: Rewrites (8)
    elif "his lights are on so i'm pretty sure dan is at home" in p: u7_assigned[('D', 1)] = eid
    elif "susie's car's not here so she's almost certainly taking dobber" in p: u7_assigned[('D', 2)] = eid
    elif "there's no way that boy's simon. he's much taller" in p: u7_assigned[('D', 3)] = eid
    elif "the winners don't think we're coming tonight" in p: u7_assigned[('D', 4)] = eid
    elif "i bet you were exhausted after such a long journey" in p: u7_assigned[('D', 5)] = eid
    elif "the only explanation is that evan was on the phone" in p: u7_assigned[('D', 6)] = eid
    elif "there's no way casey won the disco dancing competition" in p: u7_assigned[('D', 7)] = eid
    elif "i don't believe helen's been trying to call us all day" in p: u7_assigned[('D', 8)] = eid
    
    # Sec E: One word in each gap (12)
    elif "have left my bag on the bus" in p: u7_assigned[('E', 1)] = eid
    elif "i'll be ... to buy a car" in p: u7_assigned[('E', 2)] = eid
    elif "drive when i was thirteen years old" in p: u7_assigned[('E', 3)] = eid
    elif "no, you ... have any more pocket money" in p: u7_assigned[('E', 4)] = eid
    elif "i think you ... consider a career in the armed forces" in p: u7_assigned[('E', 5)] = eid
    elif "forget to phone julie tonight" in p: u7_assigned[('E', 6)] = eid
    elif "to have a filling at the dentist's" in p: u7_assigned[('E', 7)] = eid
    elif "you don't ... to do exercise d" in p: u7_assigned[('E', 8)] = eid
    elif "you ... have to work a lot harder" in p: u7_assigned[('E', 9)] = eid
    elif "they ... to arrive at about 8" in p: u7_assigned[('E', 10)] = eid
    elif "sean ... have got stuck in traffic" in p: u7_assigned[('E', 11)] = eid
    elif "have worried so much about jan's present" in p: u7_assigned[('E', 12)] = eid
    
    # Sec F: Modal verb replacements (10)
    elif "bruce ___ (is able to) finish most crosswords" in p: u7_assigned[('F', 1)] = eid
    elif "charlotte didn't get to the craig david concert" in p: u7_assigned[('F', 2)] = eid
    elif "the weather ______ (will probably) be good tomorrow" in p: u7_assigned[('F', 3)] = eid
    elif "we _____ (were made to) apologise to the police" in p: u7_assigned[('F', 4)] = eid
    elif "children _______ (are not allowed to) be left unattended" in p: u7_assigned[('F', 5)] = eid
    elif "had the opportunity to go) to oxford" in p: u7_assigned[('F', 6)] = eid
    elif "were wrong to tell) angus" in p: u7_assigned[('F', 7)] = eid
    elif "are not forced to) go into the bank" in p: u7_assigned[('F', 8)] = eid
    elif "almost definitely wasn't) the last can of soda" in p: u7_assigned[('F', 9)] = eid
    elif "were you obliged to) talk about two photographs" in p: u7_assigned[('F', 10)] = eid
    
    # Sec G: Gym passage (12)
    elif "choosing to go to a gym regularly" in p: u7_assigned[('G', 1)] = eid
    elif "good gyms ___ provide exercise equipment" in p: u7_assigned[('G', 2)] = eid
    elif "their trained staff are ____ to provide" in p: u7_assigned[('G', 3)] = eid
    elif "if you're planning to join a gym, you ______ definitely ask" in p: u7_assigned[('G', 4)] = eid
    elif "before the law changed a few years ago, anyone _____ set up" in p: u7_assigned[('G', 5)] = eid
    elif "even today gyms ___________ employ trained fitness instructors" in p: u7_assigned[('G', 6)] = eid
    elif "you _______ be put off by the gym's hard sell" in p: u7_assigned[('G', 7)] = eid
    elif "that doesn't mean you ______ decide there and then" in p: u7_assigned[('G', 8)] = eid
    elif "i _______ have chosen a gym with a pool" in p: u7_assigned[('G', 9)] = eid
    elif "do you ______ book equipment in advance" in p: u7_assigned[('G', 10)] = eid
    elif "it _____ be very pleasant turning up to find there's no room" in p: u7_assigned[('G', 11)] = eid
    elif "it _____ also be a good idea to talk to people who already go" in p: u7_assigned[('G', 12)] = eid
    
    # Sec H: Broken arm passage (11)
    elif "when i broke my arm a week ago, i guess it _____ to have hurt" in p: u7_assigned[('H', 1)] = eid
    elif "we ___ to stand on each other's shoulders" in p: u7_assigned[('H', 2)] = eid
    elif "we _____ have been doing it properly because suddenly" in p: u7_assigned[('H', 3)] = eid
    elif "mr jenkins ____ have known immediately" in p: u7_assigned[('H', 4)] = eid
    elif "i ___ still remember the feeling" in p: u7_assigned[('H', 5)] = eid
    elif "it _____ be broken. if it was broken" in p: u7_assigned[('H', 6)] = eid
    elif "not feeling any pain ____ have been because i was in shock" in p: u7_assigned[('H', 7)] = eid
    elif "the plaster ______ come off in about three weeks" in p: u7_assigned[('H', 8)] = eid
    elif "plaster should come off in about three weeks, but it ____ have to stay" in p: u7_assigned[('H', 9)] = eid
    elif "so the next three weeks may ___ be the best three weeks" in p: u7_assigned[('H', 10)] = eid
    elif "it _____ have been a lot worse" in p: u7_assigned[('H', 11)] = eid
    
    # Sec I: Review modals (13)
    elif "fiona ______ about the meeting. i reminded her" in p: u7_assigned[('I', 1)] = eid
    elif "she could _______________ in the garage when we came round" in p: u7_assigned[('I', 2)] = eid
    elif "you'll ______ tell the police that your house was broken into" in p: u7_assigned[('I', 3)] = eid
    elif "_____ i have a look at those shoes in the window" in p: u7_assigned[('I', 4)] = eid
    elif "we ____________ pay for the tickets as josie won them" in p: u7_assigned[('I', 5)] = eid
    elif "you really _________ make such a mountain out of a molehill" in p: u7_assigned[('I', 6)] = eid
    elif "you won't ____ to connect to the internet once you've got broadband" in p: u7_assigned[('I', 7)] = eid
    elif "i hope we ___ find the cinema easily" in p: u7_assigned[('I', 8)] = eid
    elif "we couldn't find a hotel room so we _____ sleep in the car" in p: u7_assigned[('I', 9)] = eid
    elif "we'd love to ________ afford to go on a round-the-world cruise" in p: u7_assigned[('I', 10)] = eid
    elif "i can give you a hand tomorrow morning" in p: u7_assigned[('I', 11)] = eid
    elif "i could get a more expensive computer, but it didn't seem worth it" in p: u7_assigned[('I', 12)] = eid
    elif "i wish i could get out of the maths test tomorrow" in p: u7_assigned[('I', 13)] = eid

u7_reorganized = []
for (sec, q_num), (title, rubric, valid_ans) in sorted(gt7_map.items()):
    eid = u7_assigned.get((sec, q_num))
    if not eid:
        raise ValueError(f"U7 missing: Sec {sec} Q{q_num}")
    ex = u7_id_map[eid]
    ex['section'] = sec
    ex['sectionTitle'] = title
    ex['sectionRubric'] = rubric
    ex['sectionQuestionNumber'] = q_num
    
    ans_list = []
    for a in valid_ans:
        if a not in ans_list:
            ans_list.append(a)
    for opt in ex.get('options', []):
        for v in valid_ans:
            if opt.strip().lower() == v.strip().lower() and opt not in ans_list:
                ans_list.append(opt)
    ex['correctAnswer'] = ' | '.join(ans_list)
    u7_reorganized.append(ex)

assert len(u7_reorganized) == 94
u7['exercises'] = u7_reorganized
print("Reorganized U7:", len(u7_reorganized))


# ==================== MAP & REORGANIZE UNIT 8 ====================
u8_id_map = {ex['id']: ex for ex in u8['exercises']}
u8_assigned = {}

for ex in u8['exercises']:
    p = ex['prompt'].lower()
    eid = ex['id']
    
    # Sec A: Passive forms (15)
    if "prime minister ___ criticised" in p: u8_assigned[('A', 1)] = eid
    elif "their new sofa ___ being delivered" in p: u8_assigned[('A', 2)] = eid
    elif "teacher ___ told us to take our favourite book" in p: u8_assigned[('A', 3)] = eid
    elif "think my mobile ___ been stolen" in p: u8_assigned[('A', 4)] = eid
    elif "jonathan ___ chosen to play the lead role" in p: u8_assigned[('A', 5)] = eid
    elif "my bedroom ______________ painted" in p: u8_assigned[('A', 6)] = eid
    elif "picture ___ probably taken during the winter" in p: u8_assigned[('A', 7)] = eid
    elif "essays ______ handed in on friday morning" in p: u8_assigned[('A', 8)] = eid
    elif "someone ___ left their wallet on the floor" in p: u8_assigned[('A', 9)] = eid
    elif "bank _____ robbed" in p: u8_assigned[('A', 10)] = eid
    elif "'treasure island' ___ written by" in p: u8_assigned[('A', 11)] = eid
    elif "when my dad ___ fired from his job" in p: u8_assigned[('A', 12)] = eid
    elif "before it ___ discovered by columbus" in p: u8_assigned[('A', 13)] = eid
    elif "learned that our flight ___ been delayed" in p: u8_assigned[('A', 14)] = eid
    elif "___ your ticket for last night's concert paid for" in p: u8_assigned[('A', 15)] = eid
    
    # Sec B: Passive forms (12)
    elif "the earth ______ by the gravity of the sun" in p: u8_assigned[('B', 1)] = eid
    elif "feature-length comedy film __________ by charlie chaplin" in p: u8_assigned[('B', 2)] = eid
    elif "radio waves ______________ by marconi" in p: u8_assigned[('B', 3)] = eid
    elif "jack __________ when he was at school" in p: u8_assigned[('B', 4)] = eid
    elif "roof of the car can _________ by pressing" in p: u8_assigned[('B', 5)] = eid
    elif "our tent ________ over in the night" in p: u8_assigned[('B', 6)] = eid
    elif "award for best video _______________ later this evening" in p: u8_assigned[('B', 7)] = eid
    elif "by the time you read this, i ____________________ for murder" in p: u8_assigned[('B', 8)] = eid
    elif "whether our tests ______________ yet or not" in p: u8_assigned[('B', 9)] = eid
    elif "your application _________________ and we will let you know" in p: u8_assigned[('B', 10)] = eid
    elif "chess _____________ for around two thousand years" in p: u8_assigned[('B', 11)] = eid
    elif "two men __________________ at this moment by police" in p: u8_assigned[('B', 12)] = eid
    
    # Sec C: Passive sentences (10)
    elif "our car / service / a mechanic / at the moment" in p: u8_assigned[('C', 1)] = eid
    elif "a man / shoot / an air gun / outside the petrol station" in p: u8_assigned[('C', 2)] = eid
    elif "gunpowder / invent / the chinese" in p: u8_assigned[('C', 3)] = eid
    elif "at the surgery yesterday, i / examine / dr peterson" in p: u8_assigned[('C', 4)] = eid
    elif "i went to see it because / i / tell / it was a good film" in p: u8_assigned[('C', 5)] = eid
    elif "this photograph / take / my grandfather" in p: u8_assigned[('C', 6)] = eid
    elif "it looked like the window / break / a hammer" in p: u8_assigned[('C', 7)] = eid
    elif "our dog / give / an injection / a special syringe" in p: u8_assigned[('C', 8)] = eid
    elif "the winning goal in last night's match / score / donatello" in p: u8_assigned[('C', 9)] = eid
    elif "your cheque / send / last friday and / should / deliver" in p: u8_assigned[('C', 10)] = eid
    
    # Sec D: Phrases (6)
    elif "(under construction)" in p: u8_assigned[('D', 1)] = eid
    elif "(in training)" in p: u8_assigned[('D', 2)] = eid
    elif "(under discussion)" in p: u8_assigned[('D', 3)] = eid
    elif "(under observation)" in p: u8_assigned[('D', 4)] = eid
    elif "(in use)" in p: u8_assigned[('D', 5)] = eid
    elif "(in development)" in p: u8_assigned[('D', 6)] = eid
    
    # Sec E: Impersonal passives (8)
    elif "people say that bali is a beautiful island" in p: u8_assigned[('E', 1)] = eid
    elif "people generally think that life won't be found on mars" in p: u8_assigned[('E', 2)] = eid
    elif "it is generally said that christmas is too commercialised" in p: u8_assigned[('E', 3)] = eid
    elif "people often argue that prison doesn't work" in p: u8_assigned[('E', 4)] = eid
    elif "people have suggested that the school should start" in p: u8_assigned[('E', 5)] = eid
    elif "people say that crocodile tastes like squid" in p: u8_assigned[('E', 6)] = eid
    elif "it is said that the vikings discovered america" in p: u8_assigned[('E', 7)] = eid
    elif "people think that heart disease is caused" in p: u8_assigned[('E', 8)] = eid
    
    # Sec F: Sentence rewrites (7)
    elif "someone has scratched my car on the door" in p: u8_assigned[('F', 1)] = eid
    elif "tommy is having an operation right now" in p: u8_assigned[('F', 2)] = eid
    elif "has fiona invited you to her party" in p: u8_assigned[('F', 3)] = eid
    elif "shakespeare probably wrote this play in 1587" in p: u8_assigned[('F', 4)] = eid
    elif "the government is considering a new law to ban smoking" in p: u8_assigned[('F', 5)] = eid
    elif "my mum told me to go to megagrocers" in p: u8_assigned[('F', 6)] = eid
    elif "i didn't understand a word so i asked my teacher" in p: u8_assigned[('F', 7)] = eid
    
    # Sec G: Causative have/get (10)
    elif "we _________ a swimming pool put in this week" in p: u8_assigned[('G', 1)] = eid
    elif "why don't you get a doctor ______ at your arm" in p: u8_assigned[('G', 2)] = eid
    elif "my teeth were a little yellow so i ______________ by the dentist" in p: u8_assigned[('G', 3)] = eid
    elif "stuart's thinking of having _____________ !" in p: u8_assigned[('G', 4)] = eid
    elif "pierce her ear last weekend" in p: u8_assigned[('G', 5)] = eid
    elif "got a pizza _________" in p: u8_assigned[('G', 6)] = eid
    elif "check your house for earthquake damage" in p: u8_assigned[('G', 7)] = eid
    elif "live band ____ at her wedding" in p: u8_assigned[('G', 8)] = eid
    elif "can we _____________________________ this summer? (air-conditioning" in p: u8_assigned[('G', 9)] = eid
    elif "we __________________ while we were on holiday. (our / house / burgle)" in p: u8_assigned[('G', 10)] = eid
    
    # Sec H: Causative extra word (10)
    elif "my wedding had been was arranged" in p: u8_assigned[('H', 1)] = eid
    elif "i had the caterers to give me a menu" in p: u8_assigned[('H', 2)] = eid
    elif "last month i have got them to provide" in p: u8_assigned[('H', 3)] = eid
    elif "to have us a string quartet play" in p: u8_assigned[('H', 4)] = eid
    elif "my dress was been being made specially" in p: u8_assigned[('H', 5)] = eid
    elif "i had told the dressmaker put silver thread" in p: u8_assigned[('H', 6)] = eid
    elif "finally, the big day got arrived" in p: u8_assigned[('H', 7)] = eid
    elif "called me and said it had been was damaged" in p: u8_assigned[('H', 8)] = eid
    elif "i had my best friend quickly to pop out" in p: u8_assigned[('H', 9)] = eid
    elif "yesterday i had got my lawyer to call" in p: u8_assigned[('H', 10)] = eid
    
    # Sec I: Food cloze (13)
    elif "what ___ included in the european diet" in p: u8_assigned[('I', 1)] = eid
    elif "before america ___ discovered..." in p: u8_assigned[('I', 2)] = eid
    elif "before america was discovered __ columbus" in p: u8_assigned[('I', 3)] = eid
    elif "ingredients which today ___ grown all over the world" in p: u8_assigned[('I', 4)] = eid
    elif "unknown to medieval europeans" in p: u8_assigned[('I', 5)] = eid
    elif "potatoes, tomatoes, maize and chocolate ____ all originally" in p: u8_assigned[('I', 6)] = eid
    elif "until then, meals had ____ prepared" in p: u8_assigned[('I', 7)] = eid
    elif "spices such as pepper ___ been traded" in p: u8_assigned[('I', 8)] = eid
    elif "when the potato ___ first introduced, it was surprisingly unpopular" in p: u8_assigned[('I', 9)] = eid
    elif "it ___ considered to be poisonous" in p: u8_assigned[('I', 10)] = eid
    elif "who ___ potatoes planted in the royal garden" in p: u8_assigned[('I', 11)] = eid
    elif "and ___ marie antoinette to wear a potato flower" in p: u8_assigned[('I', 12)] = eid
    elif "many of them ____ stolen to be planted" in p: u8_assigned[('I', 13)] = eid
    
    # Sec J: Direct/Indirect objects (1)
    elif "'my dad got me a great computer game!'" in p: u8_assigned[('J', 1)] = eid

u8_reorganized = []
for (sec, q_num), (title, rubric, valid_ans) in sorted(gt8_map.items()):
    eid = u8_assigned.get((sec, q_num))
    if not eid:
        raise ValueError(f"U8 missing: Sec {sec} Q{q_num}")
    ex = u8_id_map[eid]
    ex['section'] = sec
    ex['sectionTitle'] = title
    ex['sectionRubric'] = rubric
    ex['sectionQuestionNumber'] = q_num
    
    ans_list = []
    for a in valid_ans:
        if a not in ans_list:
            ans_list.append(a)
    for opt in ex.get('options', []):
        for v in valid_ans:
            if opt.strip().lower() == v.strip().lower() and opt not in ans_list:
                ans_list.append(opt)
    ex['correctAnswer'] = ' | '.join(ans_list)
    u8_reorganized.append(ex)

assert len(u8_reorganized) == 92
u8['exercises'] = u8_reorganized
print("Reorganized U8:", len(u8_reorganized))

with open('src/data/grammar-curriculum.json', 'w', encoding='utf-8') as f:
    json.dump(curr, f, ensure_ascii=False, indent=2)

print("SUCCESS: Both Unit 7 and Unit 8 reorganized and saved!")
