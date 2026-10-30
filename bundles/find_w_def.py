import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r'D:\VocabApp\bundles\luyentu_roadmapSrsStart.DwZNskhA.js', 'r', encoding='utf-8') as f:
    js = f.read()

pos = 24655
idx = js.rfind('function W(', 0, pos)
if idx == -1:
    idx = js.rfind('const W=', 0, pos)
if idx == -1:
    idx = js.rfind('var W=', 0, pos)

print("Found W at:", idx)
print(js[idx:idx+800])
