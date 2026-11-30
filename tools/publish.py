#!/usr/bin/env python3
"""Đưa file đề (.html) vào kho de/, cập nhật de/index.json, tùy chọn commit + push.

Dùng:
  python tools/publish.py --subject "Pháp luật đại cương" de1.html de2.html [--push]
  python tools/publish.py [--push]      # chỉ dựng lại de/index.json (sau khi xóa/đổi file)

Đề trùng title với đề đã có thì ghi đè đúng file cũ (--subject không đổi chỗ đề đó).
--push: kéo bản mới nhất, commit riêng thư mục de/ rồi push lên nhánh hiện tại.
"""
import argparse
import json
import re
import subprocess
import sys
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DE = ROOT / "de"
INDEX = DE / "index.json"
QUIZ = re.compile(r'<script type="application/json" id="quiz">(.*?)</script>', re.S)


def slug(s):
    s = unicodedata.normalize("NFKD", s.replace("đ", "d").replace("Đ", "D"))
    s = "".join(c for c in s if not unicodedata.combining(c))
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")


def natural(s):
    return [int(p) if p.isdigit() else p for p in re.split(r"(\d+)", slug(s))]


def read_set(path):
    m = QUIZ.search(path.read_text(encoding="utf-8"))
    if not m:
        sys.exit(f"{path}: không phải file đề (không thấy khối #quiz)")
    d = json.loads(m.group(1))
    if not d.get("title") or not d.get("questions"):
        sys.exit(f"{path}: đề thiếu title hoặc questions")
    return d


def load_subjects():
    return json.loads(INDEX.read_text(encoding="utf-8")).get("subjects", {}) if INDEX.exists() else {}


def existing():
    """title -> đường dẫn file đề trong kho."""
    found = {}
    for p in sorted(DE.rglob("*.html")):
        t = read_set(p)["title"]
        if t in found:
            sys.exit(f"Trùng title '{t}': {found[t]} và {p}")
        found[t] = p
    return found


def add(files, subject):
    have = existing()
    # kiểm tra hết trước khi ghi, để lỗi giữa chừng không để lại kho dở dang
    plan = {}
    for f in map(Path, files):
        title = read_set(f)["title"]
        dest = have.get(title)
        if not dest:
            if not subject or not slug(subject):
                sys.exit(f"'{title}' là đề mới: cần --subject \"Tên môn\"")
            dest = DE / slug(subject) / (slug(title) + ".html")
            if dest.exists() or dest in plan:
                sys.exit(f"'{title}': tên file {dest.name} đã dùng cho đề khác")
        if dest in plan:
            sys.exit(f"Hai file đầu vào cùng title '{title}'")
        plan[dest] = (f.read_bytes(), title, title in have)
    for dest, (data, title, replaced) in plan.items():
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_bytes(data)
        print(("Ghi đè " if replaced else "Thêm ") + f"{dest.relative_to(ROOT)}  ({title})")
    return [t for _, t, _ in plan.values()]


def reindex(subject):
    names = load_subjects()
    if subject:
        names[slug(subject)] = subject
    sets = []
    for title, p in existing().items():
        folder = p.parent.relative_to(DE).as_posix()
        sets.append({"title": title, "subject": folder, "file": p.relative_to(ROOT).as_posix(),
                     "count": len(read_set(p)["questions"])})
    sets.sort(key=lambda s: (s["subject"], natural(s["title"])))
    subjects = {k: names.get(k, k) for k in sorted({s["subject"] for s in sets})}
    DE.mkdir(exist_ok=True)
    INDEX.write_text(json.dumps({"subjects": subjects, "sets": sets}, ensure_ascii=False, indent=1) + "\n",
                     encoding="utf-8")
    print(f"de/index.json: {len(sets)} đề")


def git(*args, check=True):
    return subprocess.run(["git", "-C", str(ROOT), *args], check=check)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("files", nargs="*")
    ap.add_argument("--subject")
    ap.add_argument("--push", action="store_true")
    a = ap.parse_args()
    files = [str(Path(f).resolve()) for f in a.files]
    if a.push:
        git("pull", "--ff-only")
    titles = add(files, a.subject) if files else []
    reindex(a.subject)
    if a.push:
        git("add", "--all", "de")
        if git("diff", "--cached", "--quiet", "--", "de", check=False).returncode == 0:
            print("Không có gì thay đổi, không push.")
            return
        msg = "Cập nhật đề: " + "; ".join(titles) if titles else "Cập nhật danh sách đề"
        git("commit", "-m", msg, "--", "de")
        git("push", "origin", "HEAD")
        print("Đã push.")


if __name__ == "__main__":
    main()
