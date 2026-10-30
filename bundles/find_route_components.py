import re
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r'D:\VocabApp\bundles\luyentu_index.js', 'r', encoding='utf-8') as f:
    js = f.read()

for route in ['/games', '/quiz', '/practice', '/roadmap']:
    idx = js.find(f'path:"{route}"')
    if idx == -1:
        idx = js.find(f"path:'{route}'")
    if idx != -1:
        snippet = js[max(0, idx-100):min(len(js), idx+300)]
        print(f"Route {route}:")
        print(snippet)
        print("="*60)
