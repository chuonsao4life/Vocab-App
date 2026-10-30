import re

with open(r'D:\VocabApp\bundles\luyentu_index.js', 'r', encoding='utf-8') as f:
    js = f.read()

# Find all string literals containing 'srs' or 'SRS'
strings = set(re.findall(r'["\']([^"\']*(?:srs|SRS)[^"\']*)["\']', js))
for s in sorted(strings):
    print(repr(s))
