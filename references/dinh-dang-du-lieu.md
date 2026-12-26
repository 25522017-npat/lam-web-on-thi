# Định dạng dữ liệu web ôn thi

Đọc file này trước khi soạn `assets/*.js` của một web.

Mục lục:
1. Các file dữ liệu
2. SITE
3. QUIZ
4. BOI_CANH và EXAMS
5. Câu nhiều ý (asks)
6. BANK
7. KHUNG
8. Mô-đun dạng câu riêng của môn

## 1. Các file dữ liệu

| File | Biến | Dùng ở |
|---|---|---|
| `assets/site.js` | `SITE` | Mọi trang: menu, tên web, chương, nhóm đề |
| `assets/quiz-data.js` | `QUIZ` | Luyện tập → Trắc nghiệm, Câu sai, Thống kê |
| `assets/exams.js` | `BOI_CANH`, `EXAMS` | Đề các năm, Thi thử |
| `assets/bank.js` | `BANK`, `KHUNG` | Gen đề mới |
| `assets/mod-<tên>.js` | đăng ký `PLUGINS.<dạng>` | Dạng câu riêng của môn (tùy chọn) |

- Mỗi file là JS thường (`var X = …;`), nạp bằng `<script>`. Không cần build, mở file HTML trực tiếp cũng chạy.
- Giữ dòng cuối `if (typeof module !== 'undefined' && module.exports) module.exports = { … };`. Nhờ dòng này, bộ test đọc được dữ liệu bằng Node.
- Chữ trong `q`, `opts`, `ex`, `note` là chữ thường: engine tự thoát ký tự HTML. Chỉ các trường `qHtml`, `giaiHtml`, `BOI_CANH[].html` được viết HTML.

## 2. SITE

| Trường | Ý nghĩa |
|---|---|
| `id` | Chữ thường không dấu, số, gạch nối (`ktmt-ck`). Tiến độ lưu ở localStorage khóa `onthi.<id>.v1`. Mọi web trên `<tên>.github.io` dùng chung localStorage, nên 2 web khác nhau phải khác `id`. |
| `ten`, `mon`, `maMon`, `truong` | Tên web, tên môn, mã môn, trường |
| `brand` | `[chữ đậm, chữ nhỏ]` ở góc trái thanh menu |
| `hub` | Link đầy đủ tới trang tổng hợp các web ôn thi của người dùng (vd. `https://ten.github.io/on-thi/`). Có thì thanh menu hiện nút "← Tất cả môn" (điện thoại chỉ hiện "←"); `''` thì không hiện. `tao-web.mjs --hub` điền sẵn. |
| `thangDiem` | Tổng điểm mỗi đề. Test kiểm mọi đề và mọi khung đề cộng đủ số này. |
| `chuong` | `[{ so: 1, ten: 'Tổng quan' }, …]`. Trắc nghiệm và thống kê chia theo đây. |
| `nhanh` | Nhóm đề, ví dụ `[{ id: 'lt', ten: 'Lý thuyết' }, { id: 'th', ten: 'Thực hành' }]` |
| `nav` | Menu: `{ id, label, href }`. Mục có `items: [{ id, label, href, note }]` thành menu thả xuống. `id` khớp `data-page` của trang thì mục đó sáng lên. |

## 3. QUIZ

```js
{ id: 'c2-003', ch: 2, topic: 'Khóa', q: 'Siêu khóa là gì?',
  opts: ['Tập thuộc tính phân biệt được mọi bộ', 'Khóa có ít thuộc tính nhất', 'Khóa ngoại', 'Thuộc tính không khóa'],
  a: 0, ex: 'Siêu khóa chỉ cần phân biệt các bộ; khóa là siêu khóa tối tiểu nên B sai…', src: 'slide Ch2 tr. 19' }
```

- `a`: vị trí đáp án đúng trong `opts` (0 = A).
- `ex`: giải thích vì sao đáp án đúng, và vì sao phương án nhiễu hay bị chọn là sai.
- `src`: nguồn trong tài liệu (slide, trang) để người học mở ra đối chiếu.
- Engine không xáo phương án, nên khi soạn phải tự rải đều vị trí đáp án (xem `quy-tac-noi-dung.md`).

