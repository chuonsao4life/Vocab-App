import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r'D:\VocabApp\bundles\luyentu_SharedQuizGame.BE38mzmg.js', 'r', encoding='utf-8') as f:
    js = f.read()

idx = js.find('Tn=({allowFinishEarly:')
if idx != -1:
    print(js[idx:idx+4500])
