---
name: lam-web-on-thi
description: Dựng web ôn thi cho một môn học bằng HTML/CSS/JS thuần (không cần build, đăng miễn phí lên GitHub Pages). Web gồm học theo chương, đề các năm chép nguyên văn có lời giải và gợi ý chia điểm, trắc nghiệm theo chương có giải thích, thi thử có đồng hồ, gen đề mới theo mã từ ngân hàng câu, câu sai và thống kê lưu trên trình duyệt. Máy chấm trắc nghiệm và đáp số; câu tự luận/code thì người học tự chấm theo gợi ý; môn có dạng câu riêng thì thêm mô-đun (mẫu CSDL có phụ thuộc hàm và chạy thật lời giải SQL trên SQL Server). Kèm code mẫu tách từ web ôn thi CSDL đã chạy thật, script tạo web và bộ test. Dùng skill này mỗi khi người dùng muốn làm web ôn thi, web ôn tập, trang luyện đề, thi thử online, ngân hàng trắc nghiệm, gen đề ngẫu nhiên, hoặc đưa đề cũ có lời giải lên web cho lớp, với bất kỳ môn nào (CSDL, KTMT, mạng, toán…), kể cả khi họ chỉ nói "làm web ôn bài". Use for any exam-prep, practice-test or quiz website for a course.
---

# Làm web ôn thi

Skill này đóng gói cách đã làm web ôn thi CSDL cuối kỳ: https://25522017-npat.github.io/ON-TAP-CSDL-THUC-HANH-CK1/

- **Bộ khung web dùng chung mọi môn:** `template/`. Dữ liệu để trống, có chú thích định dạng.
- **Mẫu CSDL đầy đủ dữ liệu + mô-đun phụ thuộc hàm:** `mau-csdl/`
- **Tạo web mới:** `scripts/tao-web.mjs`
- **Chạy bộ test trên một web:** `scripts/kiem-tra.mjs`
- **Định dạng dữ liệu:** `references/dinh-dang-du-lieu.md`. Đọc trước khi soạn `assets/*.js`.
- **Quy tắc soạn nội dung:** `references/quy-tac-noi-dung.md`. Đọc trước khi chép đề, viết lời giải, soạn trắc nghiệm.
- **Môn CSDL, chạy thật lời giải SQL:** `references/mo-dun-csdl.md`

`<skill>` là thư mục chứa file này: `C:\Users\Admin\.claude\skills\lam-web-on-thi`.

## Cách làm việc với người dùng

Người dùng thường là sinh viên tự làm web ôn cho mình và cho lớp. Họ cần nội dung đúng hơn cần web đẹp: đáp án sai trên web ôn thi làm người học mất điểm thật.

- **Hỏi đủ, không đoán.** Cấu trúc đề, thang điểm, thời gian, phạm vi chương phải lấy từ tài liệu hoặc từ người dùng.
  - Thiếu tài liệu thì hỏi. Không tự điền "đề thường có 3 câu".
  - Chữ giới thiệu, tóm tắt được soạn nháp, nhưng phải đưa người dùng duyệt.
- **Tài liệu người dùng đưa (đề, slide, lời giải của họ) giữ nguyên.** Thấy lỗi thì ghi chú và hỏi, không tự sửa.
- **Không đưa thông tin cá nhân của người khác lên web**: watermark "Downloaded by …", email, MSSV trong file tải về.
- **Web luôn đăng công khai:** repo GitHub public + bật GitHub Pages, không hỏi public hay private (Bước 6).
- **Web đã đăng thì sửa trên máy trước, chỉ push bản sửa khi người dùng nói rõ** (ví dụ "push đi"), vì cả lớp đang dùng.
- **Đường dẫn có chữ tiếng Việt** (ví dụ `Desktop\ôn thi…`): viết script bằng công cụ Write, truyền đường dẫn làm tham số. Không nhúng đường dẫn vào chuỗi Python/bash.

