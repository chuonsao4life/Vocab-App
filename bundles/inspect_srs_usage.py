import re
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r'D:\VocabApp\bundles\luyentu_index.js', 'r', encoding='utf-8') as f:
    js = f.read()

for term in ['getSRSCounts', 'getSRSOverview', 'getSRSCandidates', 'srsCounts', 'srsOverview', 'level5ReviewDays']:
    print(f"=== Matches for {term} ===")
    for m in re.finditer(re.escape(term), js):
        s = max(0, m.start() - 200)
        e = min(len(js), m.end() + 300)
        print(js[s:e])
        print('-'*50)
