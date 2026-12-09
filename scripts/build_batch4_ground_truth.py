import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

# Load existing ground_truth_keys.json
with open('ground_truth_keys.json', encoding='utf-8') as f:
    gt = json.load(f)

# Keep units 1..6, replace 7 & 8 if exist
gt['units'] = [u for u in gt['units'] if u['unit'] not in [7, 8]]

# ==================== UNIT 7 (Book Unit 13: Modals) ====================
u7_data = {
    "unit": 7,
    "title": "Modals: ability, permission, obligation, necessity, deduction, criticism",
    "sections": [
        {
            "section": "A",
            "section_title": "Modals: Circle correct word or phrase",
            "section_rubric": "A. Circle the correct word or phrase.",
            "questions": [
                {"question_number": 1, "valid_answers": ["Could", "Can", "could", "can"]},
                {"question_number": 2, "valid_answers": ["were allowed to"]},
                {"question_number": 3, "valid_answers": ["could", "were allowed to"]},
                {"question_number": 4, "valid_answers": ["should"]},
                {"question_number": 5, "valid_answers": ["ought to", "should"]},
                {"question_number": 6, "valid_answers": ["shouldn't"]},
                {"question_number": 7, "valid_answers": ["should have written"]},
                {"question_number": 8, "valid_answers": ["may"]},
                {"question_number": 9, "valid_answers": ["should have waited", "should have been waiting"]},
                {"question_number": 10, "valid_answers": ["ought to have been doing"]},
                {"question_number": 11, "valid_answers": ["can"]},
            ]
        },
        {
            "section": "B",
            "section_title": "Correcting Modal Mistakes",
            "section_rubric": "B. Correct the mistakes in the sentences.",
            "questions": [
                {"question_number": 1, "valid_answers": ["Can you speak French?"]},
                {"question_number": 2, "valid_answers": ["I'll be able to take my driving test after a few more lessons.", "I'll be able to take my driving test after a few more lessons", "I will be able to take my driving test after a few more lessons.", "I will be able to take my driving test after a few more lessons"]},
                {"question_number": 3, "valid_answers": ["Jack could play the guitar before he learnt to talk!", "Jack could play the guitar before he learnt to talk", "Jack was able to play the guitar before he learnt to talk!", "Jack was able to play the guitar before he learnt to talk"]},
                {"question_number": 4, "valid_answers": ["If only I could afford to buy that top!", "If only I could afford to buy that top", "If only I was able to afford to buy that top!", "If only I was able to afford to buy that top"]},
                {"question_number": 5, "valid_answers": ["We could have gone up the Eiffel Tower while we were in Paris, but we decided to go to the Louvre instead.", "We could have gone up the Eiffel Tower while we were in Paris, but we decided to go to the Louvre instead"]},
                {"question_number": 6, "valid_answers": ["I bet you'd love to be able to get satellite TV.", "I bet you'd love to be able to get satellite TV", "I bet you would love to be able to get satellite TV.", "I bet you would love to be able to get satellite TV"]},
                {"question_number": 7, "valid_answers": ["You'd better tell the coach if you can't play on Saturday.", "You'd better tell the coach if you can't play on Saturday", "You had better tell the coach if you can't play on Saturday.", "You had better tell the coach if you can't play on Saturday"]},
            ]
        },
        {
            "section": "C",
            "section_title": "must, have to, need, need to",
            "section_rubric": "C. Complete using the correct form of must, have to, need, or need to.",
            "questions": [
                {"question_number": 1, "valid_answers": ["must", "have to", "need to", "will have to"]},
                {"question_number": 2, "valid_answers": ["has to", "needs to", "must"]},
                {"question_number": 3, "valid_answers": ["had to", "needed to"]},
                {"question_number": 4, "valid_answers": ["have to", "need to", "will have to"]},
                {"question_number": 5, "valid_answers": ["mustn't"]},
                {"question_number": 6, "valid_answers": ["don't have to", "don't need to", "needn't", "won't have to", "won't need to"]},
                {"question_number": 7, "valid_answers": ["didn't have to", "didn't need to"]},
                {"question_number": 8, "valid_answers": ["have to", "need to"]},
                {"question_number": 9, "valid_answers": ["needn't", "didn't need to"]},
                {"question_number": 10, "valid_answers": ["have to", "need to"]},
            ]
        },
        {
            "section": "D",
            "section_title": "Deduction and Criticism Rewrites",
            "section_rubric": "D. Rewrite each sentence using modal verbs.",
            "questions": [
                {"question_number": 1, "valid_answers": ["Dan must be at home as his lights are on.", "Dan must be at home as his lights are on", "Dan must be at home, as his lights are on.", "Dan must be at home, as his lights are on"]},
                {"question_number": 2, "valid_answers": ["Susie must be taking Dobber to the vet since her car's not here.", "Susie must be taking Dobber to the vet since her car's not here", "Susie must be taking Dobber to the vet, since her car's not here.", "Susie must be taking Dobber to the vet, since her car's not here"]},
                {"question_number": 3, "valid_answers": ["That boy can't be Simon. He's much taller!", "That boy can't be Simon. He's much taller", "That boy couldn't be Simon. He's much taller!", "That boy couldn't be Simon. He's much taller", "That boy cannot be Simon. He's much taller!", "That boy cannot be Simon. He's much taller"]},
                {"question_number": 4, "valid_answers": ["The Winners can't be expecting us tonight; we arranged it for next Tuesday.", "The Winners can't be expecting us tonight", "The Winners couldn't be expecting us tonight; we arranged it for next Tuesday.", "The Winners cannot be expecting us tonight; we arranged it for next Tuesday."]},
                {"question_number": 5, "valid_answers": ["You must have been exhausted after such a long journey!", "You must have been exhausted after such a long journey"]},
                {"question_number": 6, "valid_answers": ["Evan must have been talking on the phone to someone in Australia!", "Evan must have been talking on the phone to someone in Australia"]},
                {"question_number": 7, "valid_answers": ["Casey can't have won the disco dancing competition - he's got two left feet!", "Casey couldn't have won the disco dancing competition - he's got two left feet!", "Casey can't have won the disco dancing competition", "Casey couldn't have won the disco dancing competition", "Casey cannot have won the disco dancing competition - he's got two left feet!"]},
                {"question_number": 8, "valid_answers": ["Helen can't have been trying to call us all day. The phone hasn't rung once.", "Helen couldn't have been trying to call us all day. The phone hasn't rung once.", "Helen can't have been trying to call us all day", "Helen couldn't have been trying to call us all day", "Helen cannot have been trying to call us all day. The phone hasn't rung once."]},
            ]
        },
        {
            "section": "E",
            "section_title": "Modals: One word in each gap",
            "section_rubric": "E. Write one word in each gap.",
            "questions": [
                {"question_number": 1, "valid_answers": ["must"]},
                {"question_number": 2, "valid_answers": ["able"]},
                {"question_number": 3, "valid_answers": ["could"]},
                {"question_number": 4, "valid_answers": ["cannot", "can't"]},
                {"question_number": 5, "valid_answers": ["should", "ought to", "ought"]},
                {"question_number": 6, "valid_answers": ["mustn't"]},
                {"question_number": 7, "valid_answers": ["had", "needed"]},
                {"question_number": 8, "valid_answers": ["have", "need"]},
                {"question_number": 9, "valid_answers": ["will"]},
                {"question_number": 10, "valid_answers": ["ought"]},
                {"question_number": 11, "valid_answers": ["might", "may", "could"]},
                {"question_number": 12, "valid_answers": ["needn't"]},
            ]
        },
        {
            "section": "F",
            "section_title": "Modal Verb Replacements",
            "section_rubric": "F. Complete using the correct form of modal verbs.",
            "questions": [
                {"question_number": 1, "valid_answers": ["can"]},
                {"question_number": 2, "valid_answers": ["couldn't", "wasn't able to"]},
                {"question_number": 3, "valid_answers": ["should", "ought to"]},
                {"question_number": 4, "valid_answers": ["had to", "were made to"]},
                {"question_number": 5, "valid_answers": ["must not", "mustn't", "cannot", "can't"]},
                {"question_number": 6, "valid_answers": ["could have gone"]},
                {"question_number": 7, "valid_answers": ["shouldn't have told", "ought not to have told"]},
                {"question_number": 8, "valid_answers": ["don't have to", "don't need to", "needn't"]},
                {"question_number": 9, "valid_answers": ["can't have been", "couldn't have been"]},
                {"question_number": 10, "valid_answers": ["Did you have to", "did you have to"]},
            ]
        },
        {
            "section": "G",
            "section_title": "Joining a Gym Passage",
            "section_rubric": "G. Choose the correct modal verb for each gap.",
            "questions": [
                {"question_number": 1, "valid_answers": ["should"]},
                {"question_number": 2, "valid_answers": ["can"]},
                {"question_number": 3, "valid_answers": ["able"]},
                {"question_number": 4, "valid_answers": ["should"]},
                {"question_number": 5, "valid_answers": ["could"]},
                {"question_number": 6, "valid_answers": ["don't have to"]},
                {"question_number": 7, "valid_answers": ["shouldn't"]},
                {"question_number": 8, "valid_answers": ["have to"]},
                {"question_number": 9, "valid_answers": ["ought to"]},
                {"question_number": 10, "valid_answers": ["have to"]},
                {"question_number": 11, "valid_answers": ["won't"]},
                {"question_number": 12, "valid_answers": ["might"]},
            ]
        },
        {
            "section": "H",
            "section_title": "Broken Arm Passage",
            "section_rubric": "H. Write one word in each gap.",
            "questions": [
                {"question_number": 1, "valid_answers": ["ought"]},
                {"question_number": 2, "valid_answers": ["had", "needed"]},
                {"question_number": 3, "valid_answers": ["can't", "couldn't"]},
                {"question_number": 4, "valid_answers": ["must"]},
                {"question_number": 5, "valid_answers": ["can"]},
                {"question_number": 6, "valid_answers": ["can't"]},
                {"question_number": 7, "valid_answers": ["must", "might", "may", "could"]},
                {"question_number": 8, "valid_answers": ["should", "could", "may", "might"]},
                {"question_number": 9, "valid_answers": ["might", "may", "could"]},
                {"question_number": 10, "valid_answers": ["not"]},
                {"question_number": 11, "valid_answers": ["could", "might"]},
            ]
        },
        {
            "section": "I",
            "section_title": "Review: Modals",
            "section_rubric": "I. Choose the correct answer or correct the sentence.",
            "questions": [
                {"question_number": 1, "valid_answers": ["can't have forgotten", "couldn't have forgotten"]},
                {"question_number": 2, "valid_answers": ["have been working"]},
                {"question_number": 3, "valid_answers": ["have to"]},
                {"question_number": 4, "valid_answers": ["Could"]},
                {"question_number": 5, "valid_answers": ["didn't have to"]},
                {"question_number": 6, "valid_answers": ["shouldn't"]},
                {"question_number": 7, "valid_answers": ["need"]},
                {"question_number": 8, "valid_answers": ["can"]},
                {"question_number": 9, "valid_answers": ["had to"]},
                {"question_number": 10, "valid_answers": ["be able to"]},
                {"question_number": 11, "valid_answers": ["correct"]},
                {"question_number": 12, "valid_answers": ["correct", "I could have got a more expensive computer, but it didn't seem worth it."]},
                {"question_number": 13, "valid_answers": ["correct"]},
            ]
        }
    ]
}

