import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

# Build Unit 9 (Book Unit 17)
u9 = {
    "unit": 9,
    "title": "-ing form or infinitive / prefer, would rather, had better / infinitives of purpose",
    "book_unit": 17,
    "sections": [
        {
            "section": "A",
            "title": "Circle the correct word or phrase",
            "type": "multiple_choice",
            "rubric": "Circle the correct word or phrase.",
            "questions": [
                {"question_number": 1, "prompt": "I really don't feel like going / to go out tonight. Do you?", "valid_answers": ["going"]},
                {"question_number": 2, "prompt": "Everyone expected his business failing / to fail within the first few months.", "valid_answers": ["to fail"]},
                {"question_number": 3, "prompt": "What would you like doing / to do this evening?", "valid_answers": ["to do"]},
                {"question_number": 4, "prompt": "We discussed turning / to turn the attic into a spare bedroom with the architect.", "valid_answers": ["turning"]},
                {"question_number": 5, "prompt": "She wasn't able speaking / to speak very clearly after her accident.", "valid_answers": ["to speak"]},
                {"question_number": 6, "prompt": "Do you mind moving / to move your car, please? You're blocking the road.", "valid_answers": ["moving"]},
                {"question_number": 7, "prompt": "They're going to postpone making / to make a decision until next month.", "valid_answers": ["making"]},
                {"question_number": 8, "prompt": "Are you planning of getting / to get a new DVD player?", "valid_answers": ["to get"]},
                {"question_number": 9, "prompt": "Are you thinking of getting / to get a PlayStation?", "valid_answers": ["of getting"]},
                {"question_number": 10, "prompt": "I'm very pleased telling / to tell you that you've passed!", "valid_answers": ["to tell"]},
                {"question_number": 11, "prompt": "Sarah's offered putting / to put us up for the weekend.", "valid_answers": ["to put"]},
                {"question_number": 12, "prompt": "I'm really looking forward to going / to go on the cruise.", "valid_answers": ["to going"]}
            ]
        },
        {
            "section": "B",
            "title": "Complete using the correct form of the verb in brackets",
            "type": "multiple_choice",
            "rubric": "Complete using the correct form (-ing form or full infinitive) of the verb in brackets. You may need to use the passive voice.",
            "questions": [
                {"question_number": 1, "prompt": "I'll never forgive June for _____ (lie) to me like that.", "valid_answers": ["lying"]},
                {"question_number": 2, "prompt": "Daniel's not very good at _____ (make) friends.", "valid_answers": ["making"]},
                {"question_number": 3, "prompt": "I can't resist _____ (buy) things when they're in the sales.", "valid_answers": ["buying"]},
                {"question_number": 4, "prompt": "We've got to encourage students _____ (study), not blame them for not studying.", "valid_answers": ["to study"]},
                {"question_number": 5, "prompt": "I don't know how you managed _____ (persuade) the bank manager to lend you so much money!", "valid_answers": ["to persuade"]},
                {"question_number": 6, "prompt": "Does Jessica dislike _____ (walk) so much that she's not going to come with us?", "valid_answers": ["walking"]},
                {"question_number": 7, "prompt": "Do you deny _____ (steal) the money? Yes or no?", "valid_answers": ["stealing"]},
                {"question_number": 8, "prompt": "The kids were pretending _____ (be) asleep but they didn't fool me for a second.", "valid_answers": ["to be"]},
                {"question_number": 9, "prompt": "I refuse _____ (accept) that there's no alternative.", "valid_answers": ["to accept"]},
                {"question_number": 10, "prompt": "No one understands how Jill can afford _____ (go) on so many holidays each year.", "valid_answers": ["to go"]},
                {"question_number": 11, "prompt": "He only just escaped _____ (send) to prison. Next time, the judge won't be so forgiving.", "valid_answers": ["being sent"]},
                {"question_number": 12, "prompt": "He expected _____ (give) a brand new computer for Christmas, but all he got was a second-hand watch!", "valid_answers": ["to be given"]}
            ]
        },
        {
            "section": "C",
            "title": "Decide verb form for each gap",
            "type": "multiple_choice",
            "rubric": "Read the text in Exercise D and decide whether each gap should be filled with the -ing form, a bare infinitive or a full infinitive. Write -ing, BI or FI for each gap.",
            "questions": [
                {"question_number": 1, "prompt": "Gap (1) in Exercise D (afraid of ... hard):", "valid_answers": ["-ing", "ing", "-ing form"]},
                {"question_number": 2, "prompt": "Gap (2) in Exercise D (can't help ... to avoid):", "valid_answers": ["-ing", "ing", "-ing form"]},
                {"question_number": 3, "prompt": "Gap (3) in Exercise D (to avoid ... anything):", "valid_answers": ["-ing", "ing", "-ing form"]},
                {"question_number": 4, "prompt": "Gap (4) in Exercise D (involves ... his brain):", "valid_answers": ["-ing", "ing", "-ing form"]},
                {"question_number": 5, "prompt": "Gap (5) in Exercise D (detest ... life seriously):", "valid_answers": ["-ing", "ing", "-ing form"]},
                {"question_number": 6, "prompt": "Gap (6) in Exercise D (capable of ... anything):", "valid_answers": ["-ing", "ing", "-ing form"]},
                {"question_number": 7, "prompt": "Gap (7) in Exercise D (succeed in ... great progress):", "valid_answers": ["-ing", "ing", "-ing form"]},
                {"question_number": 8, "prompt": "Gap (8) in Exercise D (wants ... the fool):", "valid_answers": ["FI", "full infinitive"]},
                {"question_number": 9, "prompt": "Gap (9) in Exercise D (enjoys ... jokes):", "valid_answers": ["-ing", "ing", "-ing form"]},
                {"question_number": 10, "prompt": "Gap (10) in Exercise D (imagines this ... the best way):", "valid_answers": ["FI", "full infinitive"]},
                {"question_number": 11, "prompt": "Gap (11) in Exercise D (preventing the other students from ...):", "valid_answers": ["-ing", "ing", "-ing form"]},
                {"question_number": 12, "prompt": "Gap (12) in Exercise D (promised on several occasions ... his behaviour):", "valid_answers": ["FI", "full infinitive"]},
                {"question_number": 13, "prompt": "Gap (13) in Exercise D (keeps on ... in exactly the same way):", "valid_answers": ["-ing", "ing", "-ing form"]},
                {"question_number": 14, "prompt": "Gap (14) in Exercise D (had to beg him ... and be quiet):", "valid_answers": ["FI", "full infinitive"]},
                {"question_number": 15, "prompt": "Gap (15) in Exercise D (how to make him ... to his senses):", "valid_answers": ["BI", "bare infinitive"]},
                {"question_number": 16, "prompt": "Gap (16) in Exercise D (interested in ... to my opinion):", "valid_answers": ["-ing", "ing", "-ing form"]},
                {"question_number": 17, "prompt": "Gap (17) in Exercise D (give up even ... that he might improve):", "valid_answers": ["-ing", "ing", "-ing form"]}
            ]
        },
        {
            "section": "D",
            "title": "Complete the passage using the verbs in the box",
            "type": "multiple_choice",
            "rubric": "Complete using the correct form (-ing form, bare infinitive or full infinitive) of the verbs in the box. Use each verb only once.",
            "questions": [
                {"question_number": 1, "prompt": "William Watson sometimes seems to be afraid of (1) _____ hard. (work)", "valid_answers": ["working"]},
                {"question_number": 2, "prompt": "He can't help (2) _____ to avoid anything that involves using his brain. (try)", "valid_answers": ["trying"]},
                {"question_number": 3, "prompt": "He can't help trying to avoid (3) _____ anything that involves using his brain. (do)", "valid_answers": ["doing"]},
                {"question_number": 4, "prompt": "...anything that involves (4) _____ his brain, particularly on Friday afternoons. (use)", "valid_answers": ["using"]},
                {"question_number": 5, "prompt": "He seems to detest (5) _____ life seriously... (take)", "valid_answers": ["taking"]},
                {"question_number": 6, "prompt": "...and pretends he isn't capable of (6) _____ anything of worth. (achieve)", "valid_answers": ["achieving"]},
                {"question_number": 7, "prompt": "William could succeed in (7) _____ great progress. (make)", "valid_answers": ["making"]},
                {"question_number": 8, "prompt": "However, at present he frequently just wants (8) _____ the fool. (play)", "valid_answers": ["to play"]},
                {"question_number": 9, "prompt": "He enjoys (9) _____ jokes. (tell)", "valid_answers": ["telling"]},
                {"question_number": 10, "prompt": "Presumably, he imagines this (10) _____ the best way to make friends... (be)", "valid_answers": ["to be"]},
                {"question_number": 11, "prompt": "...but in fact he often just ends up preventing the other students from (11) _____. (learn)", "valid_answers": ["learning"]},
                {"question_number": 12, "prompt": "He has promised on several occasions (12) _____ his behaviour in class... (improve)", "valid_answers": ["to improve"]},
                {"question_number": 13, "prompt": "...but then he just keeps on (13) _____ in exactly the same way. (behave)", "valid_answers": ["behaving"]},
                {"question_number": 14, "prompt": "Recently, I have had to beg him (14) _____ and be quiet in the classroom... (sit down)", "valid_answers": ["to sit down"]},
                {"question_number": 15, "prompt": "...but it's difficult to know how to make him (15) _____ to his senses. (come)", "valid_answers": ["come"]},
                {"question_number": 16, "prompt": "He just doesn't seem interested in (16) _____ to my opinion. (listen)", "valid_answers": ["listening"]},
                {"question_number": 17, "prompt": "I'm tempted to give up even (17) _____ that he might improve. (hope)", "valid_answers": ["hoping"]}
            ]
        },
        {
            "section": "E",
            "title": "Decide if pairs of sentences have the same or different meaning",
            "type": "multiple_choice",
            "rubric": "For each pair of sentences, put a tick (✓) if both sentences mean the same thing. Put a cross (✗) if they have different meanings.",
            "questions": [
                {"question_number": 1, "prompt": "1. a I can't bear being tickled! | b I can't bear to be tickled!", "valid_answers": ["✓", "tick", "Giống nhau (✓)", "true", "same"]},
                {"question_number": 2, "prompt": "2. a My boss went on saying that he was very proud of all of us. | b My boss went on to say that he was very proud of all of us.", "valid_answers": ["✗", "cross", "Khác nhau (✗)", "false", "different"]},
                {"question_number": 3, "prompt": "3. a Have you stopped having lunch yet? | b Have you stopped to have lunch yet?", "valid_answers": ["✗", "cross", "Khác nhau (✗)", "false", "different"]},
                {"question_number": 4, "prompt": "4. a Have you started having lunch yet? | b Have you started to have lunch yet?", "valid_answers": ["✓", "tick", "Giống nhau (✓)", "true", "same"]},
                {"question_number": 5, "prompt": "5. a They continued climbing the mountain. | b They continued to climb the mountain.", "valid_answers": ["✓", "tick", "Giống nhau (✓)", "true", "same"]},
                {"question_number": 6, "prompt": "6. a We all saw the reporter interviewing the witness. | b We all saw the reporter interview the witness.", "valid_answers": ["✗", "cross", "Khác nhau (✗)", "false", "different"]},
                {"question_number": 7, "prompt": "7. a I love playing practical jokes on my younger brother. | b I love to play practical jokes on my younger brother.", "valid_answers": ["✓", "tick", "Giống nhau (✓)", "true", "same"]},
                {"question_number": 8, "prompt": "8. a Why don't you try holding your breath for a minute or two? | b Why don't you try to hold your breath for a minute or two?", "valid_answers": ["✗", "cross", "Khác nhau (✗)", "false", "different"]},
                {"question_number": 9, "prompt": "9. a I hate being cheated by taxi drivers. | b I hate to be cheated by taxi drivers.", "valid_answers": ["✓", "tick", "Giống nhau (✓)", "true", "same"]}
            ]
        },
        {
            "section": "F",
            "title": "Sentence transformations",
            "type": "fill_in_the_blank",
            "rubric": "Complete each second sentence using the word given, so that it has a similar meaning to the first sentence. Write between two and five words in each gap.",
            "questions": [
                {"question_number": 1, "prompt": "I should have taken my medicine this morning but I didn't remember. (forgot) -> I _____ my medicine this morning.", "valid_answers": ["forgot to take", "I forgot to take my medicine this morning", "I forgot to take my medicine this morning."]},
                {"question_number": 2, "prompt": "I'll always remember the time when I went up Mont Blanc. (never) -> I'll _____ Mont Blanc.", "valid_answers": ["never forget going up", "never forget having gone up", "I'll never forget going up Mont Blanc", "I'll never forget going up Mont Blanc."]},
                {"question_number": 3, "prompt": "I must hang up the washing later. (remember) -> I _____ up the washing later.", "valid_answers": ["must remember to hang", "must remember to hang up the washing later", "I must remember to hang up the washing later", "I must remember to hang up the washing later."]},
                {"question_number": 4, "prompt": "Darren thinks that wearing a suit to work is appropriate. (likes) -> Darren _____ a suit to work.", "valid_answers": ["likes to wear", "likes wearing", "considers wearing", "considers wearing a suit to work to be appropriate", "Darren likes to wear a suit to work", "Darren likes to wear a suit to work."]},
                {"question_number": 5, "prompt": "Jackie wishes she hadn't said that to Allie. (regrets) -> Jackie _____ that to Allie.", "valid_answers": ["regrets saying", "regrets having said", "Jackie regrets saying that to Allie", "Jackie regrets saying that to Allie."]},
                {"question_number": 6, "prompt": "I'm sorry but your credit card has been cancelled by the bank. (regret) -> I _____ your credit card has been cancelled by the bank.", "valid_answers": ["regret to tell you that", "regret to tell you", "regret to inform you that", "regret to inform you", "I regret to inform you that your credit card has been cancelled by the bank", "I regret to inform you that your credit card has been cancelled by the bank."]},
                {"question_number": 7, "prompt": "Crashing the car wasn't my intention, you know! (mean) -> I _____ the car, you know!", "valid_answers": ["didn't mean to crash", "I didn't mean to crash the car, you know", "I didn't mean to crash the car, you know!"]},
                {"question_number": 8, "prompt": "If I take that job, I'll have to do a lot more travelling. (mean) -> Taking that job _____ to do a lot more travelling.", "valid_answers": ["will mean having", "will mean having to do a lot more travelling", "Taking that job will mean having to do a lot more travelling", "Taking that job will mean having to do a lot more travelling."]},
                {"question_number": 9, "prompt": "Jim's mum made him tidy his room before he could go and play in the park. (made) -> Jim _____ his room before he could go and play in the park.", "valid_answers": ["was made to tidy", "Jim was made to tidy his room before he could go and play in the park", "Jim was made to tidy his room before he could go and play in the park."]},
                {"question_number": 10, "prompt": "I don't suppose you watched that film last night on BBC2, did you? (happen) -> You _____ that film last night on BBC2, did you?", "valid_answers": ["didn't happen to watch", "You didn't happen to watch that film last night on BBC2, did you", "You didn't happen to watch that film last night on BBC2, did you?"]},
                {"question_number": 11, "prompt": "People often think that learning Latin is a waste of time. (considered) -> Learning Latin _____ a waste of time.", "valid_answers": ["is often considered to be", "is often considered", "is generally considered to be", "is generally considered", "Learning Latin is often considered a waste of time", "Learning Latin is often considered to be a waste of time", "Learning Latin is often considered to be a waste of time."]}
            ]
        },
        {
            "section": "G",
            "title": "Rewrite words or phrases correctly",
            "type": "multiple_choice",
            "rubric": "Each of the words or phrases in bold is incorrect. Rewrite them correctly.",
            "questions": [
                {"question_number": 1, "prompt": "I generally prefer coffee from (bold) tea.", "valid_answers": ["to", "I generally prefer coffee to tea", "I generally prefer coffee to tea."]},
                {"question_number": 2, "prompt": "Do you prefer watching a DVD at home to go (bold) to the cinema?", "valid_answers": ["going", "Do you prefer watching a DVD at home to going to the cinema", "Do you prefer watching a DVD at home to going to the cinema?"]},
                {"question_number": 3, "prompt": "I had (bold) prefer to meet you a bit later, if that's all right with you.", "valid_answers": ["would", "I would prefer to meet you a bit later, if that's all right with you", "I would prefer to meet you a bit later, if that's all right with you."]},
                {"question_number": 4, "prompt": "He'd prefer not have (bold) to get up so early tomorrow, but he will if he has to.", "valid_answers": ["to have", "He'd prefer not to have to get up so early tomorrow, but he will if he has to", "He'd prefer not to have to get up so early tomorrow, but he will if he has to."]},
                {"question_number": 5, "prompt": "I'd rather you write (bold) your essay in a notebook, to be honest.", "valid_answers": ["wrote", "I'd rather you wrote your essay in a notebook, to be honest", "I'd rather you wrote your essay in a notebook, to be honest."]},
                {"question_number": 6, "prompt": "Would you prefer to get a pizza rather from (bold) go out tonight?", "valid_answers": ["than", "Would you prefer to get a pizza rather than go out tonight", "Would you prefer to get a pizza rather than go out tonight?"]},
                {"question_number": 7, "prompt": "You would (bold) better see a doctor if you're not feeling well.", "valid_answers": ["had", "You had better see a doctor if you're not feeling well", "You had better see a doctor if you're not feeling well."]},
                {"question_number": 8, "prompt": "I had (bold) rather be poor and happy than rich and lonely.", "valid_answers": ["would", "I would rather be poor and happy than rich and lonely", "I would rather be poor and happy than rich and lonely."]},
                {"question_number": 9, "prompt": "I'd prefer having (bold) an early night tonight, if that's okay with you.", "valid_answers": ["to have", "I'd prefer to have an early night tonight, if that's okay with you", "I'd prefer to have an early night tonight, if that's okay with you."]},
                {"question_number": 10, "prompt": "She had better to (bold) start revising if she wants to do well in the exam next week.", "valid_answers": ["better", "had better", "start", "She had better start revising if she wants to do well in the exam next week", "She had better start revising if she wants to do well in the exam next week."]},
                {"question_number": 11, "prompt": "Shona prefers to not wearing (bold) make-up to work.", "valid_answers": ["not to", "not to wear", "not wearing", "Shona prefers not to wear make-up to work", "Shona prefers not to wear make-up to work."]}
            ]
        },
        {
            "section": "H",
            "title": "Write one word in each gap",
            "type": "multiple_choice",
            "rubric": "Write one word in each gap.",
            "questions": [
                {"question_number": 1, "prompt": "I prefer pop music _____ rock, to be honest.", "valid_answers": ["to"]},
                {"question_number": 2, "prompt": "I would prefer to go to the concert tomorrow _____ than on Saturday.", "valid_answers": ["rather"]},
                {"question_number": 3, "prompt": "I _____ playing the piano on my own to performing.", "valid_answers": ["prefer"]},
                {"question_number": 4, "prompt": "I'd rather _____ to that jazz club than a nightclub.", "valid_answers": ["go"]},
                {"question_number": 5, "prompt": "I'd _____ you didn't practise playing the trumpet while I'm trying to study.", "valid_answers": ["rather"]},
                {"question_number": 6, "prompt": "You'd _____ get tickets soon as they're running out.", "valid_answers": ["better"]},
                {"question_number": 7, "prompt": "We queued up early in _____ to get good seats.", "valid_answers": ["order"]},
                {"question_number": 8, "prompt": "We waited for hours so _____ not to miss the VIPs arriving.", "valid_answers": ["as"]},
                {"question_number": 9, "prompt": "I called the theatre _____ find out what time the concert started.", "valid_answers": ["to"]},
                {"question_number": 10, "prompt": "I actually prefer _____ to listen to music through speakers; it sounds so much better through headphones.", "valid_answers": ["not"]},
                {"question_number": 11, "prompt": "Don't you think we _____ better turn the music down a bit?", "valid_answers": ["had"]}
            ]
        },
        {
            "section": "I",
            "title": "Choose the correct answer (Approaches to learning)",
            "type": "multiple_choice",
            "rubric": "Choose the correct answer.",
            "questions": [
                {"question_number": 1, "prompt": "People appear (1) _____ in different ways. (learn)", "valid_answers": ["to learn"]},
                {"question_number": 2, "prompt": "Some people expect (2) _____ mistakes in their studies... (make)", "valid_answers": ["to make"]},
                {"question_number": 3, "prompt": "...and are capable of (3) _____ from their mistakes. (benefit)", "valid_answers": ["benefiting", "benefitting"]},
                {"question_number": 4, "prompt": "They don't mind (4) _____ by their teacher... (correct)", "valid_answers": ["being corrected"]},
                {"question_number": 5, "prompt": "...and indeed often ask (5) _____ corrected. (be)", "valid_answers": ["to be"]},
                {"question_number": 6, "prompt": "Others, however, dislike (6) _____ mistakes. (make)", "valid_answers": ["making"]},
                {"question_number": 7, "prompt": "They try to avoid (7) _____ anything which they might do badly. (do)", "valid_answers": ["doing"]},
                {"question_number": 8, "prompt": "They would rather (8) _____ something in small steps... (perfect)", "valid_answers": ["perfect"]},
                {"question_number": 9, "prompt": "...(9) _____ attempt to do a task based on a subject...", "valid_answers": ["than"]},
                {"question_number": 10, "prompt": "...they don't feel they have finished (10) _____ yet. (explore)", "valid_answers": ["exploring"]},
                {"question_number": 11, "prompt": "Both ways of learning seem (11) _____ equally valid... (be)", "valid_answers": ["to be"]},
                {"question_number": 12, "prompt": "In (12) _____ to learn effectively...", "valid_answers": ["order"]},
                {"question_number": 13, "prompt": "...students have to remember (13) _____ risks sometimes. (take)", "valid_answers": ["to take"]},
                {"question_number": 14, "prompt": "But they also have to feel comfortable and secure with what they're doing so (14) _____ not to become demotivated.", "valid_answers": ["as"]},
                {"question_number": 15, "prompt": "All students should at least think about (15) _____ the way that they approach learning. (question)", "valid_answers": ["questioning"]}
            ]
        }
    ]
}

