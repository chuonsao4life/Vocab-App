import sys
import re

sys.stdout.reconfigure(encoding='utf-8')

with open(r'D:\VocabApp\bundles\luyentu_roadmapSrsStart.DwZNskhA.js', 'r', encoding='utf-8') as f:
    js = f.read()

# Let's find definitions of is, cs, ls, us, ds, hs
# Usually: const is=..., cs=..., etc. or function is(...)
for comp in ['is', 'cs', 'ls', 'us', 'ds', 'hs']:
    for pattern in [rf'\bconst\s+{comp}\s*=', rf'\bfunction\s+{comp}\s*\(', rf'\blet\s+{comp}\s*=']:
        m = re.search(pattern, js)
        if m:
            print(f"=== Component {comp} ({m.group(0)}) at {m.start()} ===")
            print(js[m.start():m.start()+800])
            print("="*60)
