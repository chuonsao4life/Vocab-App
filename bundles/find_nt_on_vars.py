import sys
import re

sys.stdout.reconfigure(encoding='utf-8')

with open(r'D:\VocabApp\bundles\luyentu_roadmapSrsStart.DwZNskhA.js', 'r', encoding='utf-8') as f:
    js = f.read()

for varname in ['Nt', 'on', 'Y']:
    for m in re.finditer(rf'\b{varname}\s*=', js):
        s = max(0, m.start() - 50)
        e = min(len(js), m.end() + 200)
        print(f"=== {varname} = ===")
        print(js[s:e])
        print('-'*50)
