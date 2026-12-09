/* Dữ liệu mẫu CSDL (IT004 – UIT), chuyển từ web ôn thi CSDL cuối kỳ: https://25522017-npat.github.io/ON-TAP-CSDL-THUC-HANH-CK1/ */
var BANK = [
 {
  "ref": "lt-2425-1/1.1",
  "tags": [
   "rbtv"
  ]
 },
 {
  "id": "datve-rbtv-2",
  "kind": "tuluan",
  "q": "Hãy phát biểu chặt chẽ ràng buộc toàn vẹn sau (bao gồm: bối cảnh, nội dung, bảng tầm ảnh hưởng):\nSố lượng vé tối đa có thể bán của mỗi loại vé phải lớn hơn hoặc bằng số lượng các chi tiết đặt vé đã đặt loại vé đó.",
  "qHtml": "Hãy phát biểu chặt chẽ ràng buộc toàn vẹn sau (bao gồm: bối cảnh, nội dung, bảng tầm ảnh hưởng):<p class=\"rb-stmt\">Số lượng vé tối đa có thể bán của mỗi loại vé phải lớn hơn hoặc bằng số lượng các chi tiết đặt vé đã đặt loại vé đó.</p><p class=\"muted\">Lưu ý: Giá trị của thuộc tính khóa chính không sửa được.</p>",
  "pts": 1.5,
  "giaiHtml": "<div class=\"blk-h\">Bối cảnh</div><p>LOAIVE, CTDV</p><div class=\"blk-h\">Nội dung</div><div class=\"trace\">∀lv ∈ LOAIVE:\n   lv.SLVeToiDa ≥ COUNT(ct ∈ CTDV : ct.MaLV = lv.MaLV)(ct.MaCTDV)</div><div class=\"blk-h\">Bảng tầm ảnh hưởng</div><table class=\"mini\"><tr><th></th><th>Thêm</th><th>Xóa</th><th>Sửa</th></tr><tr><td><b>LOAIVE</b></td><td>−</td><td>−</td><td>+(SLVeToiDa)</td></tr><tr><td><b>CTDV</b></td><td>+</td><td>−</td><td>+(MaLV)</td></tr></table><div class=\"giai\"><b>Giải thích.</b><ul><li>Thêm LOAIVE là “−”: loại vé mới chưa có chi tiết đặt vé nào (0) và theo tân từ SLVeToiDa ≥ 0.</li><li>Xóa CTDV chỉ làm số chi tiết giảm nên “−”.</li><li>Khóa chính (MaLV, MaCTDV) không được sửa.</li></ul></div>",
  "dang": "Ràng buộc toàn vẹn",
  "barem": [
   [
    "Bối cảnh đủ các quan hệ",
    0.16666666666666666
   ],
   [
    "Nội dung đúng ký hiệu ∀/∃, đúng điều kiện nối và điều kiện ràng buộc",
    0.3333333333333333
   ],
   [
    "Bảng tầm ảnh hưởng đúng từng dòng",
    0.5
   ]
  ],
  "nguon": "2024-2025 · Đề 2, câu 1.1",
  "tags": [
   "rbtv"
  ],
  "ctx": "datve"
 },
 {
  "id": "datve-rbtv-3",
  "kind": "tuluan",
  "q": "Hãy phát biểu chặt chẽ ràng buộc toàn vẹn sau (bao gồm: bối cảnh, nội dung, bảng tầm ảnh hưởng):\nMỗi chi tiết đặt vé chỉ được đặt loại vé (MaLV) thuộc lịch bay mà lượt đặt vé chứa chi tiết đó đã đặt.",
  "qHtml": "Hãy phát biểu chặt chẽ ràng buộc toàn vẹn sau (bao gồm: bối cảnh, nội dung, bảng tầm ảnh hưởng):<p class=\"rb-stmt\">Mỗi chi tiết đặt vé chỉ được đặt loại vé (MaLV) thuộc lịch bay mà lượt đặt vé chứa chi tiết đó đã đặt.</p><p class=\"muted\">Lưu ý: Không được sửa thuộc tính khóa chính.</p>",
  "pts": 1.5,
  "giaiHtml": "<div class=\"blk-h\">Bối cảnh</div><p>DATVE, CTDV, LOAIVE</p><div class=\"blk-h\">Nội dung</div><div class=\"trace\">∀ct ∈ CTDV, ∃dv ∈ DATVE, ∃lv ∈ LOAIVE:\n   ct.MaDV = dv.MaDV ∧ ct.MaLV = lv.MaLV ∧ lv.MaLB = dv.MaLB</div><div class=\"blk-h\">Bảng tầm ảnh hưởng</div><table class=\"mini\"><tr><th></th><th>Thêm</th><th>Xóa</th><th>Sửa</th></tr><tr><td><b>DATVE</b></td><td>−</td><td>−</td><td>+(MaLB)</td></tr><tr><td><b>LOAIVE</b></td><td>−</td><td>−</td><td>+(MaLB)</td></tr><tr><td><b>CTDV</b></td><td>+</td><td>−</td><td>+(MaDV, MaLV)</td></tr></table><div class=\"giai\"><b>Giải thích.</b><ul><li>Đây chính là phần “Lưu ý” trong tân từ của CTDV.</li><li>Thêm DATVE / LOAIVE là “−”: lượt đặt hoặc loại vé mới chưa có chi tiết nào.</li><li>Khóa chính (MaDV, MaLV, MaCTDV) không được sửa.</li></ul></div>",
  "dang": "Ràng buộc toàn vẹn",
  "barem": [
   [
    "Bối cảnh đủ các quan hệ",
    0.16666666666666666
   ],
   [
    "Nội dung đúng ký hiệu ∀/∃, đúng điều kiện nối và điều kiện ràng buộc",
    0.3333333333333333
   ],
   [
    "Bảng tầm ảnh hưởng đúng từng dòng",
    0.5
   ]
  ],
  "tags": [
   "rbtv"
  ],
  "ctx": "datve"
 },
 {
  "id": "datve-rbtv-4",
  "kind": "tuluan",
  "q": "Hãy phát biểu chặt chẽ ràng buộc toàn vẹn sau (bao gồm: bối cảnh, nội dung, bảng tầm ảnh hưởng):\nTổng tiền thanh toán (TongTienTT) của một lượt đặt vé phải bằng tổng giá vé thực tế (GiaVeTT) của các chi tiết đặt vé thuộc lượt đặt vé đó.",
  "qHtml": "Hãy phát biểu chặt chẽ ràng buộc toàn vẹn sau (bao gồm: bối cảnh, nội dung, bảng tầm ảnh hưởng):<p class=\"rb-stmt\">Tổng tiền thanh toán (TongTienTT) của một lượt đặt vé phải bằng tổng giá vé thực tế (GiaVeTT) của các chi tiết đặt vé thuộc lượt đặt vé đó.</p><p class=\"muted\">Lưu ý: Không được sửa thuộc tính khóa chính.</p>",
  "pts": 1.5,
  "giaiHtml": "<div class=\"blk-h\">Bối cảnh</div><p>DATVE, CTDV</p><div class=\"blk-h\">Nội dung</div><div class=\"trace\">∀dv ∈ DATVE:\n   dv.TongTienTT = Σ(ct ∈ CTDV : ct.MaDV = dv.MaDV)(ct.GiaVeTT)</div><div class=\"blk-h\">Bảng tầm ảnh hưởng</div><table class=\"mini\"><tr><th></th><th>Thêm</th><th>Xóa</th><th>Sửa</th></tr><tr><td><b>DATVE</b></td><td>+</td><td>−</td><td>+(TongTienTT)</td></tr><tr><td><b>CTDV</b></td><td>+</td><td>+</td><td>+(MaDV, GiaVeTT)</td></tr></table><div class=\"giai\"><b>Giải thích.</b><ul><li>Thêm DATVE là “+”: lượt đặt mới chưa có chi tiết nên TongTienTT phải bằng 0.</li><li>Thêm, xóa CTDV hoặc sửa GiaVeTT / MaDV đều làm tổng thay đổi.</li><li>Khóa chính (MaDV, MaCTDV) không được sửa.</li></ul></div>",
  "dang": "Ràng buộc toàn vẹn",
  "barem": [
   [
    "Bối cảnh đủ các quan hệ",
    0.16666666666666666
   ],
   [
    "Nội dung đúng ký hiệu ∀/∃, đúng điều kiện nối và điều kiện ràng buộc",
    0.3333333333333333
   ],
   [
    "Bảng tầm ảnh hưởng đúng từng dòng",
    0.5
   ]
  ],
  "tags": [
   "rbtv"
  ],
  "ctx": "datve"
 },
 {
  "ref": "lt-2425-1/1.2a",
  "tags": [
   "sql-a"
  ]
 },
 {
  "id": "datve-sql-a2",
  "kind": "tuluan",
  "q": "Liệt kê các mã đặt vé, mã lịch bay, mã khách hàng thành viên và tổng tiền thanh toán của các khách hàng thành viên có sinh nhật trong tháng 12. Sắp xếp kết quả trả về theo tổng tiền thanh toán giảm dần.",
  "pts": 1,
  "code": "SELECT DV.MaDV, DV.MaLB, DV.MaTV, DV.TongTienTT\nFROM DATVE DV JOIN THANHVIEN TV ON DV.MaTV = TV.MaTV\nWHERE MONTH(TV.NgaySinh) = 12\nORDER BY DV.TongTienTT DESC;",
  "lang": "sql",
  "note": "“Sinh nhật trong tháng 12” là MONTH(NgaySinh) = 12, không xét năm.",
  "dang": "Kết nhiều bảng",
  "barem": [
   [
    "Đủ bảng cần nối, điều kiện nối đúng khóa ngoại",
    0.5
   ],
   [
    "Điều kiện lọc đúng",
    0.25
   ],
   [
    "Đúng cột hiển thị (+ ORDER BY / DISTINCT nếu cần)",
    0.25
   ]
  ],
  "nguon": "2024-2025 · Đề 2, câu 1.2a",
  "tags": [
   "sql-a"
  ],
  "ctx": "datve"
 },
 {
  "id": "datve-sql-a3",
  "kind": "tuluan",
  "q": "Liệt kê các lịch bay (MaLB, GioDi, GioDen) khởi hành từ sân bay ở thành phố ‘Hà Nội’ trong tháng 1 năm 2025.",
  "code": "SELECT LB.MaLB, LB.GioDi, LB.GioDen\nFROM LICHBAY LB JOIN CHUYENBAY CB ON LB.SoHieuCB = CB.SoHieuCB\n     JOIN SANBAY SB ON CB.SBDi = SB.MaSB\nWHERE SB.ThanhPho = N'Hà Nội' AND YEAR(LB.GioDi) = 2025 AND MONTH(LB.GioDi) = 1;",
  "lang": "sql",
  "note": "Sân bay đi nằm ở CHUYENBAY (SBDi) nên phải nối LICHBAY → CHUYENBAY → SANBAY. Nối nhầm SBDen là lấy chuyến bay tới Hà Nội.",
  "dang": "Kết nhiều bảng",
  "barem": [
   [
    "Đủ bảng cần nối, điều kiện nối đúng khóa ngoại",
    0.5
   ],
   [
    "Điều kiện lọc đúng",
    0.25
   ],
   [
    "Đúng cột hiển thị (+ ORDER BY / DISTINCT nếu cần)",
    0.25
   ]
  ],
  "tags": [
   "sql-a"
  ],
  "ctx": "datve"
 },
 {
  "ref": "lt-2425-1/1.2b",
  "tags": [
   "sql-b"
  ]
 },
 {
  "id": "datve-sql-b2",
  "kind": "tuluan",
  "q": "Liệt kê số hiệu chuyến bay, mã sân bay đi, mã sân bay đến của những chuyến bay có điểm đến là sân bay có tên “Phú Bài” và có giờ đến là 12:30:00 ngày 22/12/2024.",
  "pts": 1,
  "code": "SELECT CB.SoHieuCB, CB.SBDi, CB.SBDen\nFROM CHUYENBAY CB JOIN SANBAY SB ON CB.SBDen = SB.MaSB\n     JOIN LICHBAY LB ON CB.SoHieuCB = LB.SoHieuCB\nWHERE SB.TenSB = N'Phú Bài' AND LB.GioDen = '2024-12-22 12:30:00';",
  "lang": "sql",
  "note": "Lần này nối SANBAY qua SBDen (điểm đến) và so giờ đến GioDen.",
  "dang": "Kết nhiều bảng",
  "barem": [
   [
    "Đủ bảng cần nối, điều kiện nối đúng khóa ngoại",
    0.5
   ],
   [
    "Điều kiện lọc đúng",
    0.25
   ],
   [
    "Đúng cột hiển thị (+ ORDER BY / DISTINCT nếu cần)",
    0.25
   ]
  ],
  "nguon": "2024-2025 · Đề 2, câu 1.2b",
  "tags": [
   "sql-b"
  ],
  "ctx": "datve"
 },
 {
  "id": "datve-sql-b3",
  "kind": "tuluan",
  "q": "Cho biết họ, tên hành khách (HoHK, TenHK) và hạng ghế (HangGhe) của các vé thuộc những lượt đặt vé đã thanh toán trên lịch bay ‘VN101-201224’.",
  "code": "SELECT CT.HoHK, CT.TenHK, LV.HangGhe\nFROM CTDV CT JOIN DATVE DV ON CT.MaDV = DV.MaDV\n     JOIN LOAIVE LV ON CT.MaLV = LV.MaLV\nWHERE DV.MaLB = 'VN101-201224' AND DV.TTDatVe = N'Đã thanh toán';",
  "lang": "sql",
  "note": "Hạng ghế nằm ở LOAIVE (qua MaLV), tình trạng thanh toán nằm ở DATVE (qua MaDV).",
  "dang": "Kết nhiều bảng",
  "barem": [
   [
    "Đủ bảng cần nối, điều kiện nối đúng khóa ngoại",
    0.5
   ],
   [
    "Điều kiện lọc đúng",
    0.25
   ],
   [
    "Đúng cột hiển thị (+ ORDER BY / DISTINCT nếu cần)",
    0.25
   ]
  ],
  "tags": [
   "sql-b"
  ],
  "ctx": "datve"
 },
 {
  "ref": "lt-2425-1/1.2c",
  "tags": [
   "sql-c"
  ]
 },
 {
  "id": "datve-sql-c2",
  "kind": "tuluan",
  "q": "Cho biết mã, họ và tên của các khách hàng thành viên có đặt vé trong năm 2024 nhưng chưa từng đặt loại vé nào có hạng ghế “Thương gia” và có giá lớn hơn 10 triệu trong các lần đặt vé.",
  "pts": 1,
  "code": "SELECT TV.MaTV, TV.HoTV, TV.TenTV\nFROM THANHVIEN TV\nWHERE TV.MaTV IN (SELECT MaTV FROM DATVE WHERE YEAR(ThoiGianDV) = 2024)\n  AND TV.MaTV NOT IN (SELECT DV.MaTV\n                      FROM DATVE DV JOIN CTDV CT ON DV.MaDV = CT.MaDV\n                           JOIN LOAIVE LV ON CT.MaLV = LV.MaLV\n                      WHERE LV.HangGhe = N'Thương gia' AND LV.GiaVe > 10000000);",
  "lang": "sql",
  "alt": [
   "SELECT TV.MaTV, TV.HoTV, TV.TenTV\nFROM THANHVIEN TV JOIN DATVE DV ON TV.MaTV = DV.MaTV\nWHERE YEAR(DV.ThoiGianDV) = 2024\nEXCEPT\nSELECT TV.MaTV, TV.HoTV, TV.TenTV\nFROM THANHVIEN TV JOIN DATVE DV ON TV.MaTV = DV.MaTV\n     JOIN CTDV CT ON DV.MaDV = CT.MaDV JOIN LOAIVE LV ON CT.MaLV = LV.MaLV\nWHERE LV.HangGhe = N'Thương gia' AND LV.GiaVe > 10000000;"
  ],
  "note": "“Chưa từng” xét mọi lần đặt, không chỉ năm 2024. Giá lấy theo giá mở bán của loại vé (LOAIVE.GiaVe); nếu hiểu là giá thực tế thì dùng CTDV.GiaVeTT. Dữ liệu mẫu có loại vé đúng 10 triệu để kiểm dấu “>”.",
  "dang": "Hiệu / giao (chưa, không, vừa… vừa…)",
  "barem": [
   [
    "Tập thứ nhất đúng",
    0.5
   ],
   [
    "Tập thứ hai + phép trừ/giao đúng (NOT IN, NOT EXISTS, EXCEPT, INTERSECT)",
    0.5
   ]
  ],
  "nguon": "2024-2025 · Đề 2, câu 1.2c",
  "tags": [
   "sql-c"
  ],
  "ctx": "datve"
 },
 {
  "id": "datve-sql-c3",
  "kind": "tuluan",
  "q": "Cho biết những thành viên (MaTV, HoTV, TenTV) đã từng đặt vé chuyến bay ‘VN602’ nhưng chưa từng đặt vé chuyến bay ‘VN330’.",
  "code": "SELECT TV.MaTV, TV.HoTV, TV.TenTV\nFROM THANHVIEN TV JOIN DATVE DV ON TV.MaTV = DV.MaTV\n     JOIN LICHBAY LB ON DV.MaLB = LB.MaLB\nWHERE LB.SoHieuCB = 'VN602'\nEXCEPT\nSELECT TV.MaTV, TV.HoTV, TV.TenTV\nFROM THANHVIEN TV JOIN DATVE DV ON TV.MaTV = DV.MaTV\n     JOIN LICHBAY LB ON DV.MaLB = LB.MaLB\nWHERE LB.SoHieuCB = 'VN330';",
  "lang": "sql",
  "alt": [
   "SELECT DISTINCT TV.MaTV, TV.HoTV, TV.TenTV\nFROM THANHVIEN TV JOIN DATVE DV ON TV.MaTV = DV.MaTV\n     JOIN LICHBAY LB ON DV.MaLB = LB.MaLB\nWHERE LB.SoHieuCB = 'VN602'\n  AND TV.MaTV NOT IN (SELECT DV2.MaTV\n                      FROM DATVE DV2 JOIN LICHBAY LB2 ON DV2.MaLB = LB2.MaLB\n                      WHERE LB2.SoHieuCB = 'VN330');"
  ],
  "note": "Số hiệu chuyến bay nằm ở LICHBAY nên mỗi tập đều nối DATVE với LICHBAY. Viết WHERE SoHieuCB = 'VN602' AND SoHieuCB <> 'VN330' trên cùng dòng là sai.",
  "dang": "Hiệu / giao (chưa, không, vừa… vừa…)",
  "barem": [
   [
    "Tập thứ nhất đúng",
    0.5
   ],
   [
    "Tập thứ hai + phép trừ/giao đúng (NOT IN, NOT EXISTS, EXCEPT, INTERSECT)",
    0.5
   ]
  ],
  "tags": [
   "sql-c"
  ],
  "ctx": "datve"
 },
 {
  "ref": "lt-2425-1/1.2d",
  "tags": [
   "sql-d"
  ]
 },
 {
  "id": "datve-sql-d2",
  "kind": "tuluan",
  "q": "Với mỗi sân bay, cho biết tổng số lượng vé đã được đặt trong tháng 12 năm 2024 cho các lịch bay của các chuyến bay có điểm khởi hành là sân bay đó. Thông tin hiển thị bao gồm: Mã sân bay, tên sân bay, tổng số lượng vé.",
  "pts": 1,
  "code": "SELECT SB.MaSB, SB.TenSB, SUM(DV.SLVe) AS TongSoVe\nFROM SANBAY SB JOIN CHUYENBAY CB ON SB.MaSB = CB.SBDi\n     JOIN LICHBAY LB ON CB.SoHieuCB = LB.SoHieuCB\n     JOIN DATVE DV ON LB.MaLB = DV.MaLB\nWHERE YEAR(DV.ThoiGianDV) = 2024 AND MONTH(DV.ThoiGianDV) = 12\nGROUP BY SB.MaSB, SB.TenSB;",
  "lang": "sql",
  "note": "Tổng số vé = SUM(DV.SLVe) (hoặc đếm số chi tiết đặt vé). Lời giải chỉ liệt kê sân bay có vé được đặt; muốn hiện cả sân bay 0 vé thì dùng LEFT JOIN và đưa điều kiện tháng vào ON.",
  "dang": "Gom nhóm",
  "barem": [
   [
    "Nối bảng + điều kiện WHERE đúng",
    0.25
   ],
   [
    "GROUP BY đủ các cột không gộp trong SELECT",
    0.25
   ],
   [
    "Hàm gộp đúng (COUNT/SUM, có DISTINCT khi cần)",
    0.25
   ],
   [
    "HAVING / điều kiện trên nhóm đúng",
    0.25
   ]
  ],
  "nguon": "2024-2025 · Đề 2, câu 1.2d",
  "tags": [
   "sql-d"
  ],
  "ctx": "datve"
 },
 {
  "id": "datve-sql-d3",
  "kind": "tuluan",
  "q": "Với mỗi hạng ghế (HangGhe), cho biết số vé đã đặt thuộc các lượt đặt vé đã thanh toán.",
  "code": "SELECT LV.HangGhe, COUNT(*) AS SLVe\nFROM CTDV CT JOIN LOAIVE LV ON CT.MaLV = LV.MaLV\n     JOIN DATVE DV ON CT.MaDV = DV.MaDV\nWHERE DV.TTDatVe = N'Đã thanh toán'\nGROUP BY LV.HangGhe;",
  "lang": "sql",
  "note": "Mỗi dòng CTDV là một vé nên đếm COUNT(*) trên CTDV. Lọc “đã thanh toán” trước khi gom nhóm (WHERE).",
  "dang": "Gom nhóm",
  "barem": [
   [
    "Nối bảng + điều kiện WHERE đúng",
    0.25
   ],
   [
    "GROUP BY đủ các cột không gộp trong SELECT",
    0.25
   ],
   [
    "Hàm gộp đúng (COUNT/SUM, có DISTINCT khi cần)",
    0.25
   ],
   [
    "HAVING / điều kiện trên nhóm đúng",
    0.25
   ]
  ],
  "tags": [
   "sql-d"
  ],
  "ctx": "datve"
 },
 {
  "ref": "lt-2425-1/1.2e",
  "tags": [
   "sql-e"
  ]
 },
 {
  "id": "datve-sql-e2",
  "kind": "tuluan",
  "q": "Tìm thông tin đặt vé (mã đặt vé, mã khách hàng thành viên) đã đặt tất cả các loại vé của lịch bay có số hiệu chuyến bay “VN602” khởi hành vào lúc 08:15:00 ngày 08/01/2025.",
  "pts": 1,
  "code": "SELECT DV.MaDV, DV.MaTV\nFROM DATVE DV JOIN LICHBAY LB ON DV.MaLB = LB.MaLB\nWHERE LB.SoHieuCB = 'VN602' AND LB.GioDi = '2025-01-08 08:15:00'\n  AND NOT EXISTS (\n    SELECT * FROM LOAIVE LV\n    WHERE LV.MaLB = LB.MaLB\n      AND NOT EXISTS (SELECT * FROM CTDV CT\n                      WHERE CT.MaDV = DV.MaDV AND CT.MaLV = LV.MaLV));",
  "lang": "sql",
  "alt": [
   "SELECT DV.MaDV, DV.MaTV\nFROM DATVE DV JOIN LICHBAY LB ON DV.MaLB = LB.MaLB\n     JOIN CTDV CT ON DV.MaDV = CT.MaDV\nWHERE LB.SoHieuCB = 'VN602' AND LB.GioDi = '2025-01-08 08:15:00'\nGROUP BY DV.MaDV, DV.MaTV, LB.MaLB\nHAVING COUNT(DISTINCT CT.MaLV) = (SELECT COUNT(*) FROM LOAIVE LV WHERE LV.MaLB = LB.MaLB);"
  ],
  "note": "Lịch bay được xác định bằng số hiệu + giờ khởi hành (dữ liệu mẫu có VN602 cùng giờ nhưng khác ngày). Đề không yêu cầu đã thanh toán nên không lọc TTDatVe.",
  "dang": "Phép chia (“tất cả”)",
  "barem": [
   [
    "Xác định đúng tập bị chia (tập “tất cả”)",
    0.25
   ],
   [
    "Hai tầng NOT EXISTS (hoặc GROUP BY + HAVING COUNT = tổng)",
    0.5
   ],
   [
    "Liên kết đúng giữa truy vấn ngoài và trong",
    0.25
   ]
  ],
  "nguon": "2024-2025 · Đề 2, câu 1.2e",
  "tags": [
   "sql-e"
  ],
  "ctx": "datve"
 },
 {
  "id": "datve-sql-e3",
  "kind": "tuluan",
  "q": "Cho biết những thành viên (MaTV, HoTV, TenTV) đã đặt vé (đã thanh toán) trên tất cả các lịch bay của chuyến bay ‘VN602’.",
  "code": "SELECT TV.MaTV, TV.HoTV, TV.TenTV\nFROM THANHVIEN TV\nWHERE NOT EXISTS (\n    SELECT * FROM LICHBAY LB\n    WHERE LB.SoHieuCB = 'VN602'\n      AND NOT EXISTS (SELECT * FROM DATVE DV\n                      WHERE DV.MaTV = TV.MaTV AND DV.MaLB = LB.MaLB\n                        AND DV.TTDatVe = N'Đã thanh toán'));",
  "lang": "sql",
  "alt": [
   "SELECT TV.MaTV, TV.HoTV, TV.TenTV\nFROM THANHVIEN TV JOIN DATVE DV ON TV.MaTV = DV.MaTV\n     JOIN LICHBAY LB ON DV.MaLB = LB.MaLB\nWHERE LB.SoHieuCB = 'VN602' AND DV.TTDatVe = N'Đã thanh toán'\nGROUP BY TV.MaTV, TV.HoTV, TV.TenTV\nHAVING COUNT(DISTINCT LB.MaLB) = (SELECT COUNT(*) FROM LICHBAY WHERE SoHieuCB = 'VN602');"
  ],
  "note": "Tập bị chia: các lịch bay của VN602. Điều kiện “đã thanh toán” thuộc lượt đặt nên đặt ở truy vấn con tầng trong cùng.",
  "dang": "Phép chia (“tất cả”)",
  "barem": [
   [
    "Xác định đúng tập bị chia (tập “tất cả”)",
    0.25
   ],
   [
    "Hai tầng NOT EXISTS (hoặc GROUP BY + HAVING COUNT = tổng)",
    0.5
   ],
   [
    "Liên kết đúng giữa truy vấn ngoài và trong",
    0.25
   ]
  ],
  "tags": [
   "sql-e"
  ],
  "ctx": "datve"
 },
 {
  "ref": "lt-2425-1/1.2f",
  "tags": [
   "sql-f"
  ]
 },
 {
  "id": "datve-sql-f2",
  "kind": "tuluan",
  "q": "Trong các lịch bay của chuyến bay có số hiệu “VN330” khởi hành trong năm 2025, tìm các loại vé đã được đặt hết. Thông tin hiển thị: Mã lịch bay, thời gian khởi hành, mã loại vé.",
  "pts": 1,
  "code": "SELECT LB.MaLB, LB.GioDi, LV.MaLV\nFROM LICHBAY LB JOIN LOAIVE LV ON LB.MaLB = LV.MaLB\nWHERE LB.SoHieuCB = 'VN330' AND YEAR(LB.GioDi) = 2025\n  AND LV.SLVeToiDa <= (SELECT COUNT(*) FROM CTDV CT WHERE CT.MaLV = LV.MaLV);",
  "lang": "sql",
  "alt": [
   "SELECT LB.MaLB, LB.GioDi, LV.MaLV\nFROM LICHBAY LB JOIN LOAIVE LV ON LB.MaLB = LV.MaLB\n     JOIN CTDV CT ON LV.MaLV = CT.MaLV\nWHERE LB.SoHieuCB = 'VN330' AND YEAR(LB.GioDi) = 2025\nGROUP BY LB.MaLB, LB.GioDi, LV.MaLV, LV.SLVeToiDa\nHAVING COUNT(*) >= LV.SLVeToiDa;"
  ],
  "note": "“Loại vé đặt hết”: số chi tiết đặt vé của loại vé đó bằng SLVeToiDa. Khác nhau khi có loại vé SLVeToiDa = 0: cách 1 coi là đã hết, cách 2 (JOIN CTDV) bỏ qua.",
  "dang": "Gom nhóm",
  "barem": [
   [
    "Nối bảng + điều kiện WHERE đúng",
    0.25
   ],
   [
    "GROUP BY đủ các cột không gộp trong SELECT",
    0.25
   ],
   [
    "Hàm gộp đúng (COUNT/SUM, có DISTINCT khi cần)",
    0.25
   ],
   [
    "HAVING / điều kiện trên nhóm đúng",
    0.25
   ]
  ],
  "nguon": "2024-2025 · Đề 2, câu 1.2f",
  "tags": [
   "sql-f"
  ],
  "ctx": "datve"
 },
 {
  "id": "datve-sql-f3",
  "kind": "tuluan",
  "q": "Cho biết các chuyến bay (SoHieuCB) có tổng số vé được đặt cho các lịch bay khởi hành trong tháng 12 năm 2024 từ 4 vé trở lên.",
  "code": "SELECT LB.SoHieuCB, COUNT(*) AS SLVe\nFROM LICHBAY LB JOIN DATVE DV ON LB.MaLB = DV.MaLB\n     JOIN CTDV CT ON DV.MaDV = CT.MaDV\nWHERE YEAR(LB.GioDi) = 2024 AND MONTH(LB.GioDi) = 12\nGROUP BY LB.SoHieuCB\nHAVING COUNT(*) >= 4;",
  "lang": "sql",
  "alt": [
   "SELECT LB.SoHieuCB, SUM(DV.SLVe) AS SLVe\nFROM LICHBAY LB JOIN DATVE DV ON LB.MaLB = DV.MaLB\nWHERE YEAR(LB.GioDi) = 2024 AND MONTH(LB.GioDi) = 12\nGROUP BY LB.SoHieuCB\nHAVING SUM(DV.SLVe) >= 4;"
  ],
  "note": "Mỗi dòng CTDV là một vé. Có thể cộng DATVE.SLVe như cách 2 (theo tân từ SLVe bằng số chi tiết đặt vé).",
  "dang": "Gom nhóm",
  "barem": [
   [
    "Nối bảng + điều kiện WHERE đúng",
    0.25
   ],
   [
    "GROUP BY đủ các cột không gộp trong SELECT",
    0.25
   ],
   [
    "Hàm gộp đúng (COUNT/SUM, có DISTINCT khi cần)",
    0.25
   ],
   [
    "HAVING / điều kiện trên nhóm đúng",
    0.25
   ]
  ],
  "tags": [
   "sql-f"
  ],
  "ctx": "datve"
 },
 {
  "id": "benhvien-rbtv-1",
  "kind": "tuluan",
  "q": "Hãy phát biểu chặt chẽ ràng buộc toàn vẹn (bao gồm bối cảnh, nội dung, bảng tầm ảnh hưởng):\n“Số lần phẫu thuật của một bệnh nhân phải bằng số lần phẫu thuật được chỉ định qua các lần khám của bệnh nhân đó.”",
  "qHtml": "Hãy phát biểu chặt chẽ ràng buộc toàn vẹn (bao gồm bối cảnh, nội dung, bảng tầm ảnh hưởng):<p class=\"rb-stmt\">“Số lần phẫu thuật của một bệnh nhân phải bằng số lần phẫu thuật được chỉ định qua các lần khám của bệnh nhân đó.”</p><p class=\"muted\">Lưu ý: Không được sửa thuộc tính khóa chính.</p>",
  "pts": 2,
  "giaiHtml": "<div class=\"blk-h\">Bối cảnh</div><p>BENHNHAN, KHAMBENH, PHAUTHUAT</p><div class=\"blk-h\">Nội dung</div><div class=\"trace\">∀bn ∈ BENHNHAN:\n   bn.SLPT = COUNT(pt ∈ PHAUTHUAT, kb ∈ KHAMBENH : pt.MAKB = kb.MAKB ∧ kb.MABN = bn.MABN)(pt.MAPT)</div><div class=\"blk-h\">Bảng tầm ảnh hưởng</div><table class=\"mini\"><tr><th></th><th>Thêm</th><th>Xóa</th><th>Sửa</th></tr><tr><td><b>BENHNHAN</b></td><td>+</td><td>−</td><td>+(SLPT)</td></tr><tr><td><b>KHAMBENH</b></td><td>−</td><td>−(*)</td><td>+(MABN)</td></tr><tr><td><b>PHAUTHUAT</b></td><td>+</td><td>+</td><td>+(MAKB)</td></tr></table><div class=\"giai\"><b>Giải thích.</b><ul><li>Thêm BENHNHAN là “+”: bệnh nhân mới chưa khám lần nào nên phải kiểm SLPT = 0 (nếu đã có ràng buộc mặc định SLPT = 0 thì ghi −(*)).</li><li>Thêm KHAMBENH là “−”: lần khám mới chưa có ca phẫu thuật nào nên không làm đổi số lần.</li><li>(*) Xóa KHAMBENH: lần khám đang có PHAUTHUAT tham chiếu thì bị RBTV khóa ngoại chặn; lần khám chưa có phẫu thuật thì xóa không đổi số lần.</li><li>Sửa KHAMBENH.MABN chuyển các ca phẫu thuật sang bệnh nhân khác; sửa PHAUTHUAT.MAKB có thể chuyển ca sang lần khám của bệnh nhân khác.</li><li>Khóa chính (MABN, MAKB, MAPT) không được sửa; các thuộc tính còn lại không liên quan nên là “−”.</li></ul></div>",
  "dang": "Ràng buộc toàn vẹn",
  "barem": [
   [
    "Bối cảnh đủ các quan hệ",
    0.125
   ],
   [
    "Nội dung đúng ký hiệu ∀/∃, đúng điều kiện nối và điều kiện ràng buộc",
    0.375
   ],
   [
    "Bảng tầm ảnh hưởng đúng từng dòng",
    0.5
   ]
  ],
  "nguon": "2020-2021 · Đề 1, câu 1.1",
  "tags": [
   "rbtv"
  ],
  "ctx": "benhvien"
 },
 {
  "id": "benhvien-rbtv-2",
  "kind": "tuluan",
  "q": "Hãy phát biểu chặt chẽ ràng buộc toàn vẹn sau (bao gồm: bối cảnh, nội dung, bảng tầm ảnh hưởng):\nThời điểm bắt đầu phụ trách (BATDAUPT) của bác sĩ phải nằm trong khoảng thời gian khám bệnh (từ BATDAU đến KETTHUC) của lần khám đó.",
  "qHtml": "Hãy phát biểu chặt chẽ ràng buộc toàn vẹn sau (bao gồm: bối cảnh, nội dung, bảng tầm ảnh hưởng):<p class=\"rb-stmt\">Thời điểm bắt đầu phụ trách (BATDAUPT) của bác sĩ phải nằm trong khoảng thời gian khám bệnh (từ BATDAU đến KETTHUC) của lần khám đó.</p><p class=\"muted\">Lưu ý: Không được sửa thuộc tính khóa chính.</p>",
  "pts": 1.5,
  "giaiHtml": "<div class=\"blk-h\">Bối cảnh</div><p>PHUTRACH, KHAMBENH</p><div class=\"blk-h\">Nội dung</div><div class=\"trace\">∀pt ∈ PHUTRACH, ∃kb ∈ KHAMBENH:\n   pt.MAKB = kb.MAKB ∧ kb.BATDAU ≤ pt.BATDAUPT ≤ kb.KETTHUC</div><div class=\"blk-h\">Bảng tầm ảnh hưởng</div><table class=\"mini\"><tr><th></th><th>Thêm</th><th>Xóa</th><th>Sửa</th></tr><tr><td><b>KHAMBENH</b></td><td>−</td><td>−</td><td>+(BATDAU, KETTHUC)</td></tr><tr><td><b>PHUTRACH</b></td><td>+</td><td>−</td><td>+(BATDAUPT)</td></tr></table><div class=\"giai\"><b>Giải thích.</b><ul><li>Thêm KHAMBENH là “−”: lần khám mới chưa có bác sĩ phụ trách nào.</li><li>Xóa không làm vi phạm: xóa PHUTRACH chỉ bớt bộ cần kiểm; xóa KHAMBENH đang được tham chiếu bị khóa ngoại chặn.</li><li>MAKB là một phần khóa chính của PHUTRACH và là khóa chính của KHAMBENH nên không sửa được.</li></ul></div>",
  "dang": "Ràng buộc toàn vẹn",
  "barem": [
   [
    "Bối cảnh đủ các quan hệ",
    0.16666666666666666
   ],
   [
    "Nội dung đúng ký hiệu ∀/∃, đúng điều kiện nối và điều kiện ràng buộc",
    0.3333333333333333
   ],
   [
    "Bảng tầm ảnh hưởng đúng từng dòng",
    0.5
   ]
  ],
  "tags": [
   "rbtv"
  ],
  "ctx": "benhvien"
 },
 {
  "id": "benhvien-rbtv-3",
  "kind": "tuluan",
  "q": "Hãy phát biểu chặt chẽ ràng buộc toàn vẹn sau (bao gồm: bối cảnh, nội dung, bảng tầm ảnh hưởng):\nChỉ những lần khám có kết luận (KETLUAN) là ‘Chỉ định phẫu thuật’ mới được có phẫu thuật.",
  "qHtml": "Hãy phát biểu chặt chẽ ràng buộc toàn vẹn sau (bao gồm: bối cảnh, nội dung, bảng tầm ảnh hưởng):<p class=\"rb-stmt\">Chỉ những lần khám có kết luận (KETLUAN) là ‘Chỉ định phẫu thuật’ mới được có phẫu thuật.</p><p class=\"muted\">Lưu ý: Không được sửa thuộc tính khóa chính.</p>",
  "pts": 1.5,
  "giaiHtml": "<div class=\"blk-h\">Bối cảnh</div><p>KHAMBENH, PHAUTHUAT</p><div class=\"blk-h\">Nội dung</div><div class=\"trace\">∀pt ∈ PHAUTHUAT, ∃kb ∈ KHAMBENH:\n   pt.MAKB = kb.MAKB ∧ kb.KETLUAN = ‘Chỉ định phẫu thuật’</div><div class=\"blk-h\">Bảng tầm ảnh hưởng</div><table class=\"mini\"><tr><th></th><th>Thêm</th><th>Xóa</th><th>Sửa</th></tr><tr><td><b>KHAMBENH</b></td><td>−</td><td>−</td><td>+(KETLUAN)</td></tr><tr><td><b>PHAUTHUAT</b></td><td>+</td><td>−</td><td>+(MAKB)</td></tr></table><div class=\"giai\"><b>Giải thích.</b><ul><li>Thêm KHAMBENH là “−”: lần khám mới chưa có ca phẫu thuật nào.</li><li>Sửa KETLUAN của lần khám đã có phẫu thuật sang kết luận khác sẽ vi phạm; sửa PHAUTHUAT.MAKB có thể chuyển ca sang lần khám không chỉ định.</li><li>Khóa chính (MAKB, MAPT) không được sửa.</li></ul></div>",
  "dang": "Ràng buộc toàn vẹn",
  "barem": [
   [
    "Bối cảnh đủ các quan hệ",
    0.16666666666666666
   ],
   [
    "Nội dung đúng ký hiệu ∀/∃, đúng điều kiện nối và điều kiện ràng buộc",
    0.3333333333333333
   ],
   [
    "Bảng tầm ảnh hưởng đúng từng dòng",
    0.5
   ]
  ],
  "tags": [
   "rbtv"
  ],
  "ctx": "benhvien"
 },
 {
  "id": "benhvien-rbtv-4",
  "kind": "tuluan",
  "q": "Hãy phát biểu chặt chẽ ràng buộc toàn vẹn sau (bao gồm: bối cảnh, nội dung, bảng tầm ảnh hưởng):\nNgày hẹn tái khám (TAIKHAM), nếu có, phải sau thời gian kết thúc khám bệnh (KETTHUC).",
  "qHtml": "Hãy phát biểu chặt chẽ ràng buộc toàn vẹn sau (bao gồm: bối cảnh, nội dung, bảng tầm ảnh hưởng):<p class=\"rb-stmt\">Ngày hẹn tái khám (TAIKHAM), nếu có, phải sau thời gian kết thúc khám bệnh (KETTHUC).</p><p class=\"muted\">Lưu ý: Không được sửa thuộc tính khóa chính.</p>",
  "pts": 1.5,
  "giaiHtml": "<div class=\"blk-h\">Bối cảnh</div><p>KHAMBENH</p><div class=\"blk-h\">Nội dung</div><div class=\"trace\">∀kb ∈ KHAMBENH:\n   kb.TAIKHAM ≠ NULL ⇒ kb.TAIKHAM &gt; kb.KETTHUC</div><div class=\"blk-h\">Bảng tầm ảnh hưởng</div><table class=\"mini\"><tr><th></th><th>Thêm</th><th>Xóa</th><th>Sửa</th></tr><tr><td><b>KHAMBENH</b></td><td>+</td><td>−</td><td>+(TAIKHAM, KETTHUC)</td></tr></table><div class=\"giai\"><b>Giải thích.</b><ul><li>RBTV liên thuộc tính trên một quan hệ: chỉ cần kiểm khi thêm, hoặc khi sửa TAIKHAM / KETTHUC.</li><li>Xóa một lần khám không làm vi phạm. Khóa chính MAKB không được sửa.</li></ul></div>",
  "dang": "Ràng buộc toàn vẹn",
  "barem": [
   [
    "Bối cảnh đủ các quan hệ",
    0.16666666666666666
   ],
   [
    "Nội dung đúng ký hiệu ∀/∃, đúng điều kiện nối và điều kiện ràng buộc",
    0.3333333333333333
   ],
   [
    "Bảng tầm ảnh hưởng đúng từng dòng",
    0.5
   ]
  ],
  "tags": [
   "rbtv"
  ],
  "ctx": "benhvien"
 },
 {
  "id": "benhvien-sql-a1",
  "kind": "tuluan",
  "q": "Cho biết thông tin bệnh nhân (HOTEN, CMND) thuộc đối tượng ‘BHYT’ hoặc có địa chỉ ở ‘Đồng Nai’. Kết quả được sắp xếp theo số lần phẫu thuật giảm dần.",
  "pts": 1,
  "code": "SELECT HOTEN, CMND\nFROM BENHNHAN\nWHERE DOITUONG = N'BHYT' OR DIACHI LIKE N'%Đồng Nai%'\nORDER BY SLPT DESC;",
  "lang": "sql",
  "note": "Chuỗi có dấu phải có tiền tố N. “Địa chỉ ở Đồng Nai” dùng LIKE N'%Đồng Nai%' để bắt cả địa chỉ dài (viết = N'Đồng Nai' cũng thường được chấp nhận). ORDER BY được dùng cột không có trong SELECT (SLPT) vì không có DISTINCT.",
  "dang": "Truy vấn cơ bản + sắp xếp",
  "barem": [
   [
    "Đúng bảng, đúng cột cần hiển thị",
    0.25
   ],
   [
    "Điều kiện WHERE đúng (AND/OR, chuỗi N'...')",
    0.5
   ],
   [
    "ORDER BY đúng cột, đúng chiều",
    0.25
   ]
  ],
  "nguon": "2020-2021 · Đề 1, câu 1.2a",
  "tags": [
   "sql-a"
  ],
  "ctx": "benhvien"
 },
 {
  "id": "benhvien-sql-a2",
  "kind": "tuluan",
  "q": "Cho biết thông tin khám bệnh (MAKB, KETLUAN) có bệnh chính hoặc bệnh kèm theo là ‘Suy thận’. Kết quả được sắp xếp theo mã bệnh nhân tăng dần.",
  "pts": 1,
  "code": "SELECT MAKB, KETLUAN\nFROM KHAMBENH\nWHERE BENH = N'Suy thận' OR BENHKT = N'Suy thận'\nORDER BY MABN ASC;",
  "lang": "sql",
  "note": "“Bệnh chính hoặc bệnh kèm theo” là OR trên 2 cột. Sắp theo MABN dù MABN không hiển thị: được, vì không có DISTINCT.",
  "dang": "Truy vấn cơ bản + sắp xếp",
  "barem": [
   [
    "Đúng bảng, đúng cột cần hiển thị",
    0.25
   ],
   [
    "Điều kiện WHERE đúng (AND/OR, chuỗi N'...')",
    0.5
   ],
   [
    "ORDER BY đúng cột, đúng chiều",
    0.25
   ]
  ],
  "nguon": "2020-2021 · Đề 2, câu 1.2a",
  "tags": [
   "sql-a"
  ],
  "ctx": "benhvien"
 },
 {
  "id": "benhvien-sql-a3",
  "kind": "tuluan",
  "q": "Cho biết thông tin bác sĩ (MABS, HOTEN, NAMSINH) có chuyên môn ‘Tim mạch’ hoặc đang công tác tại bệnh viện ‘Nhân dân 115’. Kết quả được sắp xếp theo năm sinh tăng dần.",
  "code": "SELECT MABS, HOTEN, NAMSINH\nFROM BACSI\nWHERE CHUYENMON = N'Tim mạch' OR BENHVIEN = N'Nhân dân 115'\nORDER BY NAMSINH ASC;",
  "lang": "sql",
  "note": "“Hoặc” là OR giữa 2 cột khác nhau; chuỗi có dấu phải có tiền tố N. Bác sĩ thỏa cả 2 điều kiện chỉ hiện một lần vì mỗi bác sĩ là một dòng của BACSI.",
  "dang": "Truy vấn cơ bản + sắp xếp",
  "barem": [
   [
    "Đúng bảng, đúng cột cần hiển thị",
    0.25
   ],
   [
    "Điều kiện WHERE đúng (AND/OR, chuỗi N'...')",
    0.5
   ],
   [
    "ORDER BY đúng cột, đúng chiều",
    0.25
   ]
  ],
  "tags": [
   "sql-a"
  ],
  "ctx": "benhvien"
 },
 {
  "id": "benhvien-sql-b1",
  "kind": "tuluan",
  "q": "Cho biết thông tin (MAKB, MABN, HOTEN) của những bệnh nhân sinh sau năm 2020 có khám bệnh chính là ‘Tim mạch’.",
  "pts": 1,
  "code": "SELECT KB.MAKB, BN.MABN, BN.HOTEN\nFROM BENHNHAN BN JOIN KHAMBENH KB ON BN.MABN = KB.MABN\nWHERE YEAR(BN.NGSINH) > 2020 AND KB.BENH = N'Tim mạch';",
  "lang": "sql",
  "note": "“Sinh sau năm 2020” là YEAR(NGSINH) > 2020 (năm 2020 không tính). MABN có ở cả 2 bảng nên phải ghi BN.MABN, thiếu tên bảng sẽ lỗi “Ambiguous column name”.",
  "dang": "Kết nhiều bảng",
  "barem": [
   [
    "Đủ bảng cần nối, điều kiện nối đúng khóa ngoại",
    0.5
   ],
   [
    "Điều kiện lọc đúng",
    0.25
   ],
   [
    "Đúng cột hiển thị (+ ORDER BY / DISTINCT nếu cần)",
    0.25
   ]
  ],
  "nguon": "2020-2021 · Đề 1, câu 1.2b",
  "tags": [
   "sql-b"
  ],
  "ctx": "benhvien"
 },
 {
  "id": "benhvien-sql-b2",
  "kind": "tuluan",
  "q": "Cho biết thông tin (MAKB, MABS, HOTEN) của những bác sĩ có chuyên môn là ‘Tim mạch’ bắt đầu phụ trách từ năm 2021.",
  "pts": 1,
  "code": "SELECT PT.MAKB, BS.MABS, BS.HOTEN\nFROM BACSI BS JOIN PHUTRACH PT ON BS.MABS = PT.MABS\nWHERE BS.CHUYENMON = N'Tim mạch' AND YEAR(PT.BATDAUPT) >= 2021;",
  "lang": "sql",
  "note": "“Từ năm 2021” lấy cả năm 2021 nên dùng >= 2021. MAKB lấy từ PHUTRACH, không cần nối KHAMBENH.",
  "dang": "Kết nhiều bảng",
  "barem": [
   [
    "Đủ bảng cần nối, điều kiện nối đúng khóa ngoại",
    0.5
   ],
   [
    "Điều kiện lọc đúng",
    0.25
   ],
   [
    "Đúng cột hiển thị (+ ORDER BY / DISTINCT nếu cần)",
    0.25
   ]
  ],
  "nguon": "2020-2021 · Đề 2, câu 1.2b",
  "tags": [
   "sql-b"
  ],
  "ctx": "benhvien"
 },
 {
  "id": "benhvien-sql-b3",
  "kind": "tuluan",
  "q": "Cho biết thông tin các ca phẫu thuật (MAPT, BOPHANPT, KETQUA) và họ tên bệnh nhân (HOTEN) của những ca phẫu thuật ‘Loại 1’ thuộc các lần khám bắt đầu trong năm 2021.",
  "code": "SELECT PT.MAPT, PT.BOPHANPT, PT.KETQUA, BN.HOTEN\nFROM PHAUTHUAT PT JOIN KHAMBENH KB ON PT.MAKB = KB.MAKB\n     JOIN BENHNHAN BN ON KB.MABN = BN.MABN\nWHERE PT.LOAIPT = N'Loại 1' AND YEAR(KB.BATDAU) = 2021;",
  "lang": "sql",
  "note": "PHAUTHUAT không có MABN nên phải đi qua KHAMBENH để tới BENHNHAN (3 bảng). Năm lấy theo thời gian bắt đầu khám (KB.BATDAU).",
  "dang": "Kết nhiều bảng",
  "barem": [
   [
    "Đủ bảng cần nối, điều kiện nối đúng khóa ngoại",
    0.5
   ],
   [
    "Điều kiện lọc đúng",
    0.25
   ],
   [
    "Đúng cột hiển thị (+ ORDER BY / DISTINCT nếu cần)",
    0.25
   ]
  ],
  "tags": [
   "sql-b"
  ],
  "ctx": "benhvien"
 },
 {
  "id": "benhvien-sql-c1",
  "kind": "tuluan",
  "q": "Cho biết số lần khám bệnh của từng bệnh nhân trong năm 2020. Thông tin hiển thị gồm: MABN, HOTEN và SL.",
  "pts": 1,
  "code": "SELECT BN.MABN, BN.HOTEN, COUNT(KB.MAKB) AS SL\nFROM BENHNHAN BN JOIN KHAMBENH KB ON BN.MABN = KB.MABN\nWHERE YEAR(KB.BATDAU) = 2020\nGROUP BY BN.MABN, BN.HOTEN;",
  "lang": "sql",
  "alt": [
   "SELECT BN.MABN, BN.HOTEN, COUNT(*) AS SL\nFROM BENHNHAN BN, KHAMBENH KB\nWHERE BN.MABN = KB.MABN AND KB.BATDAU >= '2020-01-01' AND KB.BATDAU < '2021-01-01'\nGROUP BY BN.MABN, BN.HOTEN;"
  ],
  "note": "Cột nào trong SELECT không nằm trong hàm gộp thì phải có trong GROUP BY (cả HOTEN). Lời giải chỉ liệt kê bệnh nhân có khám trong năm 2020; muốn hiện cả bệnh nhân SL = 0 thì dùng LEFT JOIN và đưa điều kiện năm vào ON.",
  "dang": "Gom nhóm",
  "barem": [
   [
    "Nối bảng + điều kiện WHERE đúng",
    0.25
   ],
   [
    "GROUP BY đủ các cột không gộp trong SELECT",
    0.25
   ],
   [
    "Hàm gộp đúng (COUNT/SUM, có DISTINCT khi cần)",
    0.25
   ],
   [
    "HAVING / điều kiện trên nhóm đúng",
    0.25
   ]
  ],
  "nguon": "2020-2021 · Đề 1, câu 1.2c",
  "tags": [
   "sql-c"
  ],
  "ctx": "benhvien"
 },
 {
  "id": "benhvien-sql-c2",
  "kind": "tuluan",
  "q": "Cho biết số lần phụ trách khám bệnh của từng bác sĩ trong năm 2020 (BATDAUPT). Thông tin hiển thị gồm: MABS, HOTEN và SL.",
  "pts": 1,
  "code": "SELECT BS.MABS, BS.HOTEN, COUNT(*) AS SL\nFROM BACSI BS JOIN PHUTRACH PT ON BS.MABS = PT.MABS\nWHERE YEAR(PT.BATDAUPT) = 2020\nGROUP BY BS.MABS, BS.HOTEN;",
  "lang": "sql",
  "alt": [
   "SELECT BS.MABS, BS.HOTEN, COUNT(PT.MAKB) AS SL\nFROM BACSI BS, PHUTRACH PT\nWHERE BS.MABS = PT.MABS AND PT.BATDAUPT >= '2020-01-01' AND PT.BATDAUPT < '2021-01-01'\nGROUP BY BS.MABS, BS.HOTEN;"
  ],
  "note": "Lọc năm ở WHERE (trước khi gom nhóm), đếm ở SELECT. Muốn hiện cả bác sĩ 0 lần thì dùng LEFT JOIN, đưa điều kiện năm vào ON và đếm COUNT(PT.MAKB).",
  "dang": "Gom nhóm",
  "barem": [
   [
    "Nối bảng + điều kiện WHERE đúng",
    0.25
   ],
   [
    "GROUP BY đủ các cột không gộp trong SELECT",
    0.25
   ],
   [
    "Hàm gộp đúng (COUNT/SUM, có DISTINCT khi cần)",
    0.25
   ],
   [
    "HAVING / điều kiện trên nhóm đúng",
    0.25
   ]
  ],
  "nguon": "2020-2021 · Đề 2, câu 1.2c",
  "tags": [
   "sql-c"
  ],
  "ctx": "benhvien"
 },
 {
  "id": "benhvien-sql-c3",
  "kind": "tuluan",
  "q": "Với mỗi bệnh viện (BENHVIEN), cho biết số bác sĩ khác nhau đã từng phụ trách khám bệnh. Thông tin hiển thị: BENHVIEN, SLBS.",
  "code": "SELECT BS.BENHVIEN, COUNT(DISTINCT BS.MABS) AS SLBS\nFROM BACSI BS JOIN PHUTRACH PT ON BS.MABS = PT.MABS\nGROUP BY BS.BENHVIEN;",
  "lang": "sql",
  "note": "Một bác sĩ phụ trách nhiều lần khám sẽ xuất hiện nhiều dòng sau khi JOIN, nên phải COUNT(DISTINCT MABS). Bỏ DISTINCT là đếm số lần phụ trách, sai ý đề.",
  "dang": "Gom nhóm",
  "barem": [
   [
    "Nối bảng + điều kiện WHERE đúng",
    0.25
   ],
   [
    "GROUP BY đủ các cột không gộp trong SELECT",
    0.25
   ],
   [
    "Hàm gộp đúng (COUNT/SUM, có DISTINCT khi cần)",
    0.25
   ],
   [
    "HAVING / điều kiện trên nhóm đúng",
    0.25
   ]
  ],
  "tags": [
   "sql-c"
  ],
  "ctx": "benhvien"
 },
 {
  "id": "benhvien-sql-d1",
  "kind": "tuluan",
  "q": "Cho biết thông tin những bác sĩ (MABS, HOTEN) có chuyên môn ‘Tai-Mũi-Họng’ chưa được phụ trách khám bệnh trong năm 2020 (BATDAUPT).",
  "pts": 1,
  "code": "SELECT MABS, HOTEN\nFROM BACSI\nWHERE CHUYENMON = N'Tai-Mũi-Họng'\n  AND MABS NOT IN (SELECT MABS FROM PHUTRACH WHERE YEAR(BATDAUPT) = 2020);",
  "lang": "sql",
  "note": "Dạng “chưa / không”: lấy tập cần tìm trừ tập đã làm (NOT IN, NOT EXISTS hoặc EXCEPT). Viết JOIN + WHERE YEAR(BATDAUPT) <> 2020 là sai: bác sĩ phụ trách cả 2020 lẫn 2021 vẫn lọt, còn bác sĩ chưa phụ trách lần nào thì bị mất.",
  "dang": "Hiệu / giao (chưa, không, vừa… vừa…)",
  "barem": [
   [
    "Tập thứ nhất đúng",
    0.5
   ],
   [
    "Tập thứ hai + phép trừ/giao đúng (NOT IN, NOT EXISTS, EXCEPT, INTERSECT)",
    0.5
   ]
  ],
  "nguon": "2020-2021 · Đề 1, câu 1.2d",
  "tags": [
   "sql-d"
  ],
  "ctx": "benhvien"
 },
 {
  "id": "benhvien-sql-d2",
  "kind": "tuluan",
  "q": "Cho biết thông tin những bệnh nhân (MABN, HOTEN) được bác sỹ chuẩn đoán cả 2 bệnh chính là ‘Viêm phổi’ và ‘Tim mạch’ có lịch tái khám trong năm 2021.",
  "pts": 1,
  "code": "SELECT BN.MABN, BN.HOTEN\nFROM BENHNHAN BN JOIN KHAMBENH KB ON BN.MABN = KB.MABN\nWHERE KB.BENH = N'Viêm phổi' AND YEAR(KB.TAIKHAM) = 2021\nINTERSECT\nSELECT BN.MABN, BN.HOTEN\nFROM BENHNHAN BN JOIN KHAMBENH KB ON BN.MABN = KB.MABN\nWHERE KB.BENH = N'Tim mạch' AND YEAR(KB.TAIKHAM) = 2021;",
  "lang": "sql",
  "note": "“Cả 2 bệnh” là phép giao: mỗi lần khám chỉ có một bệnh chính, nên viết BENH = N'Viêm phổi' AND BENH = N'Tim mạch' trên cùng một dòng luôn rỗng. Có thể thay INTERSECT bằng IN (...) AND IN (...).",
  "dang": "Hiệu / giao (chưa, không, vừa… vừa…)",
  "barem": [
   [
    "Tập thứ nhất đúng",
    0.5
   ],
   [
    "Tập thứ hai + phép trừ/giao đúng (NOT IN, NOT EXISTS, EXCEPT, INTERSECT)",
    0.5
   ]
  ],
  "nguon": "2020-2021 · Đề 2, câu 1.2d",
  "tags": [
   "sql-d"
  ],
  "ctx": "benhvien"
 },
 {
  "id": "benhvien-sql-d3",
  "kind": "tuluan",
  "q": "Cho biết những bệnh nhân (MABN, HOTEN) từng khám với bệnh chính là ‘Viêm phổi’ nhưng chưa từng được phẫu thuật.",
  "code": "SELECT BN.MABN, BN.HOTEN\nFROM BENHNHAN BN JOIN KHAMBENH KB ON BN.MABN = KB.MABN\nWHERE KB.BENH = N'Viêm phổi'\nEXCEPT\nSELECT BN.MABN, BN.HOTEN\nFROM BENHNHAN BN JOIN KHAMBENH KB ON BN.MABN = KB.MABN\n     JOIN PHAUTHUAT PT ON KB.MAKB = PT.MAKB;",
  "lang": "sql",
  "alt": [
   "SELECT DISTINCT BN.MABN, BN.HOTEN\nFROM BENHNHAN BN JOIN KHAMBENH KB ON BN.MABN = KB.MABN\nWHERE KB.BENH = N'Viêm phổi'\n  AND BN.MABN NOT IN (SELECT KB2.MABN\n                      FROM KHAMBENH KB2 JOIN PHAUTHUAT PT ON KB2.MAKB = PT.MAKB);"
  ],
  "note": "Dạng “nhưng chưa”: tập bệnh nhân Viêm phổi trừ tập bệnh nhân đã có ca phẫu thuật (ở bất kỳ lần khám nào). EXCEPT tự bỏ trùng; cách NOT IN cần DISTINCT vì một bệnh nhân có thể khám Viêm phổi nhiều lần.",
  "dang": "Hiệu / giao (chưa, không, vừa… vừa…)",
  "barem": [
   [
    "Tập thứ nhất đúng",
    0.5
   ],
   [
    "Tập thứ hai + phép trừ/giao đúng (NOT IN, NOT EXISTS, EXCEPT, INTERSECT)",
    0.5
   ]
  ],
  "tags": [
   "sql-d"
  ],
  "ctx": "benhvien"
 },
 {
  "id": "benhvien-sql-e1",
  "kind": "tuluan",
  "q": "Cho biết thông tin (MABS, HOTEN) của những bác sĩ chuyên môn ‘Hồi sức - Cấp cứu’ tham gia tất cả các mã khám bệnh của bệnh nhân ‘Nguyễn Văn A’.",
  "pts": 1,
  "code": "SELECT BS.MABS, BS.HOTEN\nFROM BACSI BS\nWHERE BS.CHUYENMON = N'Hồi sức - Cấp cứu'\n  AND NOT EXISTS (\n    SELECT * FROM KHAMBENH KB JOIN BENHNHAN BN ON KB.MABN = BN.MABN\n    WHERE BN.HOTEN = N'Nguyễn Văn A'\n      AND NOT EXISTS (SELECT * FROM PHUTRACH PT\n                      WHERE PT.MABS = BS.MABS AND PT.MAKB = KB.MAKB));",
  "lang": "sql",
  "alt": [
   "SELECT BS.MABS, BS.HOTEN\nFROM BACSI BS JOIN PHUTRACH PT ON BS.MABS = PT.MABS\n     JOIN KHAMBENH KB ON PT.MAKB = KB.MAKB\n     JOIN BENHNHAN BN ON KB.MABN = BN.MABN\nWHERE BS.CHUYENMON = N'Hồi sức - Cấp cứu' AND BN.HOTEN = N'Nguyễn Văn A'\nGROUP BY BS.MABS, BS.HOTEN\nHAVING COUNT(DISTINCT KB.MAKB) = (SELECT COUNT(*)\n                                  FROM KHAMBENH KB2 JOIN BENHNHAN BN2 ON KB2.MABN = BN2.MABN\n                                  WHERE BN2.HOTEN = N'Nguyễn Văn A');"
  ],
  "note": "Phép chia: “không tồn tại lần khám nào của Nguyễn Văn A mà bác sĩ này không phụ trách”. Cách 2 đếm số lần khám bác sĩ phụ trách rồi so với tổng số lần khám. Hai cách khác nhau khi Nguyễn Văn A chưa khám lần nào: NOT EXISTS trả về mọi bác sĩ Hồi sức, cách đếm trả về rỗng.",
  "dang": "Phép chia (“tất cả”)",
  "barem": [
   [
    "Xác định đúng tập bị chia (tập “tất cả”)",
    0.25
   ],
   [
    "Hai tầng NOT EXISTS (hoặc GROUP BY + HAVING COUNT = tổng)",
    0.5
   ],
   [
    "Liên kết đúng giữa truy vấn ngoài và trong",
    0.25
   ]
  ],
  "nguon": "2020-2021 · Đề 1, câu 1.2e",
  "tags": [
   "sql-e"
  ],
  "ctx": "benhvien"
 },
 {
  "id": "benhvien-sql-e2",
  "kind": "tuluan",
  "q": "Cho biết thông tin (MABS, HOTEN) của những bác sĩ khoa ‘Cấp cứu’ tham gia tất cả các mã khám bệnh có bộ phận cơ thể cần phẫu thuật là ‘Phổi’.",
  "pts": 1,
  "code": "SELECT BS.MABS, BS.HOTEN\nFROM BACSI BS\nWHERE BS.KHOA = N'Cấp cứu'\n  AND NOT EXISTS (\n    SELECT * FROM PHAUTHUAT P\n    WHERE P.BOPHANPT = N'Phổi'\n      AND NOT EXISTS (SELECT * FROM PHUTRACH PT\n                      WHERE PT.MABS = BS.MABS AND PT.MAKB = P.MAKB));",
  "lang": "sql",
  "alt": [
   "SELECT BS.MABS, BS.HOTEN\nFROM BACSI BS JOIN PHUTRACH PT ON BS.MABS = PT.MABS\n     JOIN PHAUTHUAT P ON PT.MAKB = P.MAKB\nWHERE BS.KHOA = N'Cấp cứu' AND P.BOPHANPT = N'Phổi'\nGROUP BY BS.MABS, BS.HOTEN\nHAVING COUNT(DISTINCT PT.MAKB) = (SELECT COUNT(DISTINCT MAKB) FROM PHAUTHUAT WHERE BOPHANPT = N'Phổi');"
  ],
  "note": "Tập bị chia là các MAKB có phẫu thuật Phổi. Một lần khám có thể có nhiều ca phẫu thuật nên ở cách đếm phải dùng COUNT(DISTINCT ...).",
  "dang": "Phép chia (“tất cả”)",
  "barem": [
   [
    "Xác định đúng tập bị chia (tập “tất cả”)",
    0.25
   ],
   [
    "Hai tầng NOT EXISTS (hoặc GROUP BY + HAVING COUNT = tổng)",
    0.5
   ],
   [
    "Liên kết đúng giữa truy vấn ngoài và trong",
    0.25
   ]
  ],
  "nguon": "2020-2021 · Đề 2, câu 1.2e",
  "tags": [
   "sql-e"
  ],
  "ctx": "benhvien"
 },
 {
  "id": "benhvien-sql-e3",
  "kind": "tuluan",
  "q": "Cho biết thông tin bác sĩ (MABS, HOTEN) đã phụ trách tất cả các lần khám bệnh trong năm 2020 (BATDAU) của bệnh nhân ‘Nguyễn Văn A’.",
  "code": "SELECT BS.MABS, BS.HOTEN\nFROM BACSI BS\nWHERE NOT EXISTS (\n    SELECT * FROM KHAMBENH KB JOIN BENHNHAN BN ON KB.MABN = BN.MABN\n    WHERE BN.HOTEN = N'Nguyễn Văn A' AND YEAR(KB.BATDAU) = 2020\n      AND NOT EXISTS (SELECT * FROM PHUTRACH PT\n                      WHERE PT.MABS = BS.MABS AND PT.MAKB = KB.MAKB));",
  "lang": "sql",
  "alt": [
   "SELECT BS.MABS, BS.HOTEN\nFROM BACSI BS JOIN PHUTRACH PT ON BS.MABS = PT.MABS\n     JOIN KHAMBENH KB ON PT.MAKB = KB.MAKB\n     JOIN BENHNHAN BN ON KB.MABN = BN.MABN\nWHERE BN.HOTEN = N'Nguyễn Văn A' AND YEAR(KB.BATDAU) = 2020\nGROUP BY BS.MABS, BS.HOTEN\nHAVING COUNT(DISTINCT KB.MAKB) = (SELECT COUNT(*)\n                                  FROM KHAMBENH KB2 JOIN BENHNHAN BN2 ON KB2.MABN = BN2.MABN\n                                  WHERE BN2.HOTEN = N'Nguyễn Văn A' AND YEAR(KB2.BATDAU) = 2020);"
  ],
  "note": "Tập bị chia là các lần khám năm 2020 của Nguyễn Văn A: điều kiện năm phải nằm trong truy vấn con tầng 1. Cách 2 đếm số lần khám đó mà bác sĩ phụ trách rồi so với tổng.",
  "dang": "Phép chia (“tất cả”)",
  "barem": [
   [
    "Xác định đúng tập bị chia (tập “tất cả”)",
    0.25
   ],
   [
    "Hai tầng NOT EXISTS (hoặc GROUP BY + HAVING COUNT = tổng)",
    0.5
   ],
   [
    "Liên kết đúng giữa truy vấn ngoài và trong",
    0.25
   ]
  ],
  "tags": [
   "sql-e"
  ],
  "ctx": "benhvien"
 },
 {
  "id": "benhvien-sql-f1",
  "kind": "tuluan",
  "q": "Cho biết thông tin bác sĩ (MABS, HOTEN) có số lần phụ trách khám bệnh nhiều nhất.",
  "pts": 1,
  "code": "SELECT BS.MABS, BS.HOTEN\nFROM BACSI BS JOIN PHUTRACH PT ON BS.MABS = PT.MABS\nGROUP BY BS.MABS, BS.HOTEN\nHAVING COUNT(*) >= ALL (SELECT COUNT(*) FROM PHUTRACH GROUP BY MABS);",
  "lang": "sql",
  "alt": [
   "SELECT TOP 1 WITH TIES BS.MABS, BS.HOTEN\nFROM BACSI BS JOIN PHUTRACH PT ON BS.MABS = PT.MABS\nGROUP BY BS.MABS, BS.HOTEN\nORDER BY COUNT(*) DESC;"
  ],
  "note": "Dạng “nhiều nhất”: HAVING COUNT(*) >= ALL (...) lấy đủ mọi người hòa nhau. Viết TOP 1 mà thiếu WITH TIES sẽ mất người hòa (dữ liệu mẫu có 2 bác sĩ cùng 4 lần).",
  "dang": "Nhiều nhất / ít nhất",
  "barem": [
   [
    "Gom nhóm + đếm đúng",
    0.5
   ],
   [
    "So với >= ALL / <= ALL (hoặc TOP 1 WITH TIES), không bỏ sót người hòa",
    0.5
   ]
  ],
  "nguon": "2020-2021 · Đề 1, câu 1.2f",
  "tags": [
   "sql-f"
  ],
  "ctx": "benhvien"
 },
 {
  "id": "benhvien-sql-f2",
  "kind": "tuluan",
  "q": "Cho biết thông tin những bệnh nhân (MABN, HOTEN) có số lần khám bệnh nhiều nhất.",
  "pts": 1,
  "code": "SELECT BN.MABN, BN.HOTEN\nFROM BENHNHAN BN JOIN KHAMBENH KB ON BN.MABN = KB.MABN\nGROUP BY BN.MABN, BN.HOTEN\nHAVING COUNT(*) >= ALL (SELECT COUNT(*) FROM KHAMBENH GROUP BY MABN);",
  "lang": "sql",
  "alt": [
   "SELECT TOP 1 WITH TIES BN.MABN, BN.HOTEN\nFROM BENHNHAN BN JOIN KHAMBENH KB ON BN.MABN = KB.MABN\nGROUP BY BN.MABN, BN.HOTEN\nORDER BY COUNT(*) DESC;"
  ],
  "note": "Dữ liệu mẫu có 2 bệnh nhân cùng 3 lần khám: >= ALL lấy đủ cả hai. Truy vấn con chỉ cần đếm trên KHAMBENH theo MABN.",
  "dang": "Nhiều nhất / ít nhất",
  "barem": [
   [
    "Gom nhóm + đếm đúng",
    0.5
   ],
   [
    "So với >= ALL / <= ALL (hoặc TOP 1 WITH TIES), không bỏ sót người hòa",
    0.5
   ]
  ],
  "nguon": "2020-2021 · Đề 2, câu 1.2f",
  "tags": [
   "sql-f"
  ],
  "ctx": "benhvien"
 },
 {
  "id": "benhvien-sql-f3",
  "kind": "tuluan",
  "q": "Cho biết bệnh nhân (MABN, HOTEN) có số ca phẫu thuật nhiều nhất (đếm theo các ca phẫu thuật trong bảng PHAUTHUAT).",
  "code": "SELECT BN.MABN, BN.HOTEN\nFROM BENHNHAN BN JOIN KHAMBENH KB ON BN.MABN = KB.MABN\n     JOIN PHAUTHUAT PT ON KB.MAKB = PT.MAKB\nGROUP BY BN.MABN, BN.HOTEN\nHAVING COUNT(*) >= ALL (SELECT COUNT(*)\n                        FROM KHAMBENH KB2 JOIN PHAUTHUAT PT2 ON KB2.MAKB = PT2.MAKB\n                        GROUP BY KB2.MABN);",
  "lang": "sql",
  "alt": [
   "SELECT MABN, HOTEN\nFROM BENHNHAN\nWHERE SLPT >= ALL (SELECT SLPT FROM BENHNHAN);"
  ],
  "note": "Đếm ca phẫu thuật qua KHAMBENH (PHAUTHUAT không có MABN), rồi so >= ALL để giữ người hòa. Nếu tin cột SLPT đã đúng (có RBTV của đề 2020-2021) thì có thể so trực tiếp SLPT như cách 2.",
  "dang": "Nhiều nhất / ít nhất",
  "barem": [
   [
    "Gom nhóm + đếm đúng",
    0.5
   ],
   [
    "So với >= ALL / <= ALL (hoặc TOP 1 WITH TIES), không bỏ sót người hòa",
    0.5
   ]
  ],
  "tags": [
   "sql-f"
  ],
  "ctx": "benhvien"
 },
 {
  "id": "qlpt2-ddl",
  "kind": "tuluan",
  "q": "Tạo cơ sở dữ liệu tên “QLPT” bao gồm các quan hệ như bảng thuộc tính trên. Khai báo khóa chính, khóa ngoại.",
  "pts": 3,
  "code": "CREATE DATABASE QLPT;\nGO\nUSE QLPT;\nGO\nCREATE TABLE PHONGTRO (\n    MaPT        char(5) PRIMARY KEY,\n    TenPT       nvarchar(50),\n    DienTich    float,\n    LoaiPT      nvarchar(15),\n    GiaPT       money,\n    TinhTrangPT nvarchar(20)\n);\nCREATE TABLE CUDAN (\n    MaCD        char(5) PRIMARY KEY,\n    HoTen       nvarchar(50),\n    CCCD        nvarchar(12),\n    DiaChi      nvarchar(100),\n    SoDT        varchar(15),\n    NgayThue    smalldatetime,\n    TrangThaiCD nvarchar(15)\n);\nCREATE TABLE HOPDONG (\n    MaHD        char(5) PRIMARY KEY,\n    MaCD        char(5),\n    MaPT        char(5),\n    NgayKy      smalldatetime,\n    NgayHetHan  smalldatetime,\n    TrangThaiHD nvarchar(20),\n    FOREIGN KEY (MaCD) REFERENCES CUDAN(MaCD),\n    FOREIGN KEY (MaPT) REFERENCES PHONGTRO(MaPT)\n);\nCREATE TABLE DICHVU (\n    MaDV   char(5) PRIMARY KEY,\n    TenDV  nvarchar(50),\n    DonGia money\n);\nCREATE TABLE PHIEUTINHTIEN (\n    MaPTT        char(5) PRIMARY KEY,\n    MaHD         char(5),\n    SoTienDichVu money,\n    SoTienThuePT money,\n    TongTienTT   money,\n    NgayTinhTien smalldatetime,\n    TinhTrangTT  nvarchar(20),\n    PhuongThucTT nvarchar(20),\n    FOREIGN KEY (MaHD) REFERENCES HOPDONG(MaHD)\n);\nCREATE TABLE CHITIETTTDV (\n    MaPTT     char(5),\n    MADV      char(5),   -- đề viết hoa MADV; SQL Server không phân biệt hoa thường tên cột\n    ChiSoDV   float,\n    ThanhTien money,\n    PRIMARY KEY (MaPTT, MADV),\n    FOREIGN KEY (MaPTT) REFERENCES PHIEUTINHTIEN(MaPTT),\n    FOREIGN KEY (MADV) REFERENCES DICHVU(MaDV)\n);",
  "lang": "sql",
  "note": "Tạo bảng cha trước rồi mới tới bảng con (bảng có khóa ngoại), nếu không lệnh REFERENCES sẽ báo lỗi vì bảng được tham chiếu chưa có. Khóa chính gồm nhiều cột phải khai báo ở mức bảng: PRIMARY KEY (cột1, cột2). Kiểu dữ liệu chép đúng theo bảng mô tả của đề. Đề 201, 202 có thêm cột LoaiPT trong PHONGTRO.",
  "dang": "Tạo CSDL, bảng, khóa",
  "barem": [
   [
    "Tạo CSDL và chuyển sang CSDL đó (CREATE DATABASE, USE)",
    0.2
   ],
   [
    "Đủ bảng, đúng tên cột và kiểu dữ liệu như bảng mô tả",
    0.4
   ],
   [
    "Khai báo đúng khóa chính (kể cả khóa gồm nhiều cột)",
    0.2
   ],
   [
    "Khai báo đúng khóa ngoại, bảng cha tạo trước bảng con",
    0.2
   ]
  ],
  "nguon": "2024-2025 · Đề 201, câu 1",
  "tags": [
   "ddl"
  ],
  "ctx": "qlpt2"
 },
 {
  "id": "qlpt2-rbtv-1",
  "kind": "tuluan",
  "q": "Diện tích của một căn phòng trọ có giá trị từ 10 đến 50 m2.",
  "pts": 0.5,
  "code": "ALTER TABLE PHONGTRO ADD CONSTRAINT CK_PHONGTRO_DienTich\nCHECK (DienTich BETWEEN 10 AND 50);",
  "lang": "sql",
  "note": "Ràng buộc miền giá trị trên một thuộc tính của một quan hệ → dùng CHECK, không cần trigger. Đặt tên CONSTRAINT để dễ xóa/sửa về sau. “Từ 10 đến 50” lấy cả hai biên nên dùng BETWEEN (tương đương DienTich >= 10 AND DienTich <= 50).",
  "dang": "Ràng buộc CHECK",
  "barem": [
   [
    "Đặt CHECK đúng bảng, đúng cột (ALTER TABLE … ADD CONSTRAINT … CHECK)",
    0.5
   ],
   [
    "Điều kiện đúng: đủ giá trị, đúng biên (BETWEEN / IN / <=), chuỗi đúng kiểu",
    0.5
   ]
  ],
  "nguon": "2024-2025 · Đề 101, câu 2.1",
  "giaiHtml": "<details class=\"out\"><summary>Thử ràng buộc (mỗi lệnh bọc BEGIN TRAN … ROLLBACK)</summary><p class=\"muted\">Lệnh thử 1: phải <b>chạy được</b> – Thêm được (50 m² nằm trong khoảng).</p><pre class=\"code\"><code class=\"sql\">BEGIN TRAN;\nINSERT INTO PHONGTRO (MaPT, TenPT, DienTich, GiaPT, TinhTrangPT)\nVALUES (&#39;P99&#39;, N&#39;Phòng thử&#39;, 50, 3000000, N&#39;Trống&#39;);\nSELECT MaPT, DienTich FROM PHONGTRO WHERE MaPT = &#39;P99&#39;;\nROLLBACK;</code></pre><p class=\"muted\">Lệnh thử 2: phải <b>bị chặn</b> (báo lỗi)</p><pre class=\"code\"><code class=\"sql\">BEGIN TRAN;\nINSERT INTO PHONGTRO (MaPT, TenPT, DienTich, GiaPT, TinhTrangPT)\nVALUES (&#39;P98&#39;, N&#39;Phòng thử&#39;, 55, 3000000, N&#39;Trống&#39;);\nROLLBACK;</code></pre></details>",
  "tags": [
   "rbtv"
  ],
  "ctx": "qlpt2"
 },
 {
  "id": "qlpt2-rbtv-2",
  "kind": "tuluan",
  "q": "Tình trạng thanh toán của phiếu tính tiền chỉ nhận một trong hai giá trị ‘Chưa thanh toán’ hoặc ‘Đã thanh toán’.",
  "pts": 0.5,
  "code": "ALTER TABLE PHIEUTINHTIEN ADD CONSTRAINT CK_PTT_TinhTrangTT\nCHECK (TinhTrangTT IN (N'Chưa thanh toán', N'Đã thanh toán'));",
  "lang": "sql",
  "note": "Ràng buộc miền giá trị trên một thuộc tính của một quan hệ → dùng CHECK, không cần trigger. Đặt tên CONSTRAINT để dễ xóa/sửa về sau. Cột kiểu nvarchar nên chuỗi tiếng Việt viết N'...'.",
  "dang": "Ràng buộc CHECK",
  "barem": [
   [
    "Đặt CHECK đúng bảng, đúng cột (ALTER TABLE … ADD CONSTRAINT … CHECK)",
    0.5
   ],
   [
    "Điều kiện đúng: đủ giá trị, đúng biên (BETWEEN / IN / <=), chuỗi đúng kiểu",
    0.5
   ]
  ],
  "nguon": "2024-2025 · Đề 101, câu 2.2",
  "giaiHtml": "<details class=\"out\"><summary>Thử ràng buộc (mỗi lệnh bọc BEGIN TRAN … ROLLBACK)</summary><p class=\"muted\">Lệnh thử 1: phải <b>chạy được</b> – Sửa được.</p><pre class=\"code\"><code class=\"sql\">BEGIN TRAN;\nUPDATE PHIEUTINHTIEN SET TinhTrangTT = N&#39;Đã thanh toán&#39; WHERE MaPTT = &#39;PT03&#39;;\nSELECT MaPTT, TinhTrangTT FROM PHIEUTINHTIEN WHERE MaPTT = &#39;PT03&#39;;\nROLLBACK;</code></pre><p class=\"muted\">Lệnh thử 2: phải <b>bị chặn</b> (báo lỗi)</p><pre class=\"code\"><code class=\"sql\">BEGIN TRAN;\nUPDATE PHIEUTINHTIEN SET TinhTrangTT = N&#39;Đang xử lý&#39; WHERE MaPTT = &#39;PT03&#39;;\nROLLBACK;</code></pre></details>",
  "tags": [
   "rbtv"
  ],
  "ctx": "qlpt2"
 },
 {
  "id": "qlpt2-rbtv-3",
  "kind": "tuluan",
  "q": "Số tiền của mỗi dịch vụ đã sử dụng (ThanhTien) trong chi tiết tính tiền được tính bằng chỉ số đã sử dụng (ChiSoDV) nhân với đơn giá (DonGia) của dịch vụ đó. Hãy viết trigger để tạo ràng buộc trên cho thao tác thêm mới một chi tiết sử dụng dịch vụ.",
  "pts": 1,
  "code": "CREATE TRIGGER trg_CTTTDV_Them_ThanhTien\nON CHITIETTTDV\nAFTER INSERT\nAS\nBEGIN\n    SET NOCOUNT ON;\n    IF EXISTS (SELECT 1\n               FROM inserted i\n               JOIN DICHVU d ON d.MaDV = i.MaDV\n               WHERE i.ThanhTien IS NULL\n                  OR i.ThanhTien <> i.ChiSoDV * d.DonGia)\n    BEGIN\n        ROLLBACK TRANSACTION;\n        RAISERROR(N'Lỗi: ThanhTien phải bằng ChiSoDV * DonGia của dịch vụ!', 16, 1);\n        RETURN;\n    END\nEND;",
  "lang": "sql",
  "note": "Đề chỉ yêu cầu một thao tác nên chỉ cần một trigger. inserted chứa các dòng vừa thêm/sửa; nối với DICHVU để lấy đơn giá rồi so sánh. Viết IF EXISTS trên cả tập inserted (không gán vào biến) để đúng cả khi một lệnh thêm/sửa nhiều dòng. Vi phạm thì ROLLBACK TRANSACTION và báo lỗi bằng RAISERROR.",
  "dang": "Trigger kiểm tra",
  "barem": [
   [
    "Bắt đúng bảng và thao tác có thể vi phạm (theo bảng tầm ảnh hưởng)",
    0.25
   ],
   [
    "Điều kiện vi phạm đúng: nối inserted với các bảng liên quan",
    0.5
   ],
   [
    "ROLLBACK TRANSACTION + thông báo lỗi khi vi phạm",
    0.25
   ]
  ],
  "nguon": "2024-2025 · Đề 101, câu 2.3",
  "giaiHtml": "<details class=\"out\"><summary>Thử ràng buộc (mỗi lệnh bọc BEGIN TRAN … ROLLBACK)</summary><p class=\"muted\">Lệnh thử 1: phải <b>chạy được</b> – Thêm được (ThanhTien đúng bằng 35,000).</p><pre class=\"code\"><code class=\"sql\">BEGIN TRAN;\nINSERT INTO CHITIETTTDV VALUES (&#39;PT03&#39;, &#39;DV01&#39;, 10, 35000);   -- 10 * 3,500 = 35,000\nSELECT MaPTT, MaDV, ThanhTien FROM CHITIETTTDV WHERE MaPTT = &#39;PT03&#39; AND MaDV = &#39;DV01&#39;;\nROLLBACK;</code></pre><p class=\"muted\">Lệnh thử 2: phải <b>bị chặn</b> (báo lỗi)</p><pre class=\"code\"><code class=\"sql\">BEGIN TRAN;\nINSERT INTO CHITIETTTDV VALUES (&#39;PT03&#39;, &#39;DV02&#39;, 2, 1000);    -- đúng phải là 2 * 15,000 = 30,000\nROLLBACK;</code></pre></details>",
  "tags": [
   "rbtv",
   "trigger"
  ],
  "ctx": "qlpt2"
 },
 {
  "id": "qlpt2-rbtv-4",
  "kind": "tuluan",
  "q": "Giá thuê phòng trọ có giá trị trong khoảng từ 500,000 VNĐ đến 20,000,000 VNĐ.",
  "pts": 0.5,
  "code": "ALTER TABLE PHONGTRO ADD CONSTRAINT CK_PHONGTRO_GiaPT\nCHECK (GiaPT BETWEEN 500000 AND 20000000);",
  "lang": "sql",
  "note": "Ràng buộc miền giá trị trên một thuộc tính của một quan hệ → dùng CHECK, không cần trigger. Đặt tên CONSTRAINT để dễ xóa/sửa về sau. Viết số không có dấu phẩy ngăn cách hàng nghìn.",
  "dang": "Ràng buộc CHECK",
  "barem": [
   [
    "Đặt CHECK đúng bảng, đúng cột (ALTER TABLE … ADD CONSTRAINT … CHECK)",
    0.5
   ],
   [
    "Điều kiện đúng: đủ giá trị, đúng biên (BETWEEN / IN / <=), chuỗi đúng kiểu",
    0.5
   ]
  ],
  "nguon": "2024-2025 · Đề 102, câu 2.1",
  "giaiHtml": "<details class=\"out\"><summary>Thử ràng buộc (mỗi lệnh bọc BEGIN TRAN … ROLLBACK)</summary><p class=\"muted\">Lệnh thử 1: phải <b>chạy được</b> – Sửa được (đúng biên 20,000,000).</p><pre class=\"code\"><code class=\"sql\">BEGIN TRAN;\nUPDATE PHONGTRO SET GiaPT = 20000000 WHERE MaPT = &#39;P01&#39;;\nSELECT MaPT, GiaPT FROM PHONGTRO WHERE MaPT = &#39;P01&#39;;\nROLLBACK;</code></pre><p class=\"muted\">Lệnh thử 2: phải <b>bị chặn</b> (báo lỗi)</p><pre class=\"code\"><code class=\"sql\">BEGIN TRAN;\nUPDATE PHONGTRO SET GiaPT = 400000 WHERE MaPT = &#39;P01&#39;;\nROLLBACK;</code></pre></details>",
  "tags": [
   "rbtv"
  ],
  "ctx": "qlpt2"
 },
 {
  "id": "qlpt2-rbtv-5",
  "kind": "tuluan",
  "q": "Trạng thái cư dân chỉ nhận một trong hai giá trị ‘Đang ở’ hoặc ‘Đã rời đi’.",
  "pts": 0.5,
  "code": "ALTER TABLE CUDAN ADD CONSTRAINT CK_CUDAN_TrangThaiCD\nCHECK (TrangThaiCD IN (N'Đang ở', N'Đã rời đi'));",
  "lang": "sql",
  "note": "Ràng buộc miền giá trị trên một thuộc tính của một quan hệ → dùng CHECK, không cần trigger. Đặt tên CONSTRAINT để dễ xóa/sửa về sau. Chuỗi tiếng Việt viết N'...'.",
  "dang": "Ràng buộc CHECK",
  "barem": [
   [
    "Đặt CHECK đúng bảng, đúng cột (ALTER TABLE … ADD CONSTRAINT … CHECK)",
    0.5
   ],
   [
    "Điều kiện đúng: đủ giá trị, đúng biên (BETWEEN / IN / <=), chuỗi đúng kiểu",
    0.5
   ]
  ],
  "nguon": "2024-2025 · Đề 102, câu 2.2",
  "giaiHtml": "<details class=\"out\"><summary>Thử ràng buộc (mỗi lệnh bọc BEGIN TRAN … ROLLBACK)</summary><p class=\"muted\">Lệnh thử 1: phải <b>chạy được</b> – Sửa được.</p><pre class=\"code\"><code class=\"sql\">BEGIN TRAN;\nUPDATE CUDAN SET TrangThaiCD = N&#39;Đã rời đi&#39; WHERE MaCD = &#39;C07&#39;;\nSELECT MaCD, TrangThaiCD FROM CUDAN WHERE MaCD = &#39;C07&#39;;\nROLLBACK;</code></pre><p class=\"muted\">Lệnh thử 2: phải <b>bị chặn</b> (báo lỗi)</p><pre class=\"code\"><code class=\"sql\">BEGIN TRAN;\nUPDATE CUDAN SET TrangThaiCD = N&#39;Tạm vắng&#39; WHERE MaCD = &#39;C07&#39;;\nROLLBACK;</code></pre></details>",
  "tags": [
   "rbtv"
  ],
  "ctx": "qlpt2"
 },
 {
  "id": "qlpt2-rbtv-6",
  "kind": "tuluan",
  "q": "Số tiền của mỗi dịch vụ đã sử dụng (ThanhTien) trong chi tiết tính tiền được tính bằng chỉ số đã sử dụng (ChiSoDV) nhân với đơn giá (DonGia) của dịch vụ đó. Hãy viết trigger để tạo ràng buộc trên cho thao tác sửa một chi tiết sử dụng dịch vụ.",
  "pts": 1,
  "code": "CREATE TRIGGER trg_CTTTDV_Sua_ThanhTien\nON CHITIETTTDV\nAFTER UPDATE\nAS\nBEGIN\n    SET NOCOUNT ON;\n    IF EXISTS (SELECT 1\n               FROM inserted i\n               JOIN DICHVU d ON d.MaDV = i.MaDV\n               WHERE i.ThanhTien IS NULL\n                  OR i.ThanhTien <> i.ChiSoDV * d.DonGia)\n    BEGIN\n        ROLLBACK TRANSACTION;\n        RAISERROR(N'Lỗi: ThanhTien phải bằng ChiSoDV * DonGia của dịch vụ!', 16, 1);\n        RETURN;\n    END\nEND;",
  "lang": "sql",
  "note": "Đề chỉ yêu cầu một thao tác nên chỉ cần một trigger. inserted chứa các dòng vừa thêm/sửa; nối với DICHVU để lấy đơn giá rồi so sánh. Viết IF EXISTS trên cả tập inserted (không gán vào biến) để đúng cả khi một lệnh thêm/sửa nhiều dòng. Vi phạm thì ROLLBACK TRANSACTION và báo lỗi bằng RAISERROR. Với thao tác sửa, inserted chứa giá trị sau khi sửa.",
  "dang": "Trigger kiểm tra",
  "barem": [
   [
    "Bắt đúng bảng và thao tác có thể vi phạm (theo bảng tầm ảnh hưởng)",
    0.25
   ],
   [
    "Điều kiện vi phạm đúng: nối inserted với các bảng liên quan",
    0.5
   ],
   [
    "ROLLBACK TRANSACTION + thông báo lỗi khi vi phạm",
    0.25
   ]
  ],
  "nguon": "2024-2025 · Đề 102, câu 2.3",
  "giaiHtml": "<details class=\"out\"><summary>Thử ràng buộc (mỗi lệnh bọc BEGIN TRAN … ROLLBACK)</summary><p class=\"muted\">Lệnh thử 1: phải <b>chạy được</b> – Sửa được (sửa chỉ số và thành tiền cùng lúc).</p><pre class=\"code\"><code class=\"sql\">BEGIN TRAN;\nUPDATE CHITIETTTDV SET ChiSoDV = 130, ThanhTien = 130 * 3500\nWHERE MaPTT = &#39;PT01&#39; AND MaDV = &#39;DV01&#39;;\nSELECT MaPTT, MaDV, ChiSoDV, ThanhTien FROM CHITIETTTDV WHERE MaPTT = &#39;PT01&#39; AND MaDV = &#39;DV01&#39;;\nROLLBACK;</code></pre><p class=\"muted\">Lệnh thử 2: phải <b>bị chặn</b> (báo lỗi)</p><pre class=\"code\"><code class=\"sql\">BEGIN TRAN;\nUPDATE CHITIETTTDV SET ChiSoDV = 130          -- ThanhTien vẫn là 120 * 3,500\nWHERE MaPTT = &#39;PT01&#39; AND MaDV = &#39;DV01&#39;;\nROLLBACK;</code></pre></details>",
  "tags": [
   "rbtv",
   "trigger"
  ],
  "ctx": "qlpt2"
 },
 {
  "id": "qlpt2-rbtv-7",
  "kind": "tuluan",
  "q": "Đơn giá của các dịch vụ có giá trị từ 2,000 VNĐ đến 500,000 VNĐ.",
  "pts": 0.5,
  "code": "ALTER TABLE DICHVU ADD CONSTRAINT CK_DICHVU_DonGia\nCHECK (DonGia BETWEEN 2000 AND 500000);",
  "lang": "sql",
  "note": "Ràng buộc miền giá trị trên một thuộc tính của một quan hệ → dùng CHECK, không cần trigger. Đặt tên CONSTRAINT để dễ xóa/sửa về sau. “Từ … đến …” lấy cả hai biên.",
  "dang": "Ràng buộc CHECK",
  "barem": [
   [
    "Đặt CHECK đúng bảng, đúng cột (ALTER TABLE … ADD CONSTRAINT … CHECK)",
    0.5
   ],
   [
    "Điều kiện đúng: đủ giá trị, đúng biên (BETWEEN / IN / <=), chuỗi đúng kiểu",
    0.5
   ]
  ],
  "nguon": "2024-2025 · Đề 201, câu 2.1",
  "giaiHtml": "<details class=\"out\"><summary>Thử ràng buộc (mỗi lệnh bọc BEGIN TRAN … ROLLBACK)</summary><p class=\"muted\">Lệnh thử 1: phải <b>chạy được</b> – Thêm được (đúng biên 2,000).</p><pre class=\"code\"><code class=\"sql\">BEGIN TRAN;\nINSERT INTO DICHVU VALUES (&#39;DV99&#39;, N&#39;Giặt sấy&#39;, 2000);\nSELECT MaDV, DonGia FROM DICHVU WHERE MaDV = &#39;DV99&#39;;\nROLLBACK;</code></pre><p class=\"muted\">Lệnh thử 2: phải <b>bị chặn</b> (báo lỗi)</p><pre class=\"code\"><code class=\"sql\">BEGIN TRAN;\nINSERT INTO DICHVU VALUES (&#39;DV98&#39;, N&#39;Giặt sấy&#39;, 1000);\nROLLBACK;</code></pre></details>",
  "tags": [
   "rbtv"
  ],
  "ctx": "qlpt2"
 },
 {
  "id": "qlpt2-rbtv-8",
  "kind": "tuluan",
  "q": "Loại phòng trọ chỉ nhận một trong các giá trị ‘Kiot’, ‘Có gác xép’, ‘Không gác xép’.",
  "pts": 0.5,
  "code": "ALTER TABLE PHONGTRO ADD CONSTRAINT CK_PHONGTRO_LoaiPT\nCHECK (LoaiPT IN (N'Kiot', N'Có gác xép', N'Không gác xép'));",
  "lang": "sql",
  "note": "Ràng buộc miền giá trị trên một thuộc tính của một quan hệ → dùng CHECK, không cần trigger. Đặt tên CONSTRAINT để dễ xóa/sửa về sau. Chuỗi tiếng Việt viết N'...'.",
  "dang": "Ràng buộc CHECK",
  "barem": [
   [
    "Đặt CHECK đúng bảng, đúng cột (ALTER TABLE … ADD CONSTRAINT … CHECK)",
    0.5
   ],
   [
    "Điều kiện đúng: đủ giá trị, đúng biên (BETWEEN / IN / <=), chuỗi đúng kiểu",
    0.5
   ]
  ],
  "nguon": "2024-2025 · Đề 201, câu 2.2",
  "giaiHtml": "<details class=\"out\"><summary>Thử ràng buộc (mỗi lệnh bọc BEGIN TRAN … ROLLBACK)</summary><p class=\"muted\">Lệnh thử 1: phải <b>chạy được</b> – Sửa được.</p><pre class=\"code\"><code class=\"sql\">BEGIN TRAN;\nUPDATE PHONGTRO SET LoaiPT = N&#39;Kiot&#39; WHERE MaPT = &#39;P01&#39;;\nSELECT MaPT, LoaiPT FROM PHONGTRO WHERE MaPT = &#39;P01&#39;;\nROLLBACK;</code></pre><p class=\"muted\">Lệnh thử 2: phải <b>bị chặn</b> (báo lỗi)</p><pre class=\"code\"><code class=\"sql\">BEGIN TRAN;\nUPDATE PHONGTRO SET LoaiPT = N&#39;Căn hộ&#39; WHERE MaPT = &#39;P01&#39;;\nROLLBACK;</code></pre></details>",
  "tags": [
   "rbtv"
  ],
  "ctx": "qlpt2"
 },
 {
  "id": "qlpt2-rbtv-9",
  "kind": "tuluan",
  "q": "Số tiền của các dịch vụ đã sử dụng (SoTienDichVu) trong phiếu tính tiền được tính bằng tổng thành tiền của các chi tiết sử dụng dịch vụ (ThanhTien) của phiếu tính tiền đó. Hãy viết trigger để tạo ràng buộc trên cho thao tác thêm mới một chi tiết sử dụng dịch vụ.",
  "pts": 1,
  "code": "CREATE TRIGGER trg_CTTTDV_Them_SoTienDichVu\nON CHITIETTTDV\nAFTER INSERT\nAS\nBEGIN\n    SET NOCOUNT ON;\n    UPDATE PHIEUTINHTIEN\n    SET SoTienDichVu = ISNULL((SELECT SUM(c.ThanhTien)\n                               FROM CHITIETTTDV c\n                               WHERE c.MaPTT = PHIEUTINHTIEN.MaPTT), 0)\n    WHERE MaPTT IN (SELECT MaPTT FROM inserted);\n    -- TongTienTT = tiền dịch vụ + tiền thuê phòng (theo mô tả lược đồ) nên cập nhật luôn\n    UPDATE PHIEUTINHTIEN\n    SET TongTienTT = SoTienDichVu + SoTienThuePT\n    WHERE MaPTT IN (SELECT MaPTT FROM inserted);\nEND;",
  "lang": "sql",
  "note": "Đây là thuộc tính tổng hợp nên trigger tự tính lại tổng cho các phiếu bị ảnh hưởng thay vì báo lỗi. Tính lại bằng SUM trên toàn bộ chi tiết (không cộng dồn từng dòng) để đúng cả khi một lệnh tác động nhiều dòng; ISNULL(…, 0) cho trường hợp phiếu không còn chi tiết nào.",
  "dang": "Trigger cập nhật thuộc tính tổng hợp",
  "barem": [
   [
    "Trigger trên đúng bảng chi tiết, đúng thao tác (inserted / deleted)",
    0.25
   ],
   [
    "Tính lại đúng giá trị (SUM / COUNT, ISNULL khi không còn chi tiết)",
    0.5
   ],
   [
    "Chỉ cập nhật các dòng cha bị ảnh hưởng",
    0.25
   ]
  ],
  "nguon": "2024-2025 · Đề 201, câu 2.3",
  "giaiHtml": "<details class=\"out\"><summary>Thử ràng buộc (mỗi lệnh bọc BEGIN TRAN … ROLLBACK)</summary><p class=\"muted\">Lệnh thử 1: phải <b>chạy được</b> – PT03: SoTienDichVu 150,000 → 185,000; TongTienTT → 5,185,000.</p><pre class=\"code\"><code class=\"sql\">BEGIN TRAN;\nINSERT INTO CHITIETTTDV VALUES (&#39;PT03&#39;, &#39;DV01&#39;, 10, 35000);\nSELECT MaPTT, SoTienDichVu, TongTienTT FROM PHIEUTINHTIEN WHERE MaPTT = &#39;PT03&#39;;\nROLLBACK;</code></pre><p class=\"muted\">Lệnh thử 2: phải <b>chạy được</b> – Một lệnh thêm 2 dòng vào 2 phiếu: cả hai phiếu đều được tính lại (PT03 → 180,000; PT08 → 410,000).</p><pre class=\"code\"><code class=\"sql\">BEGIN TRAN;\nINSERT INTO CHITIETTTDV VALUES (&#39;PT03&#39;, &#39;DV02&#39;, 2, 30000), (&#39;PT08&#39;, &#39;DV04&#39;, 1, 20000);\nSELECT MaPTT, SoTienDichVu, TongTienTT FROM PHIEUTINHTIEN WHERE MaPTT IN (&#39;PT03&#39;, &#39;PT08&#39;);\nROLLBACK;</code></pre></details>",
  "tags": [
   "rbtv",
   "trigger"
  ],
  "ctx": "qlpt2"
 },
 {
  "id": "qlpt2-rbtv-10",
  "kind": "tuluan",
  "q": "Ngày ký hợp đồng không được lớn hơn ngày hết hạn hợp đồng.",
  "pts": 0.5,
  "code": "ALTER TABLE HOPDONG ADD CONSTRAINT CK_HOPDONG_NgayKy\nCHECK (NgayKy <= NgayHetHan);",
  "lang": "sql",
  "note": "Ràng buộc miền giá trị trên một thuộc tính của một quan hệ → dùng CHECK, không cần trigger. Đặt tên CONSTRAINT để dễ xóa/sửa về sau. CHECK so sánh được 2 cột của cùng một dòng. “Không được lớn hơn” nghĩa là <= (bằng nhau vẫn hợp lệ).",
  "dang": "Ràng buộc CHECK",
  "barem": [
   [
    "Đặt CHECK đúng bảng, đúng cột (ALTER TABLE … ADD CONSTRAINT … CHECK)",
    0.5
   ],
   [
    "Điều kiện đúng: đủ giá trị, đúng biên (BETWEEN / IN / <=), chuỗi đúng kiểu",
    0.5
   ]
  ],
  "nguon": "2024-2025 · Đề 202, câu 2.1",
  "giaiHtml": "<details class=\"out\"><summary>Thử ràng buộc (mỗi lệnh bọc BEGIN TRAN … ROLLBACK)</summary><p class=\"muted\">Lệnh thử 1: phải <b>chạy được</b> – Thêm được (ký và hết hạn cùng ngày).</p><pre class=\"code\"><code class=\"sql\">BEGIN TRAN;\nINSERT INTO HOPDONG VALUES (&#39;HD099&#39;, &#39;C07&#39;, &#39;P09&#39;, &#39;20250101&#39;, &#39;20250101&#39;, N&#39;Đang thuê&#39;);\nSELECT MaHD, NgayKy, NgayHetHan FROM HOPDONG WHERE MaHD = &#39;HD099&#39;;\nROLLBACK;</code></pre><p class=\"muted\">Lệnh thử 2: phải <b>bị chặn</b> (báo lỗi)</p><pre class=\"code\"><code class=\"sql\">BEGIN TRAN;\nINSERT INTO HOPDONG VALUES (&#39;HD098&#39;, &#39;C07&#39;, &#39;P09&#39;, &#39;20250101&#39;, &#39;20241231&#39;, N&#39;Đang thuê&#39;);\nROLLBACK;</code></pre></details>",
  "tags": [
   "rbtv"
  ],
  "ctx": "qlpt2"
 },
 {
  "id": "qlpt2-rbtv-11",
  "kind": "tuluan",
  "q": "Tình trạng phòng trọ chỉ nhận một trong hai giá trị ‘Trống’ hoặc ‘Đã cho thuê’.",
  "pts": 0.5,
  "code": "ALTER TABLE PHONGTRO ADD CONSTRAINT CK_PHONGTRO_TinhTrangPT\nCHECK (TinhTrangPT IN (N'Trống', N'Đã cho thuê'));",
  "lang": "sql",
  "note": "Ràng buộc miền giá trị trên một thuộc tính của một quan hệ → dùng CHECK, không cần trigger. Đặt tên CONSTRAINT để dễ xóa/sửa về sau. Chuỗi tiếng Việt viết N'...'.",
  "dang": "Ràng buộc CHECK",
  "barem": [
   [
    "Đặt CHECK đúng bảng, đúng cột (ALTER TABLE … ADD CONSTRAINT … CHECK)",
    0.5
   ],
   [
    "Điều kiện đúng: đủ giá trị, đúng biên (BETWEEN / IN / <=), chuỗi đúng kiểu",
    0.5
   ]
  ],
  "nguon": "2024-2025 · Đề 202, câu 2.2",
  "giaiHtml": "<details class=\"out\"><summary>Thử ràng buộc (mỗi lệnh bọc BEGIN TRAN … ROLLBACK)</summary><p class=\"muted\">Lệnh thử 1: phải <b>chạy được</b> – Sửa được.</p><pre class=\"code\"><code class=\"sql\">BEGIN TRAN;\nUPDATE PHONGTRO SET TinhTrangPT = N&#39;Trống&#39; WHERE MaPT = &#39;P08&#39;;\nSELECT MaPT, TinhTrangPT FROM PHONGTRO WHERE MaPT = &#39;P08&#39;;\nROLLBACK;</code></pre><p class=\"muted\">Lệnh thử 2: phải <b>bị chặn</b> (báo lỗi)</p><pre class=\"code\"><code class=\"sql\">BEGIN TRAN;\nUPDATE PHONGTRO SET TinhTrangPT = N&#39;Đang sửa chữa&#39; WHERE MaPT = &#39;P08&#39;;\nROLLBACK;</code></pre></details>",
  "tags": [
   "rbtv"
  ],
  "ctx": "qlpt2"
 },
 {
  "id": "qlpt2-rbtv-12",
  "kind": "tuluan",
  "q": "Số tiền của các dịch vụ đã sử dụng (SoTienDichVu) trong phiếu tính tiền được tính bằng tổng thành tiền của các chi tiết sử dụng dịch vụ (ThanhTien) của phiếu tính tiền đó. Hãy viết trigger để tạo ràng buộc trên cho thao tác xóa một chi tiết sử dụng dịch vụ.",
  "pts": 1,
  "code": "CREATE TRIGGER trg_CTTTDV_Xoa_SoTienDichVu\nON CHITIETTTDV\nAFTER DELETE\nAS\nBEGIN\n    SET NOCOUNT ON;\n    UPDATE PHIEUTINHTIEN\n    SET SoTienDichVu = ISNULL((SELECT SUM(c.ThanhTien)\n                               FROM CHITIETTTDV c\n                               WHERE c.MaPTT = PHIEUTINHTIEN.MaPTT), 0)\n    WHERE MaPTT IN (SELECT MaPTT FROM deleted);\n    -- TongTienTT = tiền dịch vụ + tiền thuê phòng (theo mô tả lược đồ) nên cập nhật luôn\n    UPDATE PHIEUTINHTIEN\n    SET TongTienTT = SoTienDichVu + SoTienThuePT\n    WHERE MaPTT IN (SELECT MaPTT FROM deleted);\nEND;",
  "lang": "sql",
  "note": "Đây là thuộc tính tổng hợp nên trigger tự tính lại tổng cho các phiếu bị ảnh hưởng thay vì báo lỗi. Tính lại bằng SUM trên toàn bộ chi tiết (không cộng dồn từng dòng) để đúng cả khi một lệnh tác động nhiều dòng; ISNULL(…, 0) cho trường hợp phiếu không còn chi tiết nào. Với thao tác xóa, các dòng vừa xóa nằm trong bảng deleted.",
  "dang": "Trigger cập nhật thuộc tính tổng hợp",
  "barem": [
   [
    "Trigger trên đúng bảng chi tiết, đúng thao tác (inserted / deleted)",
    0.25
   ],
   [
    "Tính lại đúng giá trị (SUM / COUNT, ISNULL khi không còn chi tiết)",
    0.5
   ],
   [
    "Chỉ cập nhật các dòng cha bị ảnh hưởng",
    0.25
   ]
  ],
  "nguon": "2024-2025 · Đề 202, câu 2.3",
  "giaiHtml": "<details class=\"out\"><summary>Thử ràng buộc (mỗi lệnh bọc BEGIN TRAN … ROLLBACK)</summary><p class=\"muted\">Lệnh thử 1: phải <b>chạy được</b> – PT01: SoTienDichVu 745,000 → 645,000; TongTienTT → 5,645,000.</p><pre class=\"code\"><code class=\"sql\">BEGIN TRAN;\nDELETE FROM CHITIETTTDV WHERE MaPTT = &#39;PT01&#39; AND MaDV = &#39;DV05&#39;;\nSELECT MaPTT, SoTienDichVu, TongTienTT FROM PHIEUTINHTIEN WHERE MaPTT = &#39;PT01&#39;;\nROLLBACK;</code></pre><p class=\"muted\">Lệnh thử 2: phải <b>chạy được</b> – Phiếu không còn chi tiết: SoTienDichVu = 0 (nhờ ISNULL), TongTienTT = 5,000,000.</p><pre class=\"code\"><code class=\"sql\">BEGIN TRAN;\nDELETE FROM CHITIETTTDV WHERE MaPTT = &#39;PT03&#39;;   -- xóa hết chi tiết của phiếu\nSELECT MaPTT, CAST(SoTienDichVu AS int) AS SoTienDichVu, TongTienTT FROM PHIEUTINHTIEN WHERE MaPTT = &#39;PT03&#39;;\nROLLBACK;</code></pre></details>",
  "tags": [
   "rbtv",
   "trigger"
  ],
  "ctx": "qlpt2"
 },
 {
  "id": "qlpt2-q-1",
  "kind": "tuluan",
  "q": "Liệt kê thông tin các phòng trọ (mã, tên phòng) có giá thuê trên 5,000,000 VNĐ cùng với thông tin cư dân (mã, họ tên) đã ký hợp đồng thuê các phòng đó trong năm 2024.",
  "pts": 1,
  "code": "SELECT DISTINCT p.MaPT, p.TenPT, c.MaCD, c.HoTen\nFROM PHONGTRO p\nJOIN HOPDONG h ON h.MaPT = p.MaPT\nJOIN CUDAN c ON c.MaCD = h.MaCD\nWHERE p.GiaPT > 5000000\n  AND YEAR(h.NgayKy) = 2024;",
  "lang": "sql",
  "note": "“Trên 5,000,000” là lớn hơn hẳn (>) nên phòng giá đúng 5,000,000 không lấy. Năm ký xét trên NgayKy của hợp đồng. DISTINCT để một cư dân ký 2 hợp đồng cùng phòng trong năm không bị lặp dòng.",
  "dang": "Kết nhiều bảng",
  "barem": [
   [
    "Đủ bảng cần nối, điều kiện nối đúng khóa ngoại",
    0.5
   ],
   [
    "Điều kiện lọc đúng (năm, chuỗi, ngưỡng)",
    0.25
   ],
   [
    "Đúng cột hiển thị (+ DISTINCT nếu cần)",
    0.25
   ]
  ],
  "nguon": "2024-2025 · Đề 101, câu 3.1",
  "tags": [
   "truyvan"
  ],
  "ctx": "qlpt2"
 },
 {
  "id": "qlpt2-q-2",
  "kind": "tuluan",
  "q": "Liệt kê các dịch vụ (mã, tên dịch vụ) đã được thanh toán trong các phiếu tính tiền của cả hai tháng 11 và tháng 12 năm 2024 cho hợp đồng có mã ‘HD002’.",
  "pts": 1,
  "code": "SELECT d.MaDV, d.TenDV\nFROM DICHVU d\nJOIN CHITIETTTDV ct ON ct.MaDV = d.MaDV\nJOIN PHIEUTINHTIEN p ON p.MaPTT = ct.MaPTT\nWHERE p.MaHD = 'HD002'\n  AND p.TinhTrangTT = N'Đã thanh toán'\n  AND MONTH(p.NgayTinhTien) = 11 AND YEAR(p.NgayTinhTien) = 2024\nINTERSECT\nSELECT d.MaDV, d.TenDV\nFROM DICHVU d\nJOIN CHITIETTTDV ct ON ct.MaDV = d.MaDV\nJOIN PHIEUTINHTIEN p ON p.MaPTT = ct.MaPTT\nWHERE p.MaHD = 'HD002'\n  AND p.TinhTrangTT = N'Đã thanh toán'\n  AND MONTH(p.NgayTinhTien) = 12 AND YEAR(p.NgayTinhTien) = 2024;",
  "lang": "sql",
  "alt": [
   "SELECT d.MaDV, d.TenDV\nFROM DICHVU d\nWHERE EXISTS (SELECT 1\n              FROM CHITIETTTDV ct JOIN PHIEUTINHTIEN p ON p.MaPTT = ct.MaPTT\n              WHERE ct.MaDV = d.MaDV AND p.MaHD = 'HD002' AND p.TinhTrangTT = N'Đã thanh toán'\n                AND MONTH(p.NgayTinhTien) = 11 AND YEAR(p.NgayTinhTien) = 2024)\n  AND EXISTS (SELECT 1\n              FROM CHITIETTTDV ct JOIN PHIEUTINHTIEN p ON p.MaPTT = ct.MaPTT\n              WHERE ct.MaDV = d.MaDV AND p.MaHD = 'HD002' AND p.TinhTrangTT = N'Đã thanh toán'\n                AND MONTH(p.NgayTinhTien) = 12 AND YEAR(p.NgayTinhTien) = 2024);"
  ],
  "note": "“Cả hai tháng” = có ở tháng 11 VÀ có ở tháng 12 → giao (INTERSECT) hai tập. Không thể viết MONTH(...) = 11 AND MONTH(...) = 12 trong cùng một WHERE (một phiếu chỉ có một ngày). Nhớ lọc cả năm 2024 và tình trạng đã thanh toán.",
  "dang": "Hiệu / giao (nhưng không, cả hai)",
  "barem": [
   [
    "Tập thứ nhất đúng",
    0.5
   ],
   [
    "Tập thứ hai + phép trừ/giao đúng (NOT IN, NOT EXISTS, EXCEPT, INTERSECT)",
    0.5
   ]
  ],
  "nguon": "2024-2025 · Đề 101, câu 3.2",
  "tags": [
   "truyvan"
  ],
  "ctx": "qlpt2"
 },
 {
  "id": "qlpt2-q-3",
  "kind": "tuluan",
  "q": "Tìm thông tin các phiếu tính tiền (mã phiếu tính tiền, mã hợp đồng) trong năm 2024 và đã sử dụng tất cả các dịch vụ có đơn giá từ 150,000 VNĐ trở xuống.",
  "pts": 1,
  "code": "SELECT p.MaPTT, p.MaHD\nFROM PHIEUTINHTIEN p\nWHERE YEAR(p.NgayTinhTien) = 2024\n  AND NOT EXISTS (SELECT *\n                  FROM DICHVU d\n                  WHERE d.DonGia <= 150000\n                    AND NOT EXISTS (SELECT *\n                                    FROM CHITIETTTDV ct\n                                    WHERE ct.MaPTT = p.MaPTT\n                                      AND ct.MaDV = d.MaDV));",
  "lang": "sql",
  "alt": [
   "SELECT p.MaPTT, p.MaHD\nFROM PHIEUTINHTIEN p\nJOIN CHITIETTTDV ct ON ct.MaPTT = p.MaPTT\nJOIN DICHVU d ON d.MaDV = ct.MaDV\nWHERE YEAR(p.NgayTinhTien) = 2024 AND d.DonGia <= 150000\nGROUP BY p.MaPTT, p.MaHD\nHAVING COUNT(DISTINCT ct.MaDV) = (SELECT COUNT(*) FROM DICHVU WHERE DonGia <= 150000);"
  ],
  "note": "Phép chia: “không tồn tại dịch vụ (đơn giá ≤ 150,000) nào mà phiếu này không dùng”. “Từ 150,000 trở xuống” lấy cả 150,000 (<=).",
  "dang": "Phép chia (“tất cả”)",
  "barem": [
   [
    "Xác định đúng tập bị chia (tập “tất cả”)",
    0.25
   ],
   [
    "Hai tầng NOT EXISTS (hoặc GROUP BY + HAVING COUNT = tổng)",
    0.5
   ],
   [
    "Liên kết đúng giữa truy vấn ngoài và trong",
    0.25
   ]
  ],
  "nguon": "2024-2025 · Đề 101, câu 3.3",
  "tags": [
   "truyvan"
  ],
  "ctx": "qlpt2"
 },
 {
  "id": "qlpt2-q-4",
  "kind": "tuluan",
  "q": "Với mỗi hợp đồng, hãy cho biết số lượng phiếu tính tiền đã được thanh toán bằng phương thức ‘Chuyển khoản’ trong năm 2024. Thông tin hiển thị: Mã hợp đồng, mã cư dân, số lượng.",
  "pts": 1,
  "code": "SELECT h.MaHD, h.MaCD, COUNT(p.MaPTT) AS SoLuong\nFROM HOPDONG h\nLEFT JOIN PHIEUTINHTIEN p ON p.MaHD = h.MaHD\n                         AND p.TinhTrangTT = N'Đã thanh toán'\n                         AND p.PhuongThucTT = N'Chuyển khoản'\n                         AND YEAR(p.NgayTinhTien) = 2024\nGROUP BY h.MaHD, h.MaCD;",
  "lang": "sql",
  "alt": [
   "SELECT h.MaHD, h.MaCD,\n       (SELECT COUNT(*)\n        FROM PHIEUTINHTIEN p\n        WHERE p.MaHD = h.MaHD AND p.TinhTrangTT = N'Đã thanh toán'\n          AND p.PhuongThucTT = N'Chuyển khoản' AND YEAR(p.NgayTinhTien) = 2024) AS SoLuong\nFROM HOPDONG h;"
  ],
  "note": "“Với mỗi hợp đồng” nên dùng LEFT JOIN để hợp đồng không có phiếu nào vẫn hiện số lượng 0. Điều kiện lọc phiếu phải đặt trong ON: đặt ở WHERE sẽ loại các dòng NULL, biến LEFT JOIN thành JOIN thường. COUNT(p.MaPTT) (không phải COUNT(*)) để dòng NULL được đếm là 0. Nếu chỉ lấy hợp đồng có ít nhất 1 phiếu thì JOIN + WHERE + GROUP BY cũng thường được chấp nhận.",
  "dang": "Gom nhóm / thống kê",
  "barem": [
   [
    "Nối bảng + điều kiện lọc đúng",
    0.25
   ],
   [
    "GROUP BY đủ các cột không gộp trong SELECT",
    0.25
   ],
   [
    "Hàm gộp đúng (COUNT / SUM, có DISTINCT khi cần)",
    0.25
   ],
   [
    "Giữ được nhóm có giá trị 0 khi đề nói “với mỗi …” (LEFT JOIN)",
    0.25
   ]
  ],
  "nguon": "2024-2025 · Đề 101, câu 3.4",
  "tags": [
   "truyvan"
  ],
  "ctx": "qlpt2"
 },
 {
  "id": "qlpt2-q-5",
  "kind": "tuluan",
  "q": "Trong các cư dân có số lần ký hợp đồng nhiều nhất, tìm cư dân (mã, họ tên) có tổng số tiền đã thanh toán trong năm 2024 nhiều hơn 15,000,000 VNĐ.",
  "pts": 1,
  "code": "SELECT c.MaCD, c.HoTen\nFROM CUDAN c\nJOIN HOPDONG h ON h.MaCD = c.MaCD\nJOIN PHIEUTINHTIEN p ON p.MaHD = h.MaHD\nWHERE p.TinhTrangTT = N'Đã thanh toán'\n  AND YEAR(p.NgayTinhTien) = 2024\n  AND c.MaCD IN (SELECT MaCD\n                 FROM HOPDONG\n                 GROUP BY MaCD\n                 HAVING COUNT(*) >= ALL (SELECT COUNT(*) FROM HOPDONG GROUP BY MaCD))\nGROUP BY c.MaCD, c.HoTen\nHAVING SUM(p.TongTienTT) > 15000000;",
  "lang": "sql",
  "note": "Hai bước: (1) truy vấn con tìm các cư dân có số hợp đồng nhiều nhất (HAVING COUNT(*) >= ALL …, giữ được người hòa); (2) với các cư dân đó, cộng TongTienTT của các phiếu đã thanh toán năm 2024 qua hợp đồng của họ rồi lọc HAVING SUM(...) > 15,000,000.",
  "dang": "Nhiều/ít nhất + điều kiện tổng",
  "barem": [
   [
    "Tìm đúng nhóm nhiều / ít nhất (>= ALL / <= ALL)",
    0.5
   ],
   [
    "Tính tổng và lọc ngưỡng trên nhóm đó (HAVING SUM … hoặc truy vấn con)",
    0.5
   ]
  ],
  "nguon": "2024-2025 · Đề 101, câu 3.5",
  "tags": [
   "truyvan"
  ],
  "ctx": "qlpt2"
 },
 {
  "id": "qlpt2-q-6",
  "kind": "tuluan",
  "q": "Liệt kê thông tin các cư dân (mã, họ tên) cùng thông tin phòng trọ (mã, tên phòng) mà cư dân đó đã ký hợp đồng với trạng thái hợp đồng ‘Đã hết hạn’ trong năm 2024.",
  "pts": 1,
  "code": "SELECT DISTINCT c.MaCD, c.HoTen, p.MaPT, p.TenPT\nFROM CUDAN c\nJOIN HOPDONG h ON h.MaCD = c.MaCD\nJOIN PHONGTRO p ON p.MaPT = h.MaPT\nWHERE h.TrangThaiHD = N'Đã hết hạn'\n  AND YEAR(h.NgayKy) = 2024;",
  "lang": "sql",
  "note": "“Trong năm 2024” ở đây hiểu là ký hợp đồng trong năm 2024 (NgayKy). Nếu hiểu là hết hạn trong năm 2024 thì thay NgayKy bằng NgayHetHan (dữ liệu mẫu sẽ có thêm HD003 ký 2023, hết hạn 03/2024). Khi đi thi nên ghi chú cách hiểu của mình ngay trên câu lệnh.",
  "dang": "Kết nhiều bảng",
  "barem": [
   [
    "Đủ bảng cần nối, điều kiện nối đúng khóa ngoại",
    0.5
   ],
   [
    "Điều kiện lọc đúng (năm, chuỗi, ngưỡng)",
    0.25
   ],
   [
    "Đúng cột hiển thị (+ DISTINCT nếu cần)",
    0.25
   ]
  ],
  "nguon": "2024-2025 · Đề 102, câu 3.1",
  "tags": [
   "truyvan"
  ],
  "ctx": "qlpt2"
 },
 {
  "id": "qlpt2-q-7",
  "kind": "tuluan",
  "q": "Tìm các hợp đồng (mã hợp đồng, mã phòng trọ) đã thanh toán các phiếu tính tiền trong năm 2024 nhưng không sử dụng dịch vụ nào có chỉ số từ 5 trở lên trong những chi tiết của phiếu tính tiền đó.",
  "pts": 1,
  "code": "SELECT DISTINCT h.MaHD, h.MaPT\nFROM HOPDONG h\nJOIN PHIEUTINHTIEN p ON p.MaHD = h.MaHD\nWHERE p.TinhTrangTT = N'Đã thanh toán'\n  AND YEAR(p.NgayTinhTien) = 2024\n  AND NOT EXISTS (SELECT 1\n                  FROM PHIEUTINHTIEN p2\n                  JOIN CHITIETTTDV ct ON ct.MaPTT = p2.MaPTT\n                  WHERE p2.MaHD = h.MaHD\n                    AND p2.TinhTrangTT = N'Đã thanh toán'\n                    AND YEAR(p2.NgayTinhTien) = 2024\n                    AND ct.ChiSoDV >= 5);",
  "lang": "sql",
  "alt": [
   "SELECT h.MaHD, h.MaPT\nFROM HOPDONG h\nJOIN PHIEUTINHTIEN p ON p.MaHD = h.MaHD\nWHERE p.TinhTrangTT = N'Đã thanh toán' AND YEAR(p.NgayTinhTien) = 2024\nEXCEPT\nSELECT h.MaHD, h.MaPT\nFROM HOPDONG h\nJOIN PHIEUTINHTIEN p ON p.MaHD = h.MaHD\nJOIN CHITIETTTDV ct ON ct.MaPTT = p.MaPTT\nWHERE p.TinhTrangTT = N'Đã thanh toán' AND YEAR(p.NgayTinhTien) = 2024\n  AND ct.ChiSoDV >= 5;"
  ],
  "note": "Hiệu hai tập: hợp đồng có phiếu đã thanh toán năm 2024, trừ đi hợp đồng có chi tiết với chỉ số ≥ 5 trong chính các phiếu đó. “Từ 5 trở lên” lấy cả 5 (>=).",
  "dang": "Hiệu / giao (nhưng không, cả hai)",
  "barem": [
   [
    "Tập thứ nhất đúng",
    0.5
   ],
   [
    "Tập thứ hai + phép trừ/giao đúng (NOT IN, NOT EXISTS, EXCEPT, INTERSECT)",
    0.5
   ]
  ],
  "nguon": "2024-2025 · Đề 102, câu 3.2",
  "tags": [
   "truyvan"
  ],
  "ctx": "qlpt2"
 },
 {
  "id": "qlpt2-q-8",
  "kind": "tuluan",
  "q": "Tìm thông tin các dịch vụ (mã, tên dịch vụ) có đơn giá trên 10,000 VNĐ và có trong chi tiết của tất cả các phiếu tính tiền ngày 15/12/2024.",
  "pts": 1,
  "code": "SELECT d.MaDV, d.TenDV\nFROM DICHVU d\nWHERE d.DonGia > 10000\n  AND NOT EXISTS (SELECT *\n                  FROM PHIEUTINHTIEN p\n                  WHERE p.NgayTinhTien = '20241215'   -- yyyymmdd: không phụ thuộc SET DATEFORMAT\n                    AND NOT EXISTS (SELECT *\n                                    FROM CHITIETTTDV ct\n                                    WHERE ct.MaPTT = p.MaPTT\n                                      AND ct.MaDV = d.MaDV));",
  "lang": "sql",
  "alt": [
   "SELECT d.MaDV, d.TenDV\nFROM DICHVU d\nJOIN CHITIETTTDV ct ON ct.MaDV = d.MaDV\nJOIN PHIEUTINHTIEN p ON p.MaPTT = ct.MaPTT\nWHERE d.DonGia > 10000 AND p.NgayTinhTien = '20241215'\nGROUP BY d.MaDV, d.TenDV\nHAVING COUNT(DISTINCT p.MaPTT) = (SELECT COUNT(*) FROM PHIEUTINHTIEN\n                                  WHERE NgayTinhTien = '20241215');"
  ],
  "note": "Phép chia: tập bị chia là các phiếu ngày 15/12/2024. Ngày viết '20241215' (dạng yyyymmdd) để chạy đúng với mọi SET DATEFORMAT. Lưu ý: nếu không có phiếu nào ngày đó thì cách NOT EXISTS trả về mọi dịch vụ, còn cách đếm trả về rỗng.",
  "dang": "Phép chia (“tất cả”)",
  "barem": [
   [
    "Xác định đúng tập bị chia (tập “tất cả”)",
    0.25
   ],
   [
    "Hai tầng NOT EXISTS (hoặc GROUP BY + HAVING COUNT = tổng)",
    0.5
   ],
   [
    "Liên kết đúng giữa truy vấn ngoài và trong",
    0.25
   ]
  ],
  "nguon": "2024-2025 · Đề 102, câu 3.3",
  "tags": [
   "truyvan"
  ],
  "ctx": "qlpt2"
 },
 {
  "id": "qlpt2-q-9",
  "kind": "tuluan",
  "q": "Với mỗi hợp đồng đã hết hạn, hãy cho biết số lượng phiếu tính tiền trong năm 2024 đã được thanh toán. Thông tin hiển thị: Mã hợp đồng, mã cư dân, số lượng.",
  "pts": 1,
  "code": "SELECT h.MaHD, h.MaCD, COUNT(p.MaPTT) AS SoLuong\nFROM HOPDONG h\nLEFT JOIN PHIEUTINHTIEN p ON p.MaHD = h.MaHD\n                         AND p.TinhTrangTT = N'Đã thanh toán'\n                         AND YEAR(p.NgayTinhTien) = 2024\nWHERE h.TrangThaiHD = N'Đã hết hạn'\nGROUP BY h.MaHD, h.MaCD;",
  "lang": "sql",
  "alt": [
   "SELECT h.MaHD, h.MaCD,\n       (SELECT COUNT(*) FROM PHIEUTINHTIEN p\n        WHERE p.MaHD = h.MaHD AND p.TinhTrangTT = N'Đã thanh toán'\n          AND YEAR(p.NgayTinhTien) = 2024) AS SoLuong\nFROM HOPDONG h\nWHERE h.TrangThaiHD = N'Đã hết hạn';"
  ],
  "note": "Điều kiện trên hợp đồng (đã hết hạn) để ở WHERE; điều kiện trên phiếu để trong ON của LEFT JOIN, nhờ vậy hợp đồng không có phiếu thỏa vẫn hiện số lượng 0.",
  "dang": "Gom nhóm / thống kê",
  "barem": [
   [
    "Nối bảng + điều kiện lọc đúng",
    0.25
   ],
   [
    "GROUP BY đủ các cột không gộp trong SELECT",
    0.25
   ],
   [
    "Hàm gộp đúng (COUNT / SUM, có DISTINCT khi cần)",
    0.25
   ],
   [
    "Giữ được nhóm có giá trị 0 khi đề nói “với mỗi …” (LEFT JOIN)",
    0.25
   ]
  ],
  "nguon": "2024-2025 · Đề 102, câu 3.4",
  "tags": [
   "truyvan"
  ],
  "ctx": "qlpt2"
 },
 {
  "id": "qlpt2-q-10",
  "kind": "tuluan",
  "q": "Trong các cư dân có số lần ký hợp đồng ít nhất, tìm cư dân (mã, họ tên) có tổng số tiền đã thanh toán trong năm 2024 nhiều hơn 5,000,000 VNĐ.",
  "pts": 1,
  "code": "SELECT c.MaCD, c.HoTen\nFROM CUDAN c\nJOIN HOPDONG h ON h.MaCD = c.MaCD\nJOIN PHIEUTINHTIEN p ON p.MaHD = h.MaHD\nWHERE p.TinhTrangTT = N'Đã thanh toán'\n  AND YEAR(p.NgayTinhTien) = 2024\n  AND c.MaCD IN (SELECT MaCD\n                 FROM HOPDONG\n                 GROUP BY MaCD\n                 HAVING COUNT(*) <= ALL (SELECT COUNT(*) FROM HOPDONG GROUP BY MaCD))\nGROUP BY c.MaCD, c.HoTen\nHAVING SUM(p.TongTienTT) > 5000000;",
  "lang": "sql",
  "note": "Giống đề 101 nhưng đổi >= ALL thành <= ALL. “Ít nhất” xét trên các cư dân đã ký ít nhất một hợp đồng (GROUP BY trên HOPDONG). Cư dân ít hợp đồng nhất mà chưa thanh toán phiếu nào sẽ bị JOIN loại – không sai vì tổng của họ là 0, không thể > 5,000,000.",
  "dang": "Nhiều/ít nhất + điều kiện tổng",
  "barem": [
   [
    "Tìm đúng nhóm nhiều / ít nhất (>= ALL / <= ALL)",
    0.5
   ],
   [
    "Tính tổng và lọc ngưỡng trên nhóm đó (HAVING SUM … hoặc truy vấn con)",
    0.5
   ]
  ],
  "nguon": "2024-2025 · Đề 102, câu 3.5",
  "tags": [
   "truyvan"
  ],
  "ctx": "qlpt2"
 },
 {
  "id": "qlpt2-q-11",
  "kind": "tuluan",
  "q": "Liệt kê thông tin các phiếu tính tiền (mã phiếu tính tiền, mã hợp đồng) trong năm 2024 cùng với thông tin chi tiết của dịch vụ (chỉ số, thành tiền) đã sử dụng có tên là ‘Điện’.",
  "pts": 1,
  "code": "SELECT p.MaPTT, p.MaHD, ct.ChiSoDV, ct.ThanhTien\nFROM PHIEUTINHTIEN p\nJOIN CHITIETTTDV ct ON ct.MaPTT = p.MaPTT\nJOIN DICHVU d ON d.MaDV = ct.MaDV\nWHERE YEAR(p.NgayTinhTien) = 2024\n  AND d.TenDV = N'Điện';",
  "lang": "sql",
  "note": "Nối 3 bảng theo khóa ngoại, lọc theo tên dịch vụ (không dùng mã DV01 vì đề cho tên).",
  "dang": "Kết nhiều bảng",
  "barem": [
   [
    "Đủ bảng cần nối, điều kiện nối đúng khóa ngoại",
    0.5
   ],
   [
    "Điều kiện lọc đúng (năm, chuỗi, ngưỡng)",
    0.25
   ],
   [
    "Đúng cột hiển thị (+ DISTINCT nếu cần)",
    0.25
   ]
  ],
  "nguon": "2024-2025 · Đề 201, câu 3.1",
  "tags": [
   "truyvan"
  ],
  "ctx": "qlpt2"
 },
 {
  "id": "qlpt2-q-12",
  "kind": "tuluan",
  "q": "Tìm các phòng trọ (mã, tên phòng trọ) thuộc loại ‘Không gác xép’ được ký hợp đồng trong năm 2024 nhưng chưa có phiếu tính tiền nào có tổng tiền thanh toán lớn hơn 4,000,000 VNĐ và thanh toán bằng phương thức ‘Chuyển khoản’.",
  "pts": 1,
  "code": "SELECT DISTINCT pt.MaPT, pt.TenPT\nFROM PHONGTRO pt\nJOIN HOPDONG h ON h.MaPT = pt.MaPT\nWHERE pt.LoaiPT = N'Không gác xép'\n  AND YEAR(h.NgayKy) = 2024\n  AND NOT EXISTS (SELECT 1\n                  FROM HOPDONG h2\n                  JOIN PHIEUTINHTIEN p ON p.MaHD = h2.MaHD\n                  WHERE h2.MaPT = pt.MaPT\n                    AND p.TongTienTT > 4000000\n                    AND p.PhuongThucTT = N'Chuyển khoản');",
  "lang": "sql",
  "alt": [
   "SELECT pt.MaPT, pt.TenPT\nFROM PHONGTRO pt\nJOIN HOPDONG h ON h.MaPT = pt.MaPT\nWHERE pt.LoaiPT = N'Không gác xép' AND YEAR(h.NgayKy) = 2024\nEXCEPT\nSELECT pt.MaPT, pt.TenPT\nFROM PHONGTRO pt\nJOIN HOPDONG h ON h.MaPT = pt.MaPT\nJOIN PHIEUTINHTIEN p ON p.MaHD = h.MaHD\nWHERE p.TongTienTT > 4000000 AND p.PhuongThucTT = N'Chuyển khoản';"
  ],
  "note": "“Nhưng chưa có …” là phép hiệu: tập phòng thỏa điều kiện đầu trừ đi tập phòng đã có phiếu (> 4,000,000 và chuyển khoản). Hai điều kiện của phiếu phải cùng đúng trên một phiếu nên đặt chung trong một truy vấn con.",
  "dang": "Hiệu / giao (nhưng không, cả hai)",
  "barem": [
   [
    "Tập thứ nhất đúng",
    0.5
   ],
   [
    "Tập thứ hai + phép trừ/giao đúng (NOT IN, NOT EXISTS, EXCEPT, INTERSECT)",
    0.5
   ]
  ],
  "nguon": "2024-2025 · Đề 201, câu 3.2",
  "tags": [
   "truyvan"
  ],
  "ctx": "qlpt2"
 },
 {
  "id": "qlpt2-q-13",
  "kind": "tuluan",
  "q": "Tìm thông tin cư dân (mã, họ tên) đang ở và đã ký hợp đồng thuê tất cả các phòng trọ thuộc loại ‘Kiot’ và diện tích bằng 40 m2.",
  "pts": 1,
  "code": "SELECT c.MaCD, c.HoTen\nFROM CUDAN c\nWHERE c.TrangThaiCD = N'Đang ở'\n  AND NOT EXISTS (SELECT *\n                  FROM PHONGTRO pt\n                  WHERE pt.LoaiPT = N'Kiot' AND pt.DienTich = 40\n                    AND NOT EXISTS (SELECT *\n                                    FROM HOPDONG h\n                                    WHERE h.MaCD = c.MaCD\n                                      AND h.MaPT = pt.MaPT));",
  "lang": "sql",
  "alt": [
   "SELECT c.MaCD, c.HoTen\nFROM CUDAN c\nJOIN HOPDONG h ON h.MaCD = c.MaCD\nJOIN PHONGTRO pt ON pt.MaPT = h.MaPT\nWHERE c.TrangThaiCD = N'Đang ở' AND pt.LoaiPT = N'Kiot' AND pt.DienTich = 40\nGROUP BY c.MaCD, c.HoTen\nHAVING COUNT(DISTINCT h.MaPT) = (SELECT COUNT(*) FROM PHONGTRO\n                                 WHERE LoaiPT = N'Kiot' AND DienTich = 40);"
  ],
  "note": "Phép chia: tập bị chia là các phòng Kiot 40 m². Điều kiện “đang ở” đặt ở truy vấn ngoài cùng (trên cư dân).",
  "dang": "Phép chia (“tất cả”)",
  "barem": [
   [
    "Xác định đúng tập bị chia (tập “tất cả”)",
    0.25
   ],
   [
    "Hai tầng NOT EXISTS (hoặc GROUP BY + HAVING COUNT = tổng)",
    0.5
   ],
   [
    "Liên kết đúng giữa truy vấn ngoài và trong",
    0.25
   ]
  ],
  "nguon": "2024-2025 · Đề 201, câu 3.3",
  "tags": [
   "truyvan"
  ],
  "ctx": "qlpt2"
 },
 {
  "id": "qlpt2-q-14",
  "kind": "tuluan",
  "q": "Với mỗi cư dân đã rời đi, hãy thống kê số lượng hợp đồng có ngày ký từ năm 2022 đến năm 2024. Thông tin hiển thị: Mã cư dân, họ tên cư dân, số lượng hợp đồng.",
  "pts": 1,
  "code": "SELECT c.MaCD, c.HoTen, COUNT(h.MaHD) AS SoLuongHD\nFROM CUDAN c\nLEFT JOIN HOPDONG h ON h.MaCD = c.MaCD\n                   AND YEAR(h.NgayKy) BETWEEN 2022 AND 2024\nWHERE c.TrangThaiCD = N'Đã rời đi'\nGROUP BY c.MaCD, c.HoTen;",
  "lang": "sql",
  "alt": [
   "SELECT c.MaCD, c.HoTen,\n       (SELECT COUNT(*) FROM HOPDONG h\n        WHERE h.MaCD = c.MaCD AND YEAR(h.NgayKy) BETWEEN 2022 AND 2024) AS SoLuongHD\nFROM CUDAN c\nWHERE c.TrangThaiCD = N'Đã rời đi';"
  ],
  "note": "“Từ năm 2022 đến năm 2024” lấy cả hai năm biên. LEFT JOIN + điều kiện năm trong ON để cư dân không có hợp đồng nào trong khoảng vẫn hiện 0.",
  "dang": "Gom nhóm / thống kê",
  "barem": [
   [
    "Nối bảng + điều kiện lọc đúng",
    0.25
   ],
   [
    "GROUP BY đủ các cột không gộp trong SELECT",
    0.25
   ],
   [
    "Hàm gộp đúng (COUNT / SUM, có DISTINCT khi cần)",
    0.25
   ],
   [
    "Giữ được nhóm có giá trị 0 khi đề nói “với mỗi …” (LEFT JOIN)",
    0.25
   ]
  ],
  "nguon": "2024-2025 · Đề 201, câu 3.4",
  "tags": [
   "truyvan"
  ],
  "ctx": "qlpt2"
 },
 {
  "id": "qlpt2-q-15",
  "kind": "tuluan",
  "q": "Trong các hợp đồng có số lượng phiếu tính tiền đã thanh toán từ 2 trở lên, tìm mã hợp đồng có tổng chỉ số đã sử dụng của dịch vụ có tên là ‘Điện’ ít nhất.",
  "pts": 1,
  "code": "SELECT h.MaHD\nFROM HOPDONG h\nJOIN PHIEUTINHTIEN p ON p.MaHD = h.MaHD\nJOIN CHITIETTTDV ct ON ct.MaPTT = p.MaPTT\nJOIN DICHVU d ON d.MaDV = ct.MaDV\nWHERE d.TenDV = N'Điện'\n  AND h.MaHD IN (SELECT MaHD FROM PHIEUTINHTIEN\n                 WHERE TinhTrangTT = N'Đã thanh toán'\n                 GROUP BY MaHD HAVING COUNT(*) >= 2)\nGROUP BY h.MaHD\nHAVING SUM(ct.ChiSoDV) <= ALL (SELECT SUM(ct2.ChiSoDV)\n                               FROM PHIEUTINHTIEN p2\n                               JOIN CHITIETTTDV ct2 ON ct2.MaPTT = p2.MaPTT\n                               JOIN DICHVU d2 ON d2.MaDV = ct2.MaDV\n                               WHERE d2.TenDV = N'Điện'\n                                 AND p2.MaHD IN (SELECT MaHD FROM PHIEUTINHTIEN\n                                                 WHERE TinhTrangTT = N'Đã thanh toán'\n                                                 GROUP BY MaHD HAVING COUNT(*) >= 2)\n                               GROUP BY p2.MaHD);",
  "lang": "sql",
  "note": "Lọc trước rồi mới so: tập so sánh trong <= ALL cũng phải chỉ gồm các hợp đồng có ≥ 2 phiếu đã thanh toán, nếu không sẽ so với cả hợp đồng không đủ điều kiện và có thể ra rỗng. Hợp đồng chưa dùng điện lần nào không được xét (không có dòng ‘Điện’ để cộng).",
  "dang": "Nhiều/ít nhất + điều kiện tổng",
  "barem": [
   [
    "Tìm đúng nhóm nhiều / ít nhất (>= ALL / <= ALL)",
    0.5
   ],
   [
    "Tính tổng và lọc ngưỡng trên nhóm đó (HAVING SUM … hoặc truy vấn con)",
    0.5
   ]
  ],
  "nguon": "2024-2025 · Đề 201, câu 3.5",
  "tags": [
   "truyvan"
  ],
  "ctx": "qlpt2"
 },
 {
  "id": "qlpt2-q-16",
  "kind": "tuluan",
  "q": "Liệt kê thông tin các phòng trọ (mã, tên phòng trọ) có tình trạng ‘Đã cho thuê’ cùng thông tin phiếu tính tiền (mã phiếu tính tiền, tổng tiền thanh toán) trong năm 2024 của phòng trọ đó.",
  "pts": 1,
  "code": "SELECT pt.MaPT, pt.TenPT, p.MaPTT, p.TongTienTT\nFROM PHONGTRO pt\nJOIN HOPDONG h ON h.MaPT = pt.MaPT\nJOIN PHIEUTINHTIEN p ON p.MaHD = h.MaHD\nWHERE pt.TinhTrangPT = N'Đã cho thuê'\n  AND YEAR(p.NgayTinhTien) = 2024;",
  "lang": "sql",
  "note": "Phiếu tính tiền không nối thẳng với phòng mà qua hợp đồng: PHONGTRO → HOPDONG → PHIEUTINHTIEN.",
  "dang": "Kết nhiều bảng",
  "barem": [
   [
    "Đủ bảng cần nối, điều kiện nối đúng khóa ngoại",
    0.5
   ],
   [
    "Điều kiện lọc đúng (năm, chuỗi, ngưỡng)",
    0.25
   ],
   [
    "Đúng cột hiển thị (+ DISTINCT nếu cần)",
    0.25
   ]
  ],
  "nguon": "2024-2025 · Đề 202, câu 3.1",
  "tags": [
   "truyvan"
  ],
  "ctx": "qlpt2"
 },
 {
  "id": "qlpt2-q-17",
  "kind": "tuluan",
  "q": "Liệt kê các cư dân (mã, họ tên) đã ký hợp đồng thuê các phòng trọ có diện tích trên 20 m2 thuộc cả hai loại ‘Kiot’ và ‘Có gác xép’ trong năm 2024.",
  "pts": 1,
  "code": "SELECT c.MaCD, c.HoTen\nFROM CUDAN c\nJOIN HOPDONG h ON h.MaCD = c.MaCD\nJOIN PHONGTRO pt ON pt.MaPT = h.MaPT\nWHERE pt.DienTich > 20 AND pt.LoaiPT = N'Kiot' AND YEAR(h.NgayKy) = 2024\nINTERSECT\nSELECT c.MaCD, c.HoTen\nFROM CUDAN c\nJOIN HOPDONG h ON h.MaCD = c.MaCD\nJOIN PHONGTRO pt ON pt.MaPT = h.MaPT\nWHERE pt.DienTich > 20 AND pt.LoaiPT = N'Có gác xép' AND YEAR(h.NgayKy) = 2024;",
  "lang": "sql",
  "alt": [
   "SELECT c.MaCD, c.HoTen\nFROM CUDAN c\nWHERE c.MaCD IN (SELECT h.MaCD FROM HOPDONG h JOIN PHONGTRO pt ON pt.MaPT = h.MaPT\n                 WHERE pt.DienTich > 20 AND pt.LoaiPT = N'Kiot' AND YEAR(h.NgayKy) = 2024)\n  AND c.MaCD IN (SELECT h.MaCD FROM HOPDONG h JOIN PHONGTRO pt ON pt.MaPT = h.MaPT\n                 WHERE pt.DienTich > 20 AND pt.LoaiPT = N'Có gác xép' AND YEAR(h.NgayKy) = 2024);"
  ],
  "note": "“Thuộc cả hai loại” là phép giao: cư dân có hợp đồng thuê phòng Kiot VÀ có hợp đồng thuê phòng có gác xép. Viết LoaiPT = N'Kiot' AND LoaiPT = N'Có gác xép' trong cùng WHERE luôn rỗng vì một phòng chỉ có một loại.",
  "dang": "Hiệu / giao (nhưng không, cả hai)",
  "barem": [
   [
    "Tập thứ nhất đúng",
    0.5
   ],
   [
    "Tập thứ hai + phép trừ/giao đúng (NOT IN, NOT EXISTS, EXCEPT, INTERSECT)",
    0.5
   ]
  ],
  "nguon": "2024-2025 · Đề 202, câu 3.2",
  "tags": [
   "truyvan"
  ],
  "ctx": "qlpt2"
 },
 {
  "id": "qlpt2-q-18",
  "kind": "tuluan",
  "q": "Tìm thông tin các phiếu tính tiền (mã phiếu tính tiền, mã hợp đồng) có tổng tiền thanh toán trên 2,000,000 VNĐ, thanh toán bằng phương thức ‘Tiền mặt’ và đã sử dụng tất cả các dịch vụ có đơn giá từ 50,000 trở xuống.",
  "pts": 1,
  "code": "SELECT p.MaPTT, p.MaHD\nFROM PHIEUTINHTIEN p\nWHERE p.TongTienTT > 2000000\n  AND p.PhuongThucTT = N'Tiền mặt'\n  AND NOT EXISTS (SELECT *\n                  FROM DICHVU d\n                  WHERE d.DonGia <= 50000\n                    AND NOT EXISTS (SELECT *\n                                    FROM CHITIETTTDV ct\n                                    WHERE ct.MaPTT = p.MaPTT\n                                      AND ct.MaDV = d.MaDV));",
  "lang": "sql",
  "alt": [
   "SELECT p.MaPTT, p.MaHD\nFROM PHIEUTINHTIEN p\nJOIN CHITIETTTDV ct ON ct.MaPTT = p.MaPTT\nJOIN DICHVU d ON d.MaDV = ct.MaDV\nWHERE p.TongTienTT > 2000000 AND p.PhuongThucTT = N'Tiền mặt' AND d.DonGia <= 50000\nGROUP BY p.MaPTT, p.MaHD\nHAVING COUNT(DISTINCT ct.MaDV) = (SELECT COUNT(*) FROM DICHVU WHERE DonGia <= 50000);"
  ],
  "note": "Phép chia với điều kiện lọc thêm trên phiếu (tổng tiền, phương thức) đặt ở truy vấn ngoài cùng.",
  "dang": "Phép chia (“tất cả”)",
  "barem": [
   [
    "Xác định đúng tập bị chia (tập “tất cả”)",
    0.25
   ],
   [
    "Hai tầng NOT EXISTS (hoặc GROUP BY + HAVING COUNT = tổng)",
    0.5
   ],
   [
    "Liên kết đúng giữa truy vấn ngoài và trong",
    0.25
   ]
  ],
  "nguon": "2024-2025 · Đề 202, câu 3.3",
  "tags": [
   "truyvan"
  ],
  "ctx": "qlpt2"
 },
 {
  "id": "qlpt2-q-19",
  "kind": "tuluan",
  "q": "Với mỗi cư dân đang ở, hãy thống kê số lượng hợp đồng có trạng thái hợp đồng ‘Đã hết hạn’ và có ngày hết hạn trong năm 2024. Thông tin hiển thị: Mã cư dân, họ tên cư dân, số lượng hợp đồng.",
  "pts": 1,
  "code": "SELECT c.MaCD, c.HoTen, COUNT(h.MaHD) AS SoLuongHD\nFROM CUDAN c\nLEFT JOIN HOPDONG h ON h.MaCD = c.MaCD\n                   AND h.TrangThaiHD = N'Đã hết hạn'\n                   AND YEAR(h.NgayHetHan) = 2024\nWHERE c.TrangThaiCD = N'Đang ở'\nGROUP BY c.MaCD, c.HoTen;",
  "lang": "sql",
  "alt": [
   "SELECT c.MaCD, c.HoTen,\n       (SELECT COUNT(*) FROM HOPDONG h\n        WHERE h.MaCD = c.MaCD AND h.TrangThaiHD = N'Đã hết hạn'\n          AND YEAR(h.NgayHetHan) = 2024) AS SoLuongHD\nFROM CUDAN c\nWHERE c.TrangThaiCD = N'Đang ở';"
  ],
  "note": "Hợp đồng ‘Đã hủy’ dù hết hạn trong 2024 vẫn không tính vì đề yêu cầu trạng thái ‘Đã hết hạn’. LEFT JOIN để cư dân đang ở chưa có hợp đồng thỏa vẫn hiện 0.",
  "dang": "Gom nhóm / thống kê",
  "barem": [
   [
    "Nối bảng + điều kiện lọc đúng",
    0.25
   ],
   [
    "GROUP BY đủ các cột không gộp trong SELECT",
    0.25
   ],
   [
    "Hàm gộp đúng (COUNT / SUM, có DISTINCT khi cần)",
    0.25
   ],
   [
    "Giữ được nhóm có giá trị 0 khi đề nói “với mỗi …” (LEFT JOIN)",
    0.25
   ]
  ],
  "nguon": "2024-2025 · Đề 202, câu 3.4",
  "tags": [
   "truyvan"
  ],
  "ctx": "qlpt2"
 },
 {
  "id": "qlpt2-q-20",
  "kind": "tuluan",
  "q": "Trong các hợp đồng có tổng chỉ số đã sử dụng của dịch vụ có tên là ‘Điện’ ít nhất, tìm mã hợp đồng có số lượng phiếu tính tiền đã thanh toán từ 2 trở lên.",
  "pts": 1,
  "code": "SELECT h.MaHD\nFROM HOPDONG h\nJOIN PHIEUTINHTIEN p ON p.MaHD = h.MaHD\nWHERE p.TinhTrangTT = N'Đã thanh toán'\n  AND h.MaHD IN (SELECT p1.MaHD\n                 FROM PHIEUTINHTIEN p1\n                 JOIN CHITIETTTDV ct ON ct.MaPTT = p1.MaPTT\n                 JOIN DICHVU d ON d.MaDV = ct.MaDV\n                 WHERE d.TenDV = N'Điện'\n                 GROUP BY p1.MaHD\n                 HAVING SUM(ct.ChiSoDV) <= ALL (SELECT SUM(ct2.ChiSoDV)\n                                                FROM PHIEUTINHTIEN p2\n                                                JOIN CHITIETTTDV ct2 ON ct2.MaPTT = p2.MaPTT\n                                                JOIN DICHVU d2 ON d2.MaDV = ct2.MaDV\n                                                WHERE d2.TenDV = N'Điện'\n                                                GROUP BY p2.MaHD))\nGROUP BY h.MaHD\nHAVING COUNT(*) >= 2;",
  "lang": "sql",
  "note": "Ngược thứ tự với đề 201: tìm nhóm “ít điện nhất” trên mọi hợp đồng trước, rồi mới lọc hợp đồng có ≥ 2 phiếu đã thanh toán. Nếu nhóm ít nhất không có hợp đồng nào đủ 2 phiếu thì kết quả rỗng – đó là đúng nghĩa đề.",
  "dang": "Nhiều/ít nhất + điều kiện tổng",
  "barem": [
   [
    "Tìm đúng nhóm nhiều / ít nhất (>= ALL / <= ALL)",
    0.5
   ],
   [
    "Tính tổng và lọc ngưỡng trên nhóm đó (HAVING SUM … hoặc truy vấn con)",
    0.5
   ]
  ],
  "nguon": "2024-2025 · Đề 202, câu 3.5",
  "tags": [
   "truyvan"
  ],
  "ctx": "qlpt2"
 }
];
var KHUNG = [
 {
  "id": "lt",
  "nhanh": "lt",
  "ten": "Đề lý thuyết tự sinh",
  "time": 90,
  "cungBoiCanh": true,
  "luat": "Đề ghép tự động theo khung đề thật – chỉ để luyện tập",
  "slots": [
   {
    "id": "1.1",
    "tag": "rbtv",
    "pts": 1.5,
    "phan": "Câu 1 (7.5 điểm)"
   },
   {
    "id": "1.2a",
    "tag": "sql-a",
    "pts": 1,
    "phan": "1.2. Thực hiện các câu truy vấn sau bằng ngôn ngữ SQL"
   },
   {
    "id": "1.2b",
    "tag": "sql-b",
    "pts": 1
   },
   {
    "id": "1.2c",
    "tag": "sql-c",
    "pts": 1
   },
   {
    "id": "1.2d",
    "tag": "sql-d",
    "pts": 1
   },
   {
    "id": "1.2e",
    "tag": "sql-e",
    "pts": 1
   },
   {
    "id": "1.2f",
    "tag": "sql-f",
    "pts": 1
   },
   {
    "id": "2",
    "gen": "fd",
    "phan": "Câu 2 (2.5 điểm)",
    "asks": [
     {
      "type": "member",
      "pts": 0.75
     },
     {
      "type": "keys",
      "pts": 1
     },
     {
      "type": "nf",
      "pts": 0.75
     }
    ]
   }
  ]
 },
 {
  "id": "th",
  "nhanh": "th",
  "ten": "Đề thực hành tự sinh",
  "time": 75,
  "cungBoiCanh": true,
  "luat": "Đề ghép tự động theo khung đề thật – chỉ để luyện tập",
  "slots": [
   {
    "id": "1",
    "tag": "ddl",
    "pts": 3,
    "phan": "Câu 1 (3 điểm). Tạo cơ sở dữ liệu, khai báo khóa chính, khóa ngoại"
   },
   {
    "id": "2.1",
    "tag": "trigger",
    "pts": 1,
    "phan": "Câu 2 (2 điểm). Hiện thực các ràng buộc toàn vẹn sau:"
   },
   {
    "id": "2.2",
    "tag": "rbtv",
    "pts": 1
   },
   {
    "id": "3",
    "tag": "truyvan",
    "n": 5,
    "pts": 1,
    "phan": "Câu 3 (5 điểm). Hiện thực các câu truy vấn sau:"
   }
  ]
 }
];
if (typeof module !== 'undefined' && module.exports) module.exports = { BANK, KHUNG };
