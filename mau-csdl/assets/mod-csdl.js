/* Mô-đun CSDL: dạng câu 'fd' (phụ thuộc hàm – Chương 6) cho engine on-thi.js. Cần fd.js + fd-ui.js nạp trước.
   Câu: { id: '2', kind: 'fd', U: 'ABCDEG', F: [['D','E'], ['BG','AD'], …], q: 'Cho lược đồ…', asks: [{ id: '2.1', type: 'member', X: 'BG', Y: 'C', pts: 0.75, q }, …] }
   type: member (X → Y có thuộc F+?) | keys (tìm mọi khóa) | nf (dạng chuẩn cao nhất) | 2nf (có đạt 2NF?).
   Máy chỉ chấm kết luận; lời giải in từng bước như slide. Ô khung đề: { id: '2', gen: 'fd', asks: [{ type: 'member', pts: 0.75 }, …] }. */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports;
  const FD = root.FD || require('./fd.js'), FDUI = root.FDUI || require('./fd-ui.js');
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const dung = (q, a) => {
    if (a.type === 'member') return FD.isMember(q.F, a.X, a.Y).ok ? 'co' : 'khong';
    if (a.type === 'keys') return FD.keys(q.U, q.F).keys.slice().sort().join(',');
    const nf = FD.normalForm(q.U, q.F);
    return a.type === 'nf' ? nf.nf : nf.checks[2].ok ? 'co' : 'khong'; // '2nf'
  };
  const loi = (a, v) => !v ? '' : v === 'co' ? (a.type === 'member' ? 'Có' : 'Đạt') : v === 'khong' ? (a.type === 'member' ? 'Không' : 'Không đạt') : v;
  const MAU = {
    member: (X, Y) => `Phụ thuộc hàm ${X} → ${Y} có thuộc F+ không? Giải thích.`,
    keys: () => 'Tìm tất cả các khóa của lược đồ quan hệ trên. Giải thích.',
    nf: () => 'Xác định dạng chuẩn cao nhất của lược đồ quan hệ trên. Giải thích.',
    '2nf': () => 'Lược đồ quan hệ trên có đạt dạng chuẩn 2 không? Giải thích.',
  };
  function sample(rand, arr, n) { const a = [...arr], out = []; while (out.length < n && a.length) out.push(a.splice(Math.floor(rand() * a.length), 1)[0]); return out; }

  const fd = {
    input(q, a, v) {
      const yn = (co, khong) => ['co', 'khong'].map((x, i) =>
        `<label><input type="radio" name="r${esc(a.id)}" data-ans="${esc(a.id)}" value="${x}"${v === x ? ' checked' : ''}> ${i ? khong : co}</label>`).join('');
      if (a.type === 'member') return yn(`Có, ${a.X} → ${a.Y} ∈ F⁺`, 'Không thuộc F⁺');
      if (a.type === '2nf') return yn('Đạt dạng chuẩn 2', 'Không đạt');
      if (a.type === 'keys') return `<label>Các khóa: <input type="text" data-ans="${esc(a.id)}" value="${esc(v || '')}" placeholder="các khóa, cách nhau dấu phẩy" autocomplete="off"></label>`;
      return `<label>Dạng chuẩn cao nhất: <select data-ans="${esc(a.id)}"><option value="">– chọn –</option>${['BCNF', '3NF', '2NF', '1NF'].map(x => `<option${v === x ? ' selected' : ''}>${x}</option>`).join('')}</select></label>`;
    },
    cham(q, a, v) {
      const ok = !!v && (a.type === 'keys' ? FD.parseKeys(v, q.U).join(',') === dung(q, a) : v === dung(q, a));
      const d = dung(q, a);
      return { ok, ban: loi(a, v), dung: a.type === 'keys' ? d.split(',').join(', ') : loi(a, d), luuY: 'Máy chỉ chấm kết luận; khi thi phải trình bày đủ các bước như lời giải.' };
    },
    giai(q, a) {
      const so = /f1:/.test(q.q) ? '' : `<p class="muted">Lời giải đánh số ${esc(FD.fmt(q.F))}.</p>`;
      return so + (a.type === 'member' ? FDUI.member(q.F, a.X, a.Y) : a.type === 'keys' ? FDUI.keys(q.U, q.F).html : FDUI.nf(q.U, q.F, a.type));
    },
    // sinh lược đồ ngẫu nhiên có 1–3 khóa; câu member 50% đúng – 50% sai
    gen(rand, slot) {
      const { U, F } = FD.randomF(rand);
      const X = sample(rand, [...U], 2).sort().join(''), cl = FD.closure(X, F).set;
      const trong = [...cl].filter(c => !X.includes(c)), ngoai = [...U].filter(c => !cl.includes(c));
      const nguon = (rand() < 0.5 && trong.length) || !ngoai.length ? trong : ngoai;
      const Y = sample(rand, nguon, rand() < 0.5 ? 1 : 2).sort().join('');
      return { kind: 'fd', U, F, q: `Cho lược đồ quan hệ Q(${U}) có tập phụ thuộc hàm:\nF = {${FD.fmt(F)}}`,
        asks: (slot.asks || [{ type: 'member', pts: 0.75 }, { type: 'keys', pts: 1 }, { type: 'nf', pts: 0.75 }])
          .map((x, i) => ({ id: `${slot.id}.${i + 1}`, type: x.type, pts: x.pts, X: x.type === 'member' ? X : undefined, Y: x.type === 'member' ? Y : undefined, q: MAU[x.type](X, Y) })) };
    },
  };
  root.PLUGINS = root.PLUGINS || {};
  root.PLUGINS.fd = fd;
  if (node) module.exports = fd;
})(typeof window !== 'undefined' ? window : globalThis);
