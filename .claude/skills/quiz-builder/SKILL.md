---
name: "quiz-builder"
description: "Biến file đáp án / đề thi (PDF, docx, xlsx, txt, ảnh, nội dung dán) thành file HTML bộ đề và tạo pull request lên kho DB146.github.io. Dùng khi muốn tạo đề, quiz, bài luyện tập, hoặc hỏi về engine."
---

# Quiz Builder

Skill này giữ cho mọi bộ đề có **cùng một định dạng** và dùng **cùng một engine**. Nhờ vậy, mỗi lần người dùng đưa một file đáp án mới, kết quả luôn giống hệt các lần trước, và engine mở được tất cả.

Skill nằm trong chính repo này, tại `.claude/skills/quiz-builder/`. Trong tài liệu, `<repo>` là thư mục gốc của bản clone và `<skill>` là `<repo>/.claude/skills/quiz-builder`.

Có hai thành phần:

| Thành phần | Vai trò | Ai tạo |
|---|---|---|
| **File đề** (`<ten-de>.html`) | Chứa câu hỏi + đáp án của một bộ đề, tự mở được để xem đáp án | Claude, bằng `<repo>/tools/build_set.py` |
| **Engine** (`index.html` trong repo `DB146/DB146.github.io`) | Giao diện làm bài: chọn đề, chọn chế độ, trộn, chấm; tự tải đề từ `de/` của cùng repo | Có sẵn trong repo |

Đề không nhúng trong engine. Kho đề là `de/<ten-mon>/<ten-de>.html`, danh sách là `de/index.json` (do `tools/publish.py` sinh ra, không sửa tay). Trang chạy: https://db146.github.io/

Lý do tách như vậy: file đề chỉ là dữ liệu, engine chứa toàn bộ logic. Sửa engine một lần thì mọi đề được hưởng; thêm đề không cần động vào engine.

## Quy trình khi nhận file đáp án

1. **Đọc nguồn.** Dùng công cụ phù hợp với định dạng (docx/pdf/xlsx có skill riêng; ảnh thì xem trực tiếp; text thì Read). Nếu nguồn có nhiều đề, tách thành nhiều file đề, mỗi đề một `title`.
2. **Trích thành JSON** theo schema bên dưới, lưu ở thư mục tạm (không phải thư mục giao cho người dùng). Clone repo trước, vì công cụ mới nằm trong `<repo>/tools/`.
   - **PDF có đáp án đúng in chữ đỏ** (đen là sai): `python -I <repo>/tools/from_red_pdf.py file.pdf --outdir <thư mục JSON> --prefix "Tên môn"`. Mỗi đề "Đề ..." ra một JSON; câu có nhiều lựa chọn đỏ thành `answer` nhiều chữ cái. Xem mọi dòng "BẤT THƯỜNG" và đối chiếu vài trang bằng ảnh.
   - **PDF in từ Quizizz** (có bảng "Phím trả lời" ở cuối): chạy `python <skill>/scripts/from_quizizz_pdf.py file.pdf -o de.json [--title "Tên đề"]`. Script đọc theo tọa độ chữ (vì PDF xếp lựa chọn thành lưới 2 cột nên văn bản thô bị đảo thứ tự), lấy tiêu đề từ PDF (bỏ phần tên CLB; dùng `--title` khi người dùng muốn đặt tên khác, ví dụ "Đề cuối kì 01") và đối chiếu từng đáp án với bảng đáp án. Nó in "BẤT THƯỜNG" nếu số câu lệch hoặc đáp án không khớp; hãy xem từng điểm, đừng bỏ qua. Cần `pdftotext` và `pdfplumber`. Văn bản được chuẩn hóa về NFC vì có PDF trộn dấu dạng ghép và tách rời, làm hai chuỗi giống hệt khi nhìn vẫn so khớp sai.
   - **PDF "phát biểu đánh số + Đúng./Sai. + giải thích"**, chia theo CHƯƠNG (bộ câu hỏi đúng/sai): chạy `python <skill>/scripts/from_statements_pdf.py file.pdf --outdir <thư mục JSON> --name N="Tên chương"...`. Hỗ trợ cả dạng "Câu N." và tên chương ngay sau "CHƯƠNG N". Phần "tình huống"/"tự luận" ở cuối PDF được bỏ qua có chủ đích (engine chỉ có 2 loại câu). Mỗi chương ra một JSON gồm các câu đúng/sai một ý, tên đề dạng "Đúng sai - Chương N: Tên chương" (tiền tố để không trùng tên đề trắc nghiệm cùng chương, vì engine coi cùng tên là cùng một đề và ghi đè). Tên chương trong PDF viết hoa toàn bộ nên hãy đặt lại bằng `--name` cho đúng chính tả (Nhà nước, Pháp luật...). Script in "LƯU Ý" khi số thứ tự nhảy/lặp trong nguồn; giữ nguyên thứ tự nguồn và báo lại người dùng.
   - **PDF quét có lớp chữ OCR**: lỗi chính tả có thể là của tài liệu gốc chứ không phải của OCR. Trước khi "sửa", phóng to ảnh trang để kiểm tra (đừng tin ảnh độ phân giải thấp), và đừng sửa lỗi có trong ảnh gốc.
   - **Tên đề** (`title`): lấy số chương và tên chương, bỏ phần đuôi như tên câu lạc bộ/nền tảng; giữ "(Phần N)" vì nó phân biệt các đề cùng chương.
