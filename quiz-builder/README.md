# quiz-builder

Skill để biến file đáp án / đề thi (PDF Quizizz, PDF phát biểu Đúng/Sai, docx, xlsx, txt, ảnh, nội dung dán) thành các file đề HTML cấu trúc giống hệt nhau, kèm `engine.html` để luyện đề.

Agent khác làm theo: đọc `SKILL.md` (quy trình, schema JSON, quy tắc trích xuất, cách sửa đáp án sai) rồi dùng các script trong `scripts/`.

- `assets/engine.html`: engine luyện đề (một câu mỗi lần, mục lục, hai chế độ, tự trộn câu và đáp án)
- `assets/set_template.html`, `assets/example.json`: template file đề và ví dụ đầu vào
- `scripts/`: `from_quizizz_pdf.py`, `from_statements_pdf.py`, `build_set.py`, `set_to_json.py`, `bundle.py`
- `evals/`: các ca kiểm thử

`index.html` ở thư mục gốc repo chính là engine đã nhúng sẵn các đề (tạo bằng `scripts/bundle.py`).
