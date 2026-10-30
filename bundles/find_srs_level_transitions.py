import sys
sys.stdout.reconfigure(encoding='utf-8')

with open(r'D:\VocabApp\bundles\luyentu_roadmapSrsStart.DwZNskhA.js', 'r', encoding='utf-8') as f:
    js = f.read()

for target in ['getNextSrsLevel', 'getCurrentSrsLevel', 'calculateNextSrs', 'updateSRS']:
    idx = 0
    while True:
        idx = js.find(target, idx)
        if idx == -1:
            break
        print(f"Target: {target} at {idx}")
        print(js[max(0, idx-100):min(len(js), idx+300)])
        print("="*60)
        idx += len(target)
