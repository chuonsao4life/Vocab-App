import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r'D:\VocabApp\bundles\luyennguphap_DictationModeGuide-k_CAAedA.js', 'r', encoding='utf-8') as f:
    js = f.read()

print("DictationModeGuide length:", len(js))
print(js)
