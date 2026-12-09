import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('src/data/grammar-curriculum.json', encoding='utf-8') as f:
    d = json.load(f)

u4 = next(u for b in d['books'] for u in b['units'] if u['id'] == 'des-b2-unit-4')
exs = u4['exercises']

# Define Unit 4 search queries
tests = [
    # Sec A
    ("A1", ["time in", "sun is going down"]),
    ("A2", ["people play", "south africa"]),
    ("A3", ["too far to walk", "catch"]),
    ("A4", ["home from school because she had"]),
    ("A5", ["sent to", "three years"]),
    ("A6", ["cousin works as", "cafe"]),
    ("A7", ["underground doesn't run this late"]),
    ("A8", ["listen to", "free time"]),
    ("A9", ["favourite subject at school is", "experiments"]),
    ("A10", ["jazz music appeared in america"]),
    # Sec B
    ("B1", ["we've got", "new english teacher"]),
    ("B2", ["here's", "dvd you asked to borrow"]),
    ("B3", ["out of", "coffee"]),
    ("B4", ["prize is", "unique opportunity"]),
    ("B5", ["looks like", "glass in your bedroom window"]),
    ("B6", ["it's", "honour to be here"]),
    ("B7", ["there's", "good chance we'll be late"]),
    ("B8", ["major oil spill in", "mediterranean"]),
    ("B9", ["difficult to sleep at", "night"]),
    ("B10", ["manned mission to", "mars"]),
    # Sec C
    ("C1", ["the many people who appear in the news"]),
    ("C2", ["find that a sudden fame"]),
    ("C3", ["press can be an unforgiving"]),
    ("C4", ["loss of the privacy that comes with fame"]),
    ("C5", ["this is especially the case when a someone"]),
    ("C6", ["because of a tragedy or the serious crime"]),
    ("C7", ["under a most stress"]),
    ("C8", ["microphones and the cameras"]),
    ("C9", ["public, but an innocent people"]),
    ("C10", ["deserve to be an interviewed"]),
    # Sec D
    ("D1", ["clothes you bought me for my birthday"]),
    ("D2", ["information we had received"]),
    ("D3", ["my new jeans", "in the wash"]),
    ("D4", ["luggage on a plane", "up a lot"]),
    ("D5", ["your hair", "really nice and shiny"]),
    ("D6", ["look on her face that the news"]),
    ("D7", ["my money", "in my other jacket"]),
    # Sec E
    ("E1", ["receiving informations about a spaceship"]),
    ("E2", ["ship seems to be made of glasses"]),
    ("E3", ["eyewitnesses"]),
    ("E4", ["said their clothes was made of metal"]),
    ("E5", ["their hairs was bright green"]),
    ("E6", ["hairs was bright green", "sau khi sửa"]),
    ("E7", ["wearing a jean"]),
    ("E8", ["police advice are to stay indoors"]),
    ("E9", ["under no circumstances approach"]),
    ("E10", ["schedule to bring you an important news"]),
    # Sec F
    ("F1", ["not many people came to the party"]),
    ("F2", ["witness described the mugger to the police"]),
    ("F3", ["there isn't much sugar left"]),
    ("F4", ["becoming a firefighter when i leave school"]),
    ("F5", ["shocked by the news and didn't know what to do"]),
    ("F6", ["aren't many good films out at the moment"]),
    ("F7", ["didn't eat much dessert because i'm on a diet"]),
    ("F8", ["you have lots of hats"]),
    # Sec G
    ("G1", ["i'm quite busy so i've got very little time"]),
    ("G2", ["happily, we have had very few complaints"]),
    ("G3", ["dad just got a good job so we have a little money"]),
    ("G4", ["pollution is improving now that a few people"]),
    ("G5", ["mum has lost her job so we have little money"]),
    ("G6", ["lesson's been cancelled so i've got a little time"]),
    ("G7", ["shame that few people recycle their rubbish"]),
    ("G8", ["unfortunately, we have had a few complaints"]),
    # Sec H
    ("H1", ["time at the end of the exam"]),
    ("H2", ["minutes and i'll be ready"]),
    ("H3", ["milk left so get some"]),
    ("H4", ["practice every day and you'll soon be able"]),
    ("H5", ["disappointed that", "members came to the youth"]),
    ("H6", ["sprinkle", "sugar on the strawberries"]),
    ("H7", ["suppose now i'm 43, i have", "hope of playing football"]),
    ("H8", ["help me with", "exercises i don't understand"]),
    ("H9", ["coffee left, if anyone wants some"]),
    ("H10", ["becoming an astronaut is so demanding"]),
    ("H11", ["meet you in half an hour - i've got", "e-mails"]),
    ("H12", ["feel there's", "point in voting"]),
    # Sec I
    ("I1", ["sandy: hi. is that ray? it's (1)"]),
    ("I2", ["sandy. where are you? (2)"]),
    ("I3", ["bed still! what are you doing? (3)"]),
    ("I4", ["well, i'm having (4)"]),
    ("I5", ["breakfast in bed! (5)"]),
    ("I6", ["great. can i have (6)"]),
    ("I7", ["cup of tea? (7)"]),
    ("I8", ["of course. i'll get (8)"]),
    ("I9", ["kettle on. did you have (9)"]),
    ("I10", ["good time in asia? (10)"]),
    # Sec J
    ("J1", ["fantastic! i went to (11)"]),
    ("J2", ["himalayas and saw (12)"]),
    ("J3", ["mount everest. it was (13)"]),
    ("J4", ["incredible! and i went to (14)"]),
    ("J5", ["taj mahal, too. you know, (15)"]),
    ("J6", ["monument in india? (16)"]),
    ("J7", ["yeah. i've seen pictures on (17)"]),
    ("J8", ["internet! see you in (18)"]),
    ("J9", ["we went to theatre last night and saw a great play"]),
    ("J10", ["give me ring tomorrow before i go to work"]),
    ("J11", ["they said on news on radio that mount vesuvius"]),
    ("J12", ["very few people in 19th century went to school"]),
    ("J13", ["i have little free time since i gave up karate"])
]

used = set()
for tag, kws in tests:
    found = None
    for ex in exs:
        if ex['id'] in used: continue
        p = ex.get('prompt', '').lower()
        if all(k.lower() in p for k in kws):
            found = ex
            used.add(ex['id'])
            break
    if not found:
        print(f"FAILED {tag}: {kws}")

print(f"Total passed: {len(used)} / {len(tests)}")
