import json

# Prepare Unit 2 exercises
sec_a_data = [
    {
        "q": 1,
        "prompt": "You need a passport to cross the ............ between Mexico and the United States.",
        "options": ["edge", "line", "border", "rim"],
        "ans": "border | C",
        "exp": "border (n): đường biên giới giữa hai quốc gia. edge: mép, line: đường kẻ, rim: vành."
    },
    {
        "q": 2,
        "prompt": "The hotel where we are ............ is quite luxurious.",
        "options": ["living", "remaining", "existing", "staying"],
        "ans": "staying | D",
        "exp": "stay (v): ở lại, lưu trú tạm thời tại khách sạn. live: sống lâu dài."
    },
    {
        "q": 3,
        "prompt": "When you ............ your destination, your tour guide will meet you at the airport.",
        "options": ["arrive", "get", "reach", "achieve"],
        "ans": "reach | C",
        "exp": "reach + tân ngữ (không có giới từ): đến nơi. arrive + in/at, get + to."
    },
    {
        "q": 4,
        "prompt": "It can be quite busy here during the tourist ............ .",
        "options": ["season", "period", "phase", "stage"],
        "ans": "season | A",
        "exp": "tourist season (n): mùa du lịch (cao điểm)."
    },
    {
        "q": 5,
        "prompt": "David ............ me to the train station every morning.",
        "options": ["goes", "takes", "has", "makes"],
        "ans": "takes | B",
        "exp": "take sb to somewhere: chở / đưa ai đến đâu."
    },
    {
        "q": 6,
        "prompt": "I always enjoy our school ............ to France.",
        "options": ["excursion", "journey", "trip", "travel"],
        "ans": "trip | C",
        "exp": "school trip (n): chuyến đi dã ngoại/tham quan của trường."
    },
    {
        "q": 7,
        "prompt": "Hurry up, or we'll ............ the bus!",
        "options": ["avoid", "miss", "drop", "lose"],
        "ans": "miss | B",
        "exp": "miss the bus/train/plane: lỡ xe buýt/tàu/máy bay."
    },
    {
        "q": 8,
        "prompt": "The brochure says that the hotel has a great ............ of the sea.",
        "options": ["appearance", "look", "sight", "view"],
        "ans": "view | D",
        "exp": "a view of the sea: tầm nhìn / quang cảnh nhìn ra biển."
    },
    {
        "q": 9,
        "prompt": "I must remember to ............ a souvenir back from Spain for my grandmother.",
        "options": ["go", "take", "bring", "keep"],
        "ans": "bring | C",
        "exp": "bring sth back: mang cái gì trở về."
    },
    {
        "q": 10,
        "prompt": "The ............ from London to Berlin is about 919 kilometres.",
        "options": ["measure", "length", "gap", "distance"],
        "ans": "distance | D",
        "exp": "distance (n): khoảng cách (tính bằng km/dặm)."
    },
    {
        "q": 11,
        "prompt": "Make sure you ............ a hotel before you come to our island, especially in the summer.",
        "options": ["book", "keep", "put", "take"],
        "ans": "book | A",
        "exp": "book a hotel (v): đặt phòng khách sạn trước."
    },
    {
        "q": 12,
        "prompt": "I live in Barcelona, but my ............ town is Madrid.",
        "options": ["birth", "home", "native", "origin"],
        "ans": "home | B",
        "exp": "home town (n): quê nhà, nơi chôn nhau cắt rốn."
    }
]

