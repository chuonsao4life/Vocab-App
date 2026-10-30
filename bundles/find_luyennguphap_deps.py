import sys
sys.stdout.reconfigure(encoding='utf-8')

with open(r'D:\VocabApp\bundles\luyennguphap_index.js', 'r', encoding='utf-8') as f:
    js = f.read()

idx = js.find('__vite__mapDeps')
if idx != -1:
    print("Found __vite__mapDeps at:", idx)
    print(js[idx:idx+2500])
else:
    print("__vite__mapDeps not found in luyennguphap")
