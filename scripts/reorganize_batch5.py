import json
import uuid
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('src/data/grammar-curriculum.json', encoding='utf-8') as f:
    curr = json.load(f)

with open('ground_truth_keys.json', encoding='utf-8') as f:
    gt = json.load(f)

des_b2 = next(b for b in curr['books'] if b['id'] == 'destination-b2')
u9 = next(u for u in des_b2['units'] if u['id'] == 'des-b2-unit-9')
u10 = next(u for u in des_b2['units'] if u['id'] == 'des-b2-unit-10')

gt9 = next(u for u in gt['units'] if u['unit'] == 9)
gt10 = next(u for u in gt['units'] if u['unit'] == 10)

gt9_map = {(s['section'], q['question_number']): (s['section_title'], s['section_rubric'], q['valid_answers'])
           for s in gt9['sections'] for q in s['questions']}
gt10_map = {(s['section'], q['question_number']): (s['section_title'], s['section_rubric'], q['valid_answers'])
            for s in gt10['sections'] for q in s['questions']}

# ==================== MAP UNIT 9 EXERCISES ====================
u9_id_map = {ex['id']: ex for ex in u9['exercises']}
u9_assigned = {}

for ex in u9['exercises']:
    p = ex['prompt'].lower()
    eid = ex['id']
    
    # Section A
    if "feel like" in p and "out tonight" in p: u9_assigned[('A', 1)] = eid
    elif "expected his business" in p: u9_assigned[('A', 2)] = eid
    elif "would you like" in p and "evening" in p: u9_assigned[('A', 3)] = eid
    elif "discussed" in p and "attic" in p: u9_assigned[('A', 4)] = eid
    elif "wasn't able" in p and "clearly" in p: u9_assigned[('A', 5)] = eid
    elif "mind" in p and "car, please" in p: u9_assigned[('A', 6)] = eid
    elif "postpone" in p and "decision" in p: u9_assigned[('A', 7)] = eid
    elif "planning" in p and "dvd player" in p: u9_assigned[('A', 8)] = eid
    elif "thinking" in p and "playstation" in p: u9_assigned[('A', 9)] = eid
    elif "pleased" in p and "you've passed" in p: u9_assigned[('A', 10)] = eid
    elif "offered" in p and "up for the weekend" in p: u9_assigned[('A', 11)] = eid
    elif "looking forward" in p and "cruise" in p: u9_assigned[('A', 12)] = eid

    # Section B
    elif "forgive june for" in p: u9_assigned[('B', 1)] = eid
    elif "good at" in p and "friends" in p: u9_assigned[('B', 2)] = eid
    elif "resist" in p and "sales" in p: u9_assigned[('B', 3)] = eid
    elif "encourage students" in p: u9_assigned[('B', 4)] = eid
    elif "managed" in p and "bank manager" in p: u9_assigned[('B', 5)] = eid
    elif "dislike" in p and "going to come with us" in p: u9_assigned[('B', 6)] = eid
    elif "deny" in p and "money" in p: u9_assigned[('B', 7)] = eid
    elif "pretending" in p and "asleep" in p: u9_assigned[('B', 8)] = eid
    elif "refuse" in p and "alternative" in p: u9_assigned[('B', 9)] = eid
    elif "afford" in p and "holidays" in p: u9_assigned[('B', 10)] = eid
    elif "escaped" in p and "prison" in p: u9_assigned[('B', 11)] = eid
    elif "expected" in p and "brand new computer" in p: u9_assigned[('B', 12)] = eid

    # Section D (William Watson)
    elif "afraid of" in p and "hard" in p: u9_assigned[('D', 1)] = eid
    elif "he can't help _____ late" in p: u9_assigned[('D', 2)] = eid
    elif "can't help being late to avoid _____ anything" in p: u9_assigned[('D', 3)] = eid
    elif "involves" in p and "brain" in p: u9_assigned[('D', 4)] = eid
    elif "detest" in p and "life seriously" in p: u9_assigned[('D', 5)] = eid
    elif "capable of" in p and "worth" in p: u9_assigned[('D', 6)] = eid
    elif "succeed in" in p and "great progress" in p: u9_assigned[('D', 7)] = eid
    elif "wants" in p and "the fool" in p: u9_assigned[('D', 8)] = eid
    elif "enjoys" in p and "jokes" in p: u9_assigned[('D', 9)] = eid
    elif "imagines this" in p and "best way" in p: u9_assigned[('D', 10)] = eid
    elif "preventing the other students" in p: u9_assigned[('D', 11)] = eid
    elif "promised on several occasions" in p: u9_assigned[('D', 12)] = eid
    elif "keeps on" in p and "same way" in p: u9_assigned[('D', 13)] = eid
    elif "beg william" in p or "beg him" in p: u9_assigned[('D', 14)] = eid
    elif "make him" in p and "senses" in p: u9_assigned[('D', 15)] = eid
    elif "interested in" in p and "opinion" in p: u9_assigned[('D', 16)] = eid
    elif "give up even" in p and "improve" in p: u9_assigned[('D', 17)] = eid

    # Section E (Tick/Cross)
    elif "tickled" in p: u9_assigned[('E', 1)] = eid
    elif "proud of all of us" in p: u9_assigned[('E', 2)] = eid
    elif "stopped having lunch" in p: u9_assigned[('E', 3)] = eid
    elif "started having lunch" in p: u9_assigned[('E', 4)] = eid
    elif "climbing the mountain" in p: u9_assigned[('E', 5)] = eid
    elif "interviewing the witness" in p: u9_assigned[('E', 6)] = eid
    elif "practical jokes" in p: u9_assigned[('E', 7)] = eid
    elif "holding your breath" in p: u9_assigned[('E', 8)] = eid
    elif "cheated by taxi drivers" in p: u9_assigned[('E', 9)] = eid

    # Section F (sentence transformations)
    elif "should have taken my medicine" in p: u9_assigned[('F', 1)] = eid
    elif "went up mont blanc" in p: u9_assigned[('F', 2)] = eid
    elif "hang up the washing" in p: u9_assigned[('F', 3)] = eid
    elif "wearing a suit to work" in p: u9_assigned[('F', 4)] = eid
    elif "wishes she hadn't said that to allie" in p: u9_assigned[('F', 5)] = eid
    elif "credit card has been cancelled" in p: u9_assigned[('F', 6)] = eid
    elif "crashing the car wasn't my intention" in p: u9_assigned[('F', 7)] = eid
    elif "take that job, i'll have to do a lot more travelling" in p: u9_assigned[('F', 8)] = eid
    elif "mum made him tidy his room" in p: u9_assigned[('F', 9)] = eid
    elif "watched that film last night on bbc2" in p: u9_assigned[('F', 10)] = eid
    elif "learning latin is a waste of time" in p: u9_assigned[('F', 11)] = eid

    # Section G (bold rewrite)
    elif "coffee from tea" in p: u9_assigned[('G', 1)] = eid
    elif "dvd at home to go to the cinema" in p: u9_assigned[('G', 2)] = eid
    elif "had prefer to meet you a bit later" in p: u9_assigned[('G', 3)] = eid
    elif "prefer not have to get up so early" in p: u9_assigned[('G', 4)] = eid
    elif "write your essay in a notebook" in p: u9_assigned[('G', 5)] = eid
    elif "pizza rather from go out" in p: u9_assigned[('G', 6)] = eid
    elif "would better see a doctor" in p: u9_assigned[('G', 7)] = eid
    elif "had rather be poor and happy" in p: u9_assigned[('G', 8)] = eid
    elif "prefer to having an early night" in p: u9_assigned[('G', 9)] = eid
    elif "better to start revising" in p or "rather start revising" in p: u9_assigned[('G', 10)] = eid
    elif "not wearing make-up" in p: u9_assigned[('G', 11)] = eid

    # Section H (one word in gap)
    elif "pop music" in p and "rock" in p: u9_assigned[('H', 1)] = eid
    elif "concert tomorrow" in p and "than on saturday" in p: u9_assigned[('H', 2)] = eid
    elif "playing the piano on my own" in p: u9_assigned[('H', 3)] = eid
    elif "jazz club than a nightclub" in p: u9_assigned[('H', 4)] = eid
    elif "playing the trumpet while" in p: u9_assigned[('H', 5)] = eid
    elif "get tickets soon" in p: u9_assigned[('H', 6)] = eid
    elif "queued up early" in p: u9_assigned[('H', 7)] = eid
    elif "waited for hours so" in p: u9_assigned[('H', 8)] = eid
    elif "called the theatre" in p: u9_assigned[('H', 9)] = eid
    elif "listen to music through speakers" in p: u9_assigned[('H', 10)] = eid
    elif "better turn the music down" in p: u9_assigned[('H', 11)] = eid

    # Section I (Approaches to learning)
    elif "people appear" in p: u9_assigned[('I', 1)] = eid
    elif "expect ______ mistakes" in p or "expect" in p and "mistakes in their studies" in p: u9_assigned[('I', 2)] = eid
    elif "capable of" in p and "from their mistakes" in p: u9_assigned[('I', 3)] = eid
    elif "don't mind" in p and "by their teacher" in p: u9_assigned[('I', 4)] = eid
    elif "often ask" in p and "corrected" in p: u9_assigned[('I', 5)] = eid
    elif "dislike" in p and "mistakes" in p: u9_assigned[('I', 6)] = eid
    elif "try to avoid" in p and "badly" in p: u9_assigned[('I', 7)] = eid
    elif "would rather _______ something in small steps" in p: u9_assigned[('I', 8)] = eid
    elif "attempt to do a task" in p: u9_assigned[('I', 9)] = eid
    elif "finished" in p and "yet" in p and "explore" in p: u9_assigned[('I', 10)] = eid
    elif "both ways of learning seem" in p: u9_assigned[('I', 11)] = eid
    elif "in _____ to learn effectively" in p: u9_assigned[('I', 12)] = eid
    elif "remember" in p and "risks sometimes" in p: u9_assigned[('I', 13)] = eid
    elif "comfortable so __ not to become" in p: u9_assigned[('I', 14)] = eid
    elif "approach learning" in p: u9_assigned[('I', 15)] = eid

