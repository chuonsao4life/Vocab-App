import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

u11 = {
    "unit": 11,
    "title": "Reported speech / reported questions / reporting verbs",
    "book_unit": 21,
    "sections": [
        {
            "section": "A",
            "title": "Complete using the correct form of the verb in brackets",
            "type": "multiple_choice",
            "rubric": "Complete using the correct form of the verb in brackets.",
            "questions": [
                {"question_number": 1, "prompt": "Stewart said he _____ (not / want) any dessert as he was full.", "valid_answers": ["didn't want", "did not want"]},
                {"question_number": 2, "prompt": "Derek said that he and Belinda _____ (see) Adam recently.", "valid_answers": ["had seen", "saw"]},
                {"question_number": 3, "prompt": "When I called, Susie said she _____ (give) the dog a bath so she asked me to phone back in half an hour.", "valid_answers": ["was giving"]},
                {"question_number": 4, "prompt": "Marcus said he _____ (try) to find a flat for ages before he finally found one he liked.", "valid_answers": ["had been trying", "had tried"]},
                {"question_number": 5, "prompt": "Debbie says she _____ (decide) to quit her job but I don't believe her.", "valid_answers": ["has decided", "decided"]},
                {"question_number": 6, "prompt": "Our English teacher said that Shakespeare _____ (be) probably the greatest writer in the English language ever.", "valid_answers": ["was", "is"]},
                {"question_number": 7, "prompt": "Richard said he and Patricia _____ (be going to) invite her parents for the weekend, but I don't know if they went or not.", "valid_answers": ["were going to"]},
                {"question_number": 8, "prompt": "Charlotte said last night that she really _____ (love) me, even if she doesn't always show it.", "valid_answers": ["loved", "loves", "does love"]},
                {"question_number": 9, "prompt": "Ollie said to Linda that he _____ (ask) me to be his best man on Monday but in fact he asked Grant.", "valid_answers": ["had asked", "was going to ask", "would ask"]},
                {"question_number": 10, "prompt": "Pete told Francis he _____ (bring up) by his grandparents but in fact he hadn't at all.", "valid_answers": ["had been brought up"]}
            ]
        },
        {
            "section": "B",
            "title": "If a word or phrase in bold is correct, put a tick (✓). If it is incorrect, rewrite it correctly",
            "type": "fill_in_the_blank",
            "rubric": "If a word or phrase in bold is correct, put a tick (✓). If it is incorrect, rewrite it correctly.",
            "questions": [
                {"question_number": 1, "prompt": "On Monday, my boss said I can take Wednesday off, but he changed his mind today for some reason.", "valid_answers": ["could", "On Monday, my boss said I could take Wednesday off, but he changed his mind today for some reason.", "On Monday, my boss said that I could take Wednesday off, but he changed his mind today for some reason."]},
                {"question_number": 2, "prompt": "The receptionist said that if I wanted to have breakfast, I will have to pay extra.", "valid_answers": ["would", "The receptionist said that if I wanted to have breakfast, I would have to pay extra.", "The receptionist said if I wanted to have breakfast, I would have to pay extra."]},
                {"question_number": 3, "prompt": "A lot of people at school have said that Andrew may get the lead in the school play.", "valid_answers": ["✓", "correct", "might", "A lot of people at school have said that Andrew may get the lead in the school play.", "A lot of people at school have said that Andrew might get the lead in the school play.", "A lot of people at school have said Andrew may get the lead in the school play.", "A lot of people at school have said Andrew might get the lead in the school play."]},
                {"question_number": 4, "prompt": "Colin said he'd been planning to ask Rich to move in with him for ages.", "valid_answers": ["✓", "correct", "Colin said he'd been planning to ask Rich to move in with him for ages.", "Colin said he had been planning to ask Rich to move in with him for ages.", "Colin said that he'd been planning to ask Rich to move in with him for ages.", "Colin said that he had been planning to ask Rich to move in with him for ages."]},
                {"question_number": 5, "prompt": "Lucy says she would let us know as soon as she gets the tickets.", "valid_answers": ["will", "Lucy says she will let us know as soon as she gets the tickets.", "Lucy says that she will let us know as soon as she gets the tickets."]},
                {"question_number": 6, "prompt": "Jordan said that she has to get up at five thirty every morning.", "valid_answers": ["had to", "has to", "✓", "correct", "Jordan said that she had to get up at five thirty every morning."]},
                {"question_number": 7, "prompt": "Before he got his results, Philip said that he may have to retake some exams, but now he knows he doesn't have to.", "valid_answers": ["might", "may", "Before he got his results, Philip said that he might have to retake some exams, but now he knows he doesn't have to."]},
                {"question_number": 8, "prompt": "Did Mrs Morgan say why she'd called?", "valid_answers": ["✓", "correct", "Did Mrs Morgan say why she'd called?", "Did Mrs Morgan say why she had called?"]},
                {"question_number": 9, "prompt": "Paul said he should be here tomorrow night at about nine.", "valid_answers": ["there", "✓", "correct", "Paul said he should be here tomorrow night at about nine.", "Paul said that he should be here tomorrow night at about nine.", "Paul said he should be there tomorrow night at about nine.", "Paul said that he should be there tomorrow night at about nine."]},
                {"question_number": 10, "prompt": "Dan said he must drive to Liverpool that night, but apparently he didn't go in the end.", "valid_answers": ["had to", "must", "Dan said he must drive to Liverpool that night, but apparently he didn't go in the end.", "Dan said he had to drive to Liverpool that night, but apparently he didn't go in the end.", "Dan said that he must drive to Liverpool that night, but apparently he didn't go in the end.", "Dan said that he had to drive to Liverpool that night, but apparently he didn't go in the end."]}
            ]
        },
        {
            "section": "C",
            "title": "Write one word in each gap",
            "type": "multiple_choice",
            "rubric": "Write one word in each gap.",
            "questions": [
                {"question_number": 1, "prompt": "Tonya said ___ TV was broken and asked if she could come around to watch the football with us.", "valid_answers": ["her"]},
                {"question_number": 2, "prompt": "Your father said that _____ old newspapers in the garage might be collector's items.", "valid_answers": ["those", "the"]},
                {"question_number": 3, "prompt": "Dana told the kids she had no option but to punish ____.", "valid_answers": ["them"]},
                {"question_number": 4, "prompt": "Wendy said to thank you for the tomatoes and that ____ were the tastiest ones she'd ever eaten.", "valid_answers": ["they"]},
                {"question_number": 5, "prompt": "Before he left, Carsen told his hosts that __ had been a lovely evening.", "valid_answers": ["it", "that"]},
                {"question_number": 6, "prompt": "As soon as he saw the jeans, Bob told us that he had to have ____.", "valid_answers": ["them"]},
                {"question_number": 7, "prompt": "The Pattersons said that _____ eldest daughter has just got a job working at the White House.", "valid_answers": ["their"]},
                {"question_number": 8, "prompt": "Grandpa said that ____ picture over there was painted by his great-grandfather.", "valid_answers": ["that", "the"]}
            ]
        },
        {
            "section": "D",
            "title": "Complete each second sentence using the word given",
            "type": "fill_in_the_blank",
            "rubric": "Complete each second sentence using the word given, so that it has a similar meaning to the first sentence. Write between two and five words in each gap.",
            "questions": [
                {"question_number": 1, "prompt": "Câu gốc: 'We'll be travelling round Europe next month,' said Jerry. Từ gợi ý: following", "valid_answers": ["Jerry said that the following month they would be travelling round Europe.", "Jerry said that they would be travelling round Europe the following month.", "the following month they would", "they would be travelling round Europe the following month"]},
                {"question_number": 2, "prompt": "Câu gốc: 'I had Evan and Christie over for dinner last night,' said Liz. Từ gợi ý: before", "valid_answers": ["Liz said that the night before she had Evan and Christie over for dinner.", "Liz said that the night before she had had Evan and Christie over for dinner.", "Liz said that she had Evan and Christie over for dinner the night before.", "Liz said that she had had Evan and Christie over for dinner the night before.", "the night before she had", "the night before she had had"]},
                {"question_number": 3, "prompt": "Câu gốc: 'Daz came here two days ago and then suddenly left,' said Barry. Từ gợi ý: gone", "valid_answers": ["Barry said that Daz had gone there two days before and then suddenly left.", "Barry said that Daz had gone there two days earlier and then suddenly left.", "Barry said that Daz had gone there two days previously and then suddenly left.", "gone there two days before", "gone there two days earlier", "gone there two days previously"]},
                {"question_number": 4, "prompt": "Câu gốc: 'We're going on our yearly diet tomorrow,' said Jessie and Sandy together. Từ gợi ý: starting", "valid_answers": ["Jessie and Sandy said together that they were starting their yearly diet the next day.", "Jessie and Sandy said together that they were starting their yearly diet the following day.", "they were starting their", "that they were starting their"]},
                {"question_number": 5, "prompt": "Câu gốc: 'I can pick you two boys up from school this afternoon,' said their father to George and Kevin. Từ gợi ý: that", "valid_answers": ["George and Kevin's father told his sons that he could pick them up from school that afternoon.", "George and Kevin's father told them that he could pick them up from school that afternoon.", "that he could pick them", "he could pick them"]},
                {"question_number": 6, "prompt": "Câu gốc: 'I'll buy these as they're so cheap!' said Toby. Từ gợi ý: going", "valid_answers": ["Toby said he was going to buy those as they were so cheap.", "Toby said he was going to buy them as they were so cheap.", "was going to buy them", "was going to buy those"]},
                {"question_number": 7, "prompt": "Câu gốc: 'You must study harder, Dave,' said Dave's mum. Từ gợi ý: him", "valid_answers": ["Dave's mum told him to study harder.", "Dave's mum told him he had to study harder.", "told him he had to", "told him to"]},
                {"question_number": 8, "prompt": "Câu gốc: 'I think you may be coming down with flu,' Greg said to me. Từ gợi ý: thought", "valid_answers": ["Greg said that he thought I might be coming down with flu.", "Greg told me that he thought I might be coming down with flu.", "he thought I might", "that he thought I might"]},
                {"question_number": 9, "prompt": "Câu gốc: 'I don't know why they haven't contacted me recently,' said Tine. Từ gợi ý: been", "valid_answers": ["Tine said she didn't know why they hadn't been in contact with her recently.", "Tine said she didn't know why they had not been in contact with her recently.", "Tine said she didn't know why she hadn't been contacted recently.", "she hadn't been contacted", "she has not been contacted", "she hasn't been contacted"]},
                {"question_number": 10, "prompt": "Câu gốc: 'Everything was different yesterday,' said Ben. Từ gợi ý: been", "valid_answers": ["Ben said everything had been different the day before.", "Ben said everything had been different the previous day.", "had been different the day", "had been different the previous day"]}
            ]
        },
        {
            "section": "E",
            "title": "Write one word in each gap (The Excuses)",
            "type": "fill_in_the_blank",
            "rubric": "Write one word in each gap.",
            "questions": [
                {"question_number": 1, "prompt": "The office was silent. 'So, let me get this right,' (1) _____ Alison calmly.", "valid_answers": ["said"]},
                {"question_number": 2, "prompt": "There was silence again for a moment, then Deidre (2) _____ up...", "valid_answers": ["stood", "spoke"]},
                {"question_number": 3, "prompt": "...saying that she (3) _____ love to give a donation...", "valid_answers": ["would"]},
                {"question_number": 4, "prompt": "...but unfortunately her house (4) _____ being painted that week...", "valid_answers": ["was"]},
                {"question_number": 5, "prompt": "...and she (5) _____ not have any spare cash at all.", "valid_answers": ["could", "would", "did"]},
                {"question_number": 6, "prompt": "Alec was next. He was very apologetic and said that he (6) _____ meant to bring some money to work...", "valid_answers": ["had"]},
                {"question_number": 7, "prompt": "...to work (7) _____ morning, but had forgotten.", "valid_answers": ["that"]},
                {"question_number": 8, "prompt": "Betty said she (8) _____ completely broke at (9) _____ moment in time...", "valid_answers": ["was"]},
                {"question_number": 9, "prompt": "...at (9) _____ moment in time...", "valid_answers": ["that"]},
                {"question_number": 10, "prompt": "...and said she (10) _____ not give anything until she...", "valid_answers": ["could", "would"]},
                {"question_number": 11, "prompt": "...until she (11) _____ her pay cheque at the end of the week.", "valid_answers": ["got", "received"]},
                {"question_number": 12, "prompt": "Alison stared at them all. She (12) _____ them how disappointed she...", "valid_answers": ["told"]},
                {"question_number": 13, "prompt": "...how disappointed she (13) _____ with all of them...", "valid_answers": ["was"]},
                {"question_number": 14, "prompt": "...and that she (14) _____ remember their excuses when it was time for (15) _____ to retire.", "valid_answers": ["would"]},
                {"question_number": 15, "prompt": "...when it was time for (15) _____ to retire.", "valid_answers": ["them"]}
            ]
        },
        {
            "section": "F",
            "title": "Rewrite as reported questions, beginning with the words given",
            "type": "fill_in_the_blank",
            "rubric": "Rewrite as reported questions, beginning with the words given.",
            "questions": [
                {"question_number": 1, "prompt": "My mum asked me if... Câu trực tiếp: 'Have you had your ear pierced?'", "valid_answers": ["I had had my ear pierced", "I had had my ear pierced.", "I'd had my ear pierced", "I'd had my ear pierced."]},
                {"question_number": 2, "prompt": "Julian wanted to know whether... Câu trực tiếp: 'Can I meet you there at six o'clock tonight, Doug?'", "valid_answers": ["he could meet Doug there at six o'clock that night", "he could meet Doug there at six o'clock that night."]},
                {"question_number": 3, "prompt": "Fiona asked Rod and Jenny whether... Câu trực tiếp: 'Are you still moving to Blackpool next week?'", "valid_answers": ["they were still moving to Blackpool the following week", "they were still moving to Blackpool the next week", "they were still moving to Blackpool the following week.", "they were still moving to Blackpool the next week."]},
                {"question_number": 4, "prompt": "I asked Mrs Daley if Graham... Câu trực tiếp: 'Does Graham have to wear a suit to work?'", "valid_answers": ["had to wear a suit to work", "has to wear a suit to work", "had to wear a suit to work.", "has to wear a suit to work."]},
                {"question_number": 5, "prompt": "Jan asked me if... Câu trực tiếp: 'Do you want someone to feed your cat while you're away?'", "valid_answers": ["I wanted someone to feed my cat while I was away", "I wanted someone to feed my cat while I am away", "I wanted someone to feed my cat while I was away.", "I wanted someone to feed my cat while I am away."]},
                {"question_number": 6, "prompt": "Daisy asked Wendy if... Câu trực tiếp: 'Can you guess what I've given Lindsay for her birthday?'", "valid_answers": ["she could guess what Daisy had given Lindsay for her birthday", "she could guess what she'd given Lindsay for her birthday", "she could guess what she's given Lindsay for her birthday", "she could guess what Daisy has given Lindsay for her birthday"]},
                {"question_number": 7, "prompt": "Fred asked Gloria whether... Câu trực tiếp: 'Do you love me or not, Gloria?'", "valid_answers": ["she loved him or not", "she loves him or not", "she loved him or not.", "she loves him or not."]},
                {"question_number": 8, "prompt": "Adrian wondered whether... Câu trực tiếp: 'Will Simon be coming to the party tomorrow night?'", "valid_answers": ["Simon would be coming to the party the following night", "Simon would be coming to the party the next night", "Simon would be coming to the party the following night.", "Simon would be coming to the party the next night."]},
                {"question_number": 9, "prompt": "The police officer demanded to know whether Sykes... Câu trực tiếp: 'Tell me if you were anywhere near 34 Aylesford Street last night!'", "valid_answers": ["had been anywhere near 34 Aylesford Street the night before", "had been anywhere near 34 Aylesford Street the previous night", "had been anywhere near 34 Aylesford Street the night before.", "had been anywhere near 34 Aylesford Street the previous night."]}
            ]
        },
        {
            "section": "G",
            "title": "Rewrite as direct questions",
            "type": "fill_in_the_blank",
            "rubric": "Rewrite as direct questions.",
            "questions": [
                {"question_number": 1, "prompt": "She asked me why I was thinking of quitting the gym.", "valid_answers": ["Why are you thinking of quitting the gym?"]},
                {"question_number": 2, "prompt": "He asked her what the difference was between a refugee and an asylum seeker.", "valid_answers": ["What is the difference between a refugee and an asylum seeker?", "What's the difference between a refugee and an asylum seeker?"]},
                {"question_number": 3, "prompt": "They asked us how we had got on with Peter three days before.", "valid_answers": ["How did you get on with Peter three days ago?"]},
                {"question_number": 4, "prompt": "I asked them when they had last been on holiday.", "valid_answers": ["When were you last on holiday?", "When did you last go on holiday?"]},
                {"question_number": 5, "prompt": "She asked him which of them he preferred.", "valid_answers": ["Which of them do you prefer?", "Which of them/these do you prefer?", "Which of these do you prefer?"]},
                {"question_number": 6, "prompt": "I asked you how you were going to get to Manchester tomorrow.", "valid_answers": ["How are you going to get to Manchester tomorrow?"]},
                {"question_number": 7, "prompt": "Carl asked Megan who she had been out with the weekend before.", "valid_answers": ["Who were you out with last weekend?", "Who did you go out with last weekend?"]},
                {"question_number": 8, "prompt": "Megan asked Carl what gave him the right to ask questions like that.", "valid_answers": ["What gives you the right to ask questions like that?", "What gives you the right to ask questions like that/this?", "What gives you the right to ask questions like this?"]}
            ]
        },
        {
            "section": "H",
            "title": "Complete using the correct form of the words in the box",
            "type": "multiple_choice",
            "rubric": "Complete using the correct form of the words in the box: agree, apologise, ask, claim, deny, order, refuse, state, suggest, tell.",
            "questions": [
                {"question_number": 1, "prompt": "If you want _____ me a question, put your hand up. (Chọn dạng đúng của động từ 'ask')", "valid_answers": ["to ask"]},
                {"question_number": 2, "prompt": "I __________ very clearly several times already that this government is not going to be blackmailed by terrorists. (Chọn dạng đúng của động từ 'state')", "valid_answers": ["have stated"]},
                {"question_number": 3, "prompt": "The general _______ the soldiers to retreat, which they did as quickly as they could! (Chọn dạng đúng của động từ 'order')", "valid_answers": ["ordered"]},
                {"question_number": 4, "prompt": "Isabelle, ____ that story about the giraffe. I love that story! (Chọn dạng đúng của động từ 'tell')", "valid_answers": ["tell"]},
                {"question_number": 5, "prompt": "Gerda still ________________ to me for losing my CD player. (Chọn dạng đúng của động từ 'apologise')", "valid_answers": ["hasn't apologised", "has not apologised"]},
                {"question_number": 6, "prompt": "If you __________ to cooperate with the police, you would have been in big trouble! (Chọn dạng đúng của động từ 'refuse')", "valid_answers": ["had refused"]},
                {"question_number": 7, "prompt": "I'd like _________ waiting a few more days before we make a final decision. (Chọn dạng đúng của động từ 'suggest')", "valid_answers": ["to suggest"]},
                {"question_number": 8, "prompt": "The politician ______ having done anything wrong, despite the evidence against him. (Chọn dạng đúng của động từ 'deny')", "valid_answers": ["denied", "denies"]},
                {"question_number": 9, "prompt": "I ______ to help you with your homework last night, not do it all for you! (Chọn dạng đúng của động từ 'agree')", "valid_answers": ["agreed"]},
                {"question_number": 10, "prompt": "Some thieves _____ to be electricity meter readers so they can gain access to people's houses. (Chọn dạng đúng của động từ 'claim')", "valid_answers": ["claim"]}
            ]
        },
        {
            "section": "I",
            "title": "Circle the extra word in each line (Getting a mortgage)",
            "type": "multiple_choice",
            "rubric": "Circle the extra word in each line.",
            "questions": [
                {"question_number": 1, "prompt": "Tìm từ thừa trong câu: 'Someone told to me a few months ago that getting a mortgage would be easy.'", "valid_answers": ["to"]},
                {"question_number": 2, "prompt": "Tìm từ thừa trong câu: 'When I first went into the bank, I asked if them how much I could borrow.'", "valid_answers": ["if"]},
                {"question_number": 3, "prompt": "Tìm từ thừa trong câu: 'They refused that to answer even such a simple question.'", "valid_answers": ["that"]},
                {"question_number": 4, "prompt": "Tìm từ thừa trong câu: 'I had to actually find a house before they could tell me whether they would have lend me the money or not.'", "valid_answers": ["have"]},
                {"question_number": 5, "prompt": "Tìm từ thừa trong câu: 'I thought this was ridiculous and so told it a white lie.'", "valid_answers": ["it"]},
                {"question_number": 6, "prompt": "Tìm từ thừa trong câu: 'I had been already found a house.'", "valid_answers": ["been"]},
                {"question_number": 7, "prompt": "Tìm từ thừa trong câu: 'A few weeks later a friend told me that about a wonderful flat that was for sale.'", "valid_answers": ["that"]},
                {"question_number": 8, "prompt": "Tìm từ thừa trong câu: 'He suggested to our buying it together because it was so large.'", "valid_answers": ["to"]},
                {"question_number": 9, "prompt": "Tìm từ thừa trong câu: 'When I went back to the bank and said so I was planning to buy a flat with a friend.'", "valid_answers": ["so"]},
                {"question_number": 10, "prompt": "Tìm từ thừa trong câu: 'The bank manager denied doing that he had ever said the bank would give me a mortgage.'", "valid_answers": ["doing"]},
                {"question_number": 11, "prompt": "Tìm từ thừa trong câu: 'He claimed that he has had looked at my finances and knew I wasn't earning enough.'", "valid_answers": ["has"]},
                {"question_number": 12, "prompt": "Tìm từ thừa trong câu: 'I begged with him to have another look at my records.'", "valid_answers": ["with"]},
                {"question_number": 13, "prompt": "Tìm từ thừa trong câu: 'Finally, he agreed me to reconsider my case.'", "valid_answers": ["me"]},
                {"question_number": 14, "prompt": "Tìm từ thừa trong câu: 'He sent me a letter which stated that the bank would was quite happy to give me a mortgage.'", "valid_answers": ["would", "was"]},
                {"question_number": 15, "prompt": "Tìm từ thừa trong câu: 'By then, though, it was said too late as someone else had bought the flat.'", "valid_answers": ["said"]}
            ]
        }
    ]
}

