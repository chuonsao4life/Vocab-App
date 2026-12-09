import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('src/data/grammar-curriculum.json', encoding='utf-8') as f:
    curr = json.load(f)

des_b2 = next(b for b in curr['books'] if b['id'] == 'destination-b2')
u9 = next(u for u in des_b2['units'] if u['id'] == 'des-b2-unit-9')

u9_matched = {}
for ex in u9['exercises']:
    p = ex['prompt'].lower()
    eid = ex['id']
    
    # Section A
    if "feel like" in p and "out tonight" in p: u9_matched[('A', 1)] = eid
    elif "expected his business" in p: u9_matched[('A', 2)] = eid
    elif "would you like" in p and "evening" in p: u9_matched[('A', 3)] = eid
    elif "discussed" in p and "attic" in p: u9_matched[('A', 4)] = eid
    elif "wasn't able" in p and "clearly" in p: u9_matched[('A', 5)] = eid
    elif "mind" in p and "car, please" in p: u9_matched[('A', 6)] = eid
    elif "postpone" in p and "decision" in p: u9_matched[('A', 7)] = eid
    elif "planning" in p and "dvd player" in p: u9_matched[('A', 8)] = eid
    elif "thinking" in p and "playstation" in p: u9_matched[('A', 9)] = eid
    elif "pleased" in p and "you've passed" in p: u9_matched[('A', 10)] = eid
    elif "offered" in p and "up for the weekend" in p: u9_matched[('A', 11)] = eid
    elif "looking forward" in p and "cruise" in p: u9_matched[('A', 12)] = eid

    # Section B
    elif "forgive june for" in p: u9_matched[('B', 1)] = eid
    elif "good at" in p and "friends" in p: u9_matched[('B', 2)] = eid
    elif "resist" in p and "sales" in p: u9_matched[('B', 3)] = eid
    elif "encourage students" in p: u9_matched[('B', 4)] = eid
    elif "managed" in p and "bank manager" in p: u9_matched[('B', 5)] = eid
    elif "dislike" in p and "going to come with us" in p: u9_matched[('B', 6)] = eid
    elif "deny" in p and "money" in p: u9_matched[('B', 7)] = eid
    elif "pretending" in p and "asleep" in p: u9_matched[('B', 8)] = eid
    elif "refuse" in p and "alternative" in p: u9_matched[('B', 9)] = eid
    elif "afford" in p and "holidays" in p: u9_matched[('B', 10)] = eid
    elif "escaped" in p and "prison" in p: u9_matched[('B', 11)] = eid
    elif "expected" in p and "brand new computer" in p: u9_matched[('B', 12)] = eid

    # Section D (William Watson)
    elif "afraid of" in p and "hard" in p: u9_matched[('D', 1)] = eid
    elif "he can't help _____ late" in p: u9_matched[('D', 2)] = eid
    elif "can't help being late to avoid _____ anything" in p: u9_matched[('D', 3)] = eid
    elif "involves" in p and "brain" in p: u9_matched[('D', 4)] = eid
    elif "detest" in p and "life seriously" in p: u9_matched[('D', 5)] = eid
    elif "capable of" in p and "worth" in p: u9_matched[('D', 6)] = eid
    elif "succeed in" in p and "great progress" in p: u9_matched[('D', 7)] = eid
    elif "wants" in p and "the fool" in p: u9_matched[('D', 8)] = eid
    elif "enjoys" in p and "jokes" in p: u9_matched[('D', 9)] = eid
    elif "imagines this" in p and "best way" in p: u9_matched[('D', 10)] = eid
    elif "preventing the other students" in p: u9_matched[('D', 11)] = eid
    elif "promised on several occasions" in p: u9_matched[('D', 12)] = eid
    elif "keeps on" in p and "same way" in p: u9_matched[('D', 13)] = eid
    elif "beg william" in p or "beg him" in p: u9_matched[('D', 14)] = eid
    elif "make him" in p and "senses" in p: u9_matched[('D', 15)] = eid
    elif "interested in" in p and "opinion" in p: u9_matched[('D', 16)] = eid
    elif "give up even" in p and "improve" in p: u9_matched[('D', 17)] = eid

    # Section E (Tick/Cross)
    elif "tickled" in p: u9_matched[('E', 1)] = eid
    elif "proud of all of us" in p: u9_matched[('E', 2)] = eid
    elif "stopped having lunch" in p: u9_matched[('E', 3)] = eid
    elif "started having lunch" in p: u9_matched[('E', 4)] = eid
    elif "climbing the mountain" in p: u9_matched[('E', 5)] = eid
    elif "interviewing the witness" in p: u9_matched[('E', 6)] = eid
    elif "practical jokes" in p: u9_matched[('E', 7)] = eid
    elif "holding your breath" in p: u9_matched[('E', 8)] = eid
    elif "cheated by taxi drivers" in p: u9_matched[('E', 9)] = eid

    # Section F (sentence transformations)
    elif "should have taken my medicine" in p: u9_matched[('F', 1)] = eid
    elif "went up mont blanc" in p: u9_matched[('F', 2)] = eid
    elif "hang up the washing" in p: u9_matched[('F', 3)] = eid
    elif "wearing a suit to work" in p: u9_matched[('F', 4)] = eid
    elif "wishes she hadn't said that to allie" in p: u9_matched[('F', 5)] = eid
    elif "credit card has been cancelled" in p: u9_matched[('F', 6)] = eid
    elif "crashing the car wasn't my intention" in p: u9_matched[('F', 7)] = eid
    elif "take that job, i'll have to do a lot more travelling" in p: u9_matched[('F', 8)] = eid
    elif "mum made him tidy his room" in p: u9_matched[('F', 9)] = eid
    elif "watched that film last night on bbc2" in p: u9_matched[('F', 10)] = eid
    elif "learning latin is a waste of time" in p: u9_matched[('F', 11)] = eid

    # Section G (bold rewrite)
    elif "coffee from tea" in p: u9_matched[('G', 1)] = eid
    elif "dvd at home to go to the cinema" in p: u9_matched[('G', 2)] = eid
    elif "had prefer to meet you a bit later" in p: u9_matched[('G', 3)] = eid
    elif "prefer not have to get up so early" in p: u9_matched[('G', 4)] = eid
    elif "write your essay in a notebook" in p: u9_matched[('G', 5)] = eid
    elif "pizza rather from go out" in p: u9_matched[('G', 6)] = eid
    elif "would better see a doctor" in p: u9_matched[('G', 7)] = eid
    elif "had rather be poor and happy" in p: u9_matched[('G', 8)] = eid
    elif "prefer to having an early night" in p: u9_matched[('G', 9)] = eid
    elif "better to start revising" in p or "rather start revising" in p: u9_matched[('G', 10)] = eid
    elif "not wearing make-up" in p: u9_matched[('G', 11)] = eid

    # Section H (one word in gap)
    elif "pop music" in p and "rock" in p: u9_matched[('H', 1)] = eid
    elif "concert tomorrow" in p and "than on saturday" in p: u9_matched[('H', 2)] = eid
    elif "playing the piano on my own" in p: u9_matched[('H', 3)] = eid
    elif "jazz club than a nightclub" in p: u9_matched[('H', 4)] = eid
    elif "playing the trumpet while" in p: u9_matched[('H', 5)] = eid
    elif "get tickets soon" in p: u9_matched[('H', 6)] = eid
    elif "queued up early" in p: u9_matched[('H', 7)] = eid
    elif "waited for hours so" in p: u9_matched[('H', 8)] = eid
    elif "called the theatre" in p: u9_matched[('H', 9)] = eid
    elif "listen to music through speakers" in p: u9_matched[('H', 10)] = eid
    elif "better turn the music down" in p: u9_matched[('H', 11)] = eid

    # Section I (Approaches to learning)
    elif "people appear" in p: u9_matched[('I', 1)] = eid
    elif "expect ______ mistakes" in p or "expect" in p and "mistakes in their studies" in p: u9_matched[('I', 2)] = eid
    elif "capable of" in p and "from their mistakes" in p: u9_matched[('I', 3)] = eid
    elif "don't mind" in p and "by their teacher" in p: u9_matched[('I', 4)] = eid
    elif "often ask" in p and "corrected" in p: u9_matched[('I', 5)] = eid
    elif "dislike" in p and "mistakes" in p: u9_matched[('I', 6)] = eid
    elif "try to avoid" in p and "badly" in p: u9_matched[('I', 7)] = eid
    elif "would rather _______ something in small steps" in p: u9_matched[('I', 8)] = eid
    elif "attempt to do a task" in p: u9_matched[('I', 9)] = eid
    elif "finished" in p and "yet" in p and "explore" in p: u9_matched[('I', 10)] = eid
    elif "both ways of learning seem" in p: u9_matched[('I', 11)] = eid
    elif "in _____ to learn effectively" in p: u9_matched[('I', 12)] = eid
    elif "remember" in p and "risks sometimes" in p: u9_matched[('I', 13)] = eid
    elif "comfortable so __ not to become" in p: u9_matched[('I', 14)] = eid
    elif "approach learning" in p: u9_matched[('I', 15)] = eid

print(f"Unit 9 matched: {len(u9_matched)} / {len(u9['exercises'])} existing exercises!")
