import re

with open(r'D:\VocabApp\bundles\luyennguphap_index.js', 'r', encoding='utf-8') as f:
    js = f.read()

print("--- AXIOS / API IN LUYENNGUPHAP ---")
for m in re.finditer(r'(?:baseURL|create\(|\.get\(|\.post\(|\.put\(|\.patch\(|\.delete\()', js):
    snippet = js[max(0, m.start()-40):min(len(js), m.end()+120)]
    if any(k in snippet for k in ['/dictation', '/ielts', '/grammar', '/writing', '/news', '/article', '/auth', '/api']):
        print(snippet)
        print("="*60)
