import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r'D:\VocabApp\bundles\luyentu_SharedListeningGame.DfZpQgB2.js', 'r', encoding='utf-8') as f:
    js = f.read()

print("Listening Game length:", len(js))
print(js[:3000])
