import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r'D:\VocabApp\bundles\luyentu_SharedMatchingGame.zhP2RgHm.js', 'r', encoding='utf-8') as f:
    js = f.read()

print("Matching Game length:", len(js))
print(js[:3500])
