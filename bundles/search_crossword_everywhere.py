import os
import re
import sys

sys.stdout.reconfigure(encoding='utf-8')

for root_dir in [r'D:\VocabApp\bundles', r'D:\vocablearning\src']:
    for r, d, files in os.walk(root_dir):
        if 'node_modules' in r:
            continue
        for f in files:
            if f.endswith('.js') or f.endswith('.ts') or f.endswith('.tsx'):
                p = os.path.join(r, f)
                try:
                    with open(p, 'r', encoding='utf-8') as handle:
                        c = handle.read()
                    for term in ['crossword', 'ô chữ', 'ochu', 'daily_word', 'wordle', 'puzzle']:
                        if re.search(term, c, re.IGNORECASE):
                            print(f"Match '{term}' in {os.path.basename(p)}")
                except:
                    pass
print("Done searching.")
