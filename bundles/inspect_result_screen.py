import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r'D:\VocabApp\bundles\luyentu_GameResultScreen.hNHpK1i-.js', 'r', encoding='utf-8') as f:
    js = f.read()

print("GameResultScreen length:", len(js))
print(js[:3000])
