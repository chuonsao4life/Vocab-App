import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('src/data/grammar-curriculum.json', encoding='utf-8') as f:
    data = json.load(f)

books = data.get('books', [])
for b in books:
    if b.get('id') == 'destination-b2':
        units = b.get('units', [])
        print(f"Total units in destination-b2: {len(units)}")
        for u in units:
            print(f"  {u['id']}: {u['title']} ({len(u.get('exercises', []))} exercises)")




