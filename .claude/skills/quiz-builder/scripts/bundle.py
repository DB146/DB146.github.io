#!/usr/bin/env python3
"""Nhúng sẵn các file đề vào engine để mở ra là có đề ngay, không cần nạp file.

Dùng:
  python bundle.py ra.html de1.html de2.html ...
  python bundle.py ra.html thu_muc_chua_de/

Engine gốc (index.html của repo) không bị sửa; chỉ bản sao mới có đề nhúng sẵn.
"""
import json
import re
import sys
from pathlib import Path

ENGINE = Path(__file__).resolve().parents[4] / "index.html"  # engine của repo
PLACEHOLDER = '<script type="application/json" id="bundle">[]</script>'
QUIZ = re.compile(r'<script type="application/json" id="quiz">(.*?)</script>', re.S)


def main():
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    out, srcs = Path(sys.argv[1]), []
    for p in map(Path, sys.argv[2:]):
        srcs += sorted(p.glob("*.html")) if p.is_dir() else [p]
    sets = []
    for p in srcs:
        m = QUIZ.search(p.read_text(encoding="utf-8"))
        if not m:
            sys.exit(f"{p}: không phải file đề (không thấy khối #quiz)")
        d = json.loads(m.group(1))
        sets.append({"title": d["title"], "questions": d["questions"]})
    page = ENGINE.read_text(encoding="utf-8")
    if PLACEHOLDER not in page:
        sys.exit("index.html thiếu khối #bundle")
    data = json.dumps(sets, ensure_ascii=False).replace("</", "<\\/")
    out.write_text(page.replace(PLACEHOLDER, f'<script type="application/json" id="bundle">{data}</script>'), encoding="utf-8")
    print(f"Đã tạo {out} với {len(sets)} đề: " + ", ".join(s["title"] for s in sets))


if __name__ == "__main__":
    main()
