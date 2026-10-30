import sys
import re

sys.stdout.reconfigure(encoding='utf-8')

with open(r'D:\VocabApp\bundles\luyennguphap_DictationPracticePage-22iEp_hB.js', 'r', encoding='utf-8') as f:
    js = f.read()

for func in ['Ia', 'Ra', 'br', 'DictationModeGuide', 'DictationMode']:
    for pattern in [rf'function\s+{func}\b', rf'\bconst\s+{func}\s*=', rf'\blet\s+{func}\s*=']:
        for m in re.finditer(pattern, js):
            print(f"=== {func} at {m.start()} ===")
            print(js[m.start():m.start()+1500])
            print("="*60)
