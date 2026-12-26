/* Cấu hình web mẫu CSDL. Định dạng: references/dinh-dang-du-lieu.md của skill lam-web-on-thi. */
var SITE = {
  id: '{{ID}}',
  ten: '{{TEN_WEB}}',
  mon: '{{MON}}', maMon: '{{MA_MON}}', truong: '{{TRUONG}}',
  brand: ['{{BRAND}}', 'ôn thi cuối kỳ'],
  hub: '{{HUB}}',
  thangDiem: 10,
  chuong: [
    { so: 1, ten: 'Tổng quan CSDL' }, { so: 2, ten: 'Mô hình quan hệ' }, { so: 3, ten: 'Đại số quan hệ' },
    { so: 4, ten: 'SQL' }, { so: 5, ten: 'Ràng buộc toàn vẹn' }, { so: 6, ten: 'Phụ thuộc hàm, dạng chuẩn' },
  ],
  nhanh: [{ id: 'lt', ten: 'Lý thuyết' }, { id: 'th', ten: 'Thực hành' }],
  nav: [
    { id: 'home', label: 'Trang chủ', href: 'index.html' },
    { id: 'hoc', label: 'Học theo chương', href: 'hoc.html' },
    { id: 'dethi', label: 'Đề các năm', href: 'de-thi.html' },
    { id: 'luyentap', label: 'Luyện tập', href: 'luyen-tap.html' },
  ],
};
if (typeof module !== 'undefined' && module.exports) module.exports = { SITE };
