// Test lõi engine (on-thi.js) và mô-đun CSDL (mod-csdl.js) trên dữ liệu giả, không cần web nào.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const require = createRequire(import.meta.url);
const SKILL = path.resolve(import.meta.dirname, '..');

// web giả: 1 đề thật + ngân hàng 2 bối cảnh + 1 khung cùng bối cảnh
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'onthi-'));
const w = (f, s) => fs.writeFileSync(path.join(dir, f), s);
const exp = (vars) => `${Object.entries(vars).map(([k, v]) => `var ${k} = ${JSON.stringify(v)};`).join('\n')}\nmodule.exports = { ${Object.keys(vars).join(', ')} };`;
fs.copyFileSync(path.join(SKILL, 'template/assets/on-thi.js'), path.join(dir, 'on-thi.js'));
w('site.js', exp({ SITE: { id: 'gia', thangDiem: 10, nhanh: [{ id: 'lt', ten: 'LT' }] } }));
w('quiz-data.js', exp({ QUIZ: [] }));
w('exams.js', exp({ BOI_CANH: { a: { ten: 'A', html: '' }, b: { ten: 'B', html: '' } }, EXAMS: [{ id: 'd1', nhanh: 'lt', ten: 'Đề 1', time: 60, ctx: 'a', parts: [
  { id: '1', kind: 'mcq', q: 'Chọn?', opts: ['x', 'y'], a: 1, pts: 4 },
  { id: '2', kind: 'tuluan', q: 'Viết', pts: 6 }] }] }));
const tl = (id, ctx) => ({ id, kind: 'tuluan', q: id, pts: 1, tags: ['tl'], ctx });
w('bank.js', exp({ BANK: [{ ref: 'd1/1', tags: ['tn'] }, { id: 'b-tn', kind: 'mcq', q: '?', opts: ['p', 'q'], a: 0, pts: 1, tags: ['tn'], ctx: 'b' },
  ...[1, 2, 3].map(i => tl('a' + i, 'a')), ...[1, 2, 3].map(i => tl('b' + i, 'b'))],
  KHUNG: [{ id: 'k', nhanh: 'lt', ten: 'Tự sinh', time: 60, cungBoiCanh: true, slots: [{ id: '1', tag: 'tn', pts: 4 }, { id: '2', tag: 'tl', n: 3, pts: 2 }] },
    { id: 'thieu', nhanh: 'lt', ten: 'Thiếu', time: 60, slots: [{ id: '1', tag: 'tl', n: 7, pts: 1 }] },
    { id: 'fd', nhanh: 'lt', ten: 'FD', time: 30, slots: [{ id: '2', gen: 'fd', asks: [{ type: 'member', pts: 1 }, { type: 'keys', pts: 1 }, { type: 'nf', pts: 1 }, { type: '2nf', pts: 1 }] }] }] }));
const E = require(path.join(dir, 'on-thi.js'));
const fd = require(path.join(SKILL, 'mau-csdl/assets/mod-csdl.js')); // đăng ký globalThis.PLUGINS.fd

test('rng: cùng chuỗi cùng dãy, giá trị trong [0, 1)', () => {
  const a = E.rng('x'), b = E.rng('x'), xs = Array.from({ length: 50 }, a);
  assert.deepEqual(xs, Array.from({ length: 50 }, b));
  assert.ok(xs.every(v => v >= 0 && v < 1));
  assert.notDeepEqual(xs.slice(0, 5), Array.from({ length: 5 }, E.rng('y')));
});

test('maDe: viết hoa, bỏ khoảng trắng và ký tự lạ', () => {
  assert.equal(E.maDe(' ab-c 1! '), 'AB-C1');
  assert.equal(E.maDe(null), '');
});

test('chamSo: dấu phẩy thập phân, sai số, đáp án chữ', () => {
  assert.ok(E.chamSo({ dap: 2.5 }, '2,5'));
  assert.ok(E.chamSo({ dap: '2,5' }, ' 2.50 '));
  assert.ok(E.chamSo({ dap: 2.5, sai: 0.01 }, '2.509'));
  assert.ok(!E.chamSo({ dap: 2.5, sai: 0.01 }, '2.52'));
  assert.ok(E.chamSo({ dap: ['x = 2', 'x=2'] }, 'X  = 2'));
  assert.ok(!E.chamSo({ dap: 0 }, ''));
  assert.ok(!E.chamSo({ dap: 0 }, '   '));
});

