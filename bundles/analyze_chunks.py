import re
import os

for name in ['luyentu_index.js', 'luyennguphap_index.js']:
    filepath = os.path.join(r'D:\VocabApp\bundles', name)
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    chunks = set(re.findall(r'["\'](/assets/[^"\']+\.js|[a-zA-Z0-9_\-\.]+\.js)["\']', content))
    print(name, 'found chunk candidates:', len(chunks))
    for c in sorted(chunks):
        print('  ', c)