## Bước 1: Hỏi thông tin

Hỏi gọn trong 1–2 lượt. Chọn lựa thì dùng câu hỏi trắc nghiệm, thông tin tự do thì hỏi trong chat.

| Thông tin | Ví dụ | Dùng ở đâu |
|---|---|---|
| Tên web, tên môn, mã môn, trường | Ôn thi KTMT cuối kỳ; Kiến trúc máy tính; IT006 | Tham số `tao-web.mjs`, `site.js` |
| Tên ngắn không dấu | `ktmt-ck` | `SITE.id`: khóa lưu tiến độ, tên repo |
| Tài liệu | Slide các chương, đề các năm (PDF), lời giải nếu có | Trang học, `exams.js`, `quiz-data.js` |
| Cấu trúc đề | Lý thuyết 90′ (câu 1: 7.5đ, câu 2: 2.5đ); thực hành 75′ | `nhanh`, `EXAMS`, `KHUNG` |
| Dạng câu | Trắc nghiệm, điền số, tự luận, code; có dạng máy chấm được riêng không | Chọn `kind`, có cần viết mô-đun không |
| Chạy thật lời giải bằng gì | SQL Server, gcc, Python | Bước 4 |
| Thư mục tạo web | `D:\...\on-thi-ktmt` (thư mục mới hoặc trống) | Tham số `tao-web.mjs` |
| Tên repo (luôn public + GitHub Pages) | `ON-THI-KTMT` | Bước 6 |

## Bước 2: Tạo web từ khung

```
node <skill>/scripts/tao-web.mjs "<thư mục mới>" --ten "Ôn thi KTMT cuối kỳ" --mon "Kiến trúc máy tính" --id ktmt-ck --ma-mon IT006 --truong "Trường …"
```

- Môn CSDL: thêm `--mau csdl` để có sẵn đề, ngân hàng, trắc nghiệm, trang học và mô-đun phụ thuộc hàm. Xem `references/mo-dun-csdl.md`.
- Script không ghi đè thư mục đã có file.
- Người dùng có trang tổng hợp các web ôn thi (trang gom link mọi môn): thêm `--hub "<link trang đó>"` để thanh menu có nút "← Tất cả môn". Đăng web xong thì hỏi có thêm thẻ môn mới vào trang tổng hợp không.
- Web tạo ra gồm 4 trang (`index.html`, `hoc.html`, `de-thi.html`, `luyen-tap.html`), thư mục `assets/` và `README.md`.

## Bước 3: Soạn nội dung

Đọc `references/dinh-dang-du-lieu.md` và `references/quy-tac-noi-dung.md` trước. Làm theo thứ tự sau, vì phần sau dựa vào phần trước:

1. `assets/site.js`: chương, nhóm đề, menu.
2. `assets/exams.js`: chép từng đề thật nguyên văn, rồi viết lời giải, giải thích, gợi ý chia điểm.
   - Đọc PDF bằng skill `pdf` hoặc `pdftotext -layout`.
   - Bỏ dòng watermark khi chép.
3. `assets/bank.js`:
   - Lấy câu đề thật bằng `ref`, soạn thêm câu cùng dạng.
   - Dựng `KHUNG` theo đúng cấu trúc đề thật.
4. `assets/quiz-data.js`: trắc nghiệm theo chương, có nguồn slide, rải đều vị trí đáp án.
5. `hoc.html`, `index.html`: sửa các chỗ ghi `SỬA`.

Môn có dạng câu máy chấm được mà 3 dạng sẵn có (`mcq`, `so`, `tuluan`) không làm được: viết `assets/mod-<tên>.js` theo mục 8 của `dinh-dang-du-lieu.md`, lấy `mau-csdl/assets/mod-csdl.js` làm mẫu. Viết kèm test cho mô-đun, như `tests/engine.test.mjs` làm với `fd`.

