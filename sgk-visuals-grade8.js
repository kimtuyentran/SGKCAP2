(function () {
  'use strict';

  const green = '#16766a', orange = '#e4ac62', ink = '#213c44', pale = '#dceee3';
  const registry = {};
  const text = (x, y, value, size = 15, anchor = 'middle') =>
    window.MathFormat.svgText(x, y, value, size, ink, anchor);
  const line = (a, b, color = green, dash = '') =>
    `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${color}" stroke-width="2"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  const polygon = (points, fill = pale) =>
    `<polygon points="${points.map(p => p.join(',')).join(' ')}" fill="${fill}" stroke="${green}" stroke-width="2"/>`;
  const path = (d, color = orange) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="2"/>`;
  const circle = (p, r = 3, fill = ink) =>
    `<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="${fill}" stroke="${green}"/>`;
  const lerp = (a, b, t = 0.5) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const unit = (a, b) => {
    const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
    return [(b[0] - a[0]) / length, (b[1] - a[1]) / length];
  };
  const point = (p, name, dx = 0, dy = -12) =>
    circle(p) + text(p[0] + dx, p[1] + dy, name);
  const edge = (a, b, value, dx = 0, dy = 0) => {
    const p = lerp(a, b);
    return text(p[0] + dx, p[1] + dy, value);
  };
  const note = value => text(210, 244, value);
  function right(p, a, b, size = 10) {
    const u = unit(p, a), v = unit(p, b);
    const q = [p[0] + size * u[0], p[1] + size * u[1]];
    const r = [q[0] + size * v[0], q[1] + size * v[1]];
    const s = [p[0] + size * v[0], p[1] + size * v[1]];
    return path(`M ${q} L ${r} L ${s}`);
  }
  function tick(a, b, count = 1) {
    const u = unit(a, b), p = lerp(a, b);
    let out = '';
    for (let i = 0; i < count; i++) {
      const d = (i - (count - 1) / 2) * 5;
      const q = [p[0] + d * u[0], p[1] + d * u[1]];
      out += line([q[0] - 5 * u[1], q[1] + 5 * u[0]], [q[0] + 5 * u[1], q[1] - 5 * u[0]], orange);
    }
    return out;
  }
  function angle(p, a, b, radius = 22, double = false) {
    let start = Math.atan2(a[1] - p[1], a[0] - p[0]);
    let end = Math.atan2(b[1] - p[1], b[0] - p[0]);
    let delta = (end - start + Math.PI * 2) % (Math.PI * 2);
    if (delta > Math.PI) { const swap = start; start = end; end = swap; delta = Math.PI * 2 - delta; }
    const draw = r => {
      const q = [p[0] + r * Math.cos(start), p[1] + r * Math.sin(start)];
      const s = [p[0] + r * Math.cos(end), p[1] + r * Math.sin(end)];
      return path(`M ${q} A ${r} ${r} 0 0 1 ${s}`);
    };
    return draw(radius) + (double ? draw(radius + 5) : '');
  }
  function figure(body, caption, scale = false) {
    return { body, caption: caption + (scale ? '' : ' Hình minh họa không theo tỉ lệ; chỉ các dữ kiện đã cho được đánh dấu.') };
  }
  function add(n, refs, spec) {
    const lesson = `g8-v${n <= 20 ? 1 : 2}-b${n}`;
    const kinds = { m: 'multipleChoice', t: 'trueFalse', s: 'shortAnswer' };
    refs.split(' ').forEach(ref => {
      const key = `${lesson}:sgk-${kinds[ref[0]]}:${ref.slice(1)}`;
      if (registry[key]) throw new Error(`Hình bị trùng: ${key}`);
      registry[key] = spec;
    });
  }
  const A = [185, 45], B = [75, 205], C = [345, 205];
  function triangle(a = A, b = B, c = C, names = ['A', 'B', 'C']) {
    return polygon([a, b, c]) + point(a, names[0]) +
      point(b, names[1], -12, 19) + point(c, names[2], 12, 19);
  }
  function splitTriangle(names, t, u, values, extra = '', baseNames = ['A', 'B', 'C']) {
    const d = lerp(A, B, t), e = lerp(A, C, u);
    let body = triangle(A, B, C, baseNames) + line(d, e, orange) +
      point(d, names[0], -17, -2) + point(e, names[1], 17, -2);
    if (values[0]) body += edge(A, d, values[0], -24, -2);
    if (values[1]) body += edge(d, B, values[1], -27, 3);
    if (values[2]) body += edge(A, e, values[2], 26, -2);
    if (values[3]) body += edge(e, C, values[3], 27, 3);
    return body + extra;
  }
  const qa = [130, 65], qb = [290, 65], qc = [335, 205], qd = [85, 205];
  function quad(points = [qa, qb, qc, qd], names = ['A', 'B', 'C', 'D']) {
    return polygon(points) + points.map((p, i) =>
      point(p, names[i], i === 0 || i === 3 ? -13 : 13, i < 2 ? -12 : 20)).join('');
  }

  const garden = figure(
    `<rect x="110" y="35" width="200" height="200" fill="${orange}" stroke="${green}" stroke-width="2"/>` +
    `<rect x="135" y="60" width="150" height="150" fill="${pale}" stroke="${green}" stroke-width="2"/>` +
    text(210, 25, '102 m') + line([110, 125], [135, 125], ink) +
    text(66, 130, '2 m') + text(210, 135, 'Phần còn lại') + text(210, 157, 'cạnh = ?'),
    'Khu vườn hình vuông cạnh ngoài 102 m; đường đi rộng 2 m nằm phía trong sát cả bốn cạnh.');
  add(9, 's0 s1', garden);

  const ra = [95, 55], rb = [315, 55], rc = [315, 200], rd = [95, 200];
  add(10, 'm0', figure(quad([ra, rb, rc, rd]) + right(ra, rb, rd) +
    right(rb, ra, rc) + right(rd, ra, rc) + text(270, 178, '?'),
  'Tứ giác ABCD có các góc A, B, D bằng 90°; góc C chưa biết.'));
  const g = [100, 45], h = [200, 45], e = [283.9, 145], f = [253.7, 228.1];
  add(10, 'm1', figure(quad([g, h, e, f], ['G', 'H', 'E', 'F']) +
    text(137, 68, '50°') + text(252, 201, '60°') +
    text(186, 89, 'E + 10°') + text(252, 151, 'E = ?'),
  'Tứ giác theo thứ tự G, H, E, F; góc G = 50°, F = 60°, H = E + 10°.'));
  function kite(angles = false) {
    const a = [210, 45], b = [275, 99.5], c = [210, 212.1], d = [145, 99.5];
    return quad([a, b, c, d]) + line(a, c, orange) + line(b, d, green, '5 4') +
      tick(a, b) + tick(a, d) + tick(c, b, 2) + tick(c, d, 2) +
      (angles ? text(210, 79, '100°') + text(210, 186, '60°') + text(250, 108, '?') : '');
  }
  add(10, 't0', figure(kite(), 'AB = AD, CB = CD; vẽ AC và BD để xét quan hệ giữa hai đường thẳng.'));
  add(10, 's0', figure(kite(true), 'AB = AD, CB = CD; góc A = 100°, C = 60°; góc B chưa biết.'));
  const R = [158.1, 65], V = [305, 65], U = [305, 140], S = [183.8, 210];
  const x = [370, 102.5], y = [189.9, 244.5];
  const exterior = figure(quad([R, V, U, S], ['R', 'V', 'U', 'S']) +
    right(V, R, U) + line(U, x, orange) + line(S, y, orange) +
    text(384, 102, 'x') + text(205, 249, 'y') +
    angle(U, V, x) + text(340, 125, '60°') +
    angle(S, U, y, 24) + text(237, 224, '110°') +
    text(182, 91, '?') + text(187, 183, '?'),
  'Tứ giác RVUS: V = 90°; Ux đối US, VUx = 60°; Sy đối SR, USy = 110°. Góc R và góc trong S để chưa biết.');
  add(10, 't1 s1', exterior);

  const trapA = [150, 65], trapB = [300, 65], trapC = [324.7, 205], trapD = [69.2, 205];
  const trapezoid = figure(quad([trapA, trapB, trapC, trapD]) +
    text(172, 96, '120°') + text(290, 184, '80°') +
    text(274, 96, '?') + note('AB ∥ CD'),
  'Hình thang ABCD có AB ∥ CD, góc A = 120°, C = 80°. Các góc B, D để chưa biết.');
  add(11, 'm0 t0 s0', trapezoid);
  const isoTrap = figure(quad() + line(qb, qd, orange) + line(qa, qc, green, '5 4') +
    edge(qa, qd, '2 cm', -32) + edge(qb, qc, '2 cm', 32) +
    edge(qd, qc, '4 cm', 0, 26) + text(220, 143, 'BD = 3 cm') +
    edge(qa, qb, 'AB = ?', 0, -30) + note('AB ∥ CD'),
  'Hình thang cân ABCD, đáy lớn CD = 4 cm, hai cạnh bên 2 cm. Đường chéo BD = 3 cm; AC và AB để chưa biết.');
  add(11, 'm1 s1', isoTrap);
  const ta = [130, 65], tb = [290, 65], tc = [381.4, 210], td = [38.6, 210], te = [210, 210];
  add(11, 't1', figure(quad([ta, tb, tc, td]) + line(ta, te, orange) + line(tb, te, orange) +
    point(te, 'E', 0, 19) + tick(ta, td) + tick(tb, tc) +
    angle(ta, td, te) + angle(ta, te, tb) + angle(tb, ta, te, 22, true) +
    angle(tb, te, tc, 22, true) + note('AB ∥ CD; AE, BE là phân giác'),
  'Hình thang cân ABCD; phân giác góc A và B gặp tại E thuộc CD. Vẽ hai phân giác để xét các đoạn EC, ED.'));

  const pa = [100, 60], pb = [280, 60], pc = [255.3, 200], pd = [75.3, 200];
  const parallelogram = figure(quad([pa, pb, pc, pd]) + text(139, 92, '100°') + note('AB ∥ CD; AD ∥ BC'),
    'Hình bình hành ABCD có góc A = 100°; các góc còn lại chưa ghi giá trị.');
  add(12, 'm0 s0 s1', parallelogram);
  const na = [100, 60], nb = [290, 110.9], nc = [315.2, 205], nd = [100, 205];
  const notParallel = figure(quad([na, nb, nc, nd]) + text(134, 91, '75°') +
    text(278, 185, '75°') + right(nd, na, nc) + text(263, 138, '?'),
  'Tứ giác ABCD có A = C = 75°, D = 90°; góc B để chưa biết.');
  add(12, 'm1 t1', notParallel);
  const pe = lerp(pa, pb), pf = lerp(pc, pd);
  add(12, 't0', figure(quad([pa, pb, pc, pd]) + line(pb, pf, orange) +
    line(pd, pe, orange) + point(pe, 'E') + point(pf, 'F', 0, 21) +
    tick(pa, pe) + tick(pe, pb) + tick(pc, pf, 2) + tick(pf, pd, 2) +
    note('E, F là trung điểm AB, CD'),
  'ABCD là hình bình hành; E là trung điểm AB, F là trung điểm CD. Vẽ các đoạn BF, DE cần xét.'));

  function projection(names, diagonals = false) {
    const a = [110, 205], b = [110, 45], c = [270, 205], m = [166, 101];
    const n = [110, 101], p = [166, 205];
    let body = triangle(a, b, c) + line(m, n, orange) + line(m, p, orange) +
      point(m, names[0], 16, -5) + point(n, names[1], -17, 0) + point(p, names[2], 0, 21) +
      right(a, b, c) + right(n, b, m) + right(p, a, m) + tick(a, b) + tick(a, c);
    if (diagonals) body += line(n, p, green, '5 4') + line(a, m, green, '5 4');
    return body;
  }
  add(13, 'm0 m1 t0 t1 s0 s1', figure(projection(['M', 'N', 'P'], true),
    'ABC vuông cân tại A; M ở một vị trí bất kỳ giữa B và C, không phải trung điểm. N, P là hình chiếu của M trên AB, AC; vẽ thêm NP, AM, chưa ghi tỉ số hay vị trí tối ưu.'));
  add(14, 'm0', figure(projection(['D', 'F', 'E']) + note('DE ∥ AB; DF ∥ AC'),
    'ABC vuông cân tại A; D bất kỳ giữa B, C. E thuộc AC, F thuộc AB, DE ∥ AB và DF ∥ AC. Không đặt D tại vị trí cần tìm.'));
  const ca = [140, 55], cb = [225, 55], cc = [225, 225], cd = [140, 225], cm = [225, 140];
  add(14, 'm1 t0 t1 s0 s1', figure(quad([ca, cb, cc, cd]) + line(ca, cm, orange) +
    line(cd, cm, orange) + point(cm, 'M', 18, 5) + right(ca, cb, cd) +
    right(cm, ca, cd) + tick(cb, cm) + tick(cm, cc) +
    text(185, 72, 'AB = ?', 14) + text(320, 140, 'BC = ?', 14) +
    text(210, 25, 'Chu vi = 36 cm'),
  'Hình chữ nhật ABCD, chu vi 36 cm; M là trung điểm BC, MA ⟂ MD. Chưa ghi kích thước hay diện tích.'));

  add(15, 'm0', figure(splitTriangle(['H', 'K'], 0.6, 0.6, ['6', '4', '8', '?'],
    note('HK ∥ QE'), ['P', 'Q', 'E']),
  'Tam giác PQE: H thuộc PQ, K thuộc PE; HK ∥ QE, PH = 6, HQ = 4, PK = 8; KE chưa biết.'));
  const centroid = lerp(A, lerp(B, C), 2 / 3), bn = lerp(B, C), gm = lerp(B, C, 1 / 3);
  const other = lerp(A, C, 1 / 3);
  add(15, 'm1', figure(triangle() + line(A, bn, green, '5 4') +
    line(gm, other, orange) + point(centroid, 'G', 17, -5) + point(gm, 'M', -9, 21) +
    text(other[0] + 18, other[1] + 4, 'd') + note('G là trọng tâm; d ∥ AB'),
  'G là trọng tâm tam giác ABC; đường thẳng d qua G, song song AB cắt BC tại M. Trung tuyến nét đứt giúp định vị G; không ghi BM/BC.'));
  add(15, 't0', figure(splitTriangle(['E', 'F'], 0.4, 0.4, ['2', '3', '3', '4,5'], '', ['M', 'N', 'P']),
    'Tam giác MNP; E thuộc MN, F thuộc MP; ME = 2, EN = 3, MF = 3, FP = 4,5. Không đánh dấu song song như dữ kiện.'));
  const hf = lerp(A, B, 14 / 26), hm = lerp(A, C, 15 / 25), ke = lerp(B, C, 18 / 30);
  add(15, 't1', figure(splitTriangle(['F', 'M'], 14 / 26, 15 / 25, ['14', '12', '15', '10'], '', ['H', 'K', 'Q']) +
    point(ke, 'E', 0, 21) + edge(B, ke, '18', 0, -10) + edge(ke, C, '12', 0, -10),
  'Tam giác HKQ: HF = 14, FK = 12, HM = 15, MQ = 10, KE = 18, EQ = 12. Vẽ F trên HK, M trên HQ, E trên KQ và đoạn FM cần xét.'));
  add(15, 's0', figure(splitTriangle(['M', 'N'], 8 / 11, 8 / 11, ['?', '6,5', '8', ''],
    note('MN ∥ BC; AC = 11')),
  'M thuộc AB, N thuộc AC, MN ∥ BC; BM = 6,5, AN = 8, AC = 11. AM chưa biết; không ghi NC đã tính.'));
  add(15, 's1', figure(splitTriangle(['F', 'E'], 1 / 3, 1 / 3, ['20 m', '40 m', '30 m', '?'],
    note('EF ∥ AB'), ['C', 'A', 'B']),
  'C, F, A và C, E, B thẳng hàng theo đúng thứ tự; EF ∥ AB. CF = 20 m, FA = 40 m, CE = 30 m; BE chưa biết.'));

  const dmid = lerp(A, B), emid = lerp(A, C), bmid = lerp(B, C);
  add(16, 'm0', figure(splitTriangle(['H', 'K'], 0.5, 0.5, ['', '', '', ''],
    edge(dmid, emid, '3', 0, -12) + edge(B, C, 'x = ?', 0, -13) +
    tick(A, dmid) + tick(dmid, B) + tick(A, emid, 2) + tick(emid, C, 2), ['D', 'E', 'F']),
  'H, K là trung điểm DE, DF của tam giác DEF; HK = 3, EF = x chưa biết.'));
  const mnTriangle = figure(triangle() + line(dmid, bmid, orange) +
    point(dmid, 'M', -18, 0) + point(bmid, 'N', 0, 21) +
    edge(A, dmid, '3', -24) + edge(dmid, B, '3', -24) +
    edge(B, bmid, '5', 0, -10) + edge(bmid, C, 'y = ?', 0, -10) + note('MN ∥ AC'),
  'M thuộc AB, MA = MB = 3; N thuộc BC, MN ∥ AC, BN = 5. NC và BC chưa ghi giá trị.');
  add(16, 'm1 s1', mnTriangle);
  function midpoints(names = ['M', 'N', 'P']) {
    return triangle() + polygon([dmid, emid, bmid], 'none') +
      point(dmid, names[0], -18, -1) + point(emid, names[1], 18, -1) + point(bmid, names[2], 0, 21) +
      tick(A, dmid) + tick(dmid, B) + tick(A, emid, 2) + tick(emid, C, 2) +
      tick(B, bmid, 3) + tick(bmid, C, 3);
  }
  add(16, 't0 t1', figure(midpoints(), 'M, N, P lần lượt là trung điểm AB, AC, BC. Các dấu gạch biểu diễn những cặp đoạn bằng nhau theo giả thiết trung điểm.'));
  const dd = lerp(A, B, 1 / 3), ee = lerp(A, B, 2 / 3), ii = lerp(A, bmid);
  add(16, 's0', figure(triangle() + line(A, bmid, orange) + line(dd, C, orange) +
    point(dd, 'D', -16, -2) + point(ee, 'E', -16, -2) + point(bmid, 'M', 0, 21) +
    point(ii, 'I', 16, 0) + tick(A, dd) + tick(dd, ee) + tick(ee, B) +
    tick(B, bmid, 2) + tick(bmid, C, 2) + note('AD = DE = EB; AM là trung tuyến'),
  'A, D, E, B theo thứ tự, AD = DE = EB; AM là trung tuyến, I = DC ∩ AM. Không đánh dấu I là trung điểm.'));

  const mp = [110, 205], np = [315, 205], pp = [138.7, 81.8], hp = lerp(mp, np, 3 / 8.1);
  const bisector = figure(triangle(pp, mp, np, ['P', 'M', 'N']) + line(pp, hp, orange) +
    point(hp, 'H', 0, 21) + angle(pp, mp, hp) + angle(pp, hp, np) +
    edge(mp, hp, '3', 0, -10) + edge(hp, np, '5,1', 0, -10) +
    edge(pp, mp, '5', -22) + edge(pp, np, 'NP = ?', 28, -5) + note('PH là phân giác góc MPN'),
  'Tam giác MNP: H thuộc MN, PH là phân giác góc MPN; MH = 3, HN = 5,1, MP = 5. NP và MN chưa ghi kết quả.');
  add(17, 'm0 s0', bisector);
  const ba = [85.7, 51.7], bb = [180, 205], bc = [320, 205], bd = lerp(bb, bc, 4.5 / 11.5);
  add(17, 'm1', figure(triangle(ba, bb, bc) + line(ba, bd, orange) +
    point(bd, 'D', 0, 21) + angle(ba, bb, bd) + angle(ba, bd, bc) +
    edge(ba, bb, '4,5 m', -32) + edge(ba, bc, '7,0 m', 32) +
    edge(bb, bc, 'BC = 3,5 m', 0, -10) + note('AD là phân giác; DC = ?'),
  'AD là phân giác góc A, D thuộc BC; AB = 4,5 m, AC = 7,0 m, BC = 3,5 m. DC chưa biết.'));
  const sa = [125, 45], sb = [305, 45], sc = [305, 225], sd = [125, 225], sm = lerp(sa, sb);
  const si = [185, 105];
  add(17, 't0 t1 s1', figure(quad([sa, sb, sc, sd]) + line(sm, sd, orange) +
    line(sa, sc, green, '5 4') + point(sm, 'M') + point(si, 'I', 18, 4) +
    tick(sa, sm) + tick(sm, sb) + right(sa, sb, sd) +
    text(354, 90, 'Mai: 7h', 14) + text(355, 118, 'Gặp: 7h30', 14) +
    text(354, 146, 'Cùng vận tốc', 14),
  'ABCD là hình vuông; M là trung điểm AB, I = MD ∩ AC. Mai đi từ M lúc 7h, Dung đi từ D với cùng vận tốc, gặp tại I lúc 7h30. Chưa ghi DI/MI hay giờ xuất phát của Dung.'));

  const decimal = value => String(value).replace('.', ',');
  function bars(labels, values, max, title, unitLabel = '') {
    const left = 52, base = 205, height = 140, gap = 320 / labels.length;
    let body = text(210, 25, title, 16) + text(46, 49, unitLabel, 14);
    for (let i = 0; i <= 4; i++) {
      const y = base - height * i / 4;
      body += line([left, y], [385, y], pale) + text(43, y + 5, decimal(max * i / 4), 14, 'end');
    }
    body += line([left, 60], [left, base], ink) + line([left, base], [385, base], ink);
    values.forEach((value, i) => {
      const x = left + gap * (i + 0.5), h = value / max * height;
      body += `<rect x="${x - gap * 0.29}" y="${base - h}" width="${gap * 0.58}" height="${h}" fill="${pale}" stroke="${green}" stroke-width="2"/>` +
        text(x, base - h - 8, decimal(value), 14) + text(x, 227, labels[i], 14);
    });
    return body;
  }
  function rows(items, title = '') {
    const step = Math.min(40, 180 / items.length);
    return text(210, 25, title, 16) + items.map((item, i) => {
      const y = 45 + i * step;
      return `<rect x="35" y="${y}" width="350" height="${step - 4}" rx="6" fill="${pale}" stroke="${green}"/>` +
        text(210, y + (step - 4) / 2 + 5, item);
    }).join('');
  }
  function trend(labels, values, max, title, unitLabel) {
    const x0 = 65, x1 = 360, y0 = 205, height = 145;
    let body = text(210, 25, title, 16) + text(48, 49, unitLabel, 14);
    for (let i = 0; i <= 4; i++) {
      const y = y0 - height * i / 4;
      body += line([x0, y], [x1 + 10, y], pale) +
        text(x0 - 10, y + 5, decimal(max * i / 4), 14, 'end');
    }
    body += line([x0, 53], [x0, y0], ink) + line([x0, y0], [x1 + 10, y0], ink);
    const points = values.map((v, i) => [x0 + i * (x1 - x0) / (values.length - 1), y0 - v / max * height]);
    points.forEach((p, i) => {
      if (i) body += line(points[i - 1], p);
      body += circle(p, 4, orange) + text(p[0] + (i === 0 ? 12 : 0), p[1] - 12, decimal(values[i]), 14) +
        text(p[0], y0 + 23, labels[i], 14);
    });
    return body;
  }
  add(18, 'm1', figure(rows(['Bạn 1: Khó', 'Bạn 2: Rất khó', 'Bạn 3: Trung bình', 'Bạn 4: Dễ', 'Bạn 5: Khó'],
    'Đánh giá đề kiểm tra Toán'), 'Năm đánh giá theo thứ tự thu thập: Khó; Rất khó; Trung bình; Dễ; Khó.', true));
  const temperatures = figure(trend(['1/6', '2/6', '3/6', '4/6', '5/6'],
    [23.2, 25.7, 31.4, 27.3, 28.6], 40, 'Nhiệt độ tại Nha Trang', '°C'),
  'Nhiệt độ năm ngày đầu tháng 6 lần lượt 23,2; 25,7; 31,4; 27,3; 28,6 °C. Các điểm cùng thang đo, không tô nổi giá trị cao nhất.', true);
  add(18, 't0 s1', temperatures);
  add(18, 't1', figure(rows(['Bóng đá', 'Cầu lông', 'Cờ vua', 'Võ thuật', 'Bóng bàn'], 'Môn thể thao yêu thích'),
    'Tên năm môn theo thứ tự đã ghi nhận, mỗi môn ở một ô riêng; đề không cho số lượng người chọn.', true));
  add(18, 's0', figure(bars(['Bạn 1', 'Bạn 2', 'Bạn 3', 'Bạn 4', 'Bạn 5'], [2, 1, 3, 0, 4], 4,
    'Số hoạt động hè', 'Số lần'), 'Năm bạn có số hoạt động hè lần lượt 2, 1, 3, 0, 4; tổng để tự tính.', true));
  add(19, 'm0', figure(bars(['8A', '8B', '8C', '8D'], [12.7, 16.8, 15.5, 14.3], 20,
    'Giấy vụn thu gom', 'kg'), 'Các lớp 8A, 8B, 8C, 8D thu gom 12,7; 16,8; 15,5; 14,3 kg giấy vụn.', true));
  const medals = (() => {
    let body = text(210, 24, 'Huy chương vàng SEA Games', 16);
    const x0 = 55, base = 205, height = 140;
    [0, 25, 50, 75, 100].forEach(v => {
      const y = base - v / 100 * height;
      body += line([x0, y], [380, y], pale) + text(45, y + 5, v, 14, 'end');
    });
    body += line([x0, 55], [x0, base], ink) + line([x0, base], [380, base], ink);
    [[58, 72], [98, 92]].forEach((values, i) => {
      values.forEach((v, j) => {
        const x = 125 + i * 165 + (j ? 22 : -22), h = v / 100 * height;
        body += `<rect x="${x - 18}" y="${base - h}" width="36" height="${h}" fill="${j ? orange : pale}" stroke="${green}" stroke-width="2"/>` +
          text(x, base - h - 7, v, 14);
      });
      body += text(125 + i * 165, 225, i ? '2019' : '2017', 14);
    });
    body += `<rect x="100" y="238" width="12" height="12" fill="${pale}" stroke="${green}"/>` +
      text(121, 249, 'Việt Nam', 14, 'start') +
      `<rect x="235" y="238" width="12" height="12" fill="${orange}" stroke="${green}"/>` +
      text(256, 249, 'Thái Lan', 14, 'start');
    return figure(body, 'Việt Nam: 58 huy chương vàng năm 2017, 98 năm 2019; Thái Lan tương ứng 72 và 92. Không ghi mức tăng hay chênh lệch.', true);
  })();
  add(19, 'm1 t0', medals);
  add(19, 't1 s0 s1', figure(bars(['Lê', 'Táo', 'Nhãn', 'Nho'], [20, 30, 40, 10], 40,
    'Tổng lượng quả: 200 kg', '%'), 'Tổng 200 kg quả; lê 20%, táo 30%, nhãn 40%, nho 10%. Cột biểu diễn phần trăm, không chuyển thành khối lượng.', true));
  const gdp = (() => {
    const labels = [['Nông, lâm nghiệp', 'và thủy sản'], ['Công nghiệp', 'và xây dựng'],
      ['Dịch vụ', ''], ['Thuế sản phẩm', 'trừ trợ cấp sản phẩm']];
    const values = [12.36, 37.86, 40.95, 8.83];
    let body = text(210, 24, 'Cơ cấu GDP Việt Nam 2021 (%)', 16);
    values.forEach((v, i) => {
      const y = 45 + i * 47;
      body += text(165, y + 12, labels[i][0], 14, 'end') +
        text(165, y + 29, labels[i][1], 14, 'end') +
        `<rect x="175" y="${y}" width="${v * 4}" height="31" fill="${pale}" stroke="${green}"/>` +
        text(181 + v * 4, y + 21, `${decimal(v)}%`, 14, 'start');
    });
    return figure(body, 'GDP Việt Nam 2021: nông, lâm nghiệp và thủy sản 12,36%; công nghiệp và xây dựng 37,86%; dịch vụ 40,95%; thuế sản phẩm trừ trợ cấp sản phẩm 8,83%. Chiều dài cột cùng thang đo.', true);
  })();
  add(20, 'm0', gdp);
  const riceVN = figure(trend(['2017', '2018', '2019', '2020'], [12, 13, 15, 14], 20,
    'Thị phần xuất khẩu gạo Việt Nam', '%'),
  'Thị phần Việt Nam năm 2017, 2018, 2019, 2020: 12%, 13%, 15%, 14%. Không tô nổi cực đại hay gán kết luận tăng đều.', true);
  add(20, 'm1 t1 s1', riceVN);
  add(20, 't0', figure(trend(['2017', '2018', '2019', '2020'], [24, 23, 17, 12], 40,
    'Thị phần xuất khẩu gạo Thái Lan', '%'),
  'Thị phần Thái Lan năm 2017, 2018, 2019, 2020: 24%, 23%, 17%, 12%.', true));
  add(20, 's0', figure(rows(['GDP: 0,4 nghìn tỉ đô la Mỹ', 'Dịch vụ: 40,95%', 'Đóng góp dịch vụ: ? tỉ đô la Mỹ'],
    'GDP Việt Nam năm 2021'),
  'GDP 0,4 nghìn tỉ đô la Mỹ; dịch vụ đóng góp 40,95%. Chưa chuyển đơn vị hoặc tính giá trị đóng góp.', true));

  function route(rate, title = 'Tàu trên dòng nước') {
    return figure(text(210, 25, title, 16) +
      `<rect x="35" y="50" width="350" height="150" rx="18" fill="${pale}"/>` +
      line([80, 100], [340, 100]) + polygon([[340, 100], [328, 94], [328, 106]], green) +
      text(210, 83, 'Xuôi dòng: 15 km') +
      line([340, 160], [80, 160], orange) + polygon([[80, 160], [92, 154], [92, 166]], orange) +
      text(210, 145, 'Ngược dòng: 15 km') +
      text(210, 219, `Dòng nước: ${rate} km/h →`) + note('Vận tốc khi nước yên: 10 km/h'),
    `Tàu đi xuôi 15 km rồi ngược 15 km; vận tốc khi nước yên lặng 10 km/h, dòng nước ${rate} km/h. Không ghi vận tốc tổng hợp hay thời gian.`);
  }
  add(23, 'm1', route('x (0 ≤ x < 10)'));
  add(23, 't1 s1', route('2'));

  // Every numeric plot uses an explicit data-to-pixel transformation; unknown parameters are never substituted.
  function plane({ xmin = -4, xmax = 4, ymin = -6, ymax = 6, stepX = 2, stepY = 2, title = '' } = {}) {
    const scale = Math.min(280 / (xmax - xmin), 168 / (ymax - ymin));
    const width = (xmax - xmin) * scale, height = (ymax - ymin) * scale;
    const left = 210 - width / 2, top = 50;
    const p = (x, y) => [left + (x - xmin) / (xmax - xmin) * width, top + (ymax - y) / (ymax - ymin) * height];
    let body = text(210, 24, title, 16);
    for (let x = Math.ceil(xmin / stepX) * stepX; x <= xmax; x += stepX) {
      const a = p(x, ymin), b = p(x, ymax);
      body += line(a, b, pale);
      if (x) body += text(p(x, 0)[0], p(x, 0)[1] + 18, decimal(x), 14);
    }
    for (let y = Math.ceil(ymin / stepY) * stepY; y <= ymax; y += stepY) {
      body += line(p(xmin, y), p(xmax, y), pale);
      if (y) body += text(p(0, y)[0] - 10, p(0, y)[1] + 5, decimal(y), 14, 'end');
    }
    body += line(p(xmin, 0), p(xmax, 0), ink) + line(p(0, ymin), p(0, ymax), ink) +
      text(p(xmax, 0)[0] + 17, p(xmax, 0)[1] + 5, 'x') +
      text(p(0, ymax)[0], top - 10, 'y') + text(p(0, 0)[0] + 10, p(0, 0)[1] + 17, 'O', 14);
    function graph(a, b, color = green, gap = null) {
      const candidates = [[xmin, a * xmin + b], [xmax, a * xmax + b]];
      if (a) candidates.push([(ymin - b) / a, ymin], [(ymax - b) / a, ymax]);
      const valid = candidates.filter(([x, y]) => x >= xmin && x <= xmax && y >= ymin && y <= ymax)
        .sort((u, v) => u[0] - v[0]);
      if (valid.length < 2) return '';
      const start = valid[0], end = valid[valid.length - 1];
      if (gap !== null && gap > start[0] && gap < end[0]) {
        return line(p(...start), p(gap - 0.25, a * (gap - 0.25) + b), color) +
          line(p(gap + 0.25, a * (gap + 0.25) + b), p(...end), color);
      }
      return line(p(...start), p(...end), color);
    }
    return { body, p, graph };
  }
  const tablePlane = plane({ xmin: -3, xmax: 3, ymin: -6, ymax: 6, stepY: 2, title: 'Các điểm từ bảng hàm số' });
  add(27, 't1', figure(tablePlane.body +
    [-2, -1, 0, 1, 2].map((x, i) => circle(tablePlane.p(x, [-5, -2.5, 0, 2.5, 5][i]), 4, orange)).join('') +
    note('Chỉ vẽ các cặp (x; f(x)) đã cho'),
  'Bảng x: −2; −1; 0; 1; 2, f(x): −5; −2,5; 0; 2,5; 5. Chỉ vẽ năm cặp tọa độ đã cho trong bảng.', true));
  const linear = plane({ title: 'y = 1 − 3x' });
  add(28, 'm0', figure(linear.body + linear.graph(-3, 1),
    'Đồ thị y = 1 − 3x, trục x và y có thang số ghi rõ. Không ghi riêng đáp án hệ số a, b.', true));
  const coefficient = plane({ xmin: -1, xmax: 5, ymin: -1, ymax: 7, stepY: 1, title: 'y = ax + 3; a = ?' });
  add(28, 'm1', figure(coefficient.body + circle(coefficient.p(0, 3), 4, orange) +
    circle(coefficient.p(1, 5), 4, green) + text(300, 70, '(1; 5)') + note('Chỉ đánh dấu dữ kiện; chưa vẽ d'),
  'Hàm số y = ax + 3 có tung độ gốc 3; dữ kiện x = 1 thì y = 5. Chỉ đánh dấu các điểm đã biết, không chọn hệ số góc.', true));
  const constant = plane({ title: 'y = 0·x − 5' });
  add(28, 't0', figure(constant.body + constant.graph(0, -5),
    'Biểu diễn hàm số y = 0·x − 5 trên mặt phẳng tọa độ với cùng đơn vị dài trên hai trục.', true));
  add(28, 't1', figure(rows(['Thuê bao: 22 000 đồng/tháng', 'Cước gọi: 800 đồng/phút', 'Số phút gọi: x; tổng cước: ?'], 'Dữ kiện cước điện thoại'),
    'Cước cố định 22 000 đồng/tháng, mỗi phút gọi 800 đồng; số phút x. Chưa ghi công thức tổng cước.', true));
  add(28, 's0', figure(rows(['Thuê bao: 22 000 đồng/tháng', 'Cước gọi: 800 đồng/phút', 'Gọi: 75 phút; tổng cước: ?'], 'Dữ kiện cước điện thoại'),
    'Thuê bao 22 000 đồng/tháng, gọi 800 đồng/phút trong 75 phút. Tổng cước để chưa biết.', true));
  add(28, 's1', figure(rows(['Cố định: 36 triệu đồng/ngày', 'Mỗi xe: 1,8 triệu đồng', 'Tổng: 72 triệu đồng; số xe: ?'], 'Chi phí xưởng xe đạp'),
    'Chi phí cố định 36 triệu đồng/ngày, mỗi xe 1,8 triệu đồng; tổng chi phí 72 triệu đồng/ngày. Không ghi số xe.', true));
  const slopePoint = plane({ title: 'd qua (1; −2); hệ số góc 3' });
  add(29, 'm0', figure(slopePoint.body + circle(slopePoint.p(1, -2), 4, orange) +
    text(305, 172, '(1; −2)') + note('y = 3x + b; b = ?'),
  'Điểm đã cho (1; −2), hệ số góc 3. Chỉ vẽ điểm đã biết, không tính tung độ gốc hay vẽ thêm điểm suy ra.', true));
  const slopeIntercept = plane({ xmin: -1, xmax: 5, title: 'Hệ số góc −2; hoành độ giao trục 3' });
  add(29, 'm1', figure(slopeIntercept.body + circle(slopeIntercept.p(3, 0), 4, orange) +
    text(282, 118, '(3; 0)') + note('y = −2x + b; b = ?'),
  'Hệ số góc −2, cắt trục hoành tại hoành độ 3; chỉ đánh dấu (3; 0), không tính b.', true));
  const parallelPlot = plane({ title: 'y = −x + 1; y = −x' });
  add(29, 't0', figure(parallelPlot.body + parallelPlot.graph(-1, 1) + parallelPlot.graph(-1, 0, orange),
    'Hai đồ thị y = −x + 1 (xanh) và y = −x (cam), cùng thang tọa độ.', true));
  const crossingPlot = plane({ title: 'y = −x + 1; y = −2x + 1' });
  add(29, 't1', figure(crossingPlot.body + crossingPlot.graph(-1, 1) + crossingPlot.graph(-2, 1, orange),
    'Đồ thị y = −x + 1 (xanh), y = −2x + 1 (cam), cùng thang tọa độ.', true));
  const unknownSlope = plane({ title: 'y = mx − 5; y = (2m + 1)x + 3' });
  add(29, 's0', figure(unknownSlope.body + circle(unknownSlope.p(0, -5), 4, green) +
    circle(unknownSlope.p(0, 3), 4, orange) + note('Chỉ vẽ tung độ gốc; m = ?'),
  'Hai tung độ gốc đã cho −5 và 3. Chưa biết m nên không vẽ hai đường thẳng với một hệ số góc tự chọn.', true));
  const intersection = plane({ xmin: -3, xmax: 5, title: 'y = x; y = −x + 2' });
  add(29, 's1', figure(intersection.body + intersection.graph(1, 0, green, 1) +
    intersection.graph(-1, 2, orange, 1) + note('Giao điểm A chưa đánh dấu; x_A = ?'),
  'Vẽ hai đường thẳng theo công thức đã cho; chừa khoảng nhỏ tại giao điểm cần tìm, không đánh dấu tọa độ A hay chiếu A lên trục.', true));

  add(26, 't1', figure(rows(['Gói A: 32 000 đồng + 900 đồng/phút', 'Gói B: 38 000 đồng + 700 đồng/phút',
    'Thời gian gọi: 20 phút; cước mỗi gói: ?'], 'So sánh hai gói điện thoại'),
  'Gói A thuê bao 32 000 đồng, 900 đồng/phút; gói B thuê bao 38 000 đồng, 700 đồng/phút. Gọi 20 phút; tổng cước mỗi gói để chưa biết.', true));
  add(26, 's0', figure(rows(['Gói A: 32 000 đồng + 900 đồng/phút', 'Gói B: 38 000 đồng + 700 đồng/phút',
    'Cùng tổng cước khi gọi: ? phút'], 'So sánh hai gói điện thoại'),
  'Gói A thuê bao 32 000 đồng, 900 đồng/phút; gói B thuê bao 38 000 đồng, 700 đồng/phút. Thời gian để hai tổng cước bằng nhau chưa biết.', true));
  add(26, 's1', figure(rows(['Nam: 14h; vận tốc 12 km/h', 'Hùng: 14h10; vận tốc 18 km/h',
    'Thời gian từ khi Hùng đi đến gặp: ?'], 'Hai xe đạp cùng chiều') +
    line([85, 222], [335, 222], green) + polygon([[335, 222], [322, 216], [322, 228]], green),
  'Nam đi lúc 14h với 12 km/h; Hùng đuổi theo lúc 14h10 với 18 km/h. Không ghi khoảng cách đi trước hay thời điểm đuổi kịp.'));

  function cards(start, count) {
    const columns = count <= 12 ? 6 : 5, w = 50, gap = 10, left = 210 - (columns * (w + gap) - gap) / 2;
    let body = text(210, 25, 'Rút ngẫu nhiên một thẻ', 16);
    for (let i = 0; i < count; i++) {
      const x = left + (i % columns) * (w + gap), y = 60 + Math.floor(i / columns) * 54;
      body += `<rect x="${x}" y="${y}" width="${w}" height="40" rx="5" fill="${pale}" stroke="${green}" stroke-width="2"/>` +
        text(x + w / 2, y + 26, start + i, 17);
    }
    return body + note('Các thẻ cùng hình dạng; chưa chọn biến cố');
  }
  function dice() {
    const pip = [[0, 0], [-12, -12], [12, 12], [12, -12], [-12, 12], [-12, 0], [12, 0]];
    const indices = [[0], [1, 2], [1, 0, 2], [1, 2, 3, 4], [1, 2, 3, 4, 0], [1, 2, 3, 4, 5, 6]];
    let body = text(210, 25, 'Các mặt của xúc xắc', 16);
    indices.forEach((list, i) => {
      const x = 100 + (i % 3) * 105, y = 87 + Math.floor(i / 3) * 91;
      body += `<rect x="${x - 30}" y="${y - 30}" width="60" height="60" rx="8" fill="${pale}" stroke="${green}" stroke-width="2"/>`;
      list.forEach(j => { body += circle([x + pip[j][0], y + pip[j][1]], 4, ink); });
      body += text(x, y + 48, i + 1, 14);
    });
    return body;
  }
  add(30, 'm0 t1', figure(dice(), 'Xúc xắc sáu mặt có số chấm 1 đến 6. Không tô nổi kết quả thuận lợi hay ghi số kết quả của biến cố.', true));
  add(30, 'm1 t0 s0', figure(cards(1, 12), 'Hộp có 12 thẻ ghi số 1 đến 12; mỗi số xuất hiện một lần. Không phân loại thẻ theo nguyên tố, chính phương hay chẵn.', true));
  add(30, 's1', figure(bars(['Tiểu thuyết', 'Lịch sử', 'KHTN', 'Toán'], [4, 5, 3, 4], 8,
    '16 sách khác nhau của An', 'Sách'), 'An có 4 tiểu thuyết, 5 sách Lịch sử, 3 sách Khoa học tự nhiên (KHTN), 4 sách Toán. Chưa cộng số sách không phải Lịch sử.', true));
  const spinner = (() => {
    const center = [210, 133], radius = 94;
    let body = note('20 hình quạt bằng nhau');
    for (let i = 0; i < 20; i++) {
      const t = -Math.PI / 2 + i * Math.PI / 10, u = t + Math.PI / 10;
      const a = [210 + radius * Math.cos(t), 133 + radius * Math.sin(t)];
      const b = [210 + radius * Math.cos(u), 133 + radius * Math.sin(u)];
      body += `<path d="M ${center} L ${a} A ${radius} ${radius} 0 0 1 ${b} Z" fill="${i % 2 ? pale : '#ffffff'}" stroke="${green}"/>` +
        text(210 + 76 * Math.cos((t + u) / 2), 138 + 76 * Math.sin((t + u) / 2), i + 1, 14);
    }
    body += polygon([[210, 35], [204, 12], [216, 12]], orange);
    return figure(body, 'Vòng quay có 20 hình quạt bằng nhau, ghi số 1 đến 20 một lần. Mũi tên đặt trên ranh giới, không chỉ sẵn một kết quả thuận lợi.', true);
  })();
  add(31, 'm0', spinner);
  const candies = (() => {
    let body = text(210, 25, 'Lấy ngẫu nhiên một viên kẹo', 16);
    [[5, ink, 'Đen: 5 viên'], [3, '#bf5146', 'Đỏ: 3 viên'], [7, '#ffffff', 'Trắng: 7 viên']].forEach(([n, color, label], row) => {
      const y = 70 + row * 57;
      body += text(25, y + 5, label, 14, 'start');
      for (let i = 0; i < n; i++) body += circle([160 + i * 33, y], 11, color);
    });
    return figure(body + note('Chỉ khác màu; chưa tính xác suất'),
      'Túi có 5 kẹo đen, 3 kẹo đỏ, 7 kẹo trắng giống nhau trừ màu. Hiển thị đúng số viên, không tô nổi biến cố.', true);
  })();
  add(31, 'm1 t0 s0', candies);
  add(31, 't1 s1', figure(cards(10, 15), 'Hộp có 15 thẻ giống nhau ghi các số 10 đến 24. Không phân loại hay đếm kết quả thuận lợi.', true));
  add(32, 'm0 t0 s0', figure(bars(['0–19', '20–39', '40–59', 'Trên 60'], [17, 38, 19, 4], 40,
    '78 quảng cáo — thời lượng (giây)', 'Số lượt'),
  '78 quảng cáo: 17 dài 0–19 giây, 38 dài 20–39 giây, 19 dài 40–59 giây, 4 trên 60 giây. Không ghi xác suất hoặc gộp sẵn các khoảng.', true));
  add(32, 'm1', figure(rows(['Kiểm tra: 600 điều hòa', 'Phát hiện lỗi: 5 chiếc', 'Xác suất thực nghiệm: ?'], 'Kết quả kiểm tra'),
    'Kiểm tra 600 điều hòa, thấy 5 chiếc lỗi; không tính tỉ lệ lỗi.', true));
  add(32, 't1 s1', figure(rows(['Mẫu: 600 điều hòa; 5 chiếc lỗi', 'Lô cần dự đoán: 1 500 chiếc', 'Số lỗi / không lỗi dự đoán: ?'], 'Từ mẫu kiểm tra đến lô mới'),
    'Mẫu kiểm tra 600 điều hòa có 5 chiếc lỗi; dùng tỉ lệ này dự đoán lô 1 500 chiếc. Số lỗi và không lỗi dự đoán để chưa biết.', true));

  function pairTriangles({ names = ['A', 'B', 'C', 'M', 'N', 'P'], isosceles = false, extra = '' } = {}) {
    const a = [isosceles ? 120 : 100, 55], b = [40, 200], c = [200, 200];
    const m = [isosceles ? 310 : 300, 127.5], n = [270, 200], p = [350, 200];
    const body = triangle(a, b, c, names.slice(0, 3)) + triangle(m, n, p, names.slice(3)) +
      (isosceles ? tick(a, b) + tick(a, c) + tick(m, n, 2) + tick(m, p, 2) +
        angle(a, b, c) + angle(m, n, p) : '') + extra;
    return { body, points: [a, b, c, m, n, p] };
  }
  add(33, 'm0', figure(pairTriangles().body + note('A ↔ M; B ↔ N; C ↔ P'),
    'Giả thiết ΔABC ∼ ΔMNP với đúng tương ứng A–M, B–N, C–P. Không đổi riêng thứ tự một tam giác.'));
  const isoPair = figure(pairTriangles({ isosceles: true }).body + note('∠BAC = ∠PMN; AB = 2MN'),
    'ABC cân tại A, MNP cân tại M; góc BAC bằng góc PMN, AB = 2MN. Chưa ghi tỉ số đồng dạng hay NP/BC.');
  add(33, 'm1 t1 s1', isoPair);
  add(33, 't0 s0', figure(midpoints(['P', 'N', 'M']),
    'ABC không cân; M là trung điểm BC, N là trung điểm CA, P là trung điểm AB. Vẽ tam giác APN theo đúng thứ tự, không ghi tỉ số AP/AB.'));

  const similarSides = (() => {
    const a = [80, 70], b = [55, 195], c = [185, 195], m = [290, 65], n = [260, 210], p = [390, 210];
    return figure(triangle(a, b, c, ['', '', '']) + triangle(m, n, p, ['', '', '']) +
      edge(a, b, '4 cm', -26) + edge(a, c, '8 cm', 25, -5) + edge(b, c, '10 cm', 0, 24) +
      text(305, 32, 'Chu vi: 33 cm') +
      edge(m, n, '?', -14) + edge(m, p, '?', 14) + edge(n, p, '?', 0, 24) +
      text(120, 45, 'Tam giác thứ nhất', 14) + text(315, 249, 'Tam giác thứ hai', 14),
    'Hai tam giác đồng dạng; các cạnh tam giác thứ nhất 4 cm, 8 cm, 10 cm; chu vi tam giác thứ hai 33 cm. Không ghi cạnh hay tỉ số tính được.');
  })();
  add(34, 'm0 t1 s0', similarSides);
  const onRays = figure(splitTriangle(['M', 'N'], 10 / 12, 8 / 15, ['10 cm', '', '8 cm', ''],
    note('AB = 12 cm; AC = 15 cm; nối MN')),
  'AB = 12 cm, AC = 15 cm; M trên tia AB với AM = 10 cm, N trên tia AC với AN = 8 cm. Vẽ MN để xét tương ứng ΔABC và ΔANM.');
  add(34, 'm1 t0', onRays);
  const posts = (() => {
    const a = [95, 210], b = [330, 210], c = [95, 60], d = [330, 110];
    const i = [236, 150], foot = [236, 210];
    return figure(line(a, b, ink) + line(a, c) + line(b, d) + line(c, b, orange) + line(d, a, orange) +
      point(i, 'I', 12, -12) + line(i, foot, green, '5 4') +
      right(a, c, b) + right(b, d, a) + right(foot, i, a) +
      text(58, 140, '3 m') + text(367, 166, '2 m') + text(259, 185, '? m') +
      note('Hai cột thẳng đứng trên mặt đất phẳng'),
    'Hai cột cao 3 m và 2 m; mỗi dây nối đỉnh một cột với chân cột kia. I là giao điểm hai dây; chiều cao từ I tới mặt đất để chưa biết.');
  })();
  add(34, 's1', posts);
  function rightTriangle({ names = ['', '', ''], vertical = '', base = '', hyp = '', acute = '', ratio = 1.25 } = {}) {
    const width = Math.min(180, 155 * ratio);
    const a = [105, 205], b = [105 + width, 205], c = [105, 205 - width / ratio];
    return triangle(a, b, c, names) + right(a, b, c) +
      (vertical ? edge(a, c, vertical, -33) : '') +
      (base ? edge(a, b, base, 0, 24) : '') +
      (hyp ? edge(b, c, hyp, 25, -12) : '') +
      (acute ? angle(b, a, c) + text(b[0] - 55, b[1] - 12, acute) : '');
  }
  add(35, 'm0', figure(rightTriangle({ vertical: '4', base: 'y = ?', hyp: '5', ratio: 0.75 }),
    'Tam giác vuông có một cạnh góc vuông 4, cạnh huyền 5; cạnh góc vuông còn lại y chưa biết.'));
  const pythRectangle = figure(quad([ra, rb, rc, rd], ['', '', '', '']) +
    right(ra, rb, rd) + line(ra, rc, orange) + edge(ra, rd, '8 cm', -30) +
    edge(ra, rb, 'Chiều dài = ?', 0, -15) + text(221, 143, '17 cm'),
  'Hình chữ nhật rộng 8 cm, đường chéo 17 cm. Chiều dài và diện tích chưa biết.');
  add(35, 'm1 s1', pythRectangle);
  add(35, 't0', figure(rightTriangle({ names: ['A', 'B', 'C'] }),
    'Tam giác ABC vuông tại A; cạnh huyền là BC. Chỉ đánh dấu góc vuông, không ghi đẳng thức cần đánh giá.'));
  add(35, 't1', figure(text(210, 25, 'Ba độ dài đã cho', 16) +
    line([85, 78], [145, 78]) + text(115, 65, '1 cm') +
    line([230, 78], [290, 78]) + text(260, 65, '1 cm') +
    line([120, 160], [240, 160], orange) + text(180, 144, '2 cm') +
    note('Xét khả năng ghép thành tam giác'),
  'Ba đoạn dài 1 cm, 1 cm, 2 cm được vẽ riêng, cùng thang độ dài, để xét khả năng ghép thành tam giác.'));
  add(35, 's0', figure(rightTriangle({ vertical: '√5', base: '2√5', hyp: 'z = ?', ratio: 2 }),
    'Tam giác vuông có hai cạnh góc vuông 2√5 và √5, cạnh huyền z chưa biết.'));

  function smallRight(a, b, c, names = ['', '', '']) {
    return triangle(a, b, c, names) + right(a, b, c);
  }
  const va = [75, 205], vb = [110, 205], vc = [75, 106];
  const wa = [260, 205], wb = [312.5, 205], wc = [260, 56.5];
  add(36, 'm0', figure(smallRight(va, vb, vc) + smallRight(wa, wb, wc) +
    edge(va, vb, '1', 0, 24) + edge(vb, vc, '3', 18, -10) +
    edge(wa, wb, '1,5', 0, 24) + edge(wb, wc, '4,5', 19, -10) +
    text(122, 70, 'Tam giác nhỏ', 14) + text(308, 35, 'Tam giác lớn', 14),
  'Hai tam giác vuông có cạnh huyền 3 và 4,5, cạnh góc vuông tương ứng 1 và 1,5. Không ghi tỉ số đồng dạng.'));
  const pairedRectangles = (() => {
    const a = [70, 105], b = [125, 105], c = [125, 220], d = [70, 220];
    const ap = [255, 50], bp = [330, 50], cp = [330, 220], dp = [255, 220];
    return figure(quad([a, b, c, d]) + quad([ap, bp, cp, dp], ['A′', 'B′', 'C′', 'D′']) +
      line(a, c, orange) + line(bp, dp, orange) + right(a, b, d) + right(ap, bp, dp) +
      text(100, 80, 'S = 2 m²') + text(292, 28, 'A′B′ = 2AB') +
      text(155, 43, 'AC = 3AB', 14) + text(158, 63, 'B′D′ = 3A′B′', 14),
    'Hình chữ nhật ABCD và A′B′C′D′: AC = 3AB, B′D′ = 3A′B′, A′B′ = 2AB; diện tích ABCD = 2 m². Chưa ghi diện tích hoặc tỉ số diện tích hình thứ hai.');
  })();
  add(36, 'm1 s1', pairedRectangles);
  const angleTriangles = (() => {
    const a = [55, 210], b = [140, 210], c = [55, 63];
    const d = [250, 210], e = [305, 210], f = [250, 59];
    return figure(smallRight(a, b, c) + smallRight(d, e, f) +
      angle(b, a, c) + text(111, 184, '60°') + angle(e, d, f) + text(278, 184, '70°'),
    'Hai tam giác vuông: một góc nhọn đã cho 60°, góc nhọn ở tam giác kia 70°. Mỗi góc được ghi theo dữ kiện của tam giác tương ứng.');
  })();
  add(36, 't0', angleTriangles);
  const altitudePair = (() => {
    const a = [95, 65], b = [35, 200], c = [175, 200], h = [95, 200];
    const ap = [295, 40], bp = [230, 210], cp = [385, 210], hp = [295, 210];
    return figure(triangle(a, b, c) + triangle(ap, bp, cp, ['A′', 'B′', 'C′']) +
      line(a, h, orange) + line(ap, hp, orange) + right(h, a, c) + right(hp, ap, cp) +
      point(h, 'H', 0, 21) + point(hp, 'H′', 0, 21) + note('ΔA′B′C′ ∼ ΔABC, tỉ số k'),
    'ΔA′B′C′ ∼ ΔABC theo tỉ số k; AH, A′H′ là đường cao tương ứng. Không ghi tỉ số hai đường cao như giả thiết.');
  })();
  add(36, 't1', altitudePair);
  const distancePair = (() => {
    const a = [45, 205], m = [45, 105], b = [180, 205];
    const ap = [240, 205], mp = [240, 105], bp = [375, 205];
    return figure(smallRight(a, b, m, ['A', 'B', 'M']) +
      smallRight(ap, bp, mp, ['A′', 'B′', 'M′']) +
      angle(m, a, b) + angle(mp, ap, bp) +
      edge(a, m, '2 m', -25) + edge(a, b, 'AB = ?', 0, 24) +
      edge(ap, mp, '1 cm', -28) + edge(ap, bp, '5 cm', 0, 24) +
      text(210, 28, '∠A′M′B′ = ∠AMB'),
    'AM = 2 m, AM ⟂ AB; A′M′B′ vuông tại A′, A′M′ = 1 cm, A′B′ = 5 cm; góc A′M′B′ bằng AMB. Khoảng cách AB chưa biết.');
  })();
  add(36, 's0', distancePair);

  const perspective = figure(splitTriangle(['A′', 'B′'], 0.5, 0.5, ['', '', '', ''],
    tick(A, dmid) + tick(dmid, B) + tick(A, emid, 2) + tick(emid, C, 2), ['O', 'A', 'B']),
  'O không thuộc đường thẳng AB; A′ là trung điểm OA, B′ là trung điểm OB, cùng nằm trên các tia OA, OB. Không ghi tỉ số phối cảnh hay độ dài.');
  add(37, 'm0 m1 t0 t1 s0 s1', perspective);

  function triangularPyramid(lamp = false) {
    const s = [210, 45], m = [90, 205], n = [325, 205], p = [250, 125], o = [222, 178];
    let body = polygon([s, m, n]) + polygon([s, n, p], '#edf5ef') +
      line(m, p, green, '5 4') + line(s, p) +
      point(s, lamp ? '' : 'S') + point(m, lamp ? '' : 'M', -13, 18) +
      point(n, lamp ? '' : 'N', 13, 18) + point(p, lamp ? '' : 'P', 15, -2);
    if (lamp) {
      body += text(210, 25, 'Đèn: mọi cạnh đều 20 cm', 16) +
        edge(s, m, '20 cm', -30) + edge(s, n, '20 cm', 31, -8) + edge(m, n, '20 cm', 0, 25) +
        note('Ba mặt bên; diện tích giấy = ?');
    } else {
      body += line(s, o, orange, '5 4') + point(o, 'O', -15, 6) +
        line(o, [245, 178], green, '5 4') + right(o, s, [245, 178]) +
        text(181, 137, '5 cm') + edge(m, n, '6 cm', 0, 25) +
        note('Đáy MNP là tam giác đều');
    }
    return body;
  }
  const pyramid3 = figure(triangularPyramid(),
    'Hình chóp tam giác đều S.MNP, cạnh đáy 6 cm, chiều cao SO = 5 cm; O là tâm đáy. Không ghi đường cao đáy, diện tích hay thể tích tính được.');
  add(38, 'm0 m1 t1', pyramid3);
  const lamp = figure(triangularPyramid(true),
    'Đèn hình chóp tam giác đều có mọi cạnh 20 cm; cần diện tích giấy dán ba mặt bên. Không ghi chiều cao mặt bên hay diện tích đã tính.');
  add(38, 't0 s1', lamp);
  const baseAltitude = (() => {
    const m = [95, 205], n = [325, 205], p = [210, 50], h = lerp(m, n);
    return figure(triangle(p, m, n, ['P', 'M', 'N']) + line(p, h, orange) +
      point(h, 'H', 0, 21) + right(h, p, n) +
      tick(p, m) + tick(p, n) + tick(m, n) +
      edge(m, n, '6 cm', 0, -12) + text(242, 132, 'PH = ?') +
      note('Đáy MNP của hình chóp S.MNP'),
    'Hình chóp tam giác đều S.MNP có cạnh đáy 6 cm, chiều cao hình chóp 5 cm. Phóng riêng tam giác đều MNP và đường cao PH cần tìm; chưa ghi giá trị PH.');
  })();
  add(38, 's0', baseAltitude);
  function squarePyramid({ named = true, edgeLabel = '10 cm', heightLabel = '', slantLabel = '13 cm' } = {}) {
    const s = [210, 40], a = [90, 190], b = [260, 220], c = [345, 155], d = [175, 125];
    const o = [217.5, 172.5], h = lerp(a, b);
    let body = polygon([s, a, b]) + polygon([s, b, c], '#edf5ef') +
      line(c, d, green, '5 4') + line(d, a, green, '5 4') + line(s, d, green, '5 4') +
      point(s, named ? 'S' : '') + point(a, named ? 'A' : '', -13, 18) +
      point(b, named ? 'B' : '', 0, 21) + point(c, named ? 'C' : '', 15, 0) +
      point(d, named ? 'D' : '', -15, -3) + edge(a, b, edgeLabel, -40, 22);
    if (slantLabel) {
      body += line(s, h, orange) + point(h, 'H', -4, 18) + right(h, s, b) +
        tick(a, h) + tick(h, b) + text(165, 156, slantLabel);
    }
    if (heightLabel) {
      body += line(s, o, orange, '5 4') + point(o, 'O', 16, 4) +
        line(o, [245, 177], green, '5 4') + right(o, s, [245, 177]) +
        text(242, 112, heightLabel);
    }
    return body;
  }
  add(39, 'm0 t0 s0', figure(squarePyramid() + text(100, 25, 'Chóp tứ giác đều', 14),
    'Hình chóp tứ giác đều S.ABCD: đáy vuông cạnh 10 cm; trung đoạn SH = 13 cm, H là trung điểm AB. Không ghi diện tích xung quanh hay toàn phần.'));
  add(39, 'm1 t1', figure(squarePyramid({ named: false, edgeLabel: '3 cm', heightLabel: '3 cm', slantLabel: '' }) +
    text(210, 25, 'Bánh ít dạng chóp tứ giác đều', 16),
    'Bánh ít dạng hình chóp tứ giác đều, cạnh đáy 3 cm và chiều cao 3 cm. Không ghi thể tích hay trung đoạn.'));
  const concrete = (() => {
    const s = [210, 35], a = [90, 170], b = [260, 200], c = [345, 135], d = [175, 105];
    const aa = [90, 210], bb = [260, 240], cc = [345, 175], dd = [175, 145], o = [217.5, 152.5];
    return figure(polygon([a, b, bb, aa]) + polygon([b, c, cc, bb], '#edf5ef') +
      line(aa, dd, green, '5 4') + line(dd, cc, green, '5 4') + line(d, dd, green, '5 4') +
      polygon([s, a, b]) + polygon([s, b, c], '#edf5ef') +
      line(a, d, green, '5 4') + line(d, c, green, '5 4') + line(s, d, green, '5 4') +
      line(s, o, orange, '5 4') + text(252, 93, '100 cm') +
      line([365, 135], [365, 175], ink) + text(374, 159, '25 cm', 14, 'start') +
      edge(aa, bb, '40 cm', -2, 20) + text(210, 25, 'Khối bê tông'),
    'Phần dưới là hình hộp chữ nhật đáy vuông cạnh 40 cm, cao 25 cm; phần trên là chóp tứ giác đều cùng đáy vuông cạnh 40 cm, cao 100 cm. Chưa ghi thể tích từng phần hay tổng thể tích.');
  })();
  add(39, 's1', concrete);

  window.GeometryExercises.register(8, registry);
})();