3. **Chạy script:**
   ```bash
   python -I <repo>/tools/build_set.py de.json --outdir <thư mục đầu ra> --expect <số câu trong nguồn>
   ```
   Script kiểm tra lỗi (thiếu đáp án, đáp án ngoài phạm vi lựa chọn...) và in bảng `số câu:đáp án`.
4. **Đối chiếu** bảng đáp án script in ra với nguồn, ít nhất vài câu đầu, vài câu cuối và mọi câu bạn thấy mơ hồ. Đây là bước quan trọng nhất: một đáp án sai trong đề sẽ dạy sai người học mà họ không biết.
5. **Tạo pull request** ngay sau khi đối chiếu xong, không cần hỏi lại (xem mục dưới).
6. **Giao file.** Gửi file đề cho người dùng. Nói ngắn gọn: số câu, môn, link pull request (hoặc vì sao chưa tạo được), đề nào bị ghi đè, và có câu nào bạn không chắc.

## Đưa thay đổi lên repo bằng pull request

Mọi thay đổi trên `DB146/DB146.github.io` (đề, engine, công cụ, skill) đi qua **pull request** vào `main`. **Không push thẳng lên `main`** và không tự merge: người dùng xem rồi merge, sau đó trang public mới cập nhật. Nếu họ bảo đừng tạo pull request thì chỉ gửi file.

1. Cần bản clone có quyền push. Nếu chưa có, lấy repo bằng công cụ GitHub của bạn (ví dụ connector với `add_repo`, `access: push`).
2. Tạo nhánh mới từ `main` mới nhất:
   ```bash
   git -C <repo> fetch --depth=50 origin main
   git -C <repo> switch -c <tên-nhánh> origin/main
   ```
3. Thêm đề, **không dùng `--push`** (cờ đó commit và push thẳng nhánh đang đứng):
   ```bash
   python <repo>/tools/publish.py --subject "Tên môn" de1.html de2.html
   ```
   `--subject` là tên môn tiếng Việt đầy đủ; dùng lại đúng tên đã có trong `subjects` của `de/index.json` nếu cùng môn. Không rõ môn thì hỏi. Một lần chạy chỉ nhận một `--subject`, nên đề thuộc nhiều môn thì chạy riêng từng môn.
