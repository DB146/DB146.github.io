#!/usr/bin/env python3
"""Đọc PDF in từ Quizizz (câu hỏi + bảng "Phím trả lời") và xuất JSON cho build_set.py.

Dùng:
  python from_quizizz_pdf.py file.pdf [-o ra.json] [--title "Tên đề"]

Tự đối chiếu: số câu với "Tổng cộng questions", và nội dung lựa chọn với bảng đáp án ở cuối PDF.
Mọi điểm bất thường được in ra stderr (thoát mã 2 nếu có); Claude phải xem từng điểm trước khi tin kết quả.
Chỉ trích câu trắc nghiệm một đáp án; các loại khác sẽ bị báo là bất thường.
Cần có `pdftotext` (poppler-utils) và thư viện Python `pdfplumber`.
"""
import argparse
import json
import re
import subprocess
import sys
import unicodedata
from pathlib import Path

import pdfplumber

NOISE = [
    r"^\d{1,2}:\d{2} \d{1,2}/\d{1,2}/\d{2,4}$",      # dấu giờ đầu trang
    r"^.*\| Quizizz$",                                # tiêu đề chạy mỗi trang
    r"^https://quizizz\.com/print\S*(\s+\d+/\d+)?$",  # chân trang
    r"^\d+/\d+$",
    r"^\d+\.$",                                       # khối số thứ tự đứng riêng
]
OPT = re.compile(r"^([a-f])\)\s*(.*)$", re.S)


def nfc(s):
    """PDF có thể trộn dấu dạng ghép (NFC) và tách rời (NFD); chuẩn hóa để so khớp và lưu nhất quán."""
    return unicodedata.normalize("NFC", s)


def norm(s):
    return re.sub(r"\s+", " ", nfc(s)).strip().lower()


def join(ws):
    """Ghép các từ thành văn bản: gom theo dòng (top gần nhau), mỗi dòng sắp theo x."""
    lines = []
    for w in sorted(ws, key=lambda w: w["top"]):
        if lines and abs(w["top"] - lines[-1][0]) <= 3:
            lines[-1][1].append(w)
        else:
            lines.append([w["top"], [w]])
    return nfc(" ".join(" ".join(x["text"] for x in sorted(l[1], key=lambda x: x["x0"])) for l in lines))


def head_match(opt, ktext):
    """Bảng đáp án đọc thô có thể bị chèn chữ của cột bên cạnh khi câu dài xuống dòng,
    nên chỉ cần 6 từ đầu của lựa chọn khớp với phần đầu của mục đáp án (vẫn kiểm được chữ cái <-> nội dung)."""
    w = norm(ktext).split()[:6]
    return len(w) >= 3 and norm(opt).split()[:len(w)] == w


def clean_title(raw):
    t = re.sub(r"\s*[-–]\s*CLB\s*HTHT\s*$", "", raw.strip(), flags=re.I)
    return re.sub(r"\s+", " ", t)


