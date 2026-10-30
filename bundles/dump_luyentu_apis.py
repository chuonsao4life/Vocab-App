import re

with open(r'D:\VocabApp\bundles\luyentu_index.js', 'r', encoding='utf-8') as f:
    js = f.read()

# Let's find where j is created and interceptors
j_idx = js.find('j=ut.create(')
if j_idx != -1:
    snippet = js[j_idx:j_idx+12000]
    with open(r'D:\VocabApp\bundles\luyentu_all_apis.txt', 'w', encoding='utf-8') as out:
        out.write(snippet)
    print("Found j and all APIs snippet!")
else:
    print("j=ut.create not found")