sec_b_data = [
    {
        "q": 1,
        "prompt": "Chọn từ đúng: I hope to go on a trip round the world / earth one day.",
        "options": ["world", "earth"],
        "ans": "world",
        "exp": "round the world: vòng quanh thế giới (hành tinh loài người sinh sống)."
    },
    {
        "q": 2,
        "prompt": "Chọn từ đúng: You learn a lot about the local territory / area by speaking to local people.",
        "options": ["territory", "area"],
        "ans": "area",
        "exp": "local area (n): khu vực địa phương. territory: lãnh thổ quốc gia/quân sự."
    },
    {
        "q": 3,
        "prompt": "Chọn từ đúng: It's good to have someone to lead / guide you when you are on holiday.",
        "options": ["lead", "guide"],
        "ans": "guide",
        "exp": "guide sb: hướng dẫn, dẫn tour du lịch. lead: dẫn đầu."
    },
    {
        "q": 4,
        "prompt": "Chọn từ đúng: I get the train to work every day and the fare / fee is quite expensive.",
        "options": ["fare", "fee"],
        "ans": "fare",
        "exp": "fare (n): tiền vé tàu/xe/máy bay. fee: học phí/phí dịch vụ luật sư/bác sĩ."
    },
    {
        "q": 5,
        "prompt": "Chọn từ đúng: Captain Cook discovered Australia on a voyage / travel to the Pacific.",
        "options": ["voyage", "travel"],
        "ans": "voyage",
        "exp": "voyage (n): chuyến hải trình dài ngày trên biển."
    },
    {
        "q": 6,
        "prompt": "Chọn từ đúng: Most tourist attractions in London charge an admission fee / ticket.",
        "options": ["fee", "ticket"],
        "ans": "fee",
        "exp": "admission fee (n): phí vào cửa."
    },
    {
        "q": 7,
        "prompt": "Chọn từ đúng: The sunset over Niagara Falls really is a magnificent look / sight.",
        "options": ["look", "sight"],
        "ans": "sight",
        "exp": "a magnificent sight (n): một cảnh tượng tráng lệ, ngoạn mục."
    }
]

sec_c_data = [
    {"q": 1, "prompt": "Let's go to the airport to ........................................ Grandpa off when he flies back home.", "ans": "see", "exp": "see sb off: tiễn ai (ra sân bay/ga tàu)."},
    {"q": 2, "prompt": "If it starts to rain, ........................................ for a nearby cave to wait for it to pass.", "ans": "make", "exp": "make for: đi về hướng, tìm đến nơi nào."},
    {"q": 3, "prompt": "We would like to remind all guests that they must ........................................ out before midday.", "ans": "check", "exp": "check out: làm thủ tục trả phòng khách sạn."},
    {"q": 4, "prompt": "Please ........................................ in and stop so that I can buy something to drink.", "ans": "pull", "exp": "pull in: tấp xe vào lề đường."},
    {"q": 5, "prompt": "Every Saturday night my dad ........................................ us up outside the cinema.", "ans": "picks", "exp": "pick sb up: đón ai bằng xe."},
    {"q": 6, "prompt": "I think the neighbours have ........................................ away for the weekend.", "ans": "gone | went", "exp": "go away: đi nghỉ cuối tuần/vắng nhà."},
    {"q": 7, "prompt": "John's up ahead so Greg is pedalling fast to ........................................ up with him.", "ans": "catch", "exp": "catch up with sb: đuổi kịp ai phía trước."},
    {"q": 8, "prompt": "We're going on holiday tomorrow, but we'll call you when we ........................................ back.", "ans": "get", "exp": "get back: quay trở về nhà."}
]

sec_d_data = [
    {"q": 1, "prompt": "Thay thế cụm in nghiêng 'start our journey': We can start our journey .................................................... towards the mountains at dawn.", "ans": "set out | set off", "exp": "set out / set off: khởi hành chuyến đi."},
    {"q": 2, "prompt": "Thay thế cụm in nghiêng 'registered': Dad fetched the luggage while Mum registered .................................................... at the hotel.", "ans": "checked in", "exp": "check in: làm thủ tục nhận phòng khách sạn."},
    {"q": 3, "prompt": "Thay thế cụm in nghiêng 'let me get out': I asked the taxi driver to let me get out .................................................... outside the train station.", "ans": "drop me off", "exp": "drop sb off: cho ai xuống xe tại một địa điểm."},
    {"q": 4, "prompt": "Thay thế cụm in nghiêng 'go back': Oh, no! I've forgotten my passport! We'll have to go back .................................................... and get it!", "ans": "turn round | turn back", "exp": "turn round / turn back: quay xe / quay trở lại."},
    {"q": 5, "prompt": "Thay thế cụm in nghiêng 'leaves the ground': The most exciting moment is when the plane leaves the ground ....................................................", "ans": "takes off", "exp": "take off: (máy bay) cất cánh."},
    {"q": 6, "prompt": "Thay thế cụm in nghiêng 'hit': Stop the car! I think we've hit .................................................... a dog.", "ans": "run over", "exp": "run over: tông/chèn qua (động vật, đồ vật)."},
    {"q": 7, "prompt": "Thay thế cụm in nghiêng 'stay at the same speed as': I don't think a horse can ever stay at the same speed as .................................................... a car.", "ans": "keep up with", "exp": "keep up with: theo kịp tốc độ của cái gì."}
]

