import os
import urllib.request
import re
import time

out_dir = r'D:\VocabApp\bundles'
headers = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    "Accept": "*/*"
}

def download_file(url, dest, referer):
    req_headers = {**headers, "Referer": referer}
    req = urllib.request.Request(url, headers=req_headers)
    with urllib.request.urlopen(req) as resp, open(dest, 'wb') as f:
        f.write(resp.read())

# 1. luyentu chunks
with open(os.path.join(out_dir, 'luyentu_index.js'), 'r', encoding='utf-8') as f:
    js_luyentu = f.read()

deps_luyentu = re.findall(r'"assets/[^"]+\.js"', js_luyentu[:2000])
print(f"Downloading {len(deps_luyentu)} chunks for luyentu...")
for d in deps_luyentu:
    path = d.strip('"')
    url = f"https://luyentu.com/{path}"
    filename = os.path.basename(path)
    dest = os.path.join(out_dir, "luyentu_" + filename)
    try:
        download_file(url, dest, "https://luyentu.com/home")
        size = os.path.getsize(dest)
        print(f"  OK {filename} ({size} bytes)")
    except Exception as e:
        print(f"  FAIL {filename}: {e}")

# 2. luyennguphap chunks
with open(os.path.join(out_dir, 'luyennguphap_index.js'), 'r', encoding='utf-8') as f:
    js_luyennguphap = f.read()

deps_luyennguphap = re.findall(r'"assets/[^"]+\.js"', js_luyennguphap[:2000])
print(f"Downloading {len(deps_luyennguphap)} chunks for luyennguphap...")
for d in deps_luyennguphap:
    path = d.strip('"')
    url = f"https://luyennguphap.com/{path}"
    filename = os.path.basename(path)
    dest = os.path.join(out_dir, "luyennguphap_" + filename)
    try:
        download_file(url, dest, "https://luyennguphap.com/")
        size = os.path.getsize(dest)
        print(f"  OK {filename} ({size} bytes)")
    except Exception as e:
        print(f"  FAIL {filename}: {e}")

print("All chunks downloaded successfully!")
