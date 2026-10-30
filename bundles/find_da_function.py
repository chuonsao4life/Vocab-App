import sys
sys.stdout.reconfigure(encoding='utf-8')

with open(r'D:\VocabApp\bundles\luyentu_roadmapSrsStart.DwZNskhA.js', 'r', encoding='utf-8') as f:
    js = f.read()

idx = js.find('function da(e,t=0)')
if idx != -1:
    print(js[idx:idx+800])
