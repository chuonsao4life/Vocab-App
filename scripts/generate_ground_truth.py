import json
from test_expander import expand_raw_answer, normalize_apostrophes

ground_truth = {
    "units": [
        {
            "unit": 1,
            "title": "Present time: present simple, present continuous, present perfect simple, present perfect continuous, stative verbs",
            "sections": [
                {
                    "section": "A",
                    "type": "fill_in_the_blank",
                    "questions": [
                        {"question_number": 1, "raw_answer": "usually goes", "valid_answers": expand_raw_answer("usually goes")},
                        {"question_number": 2, "raw_answer": "is talking", "valid_answers": expand_raw_answer("is talking")},
                        {"question_number": 3, "raw_answer": "aren't eating", "valid_answers": expand_raw_answer("aren't eating")},
                        {"question_number": 4, "raw_answer": "Is air travel getting", "valid_answers": expand_raw_answer("Is air travel getting")},
                        {"question_number": 5, "raw_answer": "calls", "valid_answers": expand_raw_answer("calls")},
                        {"question_number": 6, "raw_answer": "do babysitters generally earn", "valid_answers": expand_raw_answer("do babysitters generally earn")},
                        {"question_number": 7, "raw_answer": "You're always coming", "valid_answers": expand_raw_answer("You're always coming")},
                        {"question_number": 8, "raw_answer": "I don't go/I always try", "valid_answers": expand_raw_answer("I don't go / I always try")},
                        {"question_number": 9, "raw_answer": "does stop", "valid_answers": expand_raw_answer("does stop")},
                        {"question_number": 10, "raw_answer": "takes", "valid_answers": expand_raw_answer("takes")}
                    ]
                },
                {
                    "section": "B",
                    "type": "fill_in_the_blank",
                    "questions": [
                        {"question_number": 1, "raw_answer": "often gets up", "valid_answers": expand_raw_answer("often gets up")},
                        {"question_number": 2, "raw_answer": "Do you speak", "valid_answers": expand_raw_answer("Do you speak")},
                        {"question_number": 3, "raw_answer": "I've already bought", "valid_answers": expand_raw_answer("I've already bought")},
                        {"question_number": 4, "raw_answer": "I've ever had", "valid_answers": expand_raw_answer("I've ever had")},
                        {"question_number": 5, "raw_answer": "works/does work", "valid_answers": expand_raw_answer("works/does work")},
                        {"question_number": 6, "raw_answer": "has never eaten", "valid_answers": expand_raw_answer("has never eaten")},
                        {"question_number": 7, "raw_answer": "Sean has/Sean's already booked", "valid_answers": expand_raw_answer("Sean has/Sean's already booked")},
                        {"question_number": 8, "raw_answer": "Does Melanie need", "valid_answers": expand_raw_answer("Does Melanie need")}
                    ]
                },
                {
                    "section": "C",
                    "type": "fill_in_the_blank",
                    "questions": [
                        {"question_number": 1, "raw_answer": "I've ever eaten", "valid_answers": expand_raw_answer("I've ever eaten")},
                        {"question_number": 2, "raw_answer": "hasn't seen", "valid_answers": expand_raw_answer("hasn't seen")},
                        {"question_number": 3, "raw_answer": "have gone", "valid_answers": expand_raw_answer("have gone")},
                        {"question_number": 4, "raw_answer": "has been writing", "valid_answers": expand_raw_answer("has been writing")},
                        {"question_number": 5, "raw_answer": "Have you ever met", "valid_answers": expand_raw_answer("Have you ever met")},
                        {"question_number": 6, "raw_answer": "I've been trying", "valid_answers": expand_raw_answer("I've been trying")},
                        {"question_number": 7, "raw_answer": "I haven't finished", "valid_answers": expand_raw_answer("I haven't finished")},
                        {"question_number": 8, "raw_answer": "Have you already decided", "valid_answers": expand_raw_answer("Have you already decided")},
                        {"question_number": 9, "raw_answer": "We've lived/been living", "valid_answers": expand_raw_answer("We've lived/been living")},
                        {"question_number": 10, "raw_answer": "I've never heard", "valid_answers": expand_raw_answer("I've never heard")}
                    ]
                },
                {
                    "section": "D",
                    "type": "fill_in_the_blank",
                    "questions": [
                        {"question_number": 1, "raw_answer": "ever", "valid_answers": expand_raw_answer("ever")},
                        {"question_number": 2, "raw_answer": "yet", "valid_answers": expand_raw_answer("yet")},
                        {"question_number": 3, "raw_answer": "since", "valid_answers": expand_raw_answer("since")},
                        {"question_number": 4, "raw_answer": "for", "valid_answers": expand_raw_answer("for")},
                        {"question_number": 5, "raw_answer": "so", "valid_answers": expand_raw_answer("so / so far")},
                        {"question_number": 6, "raw_answer": "rarely", "valid_answers": expand_raw_answer("rarely")},
                        {"question_number": 7, "raw_answer": "just", "valid_answers": expand_raw_answer("just")},
                        {"question_number": 8, "raw_answer": "still", "valid_answers": expand_raw_answer("still")},
                        {"question_number": 9, "raw_answer": "before", "valid_answers": expand_raw_answer("before")},
                        {"question_number": 10, "raw_answer": "already", "valid_answers": expand_raw_answer("already")}
                    ]
                },
                {
                    "section": "E",
                    "type": "multiple_choice",
                    "questions": [
                        {"question_number": 1, "raw_answer": "B", "valid_answers": ["B"]},
                        {"question_number": 2, "raw_answer": "C", "valid_answers": ["C"]},
                        {"question_number": 3, "raw_answer": "C", "valid_answers": ["C"]},
                        {"question_number": 4, "raw_answer": "D", "valid_answers": ["D"]},
                        {"question_number": 5, "raw_answer": "A", "valid_answers": ["A"]},
                        {"question_number": 6, "raw_answer": "C", "valid_answers": ["C"]},
                        {"question_number": 7, "raw_answer": "A", "valid_answers": ["A"]},
                        {"question_number": 8, "raw_answer": "B", "valid_answers": ["B"]},
                        {"question_number": 9, "raw_answer": "A", "valid_answers": ["A"]},
                        {"question_number": 10, "raw_answer": "A", "valid_answers": ["A"]}
                    ]
                },
                {
                    "section": "F",
                    "type": "fill_in_the_blank",
                    "questions": [
                        {"question_number": 1, "raw_answer": "knows", "valid_answers": expand_raw_answer("knows")},
                        {"question_number": 2, "raw_answer": "is", "valid_answers": expand_raw_answer("is")},
                        {"question_number": 3, "raw_answer": "look", "valid_answers": expand_raw_answer("look")},
                        {"question_number": 4, "raw_answer": "see", "valid_answers": expand_raw_answer("see")},
                        {"question_number": 5, "raw_answer": "understand/know/see", "valid_answers": expand_raw_answer("understand/know/see")},
                        {"question_number": 6, "raw_answer": "include", "valid_answers": expand_raw_answer("include")},
                        {"question_number": 7, "raw_answer": "disagree", "valid_answers": expand_raw_answer("disagree")},
                        {"question_number": 8, "raw_answer": "seems", "valid_answers": expand_raw_answer("seems")},
                        {"question_number": 9, "raw_answer": "do", "valid_answers": expand_raw_answer("do")}
                    ]
                },
                {
                    "section": "G",
                    "type": "matching",
                    "questions": [
                        {"question_number": 1, "raw_answer": "B", "valid_answers": ["B"]},
                        {"question_number": 2, "raw_answer": "F", "valid_answers": ["F"]},
                        {"question_number": 3, "raw_answer": "D", "valid_answers": ["D"]},
                        {"question_number": 4, "raw_answer": "H", "valid_answers": ["H"]},
                        {"question_number": 5, "raw_answer": "A", "valid_answers": ["A"]},
                        {"question_number": 6, "raw_answer": "C", "valid_answers": ["C"]},
                        {"question_number": 7, "raw_answer": "E", "valid_answers": ["E"]},
                        {"question_number": 8, "raw_answer": "G", "valid_answers": ["G"]}
                    ]
                },
                {
                    "section": "H",
                    "type": "fill_in_the_blank",
                    "questions": [
                        {"question_number": 1, "raw_answer": "to", "valid_answers": ["to"]},
                        {"question_number": 2, "raw_answer": "going", "valid_answers": ["going"]},
                        {"question_number": 3, "raw_answer": "to", "valid_answers": ["to"]},
                        {"question_number": 4, "raw_answer": "been", "valid_answers": ["been"]},
                        {"question_number": 5, "raw_answer": "making", "valid_answers": ["making"]},
                        {"question_number": 6, "raw_answer": "are", "valid_answers": ["are"]},
                        {"question_number": 7, "raw_answer": "have", "valid_answers": ["have"]},
                        {"question_number": 8, "raw_answer": "am", "valid_answers": ["am"]},
                        {"question_number": 9, "raw_answer": "had", "valid_answers": ["had"]},
                        {"question_number": 10, "raw_answer": "is", "valid_answers": ["is"]}
                    ]
                },
                {
                    "section": "I",
                    "type": "fill_in_the_blank",
                    "questions": [
                        {"question_number": 1, "raw_answer": "been", "valid_answers": ["been"]},
                        {"question_number": 2, "raw_answer": "do/really", "valid_answers": expand_raw_answer("do/really")},
                        {"question_number": 3, "raw_answer": "got", "valid_answers": ["got", "had"]},
                        {"question_number": 4, "raw_answer": "being", "valid_answers": ["being"]},
                        {"question_number": 5, "raw_answer": "There", "valid_answers": ["There"]},
                        {"question_number": 6, "raw_answer": "are", "valid_answers": ["are"]},
                        {"question_number": 7, "raw_answer": "am", "valid_answers": ["am"]},
                        {"question_number": 8, "raw_answer": "looks/seems", "valid_answers": expand_raw_answer("looks/seems")},
                        {"question_number": 9, "raw_answer": "have", "valid_answers": ["have"]},
                        {"question_number": 10, "raw_answer": "think", "valid_answers": ["think"]},
                        {"question_number": 11, "raw_answer": "not", "valid_answers": ["not"]},
                        {"question_number": 12, "raw_answer": "ever", "valid_answers": ["ever"]}
                    ]
                },
                {
                    "section": "J",
                    "type": "key_word_transformation",
                    "questions": [
                        {"question_number": 1, "raw_answer": "much do the tickets cost / much are the tickets", "valid_answers": expand_raw_answer("much do the tickets cost / much are the tickets")},
                        {"question_number": 2, "raw_answer": "these trainers belong to", "valid_answers": expand_raw_answer("these trainers belong to")},
                        {"question_number": 3, "raw_answer": "does not/doesn't like", "valid_answers": expand_raw_answer("does not/doesn't like")},
                        {"question_number": 4, "raw_answer": "has only been", "valid_answers": expand_raw_answer("has only been")},
                        {"question_number": 5, "raw_answer": "have been here (for)", "valid_answers": expand_raw_answer("have been here (for)")},
                        {"question_number": 6, "raw_answer": "have been writing this for", "valid_answers": expand_raw_answer("have been writing this for")},
                        {"question_number": 7, "raw_answer": "time I have flown", "valid_answers": expand_raw_answer("time I have flown")},
                        {"question_number": 8, "raw_answer": "is having a bath", "valid_answers": expand_raw_answer("is having a bath")},
                        {"question_number": 9, "raw_answer": "does enjoy", "valid_answers": expand_raw_answer("does enjoy")}
                    ]
                }
            ]
        },
        {
            "unit": 2,
            "title": "Travel and transport: topic vocabulary, phrasal verbs, prepositional phrases, word formation, word patterns",
            "sections": [
                {
                    "section": "A",
                    "type": "multiple_choice",
                    "questions": [
                        {"question_number": 1, "raw_answer": "C", "valid_answers": ["C"]},
                        {"question_number": 2, "raw_answer": "D", "valid_answers": ["D"]},
                        {"question_number": 3, "raw_answer": "C", "valid_answers": ["C"]},
                        {"question_number": 4, "raw_answer": "A", "valid_answers": ["A"]},
                        {"question_number": 5, "raw_answer": "B", "valid_answers": ["B"]},
                        {"question_number": 6, "raw_answer": "C", "valid_answers": ["C"]},
                        {"question_number": 7, "raw_answer": "B", "valid_answers": ["B"]},
                        {"question_number": 8, "raw_answer": "D", "valid_answers": ["D"]},
                        {"question_number": 9, "raw_answer": "C", "valid_answers": ["C"]},
                        {"question_number": 10, "raw_answer": "D", "valid_answers": ["D"]},
                        {"question_number": 11, "raw_answer": "A", "valid_answers": ["A"]},
                        {"question_number": 12, "raw_answer": "B", "valid_answers": ["B"]}
                    ]
                },
                {
                    "section": "B",
                    "type": "fill_in_the_blank",
                    "questions": [
                        {"question_number": 1, "raw_answer": "world", "valid_answers": ["world"]},
                        {"question_number": 2, "raw_answer": "area", "valid_answers": ["area"]},
                        {"question_number": 3, "raw_answer": "guide", "valid_answers": ["guide"]},
                        {"question_number": 4, "raw_answer": "fare", "valid_answers": ["fare"]},
                        {"question_number": 5, "raw_answer": "voyage", "valid_answers": ["voyage"]},
                        {"question_number": 6, "raw_answer": "fee", "valid_answers": ["fee"]},
                        {"question_number": 7, "raw_answer": "sight", "valid_answers": ["sight"]}
                    ]
                },
                {
                    "section": "C",
                    "type": "fill_in_the_blank",
                    "questions": [
                        {"question_number": 1, "raw_answer": "see", "valid_answers": ["see"]},
                        {"question_number": 2, "raw_answer": "make", "valid_answers": ["make"]},
                        {"question_number": 3, "raw_answer": "check", "valid_answers": ["check"]},
                        {"question_number": 4, "raw_answer": "pull", "valid_answers": ["pull"]},
                        {"question_number": 5, "raw_answer": "picks", "valid_answers": ["picks"]},
                        {"question_number": 6, "raw_answer": "gone", "valid_answers": ["gone"]},
                        {"question_number": 7, "raw_answer": "catch", "valid_answers": ["catch"]},
                        {"question_number": 8, "raw_answer": "get", "valid_answers": ["get"]}
                    ]
                },
                {
                    "section": "D",
                    "type": "fill_in_the_blank",
                    "questions": [
                        {"question_number": 1, "raw_answer": "set out/off", "valid_answers": expand_raw_answer("set out/off")},
                        {"question_number": 2, "raw_answer": "checked in", "valid_answers": ["checked in"]},
                        {"question_number": 3, "raw_answer": "drop me off", "valid_answers": ["drop me off"]},
                        {"question_number": 4, "raw_answer": "turn round", "valid_answers": ["turn round"]},
                        {"question_number": 5, "raw_answer": "takes off", "valid_answers": ["takes off"]},
                        {"question_number": 6, "raw_answer": "run over", "valid_answers": ["run over"]},
                        {"question_number": 7, "raw_answer": "keep up with", "valid_answers": ["keep up with"]}
                    ]
                },
                {
                    "section": "E",
                    "type": "fill_in_the_blank",
                    "questions": [
                        {"question_number": 1, "raw_answer": "limit", "valid_answers": ["limit"]},
                        {"question_number": 2, "raw_answer": "take", "valid_answers": ["take"]},
                        {"question_number": 3, "raw_answer": "in", "valid_answers": ["in"]},
                        {"question_number": 4, "raw_answer": "top", "valid_answers": ["top"]},
                        {"question_number": 5, "raw_answer": "lost", "valid_answers": ["lost"]},
                        {"question_number": 6, "raw_answer": "trip", "valid_answers": ["trip"]},
                        {"question_number": 7, "raw_answer": "straight", "valid_answers": ["straight"]},
                        {"question_number": 8, "raw_answer": "side", "valid_answers": ["side"]},
                        {"question_number": 9, "raw_answer": "go", "valid_answers": ["go"]},
                        {"question_number": 10, "raw_answer": "had", "valid_answers": ["had"]},
                        {"question_number": 11, "raw_answer": "seeing", "valid_answers": ["seeing"]},
                        {"question_number": 12, "raw_answer": "on", "valid_answers": ["on"]},
                        {"question_number": 13, "raw_answer": "(a)round/of", "valid_answers": expand_raw_answer("(a)round/of")}
                    ]
                },
                {
                    "section": "F",
                    "type": "multiple_choice",
                    "questions": [
                        {"question_number": 1, "raw_answer": "B", "valid_answers": ["B"]},
                        {"question_number": 2, "raw_answer": "C", "valid_answers": ["C"]},
                        {"question_number": 3, "raw_answer": "B", "valid_answers": ["B"]},
                        {"question_number": 4, "raw_answer": "D", "valid_answers": ["D"]},
                        {"question_number": 5, "raw_answer": "A", "valid_answers": ["A"]},
                        {"question_number": 6, "raw_answer": "D", "valid_answers": ["D"]},
                        {"question_number": 7, "raw_answer": "D", "valid_answers": ["D"]},
                        {"question_number": 8, "raw_answer": "B", "valid_answers": ["B"]}
                    ]
                },
                {
                    "section": "G",
                    "type": "fill_in_the_blank",
                    "questions": [
                        {"question_number": 1, "raw_answer": "be", "valid_answers": ["be"]},
                        {"question_number": 2, "raw_answer": "it", "valid_answers": ["it"]},
                        {"question_number": 3, "raw_answer": "in", "valid_answers": ["in"]},
                        {"question_number": 4, "raw_answer": "being", "valid_answers": ["being"]},
                        {"question_number": 5, "raw_answer": "to", "valid_answers": ["to"]},
                        {"question_number": 6, "raw_answer": "so", "valid_answers": ["so"]},
                        {"question_number": 7, "raw_answer": "it", "valid_answers": ["it"]},
                        {"question_number": 8, "raw_answer": "been", "valid_answers": ["been"]},
                        {"question_number": 9, "raw_answer": "of", "valid_answers": ["of"]},
                        {"question_number": 10, "raw_answer": "to", "valid_answers": ["to"]}
                    ]
                },
                {
                    "section": "H",
                    "type": "word_formation",
                    "questions": [
                        {"question_number": 1, "raw_answer": "tourist", "valid_answers": ["tourist"]},
                        {"question_number": 2, "raw_answer": "arrangements", "valid_answers": ["arrangements"]},
                        {"question_number": 3, "raw_answer": "timetable", "valid_answers": ["timetable"]},
                        {"question_number": 4, "raw_answer": "cultural", "valid_answers": ["cultural"]},
                        {"question_number": 5, "raw_answer": "photographer", "valid_answers": ["photographer"]},
                        {"question_number": 6, "raw_answer": "inhabitants", "valid_answers": ["inhabitants"]}
                    ]
                },
                {
                    "section": "I",
                    "type": "word_formation",
                    "questions": [
                        {"question_number": 1, "raw_answer": "unrecognisable", "valid_answers": ["unrecognisable", "unrecognizable"]},
                        {"question_number": 2, "raw_answer": "worldwide", "valid_answers": ["worldwide"]},
                        {"question_number": 3, "raw_answer": "different", "valid_answers": ["different"]},
                        {"question_number": 4, "raw_answer": "broaden", "valid_answers": ["broaden"]},
                        {"question_number": 5, "raw_answer": "direct", "valid_answers": ["direct"]},
                        {"question_number": 6, "raw_answer": "arrival", "valid_answers": ["arrival"]},
                        {"question_number": 7, "raw_answer": "distance", "valid_answers": ["distance"]},
                        {"question_number": 8, "raw_answer": "entrance", "valid_answers": ["entrance"]}
                    ]
                }
            ]
        }
    ]
}

with open("ground_truth_keys.json", "w", encoding="utf-8") as f:
    json.dump(ground_truth, f, indent=2, ensure_ascii=False)

print("Saved ground_truth_keys.json successfully.")
