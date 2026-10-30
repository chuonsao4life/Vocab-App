import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r'D:\VocabApp\bundles\luyennguphap_DictationPracticePage-22iEp_hB.js', 'r', encoding='utf-8') as f:
    js = f.read()

idx = js.find('const Os=')
if idx == -1:
    idx = js.find('Os=')

print("Found Os at:", idx)
print(js[idx-100:idx+1500])