Đề nhiều thì làm từng đề một và chạy test sau mỗi đề. Đừng soạn hết rồi mới kiểm.

## Bước 4: Chạy thật lời giải

Lời giải chưa chạy thật thì chưa được coi là đúng.

- **SQL:** `mau-csdl/tools/xuat-loi-giai.mjs` + `verify_sql.py`, xem `references/mo-dun-csdl.md`.
- **Code khác:** biên dịch, chạy với dữ liệu thử, so kết quả.
- **Bài tính số:** tính lại bằng script nhỏ.
- Sai thì sửa lời giải, rồi chạy lại cho tới khi hết lỗi.

## Bước 5: Test và xem trên trình duyệt

```
node <skill>/scripts/kiem-tra.mjs "<thư mục web>"
```

Bộ test kiểm:

- Token chưa thay, dòng watermark.
- `SITE`, trắc nghiệm, đề: id trùng, đáp án ngoài phạm vi, phương án trùng, tổng điểm, gợi ý chia điểm cộng đủ 1.
- Ngân hàng: `ref` không tìm thấy câu.
- Khung đề: 30 mã đề phải gen được, cùng mã ra cùng đề, đủ điểm, không trùng câu.
- Link nội bộ trỏ tới file có thật.

Phải qua hết test rồi mới xem trên trình duyệt.

Xem trên trình duyệt:

- Mở web qua server tĩnh: `python -m http.server 8765 --directory "<thư mục web>"`.
  - Trong Claude desktop app thì tạo `.claude/launch.json` tạm cho lệnh này rồi dùng `preview_start`.
  - Xong thì dừng server, xóa file tạm.
- Kiểm tra ở bề rộng 1280px và 375px:
  - Console không lỗi, không tràn ngang: `document.documentElement.scrollWidth <= innerWidth`.
  - Đề các năm: chuyển đề, mở lời giải, nút Copy.
  - Luyện tập:
    - Làm vài câu trắc nghiệm, xem Câu sai.
    - Thi thử: nhập bài, tải lại trang (bài làm còn), bấm Nộp 2 lần, tick tự chấm thấy điểm đổi.
    - Gen đề có mã, bắt đầu làm.
    - Thống kê, Xóa tiến độ.
  - Chế độ tối.
- Người dùng muốn xem trước trên điện thoại: đăng web lên artifact riêng tư (`publish_files`, kèm cả thư mục `assets/`) và gửi link. Artifact chỉ người dùng thấy, khác với push lên GitHub.

## Bước 6: Đăng lên GitHub Pages

Luôn làm khi web đã qua Bước 5: repo **public** và bật Pages, không cần hỏi. Không tạo repo private.

Trước lần push đầu tiên, kiểm tra repo không chứa thông tin cá nhân. Lịch sử commit public thì ai cũng đọc được:

- File bàn giao / ghi chú riêng cho Claude (ví dụ `TIEP-TUC.md`) đưa vào `.gitignore`.
- Tìm tên, email, MSSV, đường dẫn máy cá nhân: `git grep -n -i -E "<tên>|@gmail|Users/"`.
- Lỡ commit rồi thì gỡ khỏi lịch sử trước khi public (`git filter-branch --index-filter 'git rm --cached --ignore-unmatch <file>' -- main`; sao lưu file trước vì lệnh này xóa cả bản trên máy).

1. `git init`, commit, rồi `gh repo create <tên> --public --source . --push`. Repo cũ thì push vào repo đó, hỏi trước nếu phải thay nhánh `main`.
2. Bật Pages: `gh api repos/<chủ>/<repo>/pages -X POST -f "source[branch]=main" -f "source[path]=/"`.
3. Link có dạng `https://<tên>.github.io/<repo>/`.
4. GitHub Pages cho trình duyệt giữ file cũ khoảng 10 phút. Push xong thì đợi 1–2 phút, mở link thật, tải lại trang, kiểm tra phần vừa sửa và console.
5. Push bị chuyển chạy nền vì lâu: kiểm tra lại bằng `git log origin/main -1`. Đừng push lại khi chưa biết lần trước xong chưa.

