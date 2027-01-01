#!/usr/bin/env python3
"""Build index.html = doctype wrapper + app.html with modules/*.css and modules/*.js injected.
Usage: python3 build.py [out.html]   (default: index.html next to this file)"""
import sys, pathlib
d = pathlib.Path(__file__).resolve().parent
src = (d / "app.html").read_text()
mods = sorted((d / "modules").glob("*"))
css = "\n".join(f"/* ---- modules/{m.name} ---- */\n" + m.read_text() for m in mods if m.suffix == ".css")
js = "\n".join(f"/* ---- modules/{m.name} ---- */\n" + m.read_text() for m in mods if m.suffix == ".js")
assert "/*@MODULE_CSS@*/" in src and "/*@MODULE_JS@*/" in src
out = src.replace("/*@MODULE_CSS@*/", css).replace("/*@MODULE_JS@*/", js)
head = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><link rel="icon" href="assets/favicon.ico" sizes="48x48"><link rel="icon" href="assets/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="assets/apple-touch-icon.png"></head><body>'
dst = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else d / "index.html"
dst.write_text(head + out)
print(f"built {dst} ({len(mods)} module files)")