# ==================== MAP UNIT 10 EXERCISES ====================
u10_id_map = {ex['id']: ex for ex in u10['exercises']}
u10_assigned = {}

for ex in u10['exercises']:
    p = ex['prompt'].lower()
    eid = ex['id']
    
    # Section A
    if "disturbing you?" in p: u10_assigned[('A', 1)] = eid
    elif "did dorothy" in p and "meeting on friday" in p: u10_assigned[('A', 2)] = eid
    elif "hot when you were in spain?" in p: u10_assigned[('A', 3)] = eid
    elif "got time to call mrs roberts?" in p: u10_assigned[('A', 4)] = eid
    elif "when your boss arrived" in p: u10_assigned[('A', 5)] = eid
    elif "front of the mirror?" in p: u10_assigned[('A', 6)] = eid
    elif "it's raining, so" in p and "cancel the concert" in p: u10_assigned[('A', 7)] = eid
    elif "pass me the salt, please?" in p: u10_assigned[('A', 8)] = eid
    elif "repeat what the homework is" in p: u10_assigned[('A', 9)] = eid
    elif "couple you met in france" in p: u10_assigned[('A', 10)] = eid
    elif "how to pronounce 'controversy'" in p: u10_assigned[('A', 11)] = eid
    elif "it's a great idea, but" in p: u10_assigned[('A', 12)] = eid

    # Section B (Write questions)
    elif "you / wash / your hair / when i rang?" in p: u10_assigned[('B', 1)] = eid
    elif "julie / give / you / her e-mail address / yesterday?" in p: u10_assigned[('B', 2)] = eid
    elif "you / always / have / lunch / this late?" in p: u10_assigned[('B', 3)] = eid
    elif "jack and tom / come / to the party / tonight?" in p: u10_assigned[('B', 4)] = eid
    elif "you / can / give / me / a hand / later?" in p: u10_assigned[('B', 5)] = eid
    elif "how / you / spell / your name?" in p: u10_assigned[('B', 6)] = eid
    elif "why / the government / can't / do / something / about the situation?" in p: u10_assigned[('B', 7)] = eid
    elif "where / you / go / for your honeymoon / last year?" in p: u10_assigned[('B', 8)] = eid
    elif "what / your house / look like / when / it is finished?" in p: u10_assigned[('B', 9)] = eid
    elif "which / flavour of ice cream / your favourite / be?" in p: u10_assigned[('B', 10)] = eid

    # Section C (GreenWarriors)
    elif "responsibility is it to look after the environment? yours!" in p: u10_assigned[('C', 1)] = eid
    elif "should you start? right now is the answer!" in p: u10_assigned[('C', 2)] = eid
    elif "is going to help you? we are!" in p: u10_assigned[('C', 3)] = eid
    elif "me? we all have a responsibility" in p: u10_assigned[('C', 4)] = eid
    elif "can i make a difference?" in p: u10_assigned[('C', 5)] = eid
    elif "'s the first step?" in p: u10_assigned[('C', 6)] = eid
    elif "other organisations are you connected to?" in p: u10_assigned[('C', 7)] = eid
    elif "is greenwarriors based?" in p: u10_assigned[('C', 8)] = eid

    # Section D (Who asked you / did you ask)
    elif "who asked you / did you ask" in p: u10_assigned[('D', 1)] = eid
    elif "who saw you / did you see" in p: u10_assigned[('D', 2)] = eid
    elif "what gave you / did you give" in p: u10_assigned[('D', 3)] = eid
    elif "who thought you / did you think" in p: u10_assigned[('D', 4)] = eid
    elif "which programme taught you / did you teach" in p: u10_assigned[('D', 5)] = eid
    elif "who borrowed you / did you borrow" in p: u10_assigned[('D', 6)] = eid
    elif "what brought you / did you bring" in p: u10_assigned[('D', 7)] = eid
    elif "who accused george / did george accuse" in p: u10_assigned[('D', 8)] = eid
    elif "which person admires you / do you admire" in p: u10_assigned[('D', 9)] = eid
    elif "who told dave / did dave tell" in p: u10_assigned[('D', 10)] = eid

    # Section E (Early humans and the weather)
    elif "you think you understand the weather?'" in p: u10_assigned[('E', 1)] = eid
    elif "is it raining? what makes the water fall" in p: u10_assigned[('E', 2)] = eid
    elif "what ____ this storm mean?" in p: u10_assigned[('E', 3)] = eid
    elif "where ____ the wind go when it blows?" in p: u10_assigned[('E', 4)] = eid
    elif "you explain what a rainbow is?" in p: u10_assigned[('E', 5)] = eid
    elif "kangaroos come from?" in p: u10_assigned[('E', 6)] = eid
    elif "did the aborigines explain these strange animals?" in p: u10_assigned[('E', 7)] = eid
    elif "could they be? when the first europeans" in p or "could they be?'" in p: u10_assigned[('E', 8)] = eid

    # Section F (Match question tags)
    elif "you've sent that letter i gave you" in p: u10_assigned[('F', 1)] = eid
    elif "you catch the bus to school" in p: u10_assigned[('F', 2)] = eid
    elif "you won't tell anyone about this" in p: u10_assigned[('F', 3)] = eid
    elif "you're a friend of charlie's" in p: u10_assigned[('F', 4)] = eid
    elif "you were living in hong kong then" in p: u10_assigned[('F', 5)] = eid
    elif "you never work more than you have to" in p: u10_assigned[('F', 6)] = eid
    elif "you made no effort to make friends with darren" in p: u10_assigned[('F', 7)] = eid
    elif "you got jimmy a cap for his birthday" in p: u10_assigned[('F', 8)] = eid

    # Section G (Complete question tags)
    elif "chewing gum when you go to the shop" in p: u10_assigned[('G', 1)] = eid
    elif "watch that new dvd you bought today" in p: u10_assigned[('G', 2)] = eid
    elif "much point waiting" in p: u10_assigned[('G', 3)] = eid
    elif "tonia will put us up" in p: u10_assigned[('G', 4)] = eid
    elif "nobody seems to like jessica" in p: u10_assigned[('G', 5)] = eid
    elif "making much sense now" in p: u10_assigned[('G', 6)] = eid
    elif "getting late" in p and "let's go" in p: u10_assigned[('G', 7)] = eid
    elif "borrow my coat, don't get it dirty" in p: u10_assigned[('G', 8)] = eid
    elif "bill should be here by now" in p: u10_assigned[('G', 9)] = eid
    elif "making you feel uncomfortable" in p: u10_assigned[('G', 10)] = eid
    elif "someone left the door open" in p: u10_assigned[('G', 11)] = eid
    elif "nobody knows about this" in p: u10_assigned[('G', 12)] = eid

    # Section H (indirect questions existing Q1, Q2)
    elif "frankfurt arrive" in p: u10_assigned[('H', 1)] = eid
    elif "come for an interview" in p: u10_assigned[('H', 2)] = eid

    # Section I (Sentence transformations)
    elif "when does tina get back from berlin?" in p: u10_assigned[('I', 1)] = eid
    elif "what time does the film start tonight?" in p: u10_assigned[('I', 2)] = eid
    elif "is service included in the price?" in p: u10_assigned[('I', 3)] = eid
    elif "what is the salary?" in p: u10_assigned[('I', 4)] = eid
    elif "have you been to brussels before?" in p: u10_assigned[('I', 5)] = eid
    elif "did gail pass her exam?" in p: u10_assigned[('I', 6)] = eid
    elif "where mary went after the party last night" in p: u10_assigned[('I', 7)] = eid
    elif "how many days holiday we get each year" in p: u10_assigned[('I', 8)] = eid

    # Section J (Circle extra word)
    elif "free time these days or are you be" in p: u10_assigned[('J', 1)] = eid
    elif "know it when i can expect my order" in p: u10_assigned[('J', 2)] = eid
    elif "think whether you could possibly let me know" in p: u10_assigned[('J', 3)] = eid
    elif "know who it is responsible for cleaning" in p: u10_assigned[('J', 4)] = eid
    elif "tell roger who did you saw" in p: u10_assigned[('J', 5)] = eid
    elif "mention who he sold him the car" in p: u10_assigned[('J', 6)] = eid
    elif "should not you?" in p: u10_assigned[('J', 7)] = eid
    elif "wonder it if you know where i can buy" in p: u10_assigned[('J', 8)] = eid

