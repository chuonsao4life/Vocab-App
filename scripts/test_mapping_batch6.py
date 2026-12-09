import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('src/data/grammar-curriculum.json', encoding='utf-8') as f:
    curr = json.load(f)

des_b2 = next(b for b in curr['books'] if b['id'] == 'destination-b2')
u11 = next(u for u in des_b2['units'] if u['id'] == 'des-b2-unit-11')
u12 = next(u for u in des_b2['units'] if u['id'] == 'des-b2-unit-12')

with open('scripts/batch6_ground_truth.json', encoding='utf-8') as f:
    b6 = json.load(f)

gt11 = next(u for u in b6 if u['unit'] == 11)
gt12 = next(u for u in b6 if u['unit'] == 12)

# Check u11 exercises
u11_matched = {}
for ex in u11['exercises']:
    p = ex['prompt'].lower()
    eid = ex['id']
    # A
    if "stewart said" in p: u11_matched[('A', 1)] = eid
    elif "derek said" in p: u11_matched[('A', 2)] = eid
    elif "susie said" in p: u11_matched[('A', 3)] = eid
    elif "marcus said" in p: u11_matched[('A', 4)] = eid
    elif "debbie says" in p: u11_matched[('A', 5)] = eid
    elif "shakespeare" in p: u11_matched[('A', 6)] = eid
    elif "richard said" in p: u11_matched[('A', 7)] = eid
    elif "charlotte said" in p: u11_matched[('A', 8)] = eid
    elif "ollie said" in p: u11_matched[('A', 9)] = eid
    elif "pete told" in p: u11_matched[('A', 10)] = eid
    # B
    elif "monday, my boss said" in p: u11_matched[('B', 1)] = eid
    elif "receptionist said" in p: u11_matched[('B', 2)] = eid
    elif "andrew may get" in p: u11_matched[('B', 3)] = eid
    elif "colin said" in p: u11_matched[('B', 4)] = eid
    elif "lucy says" in p: u11_matched[('B', 5)] = eid
    elif "jordan said" in p: u11_matched[('B', 6)] = eid
    elif "philip said" in p: u11_matched[('B', 7)] = eid
    elif "mrs morgan" in p: u11_matched[('B', 8)] = eid
    elif "paul said" in p: u11_matched[('B', 9)] = eid
    elif "dan said" in p: u11_matched[('B', 10)] = eid
    # C
    elif "tonya said" in p: u11_matched[('C', 1)] = eid
    elif "your father said" in p: u11_matched[('C', 2)] = eid
    elif "dana told" in p: u11_matched[('C', 3)] = eid
    elif "wendy said" in p: u11_matched[('C', 4)] = eid
    elif "carsen told" in p: u11_matched[('C', 5)] = eid
    elif "bob told us" in p: u11_matched[('C', 6)] = eid
    elif "the pattersons" in p: u11_matched[('C', 7)] = eid
    elif "grandpa said" in p: u11_matched[('C', 8)] = eid
    # D
    elif "following" in p and "jerry" in p: u11_matched[('D', 1)] = eid
    elif "before" in p and "liz" in p: u11_matched[('D', 2)] = eid
    elif "gone" in p and "barry" in p: u11_matched[('D', 3)] = eid
    elif "starting" in p and "jessie" in p: u11_matched[('D', 4)] = eid
    elif "george and kevin" in p: u11_matched[('D', 5)] = eid
    elif "going" in p and "toby" in p: u11_matched[('D', 6)] = eid
    elif "dave's mum" in p: u11_matched[('D', 7)] = eid
    elif "thought" in p and "greg" in p: u11_matched[('D', 8)] = eid
    elif "said tine" in p or "tine said" in p: u11_matched[('D', 9)] = eid
    elif "said ben" in p or "ben said" in p: u11_matched[('D', 10)] = eid
    # F
    elif "ear pierced" in p: u11_matched[('F', 1)] = eid
    elif "six o'clock tonight" in p: u11_matched[('F', 2)] = eid
    elif "blackpool" in p: u11_matched[('F', 3)] = eid
    elif "graham" in p: u11_matched[('F', 4)] = eid
    elif "feed your cat" in p: u11_matched[('F', 5)] = eid
    elif "lindsay" in p: u11_matched[('F', 6)] = eid
    elif "gloria" in p: u11_matched[('F', 7)] = eid
    elif "simon" in p: u11_matched[('F', 8)] = eid
    elif "aylesford street" in p: u11_matched[('F', 9)] = eid
    # G
    elif "quitting the gym" in p: u11_matched[('G', 1)] = eid
    elif "refugee" in p: u11_matched[('G', 2)] = eid
    elif "peter three days" in p: u11_matched[('G', 3)] = eid
    elif "last been on holiday" in p: u11_matched[('G', 4)] = eid
    elif "which of them he preferred" in p: u11_matched[('G', 5)] = eid
    elif "get to manchester tomorrow" in p: u11_matched[('G', 6)] = eid
    elif "out with the weekend before" in p: u11_matched[('G', 7)] = eid
    elif "gave him the right" in p: u11_matched[('G', 8)] = eid
    # H
    elif "put your hand up" in p: u11_matched[('H', 1)] = eid
    elif "blackmailed by terrorists" in p: u11_matched[('H', 2)] = eid
    elif "the general" in p: u11_matched[('H', 3)] = eid
    elif "giraffe" in p: u11_matched[('H', 4)] = eid
    elif "losing my cd player" in p: u11_matched[('H', 5)] = eid
    elif "cooperate with the police" in p: u11_matched[('H', 6)] = eid
    elif "waiting a few more days" in p: u11_matched[('H', 7)] = eid
    elif "politician" in p: u11_matched[('H', 8)] = eid
    elif "homework last night" in p: u11_matched[('H', 9)] = eid
    elif "electricity meter readers" in p: u11_matched[('H', 10)] = eid
    # I
    elif "someone told to me" in p: u11_matched[('I', 1)] = eid
    elif "when i first went into the bank" in p: u11_matched[('I', 2)] = eid
    elif "they refused that to answer" in p: u11_matched[('I', 3)] = eid
    elif "actually find a house before they could tell me" in p: u11_matched[('I', 4)] = eid
    elif "thought this was ridiculous and so told it" in p: u11_matched[('I', 5)] = eid
    elif "had been already found a house" in p: u11_matched[('I', 6)] = eid
    elif "told me that about a wonderful flat" in p: u11_matched[('I', 7)] = eid
    elif "suggested to our buying it together" in p: u11_matched[('I', 8)] = eid
    elif "said so i was planning to buy a flat" in p: u11_matched[('I', 9)] = eid
    elif "bank manager denied doing that" in p: u11_matched[('I', 10)] = eid
    elif "has had looked at my finances" in p: u11_matched[('I', 11)] = eid
    elif "begged with him to have another look" in p: u11_matched[('I', 12)] = eid
    elif "finally, he agreed me to reconsider" in p: u11_matched[('I', 13)] = eid
    elif "bank would was quite happy" in p: u11_matched[('I', 14)] = eid
    elif "by then, though, it was said too late" in p: u11_matched[('I', 15)] = eid
    else:
        print("Unmatched U11 ex:", p[:50])

