import re
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r'D:\VocabApp\bundles\luyentu_index.js', 'r', encoding='utf-8') as f:
    js = f.read()

# Let's find occurrences of '/shop/reward' or 'claimCompletionReward' or '.reward('
matches = []
for m in re.finditer(r'(?:/shop/reward|totalGameCoins|settleGameLoss|/shop/game-loss|gameCoins)', js):
    s = max(0, m.start() - 200)
    e = min(len(js), m.end() + 200)
    matches.append(js[s:e])

print(f"Matches: {len(matches)}")
for m in matches:
    print(m)
    print("="*60)
