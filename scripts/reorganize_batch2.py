import json
import re
import sys

sys.stdout.reconfigure(encoding='utf-8')

# Read current curriculum
with open('src/data/grammar-curriculum.json', 'r', encoding='utf-8') as f:
    full_data = json.load(f)

des_b2 = next(b for b in full_data['books'] if b['id'] == 'destination-b2')
u3 = next(u for u in des_b2['units'] if u['id'] == 'des-b2-unit-3')
u4 = next(u for u in des_b2['units'] if u['id'] == 'des-b2-unit-4')

exs_u3 = u3['exercises']
exs_u4 = u4['exercises']

# ==============================================================================
# REORGANIZE UNIT 3 (Future time - Book Unit 5)
# ==============================================================================
u3_sections_def = [
    {
        "section": "A",
        "title": "A. Expressing the future",
        "rubric": "If a word or phrase in bold is correct, put a tick (✓). If it is incorrect, rewrite it correctly on the line, including all possibilities.",
        "wordBox": "",
        "items": [
            (53, ["correct", "✓", "The universe will continue to expand for billions of years."]),
            (58, ["You're going to", "you're going to", "Look out! You're going to hit the car in front!", "You're going to hit the car in front!"]),
            (54, ["correct", "✓", "I'll", "I will", "I'll do the washing-up tonight, if you like.", "I'm going to do the washing-up tonight, if you like."]),
            (10, ["correct", "✓", "Do you think that, in the future, people will live to be hundreds of years old?"]),
            (59, ["Shall", "Can", "Shall / Can", "Shall I", "Can I", "Shall I carry some of those bags for you?"]),
            (11, ["correct", "✓", "I'll", "I will", "I know! I'm going to have a barbecue on my birthday!", "I know! I'll have a barbecue on my birthday!"]),
            (60, ["Will you", "Would you", "Could you", "Can you", "Will", "Would", "Could", "Can", "Will you just hold this door open for me for a minute?"]),
            (61, ["we'll try", "we're going to try", "we're trying", "to try", "We've decided we're going to try that new restaurant", "We've decided we will try that new restaurant"]),
            (12, ["correct", "✓", "We're going to fly to Jamaica in the summer."]),
            (13, ["correct", "✓", "Shall we invite Tony and Tim round tonight?"]),
            (14, ["correct", "✓", "Are we going to invite Tony and Tim round tonight?"]),
            (62, ["Are you going to", "Are you going to go to", "Are you going to Jason's party next Saturday?", "Are you going to go to Jason's party next Saturday?"])
        ]
    },
    {
        "section": "B",
        "title": "B. Expressing the future",
        "rubric": "Circle the correct word or phrase. If both options are correct, circle both.",
        "wordBox": "",
        "items": [
            (0, ["aren't", "We aren't", "We're not", "We aren't / We're not"]),
            (1, ["I'm going to do"]),
            (2, ["is going to sing / is singing", "is going to sing", "is singing", "sing"]),
            (3, ["going to buy", "I'm going to buy"]),
            (4, ["going to be / being", "going to be", "being", "is going to be", "is being"]),
            (5, ["Does / Will", "Does", "Will"]),
            (6, ["Are they going to broadcast / Will they broadcast", "Are they going to broadcast", "Will they broadcast", "Will"]),
            (7, ["Are they broadcasting", "Do they broadcast"]),
            (8, ["leaves", "is leaving"]),
            (9, ["Does the restaurant open / Is the restaurant opening", "Does the restaurant open", "Is the restaurant opening", "Will"])
        ]
    },
    {
        "section": "C",
        "title": "C. Expressing the future",
        "rubric": "Write a word or short phrase in each gap.",
        "wordBox": "",
        "items": [
            (55, ["have been"]),
            (15, ["be"]),
            (56, ["won't be", "will not be", "will not / won't be"]),
            (16, ["be"]),
            (57, ["have been", "studying", "have been studying"])
        ]
    },
    {
        "section": "D",
        "title": "D. Future perfect simple and continuous",
        "rubric": "Complete using the future perfect simple or future perfect continuous of the verbs in brackets.",
        "wordBox": "",
        "items": [
            (63, ["will have cooked", "I will have cooked", "I'll have cooked"]),
            (64, ["will have been waiting", "I will have been waiting", "I'll have been waiting"]),
            (65, ["will have been swimming", "I will have been swimming", "I'll have been swimming"]),
            (66, ["won't have finished", "will not have finished"]),
            (67, ["Jan will have been talking", "will have been talking"]),
            (68, ["won't have been climbing", "will not have been climbing"]),
            (69, ["'ll probably have passed", "will probably have passed", "probably have passed"]),
            (70, ["Will you have done", "will you have done"]),
            (71, ["Elaine will have been working", "will have been working"]),
            (72, ["probably won't have left", "will probably not have left", "won't have left"])
        ]
    },
    {
        "section": "E",
        "title": "E. Time clauses",
        "rubric": "Complete each second sentence using the word given, so that it has a similar meaning to the first sentence. Write between two and five words in each gap.",
        "wordBox": "",
        "items": [
            (73, ["when we've got home", "once we've got home", "after we've got home", "when we have got home", "after we have got home", "when / once / after we've got home", "We'll have something to eat after we've got home.", "We'll have something to eat after we have got home.", "We'll have something to eat once we've got home.", "We'll have something to eat when we've got home."]),
            (74, ["as soon as I finish", "as soon as I've finished", "as soon as I have finished", "I'll tell you your results as soon as I've finished marking the exams.", "I'll tell you your results as soon as I have finished marking the exams.", "I'll tell you your results as soon as I finish marking the exams."]),
            (75, ["while you travel", "while you're travelling", "while you are travelling", "while you travel / you're travelling", "Remember to wear lots of sunscreen while you're travelling across the Sahara next week!", "Remember to wear lots of sunscreen while you are travelling across the Sahara next week!", "Remember to wear lots of sunscreen while you travel across the Sahara next week!"]),
            (76, ["before they show Titan", "before they have shown Titan", "before they've shown Titan", "before they show / have shown Titan", "They won't release the DVD before they've shown Titan at the cinema.", "They won't release the DVD before they have shown Titan at the cinema.", "They won't release the DVD before they show Titan at the cinema."]),
            (77, ["I will be taking", "I'll be taking", "I will / 'll be taking", "At ten past ten tomorrow I'll be taking my science exam.", "At ten past ten tomorrow I will be taking my science exam."]),
            (78, ["after we have watched", "after we've watched", "once we've watched", "when we've watched", "after we have / we've watched", "Let's have supper after we've watched the space documentary.", "Let's have supper after we have watched the space documentary.", "Let's have supper once we've watched the space documentary.", "Let's have supper when we've watched the space documentary."]),
            (79, ["I will have sent out", "I'll have sent out", "I will / I'll have sent out", "By lunchtime, I'll have sent out all the invitations.", "By lunchtime, I will have sent out all the invitations."]),
            (80, ["until you do", "until you have done", "until you've done", "until you do / have done", "I won't give you a test until you've done some revision.", "I won't give you a test until you have done some revision.", "I won't give you a test until you do some revision."]),
            (81, ["by the time", "by the time you visit us", "We'll have moved into our new house by the time you visit us.", "We will have moved into our new house by the time you visit us."]),
            (82, ["once we have", "once we've", "once we've / we have", "once we've got some more information", "once we have got some more information", "Let's make a decision once we've got some more information.", "Let's make a decision once we have got some more information."])
        ]
    },
    {
        "section": "F",
        "title": "F. Questions and answers (Isles of Scilly Day Trip)",
        "rubric": "Read the information and write a question for each answer given.",
        "wordBox": "",
        "items": [
            (83, ["What will the coach driver be doing between 5.30 and 8 am?", "What will the coach driver be doing at 6.30 am?", "What will the coach driver be doing at 7.30 am?", "Who will be driving the coach to Penzance?"]),
            (84, ["When will the coach arrive in Penzance?", "What time will the coach arrive in Penzance?", "When / What time will the coach arrive in Penzance?"]),
            (85, ["When will Scillonian III set sail?", "When will the ferry set sail?", "What time will Scillonian III set sail?", "What time will the ferry set sail?", "When is the ferry going to set sail?", "What time is the ferry going to set sail?", "When / What time will Scillonian III / the ferry going to set sail?"]),
            (86, ["How long will Scillonian III have been sailing for at 11.25 am?", "How long will the ferry have been sailing for at 11.25 am?", "How long will the ferry have been sailing by 12 noon?"]),
            (87, ["What will the ferry passengers have done at 12 o'clock?", "What will the tourists have done at 12 o'clock?", "What will the day trippers have done at 12 o'clock?", "What will the ferry passengers have done just after 12 o'clock?", "Where will they have just arrived?"]),
            (88, ["What will they be doing between 12 o'clock and 1.30 pm?", "What will they be doing at 12.30 pm?", "What will they be doing at 1 pm?", "What will they be doing between 12 and 1.30 pm?"]),
            (89, ["What will they be doing between 1.30 and 2.30 pm?", "What will they be doing at 2 pm?"]),
            (90, ["When will the tourists who went swimming be leaving the beach?", "What time will the tourists who went swimming be leaving the beach?", "What time will they be leaving the beach?", "When will they be leaving the beach?"]),
            (91, ["What will the others have just finished?", "What will they have just finished by 4 pm?"]),
            (92, ["When is Scillonian III leaving?", "When is the ferry leaving?", "What time is Scillonian III leaving?", "What time is the ferry leaving?", "When / What time is Scillonian III / the ferry leaving?"]),
            (93, ["When do they get back to Plymouth?", "What time do they get back to Plymouth?", "When do they get back?", "What time do they get back?", "When / What time do they get back to Plymouth?"])
        ]
    },
    {
        "section": "G",
        "title": "G. Prepositions of time",
        "rubric": "Write on, in or at in each gap.",
        "wordBox": "on • in • at",
        "items": [
            (17, ["in"]),
            (18, ["on"]),
            (19, ["in"]),
            (20, ["on"]),
            (21, ["at"]),
            (22, ["in"]),
            (23, ["in"]),
            (24, ["at", "in", "at/in", "at / in"]),
            (25, ["in"]),
            (26, ["on"]),
            (27, ["on"]),
            (94, ["at", "in", "at / in", "at/in", "at night in the summer", "It's difficult to sleep at night in the summer because of the heat."])
        ]
    },
    {
        "section": "H",
        "title": "H. Prepositions of place",
        "rubric": "Each of the words in bold is incorrect. Rewrite them correctly.",
        "wordBox": "",
        "items": [
            (28, ["to"]),
            (29, ["at"]),
            (30, ["on"]),
            (31, ["in"]),
            (32, ["on"]),
            (33, ["in"]),
            (34, ["of", "towards"]),
            (35, ["to", "towards"]),
            (36, ["at", "on", "at/on", "at / on"]),
            (37, ["at"]),
            (38, ["at"]),
            (39, ["to"])
        ]
    },
    {
        "section": "I",
        "title": "I. Cloze (Defining the Age)",
        "rubric": "Write one word in each gap.",
        "wordBox": "",
        "items": [
            (40, ["after", "when", "once", "after/when/once"]),
            (41, ["have"]),
            (42, ["in", "In"]),
            (43, ["to"]),
            (44, ["will"]),
            (45, ["by", "By"]),
            (46, ["have"]),
            (47, ["be"]),
            (48, ["been"]),
            (49, ["at"]),
            (50, ["in"]),
            (51, ["will", "may", "might", "could", "will/may/might/could"]),
            (52, ["at"])
        ]
    }
]

