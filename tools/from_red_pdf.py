#!/usr/bin/env python3
"""PDF đề trắc nghiệm có đáp án đúng in chữ ĐỎ -> mỗi đề một file JSON.

Dùng:  python -I tools/from_red_pdf.py de.pdf --outdir DIR --prefix "Tên môn"

Nhận dạng: tiêu đề "Đề ..." in đậm; câu hỏi in đậm bắt đầu bằng "1," "1." "1)" "Câu 1:";
lựa chọn bắt đầu bằng chữ cái kế tiếp ("A ...", "a. ...", "a . ..."). Mọi lựa chọn màu đỏ
là đáp án đúng. In "BẤT THƯỜNG" khi cần xem lại bằng mắt. Cần pdfplumber.
"""
import argparse
import json
import re
import unicodedata
from pathlib import Path

import pdfplumber

TITLE = re.compile(r"^đề\s+\S+$", re.I)
QUESTION = re.compile(r"^(?:câu\s*)?(\d+)\s*[.,):]\s*(.*)$", re.I)


def is_red(color):
    c = tuple(color or ())
    if len(c) == 3:
        return c[0] > .6 and c[1] < .35 and c[2] < .35
    if len(c) == 4:  # CMYK
        return c[0] < .35 and c[1] > .6 and c[2] > .5 and c[3] < .35
    return False


def lines(path):
    with pdfplumber.open(path) as pdf:
        for page_no, page in enumerate(pdf.pages, 1):
            for line in page.extract_text_lines(strip=True):
                chars = [c for c in line["chars"] if c["text"].strip()]
                if chars:
                    yield (page_no, unicodedata.normalize("NFC", line["text"]).strip(),
                           sum(is_red(c["non_stroking_color"]) for c in chars) / len(chars),
                           sum("Bold" in c["fontname"] for c in chars) / len(chars) > .5)


def parse(path):
    exams, q, warnings = [], None, []
    for page, text, red, bold in lines(path):
        if bold and TITLE.match(text):
            exams.append({"name": text.split()[-1], "questions": []})
            q = None
            continue
        if not exams:
            warnings.append(f"trang {page}: bỏ dòng trước tiêu đề đề đầu tiên: {text}")
            continue
        m = QUESTION.match(text) if bold else None
        if m:
            q = {"no": int(m[1]), "q": m[2].strip(), "opts": [], "page": page}
            exams[-1]["questions"].append(q)
            continue
        if q is None:
            warnings.append(f"trang {page}: dòng không thuộc câu nào: {text}")
            continue
        if bold and not q["opts"]:
            q["q"] += " " + text
            continue
        letter = chr(65 + len(q["opts"]))
        o = re.match(rf"^[{letter}{letter.lower()}](?:\s*[.)]\s*|\s+)(.*)$", text)
        if o:
            q["opts"].append({"text": o[1].strip(), "red": [red]})
        elif q["opts"]:
            q["opts"][-1]["text"] += " " + text
            q["opts"][-1]["red"].append(red)
        else:
            warnings.append(f"trang {page}: dòng lạ trước lựa chọn A: {text}")
    return exams, warnings


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("pdf")
    ap.add_argument("--outdir", required=True)
    ap.add_argument("--prefix", required=True, help="tên môn, đặt trước tên đề để không trùng đề môn khác")
    a = ap.parse_args()
    exams, warnings = parse(a.pdf)
    if not exams:
        raise SystemExit("Không thấy tiêu đề 'Đề ...' in đậm nào.")
    out = Path(a.outdir)
    out.mkdir(parents=True, exist_ok=True)
    sizes = [len(q["opts"]) for e in exams for q in e["questions"]]
    usual = max(set(sizes), key=sizes.count)
    for n, e in enumerate(exams, 1):
        questions = []
        for i, q in enumerate(e["questions"], 1):
            tag = f"Đề {e['name']} câu {q['no']} (trang {q['page']})"
            if q["no"] != i:
                warnings.append(f"{tag}: số thứ tự nhảy, vị trí thật là {i}")
            if len(q["opts"]) != usual:
                warnings.append(f"{tag}: có {len(q['opts'])} lựa chọn, thường là {usual}")
            answer = ""
            for k, o in enumerate(q["opts"]):
                if any(.1 < r < .9 for r in o["red"]) or (max(o["red"]) >= .9 and min(o["red"]) <= .1):
                    warnings.append(f"{tag}: lựa chọn {chr(65 + k)} chỉ đỏ một phần")
                if sum(o["red"]) / len(o["red"]) >= .5:
                    answer += chr(65 + k)
            if not answer:
                warnings.append(f"{tag}: không có đáp án đỏ")
            questions.append({"q": q["q"], "options": [o["text"] for o in q["opts"]], "answer": answer})
        data = {"title": f"{a.prefix} - Đề {e['name']}", "questions": questions}
        (out / f"{n:02d}.json").write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding="utf-8")
        multi = sum(len(q["answer"]) > 1 for q in questions)
        print(f"{n:02d}.json  {data['title']}: {len(questions)} câu, {multi} câu nhiều đáp án")
    print("BẤT THƯỜNG:\n  " + "\n  ".join(warnings) if warnings else "Không có bất thường.")


if __name__ == "__main__":
    main()