sec_e_data = [
    {"q": 1, "prompt": "The speed ................................... in towns is 50 km/h and you shouldn't go faster than that.", "ans": "limit", "exp": "speed limit (n): giới hạn tốc độ."},
    {"q": 2, "prompt": "Why don't we ................................... the scenic route along the coast?", "ans": "take", "exp": "take a route: đi theo một lộ trình/tuyến đường."},
    {"q": 3, "prompt": "If you buy your plane ticket ................................... advance, it's often cheaper than if you wait.", "ans": "in", "exp": "in advance (prep phrase): trước (thời gian)."},
    {"q": 4, "prompt": "I can't remember the name of the hotel we stayed at off the ................................... of my head.", "ans": "top", "exp": "off the top of my head: nhớ ngay mà không cần suy nghĩ/tra cứu."},
    {"q": 5, "prompt": "I'm sorry I'm late! I ................................... my way and had to ask for directions.", "ans": "lost", "exp": "lose one's way: lạc đường."},
    {"q": 6, "prompt": "My mum's away in Germany on a business ................................... at the moment.", "ans": "trip", "exp": "on a business trip: đi công tác."},
    {"q": 7, "prompt": "The bank? Well, turn left here, then go ................................... ahead for a kilometre and it's on the left.", "ans": "straight", "exp": "go straight ahead: đi thẳng về phía trước."},
    {"q": 8, "prompt": "If you look on your left-hand ................................... as we turn this corner, you'll see Big Ben.", "ans": "side", "exp": "on one's left-hand side: ở phía bên tay trái."},
    {"q": 9, "prompt": "I'll look round the shops in the morning and then ................................... sightseeing in the afternoon.", "ans": "go", "exp": "go sightseeing: đi ngắm cảnh/tham quan."},
    {"q": 10, "prompt": "My grandma hasn't driven since she ................................... an accident last year.", "ans": "had", "exp": "have an accident: gặp tai nạn."},
    {"q": 11, "prompt": "I love visiting foreign places, ................................... the sights and learning about other cultures.", "ans": "seeing", "exp": "see the sights: tham quan các danh lam thắng cảnh."},
    {"q": 12, "prompt": "During the 70s, many British people started to go ................................... holiday to Spain.", "ans": "on", "exp": "go on holiday: đi nghỉ mát."},
    {"q": 13, "prompt": "While you're in London, you should take a tour ................................... the Houses of Parliament.", "ans": "round | of | around", "exp": "take a tour round/of/around: tham quan một vòng địa danh."}
]

