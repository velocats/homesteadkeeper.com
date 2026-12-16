"""Add navigation independent of Chromium's accessibility heading hierarchy."""
import io
import json
import sys

from pypdf import PdfReader, PdfWriter

config = json.loads(sys.argv[1])
reader = PdfReader(io.BytesIO(sys.stdin.buffer.read()))
if len(reader.pages) != len(config["titles"]):
    raise ValueError("Unexpected printed page count")

writer = PdfWriter(reader, incremental=True)
writer.add_metadata({"/Title": config["title"], "/Author": "Quiet Tools LLC",
                     "/Subject": config["subject"]})
sections = config["sections"]
first_section = sections[0]["entries"][0]["number"] if sections else len(reader.pages) + 1
for index, title in enumerate(config["titles"][:first_section - 1]):
    writer.add_outline_item(title, index)
for section in sections:
    entries = section["entries"]
    parent = writer.add_outline_item(section["heading"], entries[0]["number"] - 1, is_open=False)
    for entry in entries:
        writer.add_outline_item(entry["title"], entry["number"] - 1, parent=parent)

output = io.BytesIO()
writer.write(output)
sys.stdout.buffer.write(output.getvalue())
