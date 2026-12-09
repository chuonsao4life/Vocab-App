import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('src/data/grammar-curriculum.json', encoding='utf-8') as f:
    data = json.load(f)

with open('ground_truth_keys.json', encoding='utf-8') as f:
    gt = json.load(f)

des_b2 = next(b for b in data.get('books', []) if b.get('id') == 'destination-b2')
u4 = next(u for u in des_b2.get('units', []) if u.get('id') == 'des-b2-unit-4')
u4_gt = next(u for u in gt['units'] if u['unit'] == 4)

# Create lookup of GT valid answers by (section, question_number)
gt_map = {}
for s in u4_gt['sections']:
    sec = s['section']
    for q in s['questions']:
        gt_map[(sec, q['question_number'])] = q['valid_answers']

id_map = {ex['id']: ex for ex in u4['exercises']}

# Section definitions: (Letter, Title, Rubric, [ID_1, ID_2, ...])
sections = [
    (
        'A',
        'Articles',
        'A. Circle the correct word or phrase.',
        [
            '2ae8b9fe-1cde-4d14-b109-87d1784ecfeb',
            '78120bec-96a7-49ca-ad53-b7b662a9aa72',
            'dd889e8b-7581-4114-99b7-e484716894c9',
            '7c7e977f-e6b1-4dd4-b41a-83a50c2641fa',
            'd11cf4f2-23fd-45a0-8e6c-bb7af4e29368',
            '0c87fd70-a4a4-40bd-a833-1ef9ca5518bb',
            '0ec193e6-3085-4f46-9a28-6aa39c2366c7',
            '99e2154f-c986-4b2a-ad13-26eb773748c7',
            '82fdae17-cf83-4e4f-823c-3dbe490198ba',
            'a1672368-8a69-42e7-832d-a8cf8db693d0',
        ]
    ),
    (
        'B',
        'Articles',
        "B. Choose the correct answer. If no word is needed, choose '-'.",
        [
            'c10d1da2-7bb1-4c0d-86b0-8f1fb2dd4848',
            '5ea3e2c0-ea81-4cf3-8109-f86c38b60f79',
            'd69829c4-f5cb-4f10-aeac-21902cdb96e0',
            '81c2f195-ee70-415b-a9b1-64bbb0694168',
            '0fe54275-8ba3-4212-9403-f2ee2ccc3340',
            'cfc420c2-1901-45f6-815c-16203c7b4692',
            '8b20dfb0-a226-4227-bdfc-e3384c692428',
            'ec9c8567-3a9e-499a-a730-cbcff461446e',
            'b40d00ad-f222-437c-be66-1bed898b06c3',
            'ccaadd37-8281-46ce-9d67-6d02abf2f173',
        ]
    ),
    (
        'C',
        'Articles',
        'C. Circle the extra word in each line of the news report.',
        [
            '1be2a8b2-eada-4035-9b31-94eacf05ac0c',
            'f51f66ba-5319-4815-85d2-8c024b811fba',
            '2f3744d4-b32a-4063-aaf2-eb957d2eec43',
            'd725bf7f-ee59-4552-8cd3-b0a464aa1cb9',
            '2312bad3-cdb2-4c33-b646-032ec3dd7197',
            'ad42de63-29c3-4f2e-b359-f3fd8024d49c',
            '1021516d-c403-4113-8e3b-b1e9ede4a5c9',
            '6ad920f7-5038-4ae3-98b3-220b9838eeed',
            '52f0bc2b-8bd5-4fd3-8c99-b72fca7665ad',
            '28b054b3-ead3-4f7e-9475-712937f4c539',
        ]
    ),
    (
        'D',
        'Countable and uncountable nouns',
        'D. Complete using the correct form of the verb in brackets.',
        [
            'd3cb56b9-8e45-430c-9546-1f904688de70',
            'c7827184-b5c5-4be6-a81b-3ef3af778c8b',
            '223440e6-c7d7-411b-bba4-fb1dfa8afeaf',
            'c014f529-ee4a-4917-881f-ebc518f64d3e',
            'f5f9f775-6ec0-4c2d-800e-526d3ff84990',
            '6d910a38-1f63-471d-8e7a-5b76f9ed3ab9',
            '499cb4aa-64dd-4460-9c37-9fb37a350796',
        ]
    ),
    (
        'E',
        'Countable and uncountable nouns',
        'E. Find and correct the mistakes in the news report about a UFO sighting.',
        [
            '8a2e9e8f-2acd-490b-96f5-2760ed934e07',
            '3092a5ae-495e-4ee8-a0ef-9eefa2bdd554',
            '532a77ed-e895-4cf5-8ee5-cf86c2216e4f',
            '46fa0ff9-9264-4760-a4bd-e6c2b2103cf5',
            '9eb701c7-fafe-43a1-b612-7f0f9d01ed79',
            '7e88b6f7-cd8d-4995-a66a-4a3990fa1266',
            '35030758-f9c4-4e39-9632-1e5a2dfeb652',
            '2a83e598-6209-41ed-942a-6581f273468b',
            'ea0a497e-86b4-469e-997c-653b5ebd4750',
            '50626d9d-9ca6-45be-b47a-de1c12dc5f6f',
        ]
    ),
    (
        'F',
        'Quantifiers',
        'F. Complete the second sentence so that it has a similar meaning to the first sentence, using the word given.',
        [
            '9d0a2198-2630-479f-8b54-6da048de4cc3',
            'd1cc3afa-5877-4c98-9403-3cd1d731152c',
            'f0e12827-5e39-431b-a404-cfb0a8b19d64',
            'e3ce6b4f-49fc-44cc-b6d3-3c178c78c9fa',
            '1f315b26-d4ef-4732-bf7e-5d4bccf8a5dc',
            '26949331-9de6-4b0f-803f-16c92ebc0825',
            'c6a29c82-eb13-49df-9b7b-8015003bf4de',
            'e8bd7d5f-c7b8-429c-aa7b-9c1a2db0e37a',
        ]
    ),
    (
        'G',
        'Quantifiers',
        'G. Match the sentence halves to make complete sentences.',
        [
            'e869a75b-a8c9-49b4-bdb9-b8083982016d',
            'ae7caf3f-df6f-4b46-b26e-b8fcb2126ff2',
            'b8a4b54a-ac11-4fa4-b05a-008443506db2',
            '7082727e-a4af-4be2-9734-fe3e72ea0149',
            '7d2c47bb-1200-4afd-b57e-395b0b195347',
            '6d6d3526-768f-4655-b79a-8c2e12443519',
            'ae18f227-9c2e-4791-b6a7-da53abc53640',
            '6b137a72-7e59-48c6-aa9b-01cc530a664e',
        ]
    ),
    (
        'H',
        'Quantifiers',
        "H. Complete using 'few', 'a few', 'little', or 'a little'.",
        [
            '9cbcd217-f18b-4fa8-93c0-b728251a2237',
            'cc5fe928-ce07-4468-88c2-e74993a838b1',
            '70560527-cb7e-42ba-98d5-e8d6c18261b9',
            '8f16848f-f100-4338-bec2-dac19b33bdd6',
            '5c4243fa-0451-410b-b70a-cc6b2cd08ccd',
            '01accebd-89d3-4edd-b9eb-61eb655f7161',
            '4ee8dd55-bc44-461d-b0a2-13044c02dd5c',
            '07bcb7ba-6901-4d10-94f3-b03bcb70deb4',
            'd1b4815f-48fc-4029-9049-61f41deb41f9',
            '85515941-79ba-4555-9016-43dfdc854750',
            '7132aa79-9e88-4de4-a886-94a2655f7e87',
            'f6002416-f6b5-416a-9cd2-2226d95cc085',
        ]
    ),
    (
        'I',
        'Review: Articles & Nouns',
        "I. Write a preposition or article in each gap where necessary. If no word is necessary, choose '-'.",
        [
            'e915600e-e63d-4b86-944d-1016d988f73a',
            'dcbe50d6-b181-4b37-98ff-9e4caab642ee',
            'c13ca66f-cb60-4f79-85bc-3635b159250a',
            '67f48ece-145e-43dc-8f12-1e3b69cc586b',
            '18ed67b3-0e64-4741-bae7-fe18b5776701',
            '46d2dd61-fbbb-403e-8d04-a0c464dec4ae',
            '92fc259c-6d15-4592-9e5e-11839676cee0',
            '67dba71f-5464-42a6-ae2c-18b84e486187',
            '77eadde9-0435-41fe-b744-f89cea409778',
            'b285af6d-18fe-4ccf-ae85-37f84df69498',
        ]
    ),
    (
        'J',
        'Review: Quantifiers & Rewrites',
        'J. Write the correct word in each gap or rewrite each sentence using the correct articles and quantifiers.',
        [
            '380fe126-70dc-4621-8388-159ded353fae',
            '506dc652-c8c1-44f5-959e-aa534b4ddbc5',
            '062e9325-dee7-4a05-bf69-b72d708e4f0b',
            '158c1c4a-781d-42fc-88b3-71d978e44dc9',
            'fc587d83-d039-4200-91f3-7c8ccb61d3f6',
            'e06e0a6c-dca9-44a6-b3cc-228e4d68c0e5',
            '5264343c-f619-4339-a888-3b5373eeaa58',
            '63cc4fe4-65a5-4c7a-a5fb-d96f02ec9861',
            '48582ea9-6f82-415d-891e-f3f24834229e',
            '454515e2-5daf-4d70-bb33-f9cedf316447',
            '2679c2f0-1f94-447f-a314-5e728448af09',
            'a63196ad-010e-4a84-a85a-d8c2242845fd',
            'ed78396e-6150-475a-af89-8c159c3debff',
        ]
    )
]