sec_f_data = [
    {
        "q": 1,
        "prompt": "I've always dreamt ............ China.",
        "options": ["to visit", "of visiting", "I visit", "visit"],
        "ans": "of visiting | B",
        "exp": "dream of/about doing sth: mơ ước làm việc gì."
    },
    {
        "q": 2,
        "prompt": "The travel agency is arranging for us ............ at a really nice hotel.",
        "options": ["stay", "of staying", "to stay", "staying"],
        "ans": "to stay | C",
        "exp": "arrange for sb to do sth: sắp xếp cho ai làm gì."
    },
    {
        "q": 3,
        "prompt": "My dad says he always regrets ............ more.",
        "options": ["to not travel", "not travelling", "he not travel", "of not travelling"],
        "ans": "not travelling | B",
        "exp": "regret doing sth: hối hận vì đã làm/không làm việc gì trong quá khứ."
    },
    {
        "q": 4,
        "prompt": "John seems keen ............ how to drive as soon as he can.",
        "options": ["of learning", "he learn", "for learn", "to learn"],
        "ans": "to learn | D",
        "exp": "keen to do sth: tha thiết/rất muốn làm việc gì (hoặc keen on doing sth)."
    },
    {
        "q": 5,
        "prompt": "Now, class, I'd like you all to write ............ a description of your last holiday.",
        "options": ["me", "to me", "it me", "about me"],
        "ans": "me | A",
        "exp": "write sb sth: viết cho ai cái gì (write me a description)."
    },
    {
        "q": 6,
        "prompt": "When you arrive ............ , have your passport ready.",
        "options": ["to the airport", "in the airport", "on the airport", "at the airport"],
        "ans": "at the airport | D",
        "exp": "arrive at the airport: đến sân bay (arrive at địa điểm cụ thể)."
    },
    {
        "q": 7,
        "prompt": "The Joneses have invited us ............ to Australia with them this summer.",
        "options": ["going", "for going", "about going", "to go"],
        "ans": "to go | D",
        "exp": "invite sb to do sth: mời ai đi đâu/làm gì."
    },
    {
        "q": 8,
        "prompt": "The in-flight entertainment may differ ............ that advertised.",
        "options": ["to", "from", "in", "at"],
        "ans": "from | B",
        "exp": "differ from sth: khác biệt so với cái gì."
    }
]

sec_g_data = [
    {"q": 1, "prompt": "The cancelled trip - Dòng 1: Oh, let me tell you about our trip. Did you know that Sara is afraid of be", "ans": "be", "exp": "afraid of flying (thừa 'be')."},
    {"q": 2, "prompt": "The cancelled trip - Dòng 2: flying? We had arranged it with her family to go to France for a few days.", "ans": "it", "exp": "arranged with her family (thừa 'it')."},
    {"q": 3, "prompt": "The cancelled trip - Dòng 3: I have always wanted to see Paris and would love to live in there one day.", "ans": "in", "exp": "live there (thừa 'in' trước phó từ 'there')."},
    {"q": 4, "prompt": "The cancelled trip - Dòng 4: Well, we got to the airport and Sara appeared being nervous. I asked her if", "ans": "being", "exp": "appeared nervous (stative verb 'appear' đi trực tiếp với tính từ, thừa 'being')."},
    {"q": 5, "prompt": "The cancelled trip - Dòng 5: she was okay and she said she was fine, so we continued on to our way.", "ans": "to", "exp": "continued on our way (thừa 'to')."},
    {"q": 6, "prompt": "The cancelled trip - Dòng 6: We went through passport control and I could see so that Sara wasn't", "ans": "so", "exp": "see that Sara wasn't (thừa 'so')."},
    {"q": 7, "prompt": "The cancelled trip - Dòng 7: keen on going any further. Just then, a voice announced: 'We regret it to", "ans": "it", "exp": "regret to inform (thừa 'it')."},
    {"q": 8, "prompt": "The cancelled trip - Dòng 8: inform passengers that Flight 114 to France is been cancelled.' That was", "ans": "is | been", "exp": "has been cancelled (dùng 'is been' sai ngữ pháp, thừa 'is' hoặc 'been')."},
    {"q": 9, "prompt": "The cancelled trip - Dòng 9: our flight! Sarah said she was glad because of she was too frightened to", "ans": "of", "exp": "because she was (thừa 'of' trước mệnh đề)."},
    {"q": 10, "prompt": "The cancelled trip - Dòng 10: fly anyway! So, we all went to home. That was the end of that trip!", "ans": "to", "exp": "went home (thừa 'to' trước 'home')."}
]

