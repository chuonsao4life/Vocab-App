import json

data = json.load(open('scripts/extracted_des_b2/raw_ocr_cache/page_230.json', encoding='utf-8'))

for item in data:
    txt = item['text']
    if any(k in txt for k in ['Unit 3', 'Unit 4', 'Past time']):
        print(txt, item['box'])
