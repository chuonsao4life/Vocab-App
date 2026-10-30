import re

with open(r'D:\VocabApp\bundles\luyentu_index.js', 'r', encoding='utf-8') as f:
    js = f.read()

# Let's search for Vietnamese words relating to SRS levels
matches = []
for m in re.finditer(r'(?:Cấp\s*[0-5]|Level\s*[0-5]|SRS|ôn tập|lặp lại ngắt quãng|khoảng thời gian)', js, re.IGNORECASE):
    s = max(0, m.start() - 100)
    e = min(len(js), m.end() + 200)
    matches.append(js[s:e])

print(f"Found {len(matches)} matches")
with open(r'D:\VocabApp\bundles\srs_vietnamese_text.txt', 'w', encoding='utf-8') as out:
    for item in matches:
        out.write(item + "\n" + "="*50 + "\n")