sec_h_data = [
    {"q": 1, "prompt": "It's not always easy being a (1) .................................... . (TOUR)", "ans": "tourist", "exp": "tourist (n): khách du lịch."},
    {"q": 2, "prompt": "You spend half your time making (2) .................................... for your holiday and the other half (ARRANGE)", "ans": "arrangements", "exp": "make arrangements (n số nhiều): thu xếp, lên kế hoạch."},
    {"q": 3, "prompt": "worrying about sticking to the (3) .................................... . (TIME)", "ans": "timetable", "exp": "timetable (n): thời gian biểu, lịch trình."},
    {"q": 4, "prompt": "There are no (4) .................................... problems, you don't need someone to be the (CULTURE)", "ans": "cultural", "exp": "cultural (adj): thuộc về văn hóa."},
    {"q": 5, "prompt": "someone to be the (5) .................................... and you know that the local (PHOTOGRAPH)", "ans": "photographer", "exp": "photographer (n): nhiếp ảnh gia, người chụp ảnh."},
    {"q": 6, "prompt": "and you know that the local (6) .................................... are always friendly! (INHABIT)", "ans": "inhabitants", "exp": "inhabitants (n số nhiều): cư dân địa phương."}
]

sec_i_data = [
    {"q": 1, "prompt": "Beijing has changed so much in the last few years that it's almost .................................... . (RECOGNISE)", "ans": "unrecognisable | unrecognizable", "exp": "unrecognisable (adj): không thể nhận ra được."},
    {"q": 2, "prompt": "The number of cars .................................... (WORLD) is about a billion and is increasing all the time.", "ans": "worldwide", "exp": "worldwide (adj/adv): trên toàn thế giới."},
    {"q": 3, "prompt": "The new maglev trains run on a completely .................................... (DIFFER) system from ordinary trains.", "ans": "different", "exp": "different (adj): khác biệt."},
    {"q": 4, "prompt": "Living in a foreign country really does .................................... (BROAD) your horizons.", "ans": "broaden", "exp": "broaden (v): mở rộng (tầm nhìn/hiểu biết)."},
    {"q": 5, "prompt": "I can't find a .................................... (DIRECT) flight from London to Delhi so I've booked one that changes in Frankfurt.", "ans": "direct", "exp": "direct (adj): chuyến bay trực tiếp / thẳng."},
    {"q": 6, "prompt": "All passengers must complete a visa form upon .................................... (ARRIVE) at Singapore airport.", "ans": "arrival", "exp": "arrival (n): sự đến nơi."},
    {"q": 7, "prompt": "You can still see old milestones by the side of the road in England, showing the .................................... (DISTANT) to the nearest town.", "ans": "distance", "exp": "distance (n): khoảng cách."},
    {"q": 8, "prompt": "The Museum of Transport has a full-sized jet plane next to the .................................... (ENTER).", "ans": "entrance", "exp": "entrance (n): lối vào, cổng vào."}
]

section_configs = [
    ("A", "Topic vocabulary in contrast", "Choose the correct answer.", sec_a_data, "multiple_choice", None, None),
    ("B", "Topic vocabulary in contrast", "Circle the correct word.", sec_b_data, "multiple_choice", None, None),
    ("C", "Phrasal verbs", "Complete using the correct form of the words in the box.", sec_c_data, "fill_in_blank", "catch • check • get • go • make • pick • pull • see", None),
    ("D", "Phrasal verbs", "Write a phrasal verb in the correct form to replace the words in italics. Add any other words you need.", sec_d_data, "fill_in_blank", None, None),
    ("E", "Phrases and collocations", "Write one word in each gap.", sec_e_data, "fill_in_blank", None, None),
    ("F", "Word patterns", "Choose the correct answer.", sec_f_data, "multiple_choice", None, None),
    ("G", "Word patterns", "Find the extra word in each line.", sec_g_data, "fill_in_blank", None, "The cancelled trip"),
    ("H", "Word formation", "Use the word given in capitals at the end of each line to form a word that fits in the gap in the same line.", sec_h_data, "fill_in_blank", None, "Holiday advice"),
    ("I", "Word formation", "Complete the sentences by changing the form of the word in capitals when this is necessary.", sec_i_data, "fill_in_blank", None, None)
]

# Load ground truth for Unit 2
gt = json.load(open('ground_truth_keys.json', encoding='utf-8'))
u2_gt = gt['units'][1]
gt_map = {}
for sec in u2_gt['sections']:
    for q in sec['questions']:
        gt_map[(sec['section'], q['question_number'])] = q

unit2_exercises = []
global_qnum = 1

