import re
import os

with open(r'D:\VocabApp\bundles\luyentu_index.js', 'r', encoding='utf-8') as f:
    js = f.read()

print(f"Total luyentu_index.js length: {len(js)} characters")

keywords = [
    "level", "srs", "interval", "review", "leitner", "due", "next_review", "nextReview",
    "coin", "reward", "score", "crossword", "streak",
    "anki", "excel", "csv", "xlsx",
    "/api/", "baseUrl", "BASE_URL", "headers", "Authorization", "Bearer"
]

for kw in keywords:
    matches = [m.start() for m in re.finditer(re.escape(kw), js, re.IGNORECASE)]
    print(f"Keyword '{kw}': {len(matches)} occurrences")
