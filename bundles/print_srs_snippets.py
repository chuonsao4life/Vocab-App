import re
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r'D:\VocabApp\bundles\luyentu_roadmapSrsStart.DwZNskhA.js', 'r', encoding='utf-8') as f:
    js_srs = f.read()

for kw in ['interval', 'due', 'next', 'Level 0', 'Level 1', 'Level 2', 'Level 3', 'Level 4', 'Level 5']:
    for m in re.finditer(re.escape(kw), js_srs, re.IGNORECASE):
        s = max(0, m.start() - 150)
        e = min(len(js_srs), m.end() + 250)
        print(f"=== Keyword: {kw} ===")
        print(js_srs[s:e])
        print("="*60)
