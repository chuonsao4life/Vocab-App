import re

with open(r'D:\VocabApp\bundles\luyentu_index.js', 'r', encoding='utf-8') as f:
    js = f.read()

matches = [m.start() for m in re.finditer(r'\bWoe\b', js)]
print("Occurrences of Woe:", len(matches))
for pos in matches:
    print(pos, js[max(0, pos-40):min(len(js), pos+80)])