4. Commit, push nhánh, mở pull request:
   ```bash
   git -C <repo> add --all de
   git -C <repo> commit -m "Cập nhật đề: <tên đề>"
   git -C <repo> -c push.negotiate=true push -u origin <tên-nhánh>
   ```
   Mở pull request vào `main` bằng công cụ GitHub có sẵn (ví dụ `gh pr create --base main --head <tên-nhánh>`; nếu môi trường chặn GraphQL, dùng `gh api repos/DB146/DB146.github.io/pulls -f title=... -f head=<tên-nhánh> -f base=main -f body=...`). Mô tả ghi số câu, môn, đề bị ghi đè và câu chưa chắc.
5. Đề trùng `title` với đề trong kho sẽ bị ghi đè, kể cả khác môn. Trước khi chạy, xem `de/index.json` (và các pull request đang mở): nếu trùng tên mà là đề khác, đổi `title`.
6. Chỉ báo "đã tạo pull request" khi có link. Không tạo được thì gửi link `https://github.com/DB146/DB146.github.io/compare/main...<tên-nhánh>` để người dùng tự mở; push nhánh cũng lỗi thì gửi file và nói rõ. Không force push.
7. Pull request xung đột ở `de/index.json` (do đề khác vừa merge): merge `origin/main` vào nhánh, chạy lại `publish.py` không kèm file để dựng lại danh sách, rồi commit. Không sửa tay. Nếu tên môn mới bị mất, thêm `--subject "Tên môn"`.

Xóa đề: trên nhánh mới, xóa file trong `de/`, chạy `python <repo>/tools/publish.py`, rồi làm tiếp bước 4.

Đổi tên đề hoặc chuyển môn: `publish.py` giữ nguyên chỗ file cũ khi trùng `title`, nên chạy lại với `--subject` khác không chuyển được môn. Làm như sau: lấy JSON bằng `set_to_json.py`, sửa `title` nếu cần, dựng lại ra thư mục tạm, xóa file cũ trong `de/`, rồi `publish.py --subject "Tên môn" file-mới.html` và mở pull request như trên.

Quy ước tên đề theo môn đang có trong kho: "Tên môn - Đề N" (ví dụ "Đường lối quốc phòng - Đề 1"), đánh số liên tục; xem `de/index.json` để lấy số kế tiếp. `from_red_pdf.py` đặt tên theo tiêu đề trong PDF, nên kiểm tra và sửa `title` trong JSON cho khớp quy ước.

Chỉ khi người dùng cần bản chạy offline, nhúng đề vào bản sao engine của repo:

```bash
python <skill>/scripts/bundle.py engine-co-de.html de1.html de2.html
```

Khi không có mạng, bản này vẫn làm được đề đã nhúng, chỉ hiện dòng báo không tải được danh sách đề.

## Schema JSON

Chỉ có **hai loại câu hỏi**: chọn đáp án (một hoặc nhiều đáp án đúng) và đúng/sai. Các dạng khác (tự luận/điền khuyết) không được hỗ trợ: bỏ qua chúng và báo lại người dùng đã bỏ những câu nào.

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

- **Chọn đáp án** (`options` + `answer`): `answer` là một chữ cái (`"B"`), hoặc nhiều chữ cái (`"AC"`) khi nguồn đánh dấu nhiều đáp án đúng; người học phải chọn đủ và không thừa.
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

