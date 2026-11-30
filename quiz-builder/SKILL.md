---
name: quiz-builder
description: Biến file đáp án / đề thi (PDF Quizizz, docx, pdf, xlsx, txt, ảnh chụp, hoặc nội dung dán vào chat) thành file HTML bộ đề chuẩn gồm câu hỏi kèm đáp án (chọn 1 đáp án đúng, và đúng/sai gồm cả đề bài nhiều ý lẫn phát biểu đơn), và cung cấp engine.html duy nhất để luyện đề (chọn nhiều đề cùng lúc, chế độ hiện đáp án ngay hoặc nộp bài mới chấm, nút trộn câu hỏi). Dùng skill này mỗi khi người dùng đưa file đáp án, đề trắc nghiệm, ngân hàng câu hỏi, bộ câu hỏi ôn tập và muốn tạo file câu hỏi, file đề, quiz, bài luyện tập, hoặc hỏi về engine luyện đề, kể cả khi họ không nhắc tên skill.
---

# Quiz Builder

Skill này giữ cho mọi bộ đề có **cùng một định dạng** và dùng **cùng một engine**. Nhờ vậy, mỗi lần người dùng đưa một file đáp án mới, kết quả luôn giống hệt các lần trước, và engine mở được tất cả.

Có hai thành phần:

| Thành phần | Vai trò | Ai tạo |
|---|---|---|
| **File đề** (`<ten-de>.html`) | Chứa câu hỏi + đáp án của một bộ đề, tự mở được để xem đáp án | Claude, bằng `scripts/build_set.py` |
| **Engine** (`assets/engine.html`) | Giao diện làm bài: chọn đề, chọn chế độ, trộn, chấm | Có sẵn, **không sửa** |

Lý do tách như vậy: file đề chỉ là dữ liệu, engine chứa toàn bộ logic. Sửa engine một lần thì mọi đề được hưởng; thêm đề không cần động vào engine.

## Quy trình khi nhận file đáp án

1. **Đọc nguồn.** Dùng công cụ phù hợp với định dạng (docx/pdf/xlsx có skill riêng; ảnh thì xem trực tiếp; text thì Read). Nếu nguồn có nhiều đề, tách thành nhiều file đề, mỗi đề một `title`.
2. **Trích thành JSON** theo schema bên dưới, lưu ở thư mục tạm (không phải thư mục giao cho người dùng).
   - **PDF in từ Quizizz** (có bảng "Phím trả lời" ở cuối): chạy `python <skill>/scripts/from_quizizz_pdf.py file.pdf -o de.json [--title "Tên đề"]`. Script đọc theo tọa độ chữ (vì PDF xếp lựa chọn thành lưới 2 cột nên văn bản thô bị đảo thứ tự), lấy tiêu đề từ PDF (bỏ phần tên CLB; dùng `--title` khi người dùng muốn đặt tên khác, ví dụ "Đề cuối kì 01") và đối chiếu từng đáp án với bảng đáp án. Nó in "BẤT THƯỜNG" nếu số câu lệch hoặc đáp án không khớp; hãy xem từng điểm, đừng bỏ qua. Cần `pdftotext` và `pdfplumber`. Văn bản được chuẩn hóa về NFC vì có PDF trộn dấu dạng ghép và tách rời, làm hai chuỗi giống hệt khi nhìn vẫn so khớp sai.
   - **PDF "phát biểu đánh số + Đúng./Sai. + giải thích"**, chia theo CHƯƠNG (bộ câu hỏi đúng/sai): chạy `python <skill>/scripts/from_statements_pdf.py file.pdf --outdir <thư mục JSON> --name N="Tên chương"...`. Hỗ trợ cả dạng "Câu N." và tên chương ngay sau "CHƯƠNG N". Phần "tình huống"/"tự luận" ở cuối PDF được bỏ qua có chủ đích (engine chỉ có 2 loại câu). Mỗi chương ra một JSON gồm các câu đúng/sai một ý, tên đề dạng "Đúng sai - Chương N: Tên chương" (tiền tố để không trùng tên đề trắc nghiệm cùng chương, vì engine coi cùng tên là cùng một đề và ghi đè). Tên chương trong PDF viết hoa toàn bộ nên hãy đặt lại bằng `--name` cho đúng chính tả (Nhà nước, Pháp luật...). Script in "LƯU Ý" khi số thứ tự nhảy/lặp trong nguồn; giữ nguyên thứ tự nguồn và báo lại người dùng.
   - **PDF quét có lớp chữ OCR**: lỗi chính tả có thể là của tài liệu gốc chứ không phải của OCR. Trước khi "sửa", phóng to ảnh trang để kiểm tra (đừng tin ảnh độ phân giải thấp), và đừng sửa lỗi có trong ảnh gốc.
   - **Tên đề** (`title`): lấy số chương và tên chương, bỏ phần đuôi như tên câu lạc bộ/nền tảng; giữ "(Phần N)" vì nó phân biệt các đề cùng chương.