## 4. BOI_CANH và EXAMS

`BOI_CANH` là phần đề dùng chung cho nhiều câu, ví dụ lược đồ CSDL, đoạn văn, sơ đồ mạch:

```js
var BOI_CANH = { qlpt: { ten: 'Quản lý phòng trọ', html: '<p>Cho lược đồ…</p><table class="schema">…</table>' } };
```

Mỗi đề trong `EXAMS`:

| Trường | Ý nghĩa |
|---|---|
| `id` | Duy nhất, dùng trên link: `de-thi.html#<id>` |
| `nhanh` | id trong `SITE.nhanh` |
| `ten`, `ma` | Tên đầy đủ; tên ngắn trên thanh chọn đề (bỏ trống thì dùng `ten`) |
| `time` | Số phút |
| `head`, `luat` | Tùy chọn: dòng tiêu đề như đề gốc; dòng luật thi ("Không sử dụng tài liệu") |
| `ctx` | Tùy chọn: khóa trong `BOI_CANH`, in ở đầu đề |
| `ghiChu` | Tùy chọn: các dòng ghi chú in sau bối cảnh |
| `tongDiem` | Tùy chọn: khi đề không chấm trên `SITE.thangDiem` |
| `parts` | Danh sách câu |

Trường chung của mỗi câu:

| Trường | Ý nghĩa |
|---|---|
| `id` | `'1'`, `'2.1'`, `'1.2a'`… duy nhất trong đề, giống cách đề đánh số |
| `kind` | `mcq` / `so` / `tuluan` / dạng của mô-đun |
| `q` | Đề chép nguyên văn (chữ thường, `\n` để xuống dòng). Cần định dạng thì dùng `qHtml`. |
| `pts` | Điểm |
| `phan` | Tùy chọn: tiêu đề phần in trước câu, ví dụ `'Câu 2 (3 điểm). Hiện thực các ràng buộc toàn vẹn sau:'` |
| `nguon` | Tùy chọn: ghi khi câu chép từ đề khác |

Trường riêng theo dạng câu:

| `kind` | Trường | Máy chấm |
|---|---|---|
| `mcq` | `opts`, `a`, `note` (giải thích) | Có |
| `so` | `dap`: số, chuỗi hoặc mảng đáp án chấp nhận; `sai`: sai số cho phép; `donVi` | Có. Nhận dấu phẩy thập phân (`2,5`). Đáp án chữ so không phân biệt hoa thường và khoảng trắng. |
| `tuluan` | `code` + `lang` (`'sql'` thì được tô màu), `alt` (cách viết khác), `giaiHtml`, `note`, `dang`, `barem` | Không. Người học tự chấm. |

`barem` của câu tự luận là `[[ý đạt, phần điểm], …]`, phần điểm từ 0 đến 1 và cộng đủ 1. Ví dụ câu 2 điểm `[['Đúng bảng', 0.25], ['Đúng điều kiện', 0.75]]` cho ra 0.5đ + 1.5đ. Bỏ trống thì dùng `[['Đúng ý chính như lời giải', 1]]`. Web luôn ghi rõ đây là gợi ý tự đề xuất, không phải barem chính thức.

## 5. Câu nhiều ý (asks)

Một câu có đề chung và nhiều ý chấm riêng thì đặt các ý vào `asks`. Mỗi ý có `id`, `q`, `pts` và các trường của dạng câu. Điểm câu bằng tổng điểm các ý.

```js
{ id: '2', kind: 'fd', U: 'ABCDEG', F: [['D','E'], ['BG','AD']], q: 'Cho lược đồ…', phan: 'Câu 2 (2.5 điểm)',
  asks: [{ id: '2.1', type: 'member', X: 'BG', Y: 'C', pts: 0.75, q: 'BG → C có thuộc F+ không?' }, { id: '2.2', type: 'keys', pts: 1, q: 'Tìm mọi khóa.' }] }
```

