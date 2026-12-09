import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('scripts/u7_web_dump.txt', encoding='utf-8') as f:
    u7_lines = [l.strip() for l in f if l.strip()]

with open('scripts/u8_web_dump.txt', encoding='utf-8') as f:
    u8_lines = [l.strip() for l in f if l.strip()]

print(f"U7 lines: {len(u7_lines) - 1}")
print(f"U8 lines: {len(u8_lines) - 1}")
