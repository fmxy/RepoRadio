"""Write a portable offline edition to the path supplied on the command line."""
from base64 import b64encode
from pathlib import Path
import sys

root = Path(__file__).resolve().parents[1]
output = Path(sys.argv[1]).resolve()
if output == root / "index.html":
    raise SystemExit("Pick a new output file to keep the source intact.")
html = (root / "index.html").read_text()
css = (root / "style.css").read_text()
html = html.replace('<link rel="stylesheet" href="style.css">', '<style>' + css + '</style>')
for script in ["icons.js", "episodes.js", "app.js"]:
    html = html.replace(f'<script src="{script}"></script>',
                        '<script>' + (root / script).read_text() + '</script>')
for folder in ("art", "audio"):
    for path in (root / folder).iterdir():
        if path.suffix == ".txt":
            html = html.replace("</head>", "<!--\n" + path.read_text() + "\n-->\n</head>")
        elif path.suffix in (".ttf", ".mp3", ".jpg"):
            mime = {".ttf": "font/ttf", ".mp3": "audio/mpeg", ".jpg": "image/jpeg"}[path.suffix]
            url = f"data:{mime};base64," + b64encode(path.read_bytes()).decode()
            html = html.replace(str(path.relative_to(root)), url)
output.write_text(html)