## 6. BANK

Ngân hàng câu cho Gen đề mới. Mỗi mục giống một câu của đề, thêm vài trường:

| Trường | Ý nghĩa |
|---|---|
| `id` | Duy nhất trong ngân hàng |
| `tags` | `['nhãn dạng', …]`. Ô khung đề bốc câu theo nhãn. |
| `ctx` | Tùy chọn: khóa `BOI_CANH`. Cần khi khung có `cungBoiCanh`. |
| `pts` | Tùy chọn: ô khung đề có `pts` thì dùng điểm của ô |
| `nguon` | Bỏ trống thì web ghi "câu tự soạn" |

Để lấy nguyên một câu của đề thật, dùng `{ ref: '<id đề>/<id câu>', tags: [...] }`. Engine chép câu đó, tự ghi nguồn "<tên đề>, câu <id>" và lấy `ctx` của đề.

## 7. KHUNG

Khung đề mô phỏng cấu trúc đề thật. Cùng khung và cùng mã đề luôn ra cùng một đề, nên người học gửi mã cho nhau để làm chung một đề.

```js
{ id: 'th', nhanh: 'th', ten: 'Đề thực hành tự sinh', time: 75, cungBoiCanh: true, luat: 'Đề ghép tự động – chỉ để luyện tập',
  slots: [
    { id: '1', tag: 'ddl', pts: 3, phan: 'Câu 1 (3 điểm)' },
    { id: '3', tag: 'truyvan', n: 5, pts: 1, phan: 'Câu 3 (5 điểm)' },  // 5 câu, id 3.1 … 3.5
    { id: '4', gen: 'fd', asks: [{ type: 'keys', pts: 1 }] },           // mô-đun sinh câu mới
  ] }
```

- `cungBoiCanh: true`: engine chọn 1 bối cảnh có đủ câu cho mọi ô, rồi bốc mọi câu trong bối cảnh đó.
- Một đề không bốc trùng câu.
- Điểm các ô phải cộng đủ `SITE.thangDiem`.
- Ngân hàng thiếu câu thì web báo "hết câu có nhãn …". Test chạy 30 mã cho mỗi khung để bắt lỗi này.

## 8. Mô-đun dạng câu riêng của môn

Dùng khi môn có dạng câu máy chấm được mà 3 dạng sẵn có không làm được. Ví dụ CSDL có tìm khóa và dạng chuẩn; KTMT có thể có đổi hệ số hoặc tính CPI. Tạo file `assets/mod-<tên>.js`:

```js
(function (root) {
  const plugin = {
    input(p, a, v) { return `<input type="text" data-ans="${a.id}" value="${v || ''}">`; }, // ô nhập phải có data-ans = id ý
    cham(p, a, v) { return { ok: v === '…', ban: v, dung: '…', luuY: 'tùy chọn' }; },      // ok true/false
    giai(p, a) { return '<p>Lời giải từng bước…</p>'; },                                     // HTML
    gen(rand, slot) { return { kind: 'ten-dang', q: '…', asks: […] }; },                     // tùy chọn: sinh câu cho ô { gen: 'ten-dang' }
  };
  root.PLUGINS = root.PLUGINS || {}; root.PLUGINS['ten-dang'] = plugin;
  if (typeof module !== 'undefined' && module.exports) module.exports = plugin;
})(typeof window !== 'undefined' ? window : globalThis);
```

- Đặt thẻ `<script src="assets/mod-<tên>.js">` ở chỗ `<!-- MO-DUN … -->` trong `de-thi.html` và `luyen-tap.html`. Chỗ này nằm trước `on-thi.js`.
- `gen` chỉ được dùng `rand()` (số ngẫu nhiên theo mã đề), không dùng `Math.random()`. Nếu không, cùng mã đề sẽ ra đề khác nhau.
- Test tự nạp mọi `assets/mod-*.js`, rồi gọi `giai` và `cham` trên từng câu thuộc dạng của mô-đun.
- Mẫu đầy đủ: `mau-csdl/assets/mod-csdl.js` (dạng `fd`).
