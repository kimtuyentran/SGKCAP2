(function () {
  'use strict';

  const C = { green: '#16766a', pale: '#dceee3', orange: '#e4ac62', ink: '#213c44' };
  const registry = {};
  const rad = n => n * Math.PI / 180;
  const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
  const mul = (a, k) => [a[0] * k, a[1] * k];
  const mid = (a, b) => mul(add(a, b), 0.5);
  const distance = (a, b) => Math.hypot(...sub(a, b));
  const unit = a => mul(a, 1 / Math.hypot(...a));
  const text = (x, y, value, size = 15, anchor = 'middle') =>
    window.MathFormat.svgText(x, y, value, size, C.ink, anchor);
  const line = (a, b, color = C.green, dash = '') =>
    `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${color}" stroke-width="2"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  const polygon = (points, fill = C.pale) =>
    `<polygon points="${points.map(p => p.join(',')).join(' ')}" fill="${fill}" stroke="${C.green}" stroke-width="2" stroke-linejoin="round"/>`;
  const dot = p => `<circle cx="${p[0]}" cy="${p[1]}" r="3" fill="${C.ink}"/>`;
  const rect = (x, y, w, h, fill = C.pale) => polygon([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], fill);
  const note = value => text(210, 242, value, 15);
  function put(key, body, caption) {
    if (registry[key]) throw new Error(`Trùng hình Toán 7: ${key}`);
    registry[key] = { body, caption: `${caption} Hình minh họa, không theo tỉ lệ.` };
  }
  function tick(a, b, count = 1) {
    const u = unit(sub(b, a)), v = [-u[1] * 5, u[0] * 5];
    let out = '';
    for (let i = 0; i < count; i++) {
      const p = add(mid(a, b), mul(u, (i - (count - 1) / 2) * 5));
      out += line(sub(p, v), add(p, v), C.ink);
    }
    return out;
  }
  function right(p, a, b, size = 10) {
    const u = mul(unit(sub(a, p)), size), v = mul(unit(sub(b, p)), size);
    return `<path d="M${add(p, u)} L${add(add(p, u), v)} L${add(p, v)}" fill="none" stroke="${C.ink}" stroke-width="1.5"/>`;
  }
  function angle(p, a, b, label = '', radius = 23, labelRadius = radius + 17) {
    let start = Math.atan2(a[1] - p[1], a[0] - p[0]);
    let delta = Math.atan2(b[1] - p[1], b[0] - p[0]) - start;
    while (delta > Math.PI) delta -= 2 * Math.PI;
    while (delta < -Math.PI) delta += 2 * Math.PI;
    const point = (r, t) => [p[0] + r * Math.cos(t), p[1] + r * Math.sin(t)];
    const s = point(radius, start), e = point(radius, start + delta);
    const l = point(labelRadius, start + delta / 2);
    return `<path d="M${s} A${radius},${radius} 0 0 ${delta > 0 ? 1 : 0} ${e}" fill="none" stroke="${C.orange}" stroke-width="2"/>` +
      (label ? text(l[0], l[1] + 5, label, 14) : '');
  }
  function vertex(p, name, center, offset = 19) {
    const q = add(p, mul(unit(sub(p, center)), offset));
    return dot(p) + text(q[0], q[1] + 5, name);
  }
  function triangle(points, names = 'ABC', labels = [], ticks = [], rightIndex = -1) {
    const center = mul(points.reduce(add, [0, 0]), 1 / 3);
    let out = polygon(points);
    points.forEach((p, i) => {
      out += vertex(p, names[i], center);
      if (i === rightIndex) out += right(p, points[(i + 1) % 3], points[(i + 2) % 3]);
      else if (labels[i]) out += angle(p, points[(i + 1) % 3], points[(i + 2) % 3], labels[i]);
    });
    ticks.forEach(([i, j, count]) => { out += tick(points[i], points[j], count); });
    return out;
  }
  // Coordinates are derived from angles or side lengths, not from the displayed answer.
  function fit(points, box = [65, 38, 290, 162]) {
    const xs = points.map(p => p[0]), ys = points.map(p => p[1]);
    const minX = Math.min(...xs), minY = Math.min(...ys);
    const w = Math.max(...xs) - minX, h = Math.max(...ys) - minY;
    const scale = Math.min(box[2] / w, box[3] / h);
    return points.map(p => [box[0] + (box[2] - w * scale) / 2 + (p[0] - minX) * scale,
      box[1] + (box[3] - h * scale) / 2 + (p[1] - minY) * scale]);
  }
  function angles(a, b, box) {
    const ac = Math.sin(rad(b)) / Math.sin(rad(180 - a - b));
    return fit([[0, 0], [1, 0], [ac * Math.cos(rad(a)), -ac * Math.sin(rad(a))]], box);
  }
  function sides(ab, bc, ca, box) {
    const x = (ab * ab + ca * ca - bc * bc) / (2 * ab);
    return fit([[0, 0], [ab, 0], [x, -Math.sqrt(ca * ca - x * x)]], box);
  }
  function sideLabel(a, b, value, center, offset = 17) {
    const m = mid(a, b), d = sub(b, a), n = unit([-d[1], d[0]]);
    const sign = (m[0] - center[0]) * n[0] + (m[1] - center[1]) * n[1] >= 0 ? 1 : -1;
    const p = add(m, mul(n, offset * sign));
    return text(p[0], p[1] + 5, value, 14);
  }
  function sideLabels(p, values) {
    const center = mul(p.reduce(add, [0, 0]), 1 / 3);
    return values.map((value, i) => value ? sideLabel(p[i], p[(i + 1) % 3], value, center) : '').join('');
  }
  function twoTriangles(config) {
    const boxes = [[30, 48, 150, 140], [240, 48, 150, 140]];
    let out = '';
    boxes.forEach((box, k) => {
      const p = config.sides ? sides(...config.sides, box) : angles(...config.angles, box);
      out += triangle(p, (config.names || ['ABC', 'DEF'])[k],
        (config.labels || [[], []])[k], config.ticks || [], config.right === undefined ? -1 : config.right);
      if (config.sideLabels) out += sideLabels(p, config.sideLabels[k]);
    });
    return out + (config.note ? note(config.note) : '');
  }
  function intersect(theta, known, oppositeOnly = false) {
    const o = [210, 127], ray = a => [210 + 165 * Math.cos(rad(a)), 127 - 105 * Math.sin(rad(a))];
    // Use one uniform scale so the angle really is theta.
    const p = a => [o[0] + 125 * Math.cos(rad(a)), o[1] - 125 * Math.sin(rad(a))];
    let out = line(ray(0), ray(180)) + line(p(theta), p(theta + 180)) + dot(o) + text(221, 150, 'O');
    out += angle(o, p(0), p(theta), known) + angle(o, p(180), p(theta + 180), '?');
    if (!oppositeOnly) out += angle(o, p(theta), p(180), '?', 28) + angle(o, p(theta + 180), p(0), '?', 28);
    return out;
  }
  function adjacent(theta, first, second, extra = '') {
    const o = [210, 190], x = [370, 190], y = [50, 190];
    const t = [210 + 150 * Math.cos(rad(theta)), 190 - 150 * Math.sin(rad(theta))];
    return line(x, y) + line(o, t) + dot(o) + text(210, 213, 'O') +
      angle(o, x, t, first, 31, 57) + angle(o, t, y, second, 42, 68) + note(extra);
  }
  function bisector(degrees, given, names = ['x', 'y', 't']) {
    const o = [100, 202], ray = a => [100 + 245 * Math.cos(rad(a)), 202 - 170 * Math.sin(rad(a))];
    const end = a => [100 + 175 * Math.cos(rad(a)), 202 - 175 * Math.sin(rad(a))];
    const x = end(0), y = end(degrees), t = end(degrees / 2);
    return line(o, x) + line(o, y) + line(o, t, C.orange) +
      text(85, 220, 'O') + text(x[0] + 13, x[1] + 5, names[0]) +
      text(y[0], y[1] - 12, names[1]) + text(t[0] + 14, t[1], names[2]) +
      angle(o, x, t, '?', 40, 62) + angle(o, t, y, '', 40) +
      angle(o, x, y, '', 90) + text(ray(degrees / 2)[0] + 20, 32, given, 16) +
      note('Ot là tia phân giác');
  }
  function transversal(theta, mode, first, second, given = '') {
    const top = [240, 75], h = 100, bottom = [240 - h / Math.tan(rad(theta)), 175];
    const u = [Math.cos(rad(theta)), -Math.sin(rad(theta))];
    const end = (p, k) => add(p, mul(u, k));
    const east = p => add(p, [100, 0]), west = p => add(p, [-100, 0]);
    let out = line([35, 75], [385, 75]) + line([35, 175], [385, 175]) +
      line(end(bottom, -42), end(top, 42), C.ink) + text(387, 66, 'a') +
      text(387, 166, 'b') + text(end(top, 52)[0] + 12, end(top, 52)[1], 'c');
    if (mode === 'alternate') {
      out += angle(top, west(top), end(top, -80), first) +
        angle(bottom, east(bottom), end(bottom, 80), second);
    } else if (mode === 'same') {
      out += angle(top, east(top), end(top, -80), first, 25, 45) +
        angle(bottom, east(bottom), end(bottom, 80), second, 25, 45);
    } else {
      out += angle(top, east(top), end(top, 80), first) +
        angle(bottom, east(bottom), end(bottom, 80), second);
    }
    return out + note(given);
  }
  function perpendicularLines(question) {
    let out = line([70, 65], [365, 65]) + line([70, 175], [365, 175]) +
      line([160, 25], [160, 210], C.ink);
    out += right([160, 65], [200, 65], [160, 25]) + right([160, 175], [200, 175], [160, 135]);
    return out + text(380, 70, 'a') + text(380, 180, 'b') + text(146, 28, 'c') + note(question);
  }
  function parallelThree() {
    return [60, 120, 180].map((y, i) => line([55, y], [365, y]) + text(382, y + 5, ['a', 'c', 'b'][i])).join('') +
      text(210, 24, 'a ∥ c ; b ∥ c ; a ≠ b') + note('Relation entre a et b : ?'.replace('Relation entre', 'Quan hệ giữa').replace('et', 'và'));
  }
  function isosceles(apex, labels, options = {}) {
    const height = 150, half = height * Math.tan(rad(apex / 2));
    const p = fit([[0, -height], [-half, 0], [half, 0]], [70, 36, 280, 164]);
    let out = triangle(p, options.names || 'ABC', labels,
      [[0, 1, 1], [0, 2, 1]]);
    if (options.midpoint) {
      const m = mid(p[1], p[2]);
      out += line(p[0], m, C.orange) + dot(m) + text(m[0], m[1] + 22, options.midpoint);
      if (options.baseTicks) out += tick(p[1], m, 2) + tick(m, p[2], 2);
      if (options.right) out += right(m, p[0], p[2]);
      if (options.bisect) out += angle(p[0], p[1], m, '', 28) + angle(p[0], m, p[2], '', 28);
    }
    return out + (options.note ? note(options.note) : '');
  }
  function perpendicularBisector(given, unknown, drawLine = true) {
    const a = [85, 192], b = [335, 192], m = [210, 192], p = [210, 45];
    let out = line(a, b) + line(p, a) + line(p, b) + tick(a, m, 1) + tick(m, b, 1);
    if (drawLine) out += line([210, 23], [210, 216], C.orange) + right(m, p, b);
    out += dot(p) + dot(m) + text(71, 204, 'A') + text(349, 204, 'B') +
      text(224, 211, 'M') + text(210, 30, 'P') + text(128, 112, given) + text(303, 112, unknown);
    return out;
  }
  function altitude(givenAH, givenAB, third = '') {
    const a = [165, 42], h = [165, 198];
    let b = [325, 198], c = [65, 198];
    if (givenAH === '6 m' && givenAB === '8 m') b = [165 + 156 * Math.sqrt(28) / 6, 198];
    if (third) { b = [65, 198]; c = [165 + 156 * Math.sqrt(64) / 6, 198]; }
    let out = line([35, 198], [390, 198]) + line(a, h, C.orange) + line(a, b) +
      right(h, a, b) + text(a[0], 26, 'A') + text(165, 220, 'H') + text(b[0], 220, 'B') + text(391, 195, third ? 'BC' : 'd');
    out += text(147, 124, givenAH, 15, 'end') + text((a[0] + b[0]) / 2 + (b[0] > a[0] ? 20 : -20), 115, givenAB);
    if (third) out += line(a, c) + text(c[0], 220, 'C') + text(310, 110, third);
    return out;
  }
  function rods(lengths, title = '') {
    let out = '';
    lengths.forEach((length, i) => {
      const y = 55 + i * 57, end = [65 + length * 24, y];
      out += line([65, y], end, i === 1 ? C.orange : C.green) + dot([65, y]) + dot(end) +
        text((65 + end[0]) / 2, y - 10, `${length} cm`);
    });
    return out + note(title);
  }
  function median(given, question) {
    const p = [[175, 37], [55, 199], [350, 199]], m = mid(p[1], p[2]);
    const g = mul(p.reduce(add, [0, 0]), 1 / 3);
    let out = triangle(p) + line(p[0], m, C.orange) + tick(p[1], m, 1) + tick(m, p[2], 1);
    [1, 2].forEach(i => { out += line(p[i], mid(p[0], p[3 - i]), C.green, '4 4'); });
    out += dot(g) + text(g[0] + 17, g[1] - 2, 'G') + text(m[0], 222, 'M');
    return out + text(295, 64, given, 15) + note(question);
  }
  const baseTriangle = () => [[78, 201], [350, 201], [160, 37]];
  function foot(p, a, b) {
    const d = sub(b, a), k = (sub(p, a)[0] * d[0] + sub(p, a)[1] * d[1]) / (d[0] * d[0] + d[1] * d[1]);
    return add(a, mul(d, k));
  }
  function incenterDiagram(known, box) {
    const p = box ? fit(baseTriangle(), box) : baseTriangle();
    const weights = [distance(p[1], p[2]), distance(p[0], p[2]), distance(p[0], p[1])];
    const total = weights.reduce((a, b) => a + b, 0);
    const i = mul(p.reduce((a, v, k) => add(a, mul(v, weights[k])), [0, 0]), 1 / total);
    let out = triangle(p) + dot(i) + text(i[0] + 12, i[1] - 9, 'I', 14);
    p.forEach(v => { out += line(v, i, C.green, '4 4'); });
    [0, 1, 2].forEach(k => {
      const a = p[k], b = p[(k + 1) % 3], h = foot(i, a, b), m = mid(i, h);
      out += line(i, h, C.orange) + right(h, i, b, box ? 6 : 8) +
        text(m[0] + (k === 0 ? 17 : k === 1 ? 18 : -16), m[1] + 5, k === 2 ? known : '?', 14);
    });
    return out;
  }
  function circumcenterDiagram(known = '', box, showBisectors = true) {
    const p = box ? angles(65, 55, box) : angles(65, 55);
    const [a, b, c] = p, d = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1]));
    const sq = v => v[0] * v[0] + v[1] * v[1];
    const o = [(sq(a) * (b[1] - c[1]) + sq(b) * (c[1] - a[1]) + sq(c) * (a[1] - b[1])) / d,
      (sq(a) * (c[0] - b[0]) + sq(b) * (a[0] - c[0]) + sq(c) * (b[0] - a[0])) / d];
    let out = triangle(p) + dot(o) + text(o[0] + 12, o[1] - 9, 'O', 14);
    p.forEach((v, k) => {
      out += line(o, v, C.orange);
      if (known) {
        const m = mid(o, v);
        out += text(m[0] + (k === 1 ? 12 : -13), m[1] - 7, k === 0 ? known : '?', 14);
      }
      if (showBisectors) {
        const next = p[(k + 1) % 3], m = mid(v, next), direction = mul(unit(sub(o, m)), box ? 14 : 27);
        out += line(sub(m, direction), add(o, direction), C.green, '4 4') +
          right(m, o, next, box ? 6 : 8) + tick(v, m, 1) + tick(m, next, 1);
      }
    });
    return out;
  }
  function rightTriangleQuestion(rightName = 'A', labels = []) {
    const p = angles(90, 34, [65, 40, 270, 156]);
    const names = rightName === 'B' ? 'BAC' : 'ABC';
    return triangle(p, names, labels, [], 0);
  }
  function prism(base, heightLabel, baseLabels = [], notes = [], box = [95, 45, 205, 145]) {
    // Oblique projection of a right prism; translated bases preserve incidence.
    const lower = fit(base, box), shift = [40, -30], upper = lower.map(p => add(p, shift));
    let out = polygon(lower);
    for (let i = 0; i < lower.length; i++) {
      const j = (i + 1) % lower.length;
      out += polygon([lower[i], lower[j], upper[j], upper[i]], i % 2 ? C.pale : '#ffffff');
    }
    out += polygon(upper) + lower.map((p, i) => line(p, upper[i])).join('');
    const center = mul(lower.reduce(add, [0, 0]), 1 / lower.length);
    baseLabels.forEach((value, i) => {
      if (value) out += sideLabel(lower[i], lower[(i + 1) % lower.length], value, center, 18);
    });
    out += text(upper[lower.length - 1][0] + 35, upper[lower.length - 1][1] + 20, heightLabel, 14);
    notes.forEach((value, i) => { out += text(210, 216 + i * 22, value, 14); });
    return out;
  }
  function boxDiagram(a, b, h, question, cube = false) {
    const p = [[90, 100], [278, 100], [333, 58], [145, 58]];
    const q = p.map(v => add(v, [0, 100]));
    let out = polygon([p[0], p[1], q[1], q[0]]) + polygon([p[1], p[2], q[2], q[1]], '#ffffff') + polygon(p);
    out += line(q[0], q[3], C.green, '4 4') + line(q[3], q[2], C.green, '4 4') + line(q[3], p[3], C.green, '4 4');
    out += text(184, 222, a, 15) + text(326, 152, b, 15) + text(67, 155, h, 15);
    if (cube) out += text(210, 28, 'Hình lập phương', 16);
    return out + note(question);
  }
  function sector(fraction, title, labels = '', unknown = '') {
    const o = [155, 125], r = 83, a = -Math.PI / 2, b = a + fraction * 2 * Math.PI;
    const p = t => [o[0] + r * Math.cos(t), o[1] + r * Math.sin(t)];
    const start = p(a), end = p(b);
    let out = `<circle cx="${o[0]}" cy="${o[1]}" r="${r}" fill="${C.pale}" stroke="${C.green}" stroke-width="2"/>`;
    out += `<path d="M${o} L${start} A${r},${r} 0 ${fraction > 0.5 ? 1 : 0} 1 ${end} Z" fill="${C.orange}" stroke="${C.green}" stroke-width="2"/>`;
    out += dot(o) + text(142, 144, 'O') + text(291, 75, title, 15);
    if (unknown) out += text(291, 105, unknown, 15);
    if (labels) out += text(291, 139, labels, 15);
    return out;
  }
  function spinner(yellow, question) {
    const o = [155, 124], r = 85;
    let out = '';
    for (let i = 0; i < 8; i++) {
      const a = rad(i * 45 - 90), b = a + Math.PI / 4;
      const p = t => [o[0] + r * Math.cos(t), o[1] + r * Math.sin(t)];
      out += `<path d="M${o} L${p(a)} A${r},${r} 0 0 1 ${p(b)} Z" fill="${yellow === null ? '#ffffff' : i < yellow ? C.orange : C.pale}" stroke="${C.green}" stroke-width="2"/>`;
    }
    out += dot(o) + text(304, 92, '8 phần bằng nhau', 14);
    if (yellow !== null) out += text(304, 124, `${yellow} vàng`, 15) + text(304, 152, `${8 - yellow} xanh`, 15);
    return out + note(question);
  }

  put('g7-v1-b6:example:0', rect(130, 40, 160, 160) + text(210, 125, 'S = 81 cm²', 18) +
    text(310, 128, '? cm') + note('Hình vuông'), 'Hình vuông có diện tích 81 cm², cạnh chưa biết.');

  put('g7-v1-b8:example:0', intersect(68, '68°'), 'Hai đường thẳng cắt nhau, một góc bằng 68°.');
  put('g7-v1-b8:example:1', bisector(74, '∠xOy = 74°'), 'Ot là tia phân giác của góc xOy bằng 74°.');
  put('g7-v1-b8:quiz', adjacent(125, '125°', '?'), 'Hai góc kề bù, một góc bằng 125°.');
  put('g7-v1-b9:example:0', transversal(57, 'alternate', '57°', '57°', 'Quan hệ giữa a và b: ?'),
    'Cát tuyến c tạo với a, b hai góc so le trong đều bằng 57°.');
  put('g7-v1-b9:example:1', perpendicularLines('a ≠ b; quan hệ giữa a và b: ?').replace('>c<', '>d<'),
    'Hai đường thẳng a, b phân biệt cùng vuông góc với d.');
  put('g7-v1-b9:quiz', transversal(62, 'corresponding', 'α', 'α', 'Quan hệ giữa a và b: ?'),
    'Hai góc đồng vị được đánh dấu cùng số đo α.');
  put('g7-v1-b10:example:0', transversal(64, 'alternate', '', '', 'a ∥ b') +
    angle([240, 75], [340, 75], [240 - 60 * Math.cos(rad(64)), 75 + 60 * Math.sin(rad(64))], '116°', 28, 48) +
    angle([240 - 100 / Math.tan(rad(64)), 175], [40, 175],
      [240 - 100 / Math.tan(rad(64)) + 60 * Math.cos(rad(64)), 175 - 60 * Math.sin(rad(64))], '?', 28, 48),
  'a song song b; góc trong tại a bằng 116°, cần tìm góc so le trong tại b.');
  put('g7-v1-b10:example:1', transversal(72, 'same', '3x°', '2x°', 'a ∥ b; x = ?'),
    'Hai góc trong cùng phía của a song song b có số đo 3x° và 2x°.');
  put('g7-v1-b10:quiz', line([45, 183], [380, 183]) + text(384, 177, 'a') +
    dot([180, 77]) + text(180, 61, 'M') + note('Số đường qua M song song với a: ?'),
  'Điểm M nằm ngoài đường thẳng a.');
  put('g7-v1-b11:example:0', parallelThree(), 'a, b phân biệt và cùng song song với c.');
  {
    const o = [210, 195], ray = d => [210 + 163 * Math.cos(rad(d)), 195 - 163 * Math.sin(rad(d))];
    put('g7-v1-b11:example:1', line(ray(0), ray(180)) + line(o, ray(70)) +
      line(o, ray(35), C.orange) + line(o, ray(125), C.orange) +
      angle(o, ray(0), ray(35), '', 32) + angle(o, ray(35), ray(70), '', 32) +
      angle(o, ray(70), ray(125), '', 44) + angle(o, ray(125), ray(180), '', 44) +
      text(210, 218, 'O') + text(...add(ray(35), [13, 0]), 'u') + text(...add(ray(125), [-12, 0]), 'v') +
      text(210, 27, 'Ou, Ov là hai phân giác') + note('Quan hệ giữa Ou và Ov: ?'),
    'Hai tia Ou, Ov phân giác hai góc kề bù; chưa đánh dấu kết luận vuông góc.');
  }
  put('g7-v1-b11:quiz', perpendicularLines('Giả thiết đã vẽ; kết luận: ?'),
    'a và b phân biệt, cùng vuông góc với c; cần xác định kết luận.');

  put('g7-v1-c3-review-50:example:0', transversal(63, 'corresponding', '', '?', 'Hai góc đồng vị đánh dấu bằng nhau') +
    angle([240, 75], [140, 75], [210, 75 + 30 * Math.tan(rad(63))], '63°', 24, 43) +
    angle([240, 75], [340, 75], [270, 75 - 30 * Math.tan(rad(63))], '?', 24, 43),
  'Góc tại a bằng 63°; góc đối đỉnh với nó bằng góc đồng vị tại b.');
  put('g7-v1-c3-review-50:example:1', adjacent(120, 'α', 'β', 'α = 2β; α = ?; β = ?'),
    'Hai góc α và β kề bù, α bằng hai lần β.');
  put('g7-v1-c3-review-50:quiz', intersect(109, '109°', true), 'Hai góc đối đỉnh, một góc bằng 109°.');
  put('g7-v1-c3-review-58:example:0', transversal(56, 'same', '124°', '?', 'a ∥ b'),
    'a song song b; một góc trong cùng phía bằng 124°.');
  put('g7-v1-c3-review-58:example:1', parallelThree(), 'a và b phân biệt, a song song c và b song song c.');
  put('g7-v1-c3-review-58:quiz', intersect(56, 'α', true) + note('Đo một hình → khẳng định mọi hình?'),
    'Một hình cắt nhau dùng để phân biệt kiểm tra bằng đo với chứng minh tổng quát.');
  put('g7-v1-c3-review-59:example:0', transversal(72, 'corresponding', '72°', '72°', 'Góc kề bù tại b: ?') +
    angle([240 - 100 / Math.tan(rad(72)), 175], [45, 175],
      [240 - 100 / Math.tan(rad(72)) + 30 * Math.cos(rad(72)), 175 - 30 * Math.sin(rad(72))], '?', 29, 47),
  'Hai góc đồng vị bằng 72°; cần tìm góc kề bù với góc tại b.');
  {
    const theta = 82, p = [240, 75], end = [p[0] + 90 * Math.cos(rad(131)), p[1] - 90 * Math.sin(rad(131))];
    put('g7-v1-c3-review-59:example:1', transversal(theta, 'corresponding', '', '', 'a ∥ b') +
      angle(p, [140, 75], [240 + 60 * Math.cos(rad(theta)), 75 - 60 * Math.sin(rad(theta))], '98°', 56, 76) +
      line(p, end, C.orange) + angle(p, [140, 75], end, '?', 27, 40) +
      angle([240 - 100 / Math.tan(rad(theta)), 175], [40, 175],
        [240 - 100 / Math.tan(rad(theta)) + 60 * Math.cos(rad(theta)), 175 - 60 * Math.sin(rad(theta))], '?', 28, 45),
    'a song song b; góc 98° tại a được chia đôi, góc đồng vị tại b chưa biết.');
  }
  put('g7-v1-c3-review-59:quiz', transversal(66, 'same', 'α', 'β', 'a ∥ b; α + β = ?'),
    'α và β là hai góc trong cùng phía của cát tuyến với a song song b.');

  put('g7-v1-b12:example:0', triangle(angles(48, 67), 'ABC', ['48°', '67°', '?']),
    'Tam giác ABC có góc A bằng 48°, góc B bằng 67°.');
  {
    const p = angles(90, 32, [85, 82, 235, 115]), extension = add(p[2], mul(unit(sub(p[2], p[0])), 48));
    put('g7-v1-b12:example:1', triangle(p, 'ABC', ['', '32°', '?'], [], 0) +
      line(p[2], extension) + text(extension[0] - 12, extension[1] + 4, 'D') +
      angle(p[2], p[1], extension, '?', 31, 48),
    'Tam giác ABC vuông tại A, góc B bằng 32°; CA kéo dài qua C đến D tạo góc ngoài BCD.');
  }
  put('g7-v1-b12:quiz', triangle(angles(35, 45), 'ABC', ['35°', '45°', '?']) + note('Loại tam giác: ?'),
    'Một tam giác có hai góc bằng 35° và 45°.');
  put('g7-v1-b13:example:0', twoTriangles({ angles: [54, 72], ticks: [[0, 1, 1], [1, 2, 2], [2, 0, 3]],
    labels: [['', '72°', ''], ['', '?', '']] }), 'AB = DE, BC = EF, CA = FD; góc B bằng 72°.');
  {
    const a = [210, 35], b = [90, 140], c = [330, 140], d = [210, 203];
    put('g7-v1-b13:example:1', polygon([a, b, d, c]) + line(b, c) + line(a, d, C.orange) +
      tick(a, b, 1) + tick(a, c, 1) + tick(b, d, 2) + tick(c, d, 2) +
      text(210, 22, 'A') + text(72, 145, 'B') + text(348, 145, 'C') + text(210, 224, 'D') +
      angle(a, b, d, '?', 28, 45) + angle(a, d, c, '?', 28, 45),
    'AB = AC, DB = DC; A và D ở hai phía của BC; AD là đoạn chung.');
  }
  put('g7-v1-b13:quiz', twoTriangles({ sides: [6, 5, 4], names: ['ABC', 'MNP'],
    note: 'ΔABC = ΔMNP; cạnh tương ứng với AC: ?' }), 'Hai tam giác bằng nhau theo thứ tự ABC và MNP.');
  put('g7-v1-b14:example:0', twoTriangles({ angles: [40, 180 - Math.atan2(7 * Math.sin(rad(40)), 7 * Math.cos(rad(40)) - 5) * 180 / Math.PI],
    labels: [['40°', '', ''], ['40°', '', '']], sideLabels: [['5', '?', '7'], ['5', '?', '7']],
    note: 'So sánh BC và EF: ?' }), 'AB = DE = 5, AC = DF = 7; góc xen giữa A và D đều bằng 40°.');
  put('g7-v1-b14:example:1', twoTriangles({ angles: [50, 60], names: ['ABC', 'MNP'],
    ticks: [[0, 1, 1]], labels: [['50°', '60°', ''], ['50°', '60°', '']], note: 'So sánh AC và MP: ?' }),
  'AB = MN, góc A và M bằng 50°, góc B và N bằng 60°.');
  put('g7-v1-b14:quiz', twoTriangles({ sides: [5, 6, 7], ticks: [[0, 1, 1], [0, 2, 2]],
    note: 'C.g.c: cần góc nào trong hai tam giác?' }), 'Hai cặp cạnh tương ứng được đánh dấu; chưa đánh dấu cặp góc cần chọn.');
  put('g7-v1-b15:example:0', twoTriangles({ angles: [90, 36], right: 0,
    ticks: [[1, 2, 1], [0, 1, 2]], note: 'So sánh AC và DF: ?' }),
  'Hai tam giác vuông tại A, D, có BC = EF và AB = DE.');
  put('g7-v1-b15:example:1', twoTriangles({ angles: [90, 35], names: ['MNP', 'XYZ'], right: 0,
    ticks: [[0, 1, 1]], labels: [['', '35°', '?'], ['', '35°', '']], note: 'Quan hệ giữa hai tam giác: ?' }),
  'Tam giác MNP và XYZ vuông tại M, X; MN = XY; góc N và Y bằng 35°.');
  put('g7-v1-b15:quiz', rightTriangleQuestion('B') + note('Cạnh huyền: ?'),
    'Tam giác ABC vuông tại B, các cạnh chưa được phân loại.');
  put('g7-v1-b16:example:0', isosceles(44, ['44°', '?', '?']), 'Tam giác ABC cân tại A, góc A bằng 44°.');
  put('g7-v1-b16:example:1', perpendicularBisector('6 cm', '? cm'), 'M là trung điểm AB, PM vuông góc AB, PA = 6 cm.');
  put('g7-v1-b16:quiz', isosceles(80, ['80°', '?', '?']), 'Tam giác cân có góc đỉnh bằng 80°.');

  put('g7-v1-c4-review-68:example:0', twoTriangles({ angles: [52, 61],
    ticks: [[0, 1, 1], [1, 2, 2], [2, 0, 3]], labels: [['52°', '61°', ''], ['', '', '?']] }),
  'Hai tam giác ABC, DEF bằng nhau theo c.c.c; góc A = 52°, góc B = 61°.');
  {
    const a = [210, 34], b = [75, 196], c = [345, 196], m = [210, 136];
    put('g7-v1-c4-review-68:example:1', triangle([a, b, c], 'ABC', [], [[0, 1, 1], [0, 2, 1]]) +
      line([210, 25], [210, 215], C.orange, '4 4') + line(b, m) + line(c, m) +
      tick(b, m, 2) + tick(c, m, 2) + dot(m) + text(227, 137, 'M') +
      angle(b, a, m, '?', 38, 65) + angle(c, m, a, '?', 38, 65) + note('M thuộc trung trực BC; M ≠ A'),
    'ABC cân tại A; M khác A nằm trên trung trực BC.');
  }
  put('g7-v1-c4-review-68:quiz', twoTriangles({ sides: [5, 6, 7], note: 'C₁ = C₂; hai tam giác có bằng nhau?' }),
    'Chỉ cho hai tam giác có cùng chu vi; các cạnh riêng lẻ chưa biết.');
  put('g7-v1-c4-review-74:example:0', isosceles(56, [], { midpoint: 'D', bisect: true, note: 'So sánh BD và CD: ?' }),
    'ABC cân tại A, D nằm trong BC và AD là phân giác góc A.');
  put('g7-v1-c4-review-74:example:1', twoTriangles({ angles: [45, 75], ticks: [[0, 1, 1]],
    labels: [['45°', '75°', ''], ['45°', '75°', '?']], note: 'So sánh BC và EF: ?' }),
  'Góc A và D bằng 45°, góc B và E bằng 75°, AB = DE.');
  put('g7-v1-c4-review-74:quiz', twoTriangles({ sides: [6, 5, 7], ticks: [[0, 1, 1], [0, 2, 2]],
    note: 'Cần thêm cặp góc nào để dùng c.g.c?' }), 'AB = DE, AC = DF; chưa cho cặp góc bổ sung.');
  put('g7-v1-c4-review-85:example:0', isosceles(66, ['?', '57°', '']), 'ABC cân tại A, góc B bằng 57°.');
  put('g7-v1-c4-review-85:example:1', isosceles(66, [], { midpoint: 'M', baseTicks: true, right: true, note: 'So sánh AB và AC: ?' }),
    'M là trung điểm BC và AM vuông góc BC.');
  {
    const p = [210, 48], b = [75, 196], c = [345, 196];
    put('g7-v1-c4-review-85:quiz', line(b, c) + line(p, b) + line(p, c) + tick(p, b) + tick(p, c) +
      dot(p) + text(210, 31, 'P') + text(61, 214, 'B') + text(359, 214, 'C') + note('PB = PC; P thuộc đường nào?'),
    'Điểm P cách đều hai điểm B và C; đường cần tìm chưa được vẽ.');
  }
  put('g7-v1-c4-review-87:example:0', isosceles(62, [], { midpoint: 'M', baseTicks: true, note: 'Quan hệ giữa AM và BC: ?' }),
    'AB = AC, M là trung điểm BC; chưa đánh dấu kết luận vuông góc.');
  put('g7-v1-c4-review-87:example:1', twoTriangles({ angles: [90, 38], right: 0, ticks: [[1, 2, 1]],
    labels: [['', '38°', ''], ['', '38°', '?']], note: 'So sánh AC và DF: ?' }),
  'ABC vuông tại A, DEF vuông tại D, BC = EF và góc B = góc E = 38°.');
  put('g7-v1-c4-review-87:quiz', triangle(sides(6, 6, 6), 'ABC', ['?', '?', '?'],
    [[0, 1, 1], [1, 2, 1], [2, 0, 1]]), 'Tam giác đều có ba cạnh bằng nhau; các số đo góc chưa biết.');

  put('g7-v1-b18:example:0', sector(0.3, '40 bạn', 'Bơi: 30%', 'Số bạn bơi: ?'),
    'Phần quạt màu cam biểu diễn 30% trong nhóm 40 bạn chọn bơi.');
  put('g7-v1-b18:example:1', sector(0.25, '48 cây', 'Cam: 12 cây', 'Tỉ lệ, góc quạt: ?'),
    'Nhóm cây cam có 12 cây trong tổng số 48 cây; chưa ghi tỉ lệ hay số đo góc.');
  put('g7-v1-b18:quiz', sector(0.5, 'Phần quạt: 50%', '', 'Góc ở tâm: ?'),
    'Phần quạt chiếm 50% hình tròn; chưa ghi số đo góc ở tâm.');
  put('g7-v1-c5-review-106:example:0', sector(0.4, '50 bạn', 'Bóng đá: 20 bạn', 'Tỉ lệ, góc quạt: ?'),
    'Phần quạt màu cam biểu diễn 20 bạn thích bóng đá trong nhóm 50 bạn.');
  put('g7-v1-activities-activity-110:example:0', perpendicularBisector('PA', 'PB') + note('AB = 6 cm; P ≠ M'),
    'AB = 6 cm, M là trung điểm AB, P khác M được chọn trên trung trực AB.');
  put('g7-v1-activities-activity-110:example:1', bisector(80, '∠xOy = 80°'),
    'Góc xOy bằng 80°, Ot là tia phân giác được dựng bên trong góc.');
  put('g7-v1-activities-activity-110:quiz', line([70, 164], [350, 164]) +
    dot([70, 164]) + dot([350, 164]) + text(60, 187, 'A') + text(361, 187, 'B') +
    note('Điều kiện của đường trung trực AB: ?'), 'Cho đoạn AB; đường trung trực cần dựng chưa được vẽ.');
  put('g7-v2-b24:example:0', rect(115, 53, 225, 133) + text(88, 125, 'x cm') +
    text(228, 213, '(x + 3) cm') + text(227, 127, 'S = ?') + note('Tính diện tích khi x = 4'),
  'Hình chữ nhật rộng x cm, dài hơn rộng 3 cm; cần tính diện tích khi x = 4.');
  put('g7-v2-c8-review-58:example:0', spinner(3, 'Xác suất vàng, xanh: ?'),
    'Vòng quay có 8 phần bằng nhau, 3 vàng và 5 xanh.');

  put('g7-v2-b31:example:0', triangle(angles(40, 65), 'ABC', ['40°', '65°', '']) +
    note('Thứ tự các cạnh: ?'), 'ABC có góc A bằng 40°, góc B bằng 65°.');
  {
    const p = sides(5, 7, 6);
    put('g7-v2-b31:example:1', triangle(p, 'MNP', ['?', '?', '?']) + sideLabels(p, ['5', '7', '6']),
      'Tam giác MNP có MN = 5, NP = 7 và PM = 6.');
  }
  put('g7-v2-b31:quiz', triangle(sides(9, 6, 7), 'ABC') + note('AB lớn nhất; góc lớn nhất: ?'),
    'Trong tam giác ABC, chỉ cho biết AB là cạnh lớn nhất.');
  put('g7-v2-b32:example:0', altitude('?', '10 cm') + note('AH có thể bằng 10 cm không?'),
    'AH vuông góc d tại H, B khác H nằm trên d, AB = 10 cm.');
  put('g7-v2-b32:example:1', altitude('6 m', '8 m') + note('Lối đi ngắn nhất từ A đến d: ?'),
    'Từ nhà A, đoạn AH vuông góc d dài 6 m, đoạn xiên AB dài 8 m.');
  put('g7-v2-b32:quiz', altitude('AH', 'AB') + note('So sánh AH và AB: ?'),
    'AH vuông góc d, H và B thuộc d, B khác H.');
  put('g7-v2-b33:example:0', rods([4, 6, 11], 'Có thể ghép ba đoạn thành tam giác?'),
    'Ba đoạn rời có độ dài 4 cm, 6 cm và 11 cm, chưa ghép thành tam giác.');
  {
    const p = sides(5, 7, 8);
    put('g7-v2-b33:example:1', triangle(p) + sideLabels(p, ['5 cm', 'x cm', '8 cm']) +
      note('x là số nguyên; các giá trị x: ?'), 'Một tam giác có hai cạnh 5 cm, 8 cm và cạnh thứ ba x cm nguyên.');
  }
  {
    let out = '';
    [[2, 3, 5], [1, 2, 4], [3, 4, 6], [2, 2, 5]].forEach((values, i) => {
      const x = 30 + (i % 2) * 205, y = 30 + Math.floor(i / 2) * 110;
      out += text(x + 75, y, values.join(', '), 15);
      values.forEach((v, k) => { out += line([x, y + 19 + k * 23], [x + v * 23, y + 19 + k * 23]); });
    });
    put('g7-v2-b33:quiz', out + note('Bộ nào ghép được thành tam giác?'),
      'Bốn bộ đoạn rời theo đúng các phương án, cùng thang độ dài; chưa ghép hay đánh dấu đáp án.');
  }
  {
    const p = sides(5, 7, 9);
    put('g7-v2-c9-review-70:example:0', triangle(p) + sideLabels(p, ['5', '7', '9']) +
      note('Kiểm tra tồn tại; góc lớn nhất: ?'), 'Ba cạnh được cho có độ dài 5, 7 và 9.');
  }
  put('g7-v2-c9-review-70:example:1', altitude('?', '7', '10') + note('Các cận trên của AH: ?'),
    'AH vuông góc BC, H thuộc BC, B khác H; AB = 7 và AC = 10.');
  {
    const p = sides(6, 8, 9);
    put('g7-v2-c9-review-70:quiz', triangle(p) + sideLabels(p, ['6', 'x', '9']) +
      note('Khoảng giá trị của x: ?'), 'Một tam giác có hai cạnh 6 và 9, cạnh còn lại là x.');
  }
  put('g7-v2-b34:example:0', median('AM = 12 cm', 'AG = ?; GM = ?'), 'AM là trung tuyến dài 12 cm, G là trọng tâm.');
  put('g7-v2-b34:example:1', incenterDiagram('3 cm'), 'I là giao các phân giác; đoạn vuông góc từ I đến AB dài 3 cm.');
  put('g7-v2-b34:quiz', median('G là trọng tâm', 'AG : GM = ?'), 'G là trọng tâm nằm trên trung tuyến AM.');
  put('g7-v2-b35:example:0', circumcenterDiagram('5 cm') + note('OB = ?; OC = ?'),
    'O thuộc các trung trực AB, AC; OA = 5 cm, OB và OC chưa biết.');
  put('g7-v2-b35:example:1', rightTriangleQuestion() + note('Trực tâm: ?'),
    'Tam giác ABC vuông tại A; chưa đánh dấu trực tâm.');
  put('g7-v2-b35:quiz', circumcenterDiagram('', undefined, true) + note('O cách đều những đối tượng nào?'),
    'O là giao ba đường trung trực; chưa đánh dấu bằng nhau cho các khoảng cách.');
  put('g7-v2-c9-review-82:example:0', median('AG = 10 cm', 'GM = ?; AM = ?'),
    'G là trọng tâm trên trung tuyến AM, AG = 10 cm.');
  put('g7-v2-c9-review-82:example:1', circumcenterDiagram('7 cm', [30, 53, 148, 127]) +
    incenterDiagram('2 cm', [241, 53, 148, 127]) + text(110, 25, 'Giao trung trực', 14) +
    text(315, 25, 'Giao phân giác', 14) + note('OB, OC và khoảng cách còn lại: ?'),
    'O là giao trung trực, OA = 7 cm; I là giao phân giác, cách AB một đoạn vuông góc dài 2 cm.');
  put('g7-v2-c9-review-82:quiz', rightTriangleQuestion() + note('Vị trí trực tâm: ?'),
    'Tam giác vuông được vẽ với góc vuông tại A, chưa đánh dấu điểm trực tâm.');
  {
    const p = sides(6, 10, 8), o = mid(p[1], p[2]);
    let out = triangle(p) + sideLabels(p, ['6', '10', '8']) + dot(o) + text(o[0] + 18, o[1], 'O');
    p.forEach(v => { out += line(o, v, C.orange, '4 4'); });
    put('g7-v2-c9-review-84:example:0', out + text(305, 30, 'OA = 5; OB = ?') + note('O là giao trung trực; thứ tự góc: ?'),
      'ABC có AB = 6, AC = 8, BC = 10; O là giao trung trực và OA = 5.');
  }
  put('g7-v2-c9-review-84:example:1',
    `<g transform="translate(0 20) scale(0.52 0.78)">${median('GM = 3', 'AG = ?')}</g>` +
    incenterDiagram('1', [248, 53, 140, 133]) + text(318, 223, 'd(I, BC) = ?', 14),
  'AM là trung tuyến, G là trọng tâm, GM = 3; I là giao phân giác và cách AB một đoạn vuông góc dài 1.');
  {
    const p = [[160, 40], [65, 198], [350, 198]], h = [160, 198];
    put('g7-v2-c9-review-84:quiz', triangle(p) + line(p[0], h, C.orange) + dot(h) +
      text(160, 220, 'H') + text(265, 85, 'AH: đường cao') + note('Đường vuông góc với AH: ?'),
    'AH là đường cao kẻ từ đỉnh A; đường cần nêu chưa được ghi quan hệ bằng kí hiệu.');
  }

  put('g7-v2-b36:example:0', boxDiagram('6 cm', '4 cm', '3 cm', 'Sxq = ?; V = ?'),
    'Hộp chữ nhật dài 6 cm, rộng 4 cm, cao 3 cm.');
  put('g7-v2-b36:example:1', boxDiagram('5 cm', '5 cm', '5 cm', 'Stp = ?; V = ?', true),
    'Hình lập phương có cạnh 5 cm.');
  put('g7-v2-b36:quiz', boxDiagram('2 cm', '2 cm', '2 cm', 'V = ?', true),
    'Hình lập phương có cạnh 2 cm; chưa ghi thể tích.');
  put('g7-v2-c10-review-92:example:0', boxDiagram('8 cm', '5 cm', '4 cm', 'Stp = ?'),
    'Hộp chữ nhật có đáy 8 cm × 5 cm và chiều cao 4 cm.');
  put('g7-v2-c10-review-92:example:1', boxDiagram('a = ?', '', '', 'V = 64 cm³; Sxq = ?', true),
    'Hình lập phương có thể tích 64 cm³, cạnh chưa biết.');
  put('g7-v2-c10-review-92:quiz', boxDiagram('1 m', '1 m', '1 m', '1 m³ = ? cm³', true),
    'Khối lập phương cạnh 1 m biểu diễn thể tích 1 m³ cần đổi sang cm³.');
  put('g7-v2-b37:example:0', prism([[0, 0], [4, 0], [0, -3]], '8 cm',
    ['4 cm', '5 cm', '3 cm'], ['Lăng trụ đứng; Sxq = ?; V = ?']),
  'Lăng trụ đứng cao 8 cm, đáy tam giác vuông có hai cạnh góc vuông 3 cm, 4 cm và cạnh huyền 5 cm.');
  put('g7-v2-b37:example:1', prism([[0, 0], [8, 0], [4, -3], [0, -3]], '10 cm',
    ['8 cm', '5 cm', '4 cm', '3 cm'], ['Chiều cao hình thang: 3 cm; V = ?']),
  'Đáy là hình thang có hai đáy 4 cm, 8 cm, hai cạnh bên 3 cm, 5 cm và chiều cao 3 cm; lăng trụ đứng cao 10 cm.');
  put('g7-v2-b37:quiz', prism([[0, 0], [6, 0], [2, -4]], '7 cm', [], ['Sđáy = 12 cm²; V = ?']),
    'Lăng trụ đứng có diện tích đáy 12 cm² và chiều cao 7 cm.');
  put('g7-v2-c10-review-100:example:0', prism([[0, 0], [8, 0], [4, -3]], '5 cm',
    [], ['Cđáy = 18 cm; Sđáy = 12 cm²', 'Sxq = ?; V = ?']),
  'Lăng trụ đứng đáy tam giác có chu vi 18 cm, diện tích 12 cm², chiều cao 5 cm.');
  put('g7-v2-c10-review-100:example:1', prism([[0, 0], [6, 0], [5, -4], [1, -4]], 'h = ?',
    [], ['Sđáy = 20 cm²; V = 140 cm³']),
  'Lăng trụ đứng đáy tứ giác có diện tích đáy 20 cm², thể tích 140 cm³; chiều cao chưa biết.');
  put('g7-v2-c10-review-100:quiz', prism([[0, 0], [6, 0], [2, -4]], 'h', [], ['Số mặt của lăng trụ đứng tam giác: ?']),
    'Lăng trụ đứng có hai đáy tam giác; chưa ghi số mặt.');
  put('g7-v2-c10-review-102:example:0',
    `<g transform="translate(-10 16) scale(0.51 0.78)">${boxDiagram('7 cm', '3 cm', '4 cm', 'V₁ = ?')}</g>` +
    prism([[0, 0], [7, 0], [2, -6]], '4 cm', [], [], [246, 75, 116, 105]) +
    text(312, 218, 'Sđáy = 21 cm²', 14) + note('So sánh V₁ và V₂: ?'),
  'Hộp đáy 7 cm × 3 cm cao 4 cm; lăng trụ đứng đáy tam giác diện tích 21 cm² cao 4 cm.');
  put('g7-v2-c10-review-102:example:1', prism([[0, 0], [6, 0], [6, -6], [0, -6]], '6 cm', [],
    ['Cđáy = 24 cm; Sđáy = 30 cm²', 'Stp = ?']),
  'Lăng trụ đứng có chu vi đáy 24 cm, diện tích đáy 30 cm², chiều cao 6 cm.');
  put('g7-v2-c10-review-102:quiz', prism([[0, 0], [6, 0], [2, -4]], 'h', [], ['Cần những đại lượng nào để tính V?']),
    'Mô hình lăng trụ đứng với chiều cao h, chưa cho số đo đáy.');
  put('g7-v2-activities-activity-106:example:0', spinner(2, 'Xác suất vàng: ?'),
    'Vòng quay chia 8 phần bằng nhau, 2 phần vàng và 6 phần xanh.');
  put('g7-v2-activities-activity-106:quiz', spinner(null, 'Xác suất vàng cần có: 3/8; số phần tô: ?'),
    'Vòng quay gồm 8 phần bằng nhau chưa tô màu; cần chọn số phần vàng cho xác suất 3/8.');
  {
    let out = '';
    [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]].forEach(([x, y]) => {
      out += rect(80 + x * 53, 30 + y * 53, 53, 53);
    });
    put('g7-v2-activities-activity-108:example:0', out + text(160, 212, '4 cm') + note('Bìa sáu mặt: ?; V = ?'),
      'Một hình khai triển hợp lệ của hộp lập phương cạnh 4 cm, chưa có mép dán.');
  }
  {
    let out = '';
    [75, 145, 215].forEach((x, i) => { out += rect(x, 58, i === 2 ? 84 : 70, 130) +
      text(x + (i === 2 ? 42 : 35), 43, i === 2 ? '6 cm' : '5 cm'); });
    out += text(325, 131, '12 cm') + text(210, 216, 'Dải bìa ba mặt bên; không tính hai đầu', 14);
    put('g7-v2-activities-activity-108:example:1', out + note('Diện tích bìa: ?'),
      'Dải mặt bên của chân đế lịch dài 12 cm, tiết diện tam giác có ba cạnh 5 cm, 5 cm, 6 cm.');
  }
  put('g7-v2-activities-activity-108:quiz', prism([[0, 0], [6, 0], [3, -4]], 'h', [],
    ['Dải mặt bên gồm bao nhiêu hình chữ nhật?']),
  'Chân đế dạng lăng trụ đứng tam giác; chưa khai triển hoặc ghi số mặt bên.');
  put('g7-v2-year-review-review-110:example:1', boxDiagram('a', 'b', '4 cm', 'a : b = 2 : 3; a + b = 25 cm; V = ?'),
    'Hộp đáy chữ nhật có hai cạnh a, b tỉ lệ 2 : 3, tổng 25 cm, cao 4 cm.');
  put('g7-v2-year-review-review-110:quiz', isosceles(36, ['36°', '?', '']),
    'Tam giác ABC cân tại A, góc A bằng 36°; góc B chưa biết.');

  window.GeometryExercises.register(7, registry);
})();