def parse(pdf):
    text = subprocess.run(["pdftotext", str(pdf), "-"], capture_output=True, text=True, check=True).stdout
    text = nfc(text)
    warn = []

    m = re.search(r"^(Chương .*?)\s*\|\s*Quizizz$", text, re.M)
    if not m:
        m = re.search(r"^(.+?)\s*\|\s*Quizizz$", text, re.M)
    title = clean_title(m.group(1)) if m else pdf.stem
    total = re.search(r"Tổng cộng questions:\s*(\d+)", text)
    total = int(total.group(1)) if total else None

    body, _, keytext = text.partition("Phím trả lời")
    if not keytext:
        warn.append("không thấy mục 'Phím trả lời'")

    # --- câu hỏi (đọc theo tọa độ: PDF xếp lựa chọn thành lưới 2 cột nên thứ tự văn bản không tin được) ---
    questions = []
    with pdfplumber.open(pdf) as doc:
        for pg in doc.pages:
            words = pg.extract_words()
            kt = [w["top"] for a, w in zip(words, words[1:]) if a["text"] == "Phím" and w["text"] == "trả"]
            if kt:                                   # từ đây trở xuống là bảng đáp án, không phải câu hỏi
                words = [w for w in words if w["top"] < kt[0] - 1]
            foot = [w["top"] for w in words if w["text"].startswith("https://quizizz.com")]
            words = [w for w in words if w["top"] > 28 and (not foot or w["top"] < min(foot) - 1)]
            nums = sorted((w for w in words if w["x0"] < 75 and re.fullmatch(r"\d+\.", w["text"])), key=lambda w: w["top"])
            for n, num in enumerate(nums):
                y0 = num["top"] - 3
                y1 = nums[n + 1]["top"] - 3 if n + 1 < len(nums) else 1e9
                reg = [w for w in words if y0 <= w["top"] < y1 and w is not num]
                marks = sorted((w for w in reg if re.fullmatch(r"[a-f]\)", w["text"]) and w["x0"] > 75),
                               key=lambda w: (w["text"]))
                if not marks:
                    questions.append({"num": int(num["text"][:-1]), "q": join(reg), "opts": []})
                    continue
                xr = next((m["x0"] for m in marks if m["text"] == "b)"), None)
                col = lambda w: 1 if xr is not None and w["x0"] >= xr - 3 else 0
                first = min(m["top"] for m in marks)
                stem = [w for w in reg if w["top"] < first - 3]
                opts = []
                for m in marks:
                    c = col(m)
                    below = [o["top"] for o in marks if col(o) == c and o["top"] > m["top"] + 3]
                    lim = min(below) - 3 if below else 1e9
                    opts.append(join([w for w in reg if col(w) == c and m["top"] - 3 <= w["top"] < lim and w["top"] >= first - 3]))
                questions.append({"num": int(num["text"][:-1]), "q": join(stem), "opts": opts})
            if kt:
                break

    # --- bảng đáp án ---
    klines = [l.strip() for l in keytext.split("\n") if l.strip() and not any(re.match(p, l.strip()) for p in NOISE[:4])]
    flat = re.sub(r"\s+", " ", " ".join(klines))
    ms = list(re.finditer(r"(?:^| )(\d+)\. ([a-f])\) ", flat))
    key = {}
    for a, b in zip(ms, ms[1:] + [None]):
        key[int(a.group(1))] = (a.group(2), flat[a.end(): b.start() if b else None].strip())

    out = []
    nums = [q["num"] for q in questions]
    if nums != list(range(1, len(nums) + 1)):
        warn.append(f"số thứ tự câu không liên tục: {nums[:5]}...")
    for n, q in enumerate(questions, 1):
        opts = []
        for j, o in enumerate(q["opts"]):
            mm = OPT.match(o)
            if not mm or mm.group(1) != chr(97 + j):
                warn.append(f"câu {n}: lựa chọn thứ {j + 1} bắt đầu lạ: {o[:40]!r}")
                continue
            opts.append(mm.group(2).strip())
        if len(opts) < 2:
            warn.append(f"câu {n}: chỉ có {len(opts)} lựa chọn (câu có hình/loại khác?)")
        letter, ktext = key.get(n, (None, None))
        if letter is None:
            warn.append(f"câu {n}: không có trong bảng đáp án")
            continue
        j = ord(letter) - 97
        if j >= len(opts):
            warn.append(f"câu {n}: đáp án {letter} vượt quá {len(opts)} lựa chọn")
        elif norm(opts[j]) != norm(ktext) and not head_match(opts[j], ktext):
            hit = [chr(97 + k) for k, o in enumerate(opts) if norm(o) == norm(ktext)]
            warn.append(f"câu {n}: bảng đáp án ghi {letter}) {ktext[:50]!r} nhưng lựa chọn {letter} là {opts[j][:50]!r}"
                        + (f" (khớp lựa chọn {hit[0]})" if hit else ""))
        out.append({"q": q["q"], "options": opts, "answer": letter.upper()})

    if total is not None and len(questions) != total:
        warn.append(f"đọc được {len(questions)} câu nhưng PDF ghi tổng {total}")
    if key and sorted(key) != list(range(1, len(key) + 1)):
        warn.append("bảng đáp án không liên tục từ 1")
    if len(key) != len(questions):
        warn.append(f"bảng đáp án có {len(key)} mục, câu hỏi có {len(questions)}")
    return {"title": title, "questions": out}, total, warn


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("pdf")
    ap.add_argument("-o", "--output")
    ap.add_argument("--title", help="đặt tên đề thay cho tiêu đề đọc từ PDF")
    a = ap.parse_args()
    data, total, warn = parse(Path(a.pdf))
    if a.title:
        data["title"] = a.title
    out = Path(a.output) if a.output else Path(a.pdf).with_suffix(".json")
    out.write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"{out}: '{data['title']}' - {len(data['questions'])} câu (PDF ghi {total})")
    if warn:
        print("BẤT THƯỜNG:\n  " + "\n  ".join(warn), file=sys.stderr)
        sys.exit(2)


if __name__ == "__main__":
    main()
