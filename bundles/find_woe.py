with open(r'D:\VocabApp\bundles\luyentu_index.js', 'r', encoding='utf-8') as f:
    js = f.read()

for prefix in ['function Woe(', 'var Woe=', 'const Woe=', 'let Woe=']:
    idx = js.find(prefix)
    if idx != -1:
        print(f"Found {prefix} at {idx}")
        print(js[idx:idx+3500])
        break
