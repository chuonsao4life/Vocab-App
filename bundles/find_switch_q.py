import re
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r'D:\VocabApp\bundles\luyentu_roadmapSrsStart.DwZNskhA.js', 'r', encoding='utf-8') as f:
    js = f.read()

# Let's find switch(q) in roadmapSrsStart
idx = js.find('switch(q){case"flashcard"')
if idx != -1:
    print("Found switch(q) at", idx)
    print(js[idx-100:idx+1500])
