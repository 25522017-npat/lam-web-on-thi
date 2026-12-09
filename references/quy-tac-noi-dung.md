# Quy tắc soạn nội dung

Người học dùng web này để ôn trước giờ thi. Một đáp án sai hoặc một đề chép lệch có thể làm họ mất điểm thật. Vì vậy nội dung phải đúng và kiểm chứng được, kể cả khi phải làm chậm hơn.

## Đề thi

- **Chép đề nguyên văn**, kể cả cách đánh số câu và thứ tự câu. Không viết lại cho "gọn hơn".
- **Đề có lỗi chính tả hoặc lỗi dữ kiện thì giữ nguyên và ghi chú**, ví dụ `(đề ghi "SoLuong", lược đồ ghi "SL")`. Không âm thầm sửa: người học phải nhận ra đúng đề mình sẽ gặp. Muốn sửa thì hỏi người dùng.
- **Bỏ watermark và thông tin cá nhân** có trong file tải về: dòng "Downloaded by …", email, MSSV, tên người tải, chữ của trang chia sẻ tài liệu. Đó là thông tin của người khác. Test `du-lieu.test.mjs` bắt các dòng watermark thường gặp. Email và MSSV thì phải tự soát.
- **Không bịa đề thật.** Chỉ có đề tự soạn thì ghi rõ là tự soạn. Đề nhớ lại (không có bản gốc) thì ghi "đề nhớ lại, có thể sai khác".
- `ten` của đề ghi đủ năm học, học kỳ, mã đề như bản gốc, để người học tra lại được.

## Lời giải

- **Chạy thật mọi lời giải chạy được**:
  - SQL: `mau-csdl/tools/verify_sql.py`, xem `mo-dun-csdl.md`.
  - Code C/C++/Python: biên dịch và chạy với dữ liệu thử.
  - Bài tính số: tính lại bằng một script nhỏ. Không tính nhẩm.
- Mỗi câu ghi **lời giải**, **giải thích ngắn vì sao làm vậy** (`note`) và **dạng bài** (`dang`). Cách viết khác cũng đúng thì đưa vào `alt`.
- Gợi ý chia điểm (`barem`) là do mình đề xuất. Web luôn ghi "tự đề xuất, không phải barem chính thức". Chỉ khi có barem gốc mới được ghi là barem chính thức.
- Dữ liệu mẫu nên **cố ý có ca dễ sai**: giá trị bằng đúng ngưỡng, năm khác, NULL, hai đối tượng cùng nhiều nhất. Nhờ vậy lời giải sai sẽ ra kết quả khác. Ghi các ca này ở đầu file dữ liệu.

## Trắc nghiệm

- Mỗi câu có `src` chỉ tới tài liệu (slide, trang). Câu suy ra từ đề thì ghi đề.
- **Rải đều vị trí đáp án.** Engine không xáo phương án, mà người soạn hay đặt đáp án ở A hoặc B. Đếm lại sau khi soạn:

  ```
  node -e "const {QUIZ}=require('./assets/quiz-data.js');const c=[0,0,0,0];QUIZ.forEach(q=>c[q.a]++);console.log(c)"
  ```

- **Phương án nhiễu phải sai thật**, không được là cách diễn đạt khác của đáp án. Nhiễu tốt là lỗi người học hay mắc thật (nhầm khóa với siêu khóa, quên DISTINCT…).
- `ex` giải thích cả lý do nhiễu sai, không chỉ nhắc lại đáp án.
- Ô nhập và chữ gợi ý (placeholder) không được chứa đáp án của câu nào. Web CSDL từng có placeholder "VD: BD, BG" trùng đúng đáp án đề K2907.

## Trang học (hoc.html)

- Mỗi chương: tóm tắt ra thi thế nào, bảng tra khái niệm, các bước giải, ví dụ có lời giải, lỗi hay mất điểm (`div.trap`), dòng nguồn (`p.src`).
- Định nghĩa viết đúng như tài liệu của môn. Tài liệu khác sách thì theo tài liệu môn, vì người chấm theo tài liệu môn.
- Cái gì chưa chắc thì hỏi người dùng hoặc ghi rõ "chưa kiểm chứng", không viết như sự thật.

## Đăng web

- Sửa và kiểm tra trên máy trước. Chỉ push khi người dùng nói rõ.
- Web công khai trên GitHub Pages ai cũng đọc được. Không đưa file gốc của trường nếu người dùng chưa đồng ý (PDF đề, slide). Chỉ đưa nội dung đã chép lại.
