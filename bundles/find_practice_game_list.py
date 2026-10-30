import sys
import re

sys.stdout.reconfigure(encoding='utf-8')

with open(r'D:\VocabApp\bundles\luyentu_Practice.BqcUMqGZ.js', 'r', encoding='utf-8') as f:
    js = f.read()

# Let's search for game titles in Practice.js
# e.g. title: "...", name: "...", gameType: "..."
matches = re.findall(r'title:\s*["\']([^"\']+)["\']', js)
print("Titles in Practice.js:")
for t in set(matches):
    print(" ", t)

matches2 = re.findall(r'["\'](Flashcard|Trắc nghiệm|Nối từ|Gõ từ|Nghe viết|Tổng hợp|Ô chữ|Crossword)[^"\']*["\']', js, re.IGNORECASE)
print("Game names in Practice.js:")
for g in set(matches2):
    print(" ", g)
