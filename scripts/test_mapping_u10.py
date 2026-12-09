import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('src/data/grammar-curriculum.json', encoding='utf-8') as f:
    curr = json.load(f)

des_b2 = next(b for b in curr['books'] if b['id'] == 'destination-b2')
u10 = next(u for u in des_b2['units'] if u['id'] == 'des-b2-unit-10')

u10_matched = {}
for ex in u10['exercises']:
    p = ex['prompt'].lower()
    eid = ex['id']
    
    # Section A
    if "disturbing you?" in p: u10_matched[('A', 1)] = eid
    elif "did dorothy" in p and "meeting on friday" in p: u10_matched[('A', 2)] = eid
    elif "hot when you were in spain?" in p: u10_matched[('A', 3)] = eid
    elif "got time to call mrs roberts?" in p: u10_matched[('A', 4)] = eid
    elif "when your boss arrived" in p: u10_matched[('A', 5)] = eid
    elif "front of the mirror?" in p: u10_matched[('A', 6)] = eid
    elif "it's raining, so" in p and "cancel the concert" in p: u10_matched[('A', 7)] = eid
    elif "pass me the salt, please?" in p: u10_matched[('A', 8)] = eid
    elif "repeat what the homework is" in p: u10_matched[('A', 9)] = eid
    elif "couple you met in france" in p: u10_matched[('A', 10)] = eid
    elif "how to pronounce 'controversy'" in p: u10_matched[('A', 11)] = eid
    elif "it's a great idea, but" in p: u10_matched[('A', 12)] = eid

    # Section B (Write questions)
    elif "you / wash / your hair / when i rang?" in p: u10_matched[('B', 1)] = eid
    elif "julie / give / you / her e-mail address / yesterday?" in p: u10_matched[('B', 2)] = eid
    elif "you / always / have / lunch / this late?" in p: u10_matched[('B', 3)] = eid
    elif "jack and tom / come / to the party / tonight?" in p: u10_matched[('B', 4)] = eid
    elif "you / can / give / me / a hand / later?" in p: u10_matched[('B', 5)] = eid
    elif "how / you / spell / your name?" in p: u10_matched[('B', 6)] = eid
    elif "why / the government / can't / do / something / about the situation?" in p: u10_matched[('B', 7)] = eid
    elif "where / you / go / for your honeymoon / last year?" in p: u10_matched[('B', 8)] = eid
    elif "what / your house / look like / when / it is finished?" in p: u10_matched[('B', 9)] = eid
    elif "which / flavour of ice cream / your favourite / be?" in p: u10_matched[('B', 10)] = eid

    # Section C (GreenWarriors)
    elif "responsibility is it to look after the environment? yours!" in p: u10_matched[('C', 1)] = eid
    elif "should you start? right now is the answer!" in p: u10_matched[('C', 2)] = eid
    elif "is going to help you? we are!" in p: u10_matched[('C', 3)] = eid
    elif "me? we all have a responsibility" in p: u10_matched[('C', 4)] = eid
    elif "can i make a difference?" in p: u10_matched[('C', 5)] = eid
    elif "'s the first step?" in p: u10_matched[('C', 6)] = eid
    elif "other organisations are you connected to?" in p: u10_matched[('C', 7)] = eid
    elif "is greenwarriors based?" in p: u10_matched[('C', 8)] = eid

    # Section D (Who asked you / did you ask)
    elif "who asked you / did you ask" in p: u10_matched[('D', 1)] = eid
    elif "who saw you / did you see" in p: u10_matched[('D', 2)] = eid
    elif "what gave you / did you give" in p: u10_matched[('D', 3)] = eid
    elif "who thought you / did you think" in p: u10_matched[('D', 4)] = eid
    elif "which programme taught you / did you teach" in p: u10_matched[('D', 5)] = eid
    elif "who borrowed you / did you borrow" in p: u10_matched[('D', 6)] = eid
    elif "what brought you / did you bring" in p: u10_matched[('D', 7)] = eid
    elif "who accused george / did george accuse" in p: u10_matched[('D', 8)] = eid
    elif "which person admires you / do you admire" in p: u10_matched[('D', 9)] = eid
    elif "who told dave / did dave tell" in p: u10_matched[('D', 10)] = eid

    # Section E (Early humans and the weather)
    elif "you think you understand the weather?'" in p: u10_matched[('E', 1)] = eid
    elif "is it raining? what makes the water fall" in p: u10_matched[('E', 2)] = eid
    elif "what ____ this storm mean?" in p: u10_matched[('E', 3)] = eid
    elif "where ____ the wind go when it blows?" in p: u10_matched[('E', 4)] = eid
    elif "you explain what a rainbow is?" in p: u10_matched[('E', 5)] = eid
    elif "kangaroos come from?" in p: u10_matched[('E', 6)] = eid
    elif "did the aborigines explain these strange animals?" in p: u10_matched[('E', 7)] = eid
    elif "could they be? when the first europeans" in p or "could they be?'" in p: u10_matched[('E', 8)] = eid

    # Section F (Match question tags)
    elif "you've sent that letter i gave you" in p: u10_matched[('F', 1)] = eid
    elif "you catch the bus to school" in p: u10_matched[('F', 2)] = eid
    elif "you won't tell anyone about this" in p: u10_matched[('F', 3)] = eid
    elif "you're a friend of charlie's" in p: u10_matched[('F', 4)] = eid
    elif "you were living in hong kong then" in p: u10_matched[('F', 5)] = eid
    elif "you never work more than you have to" in p: u10_matched[('F', 6)] = eid
    elif "you made no effort to make friends with darren" in p: u10_matched[('F', 7)] = eid
    elif "you got jimmy a cap for his birthday" in p: u10_matched[('F', 8)] = eid

    # Section G (Complete question tags)
    elif "chewing gum when you go to the shop" in p: u10_matched[('G', 1)] = eid
    elif "watch that new dvd you bought today" in p: u10_matched[('G', 2)] = eid
    elif "much point waiting" in p: u10_matched[('G', 3)] = eid
    elif "tonia will put us up" in p: u10_matched[('G', 4)] = eid
    elif "nobody seems to like jessica" in p: u10_matched[('G', 5)] = eid
    elif "making much sense now" in p: u10_matched[('G', 6)] = eid
    elif "getting late" in p and "let's go" in p: u10_matched[('G', 7)] = eid
    elif "borrow my coat, don't get it dirty" in p: u10_matched[('G', 8)] = eid
    elif "bill should be here by now" in p: u10_matched[('G', 9)] = eid
    elif "making you feel uncomfortable" in p: u10_matched[('G', 10)] = eid
    elif "someone left the door open" in p: u10_matched[('G', 11)] = eid
    elif "nobody knows about this" in p: u10_matched[('G', 12)] = eid

    # Section H (indirect questions existing Q1, Q2)
    elif "frankfurt arrive" in p: u10_matched[('H', 1)] = eid
    elif "come for an interview" in p: u10_matched[('H', 2)] = eid

    # Section I (Sentence transformations)
    elif "when does tina get back from berlin?" in p: u10_matched[('I', 1)] = eid
    elif "what time does the film start tonight?" in p: u10_matched[('I', 2)] = eid
    elif "is service included in the price?" in p: u10_matched[('I', 3)] = eid
    elif "what is the salary?" in p: u10_matched[('I', 4)] = eid
    elif "have you been to brussels before?" in p: u10_matched[('I', 5)] = eid
    elif "did gail pass her exam?" in p: u10_matched[('I', 6)] = eid
    elif "where mary went after the party last night" in p: u10_matched[('I', 7)] = eid
    elif "how many days holiday we get each year" in p: u10_matched[('I', 8)] = eid

    # Section J (Circle extra word)
    elif "free time these days or are you be" in p: u10_matched[('J', 1)] = eid
    elif "know it when i can expect my order" in p: u10_matched[('J', 2)] = eid
    elif "think whether you could possibly let me know" in p: u10_matched[('J', 3)] = eid
    elif "know who it is responsible for cleaning" in p: u10_matched[('J', 4)] = eid
    elif "tell roger who did you saw" in p: u10_matched[('J', 5)] = eid
    elif "mention who he sold him the car" in p: u10_matched[('J', 6)] = eid
    elif "should not you?" in p: u10_matched[('J', 7)] = eid
    elif "wonder it if you know where i can buy" in p: u10_matched[('J', 8)] = eid

print(f"Unit 10 matched: {len(u10_matched)} / {len(u10['exercises'])} existing exercises!")
if len(u10_matched) != len(u10['exercises']):
    unmatched = [ex for ex in u10['exercises'] if ex['id'] not in u10_matched.values()]
    print("Unmatched U10 exercises:")
    for ex in unmatched:
        print(f"  id={ex['id']} prompt={ex['prompt'][:60]}")
