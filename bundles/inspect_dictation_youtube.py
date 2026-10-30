import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r'D:\VocabApp\bundles\luyennguphap_DictationYoutubePage-DbRezTTa.js', 'r', encoding='utf-8') as f:
    js = f.read()

print("DictationYoutubePage length:", len(js))
print(js[:3500])
