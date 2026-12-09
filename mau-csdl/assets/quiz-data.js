/* Dữ liệu mẫu CSDL (IT004 – UIT), chuyển từ web ôn thi CSDL cuối kỳ: https://25522017-npat.github.io/ON-TAP-CSDL-THUC-HANH-CK1/ */
var QUIZ = [
 {
  "id": "c1-001",
  "ch": 1,
  "topic": "Tổng quan CSDL",
  "q": "Khuyết điểm chính của cách tổ chức “hệ thống tập tin” (mỗi ứng dụng một tập tin riêng) là gì?",
  "opts": [
   "Không lưu được dữ liệu dạng số",
   "Dữ liệu trùng lắp, dư thừa và thiếu tính nhất quán",
   "Không đáp ứng kịp thời cho từng bộ phận",
   "Triển khai ứng dụng chậm"
  ],
  "a": 1,
  "ex": "Slide liệt kê ưu điểm của hệ thống tập tin là triển khai nhanh, đáp ứng kịp thời; khuyết điểm là trùng lắp – dư thừa (lãng phí), thiếu nhất quán, khó chia sẻ.",
  "src": "slide Ch1 tr. 8"
 },
 {
  "id": "c1-002",
  "ch": 1,
  "topic": "Tổng quan CSDL",
  "q": "Theo định nghĩa, CSDL là hệ thống các thông tin có cấu trúc, lưu trên thiết bị lưu trữ nhằm…",
  "opts": [
   "lưu dữ liệu tạm thời trong bộ nhớ RAM",
   "thay thế hoàn toàn cho hệ điều hành",
   "thỏa mãn yêu cầu khai thác thông tin đồng thời của nhiều người dùng hay nhiều chương trình ứng dụng",
   "phục vụ riêng cho một chương trình ứng dụng duy nhất"
  ],
  "a": 2,
  "ex": "Điểm cốt lõi của CSDL là dùng chung: nhiều người, nhiều ứng dụng khai thác đồng thời với các mục đích khác nhau.",
  "src": "slide Ch1 tr. 11"
 },
 {
  "id": "c1-003",
  "ch": 1,
  "topic": "Tổng quan CSDL",
  "q": "Đâu là ưu điểm của cách tiếp cận CSDL?",
  "opts": [
   "Giảm trùng lắp thông tin xuống mức thấp nhất, đảm bảo nhất quán và toàn vẹn",
   "Không cần quan tâm bảo mật vì dữ liệu tập trung",
   "Không bao giờ xảy ra tranh chấp dữ liệu",
   "Mỗi ứng dụng giữ một bản dữ liệu riêng"
  ],
  "a": 0,
  "ex": "Ưu điểm (tr. 12): giảm trùng lắp, nhất quán – toàn vẹn, truy xuất nhiều cách, chia sẻ cho nhiều người. Bảo mật và tranh chấp lại là những vấn đề phải giải quyết (tr. 13).",
  "src": "slide Ch1 tr. 12"
 },
 {
  "id": "c1-004",
  "ch": 1,
  "topic": "Tổng quan CSDL",
  "q": "Vấn đề nào là vấn đề mà một CSDL dùng chung phải giải quyết?",
  "opts": [
   "Không lưu được dữ liệu có cấu trúc",
   "Không có ngôn ngữ để truy vấn",
   "Dữ liệu không thể chia sẻ cho nhiều người",
   "Tranh chấp dữ liệu khi nhiều người cùng truy xuất"
  ],
  "a": 3,
  "ex": "Tr. 13: tính chủ quyền dữ liệu, bảo mật – quyền khai thác, tranh chấp dữ liệu, đảm bảo dữ liệu khi có sự cố.",
  "src": "slide Ch1 tr. 13"
 },
 {
  "id": "c2-001",
  "ch": 2,
  "topic": "Mô hình quan hệ",
  "q": "Mô hình dữ liệu quan hệ do ai đưa ra và vào năm nào?",
  "opts": [
   "ANSI, năm 1986",
   "E. F. Codd, năm 1986",
   "Chen, năm 1976",
   "E. F. Codd, năm 1970"
  ],
  "a": 3,
  "ex": "Codd đưa ra mô hình quan hệ năm 1970, dựa trên lý thuyết tập hợp; là nền của các DBMS thương mại (Oracle, DB2, SQL Server…).",
  "src": "slide Ch2 tr. 3"
 },
 {
  "id": "c2-002",
  "ch": 2,
  "topic": "Mô hình quan hệ",
  "q": "Bộ (tuple) của quan hệ còn được gọi là",
  "opts": [
   "Miền giá trị (domain)",
   "Lược đồ quan hệ",
   "Mẫu tin (record) – một dòng của bảng",
   "Thuộc tính (attribute) – một cột"
  ],
  "a": 2,
  "ex": "Quan hệ là một bảng: cột là thuộc tính, mỗi dòng là một bộ.",
  "src": "slide Ch2 tr. 8"
 },
 {
  "id": "c2-003",
  "ch": 2,
  "topic": "Mô hình quan hệ",
  "q": "Thể hiện (instance) của quan hệ R là",
  "opts": [
   "Tập các bộ giá trị của R tại một thời điểm nhất định",
   "Tập thuộc tính của R",
   "Tên của quan hệ R",
   "Quy tắc mô tả ý nghĩa của R"
  ],
  "a": 0,
  "ex": "Ký hiệu TR. Dữ liệu thay đổi theo thời gian nên mỗi thời điểm có một thể hiện.",
  "src": "slide Ch2 tr. 9"
 },
 {
  "id": "c2-004",
  "ch": 2,
  "topic": "Mô hình quan hệ",
  "q": "Tân từ (ký hiệu ||R||) là",
  "opts": [
   "Tập giá trị mà một thuộc tính được phép nhận",
   "Khóa chính của quan hệ",
   "Một bộ đặc biệt của quan hệ",
   "Quy tắc dùng để mô tả ý nghĩa của một quan hệ"
  ],
  "a": 3,
  "ex": "Ví dụ ||THI||: mỗi học viên được thi một môn nhiều lần, mỗi lần lưu học viên nào, môn gì, lần mấy, điểm bao nhiêu.",
  "src": "slide Ch2 tr. 10"
 },
 {
  "id": "c3-001",
  "ch": 3,
  "topic": "Đại số quan hệ",
  "q": "Phép nào KHÔNG thuộc 5 phép toán cơ bản của đại số quan hệ?",
  "opts": [
   "Phép chọn (σ)",
   "Phép kết (join)",
   "Phép tích Descartes (×)",
   "Phép trừ (−)"
  ],
  "a": 1,
  "ex": "5 phép cơ bản: chọn, chiếu, tích Descartes, trừ, hợp. Giao, kết, chia được suy ra từ 5 phép này.",
  "src": "slide Ch3 tr. 4"
 },
 {
  "id": "c3-002",
  "ch": 3,
  "topic": "Đại số quan hệ",
  "q": "Kết quả của phép chọn σP(R) có đặc điểm gì?",
  "opts": [
   "Cùng danh sách thuộc tính với R, số bộ ≤ số bộ của R",
   "Cùng số bộ với R, ít thuộc tính hơn R",
   "Luôn có nhiều bộ hơn R",
   "Có thể chứa các bộ trùng nhau"
  ],
  "a": 0,
  "ex": "Phép chọn lấy các dòng thỏa điều kiện, không đổi cột. Phép chọn có tính giao hoán.",
  "src": "slide Ch3 tr. 8"
 },
 {
  "id": "c3-003",
  "ch": 3,
  "topic": "Đại số quan hệ",
  "q": "Phép chiếu π dùng để",
  "opts": [
   "Ghép hai quan hệ theo điều kiện",
   "Lấy các bộ thỏa điều kiện",
   "Đổi tên quan hệ",
   "Lấy một vài thuộc tính (cột) của quan hệ"
  ],
  "a": 3,
  "ex": "πA1,…,Ak(R) hoặc R[A1,…,Ak].",
  "src": "slide Ch3 tr. 11"
 },
 {
  "id": "c3-004",
  "ch": 3,
  "topic": "Đại số quan hệ",
  "q": "R có 3 bộ, 2 thuộc tính; S có 4 bộ, 3 thuộc tính. R × S có",
  "opts": [
   "6 thuộc tính và 12 bộ",
   "5 thuộc tính và 7 bộ",
   "5 thuộc tính và 12 bộ",
   "6 thuộc tính và 7 bộ"
  ],
  "a": 2,
  "ex": "Tích Descartes: (n + m) thuộc tính, u × v bộ (mỗi bộ R ghép với mọi bộ S).",
  "src": "slide Ch3 tr. 17"
 },
 {
  "id": "c4-001",
  "ch": 4,
  "topic": "SQL: DDL",
  "q": "Các lệnh CREATE, ALTER, DROP thuộc nhóm ngôn ngữ nào?",
  "opts": [
   "DCL – quản lý quyền",
   "Ngôn ngữ truy vấn (SELECT)",
   "DML – thao tác dữ liệu",
   "DDL – định nghĩa dữ liệu"
  ],
  "a": 3,
  "ex": "DDL định nghĩa cấu trúc: bảng, mối quan hệ, ràng buộc.",
  "src": "slide Ch4 tr. 5"
 },
 {
  "id": "c4-002",
  "ch": 4,
  "topic": "SQL: DML",
  "q": "Các lệnh INSERT, UPDATE, DELETE thuộc nhóm ngôn ngữ nào?",
  "opts": [
   "DCL – quản lý quyền",
   "Ngôn ngữ đánh dấu (markup)",
   "DML – thao tác dữ liệu",
   "DDL – định nghĩa dữ liệu"
  ],
  "a": 2,
  "ex": "DML cho phép thêm, xóa, sửa dữ liệu của bảng.",
  "src": "slide Ch4 tr. 25"
 },
 {
  "id": "c4-003",
  "ch": 4,
  "topic": "SQL: DDL",
  "q": "Thêm cột GHI_CHU varchar(20) vào bảng KHACHHANG (SQL Server):",
  "opts": [
   "ALTER TABLE KHACHHANG ADD GHI_CHU varchar(20)",
   "UPDATE KHACHHANG ADD GHI_CHU varchar(20)",
   "ALTER TABLE KHACHHANG ALTER COLUMN GHI_CHU varchar(20)",
   "INSERT INTO KHACHHANG (GHI_CHU varchar(20))"
  ],
  "a": 0,
  "ex": "Sửa cấu trúc bảng dùng ALTER TABLE … ADD. ALTER COLUMN dùng để đổi kiểu của cột đã có.",
  "src": "slide Ch4 tr. 16"
 },
 {
  "id": "c4-004",
  "ch": 4,
  "topic": "SQL: DDL",
  "q": "Đổi kiểu cột Ghi_chu thành varchar(50) trong SQL Server:",
  "opts": [
   "UPDATE KHACHHANG SET Ghi_chu = varchar(50)",
   "ALTER TABLE KHACHHANG MODIFY Ghi_chu varchar(50)",
   "ALTER TABLE KHACHHANG ADD Ghi_chu varchar(50)",
   "ALTER TABLE KHACHHANG ALTER COLUMN Ghi_chu varchar(50)"
  ],
  "a": 3,
  "ex": "MODIFY là cú pháp của Oracle/MySQL, không dùng trong SQL Server. Không phải kiểu nào cũng đổi được.",
  "src": "slide Ch4 tr. 17"
 },
 {
  "id": "c5-001",
  "ch": 5,
  "topic": "RBTV: khái niệm",
  "q": "Mục tiêu của ràng buộc toàn vẹn (RBTV) là",
  "opts": [
   "Bảo đảm dữ liệu nhất quán và luôn biểu diễn đúng ngữ nghĩa thực tế",
   "Mã hóa dữ liệu để bảo mật",
   "Giảm dung lượng lưu trữ",
   "Tăng tốc độ truy vấn"
  ],
  "a": 0,
  "ex": "RBTV là điều kiện mà mọi thể hiện của CSDL phải thỏa ở mọi thời điểm.",
  "src": "slide Ch5 tr. 4"
 },
 {
  "id": "c5-002",
  "ch": 5,
  "topic": "RBTV: khái niệm",
  "q": "Ba đặc trưng của một RBTV là",
  "opts": [
   "Ngôn ngữ tự nhiên, ngôn ngữ hình thức, SQL",
   "Bối cảnh, thao tác, trigger",
   "Nội dung, bối cảnh, bảng tầm ảnh hưởng",
   "Nội dung, khóa chính, khóa ngoại"
  ],
  "a": 2,
  "ex": "Đề thi thường yêu cầu đủ cả 3 phần cho mỗi RBTV.",
  "src": "slide Ch5 tr. 6"
 },
 {
  "id": "c5-003",
  "ch": 5,
  "topic": "RBTV: khái niệm",
  "q": "Phát biểu RBTV bằng ngôn ngữ hình thức có đặc điểm",
  "opts": [
   "Chỉ dùng được trong SQL Server",
   "Dễ hiểu nhưng thiếu chặt chẽ",
   "Không cần chỉ rõ quan hệ",
   "Cô đọng, chặt chẽ nhưng đôi lúc khó hiểu"
  ],
  "a": 3,
  "ex": "Ngôn ngữ tự nhiên thì ngược lại: dễ hiểu nhưng thiếu chặt chẽ.",
  "src": "slide Ch5 tr. 7"
 },
 {
  "id": "c5-004",
  "ch": 5,
  "topic": "RBTV: khái niệm",
  "q": "Bối cảnh của một RBTV là",
  "opts": [
   "Các thuộc tính xuất hiện trong RBTV",
   "Những quan hệ có khả năng bị vi phạm RBTV khi thêm, xóa, sửa",
   "Chỉ quan hệ chứa khóa chính",
   "Mọi quan hệ trong CSDL"
  ],
  "a": 1,
  "ex": "Ví dụ “lương nhân viên không vượt lương trưởng phòng” có bối cảnh NHANVIEN, PHONGBAN.",
  "src": "slide Ch5 tr. 10"
 },
 {
  "id": "c6-001",
  "ch": 6,
  "topic": "Bất thường dữ liệu",
  "q": "Sửa tên một sinh viên ở một bộ của THI nhưng các bộ khác vẫn còn tên cũ. Đây là",
  "opts": [
   "Bất thường khi sửa (update anomaly)",
   "Bất thường khi thêm (insertion anomaly)",
   "Bất thường khi xóa (deletion anomaly)",
   "Vi phạm ràng buộc khóa chính"
  ],
  "a": 0,
  "ex": "Hậu quả của dư thừa dữ liệu: cùng thông tin lưu nhiều chỗ.",
  "src": "slide Ch6 tr. 4"
 },
 {
  "id": "c6-002",
  "ch": 6,
  "topic": "Bất thường dữ liệu",
  "q": "Sinh viên mới chưa thi môn nào thì không thêm được vào THI (vì thiếu mã môn trong khóa). Đây là",
  "opts": [
   "Bất thường khi xóa (deletion anomaly)",
   "Bất thường khi thêm (insertion anomaly)",
   "Bất thường khi sửa (update anomaly)",
   "Dư thừa dữ liệu"
  ],
  "a": 1,
  "ex": "Khóa (MASV, MAMH) không được null nên không thêm được bộ chỉ có thông tin sinh viên.",
  "src": "slide Ch6 tr. 5"
 },
 {
  "id": "c6-003",
  "ch": 6,
  "topic": "Bất thường dữ liệu",
  "q": "Xóa bộ “sv01 thi môn HDT” làm mất luôn thông tin môn HDT. Đây là",
  "opts": [
   "Bất thường khi thêm (insertion anomaly)",
   "Bất thường khi sửa (update anomaly)",
   "Bất thường khi xóa (deletion anomaly)",
   "Vi phạm ràng buộc tham chiếu"
  ],
  "a": 2,
  "ex": "Cách khắc phục: tách THI thành SINHVIEN, MONHOC, THI (chuẩn hóa).",
  "src": "slide Ch6 tr. 6"
 },
 {
  "id": "c6-004",
  "ch": 6,
  "topic": "PTH & Armstrong",
  "q": "X → Y (X xác định hàm Y) nghĩa là với mọi 2 bộ r1, r2",
  "opts": [
   "r1[Y] = r2[Y] ⇒ r1[X] = r2[X]",
   "r1[X] ≠ r2[X] ⇒ r1[Y] ≠ r2[Y]",
   "r1[X] = r2[Y]",
   "r1[X] = r2[X] ⇒ r1[Y] = r2[Y]"
  ],
  "a": 3,
  "ex": "Mỗi giá trị của X chỉ tương ứng một giá trị của Y. X là vế trái, Y là vế phải.",
  "src": "slide Ch6 tr. 10"
 }
];
if (typeof module !== 'undefined' && module.exports) module.exports = { QUIZ };
