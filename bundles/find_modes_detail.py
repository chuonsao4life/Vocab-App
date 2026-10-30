import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r'D:\VocabApp\bundles\luyennguphap_DictationPracticePage-22iEp_hB.js', 'r', encoding='utf-8') as f:
    js = f.read()

idx = js.find('["easy","medium","hard"]')
print("Found easy/medium/hard at:", idx)
print(js[idx-1000:idx+1500])
