# SPDX-License-Identifier: MIT
from pathlib import Path
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
UI = ROOT / "cvat-ui"
html = (UI / "src/index.html").read_text(encoding="utf-8")
webpack = (UI / "webpack.config.js").read_text(encoding="utf-8")
app = (UI / "src/components/cvat-app.tsx").read_text(encoding="utf-8")
header = (UI / "src/components/header/header.tsx").read_text(encoding="utf-8")
mark = UI / "src/assets/prismatic-mark.svg"

assert "PRISMATIC" in html and "/assets/prismatic-mark.svg" in html
assert ET.parse(mark).getroot().tag.endswith("svg")
assert "src/assets/prismatic-mark.svg" in webpack
assert "path='/workspace'" in app
assert "path='/tasks/:tid/jobs/:jid'" in app
assert "path='/projects/:id'" in app
assert "prismatic-compact" in header and "prismatic-sidebar" in header
assert (ROOT / "LICENSE").is_file()
print("PRISMATIC static smoke checks passed.")