# Reassemble Unit 3
new_u3_exercises = []
for sec_info in u3_sections_def:
    sec = sec_info["section"]
    sec_title = sec_info["title"]
    sec_rubric = sec_info["rubric"]
    sec_wb = sec_info.get("wordBox", "")
    for q_num, (orig_idx, ans_list) in enumerate(sec_info["items"], 1):
        ex = dict(exs_u3[orig_idx])
        ex["section"] = sec
        ex["sectionTitle"] = sec_title
        ex["sectionRubric"] = sec_rubric
        ex["sectionQuestionNumber"] = q_num
        if sec_wb:
            ex["wordBox"] = sec_wb
        ex["correctAnswer"] = " | ".join(ans_list)
        new_u3_exercises.append(ex)

u3['exercises'] = new_u3_exercises

# ==============================================================================
# REORGANIZE UNIT 4 (Articles & Nouns - Book Unit 7)
# ==============================================================================
u4_sections_def = [
    {
        "section": "A",
        "title": "A. Articles",
        "rubric": "Circle the correct word or phrase.",
        "wordBox": "",
        "items": [
            (0, ["the evening"]),
            (1, ["cricket"]),
            (2, ["the bus", "a bus"]),
            (3, ["a headache"]),
            (4, ["prison"]),
            (5, ["a waiter"]),
            (6, ["a taxi"]),
            (7, ["music"]),
            (8, ["chemistry"]),
            (9, ["in the 1920s"])
        ]
    },
    {
        "section": "B",
        "title": "B. Articles",
        "rubric": "Choose the correct answer. If no word is needed, choose 'D'.",
        "wordBox": "",
        "items": [
            (10, ["a"]),
            (11, ["the"]),
            (12, ["no word", "-", "—"]),
            (13, ["a"]),
            (14, ["the"]),
            (15, ["an"]),
            (16, ["a"]),
            (17, ["the"]),
            (18, ["no word", "-", "—"]),
            (19, ["no word", "-", "—"])
        ]
    },
    {
        "section": "C",
        "title": "C. Articles: Being in the news",
        "rubric": "Circle the extra word in each line.",
        "wordBox": "",
        "items": [
            (40, ["The"]),
            (41, ["a"]),
            (42, ["an"]),
            (43, ["the"]),
            (44, ["a"]),
            (45, ["the"]),
            (46, ["a"]),
            (47, ["the"]),
            (48, ["an"]),
            (49, ["the"])
        ]
    },
    {
        "section": "D",
        "title": "D. Subject-verb agreement",
        "rubric": "Complete using the correct form of the verb in brackets.",
        "wordBox": "",
        "items": [
            (50, ["are", "were", "are/were"]),
            (51, ["was"]),
            (52, ["are", "were", "are/were"]),
            (53, ["takes"]),
            (54, ["looks"]),
            (74, ["was not", "wasn't", "was not / wasn't"]),
            (55, ["is"])
        ]
    },
    {
        "section": "E",
        "title": "E. Error correction (News & UFO passage)",
        "rubric": "Find ten mistakes in this passage and correct them.",
        "wordBox": "",
        "items": [
            (56, ["information", "some", "an/some"]),
            (57, ["glass", "glasses/glass"]),
            (58, ["Eyewitnesses"]),
            (59, ["were", "was/were"]),
            (60, ["hair", "hairs/hair"]),
            (61, ["was", "was/were"]),
            (62, ["jeans", "ajean/jeans"]),
            (71, ["advice is", "is", "are/is"]),
            (72, ["should you", "must you", "will you", "can you"]),
            (73, ["some important news", "important news", "We interrupt your usual schedule to bring you some important news."])
        ]
    },
    {
        "section": "F",
        "title": "F. Sentence transformations",
        "rubric": "Complete each second sentence using the word given, so that it has a similar meaning to the first sentence. Write between two and five words in each gap.",
        "wordBox": "",
        "items": [
            (75, ["were only a few", "There were only a few people at the party."]),
            (76, ["gave the police a description", "The witness gave the police a description of the mugger.", "The witness gave a description of the mugger."]),
            (77, ["is only a little", "is not a lot of", "is only a little / is not a lot of", "There is only a little sugar left.", "There is not a lot of sugar left."]),
            (78, ["joining the fire brigade", "I am thinking of joining the fire brigade when I leave school."]),
            (79, ["was shocking and we", "was so shocking that we", "was so shocking we", "The news was so shocking we didn't know what to do.", "The news was so shocking that we didn't know what to do.", "The news was shocking and we didn't know what to do."]),
            (80, ["are only a few", "There are only a few good films out at the moment."]),
            (81, ["only ate a little", "ate only a little", "I only ate a little dessert because I'm on a diet.", "I ate only a little dessert because I'm on a diet."]),
            (82, ["a lot of hats", "What a lot of hats you have!"])
        ]
    },
    {
        "section": "G",
        "title": "G. Quantifiers",
        "rubric": "Match to make sentences.",
        "wordBox": "",
        "items": [
            (20, ["I'm quite busy so I've got very little time to talk to you now.", "I'm quite busy so I've got very little time now to talk to you."]),
            (21, ["Happily, we have had very few complaints from hotel guests recently.", "Happily, we have had very few complaints recently from hotel guests."]),
            (22, ["My dad just got a good job so we have a little money for luxuries."]),
            (23, ["Pollution is improving now that a few people recycle their rubbish."]),
            (24, ["My mum has lost her job so we have little money for luxuries."]),
            (25, ["My lesson's been cancelled so I've got a little time to talk to you now.", "My lesson's been cancelled so I've got a little time now to talk to you."]),
            (26, ["It's a shame that few people recycle their rubbish."]),
            (27, ["Unfortunately, we have had a few complaints from hotel guests recently.", "Unfortunately, we have had a few complaints recently from hotel guests."])
        ]
    },
    {
        "section": "H",
        "title": "H. Quantifiers (few, a few, little, a little)",
        "rubric": "Choose the correct answer.",
        "wordBox": "",
        "items": [
            (28, ["a little"]),
            (29, ["a few"]),
            (30, ["a little"]),
            (31, ["a little"]),
            (32, ["few"]),
            (33, ["a little"]),
            (34, ["little"]),
            (35, ["a few"]),
            (36, ["a little"]),
            (37, ["few"]),
            (38, ["a few"]),
            (39, ["little"])
        ]
    },
    {
        "section": "I",
        "title": "I. Articles (Sandy & Ray phone call)",
        "rubric": "Write an article in each gap where necessary. If an article is not necessary, write a dash (-).",
        "wordBox": "",
        "items": [
            (83, ["-", "—", "no word"]),
            (84, ["a", "the", "a / the"]),
            (85, ["-", "—", "no word"]),
            (86, ["-", "—", "no word"]),
            (87, ["-", "—", "no word"]),
            (88, ["-", "—", "no word"]),
            (89, ["an", "-", "—", "an / —"]),
            (90, ["a", "the", "a / the"]),
            (91, ["an", "the", "an / the"]),
            (92, ["-", "—", "no word"])
        ]
    },
    {
        "section": "J",
        "title": "J. Articles (Cloze & Rewrite)",
        "rubric": "Rewrite the sentences correctly, adding articles where necessary.",
        "wordBox": "",
        "items": [
            (63, ["the"]),
            (64, ["the"]),
            (65, ["the"]),
            (66, ["the"]),
            (67, ["the"]),
            (68, ["the"]),
            (69, ["the"]),
            (70, ["the"]),
            (93, ["We went to the theatre last night and saw a great play, although some of the acting was a bit poor."]),
            (94, ["Give me a ring tomorrow before I go to work and we'll arrange to meet at the office."]),
            (95, ["They said on the news on the radio that Mount Vesuvius, the volcano that destroyed Pompeii, could erupt again."]),
            (96, ["Very few people in the 19th century went to school or university and most started work at a very young age."]),
            (97, ["I have a little free time since I gave up karate, so I'm thinking of trying a new hobby, like learning a musical instrument."])
        ]
    }
]

