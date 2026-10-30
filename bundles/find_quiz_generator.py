import sys
import re

sys.stdout.reconfigure(encoding='utf-8')

with open(r'D:\VocabApp\bundles\luyentu_SharedQuizGame.BE38mzmg.js', 'r', encoding='utf-8') as f:
    js = f.read()

# Search for shuffle, filter, distractors, options
for m in re.finditer(r'(?:options|distractor|shuffle|quizMode)', js):
    s = max(0, m.start() - 100)
    e = min(len(js), m.end() + 250)
    if 'Math.random' in js[s:e] or 'sort(' in js[s:e] or 'filter(' in js[s:e]:
        print(js[s:e])
        print("="*60)
