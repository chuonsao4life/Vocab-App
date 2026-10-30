import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r'D:\VocabApp\bundles\luyentu_roadmapSrsStart.DwZNskhA.js', 'r', encoding='utf-8') as f:
    js = f.read()

idx1 = js.find('Ze={')
idx2 = js.find('function W(e)', idx1)
print(js[idx1:idx2])
