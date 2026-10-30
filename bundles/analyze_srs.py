import re

with open(r'D:\VocabApp\bundles\luyentu_index.js', 'r', encoding='utf-8') as f:
    js = f.read()

# Search for SRS level, intervals, next_review, etc.
patterns = [
    r'level5ReviewDays',
    r'srsLevel',
    r'srs_level',
    r'interval',
    r'next_review',
    r'nextReview',
    r'srs',
    r'dueDate'
]

matches = []
for p in patterns:
    for m in re.finditer(p, js, re.IGNORECASE):
        start = max(0, m.start() - 150)
        end = min(len(js), m.end() + 250)
        matches.append((m.group(0), js[start:end]))

print(f"Total pattern matches: {len(matches)}")
with open(r'D:\VocabApp\bundles\srs_analysis.txt', 'w', encoding='utf-8') as out:
    for kw, snip in matches:
        out.write(f"=== Keyword: {kw} ===\n{snip}\n\n")

print("Saved srs_analysis.txt")
