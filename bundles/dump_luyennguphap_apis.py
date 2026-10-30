with open(r'D:\VocabApp\bundles\luyennguphap_index.js', 'r', encoding='utf-8') as f:
    js = f.read()

idx = js.find('Fh="https://apinguphap.luyentu.com"')
if idx != -1:
    snippet = js[idx:idx+15000]
    with open(r'D:\VocabApp\bundles\luyennguphap_all_apis.txt', 'w', encoding='utf-8') as out:
        out.write(snippet)
    print("Found luyennguphap APIs snippet!")
else:
    print("Not found")
