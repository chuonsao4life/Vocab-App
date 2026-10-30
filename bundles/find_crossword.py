import os
import re
import sys

sys.stdout.reconfigure(encoding='utf-8')

bundle_dir = r'D:\VocabApp\bundles'
for fname in os.listdir(bundle_dir):
    if not fname.endswith('.js'):
        continue
    fpath = os.path.join(bundle_dir, fname)
    with open(fpath, 'r', encoding='utf-8') as f:
        content = f.read()
    for kw in ['crossword', 'ô chữ', 'o chu', 'daily_crossword', 'crossword_daily']:
        matches = list(re.finditer(re.escape(kw), content, re.IGNORECASE))
        if matches:
            print(f"File {fname} has {len(matches)} matches for '{kw}':")
            for m in matches[:5]:
                s = max(0, m.start() - 100)
                e = min(len(content), m.end() + 200)
                print(content[s:e])
                print('-'*40)
