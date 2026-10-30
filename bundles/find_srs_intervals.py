import re

with open(r'D:\VocabApp\bundles\luyentu_index.js', 'r', encoding='utf-8') as f:
    js = f.read()

# Let's search for "Cấp 0" or "Cấp 1" or SRS level tooltip/labels
for m in re.finditer(r'(?:Cấp\s*[0-5]|Level\s*[0-5]|srsLevel|level[0-5]|cấp\s*[0-5])', js):
    snippet = js[max(0, m.start()-50):min(len(js), m.end()+150)]
    if any(k in snippet for k in ['ngày', 'giờ', 'phút', 'tuần', 'tháng', 'days', 'hours', 'interval', 'next', 'review', 'mô tả', 'tooltip', 'label']):
        print(snippet)
        print('-'*50)