# Reassemble Unit 4
new_u4_exercises = []
for sec_info in u4_sections_def:
    sec = sec_info["section"]
    sec_title = sec_info["title"]
    sec_rubric = sec_info["rubric"]
    sec_wb = sec_info.get("wordBox", "")
    for q_num, (orig_idx, ans_list) in enumerate(sec_info["items"], 1):
        ex = dict(exs_u4[orig_idx])
        ex["section"] = sec
        ex["sectionTitle"] = sec_title
        ex["sectionRubric"] = sec_rubric
        ex["sectionQuestionNumber"] = q_num
        if sec_wb:
            ex["wordBox"] = sec_wb
        ex["correctAnswer"] = " | ".join(ans_list)
        new_u4_exercises.append(ex)

u4['exercises'] = new_u4_exercises

# Save curriculum
with open('src/data/grammar-curriculum.json', 'w', encoding='utf-8') as f:
    json.dump(full_data, f, ensure_ascii=False, indent=2)
print("Saved src/data/grammar-curriculum.json successfully!")

# Build Ground Truth
with open('ground_truth_keys.json', 'r', encoding='utf-8') as f:
    gt_data = json.load(f)

# Helper for ground truth valid answers
def clean_variants(ans_list):
    res = set()
    for a in ans_list:
        res.add(a.strip())
        if a.endswith('.'):
            res.add(a[:-1].strip())
    return sorted(list(res))

