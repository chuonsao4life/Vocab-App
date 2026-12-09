with open('src/app/grammar/page.tsx', encoding='utf-8') as f:
    lines = f.readlines()

for i, l in enumerate(lines):
    if 'handleSubmitAnswer' in l or 'handleAnswer' in l or 'checkAnswer' in l or 'isCorrect' in l:
        print(f"Line {i+1}: {l.strip()[:100]}")
