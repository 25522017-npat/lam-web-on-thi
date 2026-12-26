// Tạo web ôn thi mới từ bộ khung của skill.
//   node tao-web.mjs <thư mục mới> --ten "Ôn thi KTMT cuối kỳ" --mon "Kiến trúc máy tính" --id ktmt-ck [--ma-mon IT006] [--truong "…"] [--brand KTMT]
//   node tao-web.mjs <thư mục mới> --mau csdl          (web mẫu CSDL đầy đủ dữ liệu + mô-đun phụ thuộc hàm; các tham số khác tùy chọn)
//   [--hub https://<tên>.github.io/on-thi/]           (link trang tổng hợp các web ôn thi: hiện nút "← Tất cả môn" trên thanh menu)
// Thư mục đích phải chưa có hoặc trống, để không ghi đè web đang có.
import fs from 'node:fs';
import path from 'node:path';

const SKILL = path.resolve(import.meta.dirname, '..');
const args = process.argv.slice(2);
const opt = k => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : undefined; };
const dest = args.find((a, i) => !a.startsWith('--') && !(args[i - 1] || '').startsWith('--'));
const MAU = {
  csdl: { ten: 'Ôn thi CSDL cuối kỳ', mon: 'Cơ sở dữ liệu', 'ma-mon': 'IT004', truong: 'Trường ĐH Công nghệ Thông tin – ĐHQG-HCM', id: 'csdl-ck', brand: 'CSDL',
    scripts: ['fd.js', 'fd-ui.js', 'mod-csdl.js'] },
};
const mau = opt('mau');
const die = m => { console.error(m); process.exit(1); };
if (!dest) die('Cách dùng: node tao-web.mjs <thư mục mới> --ten "…" --mon "…" --id ten-ngan [--ma-mon …] [--truong …] [--brand …] [--mau csdl] [--hub https://…]');
if (mau && !MAU[mau]) die(`Không có mẫu '${mau}'. Mẫu có sẵn: ${Object.keys(MAU).join(', ')}`);
const val = k => opt(k) ?? (mau ? MAU[mau][k] : undefined);
for (const k of ['ten', 'mon', 'id']) if (!val(k)) die(`Thiếu --${k}`);
if (!/^[a-z0-9-]+$/.test(val('id'))) die('--id chỉ gồm chữ thường không dấu, số, gạch nối (vd. ktmt-ck)');
if (val('hub') && !/^https?:\/\/\S+$/.test(val('hub'))) die('--hub phải là link đầy đủ, vd. https://ten.github.io/on-thi/');

const D = path.resolve(dest);
if (fs.existsSync(D) && fs.readdirSync(D).length) die(`Thư mục ${D} đã có file – chọn thư mục mới hoặc trống để không ghi đè.`);
fs.cpSync(path.join(SKILL, 'template'), D, { recursive: true });
if (mau) {
  fs.cpSync(path.join(SKILL, 'mau-' + mau, 'assets'), path.join(D, 'assets'), { recursive: true });
  fs.copyFileSync(path.join(SKILL, 'mau-' + mau, 'hoc.html'), path.join(D, 'hoc.html'));
}

const TOKENS = { DONG_MON: [val('ma-mon'), val('mon'), val('truong')].filter(Boolean).join(' · '), TEN_WEB: val('ten'), MON: val('mon'), MA_MON: val('ma-mon') || '', TRUONG: val('truong') || '', ID: val('id'), BRAND: val('brand') || val('ma-mon') || val('mon'), HUB: val('hub') || '' };
const scripts = '<!-- MO-DUN: script mô-đun môn (assets/mod-*.js) đặt ở đây, trước on-thi.js -->' +
  (mau ? MAU[mau].scripts.map(s => `\n<script src="assets/${s}"></script>`).join('') : '');
const walk = dir => fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]);
for (const f of walk(D).filter(f => /\.(html|js|md)$/.test(f))) {
  const s = fs.readFileSync(f, 'utf8');
  const t = s.replace(/\{\{([A-Z_]+)\}\}/g, (m, k) => k in TOKENS ? TOKENS[k].replace(/'/g, '’') : m).replace('<!-- MO-DUN -->', scripts);
  if (t !== s) fs.writeFileSync(f, t);
}
console.log(`Đã tạo web "${TOKENS.TEN_WEB}" ở ${D}${mau ? ` (mẫu ${mau})` : ''}.
Tiếp theo:
  1. Sửa assets/site.js (chương, nhóm đề, menu) và nội dung index.html, hoc.html (chỗ ghi SỬA).
  2. Soạn dữ liệu: assets/quiz-data.js, assets/exams.js, assets/bank.js.
  3. Kiểm tra: node "${path.join(SKILL, 'scripts', 'kiem-tra.mjs')}" "${D}"`);