3. **Chạy script:**
   ```bash
   python <skill>/scripts/build_set.py de.json --outdir <thư mục đầu ra> --expect <số câu trong nguồn>
   ```
   Script kiểm tra lỗi (thiếu đáp án, đáp án ngoài phạm vi lựa chọn...) và in bảng `số câu:đáp án`.
4. **Đối chiếu** bảng đáp án script in ra với nguồn, ít nhất vài câu đầu, vài câu cuối và mọi câu bạn thấy mơ hồ. Đây là bước quan trọng nhất: một đáp án sai trong đề sẽ dạy sai người học mà họ không biết.
5. **Giao file.** Gửi file đề cho người dùng. Gửi kèm `assets/engine.html` (nguyên bản) nếu đây là lần đầu hoặc họ chưa có engine. Nói ngắn gọn: số câu, và có câu nào bạn không chắc.

Nếu người dùng muốn mở ra là có sẵn đề, không cần nạp file: `python <skill>/scripts/bundle.py engine-co-de.html de1.html de2.html` (hoặc truyền cả thư mục). Bản đó là bản sao của engine với đề nhúng sẵn, engine gốc không đổi.

## Schema JSON

Chỉ có **hai loại câu hỏi**. Các dạng khác (chọn nhiều đáp án, tự luận/điền khuyết) không được hỗ trợ: bỏ qua chúng và báo lại người dùng đã bỏ những câu nào.

```json
{
  "title": "Chương 3: Những vấn đề cơ bản về Pháp luật (Phần 1)",
  "questions": [
    {"q": "Xương nào dài nhất cơ thể?",
     "options": ["Xương chày", "Xương đùi", "Xương cánh tay", "Xương mác"],
     "answer": "B",
     "explain": "Tùy chọn: giải thích, chỉ khi nguồn có sẵn"},
    {"q": "Xét các phát biểu sau về nước:",
     "items": [
       {"text": "Nước sôi ở 100°C ở áp suất tiêu chuẩn.", "answer": true},
       {"text": "Nước là hợp chất của carbon và hydro.", "answer": false}
     ]}
  ]
}
```

- **Chọn 1 đáp án** (`options` + `answer`): `answer` là đúng một chữ cái.
- **Đúng/sai một ý** (phát biểu độc lập): `{"q": "Phát biểu", "answer": true, "explain": "tùy chọn"}`. Dùng khi nguồn là danh sách các phát biểu riêng lẻ, không có đề bài chung; đừng tự gom thành nhóm vì như vậy là thêm cấu trúc mà nguồn không có. Script lưu dạng `items` một ý không có `text`, engine hiển thị phát biểu cùng hai nút Đúng/Sai.
- **Đúng/sai nhiều ý** (`items`): `q` là đề bài chung, mỗi ý nhỏ là một `{text, answer}` với `answer` là `true` (Đúng) hoặc `false` (Sai). Người học chọn Đúng/Sai cho từng ý; engine chấm từng ý và tính câu là đúng khi mọi ý đúng.
- `title` phải khác nhau giữa các đề, vì engine dùng nó để phân biệt đề; nạp lại đề cùng tên sẽ ghi đè bản cũ.

## Quy tắc trích xuất

- **Giữ nguyên văn** câu hỏi và lựa chọn, kể cả lỗi chính tả hoặc các dấu vết lạ của nguồn (như mốc thời gian `(45:40)` dính trong đề); người dùng muốn bản sao trung thành, không muốn bản "đã chỉnh". Chỉ bỏ số thứ tự câu và tiền tố `A.`/`B)` của lựa chọn khi chữ cái trùng đúng vị trí (script tự làm, engine tự đánh lại chữ cái nên hiển thị không đổi, và các lựa chọn kiểu "Cả B và C" vẫn đúng nghĩa).
- **Không tự giải đề.** Đáp án lấy từ file người dùng đưa. Nếu nguồn có câu hỏi mà thiếu đáp án (hoặc chỉ có đáp án mà thiếu nội dung câu hỏi), dừng lại và hỏi người dùng, đừng đoán. Đáp án đoán trông y như đáp án thật nên không ai phát hiện ra.
- Nếu đáp án trong nguồn mâu thuẫn với nội dung (ví dụ chữ cái không có lựa chọn tương ứng), giữ đáp án của nguồn, nhưng nêu rõ câu đó khi báo cáo.
- Câu có hình ảnh, bảng hoặc công thức mà HTML thuần không thể hiện: ghi mô tả ngắn trong `q` và báo người dùng những câu đó.
- Không thêm `explain` do bạn tự soạn; chỉ dùng giải thích có trong nguồn.

