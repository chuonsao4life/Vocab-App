import fitz
import sys

sys.stdout.reconfigure(encoding='utf-8')
doc = fitz.open('docs/destination-b2.pdf')

# Render PDF pages 30 to 48 and check which ones have Unit 5 and Unit 7
for p in range(30, 52):
    pix = doc[p].get_pixmap(dpi=150)
    # Check text if any or save
    out = f"scripts/des_page_{p+1}.png"
    pix.save(out)
    print(f"Rendered PDF page {p+1} to {out}")