- Tự tải đề trong repo và nhóm theo môn. Có thể nạp thêm file đề (.html hoặc .json) bằng nút chọn file; đề tự nạp nằm ở nhóm "Đề tự nạp", được nhớ trong trình duyệt, và thay đề cùng tên trong repo. Tích chọn **nhiều đề** để làm gộp.
- Hai chế độ: **Hiện đáp án ngay** (đúng/sai hiện sau mỗi câu) hoặc **Nộp bài mới hiện đáp án** (chấm một lượt, ra điểm).
- Chọn 1 đáp án: bấm là biết đúng/sai. Nhiều đáp án: ô tích kèm dòng "Chọn tất cả đáp án đúng"; chế độ "ngay" bấm Xác nhận mới chấm. Đúng/sai: mỗi ý có hai nút Đúng/Sai và được chấm riêng (chế độ "ngay" chấm từng ý ngay khi chọn).
- **Đáp án tự động được trộn** mỗi lần bắt đầu hoặc bấm "Làm lại". Câu có lựa chọn tham chiếu nhau ("Cả B và C", "Tất cả đều đúng", "Không có đáp án nào đúng") hoặc toàn số được giữ nguyên thứ tự, vì trộn sẽ làm sai nghĩa; vì vậy đừng viết lại các lựa chọn kiểu đó khi trích xuất.
- Nút **Chọn tất cả** và nút **Xóa** (xóa các đề đang được tích) nằm cạnh nhau. Không có nút xóa riêng cho từng đề. Nút Xóa chỉ ẩn đề trên trình duyệt đó (được nhớ cho lần mở sau), không xóa khỏi repo.
- **Mỗi lần chỉ hiện một câu.** Có nút Trước/Sau (và phím ←/→) và Mục lục (lưới số câu, tô màu theo đã làm/đúng/sai). Chế độ hiện đáp án ngay: chọn xong hiện đáp án đúng; **trả lời đúng thì sau 0,75 giây tự sang câu sau, trả lời sai thì đứng yên** để người học xem đáp án rồi tự bấm Sau (câu đúng/sai nhiều ý chỉ sang khi trả lời đủ và đúng mọi ý; câu nhiều đáp án tính sau khi bấm Xác nhận). Chế độ nộp bài: chọn xong sang câu sau luôn (câu đúng/sai nhiều ý và câu nhiều đáp án tự bấm Sau), nộp bài rồi xem lại từng câu kèm đáp án.
- **Câu hỏi luôn được trộn** mỗi lần bắt đầu và mỗi lần bấm "Làm lại" (trộn lẫn giữa các đề nếu chọn nhiều). Không có nút trộn riêng: người dùng muốn thứ tự mới ở mỗi lần làm, không cần phải nhớ bấm.

Khi người dùng muốn đổi giao diện hay hành vi, sửa trực tiếp `index.html` hiện tại trong repo; không chép đè nó bằng bản engine khác, vì sẽ mất các tính năng đang có. Giữ CSS gọn: phong cách tối giản là yêu cầu của người dùng, đừng thêm trang trí.

## Khi người dùng báo đáp án sai

1. Đối chiếu bản đáp án đúng với đề **theo nội dung đáp án, không theo chữ cái** (engine trộn, nguồn có thể đổi thứ tự).
2. Câu trùng lặp giữa nhiều đề (đề cuối kì lặp lại câu chương) phải sửa đồng bộ: tìm theo nội dung câu hỏi + lựa chọn trong mọi đề.
3. Lấy JSON từ file đề trong `de/` của repo bằng `set_to_json.py` rồi dựng bằng `<repo>/tools/build_set.py`, kiểm tra giá trị cũ trước khi đổi (assert), sửa đúng câu cần sửa, dựng lại bằng `<repo>/tools/build_set.py` cùng tên file, rồi so sánh JSON cũ/mới để chắc chỉ có thay đổi dự kiến.
4. Đưa lên bằng pull request như trên, báo người dùng từng câu đã đổi (cũ → mới) và câu nào nguồn tự mâu thuẫn.

## Tệp liên quan

- `<skill>/scripts/from_quizizz_pdf.py`: PDF Quizizz → JSON (tự đối chiếu với bảng đáp án)
- `<skill>/scripts/from_statements_pdf.py`: PDF phát biểu Đúng./Sai. theo chương → JSON (mỗi chương một đề)
- `<skill>/scripts/set_to_json.py`: file đề .html → JSON (để sửa đáp án rồi dựng lại)
- `<skill>/scripts/bundle.py`: nhúng sẵn đề vào bản sao engine
- `<skill>/assets/example.json`: ví dụ đầu vào đủ hai loại câu hỏi
- `<repo>/tools/from_red_pdf.py`: PDF đáp án chữ đỏ → JSON
- `<repo>/tools/build_set.py` (template `tools/set_template.html`): JSON → file đề
- `<repo>/tools/publish.py`: đưa file đề vào `de/`, dựng `de/index.json` (không dùng `--push`)
