// Chạy bộ test của skill trên 1 web: node kiem-tra.mjs <thư mục web>
// (không có tham số: chỉ chạy test engine). Thoát mã 1 nếu có test hỏng.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const T = path.resolve(import.meta.dirname, '..', 'tests');
const web = process.argv[2] && path.resolve(process.argv[2]);
if (web && !fs.existsSync(path.join(web, 'assets', 'on-thi.js'))) { console.error(`${web} không phải web tạo từ skill (thiếu assets/on-thi.js)`); process.exit(1); }
const files = fs.readdirSync(T).filter(f => f.endsWith('.test.mjs')).map(f => path.join(T, f));
const r = spawnSync(process.execPath, ['--test', ...files], { stdio: 'inherit', env: { ...process.env, WEB: web || '' } });
process.exit(r.status ?? 1);
