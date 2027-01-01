---
name: "quiz-builder"
description: "Biến file đáp án / đề thi (PDF, docx, xlsx, txt, ảnh, nội dung dán) thành file HTML bộ đề và tạo pull request lên kho DB146.github.io. Hỗ trợ cả đề tự luận (chỉ có đề, công thức LaTeX, một trang). Dùng khi muốn tạo đề, đề tự luận, quiz, bài luyện tập, hoặc hỏi về engine."
---

# Quiz Builder

Repo `DB146/DB146.github.io` (public, trang https://db146.github.io/) gồm:

- `index.html`: engine làm bài, tự tải đề từ `de/`.
- `edit.js`: trình sửa đề trên web (lưu trong trình duyệt, tải file, hoặc gửi commit lên pull request bằng token của người dùng). File đề nó sinh ra phải giống `tools/build_set.py`; đổi định dạng thì sửa cả hai.
- `sw.js`, `manifest.webmanifest`, `icons/`: phần PWA (cài như ứng dụng, dùng được khi mất mạng).
- `de/<ten-mon>/<ten-de>.html`: mỗi file một đề. `de/index.json` do `tools/publish.py` sinh ra, không sửa tay.
- `tools/`: công cụ dựng và đăng đề.
- `.claude/skills/quiz-builder/`: skill này. Khi sửa skill hoặc đổi hành vi engine, sửa cả bản ở đây.

`<repo>` là thư mục gốc của bản clone, `<skill>` là `<repo>/.claude/skills/quiz-builder`. Clone repo trước khi làm; nếu chưa có quyền, lấy repo bằng công cụ GitHub của bạn (ví dụ connector với `add_repo`, `access: push`).

## Quy trình khi nhận file đáp án

Nguồn là đề **tự luận** (không có đáp án, để đọc và làm) thì theo mục "Đề tự luận" bên dưới, không theo các bước 2, 4, 5.

1. **Đọc nguồn** bằng công cụ hợp với định dạng. Nguồn có nhiều đề thì tách mỗi đề một file.
2. **Trích thành JSON** (schema bên dưới), lưu ở thư mục tạm. Với PDF đúng dạng thì dùng script, và xem từng dòng "BẤT THƯỜNG" / "LƯU Ý" nó in ra:
   - Đáp án đúng in **chữ đỏ**: `python -I <repo>/tools/from_red_pdf.py file.pdf --outdir <dir> --prefix "Tên môn"`. Đối chiếu thêm vài trang bằng ảnh.
   - In từ **Quizizz** (có bảng "Phím trả lời"): `python <skill>/scripts/from_quizizz_pdf.py file.pdf -o de.json [--title "Tên đề"]`.
   - **Phát biểu + Đúng./Sai.** chia theo chương: `python <skill>/scripts/from_statements_pdf.py file.pdf --outdir <dir> --name N="Tên chương"`. Đặt `--name` cho mọi chương để đúng chính tả (nguồn viết hoa toàn bộ).
   - **PDF quét có lớp OCR**: trước khi sửa một lỗi chính tả, phóng to ảnh trang; lỗi có trong ảnh gốc thì giữ nguyên.
3. **Đặt tên đề** (`title`): theo quy ước đang có trong `de/index.json`, ví dụ "Đường lối quốc phòng - Đề 3" hoặc "Chương 3: ... (Phần 1)". Bỏ tên câu lạc bộ/nền tảng, giữ "(Phần N)". Tên phải khác mọi đề trong kho và trong pull request đang mở, vì **đề trùng tên sẽ ghi đè đề cũ, kể cả khác môn**. Chỉ trùng khi cố ý cập nhật đề đó.
4. **Dựng file đề:**
   ```bash
   python -I <repo>/tools/build_set.py de.json --outdir <thư mục đầu ra> --expect <số câu trong nguồn>
   ```
5. **Đối chiếu** bảng `số câu:đáp án` script in ra với nguồn: ít nhất vài câu đầu, vài câu cuối và mọi câu mơ hồ. Đây là bước quan trọng nhất: đáp án sai sẽ dạy sai người học mà họ không biết.
6. **Đưa lên pull request** (mục dưới), không cần hỏi lại.
7. **Báo cáo** và gửi file đề: số câu, môn, link pull request, đề bị ghi đè, câu đã bỏ hoặc chưa chắc.

## Pull request

Mọi thay đổi trong repo (đề, engine, công cụ, skill) đi qua pull request vào `main`. **Không push thẳng lên `main`, không force push, không tự merge**: người dùng merge thì trang mới cập nhật. Nếu họ bảo đừng tạo pull request thì chỉ gửi file.

**Đang có pull request mở thì commit vào pull request mới nhất, không tạo pull request mới.** Trình sửa đề trên web (`edit.js`) cũng làm vậy.

1. Tìm pull request mở mới nhất vào `main` có nhánh nằm trong repo này (bỏ qua PR từ fork):
   ```bash
   gh api 'repos/DB146/DB146.github.io/pulls?state=open&base=main&sort=created&direction=desc' \
     --jq '[.[] | select(.head.repo.full_name == "DB146/DB146.github.io")][0] | .number, .head.ref'
   ```
   Có thì `<tên-nhánh>` là nhánh của nó: `git -C <repo> fetch --depth=50 origin <tên-nhánh>` rồi `git -C <repo> switch -c <tên-nhánh> FETCH_HEAD`. Không có thì tạo nhánh từ `main` mới nhất:
   ```bash
   git -C <repo> fetch --depth=50 origin main
   git -C <repo> switch -c <tên-nhánh> origin/main
   ```
2. Với đề, thêm vào kho, **không dùng `--push`** (cờ đó push thẳng nhánh đang đứng):
   ```bash
   python <repo>/tools/publish.py --subject "Tên môn" de1.html de2.html
   ```
   Dùng lại đúng tên môn trong `subjects` của `de/index.json`; không rõ môn thì hỏi. Mỗi lần chạy một môn.
3. Commit đúng các file đã đổi (đề: `git add --all de`), rồi `git -C <repo> -c push.negotiate=true push -u origin <tên-nhánh>`.
4. Đã commit vào pull request có sẵn thì xong, báo link của nó. Chưa có thì mở pull request vào `main` (`gh pr create`; nếu bị chặn GraphQL: `gh api repos/DB146/DB146.github.io/pulls -f title=... -f head=<tên-nhánh> -f base=main -f body=...`). Không mở được thì gửi link `https://github.com/DB146/DB146.github.io/compare/main...<tên-nhánh>`; push cũng lỗi thì gửi file và nói rõ.
5. Xung đột ở `de/index.json`: merge `origin/main` vào nhánh, chạy lại `publish.py` không kèm file (thêm `--subject` nếu tên môn mới bị mất), commit.

**Xóa đề:** xóa file trong `de/`, chạy `publish.py` không kèm file.

**Đổi tên đề hoặc chuyển môn:** chạy lại `publish.py` không chuyển được chỗ file. Lấy JSON bằng `python <skill>/scripts/set_to_json.py`, sửa, dựng lại ra thư mục tạm, xóa file cũ trong `de/`, rồi `publish.py` file mới.

## Schema JSON

Đề làm bài chỉ có **hai loại câu**: chọn đáp án và đúng/sai. Câu dạng khác (tự luận, điền khuyết) lẫn trong đề trắc nghiệm thì bỏ qua và báo người dùng câu nào đã bỏ; cả đề là tự luận thì xem "Đề tự luận". Ví dụ đầy đủ: `<skill>/assets/example.json`.

```json
{
  "title": "Tên đề",
  "questions": [
    {"q": "Chọn đáp án", "options": ["a", "b", "c", "d"], "answer": "B", "explain": "tùy chọn"},
    {"q": "Đề bài chung", "items": [{"text": "Ý 1", "answer": true}, {"text": "Ý 2", "answer": false}]},
    {"q": "Một phát biểu độc lập", "answer": true}
  ]
}
```

- `answer` của câu chọn đáp án là một chữ cái, hoặc nhiều chữ cái (`"AC"`) khi nguồn đánh dấu nhiều đáp án đúng.
- Phát biểu độc lập thì dùng dạng cuối, đừng tự gom thành nhóm `items`.

## Quy tắc trích xuất

- **Giữ nguyên văn** câu hỏi và lựa chọn, kể cả lỗi chính tả và dấu vết lạ của nguồn. Chỉ bỏ số thứ tự câu và tiền tố `A.`/`B)`. Đừng viết lại lựa chọn kiểu "Cả B và C", "Tất cả đều đúng": engine dựa vào đó để không trộn.
- **Không tự giải đề** (trừ khi người dùng yêu cầu). Thiếu đáp án hoặc thiếu nội dung câu thì dừng lại hỏi.
- Đáp án nguồn mâu thuẫn với nội dung: giữ theo nguồn và nêu rõ khi báo cáo.
- Câu có hình, bảng, công thức mà HTML thuần không thể hiện: mô tả ngắn trong `q` và báo người dùng.
- `explain` chỉ lấy từ nguồn, không tự soạn.

## Đề tự luận

Đề để đọc và làm tự luận, mặc định không đáp án: cả đề nằm trên một trang, công thức là MathML dựng sẵn (font `fonts/stix-two-math.woff2`). Engine chỉ hiện link mở trang, không cho tích chọn.

Nguồn là markdown: `# PHẦN ...` (nếu có), `## Chương ...`, `### Bài n. Đề bài` (hoặc `**Bài n. Đề bài**`), nhóm ý `1. ...` (nếu có), mỗi ý một dòng `a) ...`, công thức trong `$...$`.

```bash
cp <repo>/tools/essay/{build.mjs,package.json} <thư mục tạm>/ && cd <thư mục tạm> && npm install
node build.mjs nguon.md --title "Tên đề" -o de.html
python <repo>/tools/publish.py --subject "Tên môn" de.html
```

- Mỗi dòng `## ` đặt ngay trước bài đầu tiên của chương. Nguồn thiếu tiêu đề chương thì không tự thêm: báo người dùng.
- Giữ nguyên văn đề, không tự thêm lời giải. Chỉ gom về đúng cấu trúc trên (mỗi ý trên một dòng, kể cả hệ `cases`).
- `--title` là tên đề; `--subject` là tên môn, hỏi nếu không rõ.
- Script in số bài, số ý và chữ cái các ý của từng bài: đối chiếu với nguồn. Mở trang ở bề rộng điện thoại để kiểm tra công thức.

**Đáp án** (chỉ khi người dùng yêu cầu): viết sau dòng `# Đáp án`, mỗi bài `### Bài n` rồi các ý `a) ...`; script in phần này ở cuối trang và báo lỗi nếu thiếu ý. Nếu tự giải thì kiểm tra bằng tính toán (sympy/mpmath) và nói rõ với người dùng phần nào chưa kiểm được bằng máy.

Sửa đề tự luận: lấy `questions` (gồm cả `answers`) trong khối `#quiz` của file đề, ghi lại thành markdown, rồi dựng lại.

## Khi người dùng báo đáp án sai

1. So theo **nội dung đáp án, không theo chữ cái** (engine trộn lựa chọn).
2. Tìm câu đó trong mọi đề (đề cuối kì hay lặp câu của chương) và sửa đồng bộ.
3. Lấy JSON từ file trong `de/` bằng `set_to_json.py`, kiểm tra giá trị cũ (assert), chỉ sửa câu cần sửa, dựng lại bằng `build_set.py`, so sánh JSON cũ và mới.
4. Đưa lên bằng pull request, báo từng câu đã đổi (cũ → mới).

## Sửa engine

Đọc và sửa trực tiếp `index.html` hiện tại; **không chép đè bằng bản engine khác** (sẽ mất tính năng). Giữ phong cách tối giản. Các hành vi người dùng đã chốt:

- Đề tự luận chỉ là link mở trang, không tích chọn, không làm bài, không sửa trên web.
- Mỗi lần hiện một câu. Câu hỏi và lựa chọn được trộn mỗi lần bắt đầu hoặc "Làm lại"; không thêm nút trộn.
- Chế độ Ôn tập (hiện đáp án ngay): đúng thì sau 0,75 giây tự sang câu sau, sai thì đứng yên.
- Dùng được hoàn toàn khi mất mạng; có mạng thì lấy bản mới. `sw.js` tự lưu mọi đề trong `de/index.json`, nên thêm hay sửa đề không phải đụng vào nó. Nếu engine cần thêm file tĩnh mới, thêm file đó vào `SHELL` trong `sw.js`.
