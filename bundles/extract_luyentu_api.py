import re

with open(r'D:\VocabApp\bundles\luyentu_index.js', 'r', encoding='utf-8') as f:
    js = f.read()

print("--- BASE URL & API ENDPOINTS IN LUYENTU ---")
for m in re.finditer(r'(?:https?://[a-zA-Z0-9_\-\./]+|/api/[a-zA-Z0-9_\-\./]+|baseUrl[^,;{}]+|BASE_URL[^,;{}]+)', js):
    snippet = js[max(0, m.start()-50):min(len(js), m.end()+100)]
    print(snippet)
    print("="*60)
