import re
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r'D:\VocabApp\bundles\luyentu_roadmapSrsStart.DwZNskhA.js', 'r', encoding='utf-8') as f:
    js_srs = f.read()

print(f"Length of roadmapSrsStart: {len(js_srs)}")

# Find all occurrences of level, interval, srs, days, etc.
keywords = ['level', 'Level', 'interval', 'srs', 'review', 'stage', 'due', 'next', 'formula']
for kw in keywords:
    matches = [m.start() for m in re.finditer(re.escape(kw), js_srs, re.IGNORECASE)]
    print(f"Keyword '{kw}': {len(matches)} occurrences")
