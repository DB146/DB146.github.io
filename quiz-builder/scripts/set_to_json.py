#!/usr/bin/env python3
"""Lấy lại JSON từ một file đề .html đã có (ngược của build_set.py), để sửa rồi dựng lại.

Dùng:
  python set_to_json.py de.html [-o de.json]

Dùng khi người dùng báo "câu N của đề X sai đáp án": lấy JSON từ chính file đề họ đang có
(không dựng lại từ nguồn gốc, tránh vô tình đổi những chỗ khác), sửa đúng câu cần sửa,
rồi chạy build_set.py với cùng tên file. Nhớ kiểm tra giá trị cũ trước khi đổi.
"""
import argparse
import json
import re
import sys
from pathlib import Path

QUIZ = re.compile(r'<script type="application/json" id="quiz">(.*?)</script>', re.S)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("html")
    ap.add_argument("-o", "--output")
    a = ap.parse_args()
    m = QUIZ.search(Path(a.html).read_text(encoding="utf-8"))
    if not m:
        sys.exit(f"{a.html}: không phải file đề (không thấy khối #quiz)")
    data = json.loads(m.group(1))
    data.pop("format", None)
    out = Path(a.output) if a.output else Path(a.html).with_suffix(".json")
    out.write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"{out}: '{data['title']}' - {len(data['questions'])} câu")


if __name__ == "__main__":
    main()