for sec_letter, sec_title, sec_rubric, items, ex_type, word_box, passage_title in section_configs:
    for item in items:
        qnum = item['q']
        gt_entry = gt_map.get((sec_letter, qnum))
        book_variants = gt_entry['valid_answers'] if gt_entry else []
        
        # Merge answers
        ans_variants = [v.strip() for v in item['ans'].split('|')]
        for bv in book_variants:
            if not any(bv.lower().strip() == av.lower().strip() for av in ans_variants):
                ans_variants.append(bv)
        
        ex_obj = {
            "id": f"des-b2-u2-ex-{sec_letter.lower()}-{qnum}",
            "section": sec_letter,
            "sectionTitle": sec_title,
            "sectionRubric": sec_rubric,
            "sectionQuestionNumber": qnum,
            "questionNumber": qnum,
            "globalQuestionNumber": global_qnum,
            "type": ex_type,
            "prompt": item['prompt'],
            "options": item.get('options', []),
            "correctAnswer": " | ".join(ans_variants),
            "bookValidAnswers": book_variants,
            "explanation": item['exp'],
            "rewardCoins": 10
        }
        if word_box:
            ex_obj["wordBox"] = word_box
        if passage_title:
            ex_obj["passageTitle"] = passage_title
            
        unit2_exercises.append(ex_obj)
        global_qnum += 1

print(f"Constructed Unit 2 exercises: {len(unit2_exercises)} questions across 9 sections.")
for sec_letter, _, _, items, _, _, _ in section_configs:
    print(f"  Section {sec_letter}: {len(items)} questions")

# Build Unit 2 structure
unit2_obj = {
    "id": "des-b2-unit-2",
    "unitNumber": 2,
    "title": "Travel and transport",
    "cefrLevel": "B2",
    "grammarSections": [
        {
            "id": "u2-topic-vocab",
            "order": 1,
            "title": "Topic vocabulary in contrast",
            "subtitle": "Phân biệt các cặp từ vựng du lịch & di chuyển dễ gây nhầm lẫn",
            "formulas": [],
            "usageRules": [
                {
                    "ruleTitle": "Voyage vs Journey vs Trip vs Travel vs Excursion",
                    "description": "Voyage là chuyến đi dài trên biển; Journey là chuyến đi từ nơi này sang nơi khác; Trip là chuyến đi khứ hồi ngắn ngày; Travel là danh từ không đếm được chỉ việc đi lại nói chung.",
                    "example": {"en": "Captain Cook discovered Australia on a voyage to the Pacific.", "vi": "Thuyền trưởng Cook đã khám phá ra nước Úc trong chuyến hải trình đến Thái Bình Dương."}
                },
                {
                    "ruleTitle": "Fare vs Fee vs Ticket",
                    "description": "Fare là tiền vé xe/tàu/máy bay; Fee là học phí/phí dịch vụ; Ticket là chiếc vé giấy/vé điện tử.",
                    "example": {"en": "The bus fare has increased recently.", "vi": "Tiền vé xe buýt gần đây đã tăng giá."}
                }
            ],
            "signalWords": {
                "keywords": ["voyage", "journey", "trip", "travel", "excursion", "fare", "fee", "view", "sight"]
            },
            "bilingualExamples": [
                {"en": "You need a passport to cross the border between countries.", "vi": "Bạn cần hộ chiếu để đi qua biên giới giữa các quốc gia."}
            ]
        },
        {
            "id": "u2-phrasal-verbs",
            "order": 2,
            "title": "Phrasal verbs: Travel and Transport",
            "subtitle": "Các cụm động từ cốt lõi cho chuyến đi",
            "formulas": [],
            "usageRules": [
                {
                    "ruleTitle": "Set off / Set out & Take off",
                    "description": "Set off/out: khởi hành chuyến đi; Take off: máy bay cất cánh.",
                    "example": {"en": "We set off at dawn.", "vi": "Chúng tôi khởi hành vào lúc bình minh."}
                },
                {
                    "ruleTitle": "Drop off & Pick up",
                    "description": "Drop sb off: thả ai xuống xe; Pick sb up: đón ai bằng xe.",
                    "example": {"en": "I'll drop you off outside the cinema.", "vi": "Tôi sẽ thả bạn xuống bên ngoài rạp chiếu phim."}
                }
            ],
            "signalWords": {
                "keywords": ["set off", "take off", "check in", "check out", "drop off", "pick up", "pull in", "see off"]
            },
            "bilingualExamples": [
                {"en": "The plane took off on time.", "vi": "Máy bay đã cất cánh đúng giờ."}
            ]
        }
    ],
    "exercises": unit2_exercises
}

