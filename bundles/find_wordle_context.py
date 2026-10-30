import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r'D:\VocabApp\bundles\luyennguphap_ieltsDifficulty-BvB-6S0U.js', 'r', encoding='utf-8') as f:
    js = f.read()

idx = js.find('wordle')
if idx != -1:
    print(js[idx-100:idx+500])
