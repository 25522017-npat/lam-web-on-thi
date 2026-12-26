// Test scripts/tao-web.mjs: tạo web vào thư mục tạm, đọc lại site.js.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const require = createRequire(import.meta.url);
const TAO = path.resolve(import.meta.dirname, '..', 'scripts', 'tao-web.mjs');
const tao = (...extra) => {
  const dir = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'taoweb-')), 'web');
  const r = spawnSync(process.execPath, [TAO, dir, '--ten', 'Ôn thi X', '--mon', 'Môn X', '--id', 'x-ck', ...extra], { encoding: 'utf8' });
  return { r, dir, site: () => require(path.join(dir, 'assets', 'site.js')).SITE };
};

test('--hub ghi link trang tổng hợp vào SITE.hub', () => {
  const { r, site } = tao('--hub', 'https://vd.github.io/on-thi/');
  assert.equal(r.status, 0, r.stderr);
  assert.equal(site().hub, 'https://vd.github.io/on-thi/');
});

test('không có --hub thì SITE.hub rỗng (không hiện nút)', () => {
  const { r, site } = tao();
  assert.equal(r.status, 0, r.stderr);
  assert.equal(site().hub, '');
});

test('--hub không phải link http(s) thì báo lỗi, không tạo web', () => {
  const { r, dir } = tao('--hub', 'on-thi');
  assert.equal(r.status, 1);
  assert.match(r.stderr, /--hub/);
  assert.equal(fs.existsSync(dir), false);
});

test('mẫu csdl cũng nhận --hub', () => {
  const { r, site } = tao('--mau', 'csdl', '--hub', 'https://vd.github.io/on-thi/');
  assert.equal(r.status, 0, r.stderr);
  assert.equal(site().hub, 'https://vd.github.io/on-thi/');
});
