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
    
    # Look for interval patterns: [0, 1, 3, 7, ...] or days calculation
    matches = re.findall(r'(?:\[\s*0\s*,\s*1\s*,\s*\d+[^\]]*\]|\[\s*1\s*,\s*\d+\s*,\s*\d+[^\]]*\]|srsLevel|srs_level)', content)
    if len(matches) > 0:
        print(f"=== File: {fname} ===")
        for m in re.finditer(r'(?:srsLevel|srs_level|nextReview|level\s*[0-5]|cấp\s*[0-5])', content, re.IGNORECASE):
            s = max(0, m.start() - 100)
            e = min(len(content), m.end() + 200)
            snippet = content[s:e]
            if any(k in snippet for k in ['ngày', 'giờ', 'day', 'hour', 'interval', 'step', 'thời gian', 'cấp độ', 'box']):
                print(snippet)
                print('-'*40)
