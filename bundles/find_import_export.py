import sys
import re

sys.stdout.reconfigure(encoding='utf-8')

with open(r'D:\VocabApp\bundles\luyentu_Words.Wi53LOQW.js', 'r', encoding='utf-8') as f:
    js = f.read()

for term in ['anki', 'export', 'import', 'csv', 'xlsx', 'excel', 'parseSpreadsheet', 'downloadTemplate', 'template']:
    matches = list(re.finditer(re.escape(term), js, re.IGNORECASE))
    print(f"Term '{term}': {len(matches)} matches")
    for m in matches[:5]:
        s = max(0, m.start() - 100)
        e = min(len(js), m.end() + 200)
        print(js[s:e])
        print('-'*40)
