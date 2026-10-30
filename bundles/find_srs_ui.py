import re

with open(r'D:\VocabApp\bundles\luyentu_index.js', 'r', encoding='utf-8') as f:
    js = f.read()

# Let's search for SRS level labels and descriptions in UI
# e.g., "Level 0", "Level 1", "Chưa học", "Đang học", "Thành thạo", etc.
for m in re.finditer(r'(?:SRS|Spaced Repetition|Cấp độ nhớ|cấp độ|level5ReviewDays)', js, re.IGNORECASE):
    s = max(0, m.start() - 200)
    e = min(len(js), m.end() + 300)
    snippet = js[s:e]
    if any(k in snippet for k in ['ngày', 'giờ', 'cấp', 'khoảng', 'chưa', 'nhớ', 'thành thạo', 'level', 'Level']):
        print(snippet)
        print("="*60)