# ==================== BUILD REORGANIZED UNIT 9 ====================
new_u9_exercises = []
q_global_num = 1

u9_sec_c_prompts = [
    (1, "afraid of (1) ... hard", "-ing"),
    (2, "can't help (2) ... to avoid", "-ing"),
    (3, "to avoid (3) ... anything", "-ing"),
    (4, "involves (4) ... his brain", "-ing"),
    (5, "detest (5) ... life seriously", "-ing"),
    (6, "capable of (6) ... anything of worth", "-ing"),
    (7, "succeed in (7) ... great progress", "-ing"),
    (8, "wants (8) ... the fool", "FI"),
    (9, "enjoys (9) ... jokes", "-ing"),
    (10, "imagines this (10) ... the best way", "FI"),
    (11, "preventing the other students from (11) ...", "-ing"),
    (12, "promised on several occasions (12) ... his behaviour", "FI"),
    (13, "keeps on (13) ... in exactly the same way", "-ing"),
    (14, "had to beg him (14) ... and be quiet", "FI"),
    (15, "make him (15) ... to his senses", "BI"),
    (16, "interested in (16) ... to my opinion", "-ing"),
    (17, "give up even (17) ... that he might improve", "-ing"),
]

for s in gt9['sections']:
    sec_letter = s['section']
    sec_title = s['section_title']
    sec_rubric = s['section_rubric']
    
    for q in s['questions']:
        q_num = q['question_number']
        key = (sec_letter, q_num)
        valid_ans = q['valid_answers']
        
        if key in u9_assigned:
            ex = u9_id_map[u9_assigned[key]]
            ex['questionNumber'] = q_global_num
            ex['section'] = sec_letter
            ex['sectionTitle'] = sec_title
            ex['sectionRubric'] = sec_rubric
            ex['sectionQuestionNumber'] = q_num
            
            # build comprehensive correctAnswer
            ans_list = []
            for a in valid_ans:
                if a not in ans_list:
                    ans_list.append(a)
            for opt in ex.get('options', []):
                for v in valid_ans:
                    if opt.strip().lower() == v.strip().lower() and opt not in ans_list:
                        ans_list.append(opt)
            ex['correctAnswer'] = ' | '.join(ans_list)
            
            # ensure options contain primary answer
            if ex.get('type') == 'multiple_choice' and ex.get('options'):
                primary = valid_ans[0]
                if not any(opt.strip().lower() == primary.strip().lower() for opt in ex['options']):
                    ex['options'][0] = primary
            new_u9_exercises.append(ex)
        else:
            # Section C (missing from web)
            target_info = next((item for item in u9_sec_c_prompts if item[0] == q_num), (q_num, f"Gap ({q_num})", valid_ans[0]))
            ans_list = []
            for a in valid_ans:
                if a not in ans_list:
                    ans_list.append(a)
            new_ex = {
                "id": str(uuid.uuid4()),
                "questionNumber": q_global_num,
                "type": "multiple_choice",
                "prompt": f"Đoạn văn 'Report: William Watson': Xác định dạng động từ cần điền vào chỗ trống ({q_num}) '{target_info[1]}': -ing form, bare infinitive (BI) hay full infinitive (FI)?",
                "options": ["-ing", "BI", "FI"],
                "correctAnswer": ' | '.join(ans_list),
                "explanation": f"Tại vị trí ({q_num}), cấu trúc ngữ pháp yêu cầu dạng {target_info[2]} theo Destination B2.",
                "signalHighlight": target_info[2],
                "rewardCoins": 10,
                "section": sec_letter,
                "sectionTitle": sec_title,
                "sectionRubric": sec_rubric,
                "sectionQuestionNumber": q_num
            }
            new_u9_exercises.append(new_ex)
        
        q_global_num += 1

