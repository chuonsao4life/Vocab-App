import sys
sys.stdout.reconfigure(encoding='utf-8')

with open(r'D:\VocabApp\bundles\luyentu_index.js', 'r', encoding='utf-8') as f:
    js = f.read()

idx = js.find('AL=')
if idx != -1:
    print(f"Found AL= at {idx}")
    print(js[idx-100:idx+1500])
else:
    print("AL= not found")
