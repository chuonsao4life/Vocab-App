import json

data = json.load(open('scripts/extracted_des_b2/raw_ocr_cache/page_009.json', encoding='utf-8'))
for item in data:
    txt = item['text']
    if any(k in txt for k in ['shower at the moment', 'to Ipswich before', 'local newspapers', 'hockey']):
        print(txt)
