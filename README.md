# Kho đề FaMI

Trang: `dethi.html` (`index.html` là engine trắc nghiệm riêng, không liên quan).

## Thêm đề

    node tools/de.mjs add duong/dan/GT1_20251_NN4.tex

File `.tex` theo mẫu của skill `fami-exam-latex`. Lệnh sẽ kiểm tra, chép vào `de/` và cập nhật danh mục.
Sau đó commit thư mục `de/`. Hướng dẫn cho Claude: `.claude/skills/them-de-web/SKILL.md`.

Xem thử trên máy: `python3 -m http.server` rồi mở http://localhost:8000/dethi.html

## Web hiểu được những gì

Đầu đề (`\examhead`, `\examheadnonote`), `\cau`, `\Q`, `subs`, `itemize`, `enumerate`, `\twoparts`,
`\sys`, `\sysr`, `\pmat`, `\bmat`, `center`, `tabular` đơn giản, `align*`/`gather*`, `\includegraphics`
(ảnh đặt trong `de/hinh/`), `tikzpicture` (được xuất ra SVG khi thêm đề), và mọi công thức KaTeX hỗ trợ.
Macro tự định nghĩa thêm trong preamble **không** được đọc.

## Cấu trúc

    dethi.html           trang kho đề
    assets/fami-tex.js   đọc và dựng .tex (web và tools dùng chung)
    assets/dethi.js,css  giao diện
    de/                  đề .tex, hinh/, danh-muc.json (tự sinh)
    tools/de.mjs         add | check | index
    lib/                 KaTeX 0.16.47, font Latin Modern
