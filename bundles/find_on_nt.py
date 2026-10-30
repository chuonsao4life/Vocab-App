import sys
sys.stdout.reconfigure(encoding='utf-8')

with open(r'D:\VocabApp\bundles\luyentu_roadmapSrsStart.DwZNskhA.js', 'r', encoding='utf-8') as f:
    js = f.read()

idx = js.find('va=({value:e,onApply:t,compact:r=!1})')
if idx != -1:
    print(js[idx-1000:idx])