## Lỗi đã gặp ở web CSDL (đừng lặp lại)

| Triệu chứng | Nguyên nhân | Cách xử lý |
|---|---|---|
| Test báo file khác dù không sửa gì, ngay sau `git checkout` trên Windows | Git `autocrlf` checkout ra CRLF | Test đọc file đã đổi `\r\n` thành `\n` (đã làm). Xem đuôi dòng thật bằng `git ls-files --eol`, đừng tin `grep` của Git Bash. |
| Tiến độ web này hiện sang web khác của cùng tài khoản | Mọi web trên `<tên>.github.io` dùng chung localStorage | Mỗi web một `SITE.id` riêng (khóa `onthi.<id>.v1`). Chỉ khóa `theme` dùng chung. |
| Nút Nộp bài / Xóa tiến độ không phản hồi khi xem trong artifact | `confirm()` bị chặn trong khung xem | Nút bấm 2 lần để xác nhận (đã làm). Không dùng `confirm()` / `alert()`. |
| Trang tràn ngang trên điện thoại 375px | Bảng lược đồ rộng | Bảng đặt trong `div.tbl-scroll`. CSS đã cho `table.schema` cuộn ngang. |
| Chữ gợi ý ô nhập trùng đúng đáp án một đề | Placeholder lấy ví dụ từ đề thật | Placeholder chỉ mô tả cách nhập ("các khóa, cách nhau dấu phẩy") |
| Dòng "Downloaded by …@…" lọt lên web | Chép nguyên văn từ PDF tải về | Bỏ khi chép. Test bắt các dòng watermark thường gặp. |
| Sửa JS xong, mở lại trang vẫn chạy bản cũ (kể cả server trên máy) | Trình duyệt giữ file cũ trong cache | Tải lại cứng (Ctrl+Shift+R). Khi kiểm bằng công cụ: `fetch(url, {cache: 'reload'})` rồi `location.reload()`. |
| Lời giải SQL đúng trên dữ liệu mẫu nhưng sai khi thi | Dữ liệu mẫu không có ca biên | Dữ liệu mẫu cố ý có ca dễ sai (bằng ngưỡng, khác năm, hòa nhau), ghi ở đầu file |

## Code mẫu gồm những gì

```
template/                  khung dùng chung (dữ liệu trống, chỗ cần sửa ghi SỬA)
  index.html hoc.html de-thi.html luyen-tap.html README.md
  assets/style.css         giao diện sáng/tối, in được, điện thoại
  assets/shell.js          thanh menu dựng từ SITE.nav, nút sáng/tối
  assets/app.js            tô màu SQL, nút Copy, mở/đóng lời giải, mục lục trang học (window.TRANG.decorate)
  assets/on-thi.js         engine: vẽ đề, chấm, gen đề theo khung, trang Đề các năm và Luyện tập
  assets/site.js quiz-data.js exams.js bank.js   dữ liệu (để trống, có chú thích định dạng)
mau-csdl/                  chép đè lên khung khi chạy --mau csdl
  hoc.html                 trang học CSDL 6 chương + máy tính phụ thuộc hàm
  assets/                  dữ liệu CSDL, fd.js fd-ui.js (thuật toán + lời giải từng bước), mod-csdl.js (dạng fd)
  tools/verify_sql.py      chạy thật lời giải SQL trên SQL Server
  tools/xuat-loi-giai.mjs  xuất lời giải SQL của web ra JSON cho verify_sql.py
scripts/tao-web.mjs        tạo web mới
scripts/kiem-tra.mjs       chạy tests/ trên một web
tests/engine.test.mjs      test engine + mô-đun fd (không cần web)
tests/du-lieu.test.mjs     test dữ liệu và link của một web
tests/tao-web.test.mjs     test script tạo web (--hub)
```
