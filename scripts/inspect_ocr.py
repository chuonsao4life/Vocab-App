import json

for p in ['page_229.json', 'page_230.json']:
    data = json.load(open('scripts/extracted_des_b2/raw_ocr_cache/' + p, encoding='utf-8'))
    print(f'=== {p} ===')
    # Let's group into 3 columns:
    cols = [[], [], []]
    for it in data:
        x = it['box'][0][0]
        if x < 260:
            cols[0].append(it)
        elif x < 510:
            cols[1].append(it)
        else:
            cols[2].append(it)
    for i, col in enumerate(cols):
        print(f'-- Col {i+1} --')
        col.sort(key=lambda item: item['box'][0][1])
        for it in col:
            print(f"  y={it['box'][0][1]:.0f}, x={it['box'][0][0]:.0f}: {it['text']}")
