import re
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r'D:\VocabApp\bundles\luyentu_index.js', 'r', encoding='utf-8') as f:
    js = f.read()

# Let's search for SRS level calculation, intervals, intervals array, e.g. [1, 3, 7, 14, 30] or similar
matches = []
for m in re.finditer(r'(?:intervals|SRS_INTERVALS|INTERVALS|srs_intervals|srsLevel|srs_level|nextReviewDate|next_review_at|review_interval|reviewDays)', js, re.IGNORECASE):
    s = max(0, m.start() - 100)
    e = min(len(js), m.end() + 200)
    matches.append(js[s:e])

print(f"Matches found: {len(matches)}")
for item in matches[:20]:
    print(item)
    print("="*60)