u12 = {
    "unit": 12,
    "title": "Relative clauses / participles",
    "book_unit": 23,
    "sections": [
        {
            "section": "A",
            "title": "Circle the correct word",
            "type": "multiple_choice",
            "rubric": "Circle the correct word.",
            "questions": [
                {"question_number": 1, "prompt": "The minister, ___ was appointed just last week, made no comment on the situation.", "valid_answers": ["who"]},
                {"question_number": 2, "prompt": "Isn't that the spot _____ the accident happened last night?", "valid_answers": ["where"]},
                {"question_number": 3, "prompt": "The human brain, _____ weighs about 1400 grammes, is ten times the size of a baboon's.", "valid_answers": ["which"]},
                {"question_number": 4, "prompt": "There are several reasons ___ I don't want to see Michael tonight.", "valid_answers": ["why"]},
                {"question_number": 5, "prompt": "This is the office _____ I work.", "valid_answers": ["where"]},
                {"question_number": 6, "prompt": "The new girl in our class, _____ name is Alexandra, seems really nice.", "valid_answers": ["whose"]},
                {"question_number": 7, "prompt": "The Titanic, _____ people said was unsinkable, sank on her maiden voyage.", "valid_answers": ["which"]},
                {"question_number": 8, "prompt": "All the people to ____ the e-mail was sent replied.", "valid_answers": ["whom"]},
                {"question_number": 9, "prompt": "April 1st, ____ we play tricks on people, is known as April Fools' Day.", "valid_answers": ["when"]},
                {"question_number": 10, "prompt": "Harry Hill, _____ new series starts next week, is one of my favourite comedians.", "valid_answers": ["whose"]},
                {"question_number": 11, "prompt": "A very popular breed of dog is the German Shepherd, _____ is often used as a guard dog.", "valid_answers": ["which"]},
                {"question_number": 12, "prompt": "Blackpool Tower, _____ was modelled on the Eiffel Tower, is a very well-known landmark.", "valid_answers": ["which"]}
            ]
        },
        {
            "section": "B",
            "title": "If a word in bold is correct, put a tick (✓). If it is incorrect, rewrite it correctly",
            "type": "multiple_choice",
            "rubric": "If a word in bold is correct, put a tick (✓). If it is incorrect, rewrite it correctly.",
            "questions": [
                {"question_number": 1, "prompt": "November 5th was the day which Guy Fawkes tried to blow up Parliament.", "valid_answers": ["when", "that"]},
                {"question_number": 2, "prompt": "There were none of my favourite biscuits left when I had a cup of tea, that was really annoying.", "valid_answers": ["which"]},
                {"question_number": 3, "prompt": "I've just got a new webcam that takes really clear pictures.", "valid_answers": ["correct", "✓"]},
                {"question_number": 4, "prompt": "The Godfather was made by Francis Ford Coppola, who's daughter is also a film director.", "valid_answers": ["whose"]},
                {"question_number": 5, "prompt": "Can you think of any reason which Cathy should be angry with me?", "valid_answers": ["why", "that", "Can you think of any reason why Cathy should be angry with me?", "Can you think of any reason that Cathy should be angry with me?"]},
                {"question_number": 6, "prompt": "Here's a photo of the hotel where we stayed in when we were in Beijing.", "valid_answers": ["Here's a photo of the hotel where we stayed when we were in Beijing.", "which", "that"]},
                {"question_number": 7, "prompt": "How do you think the first man whom walked on the moon felt?", "valid_answers": ["who", "that"]},
                {"question_number": 8, "prompt": "This is the first occasion on which the leaders of these two countries have met.", "valid_answers": ["correct", "✓"]},
                {"question_number": 9, "prompt": "He is a person for who very few people feel much sympathy.", "valid_answers": ["whom"]},
                {"question_number": 10, "prompt": "The moment which the hero suddenly appears from behind a tree is the best moment in the whole film.", "valid_answers": ["when", "that"]},
                {"question_number": 11, "prompt": "I met a man which had a dog with only three legs.", "valid_answers": ["who", "that"]},
                {"question_number": 12, "prompt": "My new school, who I moved to about a month ago, seems like quite a friendly place.", "valid_answers": ["which"]}
            ]
        },
        {
            "section": "C",
            "title": "Rewrite as one sentence using a relative clause",
            "type": "fill_in_the_blank",
            "rubric": "Rewrite as one sentence using a relative clause.",
            "questions": [
                {"question_number": 1, "prompt": "Câu gốc: My friend, Simon, plays the guitar. He has just released a CD. Câu mới: My friend, Simon, ______________ plays the guitar.", "valid_answers": ["who has just released a CD,", "who has just released a CD", "My friend, Simon, who has just released a CD, plays the guitar."]},
                {"question_number": 2, "prompt": "Prince Charles is heir to the throne of England. His wife was Princess Diana.", "valid_answers": ["Prince Charles, whose wife was Princess Diana, is heir to the throne of England.", "Prince Charles, whose wife was Princess Diana, is the heir to the throne of England."]},
                {"question_number": 3, "prompt": "Microsoft has a lot of power in the world of computers. That annoys some people.", "valid_answers": ["Microsoft has a lot of power in the world of computers, which annoys some people."]},
                {"question_number": 4, "prompt": "The euro replaced a number of national currencies. It was introduced in January 2002.", "valid_answers": ["The euro, which was introduced in January 2002, replaced a number of national currencies.", "The euro, which replaced a number of national currencies, was introduced in January 2002."]},
                {"question_number": 5, "prompt": "Friends ran for ten years. It is one of my favourite series.", "valid_answers": ["Friends, which ran for ten years, is one of my favourite series.", "Friends, which is one of my favourite series, ran for ten years."]},
                {"question_number": 6, "prompt": "Venus is a very hot place. It is much closer to the Sun than the Earth is.", "valid_answers": ["Venus, which is much closer to the Sun than the Earth is, is a very hot place.", "Venus, which is a very hot place, is much closer to the Sun than the Earth is."]},
                {"question_number": 7, "prompt": "Cricket is popular in many countries around the world. It is played between two teams of eleven.", "valid_answers": ["Cricket, which is played between two teams of eleven, is popular in many countries around the world.", "Cricket, which is popular in many countries around the world, is played between two teams of eleven.", "Cricket, which is played between two teams of eleven, is popular in many countries of the world.", "Cricket, which is popular in many countries of the world, is played between two teams of eleven."]},
                {"question_number": 8, "prompt": "Parts of Buckingham Palace are open to the public. It is where the queen lives.", "valid_answers": ["Buckingham Palace, where the queen lives, is partly open to the public.", "Buckingham Palace, where the Queen lives, is partly open to the public.", "Parts of Buckingham Palace, where the queen lives, are open to the public.", "Parts of Buckingham Palace, where the Queen lives, are open to the public."]},
                {"question_number": 9, "prompt": "The greyhound is the fastest dog. It can reach speeds of over 65 kilometres an hour.", "valid_answers": ["The greyhound, which can reach speeds of over 65 kilometres an hour, is the fastest dog.", "The greyhound, which is the fastest dog, can reach speeds of over 65 kilometres an hour."]},
                {"question_number": 10, "prompt": "1984 was written by George Orwell. His real name was Eric Blair.", "valid_answers": ["1984 was written by George Orwell, whose real name was Eric Blair."]}
            ]
        },
        {
            "section": "D",
            "title": "Write one word in each gap (Find me a show that works)",
            "type": "multiple_choice",
            "rubric": "Write one word in each gap. Do not write that and do not leave any gaps blank.",
            "questions": [
                {"question_number": 1, "prompt": "I'm sure there was a reason ___ I became a TV reviewer. Điền một từ vào chỗ trống. Không được dùng 'that'.", "valid_answers": ["why"]},
                {"question_number": 2, "prompt": "Maybe it was my love of classic shows _____ kept me entertained as a child. Điền một từ vào chỗ trống. Không được dùng 'that'.", "valid_answers": ["which"]},
                {"question_number": 3, "prompt": "Or maybe it was the presenters ___ seemed to promise an exciting world of glamour and showbiz. Điền một từ vào chỗ trống. Không được dùng 'that'.", "valid_answers": ["who"]},
                {"question_number": 4, "prompt": "To be honest, I've watched so many shows lately _____ have bored me to tears that I've forgotten. Điền một từ vào chỗ trống. Không được dùng 'that'.", "valid_answers": ["which"]},
                {"question_number": 5, "prompt": "Take Kid Swap, for example, the new show _____ Channel 7 hopes will revive their viewing figures. Điền một từ vào chỗ trống. Không được dùng 'that'.", "valid_answers": ["which"]},
                {"question_number": 6, "prompt": "The show takes kids _____ parents have had enough and swaps them with kids from other families for two weeks. Điền một từ vào chỗ trống. Không được dùng 'that'.", "valid_answers": ["whose"]},
                {"question_number": 7, "prompt": "The problem with this show is that I'm just not sure ___ it's aimed at – parents or teenagers. Điền một từ vào chỗ trống. Không được dùng 'that'.", "valid_answers": ["who", "what", "whom"]},
                {"question_number": 8, "prompt": "Parents ___ watch this show will find it childish, particularly at the moment when one of the teenagers does nothing but complain. Điền một từ vào chỗ trống. Không được dùng 'that'.", "valid_answers": ["who"]},
                {"question_number": 9, "prompt": "Parents who watch this show will find it childish, particularly at the moment ___ one of the teenagers does nothing but complain. Điền một từ vào chỗ trống. Không được dùng 'that'.", "valid_answers": ["when"]},
                {"question_number": 10, "prompt": "Teenage viewers ___ watch more than the first five minutes will soon get bored of the parents. Điền một từ vào chỗ trống. Không được dùng 'that'.", "valid_answers": ["who"]},
                {"question_number": 11, "prompt": "Teenage viewers will soon get bored of the parents, ___ blame anybody but themselves for the situation. Điền một từ vào chỗ trống. Không được dùng 'that'.", "valid_answers": ["who"]},
                {"question_number": 12, "prompt": "This is definitely one idea _____ should be put exactly where it belongs – in the bin! Điền một từ vào chỗ trống. Không được dùng 'that'.", "valid_answers": ["which"]}
            ]
        },
        {
            "section": "E",
            "title": "Tick the gaps in Exercise D which could be completed using that",
            "type": "multiple_choice",
            "rubric": "Tick (✓) the gaps in Exercise D which could be completed using that. Put a cross (X) where that could not be used.",
            "questions": [
                {"question_number": 1, "prompt": "Trong bài tập D: I'm sure there was a reason ___ I became a TV reviewer. — chỗ trống (1) có thể dùng 'that' thay thế được không? Chọn đáp án đúng:", "valid_answers": ["Có thể dùng 'that'"]},
                {"question_number": 2, "prompt": "Trong bài tập D: Maybe it was my love of classic shows ___ kept me entertained as a child. — chỗ trống (2) có thể dùng 'that' thay thế được không? Chọn đáp án đúng:", "valid_answers": ["Có thể dùng 'that'"]},
                {"question_number": 3, "prompt": "Trong bài tập D: Or maybe it was the presenters ___ seemed to promise an exciting world of glamour and showbiz. — chỗ trống (3) có thể dùng 'that' thay thế được không? Chọn đáp án đúng:", "valid_answers": ["Có thể dùng 'that'"]},
                {"question_number": 4, "prompt": "Trong bài tập D: To be honest, I've watched so many shows lately ___ have bored me to tears that I've forgotten. — chỗ trống (4) có thể dùng 'that' thay thế được không? Chọn đáp án đúng:", "valid_answers": ["Có thể dùng 'that'"]},
                {"question_number": 5, "prompt": "Trong bài tập D: Take Kid Swap, for example, the new show ___ Channel 7 hopes will revive their viewing figures. — chỗ trống (5) có thể dùng 'that' thay thế được không? Chọn đáp án đúng:", "valid_answers": ["Có thể dùng 'that'"]},
                {"question_number": 6, "prompt": "Trong bài tập D: The show takes kids ___ parents have had enough and swaps them with kids from other families for two weeks. — chỗ trống (6) có thể dùng 'that' thay thế được không? Chọn đáp án đúng:", "valid_answers": ["Không thể dùng 'that'"]},
                {"question_number": 7, "prompt": "Trong bài tập D: The problem with this show is that I'm just not sure ___ it's aimed at – parents or teenagers. — chỗ trống (7) có thể dùng 'that' thay thế được không? Chọn đáp án đúng:", "valid_answers": ["Không thể dùng 'that'"]},
                {"question_number": 8, "prompt": "Trong bài tập D: Parents ___ watch this show will find it childish. — chỗ trống (8) có thể dùng 'that' thay thế được không? Chọn đáp án đúng:", "valid_answers": ["Có thể dùng 'that'"]},
                {"question_number": 9, "prompt": "Trong bài tập D: Parents watch this show, particularly at the moment ___ one of the teenagers does nothing but complain. — chỗ trống (9) có thể dùng 'that' thay thế được không? Chọn đáp án đúng:", "valid_answers": ["Có thể dùng 'that'"]},
                {"question_number": 10, "prompt": "Trong bài tập D: Teenage viewers ___ watch more than the first five minutes will soon get bored of the parents. — chỗ trống (10) có thể dùng 'that' thay thế được không? Chọn đáp án đúng:", "valid_answers": ["Có thể dùng 'that'"]},
                {"question_number": 11, "prompt": "Trong bài tập D: Teenage viewers will soon get bored of the parents, ___ blame anybody but themselves for the situation. — chỗ trống (11) có thể dùng 'that' thay thế được không? Chọn đáp án đúng:", "valid_answers": ["Không thể dùng 'that'"]},
                {"question_number": 12, "prompt": "Trong bài tập D: This is definitely one idea ___ should be put exactly where it belongs – in the bin! — chỗ trống (12) có thể dùng 'that' thay thế được không? Chọn đáp án đúng:", "valid_answers": ["Có thể dùng 'that'"]}
            ]
        },
        {
            "section": "F",
            "title": "Choose the correct answer",
            "type": "multiple_choice",
            "rubric": "Choose the correct answer.",
            "questions": [
                {"question_number": 1, "prompt": "'Who's that over there?' 'Oh, it's our new teacher, ___ just started work today.' Chọn đại từ quan hệ phù hợp.", "valid_answers": ["who"]},
                {"question_number": 2, "prompt": "'Which CD did you get Marcus in the end?' 'I got him the one _______ said he really wanted to hear.' Chọn đại từ quan hệ phù hợp.", "valid_answers": ["which he"]},
                {"question_number": 3, "prompt": "'Who did you send a Valentine's card to?' 'I'm not telling you, but it was someone _____ name begins with \"B\".' Chọn đại từ quan hệ phù hợp.", "valid_answers": ["whose"]},
                {"question_number": 4, "prompt": "'Have you seen Jason Green's latest film?' 'Is that the one in _______ joins the FBI?' Chọn đại từ quan hệ phù hợp.", "valid_answers": ["which he"]},
                {"question_number": 5, "prompt": "'Why do you like Tania so much?' 'Well, she's one of the few people to ____ I can really talk.' Chọn đại từ quan hệ phù hợp.", "valid_answers": ["whom"]},
                {"question_number": 6, "prompt": "'Why don't we go to Lionel's for dinner tonight?' 'Is that the new restaurant _____ has just opened on the other side of town?' Chọn đại từ quan hệ phù hợp.", "valid_answers": ["which"]},
                {"question_number": 7, "prompt": "'Could you lend me some money?' 'I'd like you to give me one good reason ___ I should.' Chọn đại từ quan hệ phù hợp.", "valid_answers": ["why"]},
                {"question_number": 8, "prompt": "'What do you want to do this summer?' 'I think we should go somewhere _____ there's plenty of sun and sand.' Chọn đại từ quan hệ phù hợp.", "valid_answers": ["where"]}
            ]
        },
        {
            "section": "G",
            "title": "Circle the words in bold which are not necessary",
            "type": "multiple_choice",
            "rubric": "Circle the words in bold which are not necessary.",
            "questions": [
                {"question_number": 1, "prompt": "Trong câu 'The number of options (1) that are available to us with (2) which to fill our leisure time is increasing all the time.', từ nào có thể bỏ? Chọn đáp án đúng:", "valid_answers": ["Không có từ nào thừa; cả (1) và (2) đều cần thiết"]},
                {"question_number": 2, "prompt": "Trong câu 'While previous generations, who lived before the electronic age, had musical instruments...', từ 'who' có thể bỏ không?", "valid_answers": ["Không thể bỏ"]},
                {"question_number": 3, "prompt": "Trong câu '...had musical instruments and card games that they played to pass the time...', từ 'that' có thể bỏ không?", "valid_answers": ["Có thể bỏ"]},
                {"question_number": 4, "prompt": "Trong câu 'Although parents whose teenagers spend a lot of time on these activities...', từ 'whose' có thể bỏ không?", "valid_answers": ["Không thể bỏ"]},
                {"question_number": 5, "prompt": "Trong câu '...might worry about the effect which it is having on them...', từ nào có thể bỏ?", "valid_answers": ["which", "Có thể bỏ"]},
                {"question_number": 6, "prompt": "Trong câu '...they provide harmless fun, which is becoming more important...', từ 'which' có thể bỏ không?", "valid_answers": ["Không thể bỏ"]},
                {"question_number": 7, "prompt": "Trong câu 'The television programmes which we watch...', từ 'which' có thể bỏ không?", "valid_answers": ["Có thể bỏ"]},
                {"question_number": 8, "prompt": "Trong câu '...and the computer games that we play...', từ 'that' có thể bỏ không?", "valid_answers": ["Có thể bỏ"]},
                {"question_number": 9, "prompt": "Trong câu '...there will always be people to whom they seem a complete waste of time...', từ 'whom' có thể bỏ không?", "valid_answers": ["Không thể bỏ"]},
                {"question_number": 10, "prompt": "Trong câu '...the effect that they have on society...', từ 'that' có thể bỏ không?", "valid_answers": ["Có thể bỏ"]},
                {"question_number": 11, "prompt": "Trong câu 'Entertainment is something which we all need...', từ 'which' có thể bỏ không?", "valid_answers": ["Có thể bỏ"]},
                {"question_number": 12, "prompt": "Trong câu '...there will always be someone who is willing to provide it.', từ 'who' có thể bỏ không?", "valid_answers": ["Không thể bỏ"]}
            ]
        },
        {
            "section": "H",
            "title": "Circle the correct word or phrase",
            "type": "multiple_choice",
            "rubric": "Circle the correct word or phrase.",
            "questions": [
                {"question_number": 1, "prompt": "Before meeting / met Harriet, I never knew what real love was.", "valid_answers": ["meeting"]},
                {"question_number": 2, "prompt": "I'm sure that after passing / passed your exam, you'll feel a lot better.", "valid_answers": ["passing"]},
                {"question_number": 3, "prompt": "Having finishing / finished the letter, Peter printed it out.", "valid_answers": ["finished"]},
                {"question_number": 4, "prompt": "Looking / Looked through the window, I saw a strange man at the door.", "valid_answers": ["Looking"]},
                {"question_number": 5, "prompt": "I cooked dinner and, doing / having done that, I sat down to watch TV.", "valid_answers": ["having done"]},
                {"question_number": 6, "prompt": "Hearing / Heard a noise outside, Janice went to investigate.", "valid_answers": ["Hearing"]},
                {"question_number": 7, "prompt": "Having lost / Losing my notes, I couldn't revise properly for the test.", "valid_answers": ["Having lost"]},
                {"question_number": 8, "prompt": "Having been / Being quite intelligent, Matt hopes to get into a good university.", "valid_answers": ["Being"]},
                {"question_number": 9, "prompt": "Having missed / Missing the start of the film, I decided not to bother watching the rest of it.", "valid_answers": ["Having missed"]},
                {"question_number": 10, "prompt": "After making / made her bed, Cherie had a shower.", "valid_answers": ["making"]}
            ]
        },
        {
            "section": "I",
            "title": "Complete the sentences so that the meaning remains the same",
            "type": "fill_in_the_blank",
            "rubric": "Complete the sentences so that the meaning remains the same.",
            "questions": [
                {"question_number": 1, "prompt": "Viết lại bắt đầu bằng cụm 'Waiting' rồi gõ lại CẢ câu mới. Câu gốc: I suddenly remembered where I'd left my keys when I was waiting for the bus.", "valid_answers": ["Waiting for the bus, I suddenly remembered where I'd left my keys."]},
                {"question_number": 2, "prompt": "Viết lại bắt đầu bằng cụm 'Trying' rồi gõ lại CẢ câu mới. Câu gốc: I slipped because I was trying to run in the rain.", "valid_answers": ["Trying to run in the rain, I slipped."]},
                {"question_number": 3, "prompt": "Viết lại bắt đầu bằng cụm 'Seeing' rồi gõ lại CẢ câu mới. Câu gốc: I felt quite sorry for Tim when I saw him cry.", "valid_answers": ["Seeing him cry, I felt quite sorry for Tim.", "Seeing Tim cry, I felt quite sorry for him."]},
                {"question_number": 4, "prompt": "Viết lại bắt đầu bằng cụm 'Knowing' rồi gõ lại CẢ câu mới. Câu gốc: John was depressed because he knew he was going to fail the exam.", "valid_answers": ["Knowing he was going to fail the exam, John was depressed.", "Knowing that he was going to fail the exam, John was depressed."]},
                {"question_number": 5, "prompt": "Viết lại bắt đầu bằng cụm 'Being' rồi gõ lại CẢ câu mới. Câu gốc: The reason I'm quite good at basketball is that I'm quite tall.", "valid_answers": ["Being quite tall, I'm quite good at basketball."]},
                {"question_number": 6, "prompt": "Viết lại bắt đầu bằng cụm 'Not' rồi gõ lại CẢ câu mới. Câu gốc: Georgia didn't know any Japanese so she used a phrase book when she was there.", "valid_answers": ["Not knowing any Japanese, Georgia used a phrase book when she was there."]},
                {"question_number": 7, "prompt": "Viết lại bắt đầu bằng cụm 'Having' rồi gõ lại CẢ câu mới. Câu gốc: Ed can afford three holidays abroad each year because he has a lot of money.", "valid_answers": ["Having a lot of money, Ed can afford three holidays abroad each year.", "Having a lot of money, Ed can afford three holidays abroad every year."]},
                {"question_number": 8, "prompt": "Viết lại bắt đầu bằng cụm 'Realising' rồi gõ lại CẢ câu mới. Câu gốc: Maria began to worry when she realised she was lost.", "valid_answers": ["Realising she was lost, Maria began to worry.", "Realising that she was lost, Maria began to worry."]}
            ]
        },
        {
            "section": "J",
            "title": "Tick (✓) the correct sentences. If a sentence is incorrect, rewrite it correctly",
            "type": "fill_in_the_blank",
            "rubric": "Tick (✓) the correct sentences. If a sentence is incorrect, rewrite it correctly.",
            "questions": [
                {"question_number": 1, "prompt": "Câu sau đúng hay sai? Nếu sai, hãy sửa và gõ lại CẢ câu đã sửa; nếu câu đúng thì gõ ✓ (hoặc 'correct'). Looking through the window, a plane was passing overhead.", "valid_answers": ["Looking through the window, I saw a plane passing overhead.", "As I was looking through the window, I saw a plane passing overhead.", "As I was looking through the window, a plane was passing overhead."]},
                {"question_number": 2, "prompt": "Câu sau đúng hay sai? Nếu sai, hãy sửa và gõ lại CẢ câu đã sửa; nếu câu đúng thì gõ ✓ (hoặc 'correct'). Realising that it was late, I ran all the way home.", "valid_answers": ["✓", "correct"]},
                {"question_number": 3, "prompt": "Câu sau đúng hay sai? Nếu sai, hãy sửa và gõ lại CẢ câu đã sửa; nếu câu đúng thì gõ ✓ (hoặc 'correct'). Having examined me, I was given a prescription by the doctor.", "valid_answers": ["Having examined me, the doctor gave me a prescription.", "As the doctor had examined me, he gave me a prescription.", "The doctor examined me and gave me a prescription."]},
                {"question_number": 4, "prompt": "Câu sau đúng hay sai? Nếu sai, hãy sửa và gõ lại CẢ câu đã sửa; nếu câu đúng thì gõ ✓ (hoặc 'correct'). Turning on the television, the newsreader said there had been an explosion.", "valid_answers": ["Turning on the television, I heard the newsreader say there had been an explosion.", "As I turned on the television, I heard the newsreader say there had been an explosion.", "As I turned on the television, the newsreader said there had been an explosion."]},
                {"question_number": 5, "prompt": "Câu sau đúng hay sai? Nếu sai, hãy sửa và gõ lại CẢ câu đã sửa; nếu câu đúng thì gõ ✓ (hoặc 'correct'). Dropping the shopping bags on the kitchen floor, Mrs Moorcroft sighed and sat down heavily.", "valid_answers": ["✓", "correct"]},
                {"question_number": 6, "prompt": "Câu sau đúng hay sai? Nếu sai, hãy sửa và gõ lại CẢ câu đã sửa; nếu câu đúng thì gõ ✓ (hoặc 'correct'). Having practised the piano, I decided to call one of my friends.", "valid_answers": ["✓", "correct"]}
            ]
        },
        {
            "section": "K",
            "title": "If a line is correct, put a tick (✓). If there is an extra word in a line, write it (Easy Money)",
            "type": "multiple_choice",
            "rubric": "If a line is correct, put a tick (✓) next to the number. If there is an extra word in a line, write it next to the number.",
            "questions": [
                {"question_number": 1, "prompt": "Tìm từ thừa trong câu sau (nếu câu đúng, ghi ✓): Hello, viewers, and welcome to Easy Money, the game show who you voted the best on TV!", "valid_answers": ["who"]},
                {"question_number": 2, "prompt": "Tìm từ thừa trong câu sau (nếu câu đúng, ghi ✓): Now, remember yesterday when our current champion, Pat Barber, having been won ten thousand euros, decided to carry on?", "valid_answers": ["been"]},
                {"question_number": 3, "prompt": "Tìm từ thừa trong câu sau (nếu câu đúng, ghi ✓): Well, she's here tonight and she's going for the star prize, which it is a brand new sports car!", "valid_answers": ["it"]},
                {"question_number": 4, "prompt": "Tìm từ thừa trong câu sau (nếu câu đúng, ghi ✓): That's right. Having got her this far, if Pat can answer three more questions correctly, then she could be driving home in this car, ladies and gentlemen.", "valid_answers": ["✓", "correct"]},
                {"question_number": 5, "prompt": "Tìm từ thừa trong câu sau (nếu câu đúng, ghi ✓): Having not seen the programme before, you will know just how difficult which it can be.", "valid_answers": ["which"]},
                {"question_number": 6, "prompt": "Tìm từ thừa trong câu sau (nếu câu đúng, ghi ✓): I know Pat's a little nervous, but I'm sure she'll be fine and there's one person for whom tonight is very special and that's Pat's husband, Frank, who he is sitting in the audience.", "valid_answers": ["he"]}
            ]
        }
    ]
}

batch6 = [u11, u12]
with open('scripts/batch6_ground_truth.json', 'w', encoding='utf-8') as f:
    json.dump(batch6, f, ensure_ascii=False, indent=2)

print("Batch 6 ground truth created successfully!")
print(f"Unit 11 sections: {len(u11['sections'])}, total questions: {sum(len(s['questions']) for s in u11['sections'])}")
print(f"Unit 12 sections: {len(u12['sections'])}, total questions: {sum(len(s['questions']) for s in u12['sections'])}")
