#!/usr/bin/env python3
"""Đọc PDF dạng "phát biểu đánh số + 'Đúng.'/'Sai.' + giải thích", chia theo CHƯƠNG.
Mỗi chương xuất ra một file JSON (câu đúng/sai một ý) cho build_set.py.

Dùng:
  python from_statements_pdf.py file.pdf --outdir DIR [--prefix "Đúng sai - "] [--name 1="Tên chương"]...

Hai mẫu nguồn đều đọc được (tên chương cùng dòng hoặc ở dòng sau; có hoặc không có chữ "Câu"):
  CHƯƠNG 1.                              CHƯƠNG 1. NHẬP MÔN PHÁP LUẬT ĐẠI CƯƠNG
  NHẬP MÔN PHÁP LUẬT ĐẠI CƯƠNG           Câu 1. Phát biểu cần xét đúng sai.
  1. Phát biểu cần xét đúng sai.         Đúng. Lời giải thích...
  Đúng. Lời giải thích...                Câu 2. Phát biểu khác.
  2. Phát biểu khác.                     Sai. Lời giải thích...
  Sai. Lời giải thích...

Phần câu hỏi tình huống / tự luận ("PHẦN THỨ HAI", "CÂU HỎI TÌNH HUỐNG") được bỏ qua có chủ đích:
engine chỉ có hai loại câu (chọn 1 đáp án, đúng/sai). Script in số dòng đã bỏ để bạn biết.
Chân trang kiểu "... Trang 3/17" bị lọc.

Tên chương trong PDF thường viết hoa toàn bộ nên script đổi về chữ thường (chỉ hoa chữ đầu);
dùng --name N="..." để đặt lại cho đúng (tên riêng, viết hoa "Nhà nước", "Pháp luật"...).
Văn bản được giữ nguyên, kể cả lỗi chính tả của tài liệu gốc. Cần `pdftotext`.
Điểm bất thường được in ra stderr (thoát mã 2): số thứ tự nhảy/lặp, phát biểu thiếu Đúng./Sai.
"""
import argparse
import json
import re
import subprocess
import sys
import unicodedata
from pathlib import Path

HEAD = re.compile(r"^CH[ƯU]ƠNG\s+(\d+)\s*\.?\s*(.*)$", re.I)
ITEM = re.compile(r"^(?:Câu\s+)?(\d{1,3})\.\s+(\S.*)$")
FOOTER = re.compile(r"\bTrang\s+\d+\s*/\s*\d+\s*$")
PART2 = re.compile(r"^(PHẦN THỨ (HAI|BA)\b|CÂU HỎI TÌNH HUỐNG|CÂU HỎI TỰ LUẬN)", re.I)
ANS = re.compile(r"^(Đúng|Sai)\s*\.\s*(.*)$")


def nfc(s):
    return unicodedata.normalize("NFC", s)


def slug(s):
    s = s.replace("đ", "d").replace("Đ", "D")
    s = "".join(c for c in unicodedata.normalize("NFKD", s) if not unicodedata.combining(c))
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")


def parse(pdf):
    text = nfc(subprocess.run(["pdftotext", "-layout", str(pdf), "-"], capture_output=True, text=True, check=True).stdout)
    lines = [l.strip() for l in text.split("\n") if l.strip() and not FOOTER.search(l.strip())]
    chapters, warn, skipped = [], [], 0
    ch = cur = None
    state = None                     # None | "name" | "stmt" | "expl"
    for pos, ln in enumerate(lines):
        if chapters and PART2.match(ln):
            skipped = len(lines) - pos        # phần tình huống/tự luận: bỏ qua
            break
        m = HEAD.match(ln)
        if m:
            ch = {"num": int(m.group(1)), "name": [m.group(2).strip()] if m.group(2).strip() else [], "items": []}
            chapters.append(ch)
            cur, state = None, "name"
            continue
        if ch is None:
            continue
        im = ITEM.match(ln)
        if state == "name":
            if im:
                state = None            # hết tên chương, rơi xuống xử lý mục đầu tiên
            else:
                ch["name"].append(ln)
                continue
        if im and state in (None, "expl"):
            n = int(im.group(1))
            prev = ch["items"][-1]["no"] if ch["items"] else 0
            if n != prev + 1:
                warn.append(f"chương {ch['num']}: số thứ tự {n} sau {prev} (nguồn nhảy hoặc lặp số; giữ nguyên thứ tự trong nguồn)")
            cur = {"no": n, "q": [im.group(2)], "answer": None, "explain": []}
            ch["items"].append(cur)
            state = "stmt"
            continue
        am = ANS.match(ln)
        if am and state == "stmt":
            cur["answer"] = am.group(1) == "Đúng"
            if am.group(2):
                cur["explain"].append(am.group(2))
            state = "expl"
            continue
        if state == "stmt":
            cur["q"].append(ln)
        elif state == "expl":
            cur["explain"].append(ln)

    out = []
    for ch in chapters:
        qs = []
        for it in ch["items"]:
            if it["answer"] is None:
                warn.append(f"chương {ch['num']}, mục {it['no']}: không thấy 'Đúng.'/'Sai.' sau phát biểu")
                continue
            q = {"q": " ".join(it["q"]), "answer": it["answer"]}
            if it["explain"]:
                q["explain"] = " ".join(it["explain"])
            qs.append(q)
        if not qs:
            warn.append(f"chương {ch['num']}: không có câu nào")
        raw = " ".join(ch["name"]).strip()
        out.append({"num": ch["num"], "name": raw[:1] + raw[1:].lower() if raw else "", "questions": qs})
    return out, warn, skipped


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("pdf")
    ap.add_argument("--outdir", default=".")
    ap.add_argument("--prefix", default="Đúng sai - ", help="tiền tố của tên đề, để không trùng tên đề trắc nghiệm cùng chương")
    ap.add_argument("--name", action="append", default=[], metavar='N="Tên"', help="đặt lại tên chương N")
    a = ap.parse_args()

    names = {}
    for s in a.name:
        k, _, v = s.partition("=")
        names[int(k)] = v.strip()
    chapters, warn, skipped = parse(Path(a.pdf))
    outdir = Path(a.outdir)
    outdir.mkdir(parents=True, exist_ok=True)
    for ch in chapters:
        title = f"{a.prefix}Chương {ch['num']}: {names.get(ch['num'], ch['name'])}"
        p = outdir / f"{slug(title)}.json"
        p.write_text(json.dumps({"title": title, "questions": ch["questions"]}, ensure_ascii=False, indent=1), encoding="utf-8")
        d = sum(q["answer"] for q in ch["questions"])
        print(f"{p.name}: '{title}' - {len(ch['questions'])} câu ({d} Đúng, {len(ch['questions']) - d} Sai)")
    if skipped:
        print(f"Đã bỏ qua phần tình huống/tự luận ở cuối PDF ({skipped} dòng).")
    if warn:
        print("LƯU Ý:\n  " + "\n  ".join(warn), file=sys.stderr)
        sys.exit(2)


if __name__ == "__main__":
    main()
