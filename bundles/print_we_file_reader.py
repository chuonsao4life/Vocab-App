import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r'D:\VocabApp\bundles\luyentu_Words.Wi53LOQW.js', 'r', encoding='utf-8') as f:
    js = f.read()

idx = js.find('We=l=>{const r=l.target.files[0]')
if idx != -1:
    print(js[idx:idx+2500])
