import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r'D:\VocabApp\bundles\luyentu_SharedQuizGame.BE38mzmg.js', 'r', encoding='utf-8') as f:
    js = f.read()

print(js[7500:13000])
