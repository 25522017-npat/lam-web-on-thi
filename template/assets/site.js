/* Cấu hình web – SỬA cho từng môn. Định dạng đầy đủ: references/dinh-dang-du-lieu.md của skill lam-web-on-thi. */
var SITE = {
  id: '{{ID}}',              // chữ thường, số, gạch nối; tên khóa lưu tiến độ (các web cùng tên miền github.io dùng chung localStorage)
  ten: '{{TEN_WEB}}',
  mon: '{{MON}}', maMon: '{{MA_MON}}', truong: '{{TRUONG}}',
  brand: ['{{BRAND}}', 'ôn thi cuối kỳ'], // chữ đậm + chữ nhỏ ở góc trái thanh menu
  hub: '{{HUB}}',            // link trang tổng hợp các web ôn thi → nút "← Tất cả môn" trên thanh menu; để '' thì không hiện
  thangDiem: 10,             // tổng điểm mỗi đề (test kiểm đề nào cũng cộng đủ, trừ đề có tongDiem riêng)
  chuong: [],                // [{ so: 1, ten: 'Tổng quan' }, …] – trắc nghiệm và thống kê chia theo đây
  nhanh: [{ id: 'lt', ten: 'Lý thuyết' }], // nhóm đề (vd. lý thuyết / thực hành); EXAMS[].nhanh và KHUNG[].nhanh lấy id ở đây
  nav: [
    { id: 'home', label: 'Trang chủ', href: 'index.html' },
    { id: 'hoc', label: 'Học theo chương', href: 'hoc.html' },
    { id: 'dethi', label: 'Đề các năm', href: 'de-thi.html' },
    { id: 'luyentap', label: 'Luyện tập', href: 'luyen-tap.html' },
  ], // mục có items: [...] thành menu thả xuống, vd. { label: 'Thực hành', items: [{ id, label, href, note }] }
};
if (typeof module !== 'undefined' && module.exports) module.exports = { SITE };
