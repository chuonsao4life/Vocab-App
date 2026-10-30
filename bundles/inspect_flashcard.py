import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r'D:\VocabApp\bundles\luyentu_SharedFlashcardGame.B12y5KRL.js', 'r', encoding='utf-8') as f:
    js = f.read()

print("Flashcard Game length:", len(js))
print("Sample content:\n", js[:2000])
