#!/usr/bin/env python3
"""src/index.template.html + src/partials/*.html  ->  index.html
চালাতে: python3 build.py   (শুধু partials এডিট করলে দরকার)"""
import re, pathlib
base = pathlib.Path(__file__).parent
tpl = (base / "src" / "index.template.html").read_text(encoding="utf-8")
def inc(m):
    return (base / "src" / m.group(1)).read_text(encoding="utf-8").rstrip("\n")
out = re.sub(r"[ \t]*<!-- @include (\S+) -->", inc, tpl)
(base / "index.html").write_text(out, encoding="utf-8", newline="\n")
print("index.html তৈরি হয়েছে")
