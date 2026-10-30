import re
import os

with open(r'D:\VocabApp\bundles\luyennguphap_index.js', 'r', encoding='utf-8') as f:
    js = f.read()

print(f"Total luyennguphap_index.js length: {len(js)} characters")

keywords = [
    "dictation", "cloze", "shadowing", "youtube", "transcript", "subtitle",
    "ielts", "writing", "task1", "task2", "task 1", "task 2",
    "grammar", "newspaper", "article", "song ngu", "bilingual",
    "/api/", "baseUrl", "BASE_URL", "headers", "Authorization", "Bearer"
]

for kw in keywords:
    matches = [m.start() for m in re.finditer(re.escape(kw), js, re.IGNORECASE)]
    print(f"Keyword '{kw}': {len(matches)} occurrences")
