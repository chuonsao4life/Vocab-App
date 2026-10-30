import re

with open(r'D:\VocabApp\bundles\luyentu_index.js', 'r', encoding='utf-8') as f:
    js = f.read()

# Find Q4 definition
idx = js.find('API_BASE_URL:za')
if idx != -1:
    snippet = js[idx-200:idx+1500]
    with open(r'D:\VocabApp\bundles\luyentu_api_objects.txt', 'w', encoding='utf-8') as out:
        out.write(snippet)
    print("Found API_BASE_URL definition!")
else:
    print("Not found")
