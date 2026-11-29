---
name: them-de-web
description: Thêm đề thi vào kho đề FaMI trên web (repo DB146.github.io, trang dethi.html) từ ảnh/PDF/scan, file .tex hoặc nội dung dán vào chat. Dùng khi người dùng muốn thêm, đăng, đưa đề lên web hay lên kho đề, cập nhật hoặc sửa đề đã có, hoặc gửi đề toán và nhắc tới trang của họ, kể cả khi không nhắc LaTeX. Nếu chỉ cần file .tex/PDF mà không đưa lên web thì dùng fami-exam-latex.
---

# Thêm đề vào kho web

Mỗi đề trên web chính là một file `.tex` mẫu FaMI nằm trong `de/`; trang tự dựng từ file đó.
Vì vậy việc duy nhất là tạo `.tex` đúng, rồi chạy một lệnh. Không viết HTML, không sửa
`de/danh-muc.json` bằng tay, không đụng `index.html` (engine khác của người dùng).

## 1. Lấy repo
Cần bản clone của `DB146/DB146.github.io` (thư mục có `tools/de.mjs`). Chưa có thì
`git clone https://github.com/DB146/DB146.github.io`.

## 2. Tạo file .tex
- **Ảnh/PDF**: làm theo skill `fami-exam-latex` (cách đọc ảnh, chép trung thực, `style-guide.md`).
- **Nội dung dạng chữ**: chép `.claude/skills/them-de-web/assets/mau.tex` trong repo, thay các chỗ `__...__`, số đề và các câu mẫu.
- **Đã có .tex**: dùng luôn.

Soạn file ở thư mục tạm, **không** viết thẳng vào `de/` (lệnh `add` sẽ từ chối vì file đã tồn tại).
Với đầu vào dạng chữ không cần biên dịch PDF.

Quy ước (giống `fami-exam-latex`): chỉ chép đề, không chép đáp án; dùng `\examheadnonote`;
bỏ dòng "Chú ý" và "HẾT"; nhiều đề trong một file ngăn bằng `\newpage`; nhãn ý bị lặp (a, a)
thì ghi tiếp a, b (kể cả với đầu vào dạng chữ).
Chỗ không đọc chắc, nghi sai, hoặc bạn đã sửa so với bản gốc: ghi `% ??? lý do` ngay dòng đó.

Web đọc metadata từ tiêu đề, nên giữ dạng này để đề được xếp đúng môn và có đồng hồ:

    {ĐỀ THI <CUỐI KÌ | GIỮA KÌ> MÔN <tên môn> - Học kì <20251>}
    {Mã HP: <mã>, nhóm ngành <k>. Thời gian: <60> phút.}

Tên môn viết giống hệt các đề cùng môn đã có (xem `de/danh-muc.json`), vì "Trộn đề" gom theo tên môn và mã HP.

Môn chưa có đề nào thì dùng đúng tên người dùng đưa, viết hoa.

Đặt tên file không dấu theo môn_học-kì_nhóm, ví dụ `GT1_20251_NN4.tex` (NN4 = nhóm ngành 4);
đề giữa kì thêm `_GK`.

## 3. Thêm vào kho
    node tools/de.mjs add <đường-dẫn>.tex

- `LỖI`: đề chưa được thêm. Sửa file nguồn rồi chạy lại. Nếu là lệnh LaTeX web chưa hiểu,
  viết lại bằng cấu trúc được hỗ trợ (liệt kê trong `README.md`).
- `CẢNH BÁO` tổng điểm khác 10: đối chiếu lại với bản gốc; đừng tự sửa điểm cho đủ 10.
- Sửa đề đã có: sửa trực tiếp trong `de/`, rồi `node tools/de.mjs check && node tools/de.mjs index`.
  Đề có TikZ thì chạy lại `add de/<tên>.tex --force` để vẽ lại hình.

## 4. Soát bằng mắt
Lệnh kiểm tra không biết bạn có chép sai số hay dấu không. Chụp từng đề và so từng câu với bản gốc:

    python3 tools/chup.py <tên> <thứ tự từ 0> -o /đường/dẫn/tạm.png

## 5. Giao
Báo: số đề, số câu, tổng điểm, các chỗ `???` và mọi chỗ bạn tự quyết (tên môn, tên file...).
Trang chỉ cập nhật sau khi commit và push, mà push là công khai đề lên mạng, nên hỏi người dùng
trước rồi mới push. Chạy `git status`: ngoài `de/`, nếu `dethi.html`, `assets/`, `lib/`, `tools/`
chưa có trên remote thì phải đưa lên cùng, nếu không trang sẽ không chạy.
