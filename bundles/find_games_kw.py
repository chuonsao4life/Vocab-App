import os
import re
import sys

sys.stdout.reconfigure(encoding='utf-8')

bundle_dir = r'D:\VocabApp\bundles'
keywords = ['crossword', 'puzzle', 'grid', 'wordsearch', 'hangman', 'daily']

for fname in os.listdir(bundle_dir):
    if not fname.endswith('.js'):
        continue
    fpath = os.path.join(bundle_dir, fname)
    with open(fpath, 'r', encoding='utf-8') as f:
        content = f.read()
    for kw in keywords:
        matches = list(re.finditer(rf'\b{kw}\b', content, re.IGNORECASE))
        if len(matches) > 0 and len(matches) < 50:
            print(f"File {fname}: {len(matches)} matches for '{kw}'")
