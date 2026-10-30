import re
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r'D:\VocabApp\bundles\luyentu_index.js', 'r', encoding='utf-8') as f:
    js = f.read()

for m in re.finditer(r'level5ReviewDays', js):
    s = max(0, m.start() - 300)
    e = min(len(js), m.end() + 500)
    snippet = js[s:e]
    if 'setSRSSettings' not in snippet and 'bulkUpdateSRS' not in snippet and 'updateSRS' not in snippet:
        print("FOUND UI COMPONENT USAGE:")
        print(snippet)
        print("="*60)
