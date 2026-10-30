import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r'D:\VocabApp\bundles\luyentu_SharedFlashcardGame.B12y5KRL.js', 'r', encoding='utf-8') as f:
    js = f.read()

print(js[2000:6000])
