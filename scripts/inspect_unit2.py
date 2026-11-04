import json

p229 = json.load(open('scripts/extracted_des_b2/raw_ocr_cache/page_229.json', encoding='utf-8'))
p230 = json.load(open('scripts/extracted_des_b2/raw_ocr_cache/page_230.json', encoding='utf-8'))

print('--- P229 Col 3 from y=348 ---')
u2_p229 = [it for it in p229 if it['box'][0][0] > 500 and it['box'][0][1] >= 340]
u2_p229.sort(key=lambda x: x['box'][0][1])
for it in u2_p229:
    y = it['box'][0][1]
    x = it['box'][0][0]
    t = it['text']
    print(f'  y={y:.0f}, x={x:.0f}: {t}')

print('--- P230 Col 1 up to y=600 ---')
u2_p230 = [it for it in p230 if it['box'][0][0] < 260 and it['box'][0][1] < 600]
u2_p230.sort(key=lambda x: x['box'][0][1])
for it in u2_p230:
    y = it['box'][0][1]
    x = it['box'][0][0]
    t = it['text']
    print(f'  y={y:.0f}, x={x:.0f}: {t}')