print(f"U11 matched: {len(u11_matched)} / {len(u11['exercises'])} (expected 80)")
for s in ['A', 'B', 'C', 'D', 'F', 'G', 'H', 'I']:
    expected_q = len(next(sec for sec in gt11['sections'] if sec['section'] == s)['questions'])
    actual_q = sum(1 for k in u11_matched if k[0] == s)
    print(f"  Sec {s}: {actual_q}/{expected_q}")

# Check u12 exercises
u12_matched = {}
for ex in u12['exercises']:
    p = ex['prompt'].lower()
    eid = ex['id']
    # A
    if "minister" in p: u12_matched[('A', 1)] = eid
    elif "spot" in p and "accident" in p: u12_matched[('A', 2)] = eid
    elif "human brain" in p: u12_matched[('A', 3)] = eid
    elif "michael" in p: u12_matched[('A', 4)] = eid
    elif "office" in p: u12_matched[('A', 5)] = eid
    elif "alexandra" in p: u12_matched[('A', 6)] = eid
    elif "titanic" in p: u12_matched[('A', 7)] = eid
    elif "e-mail" in p: u12_matched[('A', 8)] = eid
    elif "april 1st" in p: u12_matched[('A', 9)] = eid
    elif "harry hill" in p: u12_matched[('A', 10)] = eid
    elif "german shepherd" in p: u12_matched[('A', 11)] = eid
    elif "blackpool tower" in p: u12_matched[('A', 12)] = eid
    # B
    elif "guy fawkes" in p: u12_matched[('B', 1)] = eid
    elif "favourite biscuits" in p: u12_matched[('B', 2)] = eid
    elif "new webcam" in p: u12_matched[('B', 3)] = eid
    elif "godfather" in p: u12_matched[('B', 4)] = eid
    elif "cathy" in p: u12_matched[('B', 5)] = eid
    elif "beijing" in p: u12_matched[('B', 6)] = eid
    elif "moon" in p: u12_matched[('B', 7)] = eid
    elif "first occasion" in p: u12_matched[('B', 8)] = eid
    elif "sympathy" in p: u12_matched[('B', 9)] = eid
    elif "hero" in p: u12_matched[('B', 10)] = eid
    elif "three legs" in p: u12_matched[('B', 11)] = eid
    elif "my new school" in p: u12_matched[('B', 12)] = eid
    # C
    elif "plays the guitar" in p: u12_matched[('C', 1)] = eid
    elif "prince charles" in p: u12_matched[('C', 2)] = eid
    elif "microsoft" in p: u12_matched[('C', 3)] = eid
    elif "the euro" in p: u12_matched[('C', 4)] = eid
    elif "friends ran for ten years" in p: u12_matched[('C', 5)] = eid
    elif "venus is a very hot place" in p: u12_matched[('C', 6)] = eid
    elif "cricket is popular" in p: u12_matched[('C', 7)] = eid
    elif "buckingham palace" in p: u12_matched[('C', 8)] = eid
    elif "the greyhound" in p: u12_matched[('C', 9)] = eid
    elif "1984 was written" in p: u12_matched[('C', 10)] = eid
    # D
    elif "không được dùng 'that'" in p and "reviewer" in p: u12_matched[('D', 1)] = eid
    elif "không được dùng 'that'" in p and "classic shows" in p: u12_matched[('D', 2)] = eid
    elif "không được dùng 'that'" in p and "presenters" in p: u12_matched[('D', 3)] = eid
    elif "không được dùng 'that'" in p and "bored me to tears" in p: u12_matched[('D', 4)] = eid
    elif "không được dùng 'that'" in p and "channel 7" in p: u12_matched[('D', 5)] = eid
    elif "không được dùng 'that'" in p and "parents have had enough" in p: u12_matched[('D', 6)] = eid
    elif "không được dùng 'that'" in p and "aimed at" in p: u12_matched[('D', 7)] = eid
    elif "không được dùng 'that'" in p and "parents ___ watch" in p: u12_matched[('D', 8)] = eid
    elif "không được dùng 'that'" in p and "moment ___" in p: u12_matched[('D', 9)] = eid
    elif "không được dùng 'that'" in p and "first five minutes" in p: u12_matched[('D', 10)] = eid
    elif "không được dùng 'that'" in p and "blame anybody" in p: u12_matched[('D', 11)] = eid
    elif "không được dùng 'that'" in p and "in the bin" in p: u12_matched[('D', 12)] = eid
    # E
    elif "chỗ trống (1)" in p: u12_matched[('E', 1)] = eid
    elif "chỗ trống (2)" in p: u12_matched[('E', 2)] = eid
    elif "chỗ trống (3)" in p: u12_matched[('E', 3)] = eid
    elif "chỗ trống (4)" in p: u12_matched[('E', 4)] = eid
    elif "chỗ trống (5)" in p: u12_matched[('E', 5)] = eid
    elif "chỗ trống (6)" in p: u12_matched[('E', 6)] = eid
    elif "chỗ trống (7)" in p: u12_matched[('E', 7)] = eid
    elif "chỗ trống (8)" in p: u12_matched[('E', 8)] = eid
    elif "chỗ trống (9)" in p: u12_matched[('E', 9)] = eid
    elif "chỗ trống (10)" in p: u12_matched[('E', 10)] = eid
    elif "chỗ trống (11)" in p: u12_matched[('E', 11)] = eid
    elif "chỗ trống (12)" in p: u12_matched[('E', 12)] = eid
    # F
    elif "our new teacher" in p: u12_matched[('F', 1)] = eid
    elif "marcus in the end" in p: u12_matched[('F', 2)] = eid
    elif "valentine's card" in p: u12_matched[('F', 3)] = eid
    elif "jason green" in p: u12_matched[('F', 4)] = eid
    elif "tania" in p: u12_matched[('F', 5)] = eid
    elif "lionel's" in p: u12_matched[('F', 6)] = eid
    elif "lend me some money" in p: u12_matched[('F', 7)] = eid
    elif "summer" in p: u12_matched[('F', 8)] = eid
    # G
    elif "available to us with" in p: u12_matched[('G', 1)] = eid
    elif "who lived before the electronic age" in p: u12_matched[('G', 2)] = eid
    elif "played to pass the time" in p: u12_matched[('G', 3)] = eid
    elif "whose teenagers spend" in p: u12_matched[('G', 4)] = eid
    elif "which it is having on them" in p: u12_matched[('G', 5)] = eid
    elif "which is becoming more important" in p: u12_matched[('G', 6)] = eid
    elif "which we watch" in p: u12_matched[('G', 7)] = eid
    elif "that we play" in p: u12_matched[('G', 8)] = eid
    elif "to whom they seem" in p: u12_matched[('G', 9)] = eid
    elif "that they have on society" in p: u12_matched[('G', 10)] = eid
    elif "which we all need" in p: u12_matched[('G', 11)] = eid
    elif "who is willing to provide it" in p: u12_matched[('G', 12)] = eid
    # H
    elif "before meeting / met" in p: u12_matched[('H', 1)] = eid
    elif "after passing / passed" in p: u12_matched[('H', 2)] = eid
    elif "having finishing / finished" in p: u12_matched[('H', 3)] = eid
    elif "looking / looked through the window" in p: u12_matched[('H', 4)] = eid
    elif "doing / having done" in p: u12_matched[('H', 5)] = eid
    elif "hearing / heard a noise" in p: u12_matched[('H', 6)] = eid
    elif "having lost / losing" in p: u12_matched[('H', 7)] = eid
    elif "having been / being quite intelligent" in p: u12_matched[('H', 8)] = eid
    elif "having missed / missing" in p: u12_matched[('H', 9)] = eid
    elif "after making / made" in p: u12_matched[('H', 10)] = eid
    # I
    elif "waiting" in p and "keys" in p: u12_matched[('I', 1)] = eid
    elif "trying" in p and "slipped" in p: u12_matched[('I', 2)] = eid
    elif "seeing" in p and "sorry for tim" in p: u12_matched[('I', 3)] = eid
    elif "knowing" in p and "exam" in p: u12_matched[('I', 4)] = eid
    elif "being" in p and "basketball" in p: u12_matched[('I', 5)] = eid
    elif "not" in p and "japanese" in p: u12_matched[('I', 6)] = eid
    elif "having" in p and "holidays abroad" in p: u12_matched[('I', 7)] = eid
    elif "realising" in p and "lost" in p: u12_matched[('I', 8)] = eid
    # J
    elif "a plane was passing overhead" in p: u12_matched[('J', 1)] = eid
    elif "ran all the way home" in p: u12_matched[('J', 2)] = eid
    elif "given a prescription" in p: u12_matched[('J', 3)] = eid
    elif "newsreader said" in p: u12_matched[('J', 4)] = eid
    elif "mrs moorcroft" in p: u12_matched[('J', 5)] = eid
    elif "practised the piano" in p: u12_matched[('J', 6)] = eid
    # K
    elif "game show who you" in p: u12_matched[('K', 1)] = eid
    elif "having been won" in p: u12_matched[('K', 2)] = eid
    elif "sports car" in p: u12_matched[('K', 3)] = eid
    elif "having got her this far" in p: u12_matched[('K', 4)] = eid
    elif "difficult which it can be" in p: u12_matched[('K', 5)] = eid
    elif "pat's husband, frank" in p: u12_matched[('K', 6)] = eid
    else:
        print("Unmatched U12 ex:", p[:50])

print(f"U12 matched: {len(u12_matched)} / {len(u12['exercises'])} (expected 108)")
for s in ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K']:
    expected_q = len(next(sec for sec in gt12['sections'] if sec['section'] == s)['questions'])
    actual_q = sum(1 for k in u12_matched if k[0] == s)
    print(f"  Sec {s}: {actual_q}/{expected_q}")
