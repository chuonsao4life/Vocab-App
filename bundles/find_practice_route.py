with open(r'D:\VocabApp\bundles\luyentu_index.js', 'r', encoding='utf-8') as f:
    js = f.read()

target = 'path:"/practice",element:'
idx = js.find(target)
if idx != -1:
    print(js[idx-100:idx+400])
else:
    print("Not found")
