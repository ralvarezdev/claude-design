#!/usr/bin/env python3
"""Check design-system/registry.js against the files on disk. Stdlib only, read-only.

Errors (exit 1): unregistered card/kit html, missing files, duplicate ids, unknown group,
module missing from components/ or from components/index.css, ready card that does not link
colors_and_type.css + components, or that carries hard-coded Tokyo Night colours.
Usage: python3 scripts/check-registry.py [design-system-dir]
"""
import json, re, sys
from pathlib import Path

root = Path(sys.argv[1] if len(sys.argv) > 1 else "design-system")
errors, warns = [], []

src = (root / "registry.js").read_text()
reg = json.loads(src.split("window.DS_REGISTRY =", 1)[1].rsplit(";", 1)[0])
items, groups, modules = reg["items"], {g["id"] for g in reg["groups"]}, {m["id"] for m in reg["modules"]}

# 1. ids, paths, groups
seen = set()
for it in items:
    if it["id"] in seen: errors.append(f"duplicate id {it['id']}")
    seen.add(it["id"])
    if it["group"] not in groups: errors.append(f"{it['id']}: unknown group {it['group']}")
    if not (root / it["path"]).is_file(): errors.append(f"{it['id']}: missing file {it['path']}")
    for m in it.get("modules", []):
        if m not in modules: errors.append(f"{it['id']}: module '{m}' not in registry.modules")

# 2. every html on disk is registered
reg_paths = {it["path"] for it in items}
for f in sorted(list((root / "preview").glob("*.html")) + list((root / "ui_kits").glob("*/*.html"))):
    rel = f.relative_to(root).as_posix()
    if rel not in reg_paths: errors.append(f"unregistered: {rel}")

# 3. modules <-> files <-> components/index.css
index = (root / "components/index.css").read_text()
imported = set(re.findall(r"@import url\('([\w-]+)\.css'\)", index))
GLOBAL = {"index", "text", "brand-mark"}
files = {p.stem for p in (root / "components").glob("*.css")} - GLOBAL
for m in modules:
    if m not in files: errors.append(f"module {m}: components/{m}.css missing")
    if m not in imported: errors.append(f"module {m}: not imported in components/index.css")
for f in sorted(files - modules): errors.append(f"components/{f}.css not listed in registry.modules")
for f in sorted(files):
    if (root / f"components/{f}.css").stat().st_size < 400: warns.append(f"components/{f}.css looks like a stub")

# 4. ready items
HARD = re.compile(r"#(7aa2f7|bb9af7|7dcfff|a8c4ff|9ece6a|e0af68|f7768e|04050d|080b18|0c1020|14182a|dce6ff|8892c8|3a3f62|181d35|232a4d|181825)\b", re.I)
for it in items:
    if it["status"] != "ready" or it["type"] != "card": continue
    t = (root / it["path"]).read_text()
    if "colors_and_type.css" not in t: errors.append(f"{it['id']}: does not link colors_and_type.css")
    if "components/" not in t: errors.append(f"{it['id']}: does not link components/")
    if "theme-picker.js" not in t: warns.append(f"{it['id']}: no theme-picker.js (cannot be driven by the gallery)")
    body = re.sub(r"/\*.*?\*/", "", t, flags=re.S)
    hit = sorted(set(HARD.findall(body)))
    if hit: errors.append(f"{it['id']}: hard-coded colours {hit}")

for w in warns: print("warn:", w)
for e in errors: print("ERROR:", e)
print(f"{len(items)} items, {len(modules)} modules, {len(errors)} errors, {len(warns)} warnings")
sys.exit(1 if errors else 0)
