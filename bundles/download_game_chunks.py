import urllib.request
import os

game_chunks = [
    "SharedFlashcardGame.B12y5KRL.js",
    "SharedTypingGame.Davalw91.js",
    "SharedListeningGame.DfZpQgB2.js",
    "SharedQuizGame.BE38mzmg.js",
    "SharedMatchingGame.zhP2RgHm.js",
    "SharedMixedGame.BJj1L72j.js"
]

out_dir = r'D:\VocabApp\bundles'
headers = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    "Referer": "https://luyentu.com/practice"
}

for c in game_chunks:
    url = f"https://luyentu.com/assets/{c}"
    dest = os.path.join(out_dir, "luyentu_" + c)
    req = urllib.request.Request(url, headers=headers)
    try:
        with urllib.request.urlopen(req) as resp, open(dest, 'wb') as f:
            f.write(resp.read())
        print(f"Downloaded {c}: {os.path.getsize(dest)} bytes")
    except Exception as e:
        print(f"Error {c}: {e}")
