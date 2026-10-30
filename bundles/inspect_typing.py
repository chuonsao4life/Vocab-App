import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r'D:\VocabApp\bundles\luyentu_SharedTypingGame.Davalw91.js', 'r', encoding='utf-8') as f:
    js = f.read()

print("Typing Game length:", len(js))
print(js[:3000])