# Now update src/data/grammar-curriculum.json
curriculum = json.load(open('src/data/grammar-curriculum.json', encoding='utf-8'))
b2 = next(b for b in curriculum['books'] if b['id'] == 'destination-b2')

# In b2['units'], check if des-b2-unit-2 is already Travel and transport or if we need to insert/replace
existing_u2 = next((u for u in b2['units'] if u['id'] == 'des-b2-unit-2'), None)
if existing_u2 and 'quá khứ' in existing_u2.get('title', '').lower():
    print("Found old Unit 2 (Thời quá khứ). Renaming/shifting to Unit 3...")
    # Shift existing units from Unit 2 upwards
    # Wait, let's rename existing Unit 2 -> des-b2-unit-3 (Thời quá khứ)
    existing_u2['id'] = 'des-b2-unit-3'
    existing_u2['unitNumber'] = 3
    # Insert new Unit 2 at index 1
    b2['units'].insert(1, unit2_obj)
else:
    # Replace or insert
    u2_idx = next((i for i, u in enumerate(b2['units']) if u['id'] == 'des-b2-unit-2'), -1)
    if u2_idx >= 0:
        b2['units'][u2_idx] = unit2_obj
    else:
        b2['units'].insert(1, unit2_obj)

# Update totalUnits count
b2['totalUnits'] = len(b2['units'])

with open('src/data/grammar-curriculum.json', 'w', encoding='utf-8') as f:
    json.dump(curriculum, f, ensure_ascii=False, indent=2)

print("Updated src/data/grammar-curriculum.json with Unit 2 (Travel and transport).")

# Update grammar-curriculum-index.json
curriculum_index = json.load(open('src/data/grammar-curriculum-index.json', encoding='utf-8'))
b2_idx = next((b for b in curriculum_index['books'] if b['id'] == 'destination-b2'), None)
if b2_idx:
    u2_summary = {
        "id": "des-b2-unit-2",
        "unitNumber": 2,
        "title": "Unit 2: Travel and transport (Từ vựng, Cụm từ & Phrasal Verbs)",
        "cefrLevel": "B2",
        "exercisesCount": len(unit2_exercises),
        "sectionCount": 9,
        "sectionsSummary": [
            {"id": "u2-topic-vocab", "title": "Topic vocabulary in contrast", "order": 1, "badgeColor": "indigo"},
            {"id": "u2-phrasal-verbs", "title": "Phrasal verbs: Travel and Transport", "order": 2, "badgeColor": "emerald"}
        ]
    }
    
    # Check if des-b2-unit-2 exists in b2_idx['units']
    existing_idx_u2 = next((u for u in b2_idx['units'] if u['id'] == 'des-b2-unit-2'), None)
    if existing_idx_u2 and 'quá khứ' in existing_idx_u2.get('title', '').lower():
        existing_idx_u2['id'] = 'des-b2-unit-3'
        existing_idx_u2['unitNumber'] = 3
        b2_idx['units'].insert(1, u2_summary)
    else:
        idx_pos = next((i for i, u in enumerate(b2_idx['units']) if u['id'] == 'des-b2-unit-2'), -1)
        if idx_pos >= 0:
            b2_idx['units'][idx_pos] = u2_summary
        else:
            b2_idx['units'].insert(1, u2_summary)
            
    b2_idx['totalUnits'] = len(b2_idx['units'])
    with open('src/data/grammar-curriculum-index.json', 'w', encoding='utf-8') as f:
        json.dump(curriculum_index, f, ensure_ascii=False, indent=2)
    print("Updated src/data/grammar-curriculum-index.json.")
