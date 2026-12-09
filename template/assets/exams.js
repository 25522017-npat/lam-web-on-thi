/* Đề các năm + lời giải (trang Đề các năm, Thi thử). Định dạng đầy đủ: references/dinh-dang-du-lieu.md của skill.
   BOI_CANH: phần đề dùng chung cho nhiều câu (lược đồ CSDL, đoạn văn, sơ đồ mạch…): { key: { ten, html } }.
   EXAMS: [{ id: 'lt-2425-1', nhanh: 'lt', ten: 'Lý thuyết 2024–25 · Đề 1', ma: '2024–25 Đề 1', time: 90, head?, luat?, ctx?, ghiChu?: [],
     parts: [câu] }]
   Câu: { id: '1', kind: 'mcq' | 'so' | 'tuluan' | <dạng của mô-đun>, q (chép nguyên văn đề) | qHtml, pts, phan?: 'Câu 1 (3 điểm)', … }
     mcq:    opts: [...], a: 0, note?
     so:     dap: 2.5 | '2,5' | ['x = 2', 'x=2'], sai?: 0.01 (sai số cho phép), donVi?: 'ns'
     tuluan: code?: '…', lang?: 'sql' | 'cpp' | …, alt?: [cách viết khác], giaiHtml?: '<p>…</p>', note?, dang?, barem?: [['Ý đạt', phần điểm 0–1], …] (cộng đủ 1) */
var BOI_CANH = {};
var EXAMS = [];
if (typeof module !== 'undefined' && module.exports) module.exports = { BOI_CANH, EXAMS };
