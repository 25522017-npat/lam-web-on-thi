# Mô-đun CSDL (mẫu `--mau csdl`)

Đọc khi làm web môn Cơ sở dữ liệu, hoặc khi cần chạy thật lời giải SQL.

## Mẫu gồm gì

`node <skill>/scripts/tao-web.mjs <thư mục> --mau csdl` tạo web có:

- 2 đề thật kèm lời giải: `lt-2425-1` (lý thuyết: RBTV, 6 câu SQL, phụ thuộc hàm) và `th-2425-101` (thực hành: DDL, 3 RBTV, 5 truy vấn).
- Ngân hàng 77 câu, cùng 2 khung đề `lt` và `th`.
- 24 câu trắc nghiệm (4 câu mỗi chương).
- Trang học 6 chương, có máy tính bao đóng, khóa và dạng chuẩn.
- Mô-đun `fd.js`, `fd-ui.js`, `mod-csdl.js`.

Toàn bộ chuyển từ web thật https://25522017-npat.github.io/ON-TAP-CSDL-THUC-HANH-CK1/ (đủ 10+ đề). Làm web CSDL cho trường hoặc lớp khác thì giữ phần lý thuyết dùng chung, còn đề, lược đồ và trắc nghiệm thay bằng tài liệu của môn đó.

## Dạng câu `fd` (phụ thuộc hàm)

```js
{ id: '2', kind: 'fd', U: 'ABCDEG', F: [['D','E'], ['BG','AD'], ['B','CE'], ['CD','G']], q: 'Cho lược đồ quan hệ Q(ABCDEG)…',
  asks: [{ id: '2.1', type: 'member', X: 'BD', Y: 'AG', pts: 0.75, q: '…' }, { id: '2.2', type: 'keys', pts: 1, q: '…' },
         { id: '2.3', type: 'nf', pts: 0.75, q: '…' }] }
```

| `type` | Hỏi | Người học trả lời | Máy chấm |
|---|---|---|---|
| `member` | X → Y có thuộc F+ | Có / Không | Kết luận |
| `keys` | Tìm mọi khóa | Gõ các khóa. Nhận `BD, BG`, `{B,D}; GB`, `K1 = BD`… | Đúng đủ tập khóa |
| `nf` | Dạng chuẩn cao nhất | Chọn BCNF / 3NF / 2NF / 1NF | Kết luận |
| `2nf` | Có đạt 2NF | Đạt / Không | Kết luận |

- Máy chỉ chấm kết luận. Lời giải in đủ các bước như slide: bao đóng từng bước, tập nguồn và tập trung gian, kiểm từng phụ thuộc hàm.
- Khung đề dùng `{ id: '2', gen: 'fd', asks: [{ type: 'member', pts: 0.75 }, …] }` để sinh lược đồ ngẫu nhiên theo mã đề (có 1–3 khóa).
- Đề có đánh số f1, f2… thì chép vào `q`. Đề không đánh số thì lời giải tự ghi thêm "Lời giải đánh số f1…".

## Chạy thật lời giải SQL

Cần SQL Server chạy trên máy (Windows authentication) và `sqlcmd`. Chạy thử: `sqlcmd -S localhost -E -C -Q "SELECT 1"`.

1. **File lược đồ** chỉ gồm lệnh tạo bảng và dữ liệu mẫu, không có `CREATE DATABASE` / `USE`, vì script tự tạo CSDL tạm `KT_<tên file>`.
   - Câu thực hành: lấy phần sau `USE …; GO` trong lời giải câu DDL, nối dữ liệu mẫu. Muốn thử cả RBTV thì nối thêm mọi trigger.
   - Ghi file bằng Node hoặc công cụ Write. Không dùng `>` của PowerShell 5.1, vì nó ghi UTF-16.
2. **Xuất lời giải** ra JSON:

   ```
   node <skill>/mau-csdl/tools/xuat-loi-giai.mjs <thư mục web> sols.json --ctx qlpt2 --tag truyvan
   ```

   Mỗi mục có dạng `{ id, sol, alt }`. Có thể thêm bằng tay:
   - `expect`: các dòng kết quả mong đợi, dạng `'C03|Lê Văn Cường|3'`.
   - `emptyOk: true`: khi kết quả rỗng là đúng.
   - `mustFail: true`: lệnh thử RBTV phải bị chặn (lỗi 50000 của RAISERROR hoặc lỗi 547 của CHECK).
3. **Chạy:**

   ```
   python <skill>/mau-csdl/tools/verify_sql.py lop.sql sols.json [Vietnamese_CI_AS]
   ```

   Kết quả mong đợi là dòng `== lop.sql: N câu, 0 lỗi`.
   - Script báo các lỗi: câu lỗi, `alt` ra khác `sol`, kết quả rỗng, sai `expect`, RBTV không chặn được.
   - Tham số cuối là collation của CSDL tạm. Dùng khi đề tạo CSDL với `COLLATE`, hoặc khi so chuỗi tiếng Việt.
   - Script luôn xóa CSDL tạm ở cuối. Kiểm tra lại: `sqlcmd -S localhost -E -C -Q "SELECT name FROM sys.databases WHERE name LIKE 'KT[_]%'"`.

## Lỗi đã gặp

| Triệu chứng | Nguyên nhân | Cách xử lý |
|---|---|---|
| `Sqlcmd: The -E and the -U/-P options are mutually exclusive` | Đường dẫn dạng `C:/Users/…`: sqlcmd hiểu `/U…` là tham số | `verify_sql.py` đã đổi sang `os.path.abspath` (dấu `\`) |
| `UnicodeEncodeError: 'charmap'` khi in kết quả | Console Windows dùng cp1252 | `verify_sql.py` đã đặt stdout UTF-8 |
| Tiếng Việt trong kết quả thành `?` | sqlcmd đọc file theo bảng mã ANSI | Dùng `-f 65001`, file tạm ghi UTF-8 có BOM (script đã làm) |
| sqlcmd treo không thoát | sqlcmd chờ đọc stdin | Gọi với `stdin=DEVNULL` (script đã làm) |
| Người học mở file .sql trong SSMS bị lỗi font | File UTF-8 không BOM | File .sql đưa người học tải phải là UTF-8 **có BOM** |
| Ngày tháng chạy máy này đúng, máy khác sai | Viết ngày `'dd/mm/yyyy'` phụ thuộc `SET DATEFORMAT` | Viết `'yyyymmdd'` |
