import os
import urllib.request
import re

out_dir = r'D:\VocabApp\bundles'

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
    if not os.path.exists(dest):
        try:
            urllib.request.urlretrieve(url, dest)
            print(f"  Downloaded {filename}")
        except Exception as e:
            print(f"  Failed {filename}: {e}")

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
    if not os.path.exists(dest):
        try:
            urllib.request.urlretrieve(url, dest)
            print(f"  Downloaded {filename}")
        except Exception as e:
            print(f"  Failed {filename}: {e}")

print("Done downloading all chunks!")
