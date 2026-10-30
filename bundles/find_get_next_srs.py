import os
import re
import sys

sys.stdout.reconfigure(encoding='utf-8')

bundle_dir = r'D:\VocabApp\bundles'
luyentu_files = [f for f in os.listdir(bundle_dir) if f.startswith('luyentu_') and f.endswith('.js')]

for fname in luyentu_files:
    fpath = os.path.join(bundle_dir, fname)
    with open(fpath, 'r', encoding='utf-8') as f:
        content = f.read()
    for m in re.finditer(r'getNextSrsLevel', content):
        s = max(0, m.start() - 100)
        e = min(len(content), m.end() + 200)
        print(f"File {fname}:")
        print(content[s:e])
        print("="*60)
