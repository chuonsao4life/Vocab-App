import sys
import re

sys.stdout.reconfigure(encoding='utf-8')

with open(r'D:\VocabApp\bundles\luyennguphap_DictationPracticePage-22iEp_hB.js', 'r', encoding='utf-8') as f:
    js = f.read()

print("DictationPracticePage length:", len(js))

# Search for cloze, level, blanks, shadowing, practiceLines
for term in ['practiceLines', 'segmentAudioUrls', 'cloze', 'level', 'đục lỗ', 'che từ', 'shadowing', 'mode']:
    matches = list(re.finditer(re.escape(term), js, re.IGNORECASE))
    print(f"Term '{term}': {len(matches)} matches")

print("\n--- Snippets for practiceLines ---")
for m in re.finditer(r'practiceLines', js):
    s = max(0, m.start() - 100)
    e = min(len(js), m.end() + 250)
    print(js[s:e])
    print('-'*50)
    break
