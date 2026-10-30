import sys
sys.stdout.reconfigure(encoding='utf-8')

with open(r'D:\VocabApp\bundles\luyentu_Practice.BqcUMqGZ.js', 'r', encoding='utf-8') as f:
    js = f.read()

idx = js.find('getNextSrsLevel:_s')
if idx != -1:
    print("Found getNextSrsLevel:_s at", idx)
    print(js[idx-600:idx+200])
