import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r'D:\VocabApp\bundles\luyentu_roadmapSrsStart.DwZNskhA.js', 'r', encoding='utf-8') as f:
    js = f.read()

pos = 23150
idx = js.rfind('Ze=', 0, pos)
print("Found Ze= at:", idx)
print(js[idx:idx+1500])