# ==================== UNIT 8 (Book Unit 15: Passives & Causatives) ====================
u8_data = {
    "unit": 8,
    "title": "The passive / causative / direct and indirect objects",
    "sections": [
        {
            "section": "A",
            "section_title": "Passive Auxiliary Verbs",
            "section_rubric": "A. Complete using the correct form of be or have.",
            "questions": [
                {"question_number": 1, "valid_answers": ["was"]},
                {"question_number": 2, "valid_answers": ["was"]},
                {"question_number": 3, "valid_answers": ["has"]},
                {"question_number": 4, "valid_answers": ["has"]},
                {"question_number": 5, "valid_answers": ["was"]},
                {"question_number": 6, "valid_answers": ["is being painted"]},
                {"question_number": 7, "valid_answers": ["was"]},
                {"question_number": 8, "valid_answers": ["must be", "have to be"]},
                {"question_number": 9, "valid_answers": ["has"]},
                {"question_number": 10, "valid_answers": ["being"]},
                {"question_number": 11, "valid_answers": ["was"]},
                {"question_number": 12, "valid_answers": ["was"]},
                {"question_number": 13, "valid_answers": ["was"]},
                {"question_number": 14, "valid_answers": ["had"]},
                {"question_number": 15, "valid_answers": ["Was", "was"]},
            ]
        },
        {
            "section": "B",
            "section_title": "Passive Tenses and Modals",
            "section_rubric": "B. Complete using the correct passive form of the verbs in brackets.",
            "questions": [
                {"question_number": 1, "valid_answers": ["is held"]},
                {"question_number": 2, "valid_answers": ["was created"]},
                {"question_number": 3, "valid_answers": ["were discovered"]},
                {"question_number": 4, "valid_answers": ["was bullied"]},
                {"question_number": 5, "valid_answers": ["be lowered"]},
                {"question_number": 6, "valid_answers": ["was blown"]},
                {"question_number": 7, "valid_answers": ["will be presented", "is going to be presented"]},
                {"question_number": 8, "valid_answers": ["will have been arrested"]},
                {"question_number": 9, "valid_answers": ["have been marked"]},
                {"question_number": 10, "valid_answers": ["is being considered"]},
                {"question_number": 11, "valid_answers": ["has been played"]},
                {"question_number": 12, "valid_answers": ["are being questioned"]},
            ]
        },
        {
            "section": "C",
            "section_title": "Writing Passive Sentences",
            "section_rubric": "C. Write passive sentences from the prompts.",
            "questions": [
                {"question_number": 1, "valid_answers": ["Our car is being serviced by a mechanic at the moment.", "Our car is being serviced by a mechanic at the moment"]},
                {"question_number": 2, "valid_answers": ["A man was shot with an air gun outside the petrol station last night.", "A man was shot with an air gun outside the petrol station last night"]},
                {"question_number": 3, "valid_answers": ["Gunpowder was invented by the Chinese.", "Gunpowder was invented by the Chinese"]},
                {"question_number": 4, "valid_answers": ["At the surgery yesterday, I was examined by Dr Peterson and I was given a prescription.", "At the surgery yesterday, I was examined by Dr Peterson and I was given a prescription"]},
                {"question_number": 5, "valid_answers": ["I went to see it because I had been told it was a good film by all my friends.", "I went to see it because I had been told it was a good film by all my friends", "I went to see it because I was told it was a good film by all my friends.", "I went to see it because I was told it was a good film by all my friends"]},
                {"question_number": 6, "valid_answers": ["This photograph was taken by my grandfather.", "This photograph was taken by my grandfather"]},
                {"question_number": 7, "valid_answers": ["It looked like the window had been broken with a hammer some time before.", "It looked like the window had been broken with a hammer some time before"]},
                {"question_number": 8, "valid_answers": ["Our dog was given an injection with a special syringe by the vet.", "Our dog was given an injection with a special syringe by the vet"]},
                {"question_number": 9, "valid_answers": ["The winning goal in last night's match was scored by Donatello with a brilliant free kick.", "The winning goal in last night's match was scored by Donatello with a brilliant free kick"]},
                {"question_number": 10, "valid_answers": ["Your cheque was sent last Friday and should be delivered to you tomorrow.", "Your cheque was sent last Friday and should be delivered to you tomorrow"]},
            ]
        },
        {
            "section": "D",
            "section_title": "Passive Phrases with Prepositions",
            "section_rubric": "D. Complete each sentence using the phrase in brackets.",
            "questions": [
                {"question_number": 1, "valid_answers": ["The new road has been under construction for a long time now.", "The new road has been under construction for a long time now"]},
                {"question_number": 2, "valid_answers": ["The horse had been in training for the race for over a year.", "The horse had been in training for the race for over a year"]},
                {"question_number": 3, "valid_answers": ["The issue has been under discussion in Parliament.", "The issue has been under discussion in Parliament"]},
                {"question_number": 4, "valid_answers": ["The criminal had been under observation for the past two weeks.", "The criminal had been under observation for the past two weeks"]},
                {"question_number": 5, "valid_answers": ["This plane has been in use for over 25 years now.", "This plane has been in use for over 25 years now"]},
                {"question_number": 6, "valid_answers": ["The Cyborg D423 robot has been in development for over ten years.", "The Cyborg D423 robot has been in development for over ten years"]},
            ]
        },
        {
            "section": "E",
            "section_title": "Impersonal Passive / Reporting Verbs",
            "section_rubric": "E. Rewrite using the impersonal passive.",
            "questions": [
                {"question_number": 1, "valid_answers": ["It is said that Bali is a beautiful island.", "It is said that Bali is a beautiful island"]},
                {"question_number": 2, "valid_answers": ["It is generally thought that life won't be found on Mars.", "It is generally thought that life won't be found on Mars"]},
                {"question_number": 3, "valid_answers": ["Christmas is generally said to be too commercialised.", "Christmas is generally said to be too commercialised"]},
                {"question_number": 4, "valid_answers": ["It is often argued that prison doesn't work.", "It is often argued that prison doesn't work"]},
                {"question_number": 5, "valid_answers": ["It has been suggested that the school should start to produce a magazine.", "It has been suggested that the school start to produce a magazine.", "It has been suggested that the school should start to produce a magazine", "It has been suggested that the school start to produce a magazine"]},
                {"question_number": 6, "valid_answers": ["Crocodile is said to taste like squid.", "Crocodile is said to taste like squid"]},
                {"question_number": 7, "valid_answers": ["The Vikings are said to have discovered America before Columbus.", "The Vikings are said to have discovered America before Columbus"]},
                {"question_number": 8, "valid_answers": ["Heart disease is thought to be caused by eating the wrong things.", "Heart disease is thought to be caused by eating the wrong things"]},
            ]
        },
        {
            "section": "F",
            "section_title": "Passive Sentence Rewrites",
            "section_rubric": "F. Rewrite each sentence in the passive form.",
            "questions": [
                {"question_number": 1, "valid_answers": ["My car has been scratched on the door.", "My car has been scratched on the door!", "My car has been scratched on the door"]},
                {"question_number": 2, "valid_answers": ["Tommy is being operated on right now.", "Tommy is being operated on right now"]},
                {"question_number": 3, "valid_answers": ["Have you been invited to her party?", "Have you been invited to Fiona's party?", "Have you been invited to her party", "Have you been invited to Fiona's party"]},
                {"question_number": 4, "valid_answers": ["This play was probably written by Shakespeare in 1587.", "This play was probably written in 1587 by Shakespeare.", "This play was probably written by Shakespeare in 1587", "This play was probably written in 1587 by Shakespeare"]},
                {"question_number": 5, "valid_answers": ["A new law to ban smoking is being considered by the government following new research.", "Following new research, a new law to ban smoking is being considered by the government.", "A new law to ban smoking is being considered by the government following new research", "Following new research, a new law to ban smoking is being considered by the government"]},
                {"question_number": 6, "valid_answers": ["I was sent to Megagrocers by my mum.", "I was sent to Megagrocers by my mum"]},
                {"question_number": 7, "valid_answers": ["I didn't understand a word so I got my teacher to explain it to me.", "I didn't understand a word so I got my teacher to explain it to me"]},
            ]
        },
        {
            "section": "G",
            "section_title": "Causative have and get",
            "section_rubric": "G. Complete using causative have or get.",
            "questions": [
                {"question_number": 1, "valid_answers": ["are having"]},
                {"question_number": 2, "valid_answers": ["to look"]},
                {"question_number": 3, "valid_answers": ["had them cleaned", "got them cleaned"]},
                {"question_number": 4, "valid_answers": ["his head shaved"]},
                {"question_number": 5, "valid_answers": ["got"]},
                {"question_number": 6, "valid_answers": ["delivered"]},
                {"question_number": 7, "valid_answers": ["get"]},
                {"question_number": 8, "valid_answers": ["play"]},
                {"question_number": 9, "valid_answers": ["have air-conditioning installed", "get air-conditioning installed"]},
                {"question_number": 10, "valid_answers": ["had our house burgled", "got our house burgled"]},
            ]
        },
        {
            "section": "H",
            "section_title": "Causative Wedding Passage (Extra Word)",
            "section_rubric": "H. Circle the extra word in each line of the text.",
            "questions": [
                {"question_number": 1, "valid_answers": ["was"]},
                {"question_number": 2, "valid_answers": ["to"]},
                {"question_number": 3, "valid_answers": ["have"]},
                {"question_number": 4, "valid_answers": ["us"]},
                {"question_number": 5, "valid_answers": ["been"]},
                {"question_number": 6, "valid_answers": ["told"]},
                {"question_number": 7, "valid_answers": ["got"]},
                {"question_number": 8, "valid_answers": ["was"]},
                {"question_number": 9, "valid_answers": ["to"]},
                {"question_number": 10, "valid_answers": ["had"]},
            ]
        },
        {
            "section": "I",
            "section_title": "History of Food Cloze",
            "section_rubric": "I. Write one word in each gap.",
            "questions": [
                {"question_number": 1, "valid_answers": ["was"]},
                {"question_number": 2, "valid_answers": ["was"]},
                {"question_number": 3, "valid_answers": ["by"]},
                {"question_number": 4, "valid_answers": ["are"]},
                {"question_number": 5, "valid_answers": ["were"]},
                {"question_number": 6, "valid_answers": ["were"]},
                {"question_number": 7, "valid_answers": ["been"]},
                {"question_number": 8, "valid_answers": ["had"]},
                {"question_number": 9, "valid_answers": ["was"]},
                {"question_number": 10, "valid_answers": ["was"]},
                {"question_number": 11, "valid_answers": ["had"]},
                {"question_number": 12, "valid_answers": ["got"]},
                {"question_number": 13, "valid_answers": ["were"]},
            ]
        },
        {
            "section": "J",
            "section_title": "Direct and Indirect Objects",
            "section_rubric": "J. Rewrite using a preposition (to/for) with the indirect object.",
            "questions": [
                {"question_number": 1, "valid_answers": ["My dad got a great computer game for me.", "My dad got a great computer game for me"]},
            ]
        }
    ]
}

gt['units'].append(u7_data)
gt['units'].append(u8_data)

with open('ground_truth_keys.json', 'w', encoding='utf-8') as f:
    json.dump(gt, f, ensure_ascii=False, indent=2)

print("Saved Units 7 and 8 to ground_truth_keys.json!")
print("U7 total Qs:", sum(len(s['questions']) for s in u7_data['sections']))
print("U8 total Qs:", sum(len(s['questions']) for s in u8_data['sections']))
