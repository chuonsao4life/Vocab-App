import urllib.request
import os
import sys

sys.stdout.reconfigure(encoding='utf-8')

url = "https://luyentu.com/assets/quizOptions.DYQ6f7sW.js"
dest = r'D:\VocabApp\bundles\luyentu_quizOptions.DYQ6f7sW.js'
headers = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    "Referer": "https://luyentu.com/practice"
}
req = urllib.request.Request(url, headers=headers)
with urllib.request.urlopen(req) as resp, open(dest, 'wb') as f:
    f.write(resp.read())

print("Downloaded quizOptions.DYQ6f7sW.js:", os.path.getsize(dest), "bytes")
with open(dest, 'r', encoding='utf-8') as f:
    content = f.read()
print(content[:2500])