test('cham: trắc nghiệm máy chấm, tự luận trả ok null', () => {
  const p = { kind: 'mcq', opts: ['x', 'y'], a: 1 };
  assert.deepEqual(E.cham(p, p, '1'), { ok: true, ban: 'B', dung: 'B' });
  assert.equal(E.cham(p, p, '0').ok, false);
  assert.deepEqual(E.cham(p, p, undefined), { ok: false, ban: '', dung: 'B' });
  assert.equal(E.cham({ kind: 'tuluan' }, {}, 'abc').ok, null);
});

test('bank: mục ref chép câu đề thật, ghi nguồn và bối cảnh', () => {
  const r = E.bank().find(q => q.id === 'd1/1');
  assert.equal(r.kind, 'mcq');
  assert.equal(r.nguon, 'Đề 1, câu 1');
  assert.equal(r.ctx, 'a');
  assert.deepEqual(r.tags, ['tn']);
});

test('genDe: cùng mã cùng đề, đủ điểm, cùng bối cảnh, không trùng câu', () => {
  const ctxs = new Set();
  for (let i = 0; i < 30; i++) {
    const e = E.genDe('k', 'm' + i), again = E.genDe('k', ' M' + i + ' ');
    assert.deepEqual(e, again);
    assert.equal(E.tong(e.parts), 10);
    assert.deepEqual(e.parts.map(p => p.id), ['1', '2.1', '2.2', '2.3']);
    assert.ok(e.parts.every(p => p.ctx === e.ctx), 'mọi câu cùng bối cảnh đề');
    assert.equal(new Set(e.parts.map(p => p.goc)).size, 4);
    ctxs.add(e.ctx);
  }
  assert.deepEqual([...ctxs].sort(), ['a', 'b'], '30 mã phải ra cả 2 bối cảnh');
});

test('genDe: báo lỗi rõ khi thiếu khung, thiếu mã, hết câu', () => {
  assert.throws(() => E.genDe('khong-co', 'A'), /Không có khung đề/);
  assert.throws(() => E.genDe('k', ' !! '), /Mã đề trống/);
  assert.throws(() => E.genDe('thieu', 'A'), /hết câu có nhãn 'tl'/);
});

// Đề K2907: Q(ABCDEG), F = {D→E, BG→AD, B→CE, CD→G}; khóa BD, BG
const F = [['D', 'E'], ['BG', 'AD'], ['B', 'CE'], ['CD', 'G']];
const q = { kind: 'fd', U: 'ABCDEG', F, q: 'Cho …' };
test('fd: chấm khóa chấp nhận nhiều cách viết', () => {
  const a = { id: '2.2', type: 'keys', pts: 1 };
  for (const v of ['BD, BG', 'bg; db', '{B,D}; GB', 'K1 = BD, K2 = BG']) assert.equal(fd.cham(q, a, v).ok, true, v);
  for (const v of ['BD', 'B', 'BD, BG, BC', '']) assert.equal(fd.cham(q, a, v).ok, false, v);
  assert.equal(fd.cham(q, a, 'BD').dung, 'BD, BG');
});

test('fd: chấm member / nf / 2nf và có lời giải', () => {
  const m = { id: '1', type: 'member', X: 'BD', Y: 'AG', pts: 1 };
  assert.equal(fd.cham(q, m, 'co').ok, true);
  assert.equal(fd.cham(q, m, 'khong').ok, false);
  assert.equal(fd.cham(q, { ...m, X: 'B', Y: 'A' }, 'khong').ok, true);
  const FDm = require(path.join(SKILL, 'mau-csdl/assets/fd.js')), nf = FDm.normalForm('ABCDEG', F).nf;
  assert.equal(fd.cham(q, { id: '3', type: 'nf', pts: 1 }, nf).ok, true);
  assert.equal(fd.cham(q, { id: '3', type: 'nf', pts: 1 }, nf === 'BCNF' ? '1NF' : 'BCNF').ok, false);
  for (const type of ['member', 'keys', 'nf', '2nf']) assert.match(fd.giai(q, { ...m, type }), /\S/, type);
});

test('fd: khung gen sinh đủ ý, có X/Y cho câu member, cùng mã cùng đề', () => {
  for (let i = 0; i < 30; i++) {
    const e = E.genDe('fd', 'f' + i), p = e.parts[0];
    assert.deepEqual(e, E.genDe('fd', 'f' + i));
    assert.equal(p.kind, 'fd');
    assert.deepEqual(p.asks.map(a => a.id), ['2.1', '2.2', '2.3', '2.4']);
    assert.ok(p.asks[0].X && p.asks[0].Y && !p.asks[0].Y.split('').some(c => p.asks[0].X.includes(c)));
    assert.equal(E.tong(e.parts), 4);
    for (const [pp, a] of E.items(p)) assert.equal(typeof E.cham(pp, a, '').ok, 'boolean');
  }
});
