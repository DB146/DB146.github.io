#!/usr/bin/env python3
"""Chuyển JSON câu hỏi + đáp án thành một file đề .html chuẩn.

Dùng:
  python build_set.py de.json [-o ra.html] [--outdir DIR] [--expect N]

JSON đầu vào (đúng 2 loại câu hỏi):
  {"title": "Chương 1: Tên chương",
   "questions": [
     {"q": "Nội dung", "options": ["a", "b", "c", "d"], "answer": "B", "explain": "tùy chọn"},
     {"q": "Đề bài chung", "items": [{"text": "Ý thứ nhất", "answer": true},
                                     {"text": "Ý thứ hai",   "answer": false}]},
     {"q": "Một phát biểu độc lập cần xét đúng sai", "answer": true, "explain": "tùy chọn"}
   ]}
  - Có "options": "answer" là một chữ cái ("B": chọn 1) hoặc nhiều chữ cái ("AC": phải chọn đủ).
  - Có "items": câu đúng/sai; mỗi ý có "answer" true (Đúng) hoặc false (Sai).
  - Không có cả hai nhưng "answer" là true/false: đúng/sai một ý (phát biểu độc lập); lưu dạng items một ý không có text.

Mọi file đề sinh ra từ cùng một template nên cấu trúc luôn giống hệt nhau.
"""
import argparse
import html
import json
import re
import sys
import unicodedata
from pathlib import Path

TEMPLATE = Path(__file__).resolve().parent / "set_template.html"


def slug(s):
    s = s.replace("đ", "d").replace("Đ", "D")
    s = unicodedata.normalize("NFKD", s)
    s = "".join(c for c in s if not unicodedata.combining(c))
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-") or "de"


def clean_option(text, idx):
    """Bỏ tiền tố 'A.' / 'A)' nếu nó đúng là chữ cái của vị trí này (engine tự đánh chữ cái)."""
    letter = chr(65 + idx)
    return re.sub(rf"^\s*{letter}\s*[\.\):]\s*", "", text, flags=re.I).strip()


TRUE = {"true", "t", "1", "đ", "đúng", "dung", "d", "yes"}
FALSE = {"false", "f", "0", "s", "sai", "no"}


def to_bool(v):
    if isinstance(v, bool):
        return v
    t = str(v).strip().lower()
    return True if t in TRUE else False if t in FALSE else None


def strict_bool(v):
    """Chỉ nhận true/false hoặc 'Đúng'/'Sai' nguyên chữ, để chữ cái đáp án như "D" không bị hiểu nhầm thành Đúng."""
    if isinstance(v, bool):
        return v
    return {"đúng": True, "sai": False, "true": True, "false": False}.get(str(v).strip().lower())


def normalize(data):
    errors, out = [], []
    title = str(data.get("title", "")).strip()
    if not title:
        errors.append("thiếu 'title'")
    questions = data.get("questions")
    if not isinstance(questions, list) or not questions:
        errors.append("'questions' phải là danh sách không rỗng")
        return None, errors
    for n, q in enumerate(questions, 1):
        tag = f"câu {n}"
        text = str(q.get("q", "")).strip()
        if not text:
            errors.append(f"{tag}: thiếu nội dung 'q'")
        item = {"q": text}
        if q.get("options") and q.get("items"):
            errors.append(f"{tag}: chỉ được có 'options' hoặc 'items', không phải cả hai")
        elif q.get("options"):                                   # chọn đáp án (một hoặc nhiều)
            opts = [clean_option(str(o), i) for i, o in enumerate(q["options"])]
            if len(opts) < 2 or len(opts) > 26 or any(not o for o in opts):
                errors.append(f"{tag}: cần 2-26 lựa chọn, không được để trống")
            letters = re.sub(r"[^A-Za-z]", "", str(q.get("answer") or "")).upper()
            letters = "".join(sorted(set(letters)))
            if not letters:
                errors.append(f"{tag}: thiếu chữ cái đáp án, nhận được {q.get('answer')!r}")
            elif ord(letters[-1]) - 65 >= len(opts):
                errors.append(f"{tag}: đáp án '{letters}' vượt quá số lựa chọn ({len(opts)})")
            item["options"] = opts
            item["answer"] = letters
        elif q.get("items"):                                     # đúng/sai
            items = []
            for k, it in enumerate(q["items"], 1):
                t = str(it.get("text", "")).strip() if isinstance(it, dict) else ""
                v = to_bool(it.get("answer")) if isinstance(it, dict) else None
                if not t and len(q["items"]) > 1:   # một ý không có text: phát biểu độc lập
                    errors.append(f"{tag}, ý {k}: thiếu 'text'")
                if v is None:
                    errors.append(f"{tag}, ý {k}: 'answer' phải là true/false (hoặc Đúng/Sai), nhận được {it.get('answer')!r}" if isinstance(it, dict) else f"{tag}, ý {k}: phải là object")
                items.append({"text": t, "answer": v})
            item["items"] = items
        elif q.get("answer") is not None and strict_bool(q.get("answer")) is not None:   # đúng/sai một ý
            item["items"] = [{"text": "", "answer": strict_bool(q["answer"])}]
        else:
            errors.append(f"{tag}: cần 'options' (chọn đáp án), 'items' (đúng/sai nhiều ý) hoặc 'answer' true/false (đúng/sai một ý)")
        if q.get("explain"):
            item["explain"] = str(q["explain"]).strip()
        out.append(item)
    return {"format": "quiz-v1", "title": title, "questions": out}, errors


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("input")
    ap.add_argument("-o", "--output")
    ap.add_argument("--outdir", default=".")
    ap.add_argument("--expect", type=int, help="số câu dự kiến; báo lỗi nếu lệch")
    a = ap.parse_args()

    data = json.loads(Path(a.input).read_text(encoding="utf-8"))
    norm, errors = normalize(data)
    if norm and a.expect is not None and len(norm["questions"]) != a.expect:
        errors.append(f"dự kiến {a.expect} câu nhưng có {len(norm['questions'])}")
    if errors:
        print("LỖI:\n  " + "\n  ".join(errors), file=sys.stderr)
        sys.exit(1)

    payload = json.dumps(norm, ensure_ascii=False, indent=1).replace("</", "<\\/")
    page = TEMPLATE.read_text(encoding="utf-8")
    page = page.replace("__TITLE__", html.escape(norm["title"])).replace("__DATA__", payload)
    out = Path(a.output) if a.output else Path(a.outdir) / (slug(norm["title"]) + ".html")
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(page, encoding="utf-8")

    qs = norm["questions"]
    def key(q):
        return q["answer"] if "options" in q else "".join("Đ" if i["answer"] else "S" for i in q["items"])
    print(f"Đã tạo {out}  ({len(qs)} câu: {sum('options' in q and len(q['answer']) == 1 for q in qs)} chọn 1 đáp án, {sum('options' in q and len(q['answer']) > 1 for q in qs)} chọn nhiều đáp án, {sum('items' in q for q in qs)} đúng/sai)")
    print("Đáp án để đối chiếu với nguồn:\n" + " ".join(f"{i}:{key(q)}" for i, q in enumerate(qs, 1)))


if __name__ == "__main__":
    main()
