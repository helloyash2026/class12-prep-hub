"""Builds the offline one-file edition (dist/Class12-Study-Hub.html) from this folder.
Run from the project folder:  python3 tools/build_single_file.py
The PDF viewer is stored inside it without running, and loads only when a paper is opened."""
import os, re
here = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
read = lambda p: open(os.path.join(here, p), encoding="utf-8").read()
s = read("index.html")
s = re.sub(r'<link rel="(manifest|apple-touch-icon)"[^>]*>\n?', "", s)  # app-install links need the website, not a saved file
s = re.sub(r'<link rel="stylesheet" href="(css/[^"]+)">', lambda m: "<style>\n" + read(m.group(1)) + "</style>", s)
i = s.rfind("</body>")
s = s[:i] + '<script src="js/pdfjs-worker.js"></script><script src="js/pdfjs.js"></script>\n' + s[i:]
def inline(m):
    name = m.group(1); code = read(name).replace("</script", "<\\/script")
    if name.endswith(("pdfjs.js", "pdfjs-worker.js")):
        return '<script type="text/plain" id="%s">\n%s\n</script>' % ("lazy-pdfjs" if name.endswith("/pdfjs.js") else "lazy-pdfworker", code)
    return "<script>\n" + code + "\n</script>"
out = re.sub(r'<script src="([^"]+)"></script>', inline, s)
os.makedirs(os.path.join(here, "dist"), exist_ok=True)
path = os.path.join(here, "dist", "Class12-Study-Hub.html")
open(path, "w", encoding="utf-8").write(out)
print("Wrote", path, round(len(out) / 1e6, 2), "MB")