## Về engine

Engine là một file HTML, CSS tối thiểu, không phụ thuộc thư viện nào. Chức năng:

- Nạp file đề (.html hoặc .json) bằng nút chọn file; đề được nhớ lại trong trình duyệt cho lần mở sau. Tích chọn **nhiều đề** để làm gộp.
- Hai chế độ: **Hiện đáp án ngay** (đúng/sai hiện sau mỗi câu) hoặc **Nộp bài mới hiện đáp án** (chấm một lượt, ra điểm).
- Chọn 1 đáp án: bấm là biết đúng/sai. Đúng/sai: mỗi ý có hai nút Đúng/Sai và được chấm riêng (chế độ "ngay" chấm từng ý ngay khi chọn).
- **Đáp án tự động được trộn** mỗi lần bắt đầu hoặc bấm "Làm lại". Câu có lựa chọn tham chiếu nhau ("Cả B và C", "Tất cả đều đúng", "Không có đáp án nào đúng") hoặc toàn số được giữ nguyên thứ tự, vì trộn sẽ làm sai nghĩa; vì vậy đừng viết lại các lựa chọn kiểu đó khi trích xuất.
- Nút **Chọn tất cả** và nút **Xóa** (xóa các đề đang được tích) nằm cạnh nhau. Không có nút xóa riêng cho từng đề. Đề nhúng sẵn bị xóa cũng được nhớ lại, không hiện lại khi mở lần sau.
- **Mỗi lần chỉ hiện một câu.** Có nút Trước/Sau (và phím ←/→) và Mục lục (lưới số câu, tô màu theo đã làm/đúng/sai). Chế độ hiện đáp án ngay: chọn xong hiện đáp án đúng; nếu chọn đúng thì sau 0,7 giây tự sang câu sau, nếu chọn sai thì ở lại câu đó để xem, tự bấm Sau (câu đúng/sai nhiều ý: xét khi đã trả lời đủ các ý và tất cả đều đúng). Chế độ nộp bài: chọn xong sang câu sau luôn (câu nhiều ý tự bấm Sau), nộp bài rồi xem lại từng câu kèm đáp án.
- **Câu hỏi luôn được trộn** mỗi lần bắt đầu và mỗi lần bấm "Làm lại" (trộn lẫn giữa các đề nếu chọn nhiều). Không có nút trộn riêng: người dùng muốn thứ tự mới ở mỗi lần làm, không cần phải nhớ bấm.

Khi người dùng muốn đổi giao diện hay hành vi, sửa `assets/engine.html` ở một chỗ duy nhất. Giữ CSS gọn: phong cách tối giản là yêu cầu của người dùng, đừng thêm trang trí.

## Khi người dùng báo đáp án sai

1. Đối chiếu bản đáp án đúng với đề **theo nội dung đáp án, không theo chữ cái** (engine trộn, nguồn có thể đổi thứ tự).
2. Câu trùng lặp giữa nhiều đề (đề cuối kì lặp lại câu chương) phải sửa đồng bộ: tìm theo nội dung câu hỏi + lựa chọn trong mọi đề.
3. Lấy JSON từ chính file đề đang có bằng `set_to_json.py`, kiểm tra giá trị cũ trước khi đổi (assert), sửa đúng câu cần sửa, dựng lại bằng `build_set.py` cùng tên file, rồi so sánh JSON cũ/mới để chắc chỉ có thay đổi dự kiến.
4. Dựng lại bản nhúng sẵn bằng `bundle.py`, xóa bản nhúng cũ, báo người dùng từng câu đã đổi (cũ → mới) và câu nào nguồn tự mâu thuẫn.

## Tệp trong skill

- `scripts/from_quizizz_pdf.py`: PDF Quizizz → JSON (tự đối chiếu với bảng đáp án)
- `scripts/from_statements_pdf.py`: PDF phát biểu Đúng./Sai. theo chương → JSON (mỗi chương một đề)
- `scripts/build_set.py`: JSON → file đề (kiểm tra lỗi, in bảng đáp án)
- `scripts/set_to_json.py`: file đề .html → JSON (để sửa đáp án rồi dựng lại)
- `scripts/bundle.py`: nhúng sẵn đề vào bản sao engine
- `assets/engine.html`: engine
- `assets/set_template.html`: template của file đề
- `assets/example.json`: ví dụ đầu vào đủ hai loại câu hỏi