# Build Unit 10 (Book Unit 19)
u10 = {
    "unit": 10,
    "title": "Questions / question tags / indirect questions",
    "book_unit": 19,
    "sections": [
        {
            "section": "A",
            "title": "Choose the correct answer",
            "type": "multiple_choice",
            "rubric": "Choose the correct answer.",
            "questions": [
                {"question_number": 1, "prompt": "Oh, I'm sorry! _____ disturbing you?", "valid_answers": ["Am I"]},
                {"question_number": 2, "prompt": "Did Dorothy _____ you about the meeting on Friday?", "valid_answers": ["tell"]},
                {"question_number": 3, "prompt": "_____ hot when you were in Spain?", "valid_answers": ["Was it"]},
                {"question_number": 4, "prompt": "Tony, _____ got time to call Mrs Roberts?", "valid_answers": ["have you"]},
                {"question_number": 5, "prompt": "When your boss arrived, _____ finished the report?", "valid_answers": ["had you"]},
                {"question_number": 6, "prompt": "I know Jane's pretty, but _____ seen someone spend so much time in front of the mirror?", "valid_answers": ["have you ever"]},
                {"question_number": 7, "prompt": "It's raining, so _____ cancel the concert?", "valid_answers": ["will they"]},
                {"question_number": 8, "prompt": "_____ pass me the salt, please?", "valid_answers": ["Could you"]},
                {"question_number": 9, "prompt": "Sir, _____ repeat what the homework is, please?", "valid_answers": ["could you", "can you"]},
                {"question_number": 10, "prompt": "_____ the couple you met in France last year staying at the same hotel?", "valid_answers": ["Were", "Was"]},
                {"question_number": 11, "prompt": "I know how to pronounce 'controversy', but what _____?", "valid_answers": ["does it mean"]},
                {"question_number": 12, "prompt": "It's a great idea, but _____ it will work?", "valid_answers": ["do you think"]}
            ]
        },
        {
            "section": "B",
            "title": "Write questions",
            "type": "fill_in_the_blank",
            "rubric": "Write questions.",
            "questions": [
                {"question_number": 1, "prompt": "you / wash / your hair / when I rang?", "valid_answers": ["Were you washing your hair when I rang?", "Did you wash your hair when I rang?", "When I rang, were you washing your hair?"]},
                {"question_number": 2, "prompt": "Julie / give / you / her e-mail address / yesterday?", "valid_answers": ["Did Julie give you her e-mail address yesterday?"]},
                {"question_number": 3, "prompt": "you / always / have / lunch / this late?", "valid_answers": ["Do you always have lunch this late?"]},
                {"question_number": 4, "prompt": "Jack and Tom / come / to the party / tonight?", "valid_answers": ["Are Jack and Tom coming to the party tonight?", "Will Jack and Tom come to the party tonight?", "Are Jack and Tom going to come to the party tonight?", "Will Jack and Tom be coming to the party tonight?"]},
                {"question_number": 5, "prompt": "you / can / give / me / a hand / later?", "valid_answers": ["Can you give me a hand later?"]},
                {"question_number": 6, "prompt": "how / you / spell / your name?", "valid_answers": ["How do you spell your name?"]},
                {"question_number": 7, "prompt": "why / the government / can't / do / something / about the situation?", "valid_answers": ["Why can't the government do something about the situation?"]},
                {"question_number": 8, "prompt": "where / you / go / for your honeymoon / last year?", "valid_answers": ["Where did you go for your honeymoon last year?", "Where did you go last year for your honeymoon?"]},
                {"question_number": 9, "prompt": "what / your house / look like / when / it is finished?", "valid_answers": ["What will your house look like when it is finished?", "What is your house going to look like when it is finished?", "What does your house look like when it is finished?", "When it is finished, what will your house look like?"]},
                {"question_number": 10, "prompt": "which / flavour of ice cream / your favourite / be?", "valid_answers": ["Which flavour of ice cream is your favourite?", "Which is your favourite flavour of ice cream?"]}
            ]
        },
        {
            "section": "C",
            "title": "Complete using the words in the box (GreenWarriors)",
            "type": "multiple_choice",
            "rubric": "Complete using the words in the box. Use each word only once. There is one extra word you do not need to use.",
            "questions": [
                {"question_number": 1, "prompt": "(1) _____ responsibility is it to look after the environment? Yours!", "valid_answers": ["Whose"]},
                {"question_number": 2, "prompt": "And (2) _____ should you start? Right now is the answer!", "valid_answers": ["When", "when"]},
                {"question_number": 3, "prompt": "But (3) _____ is going to help you? We are!", "valid_answers": ["who", "Who"]},
                {"question_number": 4, "prompt": "(4) _____ me? We all have a responsibility to the world around us.", "valid_answers": ["Why", "why"]},
                {"question_number": 5, "prompt": "But (5) _____ can I make a difference?", "valid_answers": ["how", "How"]},
                {"question_number": 6, "prompt": "(6) _____ 's the first step?", "valid_answers": ["What", "what"]},
                {"question_number": 7, "prompt": "(7) _____ other organisations are you connected to?", "valid_answers": ["Which", "What", "which", "what"]},
                {"question_number": 8, "prompt": "(8) _____ is GreenWarriors based?", "valid_answers": ["Where", "where"]}
            ]
        },
        {
            "section": "D",
            "title": "Circle the correct phrase",
            "type": "multiple_choice",
            "rubric": "Circle the correct phrase.",
            "questions": [
                {"question_number": 1, "prompt": "'Who asked you / did you ask to the party?' — 'Maria, but she told me she couldn't come.'", "valid_answers": ["did you ask"]},
                {"question_number": 2, "prompt": "'Who saw you / did you see at the supermarket?' — 'Just Ben, but I don't think he saw me.'", "valid_answers": ["did you see"]},
                {"question_number": 3, "prompt": "'What gave you / did you give the impression that Greg was depressed?'", "valid_answers": ["What gave you", "gave you"]},
                {"question_number": 4, "prompt": "'Who thought you / did you think had stolen the money?' — 'Jenny, but she believed me...'", "valid_answers": ["did you think"]},
                {"question_number": 5, "prompt": "'Which programme taught you / did you teach the most?' — 'Well, I learned a lot from Extreme History.'", "valid_answers": ["Which programme taught you", "taught you"]},
                {"question_number": 6, "prompt": "'Who borrowed you / did you borrow this book from?' — 'Tracy...'", "valid_answers": ["did you borrow"]},
                {"question_number": 7, "prompt": "'What brought you / did you bring to this part of the world?' — 'Work, really...'", "valid_answers": ["What brought you", "brought you"]},
                {"question_number": 8, "prompt": "'Who accused George / did George accuse of starting the fight?' — 'He says that John started it...'", "valid_answers": ["did George accuse"]},
                {"question_number": 9, "prompt": "'Which person admires you / do you admire the most?' — 'I think I would say my grandmother...'", "valid_answers": ["do you admire"]},
                {"question_number": 10, "prompt": "'Who told Dave / did Dave tell your secret?' — 'I'm not sure, but I think Simone probably told him.'", "valid_answers": ["Who told Dave", "told Dave"]}
            ]
        },
        {
            "section": "E",
            "title": "Write one word in each gap (Early humans and the weather)",
            "type": "multiple_choice",
            "rubric": "Write one word in each gap.",
            "questions": [
                {"question_number": 1, "prompt": "(1) _____ you think you understand the weather?", "valid_answers": ["Do", "do"]},
                {"question_number": 2, "prompt": "Ancient people had no idea what caused the weather. (2) _____ is it raining?", "valid_answers": ["Why", "why"]},
                {"question_number": 3, "prompt": "What (3) _____ this storm mean?", "valid_answers": ["does", "might", "could"]},
                {"question_number": 4, "prompt": "Where (4) _____ the wind go when it blows?", "valid_answers": ["does"]},
                {"question_number": 5, "prompt": "(5) _____ you explain what a rainbow is?", "valid_answers": ["Can", "Could", "can", "could"]},
                {"question_number": 6, "prompt": "What would you say if someone asked you (6) _____ kangaroos come from?", "valid_answers": ["where"]},
                {"question_number": 7, "prompt": "You'd probably say Australia, but (7) _____ did the Aborigines explain these strange animals?", "valid_answers": ["how"]},
                {"question_number": 8, "prompt": "(8) _____ could they be? Finally, the wind died down...", "valid_answers": ["What", "what"]}
            ]
        },
        {
            "section": "F",
            "title": "Match to make sentences",
            "type": "multiple_choice",
            "rubric": "Match to make sentences.",
            "questions": [
                {"question_number": 1, "prompt": "You've sent that letter I gave you, _____", "valid_answers": ["haven't you?", "haven't you"]},
                {"question_number": 2, "prompt": "You catch the bus to school, _____", "valid_answers": ["don't you?", "don't you"]},
                {"question_number": 3, "prompt": "You won't tell anyone about this, _____", "valid_answers": ["will you?", "will you"]},
                {"question_number": 4, "prompt": "You're a friend of Charlie's, _____", "valid_answers": ["aren't you?", "aren't you"]},
                {"question_number": 5, "prompt": "You were living in Hong Kong then, _____", "valid_answers": ["weren't you?", "weren't you"]},
                {"question_number": 6, "prompt": "You never work more than you have to, _____", "valid_answers": ["do you?", "do you"]},
                {"question_number": 7, "prompt": "You made no effort to make friends with Darren, _____", "valid_answers": ["did you?", "did you"]},
                {"question_number": 8, "prompt": "You got Jimmy a cap for his birthday, _____", "valid_answers": ["didn't you?", "didn't you"]}
            ]
        },
        {
            "section": "G",
            "title": "Complete the question tags",
            "type": "multiple_choice",
            "rubric": "Complete the question tags.",
            "questions": [
                {"question_number": 1, "prompt": "Get me some chewing gum when you go to the shop, _____ you?", "valid_answers": ["will", "would", "can", "could"]},
                {"question_number": 2, "prompt": "Let's watch that new DVD you bought today, _____ we?", "valid_answers": ["shall"]},
                {"question_number": 3, "prompt": "There's not really much point waiting, _____ there?", "valid_answers": ["is"]},
                {"question_number": 4, "prompt": "Tonia will put us up for the weekend, _____ she?", "valid_answers": ["won't"]},
                {"question_number": 5, "prompt": "Nobody seems to like Jessica, _____ they?", "valid_answers": ["do"]},
                {"question_number": 6, "prompt": "I'm not making much sense now, _____ I?", "valid_answers": ["am"]},
                {"question_number": 7, "prompt": "Let's go because it's getting late, _____ it?", "valid_answers": ["isn't"]},
                {"question_number": 8, "prompt": "If you borrow my coat, don't get it dirty, _____ you?", "valid_answers": ["will"]},
                {"question_number": 9, "prompt": "Bill should be here by now, _____ he?", "valid_answers": ["shouldn't"]},
                {"question_number": 10, "prompt": "I'm making you feel uncomfortable, _____ I?", "valid_answers": ["aren't"]},
                {"question_number": 11, "prompt": "Someone left the door open, _____ they?", "valid_answers": ["didn't"]},
                {"question_number": 12, "prompt": "Nobody knows about this, _____ they?", "valid_answers": ["do"]}
            ]
        },
        {
            "section": "H",
            "title": "Rewrite as indirect questions",
            "type": "fill_in_the_blank",
            "rubric": "Rewrite as indirect questions.",
            "questions": [
                {"question_number": 1, "prompt": "Rewrite as indirect question: 'What time does the plane from Frankfurt arrive?' (I wonder if you could tell me...)", "valid_answers": ["I wonder if you could tell me what time the plane from Frankfurt arrives.", "I wonder if you could tell me what time the plane from Frankfurt arrives", "what time the plane from Frankfurt arrives"]},
                {"question_number": 2, "prompt": "Rewrite as indirect question: 'When would you like me to come for an interview?' (Could you let me know...)", "valid_answers": ["Could you let me know when you would like me to come for an interview?", "Could you let me know when you would like me to come for an interview", "when you would like me to come for an interview"]},
                {"question_number": 3, "prompt": "Rewrite as indirect question: 'Which bus should I catch for the town centre?' (I wonder if you know...)", "valid_answers": ["I wonder if you know which bus I should catch for the town centre.", "I wonder if you know which bus I should catch for the town centre", "which bus I should catch for the town centre"]},
                {"question_number": 4, "prompt": "Rewrite as indirect question: 'How do you work this ticket machine?' (Do you think you could tell me...)", "valid_answers": ["Do you think you could tell me how you work this ticket machine?", "Do you think you could tell me how you work this ticket machine", "how you work this ticket machine"]},
                {"question_number": 5, "prompt": "Rewrite as indirect question: 'Have you seen George?' (I wonder if/whether...)", "valid_answers": ["I wonder if you have seen George.", "I wonder whether you have seen George.", "I wonder if you have seen George", "I wonder whether you have seen George", "if you have seen George", "whether you have seen George"]},
                {"question_number": 6, "prompt": "Rewrite as indirect question: 'Do you have any double rooms?' (I would like to know if/whether...)", "valid_answers": ["I would like to know if you have any double rooms.", "I would like to know whether you have any double rooms.", "I would like to know if you have any double rooms", "I would like to know whether you have any double rooms", "if you have any double rooms", "whether you have any double rooms"]},
                {"question_number": 7, "prompt": "Rewrite as indirect question: 'What were you doing in my office?' (Can you tell me...)", "valid_answers": ["Can you tell me what you were doing in my office?", "Can you tell me what you were doing in my office", "what you were doing in my office"]},
                {"question_number": 8, "prompt": "Rewrite as indirect question: 'Where is this address?' (Do you know...)", "valid_answers": ["Do you know where this address is?", "Do you know where this address is", "where this address is"]}
            ]
        },
        {
            "section": "I",
            "title": "Sentence transformations",
            "type": "fill_in_the_blank",
            "rubric": "Complete each second sentence using the word given, so that it has a similar meaning to the first sentence. Write between two and five words in each gap.",
            "questions": [
                {"question_number": 1, "prompt": "When does Tina get back from Berlin? (know) -> Do _____ back from Berlin?", "valid_answers": ["you know when Tina gets", "Do you know when Tina gets back from Berlin?", "Do you know when Tina gets back from Berlin", "Do you know when Tina will get back from Berlin?"]},
                {"question_number": 2, "prompt": "What time does the film start tonight? (starts) -> Could you tell me _____ tonight?", "valid_answers": ["what time the film starts", "when the film starts", "Could you tell me what time the film starts tonight?", "Could you tell me what time the film starts tonight"]},
                {"question_number": 3, "prompt": "Is service included in the price? (know) -> I would like to _____ in the price.", "valid_answers": ["know if service is included", "know whether service is included", "I would like to know if service is included in the price.", "I would like to know whether service is included in the price."]},
                {"question_number": 4, "prompt": "What is the salary? (let) -> Could you _____ the salary is?", "valid_answers": ["let me know what", "Could you let me know what the salary is?", "Could you let me know what the salary is"]},
                {"question_number": 5, "prompt": "Have you been to Brussels before? (wonder) -> I _____ to Brussels before.", "valid_answers": ["wonder if you have been", "wonder whether you have been", "I wonder if you have been to Brussels before.", "I wonder whether you have been to Brussels before."]},
                {"question_number": 6, "prompt": "Did Gail pass her exam? (passed) -> Do you know _____ her exam?", "valid_answers": ["if Gail passed", "whether Gail passed", "Do you know if Gail passed her exam?", "Do you know whether Gail passed her exam?"]},
                {"question_number": 7, "prompt": "I wonder if you know where Mary went after the party last night. (go) -> Where _____ after the party last night?", "valid_answers": ["did Mary go", "Where did Mary go after the party last night?", "Where did Mary go last night after the party?"]},
                {"question_number": 8, "prompt": "I would like to know how many days holiday we get each year. (given) -> How many days holiday _____ each year?", "valid_answers": ["are we given", "How many days holiday are we given each year?", "How many days holiday are we given each year"]}
            ]
        },
        {
            "section": "J",
            "title": "Circle the extra word in each sentence",
            "type": "multiple_choice",
            "rubric": "Circle the extra word in each sentence.",
            "questions": [
                {"question_number": 1, "prompt": "Do you have much free time these days or are you be quite busy?", "valid_answers": ["be"]},
                {"question_number": 2, "prompt": "I would like to know it when I can expect my order to be delivered.", "valid_answers": ["it"]},
                {"question_number": 3, "prompt": "Do you think whether you could possibly let me know how soon you will have the work finished?", "valid_answers": ["whether"]},
                {"question_number": 4, "prompt": "I wonder if you know who it is responsible for cleaning the building.", "valid_answers": ["it"]},
                {"question_number": 5, "prompt": "Tell Roger who did you saw when you were at the police station the other day.", "valid_answers": ["did"]},
                {"question_number": 6, "prompt": "Did Dad mention who he sold him the car to?", "valid_answers": ["him"]},
                {"question_number": 7, "prompt": "You shouldn't leave your homework to the very last minute if you want to get a good mark, should not you?", "valid_answers": ["not"]},
                {"question_number": 8, "prompt": "I wonder it if you know where I can buy something to eat.", "valid_answers": ["it"]}
            ]
        }
    ]
}

with open('scripts/batch5_ground_truth.json', 'w', encoding='utf-8') as f:
    json.dump([u9, u10], f, ensure_ascii=False, indent=2)

print("Saved scripts/batch5_ground_truth.json!")
print(f"Unit 9: {len(u9['sections'])} sections, {sum(len(s['questions']) for s in u9['sections'])} questions")
print(f"Unit 10: {len(u10['sections'])} sections, {sum(len(s['questions']) for s in u10['sections'])} questions")