# ==================== BUILD REORGANIZED UNIT 10 ====================
new_u10_exercises = []
q_global_num = 1

u10_sec_h_missing = [
    (3, "Rewrite as indirect question: 'Which bus should I catch for the town centre?' (I wonder if you know...)", "I wonder if you know which bus I should catch for the town centre."),
    (4, "Rewrite as indirect question: 'How do you work this ticket machine?' (Do you think you could tell me...)", "Do you think you could tell me how you work this ticket machine?"),
    (5, "Rewrite as indirect question: 'Have you seen George?' (I wonder if/whether...)", "I wonder if you have seen George."),
    (6, "Rewrite as indirect question: 'Do you have any double rooms?' (I would like to know if/whether...)", "I would like to know if you have any double rooms."),
    (7, "Rewrite as indirect question: 'What were you doing in my office?' (Can you tell me...)", "Can you tell me what you were doing in my office?"),
    (8, "Rewrite as indirect question: 'Where is this address?' (Do you know...)", "Do you know where this address is?"),
]

for s in gt10['sections']:
    sec_letter = s['section']
    sec_title = s['section_title']
    sec_rubric = s['section_rubric']
    
    for q in s['questions']:
        q_num = q['question_number']
        key = (sec_letter, q_num)
        valid_ans = q['valid_answers']
        
        if key in u10_assigned:
            ex = u10_id_map[u10_assigned[key]]
            ex['questionNumber'] = q_global_num
            ex['section'] = sec_letter
            ex['sectionTitle'] = sec_title
            ex['sectionRubric'] = sec_rubric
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
            
            if ex.get('type') == 'multiple_choice' and ex.get('options'):
                primary = valid_ans[0]
                if not any(opt.strip().lower() == primary.strip().lower() for opt in ex['options']):
                    ex['options'][0] = primary
            new_u10_exercises.append(ex)
        else:
            target_info = next((item for item in u10_sec_h_missing if item[0] == q_num), (q_num, f"Rewrite as indirect question ({q_num}):", valid_ans[0]))
            ans_list = []
            for a in valid_ans:
                if a not in ans_list:
                    ans_list.append(a)
            new_ex = {
                "id": str(uuid.uuid4()),
                "questionNumber": q_global_num,
                "type": "fill_in_the_blank",
                "prompt": target_info[1],
                "options": [],
                "correctAnswer": ' | '.join(ans_list),
                "explanation": "Chuyển câu hỏi trực tiếp sang câu hỏi gián tiếp theo cấu trúc ngữ pháp bài học.",
                "signalHighlight": target_info[2],
                "rewardCoins": 10,
                "section": sec_letter,
                "sectionTitle": sec_title,
                "sectionRubric": sec_rubric,
                "sectionQuestionNumber": q_num
            }
            new_u10_exercises.append(new_ex)
        
        q_global_num += 1

# Replace exercises
u9['exercises'] = new_u9_exercises
u10['exercises'] = new_u10_exercises

with open('src/data/grammar-curriculum.json', 'w', encoding='utf-8') as f:
    json.dump(curr, f, ensure_ascii=False, indent=2)

print("Reorganized Unit 9 and Unit 10 successfully with full valid variants!")
print(f"Unit 9 exercises: {len(new_u9_exercises)} (expected 115)")
print(f"Unit 10 exercises: {len(new_u10_exercises)} (expected 92)")
