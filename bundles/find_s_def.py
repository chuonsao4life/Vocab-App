import sys
import re

sys.stdout.reconfigure(encoding='utf-8')

with open(r'D:\VocabApp\bundles\luyentu_Practice.BqcUMqGZ.js', 'r', encoding='utf-8') as f:
    js = f.read()

pos = 39242
for pattern in [r'\b_s\s*=', r'function\s+_s\b', r'const\s+_s\s*=', r'let\s+_s\s*=']:
    for m in re.finditer(pattern, js[:pos]):
        print("Match:", m.group(0), "at", m.start())
        print(js[m.start()-50:m.start()+350])
        print("="*60)
