/* Câu trắc nghiệm theo chương (trang Luyện tập → Trắc nghiệm).
   Mỗi câu: { id: 'c1-001', ch: 1, topic: 'Khái niệm', q: 'Câu hỏi', opts: ['…', '…', '…', '…'], a: 0, ex: 'Giải thích vì sao đúng / sai', src: 'slide Ch1 tr. 12' }
   - a là vị trí đáp án đúng trong opts (0 = A); rải đều vị trí đáp án, phương án nhiễu phải sai thật.
   - ch phải có trong SITE.chuong; src ghi nguồn để người học mở tài liệu gốc đối chiếu. */
var QUIZ = [];
if (typeof module !== 'undefined' && module.exports) module.exports = { QUIZ };
