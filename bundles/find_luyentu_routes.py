import re
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r'D:\VocabApp\bundles\luyentu_index.js', 'r', encoding='utf-8') as f:
    js = f.read()

# Let's search for React Router routes: path: "..."
routes = set(re.findall(r'path:\s*["\']([^"\']+)["\']', js))
print("--- React Router Paths in luyentu ---")
for r in sorted(routes):
    print(r)