reorganized = []
seen_ids = set()

for sec_letter, sec_title, sec_rubric, id_list in sections:
    for q_num, eid in enumerate(id_list, 1):
        if eid not in id_map:
            raise ValueError(f"Exercise ID {eid} not found in Unit 4!")
        if eid in seen_ids:
            raise ValueError(f"Duplicate exercise ID {eid} across sections!")
        seen_ids.add(eid)
        
        ex = id_map[eid]
        ex['section'] = sec_letter
        ex['sectionTitle'] = sec_title
        ex['sectionRubric'] = sec_rubric
        ex['sectionQuestionNumber'] = q_num
        
        # Pull valid answers from GT
        gt_answers = gt_map.get((sec_letter, q_num), [])
        
        # Combine existing answers with GT valid answers
        ans_set = []
        for a in gt_answers:
            if a not in ans_set:
                ans_set.append(a)
        
        # If exercise has options (multiple choice), ensure the matching option is in ans_set
        opts = ex.get('options', [])
        for opt in opts:
            for g in gt_answers:
                if opt.strip().lower() == g.strip().lower():
                    if opt not in ans_set:
                        ans_set.append(opt)
        
        ex['correctAnswer'] = ' | '.join(ans_set)
        reorganized.append(ex)

print(f"Reorganized count: {len(reorganized)} / {len(id_map)}")
assert len(reorganized) == 98, f"Expected 98, got {len(reorganized)}"

u4['exercises'] = reorganized

with open('src/data/grammar-curriculum.json', 'w', encoding='utf-8') as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print("SUCCESS: Unit 4 enriched with GT valid answers and saved to src/data/grammar-curriculum.json!")
