// Xuất lời giải SQL của 1 web ôn thi ra file JSON cho verify_sql.py.
//   node xuat-loi-giai.mjs <thư mục web> <file ra.json> [--ctx qlpt2] [--tag truyvan]
// Lấy câu có lang 'sql' trong EXAMS (theo ctx của đề) và BANK; mỗi mục { id, sol, alt }.
// Ghi file bằng Node (UTF-8): đừng dùng "> file" trong PowerShell 5.1 vì nó ghi UTF-16, Python đọc lỗi.
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';

const [web, out, ...rest] = process.argv.slice(2);
if (!web || !out) { console.error('Cách dùng: node xuat-loi-giai.mjs <thư mục web> <file ra.json> [--ctx …] [--tag …]'); process.exit(1); }
const opt = k => { const i = rest.indexOf('--' + k); return i >= 0 ? rest[i + 1] : undefined; };
const require = createRequire(import.meta.url);
const A = f => path.resolve(web, 'assets', f);
const { EXAMS } = require(A('exams.js')), E = require(A('on-thi.js'));
const ctx = opt('ctx'), tag = opt('tag');
const items = [
  ...EXAMS.flatMap(e => e.parts.map(p => ({ ...p, id: `${e.id}/${p.id}`, ctx: e.ctx, tags: p.tags || [] }))),
  ...E.bank().filter(b => !b.ref).map(b => ({ ...b, tags: b.tags || [] })),
].filter(q => q.lang === 'sql' && q.code && (!ctx || q.ctx === ctx) && (!tag || q.tags.includes(tag)));
fs.writeFileSync(out, JSON.stringify(items.map(q => ({ id: q.id, sol: q.code, alt: q.alt || [] })), null, 1));
console.log(`${items.length} lời giải → ${out}`);
