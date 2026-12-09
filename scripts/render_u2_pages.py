import fitz

doc = fitz.open('docs/destination-b2.pdf')

# Let's check pages 11 to 18 (0-indexed)
print(f"Total pages: {len(doc)}")
for i in range(11, 18):
    page = doc[i]
    pix = page.get_pixmap(dpi=150)
    out_path = f"scripts/page_{i+1:03d}.png"
    pix.save(out_path)
    print(f"Rendered page {i+1} to {out_path}")
