import re
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r'D:\VocabApp\bundles\luyentu_index.js', 'r', encoding='utf-8') as f:
    js = f.read()

# Let's search for ef.
matches = []
for m in re.finditer(r'ef\.[a-zA-Z0-9_]+', js):
    s = max(0, m.start() - 50)
    e = min(len(js), m.end() + 150)
    matches.append(js[s:e])

print(f"Matches for ef.: {len(matches)}")
for m in set(matches):
    print(m)
    print("="*60)
