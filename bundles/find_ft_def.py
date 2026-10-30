import sys
sys.stdout.reconfigure(encoding='utf-8')

with open(r'D:\VocabApp\bundles\luyentu_index.js', 'r', encoding='utf-8') as f:
    js = f.read()

pos = 793373
idx = js.rfind('function Ft(', 0, pos)
if idx == -1:
    idx = js.rfind('Ft=', 0, pos)

print("Found Ft definition at:", idx)
print(js[idx:idx+1500])
