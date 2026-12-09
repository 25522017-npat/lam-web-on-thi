/* Ngân hàng câu + khung đề cho "Gen đề mới". Định dạng đầy đủ: references/dinh-dang-du-lieu.md của skill.
   BANK: câu giống câu trong EXAMS, thêm id (duy nhất), tags: ['nhãn dạng'], ctx?: khóa BOI_CANH, nguon?: 'Đề 2023 câu 2' | bỏ trống = câu tự soạn.
         Lấy nguyên câu đề thật: { ref: 'examId/partId', tags: [...] }.
   KHUNG: [{ id: 'lt', nhanh: 'lt', ten: 'Đề lý thuyết tự sinh', time: 90, cungBoiCanh?: true, luat?, head?,
     slots: [{ id: '1', tag: 'nhãn', n?: 1, pts?: 1, phan?: 'Câu 1 (3 điểm)' } | { id: '2', gen: '<dạng mô-đun>', … }] }]
   cungBoiCanh: mọi câu của đề cùng 1 ctx (vd. cùng lược đồ CSDL). Điểm các ô phải cộng đủ SITE.thangDiem. */
var BANK = [];
var KHUNG = [];
if (typeof module !== 'undefined' && module.exports) module.exports = { BANK, KHUNG };