# Unit 3 GT
u3_gt_sections = []
for sec_info in u3_sections_def:
    sec = sec_info["section"]
    sec_qs = []
    for q_num, (orig_idx, ans_list) in enumerate(sec_info["items"], 1):
        sec_qs.append({
            "question_number": q_num,
            "raw_answer": " / ".join(ans_list[:2]),
            "valid_answers": clean_variants(ans_list)
        })
    u3_gt_sections.append({
        "section": sec,
        "type": "multiple_choice",
        "questions": sec_qs
    })

u3_gt_unit = {
    "unit": 3,
    "title": "Thời tương lai, mệnh đề thời gian, giới từ thời gian và nơi chốn",
    "sections": u3_gt_sections
}

# Unit 4 GT
u4_gt_sections = []
for sec_info in u4_sections_def:
    sec = sec_info["section"]
    sec_qs = []
    for q_num, (orig_idx, ans_list) in enumerate(sec_info["items"], 1):
        sec_qs.append({
            "question_number": q_num,
            "raw_answer": " / ".join(ans_list[:2]),
            "valid_answers": clean_variants(ans_list)
        })
    u4_gt_sections.append({
        "section": sec,
        "type": "multiple_choice",
        "questions": sec_qs
    })

u4_gt_unit = {
    "unit": 4,
    "title": "Mạo từ, danh từ đếm được/không đếm được, lượng từ",
    "sections": u4_gt_sections
}

existing_units = [u for u in gt_data.get("units", []) if u.get("unit") not in [3, 4]]
existing_units.append(u3_gt_unit)
existing_units.append(u4_gt_unit)
existing_units.sort(key=lambda u: u.get("unit", 0))

gt_data["units"] = existing_units

with open('ground_truth_keys.json', 'w', encoding='utf-8') as f:
    json.dump(gt_data, f, ensure_ascii=False, indent=2)

print(f"ground_truth_keys.json updated! Total units: {len(existing_units)}")
