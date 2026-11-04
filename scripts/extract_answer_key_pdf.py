import pymupdf
import os

pdf_path = "docs/destination-b2.pdf"
output_pdf_path = "destination_b2_key_only.pdf"

# Pages 228 to 255 in 1-based index -> 227 to 254 in 0-based index
start_page = 227 # page 228 (Tests Answer Key)
end_page = 254   # page 255 (Unit 28 & Progress Tests final page)

print(f"Opening {pdf_path}...")
doc = pymupdf.open(pdf_path)
print(f"Total pages in original PDF: {len(doc)}")

key_doc = pymupdf.open()
key_doc.insert_pdf(doc, from_page=start_page, to_page=end_page)
key_doc.save(output_pdf_path)
key_doc.close()
doc.close()

print(f"Successfully saved {output_pdf_path} with {end_page - start_page + 1} pages ({os.path.getsize(output_pdf_path)} bytes).")
