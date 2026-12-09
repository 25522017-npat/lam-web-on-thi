/* Dữ liệu mẫu CSDL (IT004 – UIT), chuyển từ web ôn thi CSDL cuối kỳ: https://25522017-npat.github.io/ON-TAP-CSDL-THUC-HANH-CK1/ */
var BOI_CANH = {
 "datve": {
  "ten": "Quản lý đặt vé máy bay nội địa",
  "html": "<p>Cho lược đồ CSDL “Quản lý đặt vé máy bay nội địa của một hãng hàng không” như sau:</p><p><b>SANBAY</b> (<u>MaSB</u>, TenSB, ThanhPho)<br><i>Tân từ:</i> Lưu trữ các thông tin về các sân bay. Mỗi sân bay có MaSB là mã định danh IATA duy nhất trên toàn cầu. TenSB là tên của sân bay. ThanhPho lưu trữ thông tin thành phố mà sân bay tọa lạc.</p><p><b>CHUYENBAY</b> (<u>SoHieuCB</u>, SBDi, SBDen, SoGioBay, TTKhaiThac)<br><i>Tân từ:</i> Lưu trữ thông tin về các chuyến bay. SoHieuCB là số hiệu duy nhất cho mỗi chuyến bay. SBDi và SBDen là mã sân bay đi và sân bay đến, để xác định điểm đi và điểm đến, điểm đi và điểm đến phải khác nhau. SoGioBay thể hiện số giờ bay của chuyến bay. TTKhaiThac là trạng thái khai thác trong tuần của chuyến bay, có thể là “Hằng ngày”, “246”, “357”, “CN”, hoặc “Ngừng khai thác”.</p><p><b>LICHBAY</b> (<u>MaLB</u>, SoHieuCB, GioDi, GioDen, LoaiMB, SLVeKT, TTLichBay)<br><i>Tân từ:</i> Lưu trữ thông tin về lịch bay thực tế của từng chuyến bay. MaLB là mã định danh duy nhất cho mỗi lịch bay. SoHieuCB lưu số hiệu chuyến bay của lịch bay. Trong một ngày, mỗi số hiệu chuyến bay có tối đa một lịch bay. GioDi và GioDen ghi nhận thời gian khởi hành và thời gian đến của lịch bay (thời gian bao gồm: ngày, tháng, năm, giờ, phút, giây). LoaiMB ghi nhận loại máy bay khai thác lịch bay. SLVeKT là số lượng vé khai thác tối đa có thể bán của lịch bay, SLVeKT phải lớn hơn 0. TTLichBay thể hiện tình trạng của lịch bay, có thể là “Chờ cất cánh”, “Đã cất cánh”, “Hoàn thành” hoặc “Hủy lịch bay”.</p><p><b>LOAIVE</b> (<u>MaLV</u>, MaLB, HangGhe, GiaVe, SLVeToiDa)<br><i>Tân từ:</i> Lưu trữ thông tin về các loại vé phát hành cho từng lịch bay. MaLV là mã định danh duy nhất cho mỗi loại vé. MaLB lưu thông tin mã lịch bay của loại vé. HangGhe ghi nhận hạng ghế “Phổ thông”, “Phổ thông tiết kiệm” hoặc “Thương gia”. GiaVe là giá vé mở bán của loại vé. SLVeToiDa là số lượng vé tối đa có thể bán của loại vé, SLVeToiDa phải lớn hơn hoặc bằng 0.</p><p><b>THANHVIEN</b> (<u>MaTV</u>, TenTV, HoTV, GioiTinh, NgaySinh, Email, SoDT, GiayToTT)<br><i>Tân từ:</i> Lưu trữ thông tin cá nhân của khách hàng thành viên. Mỗi khách hàng thành viên được định danh duy nhất bởi MaTV. TenTV, HoTV, GioiTinh, NgaySinh, Email, SoDT lưu thông tin tên, họ, giới tính, ngày sinh, địa chỉ email và số điện thoại của khách hàng thành viên. GiayToTT là thông tin giấy tờ tùy thân của khách hàng thành viên, có thể là số căn cước công dân hoặc số hộ chiếu.</p><p><b>DATVE</b> (<u>MaDV</u>, MaLB, MaTV, ThoiGianDV, SLVe, TongTienTT, TTDatVe)<br><i>Tân từ:</i> Lưu trữ thông tin các lượt đặt vé của khách hàng thành viên. Mỗi lượt đặt vé có một mã MaDV duy nhất để phân biệt. MaLB giúp xác định lịch bay mà lượt đặt vé này thuộc về. MaTV lưu thông tin mã khách hàng thành viên đã đặt vé. ThoiGianDV ghi nhận thời gian đặt vé (bao gồm: ngày, tháng, năm, giờ, phút, giây). SLVe lưu số lượng vé mà khách hàng đã đặt, được tính bằng số lượng các chi tiết đặt vé của mã đặt vé đó. TongTienTT lưu tổng số tiền thanh toán thực tế của lượt đặt vé. TTDatVe thể hiện tình trạng của lượt đặt vé, có thể là “Đã thanh toán” hoặc “Chưa thanh toán” hoặc “Hủy”.</p><p><b>CTDV</b> (<u>MaCTDV</u>, MaDV, TenHK, HoHK, GioiTinh, NgaySinh, MaLV, GiaVeTT)<br><i>Tân từ:</i> Lưu trữ thông tin chi tiết đặt vé. Mỗi lượt đặt vé có thể có nhiều chi tiết đặt vé, mỗi chi tiết đặt vé lưu lại các thông tin vé của hành khách trong lượt đặt vé đó. Mỗi chi tiết đặt vé có một mã định danh duy nhất MaCTDV. MaDV là mã đặt vé mà chi tiết đặt vé này thuộc về. TenHK, HoHK, GioiTinh, NgaySinh là thông tin tên, họ, giới tính và ngày sinh của hành khách. MaLV ghi nhận mã loại vé của chi tiết đặt vé. GiaVeTT thể hiện giá vé thực tế của chi tiết đặt vé khi thanh toán. Lưu ý: Mỗi chi tiết của lượt đặt vé chỉ được đặt một trong các loại vé của lịch bay mà lượt đặt vé đó đã đặt.</p>"
 },
 "benhvien": {
  "ten": "Quản lý hồ sơ bệnh án điện tử công dân",
  "html": "<p>Cho lược đồ cơ sở dữ liệu “Quản lý hồ sơ bệnh án điện tử công dân” có cấu trúc như sau:</p><p><b>BENHNHAN</b> (<u>MABN</u>, HOTEN, NGSINH, CMND, DIACHI, DOITUONG, SLPT)<br><i>Tân từ:</i> Quan hệ BENHNHAN lưu trữ thông tin của một bệnh nhân, bao gồm: họ tên (HOTEN), ngày sinh (NGSINH), số chứng minh nhân dân/căn cước công dân/hộ chiếu (CMND), địa chỉ (DIACHI), đối tượng (DOITUONG), số lần phẫu thuật (SLPT). Mỗi bệnh nhân được cấp một mã số (MABN).</p><p><b>KHAMBENH</b> (<u>MAKB</u>, MABN, BENH, BENHKT, BATDAU, KETTHUC, KETLUAN, TAIKHAM)<br><i>Tân từ:</i> Quan hệ KHAMBENH chứa các thông tin của việc khám bệnh, bao gồm: mã khám bệnh (MAKB), mã bệnh nhân được khám bệnh (MABN), bệnh chính (BENH), bệnh kèm theo (BENHKT), thời gian bắt đầu việc khám bệnh (BATDAU), thời gian kết thúc việc khám bệnh (KETTHUC), kết luận của bác sĩ (KETLUAN) và ngày hẹn tái khám nếu có (TAIKHAM).</p><p><b>PHAUTHUAT</b> (<u>MAPT</u>, MAKB, BOPHANPT, LOAIPT, KETQUA)<br><i>Tân từ:</i> Quan hệ PHAUTHUAT chứa các thông tin sự kiện phẫu thuật, bao gồm: mã phẫu thuật (MAPT), mã khám bệnh mà bác sĩ kết luận chỉ định phẫu thuật (MAKB), bộ phận cơ thể cần phẫu thuật (BOPHANPT), loại phẫu thuật (LOAIPT) và kết quả ca phẫu thuật (KETQUA).</p><p><b>BACSI</b> (<u>MABS</u>, HOTEN, NAMSINH, CHUYENMON, KHOA, BENHVIEN)<br><i>Tân từ:</i> Quan hệ BACSI lưu trữ thông tin các bác sĩ, bao gồm: mã bác sĩ (MABS), họ tên (HOTEN), năm sinh (NAMSINH), chuyên môn (CHUYENMON), khoa (KHOA) và bệnh viện đang công tác (BENHVIEN).</p><p><b>PHUTRACH</b> (<u>MABS</u>, <u>MAKB</u>, BATDAUPT, KETTHUCPT)<br><i>Tân từ:</i> Quan hệ PHUTRACH lưu trữ thông tin phụ trách khám bệnh của mỗi bác sĩ, bao gồm: mã bác sĩ phụ trách (MABS), mã khám bệnh (MAKB), thời điểm bắt đầu phụ trách (BATDAUPT), thời điểm kết thúc (KETTHUCPT).</p><p class=\"muted\">Ghi chú: Các thuộc tính gạch dưới là các thuộc tính khóa chính.</p>"
 },
 "qlpt": {
  "ten": "Quản lý cho thuê phòng trọ",
  "html": "<p>Cho lược đồ cơ sở dữ liệu “Quản lý cho thuê phòng trọ” như sau:</p><div class=\"tbl-scroll\"><table class=\"schema\"><tr><th>Quan hệ</th><th>Thuộc tính</th><th>Kiểu dữ liệu</th><th>Diễn giải</th></tr><tr><td class=\"rel\" rowspan=\"5\"><b>PHONGTRO</b></td><td class=\"pk\">MaPT</td><td>char(5)</td><td>Mã phòng trọ</td></tr><tr><td>TenPT</td><td>nvarchar(50)</td><td>Tên phòng trọ</td></tr><tr><td>DienTich</td><td>float</td><td>Diện tích phòng trọ (m²)</td></tr><tr><td>GiaPT</td><td>money</td><td>Giá thuê phòng trọ (VNĐ)</td></tr><tr><td>TinhTrangPT</td><td>nvarchar(20)</td><td>Tình trạng phòng trọ (Trống, Đã cho thuê)</td></tr><tr><td class=\"rel\" rowspan=\"7\"><b>CUDAN</b></td><td class=\"pk\">MaCD</td><td>char(5)</td><td>Mã cư dân</td></tr><tr><td>HoTen</td><td>nvarchar(50)</td><td>Họ tên cư dân</td></tr><tr><td>CCCD</td><td>nvarchar(12)</td><td>Số căn cước công dân</td></tr><tr><td>DiaChi</td><td>nvarchar(100)</td><td>Địa chỉ thường trú của cư dân</td></tr><tr><td>SoDT</td><td>varchar(15)</td><td>Số điện thoại liên lạc</td></tr><tr><td>NgayThue</td><td>smalldatetime</td><td>Ngày bắt đầu thuê phòng</td></tr><tr><td>TrangThaiCD</td><td>nvarchar(15)</td><td>Trạng thái cư dân (Đang ở, Đã rời đi)</td></tr><tr><td class=\"rel\" rowspan=\"6\"><b>HOPDONG</b></td><td class=\"pk\">MaHD</td><td>char(5)</td><td>Mã hợp đồng</td></tr><tr><td>MaCD</td><td>char(5)</td><td>Mã cư dân đại diện ký hợp đồng</td></tr><tr><td>MaPT</td><td>char(5)</td><td>Mã phòng trọ</td></tr><tr><td>NgayKy</td><td>smalldatetime</td><td>Ngày ký hợp đồng</td></tr><tr><td>NgayHetHan</td><td>smalldatetime</td><td>Ngày hết hạn hợp đồng</td></tr><tr><td>TrangThaiHD</td><td>nvarchar(20)</td><td>Trạng thái hợp đồng (Đang thuê, Đã hết hạn, Đã hủy)</td></tr><tr><td class=\"rel\" rowspan=\"3\"><b>DICHVU</b></td><td class=\"pk\">MaDV</td><td>char(5)</td><td>Mã dịch vụ</td></tr><tr><td>TenDV</td><td>nvarchar(50)</td><td>Tên dịch vụ (Điện, Nước, Internet,...)</td></tr><tr><td>DonGia</td><td>money</td><td>Đơn giá dịch vụ (VNĐ)</td></tr><tr><td class=\"rel\" rowspan=\"8\"><b>PHIEUTINHTIEN</b></td><td class=\"pk\">MaPTT</td><td>char(5)</td><td>Mã phiếu tính tiền</td></tr><tr><td>MaHD</td><td>char(5)</td><td>Mã hợp đồng</td></tr><tr><td>SoTienDichVu</td><td>money</td><td>Số tiền của các dịch vụ đã sử dụng (VNĐ)</td></tr><tr><td>SoTienThuePT</td><td>money</td><td>Số tiền thuê phòng (VNĐ)</td></tr><tr><td>TongTienTT</td><td>money</td><td>Tổng tiền thanh toán = Số tiền của các dịch vụ đã sử dụng + số tiền thuê phòng</td></tr><tr><td>NgayTinhTien</td><td>smalldatetime</td><td>Ngày tính tiền</td></tr><tr><td>TinhTrangTT</td><td>nvarchar(20)</td><td>Tình trạng thanh toán (Chưa thanh toán, Đã thanh toán)</td></tr><tr><td>PhuongThucTT</td><td>nvarchar(20)</td><td>Phương thức thanh toán (Chuyển khoản, Tiền mặt)</td></tr><tr><td class=\"rel\" rowspan=\"4\"><b>CHITIETTTDV</b></td><td class=\"pk\">MaPTT</td><td>char(5)</td><td>Mã phiếu tính tiền</td></tr><tr><td class=\"pk\">MADV</td><td>char(5)</td><td>Mã dịch vụ đã sử dụng</td></tr><tr><td>ChiSoDV</td><td>float</td><td>Chỉ số dịch vụ đã sử dụng</td></tr><tr><td>ThanhTien</td><td>money</td><td>Số tiền của dịch vụ đã sử dụng</td></tr></table></div>"
 },
 "qlpt2": {
  "ten": "Quản lý cho thuê phòng trọ",
  "html": "<p>Cho lược đồ cơ sở dữ liệu “Quản lý cho thuê phòng trọ” như sau:</p><div class=\"tbl-scroll\"><table class=\"schema\"><tr><th>Quan hệ</th><th>Thuộc tính</th><th>Kiểu dữ liệu</th><th>Diễn giải</th></tr><tr><td class=\"rel\" rowspan=\"6\"><b>PHONGTRO</b></td><td class=\"pk\">MaPT</td><td>char(5)</td><td>Mã phòng trọ</td></tr><tr><td>TenPT</td><td>nvarchar(50)</td><td>Tên phòng trọ</td></tr><tr><td>DienTich</td><td>float</td><td>Diện tích phòng trọ (m²)</td></tr><tr><td>LoaiPT</td><td>nvarchar(15)</td><td>Loại phòng trọ (Kiot, có gác xép, không gác xép)</td></tr><tr><td>GiaPT</td><td>money</td><td>Giá thuê phòng trọ (VNĐ)</td></tr><tr><td>TinhTrangPT</td><td>nvarchar(20)</td><td>Tình trạng phòng trọ (Trống, Đã cho thuê)</td></tr><tr><td class=\"rel\" rowspan=\"7\"><b>CUDAN</b></td><td class=\"pk\">MaCD</td><td>char(5)</td><td>Mã cư dân</td></tr><tr><td>HoTen</td><td>nvarchar(50)</td><td>Họ tên cư dân</td></tr><tr><td>CCCD</td><td>nvarchar(12)</td><td>Số căn cước công dân</td></tr><tr><td>DiaChi</td><td>nvarchar(100)</td><td>Địa chỉ thường trú của cư dân</td></tr><tr><td>SoDT</td><td>varchar(15)</td><td>Số điện thoại liên lạc</td></tr><tr><td>NgayThue</td><td>smalldatetime</td><td>Ngày bắt đầu thuê phòng</td></tr><tr><td>TrangThaiCD</td><td>nvarchar(15)</td><td>Trạng thái cư dân (Đang ở, Đã rời đi)</td></tr><tr><td class=\"rel\" rowspan=\"6\"><b>HOPDONG</b></td><td class=\"pk\">MaHD</td><td>char(5)</td><td>Mã hợp đồng</td></tr><tr><td>MaCD</td><td>char(5)</td><td>Mã cư dân đại diện ký hợp đồng</td></tr><tr><td>MaPT</td><td>char(5)</td><td>Mã phòng trọ</td></tr><tr><td>NgayKy</td><td>smalldatetime</td><td>Ngày ký hợp đồng</td></tr><tr><td>NgayHetHan</td><td>smalldatetime</td><td>Ngày hết hạn hợp đồng</td></tr><tr><td>TrangThaiHD</td><td>nvarchar(20)</td><td>Trạng thái hợp đồng (Đang thuê, Đã hết hạn, Đã hủy)</td></tr><tr><td class=\"rel\" rowspan=\"3\"><b>DICHVU</b></td><td class=\"pk\">MaDV</td><td>char(5)</td><td>Mã dịch vụ</td></tr><tr><td>TenDV</td><td>nvarchar(50)</td><td>Tên dịch vụ (Điện, Nước, Internet,...)</td></tr><tr><td>DonGia</td><td>money</td><td>Đơn giá dịch vụ (VNĐ)</td></tr><tr><td class=\"rel\" rowspan=\"8\"><b>PHIEUTINHTIEN</b></td><td class=\"pk\">MaPTT</td><td>char(5)</td><td>Mã phiếu tính tiền</td></tr><tr><td>MaHD</td><td>char(5)</td><td>Mã hợp đồng</td></tr><tr><td>SoTienDichVu</td><td>money</td><td>Số tiền của các dịch vụ đã sử dụng (VNĐ)</td></tr><tr><td>SoTienThuePT</td><td>money</td><td>Số tiền thuê phòng (VNĐ)</td></tr><tr><td>TongTienTT</td><td>money</td><td>Tổng tiền thanh toán = Số tiền của các dịch vụ đã sử dụng + số tiền thuê phòng</td></tr><tr><td>NgayTinhTien</td><td>smalldatetime</td><td>Ngày tính tiền</td></tr><tr><td>TinhTrangTT</td><td>nvarchar(20)</td><td>Tình trạng thanh toán (Chưa thanh toán, Đã thanh toán)</td></tr><tr><td>PhuongThucTT</td><td>nvarchar(20)</td><td>Phương thức thanh toán (Chuyển khoản, Tiền mặt)</td></tr><tr><td class=\"rel\" rowspan=\"4\"><b>CHITIETTTDV</b></td><td class=\"pk\">MaPTT</td><td>char(5)</td><td>Mã phiếu tính tiền</td></tr><tr><td class=\"pk\">MADV</td><td>char(5)</td><td>Mã dịch vụ đã sử dụng</td></tr><tr><td>ChiSoDV</td><td>float</td><td>Chỉ số dịch vụ đã sử dụng</td></tr><tr><td>ThanhTien</td><td>money</td><td>Số tiền của dịch vụ đã sử dụng</td></tr></table></div>"
 }
};
var EXAMS = [
 {
  "id": "lt-2425-1",
  "nhanh": "lt",
  "ten": "Lý thuyết 2024–25 · Đề 1",
  "ma": "LT 2024–25 Đề 1",
  "time": 90,
  "ctx": "datve",
  "parts": [
   {
    "id": "1.1",
    "kind": "tuluan",
    "q": "Hãy phát biểu chặt chẽ ràng buộc toàn vẹn sau (bao gồm: bối cảnh, nội dung, bảng tầm ảnh hưởng):\nSố lượng vé khai thác tối đa của mỗi lịch bay phải lớn hơn hoặc bằng tổng số lượng vé tối đa có thể bán của những loại vé thuộc lịch bay đó.",
    "qHtml": "Hãy phát biểu chặt chẽ ràng buộc toàn vẹn sau (bao gồm: bối cảnh, nội dung, bảng tầm ảnh hưởng):<p class=\"rb-stmt\">Số lượng vé khai thác tối đa của mỗi lịch bay phải lớn hơn hoặc bằng tổng số lượng vé tối đa có thể bán của những loại vé thuộc lịch bay đó.</p><p class=\"muted\">Lưu ý: Giá trị của thuộc tính khóa chính không sửa được.</p>",
    "pts": 1.5,
    "giaiHtml": "<div class=\"blk-h\">Bối cảnh</div><p>LICHBAY, LOAIVE</p><div class=\"blk-h\">Nội dung</div><div class=\"trace\">∀lb ∈ LICHBAY:\n   lb.SLVeKT ≥ Σ(lv ∈ LOAIVE : lv.MaLB = lb.MaLB)(lv.SLVeToiDa)</div><div class=\"blk-h\">Bảng tầm ảnh hưởng</div><table class=\"mini\"><tr><th></th><th>Thêm</th><th>Xóa</th><th>Sửa</th></tr><tr><td><b>LICHBAY</b></td><td>−</td><td>−</td><td>+(SLVeKT)</td></tr><tr><td><b>LOAIVE</b></td><td>+</td><td>−</td><td>+(MaLB, SLVeToiDa)</td></tr></table><div class=\"giai\"><b>Giải thích.</b><ul><li>Thêm LICHBAY là “−”: lịch bay mới chưa có loại vé nào (tổng = 0) và theo tân từ SLVeKT &gt; 0.</li><li>Xóa LOAIVE chỉ làm tổng nhỏ đi nên “−”.</li><li>Khóa chính (MaLB, MaLV) không được sửa.</li></ul></div>",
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
    "phan": "Câu 1 (7.5 điểm)"
   },
   {
    "id": "1.2a",
    "kind": "tuluan",
    "q": "Liệt kê các mã lịch bay, số hiệu chuyến bay, số giờ bay và trạng thái lịch bay của các chuyến bay có trạng thái khai thác trong tuần là “Hằng ngày”. Sắp xếp kết quả trả về theo số giờ bay tăng dần.",
    "pts": 1,
    "code": "SELECT LB.MaLB, LB.SoHieuCB, CB.SoGioBay, LB.TTLichBay\nFROM LICHBAY LB JOIN CHUYENBAY CB ON LB.SoHieuCB = CB.SoHieuCB\nWHERE CB.TTKhaiThac = N'Hằng ngày'\nORDER BY CB.SoGioBay ASC;",
    "lang": "sql",
    "note": "Số giờ bay và trạng thái khai thác nằm ở CHUYENBAY, mã và trạng thái lịch bay nằm ở LICHBAY.",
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
    "phan": "1.2. Thực hiện các câu truy vấn sau bằng ngôn ngữ SQL"
   },
   {
    "id": "1.2b",
    "kind": "tuluan",
    "q": "Liệt kê số hiệu chuyến bay, mã sân bay đi, mã sân bay đến của những chuyến bay xuất phát từ sân bay có tên “Tân Sơn Nhất” và có giờ khởi hành là 10:30:00 ngày 20/12/2024.",
    "pts": 1,
    "code": "SELECT CB.SoHieuCB, CB.SBDi, CB.SBDen\nFROM CHUYENBAY CB JOIN SANBAY SB ON CB.SBDi = SB.MaSB\n     JOIN LICHBAY LB ON CB.SoHieuCB = LB.SoHieuCB\nWHERE SB.TenSB = N'Tân Sơn Nhất' AND LB.GioDi = '2024-12-20 10:30:00';",
    "lang": "sql",
    "note": "Tên sân bay ở SANBAY (nối qua SBDi – sân bay đi), giờ khởi hành ở LICHBAY (GioDi) nên nối 3 bảng. So sánh thời điểm ghi đủ 'yyyy-mm-dd hh:mi:ss'.",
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
    ]
   },
   {
    "id": "1.2c",
    "kind": "tuluan",
    "q": "Cho biết mã đặt vé, mã lịch bay, mã khách hàng thành viên của các lượt đặt vé có tình trạng “Đã thanh toán”, và đồng thời đặt cả 2 loại vé có hạng ghế “Thương gia” và “Phổ thông” trong năm 2024.",
    "pts": 1,
    "code": "SELECT DV.MaDV, DV.MaLB, DV.MaTV\nFROM DATVE DV\nWHERE DV.TTDatVe = N'Đã thanh toán' AND YEAR(DV.ThoiGianDV) = 2024\n  AND EXISTS (SELECT * FROM CTDV CT JOIN LOAIVE LV ON CT.MaLV = LV.MaLV\n              WHERE CT.MaDV = DV.MaDV AND LV.HangGhe = N'Thương gia')\n  AND EXISTS (SELECT * FROM CTDV CT JOIN LOAIVE LV ON CT.MaLV = LV.MaLV\n              WHERE CT.MaDV = DV.MaDV AND LV.HangGhe = N'Phổ thông');",
    "lang": "sql",
    "alt": [
     "SELECT DV.MaDV, DV.MaLB, DV.MaTV\nFROM DATVE DV JOIN CTDV CT ON DV.MaDV = CT.MaDV JOIN LOAIVE LV ON CT.MaLV = LV.MaLV\nWHERE DV.TTDatVe = N'Đã thanh toán' AND YEAR(DV.ThoiGianDV) = 2024 AND LV.HangGhe = N'Thương gia'\nINTERSECT\nSELECT DV.MaDV, DV.MaLB, DV.MaTV\nFROM DATVE DV JOIN CTDV CT ON DV.MaDV = CT.MaDV JOIN LOAIVE LV ON CT.MaLV = LV.MaLV\nWHERE DV.TTDatVe = N'Đã thanh toán' AND YEAR(DV.ThoiGianDV) = 2024 AND LV.HangGhe = N'Phổ thông';"
    ],
    "note": "“Đặt cả 2 hạng” xét trên cùng một lượt đặt vé: dùng 2 EXISTS hoặc INTERSECT theo MaDV. Hạng ghế ở LOAIVE nên phải đi CTDV → LOAIVE.",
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
    ]
   },
   {
    "id": "1.2d",
    "kind": "tuluan",
    "q": "Trong các lịch bay có số hiệu chuyến bay “VN121”, thống kê số lượng các chi tiết đặt vé của từng loại vé đã được đặt trong năm 2024. Thông tin hiển thị: Mã loại vé, hạng ghế, số lượng.",
    "pts": 1,
    "code": "SELECT LV.MaLV, LV.HangGhe, COUNT(CT.MaCTDV) AS SoLuong\nFROM LICHBAY LB JOIN LOAIVE LV ON LB.MaLB = LV.MaLB\n     JOIN CTDV CT ON LV.MaLV = CT.MaLV\n     JOIN DATVE DV ON CT.MaDV = DV.MaDV\nWHERE LB.SoHieuCB = 'VN121' AND YEAR(DV.ThoiGianDV) = 2024\nGROUP BY LV.MaLV, LV.HangGhe;",
    "lang": "sql",
    "note": "“Đặt trong năm 2024” xét thời gian đặt vé (DATVE.ThoiGianDV), nên phải nối DATVE dù không hiện cột nào của nó. Dữ liệu mẫu có vé đặt cuối 2024 cho lịch bay năm 2025 (vẫn tính) và vé đặt 2025 (không tính).",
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
    ]
   },
   {
    "id": "1.2e",
    "kind": "tuluan",
    "q": "Tìm mã và tên của khách hàng thành viên đã thanh toán đặt vé và đã đặt tất cả các loại vé của lịch bay có mã “VN101-080125” trong lần đặt vé đó.",
    "pts": 1,
    "code": "SELECT DISTINCT TV.MaTV, TV.TenTV\nFROM THANHVIEN TV JOIN DATVE DV ON TV.MaTV = DV.MaTV\nWHERE DV.TTDatVe = N'Đã thanh toán' AND DV.MaLB = 'VN101-080125'\n  AND NOT EXISTS (\n    SELECT * FROM LOAIVE LV\n    WHERE LV.MaLB = 'VN101-080125'\n      AND NOT EXISTS (SELECT * FROM CTDV CT\n                      WHERE CT.MaDV = DV.MaDV AND CT.MaLV = LV.MaLV));",
    "lang": "sql",
    "alt": [
     "SELECT DISTINCT TV.MaTV, TV.TenTV\nFROM THANHVIEN TV JOIN DATVE DV ON TV.MaTV = DV.MaTV\nWHERE DV.TTDatVe = N'Đã thanh toán' AND DV.MaLB = 'VN101-080125'\n  AND (SELECT COUNT(DISTINCT CT.MaLV) FROM CTDV CT JOIN LOAIVE LV ON CT.MaLV = LV.MaLV\n       WHERE CT.MaDV = DV.MaDV AND LV.MaLB = 'VN101-080125')\n    = (SELECT COUNT(*) FROM LOAIVE WHERE MaLB = 'VN101-080125');"
    ],
    "note": "Phép chia xét theo từng lượt đặt (DV.MaDV), không theo khách: khách đặt đủ loại qua 2 lần đặt khác nhau thì không tính. Lượt đặt chưa thanh toán cũng không tính.",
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
    ]
   },
   {
    "id": "1.2f",
    "kind": "tuluan",
    "q": "Trong các chuyến bay khởi hành từ sân bay có mã “SGN” trong năm 2025, tìm các lịch bay đã được đặt hết vé. Thông tin hiển thị: Số hiệu chuyến bay, mã lịch bay, thời gian khởi hành.",
    "pts": 1,
    "code": "SELECT LB.SoHieuCB, LB.MaLB, LB.GioDi\nFROM LICHBAY LB JOIN CHUYENBAY CB ON LB.SoHieuCB = CB.SoHieuCB\nWHERE CB.SBDi = 'SGN' AND YEAR(LB.GioDi) = 2025\n  AND LB.SLVeKT <= (SELECT COUNT(*) FROM DATVE DV JOIN CTDV CT ON DV.MaDV = CT.MaDV\n                    WHERE DV.MaLB = LB.MaLB);",
    "lang": "sql",
    "alt": [
     "SELECT LB.SoHieuCB, LB.MaLB, LB.GioDi\nFROM LICHBAY LB JOIN CHUYENBAY CB ON LB.SoHieuCB = CB.SoHieuCB\n     JOIN DATVE DV ON LB.MaLB = DV.MaLB\nWHERE CB.SBDi = 'SGN' AND YEAR(LB.GioDi) = 2025\nGROUP BY LB.SoHieuCB, LB.MaLB, LB.GioDi, LB.SLVeKT\nHAVING SUM(DV.SLVe) >= LB.SLVeKT;"
    ],
    "note": "“Đặt hết vé”: số vé đã đặt (số chi tiết đặt vé, cũng chính là tổng SLVe) bằng SLVeKT. Ở cách 2, muốn dùng LB.SLVeKT trong HAVING thì phải đưa nó vào GROUP BY. Nếu cần bỏ các lượt đặt đã “Hủy” thì thêm DV.TTDatVe <> N'Hủy'.",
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
    ]
   },
   {
    "id": "2",
    "kind": "fd",
    "U": "ABCDEGHI",
    "F": [
     [
      "B",
      "E"
     ],
     [
      "BD",
      "IG"
     ],
     [
      "GE",
      "CH"
     ],
     [
      "DE",
      "BC"
     ],
     [
      "G",
      "A"
     ]
    ],
    "q": "Cho lược đồ quan hệ R (U, F) trong đó U là tập thuộc tính và F là tập phụ thuộc hàm:\nU = {A, B, C, D, E, G, H, I}\nF = {f1: B → E, f2: BD → IG, f3: GE → CH, f4: DE → BC, f5: G → A}",
    "asks": [
     {
      "id": "2.1",
      "type": "member",
      "X": "BG",
      "Y": "AI",
      "pts": 0.75,
      "q": "Phụ thuộc hàm BG → AI có là phụ thuộc hàm thành viên của F không? Giải thích."
     },
     {
      "id": "2.2",
      "type": "keys",
      "pts": 0.75,
      "q": "Tìm tất cả các khóa của lược đồ quan hệ trên. Giải thích"
     },
     {
      "id": "2.3",
      "type": "nf",
      "pts": 1,
      "q": "Xác định dạng chuẩn cao nhất của lược đồ quan hệ trên. Giải thích."
     }
    ],
    "phan": "Câu 2 (2.5 điểm)"
   }
  ]
 },
 {
  "id": "th-2425-101",
  "nhanh": "th",
  "ten": "Thực hành 2024–25 · Đề 101",
  "ma": "TH 2024–25 Đề 101",
  "time": 75,
  "head": "Đề thi thực hành · Học kỳ 1 – Năm học 2024-2025 · Thời gian làm bài: 75 phút",
  "luat": "Sinh viên không được sử dụng tài liệu – Nộp lại đề sau khi thi",
  "ctx": "qlpt",
  "ghiChu": [
   "Sinh viên thực hiện các yêu cầu sau bằng ngôn ngữ SQL:"
  ],
  "parts": [
   {
    "id": "1",
    "kind": "tuluan",
    "q": "Tạo cơ sở dữ liệu tên “QLPT” bao gồm các quan hệ như bảng thuộc tính trên. Khai báo khóa chính, khóa ngoại.",
    "pts": 3,
    "code": "CREATE DATABASE QLPT;\nGO\nUSE QLPT;\nGO\nCREATE TABLE PHONGTRO (\n    MaPT        char(5) PRIMARY KEY,\n    TenPT       nvarchar(50),\n    DienTich    float,\n    GiaPT       money,\n    TinhTrangPT nvarchar(20)\n);\nCREATE TABLE CUDAN (\n    MaCD        char(5) PRIMARY KEY,\n    HoTen       nvarchar(50),\n    CCCD        nvarchar(12),\n    DiaChi      nvarchar(100),\n    SoDT        varchar(15),\n    NgayThue    smalldatetime,\n    TrangThaiCD nvarchar(15)\n);\nCREATE TABLE HOPDONG (\n    MaHD        char(5) PRIMARY KEY,\n    MaCD        char(5),\n    MaPT        char(5),\n    NgayKy      smalldatetime,\n    NgayHetHan  smalldatetime,\n    TrangThaiHD nvarchar(20),\n    FOREIGN KEY (MaCD) REFERENCES CUDAN(MaCD),\n    FOREIGN KEY (MaPT) REFERENCES PHONGTRO(MaPT)\n);\nCREATE TABLE DICHVU (\n    MaDV   char(5) PRIMARY KEY,\n    TenDV  nvarchar(50),\n    DonGia money\n);\nCREATE TABLE PHIEUTINHTIEN (\n    MaPTT        char(5) PRIMARY KEY,\n    MaHD         char(5),\n    SoTienDichVu money,\n    SoTienThuePT money,\n    TongTienTT   money,\n    NgayTinhTien smalldatetime,\n    TinhTrangTT  nvarchar(20),\n    PhuongThucTT nvarchar(20),\n    FOREIGN KEY (MaHD) REFERENCES HOPDONG(MaHD)\n);\nCREATE TABLE CHITIETTTDV (\n    MaPTT     char(5),\n    MADV      char(5),   -- đề viết hoa MADV; SQL Server không phân biệt hoa thường tên cột\n    ChiSoDV   float,\n    ThanhTien money,\n    PRIMARY KEY (MaPTT, MADV),\n    FOREIGN KEY (MaPTT) REFERENCES PHIEUTINHTIEN(MaPTT),\n    FOREIGN KEY (MADV) REFERENCES DICHVU(MaDV)\n);",
    "lang": "sql",
    "note": "Tạo bảng cha trước rồi mới tới bảng con (bảng có khóa ngoại), nếu không lệnh REFERENCES sẽ báo lỗi vì bảng được tham chiếu chưa có. Khóa chính gồm nhiều cột phải khai báo ở mức bảng: PRIMARY KEY (cột1, cột2). Kiểu dữ liệu chép đúng theo bảng mô tả của đề. CHITIETTTDV có khóa chính gồm 2 cột (MaPTT, MADV); đề in hoa “MADV” – SQL Server không phân biệt hoa thường tên cột nên các câu sau viết MaDV vẫn chạy.",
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
    "phan": "Câu 1 (3 điểm)"
   },
   {
    "id": "2.1",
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
    "giaiHtml": "<details class=\"out\"><summary>Thử ràng buộc (mỗi lệnh bọc BEGIN TRAN … ROLLBACK)</summary><p class=\"muted\">Lệnh thử 1: phải <b>chạy được</b> – Thêm được (50 m² nằm trong khoảng).</p><pre class=\"code\"><code class=\"sql\">BEGIN TRAN;\nINSERT INTO PHONGTRO (MaPT, TenPT, DienTich, GiaPT, TinhTrangPT)\nVALUES (&#39;P99&#39;, N&#39;Phòng thử&#39;, 50, 3000000, N&#39;Trống&#39;);\nSELECT MaPT, DienTich FROM PHONGTRO WHERE MaPT = &#39;P99&#39;;\nROLLBACK;</code></pre><p class=\"muted\">Lệnh thử 2: phải <b>bị chặn</b> (báo lỗi)</p><pre class=\"code\"><code class=\"sql\">BEGIN TRAN;\nINSERT INTO PHONGTRO (MaPT, TenPT, DienTich, GiaPT, TinhTrangPT)\nVALUES (&#39;P98&#39;, N&#39;Phòng thử&#39;, 55, 3000000, N&#39;Trống&#39;);\nROLLBACK;</code></pre></details>",
    "phan": "Câu 2 (2 điểm). Hiện thực các ràng buộc toàn vẹn sau:"
   },
   {
    "id": "2.2",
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
    "giaiHtml": "<details class=\"out\"><summary>Thử ràng buộc (mỗi lệnh bọc BEGIN TRAN … ROLLBACK)</summary><p class=\"muted\">Lệnh thử 1: phải <b>chạy được</b> – Sửa được.</p><pre class=\"code\"><code class=\"sql\">BEGIN TRAN;\nUPDATE PHIEUTINHTIEN SET TinhTrangTT = N&#39;Đã thanh toán&#39; WHERE MaPTT = &#39;PT03&#39;;\nSELECT MaPTT, TinhTrangTT FROM PHIEUTINHTIEN WHERE MaPTT = &#39;PT03&#39;;\nROLLBACK;</code></pre><p class=\"muted\">Lệnh thử 2: phải <b>bị chặn</b> (báo lỗi)</p><pre class=\"code\"><code class=\"sql\">BEGIN TRAN;\nUPDATE PHIEUTINHTIEN SET TinhTrangTT = N&#39;Đang xử lý&#39; WHERE MaPTT = &#39;PT03&#39;;\nROLLBACK;</code></pre></details>"
   },
   {
    "id": "2.3",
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
    "giaiHtml": "<details class=\"out\"><summary>Thử ràng buộc (mỗi lệnh bọc BEGIN TRAN … ROLLBACK)</summary><p class=\"muted\">Lệnh thử 1: phải <b>chạy được</b> – Thêm được (ThanhTien đúng bằng 35,000).</p><pre class=\"code\"><code class=\"sql\">BEGIN TRAN;\nINSERT INTO CHITIETTTDV VALUES (&#39;PT03&#39;, &#39;DV01&#39;, 10, 35000);   -- 10 * 3,500 = 35,000\nSELECT MaPTT, MaDV, ThanhTien FROM CHITIETTTDV WHERE MaPTT = &#39;PT03&#39; AND MaDV = &#39;DV01&#39;;\nROLLBACK;</code></pre><p class=\"muted\">Lệnh thử 2: phải <b>bị chặn</b> (báo lỗi)</p><pre class=\"code\"><code class=\"sql\">BEGIN TRAN;\nINSERT INTO CHITIETTTDV VALUES (&#39;PT03&#39;, &#39;DV02&#39;, 2, 1000);    -- đúng phải là 2 * 15,000 = 30,000\nROLLBACK;</code></pre></details>"
   },
   {
    "id": "3.1",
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
    "phan": "Câu 3 (5 điểm). Hiện thực các câu truy vấn sau:"
   },
   {
    "id": "3.2",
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
    ]
   },
   {
    "id": "3.3",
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
    ]
   },
   {
    "id": "3.4",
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
    ]
   },
   {
    "id": "3.5",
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
    ]
   }
  ]
 }
];
if (typeof module !== 'undefined' && module.exports) module.exports = { BOI_CANH, EXAMS };
