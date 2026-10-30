import re
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r'D:\VocabApp\bundles\luyentu_index.js', 'r', encoding='utf-8') as f:
    js = f.read()

# Search for where claimCompletionReward is called
for m in re.finditer(r'claimCompletionReward', js):
    s = max(0, m.start() - 300)
    e = min(len(js), m.end() + 300)
    print("CALL OF claimCompletionReward:")
    print(js[s:e])
    print("="*60)
