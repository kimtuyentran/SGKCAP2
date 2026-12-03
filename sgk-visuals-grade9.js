(function () {
  'use strict';

  const green = '#16766a', orange = '#e4ac62', ink = '#213c44', pale = '#dceee3';
  const registry = {};
  const text = (x, y, value, size = 15, anchor = 'middle') =>
    window.MathFormat.svgText(x, y, value, size, ink, anchor);
  const line = (a, b, color = green, dash = '') =>
    `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${color}" stroke-width="2"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  const path = (d, fill = 'none', color = green, dash = '') =>
    `<path d="${d}" fill="${fill}" stroke="${color}" stroke-width="2"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  const circle = (p, r, fill = 'none', color = green) =>
    `<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="${fill}" stroke="${color}" stroke-width="2"/>`;
  const polygon = (p, fill = 'none', color = green) =>
    path(`M ${p.map(q => q.join(' ')).join(' L ')} Z`, fill, color);
  const ellipse = (x, y, rx, ry, fill = 'none') =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${green}" stroke-width="2"/>`;
  const dot = (p, label, dx = 0, dy = -12) =>
    circle(p, 2.5, green) + text(p[0] + dx, p[1] + dy, label, 14);
  const note = value => text(210, 243, value);
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const polar = (o, r, a) => [o[0] + r * Math.cos(a * Math.PI / 180), o[1] - r * Math.sin(a * Math.PI / 180)];
  function arc(o, r, start, end, color = orange) {
    return path(`M ${polar(o, r, start)} A ${r} ${r} 0 ${end - start > 180 ? 1 : 0} 0 ${polar(o, r, end)}`, 'none', color);
  }
  function right(p, a, b) {
    const u = a.map((v, i) => (v - p[i]) / Math.hypot(a[0] - p[0], a[1] - p[1]));
    const v = b.map((q, i) => (q - p[i]) / Math.hypot(b[0] - p[0], b[1] - p[1]));
    const q = p.map((z, i) => z + 9 * u[i]), s = p.map((z, i) => z + 9 * v[i]);
    return path(`M ${q} L ${q.map((z, i) => z + 9 * v[i])} L ${s}`);
  }
  function angle(p, a, b, label, r = 24) {
    const start = Math.atan2(p[1] - a[1], a[0] - p[0]) * 180 / Math.PI;
    let end = Math.atan2(p[1] - b[1], b[0] - p[0]) * 180 / Math.PI;
    let s = start;
    while (end < s) end += 360;
    if (end - s > 180) { const old = s; s = end; end = old + 360; }
    const t = polar(p, r + 17, (s + end) / 2);
    return arc(p, r, s, end) + text(t[0], t[1] + 5, label, 14);
  }
  function add(lesson, refs, body, caption, graph = false) {
    refs.split(' ').forEach(ref => {
      const match = /^(mc|tf|sa)(\d+)$/.exec(ref);
      if (!match) throw new Error(`Tham chiếu không hợp lệ: ${ref}`);
      const kind = { mc: 'multipleChoice', tf: 'trueFalse', sa: 'shortAnswer' }[match[1]];
      const id = `g9-v2-b${lesson}`, index = Number(match[2]);
      const key = `${id}:sgk-${kind}:${index}`;
      if (!window.SGK_PRACTICE?.[id]?.[kind]?.[index] || registry[key]) {
        throw new Error(`Khóa hình không hợp lệ hoặc trùng: ${key}`);
      }
      registry[key] = {
        body,
        caption: caption + (graph ? ' Đồ thị theo đúng hệ tọa độ ghi trên hình.' : ' Hình minh họa, không theo tỉ lệ.')
      };
    });
  }

  function prism(base, height, detail) {
    const a = [117, 99], b = [243, 99], c = [243, 212], d = [117, 212];
    const shift = p => [p[0] + 54, p[1] - 49];
    return polygon([a, b, c, d], pale) + polygon([a, shift(a), shift(b), b], pale) +
      polygon([b, shift(b), shift(c), c], pale) +
      line(d, shift(d), green, '5 4') + line(shift(d), shift(a), green, '5 4') +
      line(shift(d), shift(c), green, '5 4') +
      text(180, 231, base) + text(315, 144, height, 15, 'start') + text(210, 25, detail, 16);
  }
  function rectangle(width, length, detail) {
    const a = [92, 70], b = [328, 70], c = [328, 196], d = [92, 196];
    return polygon([a, b, c, d], pale) + right(a, b, d) +
      text(210, 53, length) + text(78, 138, width, 15, 'end') +
      text(210, 139, detail) + note('Các kích thước cần tìm được ký hiệu bằng biến.');
  }
  function parabola(a, xGiven, knownPoint = false) {
    const origin = [210, 215], sx = 42, sy = 55;
    const p = (x, y) => [origin[0] + x * sx, origin[1] - y * sy];
    let body = line([40, 215], [379, 215], ink) + line([210, 228], [210, 32], ink) +
      path('M 372 211 L 379 215 L 372 219', 'none', ink) +
      path('M 206 39 L 210 32 L 214 39', 'none', ink) +
      text(387, 220, 'x', 14) + text(222, 34, 'y', 14) + text(199, 231, 'O', 14);
    for (let x = -3; x <= 3; x++) {
      if (!x) continue;
      const q = p(x, 0);
      body += line([q[0], 212], [q[0], 218], ink) + text(q[0], 234, String(x), 14);
    }
    for (let y = 1; y <= 3; y++) {
      const q = p(0, y);
      body += line([206, q[1]], [214, q[1]], ink) + text(197, q[1] + 5, String(y), 14, 'end');
    }
    const limit = Math.min(3.65, Math.sqrt(3.1 / a));
    const points = Array.from({ length: 161 }, (_, i) => {
      const x = -limit + 2 * limit * i / 160;
      return p(x, a * x * x);
    });
    body += path(`M ${points.map(q => q.join(' ')).join(' L ')}`);
    if (knownPoint) {
      const q = p(2, 2);
      body += line(p(2, 0), q, orange, '4 4') + line(p(0, 2), q, orange, '4 4') +
        dot(q, '(2; 2)', 34, -10) + text(83, 30, 'y = ax²', 16);
    } else {
      // The queried ordinate is deliberately not marked on the curve.
      body += line(p(xGiven, 0), p(xGiven, 3), orange, '4 4') +
        text(90, 30, 'y = 0,25x²', 16) + text(210, 254, `x = ${xGiven}; y = ?`, 14);
    }
    return body;
  }
  function flight() {
    const p = (t, h) => [75 + 90 * t, 213 - 7 * h];
    const points = Array.from({ length: 101 }, (_, i) => {
      const t = 2.8 * i / 100;
      return p(t, 19.6 * t - 4.9 * t * t);
    });
    return line([55, 213], [370, 213], ink) + line([75, 225], [75, 49], ink) +
      path(`M ${points.map(q => q.join(' ')).join(' L ')}`) +
      text(210, 27, 'h = 19,6t − 4,9t²', 17) +
      text(41, 63, 'h (m)', 14) + text(364, 233, 't (s)', 14) + text(61, 233, '0', 14) +
      [1, 2, 3].map(t => line(p(t, 0), p(t, -0.8), ink) + text(p(t, 0)[0], 233, String(t), 14)).join('') +
      [10, 20].map(h => line([71, p(0, h)[1]], [79, p(0, h)[1]], ink) +
        text(64, p(0, h)[1] + 5, String(h), 14, 'end')).join('') +
      text(240, 254, 'Đoạn đồ thị; thời điểm trở lại: ?', 14);
  }
  function bars(labels, values, title, suffix = '', intervals = false) {
    const left = 52, width = 324 / labels.length, bottom = 196;
    const max = Math.max(...values), scale = 122 / max;
    let body = text(210, 25, title, 16) + line([left, 48], [left, bottom], ink) +
      line([left, bottom], [382, bottom], ink) + text(40, 201, '0', 14);
    labels.forEach((label, i) => {
      const x = left + i * width + (intervals ? 0 : 8), w = width - (intervals ? 0 : 16);
      const h = values[i] * scale;
      body += polygon([[x, bottom], [x + w, bottom], [x + w, bottom - h], [x, bottom - h]], pale) +
        text(x + w / 2, bottom - h - 9, `${String(values[i]).replace('.', ',')}${suffix}`, 14);
      if (intervals) {
        body += text(x + w / 2, 220, label[0], 14) + text(x + w / 2, 240, label[1], 14);
      } else body += text(x + w / 2, 220, label, 14);
    });
    return body;
  }
  function cards(title, labels, y = 82) {
    const w = Math.min(65, 320 / labels.length), start = 210 - labels.length * w / 2;
    return text(210, y - 25, title, 16) + labels.map((label, i) => {
      const x = start + i * w;
      return polygon([[x + 3, y], [x + w - 3, y], [x + w - 3, y + 47], [x + 3, y + 47]], pale) +
        text(x + w / 2, y + 30, label, 14);
    }).join('');
  }
  function family() {
    return cards('Con lớn', ['Trai', 'Gái'], 65) + cards('Con nhỏ', ['Trai', 'Gái'], 163) +
      note('Thứ tự lớn → nhỏ; mỗi con: trai hoặc gái.');
  }
  function dice() {
    let body = '';
    [125, 295].forEach((x, i) => {
      body += polygon([[x - 38, 71], [x + 38, 71], [x + 38, 146], [x - 38, 146]], pale) +
        text(x, 53, `Xúc xắc ${i ? 'II' : 'I'}`, 16) + text(x, 117, '?', 17) +
        text(x, 174, '1, 2, 3, 4, 5, 6', 14);
    });
    return body + note('Hai xúc xắc cân đối, đồng chất; ghi cặp (I; II).');
  }
  function twoBags() {
    return cards('Túi I', ['1', '2', '3', '4'], 61) +
      cards('Túi II', ['1', '2', '3', '4'], 163) + note('Rút một thẻ mỗi túi; nhân hai số.');
  }
  function coinCards() {
    return circle([113, 91], 36, pale) + circle([293, 91], 36, pale) +
      text(113, 97, 'Sấp', 16) + text(293, 97, 'Ngửa', 16) +
      text(210, 27, 'An: đồng xu cân đối', 16) +
      cards('Bình: rút một thẻ; độc lập với đồng xu', ['1', '2', '3', '4', '5'], 178);
  }
  function survey() {
    const labels = ['T', 'TB', 'T', 'TB', 'K', 'T', 'K', 'T', 'T', 'K', 'TB', 'Ke', 'K', 'T', 'K', 'T',
      'TB', 'K', 'T', 'T', 'T', 'K', 'Ke', 'TB', 'T', 'K', 'T', 'K', 'T', 'K', 'K'];
    return text(210, 25, 'Dãy khảo sát theo thứ tự đã cho', 16) +
      labels.map((value, i) => {
        const x = 40 + (i % 8) * 44, y = 47 + Math.floor(i / 8) * 40;
        return polygon([[x, y], [x + 38, y], [x + 38, y + 32], [x, y + 32]], pale) + text(x + 19, y + 22, value, 14);
      }).join('') + text(210, 224, 'T: Tốt; K: Khá; TB: Trung bình; Ke: Kém', 14) +
      note('Chưa tổng hợp tần số các mức.');
  }
  function pie() {
    const o = [135, 130], r = 82, values = [60, 30, 40, 20], labels = ['Xanh', 'Đỏ', 'Tím', 'Vàng'];
    let start = 90, body = '';
    values.forEach((v, i) => {
      const end = start + 360 * v / 150;
      body += path(`M ${o} L ${polar(o, r, start)} A ${r} ${r} 0 0 0 ${polar(o, r, end)} Z`, i % 2 ? pale : '#ffffff');
      const p = polar(o, 53, (start + end) / 2);
      body += text(p[0], p[1] + 5, labels[i], 14) + text(306, 77 + 32 * i, `${labels[i]}: ${v} lần`, 15);
      if (i === 1) body += arc(o, 28, start, end) + text(227, 214, 'Góc quạt đỏ: ?', 15);
      start = end;
    });
    return body + text(210, 25, 'Tần số tương đối sau 150 lần quay', 16);
  }

  const o = [210, 129], R = 84;
  function circlePoints(names, angles, center = o, radius = R) {
    const points = angles.map(a => polar(center, radius, a));
    let body = circle(center, radius);
    points.forEach((p, i) => {
      body += dot(p, names[i], (p[0] - center[0]) / radius * 16, (p[1] - center[1]) / radius * 16 + 4);
    });
    return { points, body };
  }
  function threeArcs() {
    const { points: [a, b, c], body } = circlePoints('ABC', [90, 210, 290]);
    return body + polygon([a, b, c]) + dot(o, 'O', 12, 8) +
      arc(o, R, 90, 210) + arc(o, R, 210, 290) + arc(o, R, 290, 450) +
      text(107, 69, '120°', 15) + text(200, 229, '80°', 15) + text(321, 99, '160°', 15);
  }
  function intersection(a, b, c, d) {
    const u = [b[0] - a[0], b[1] - a[1]], v = [d[0] - c[0], d[1] - c[1]];
    const t = ((c[0] - a[0]) * v[1] - (c[1] - a[1]) * v[0]) / (u[0] * v[1] - u[1] * v[0]);
    return [a[0] + t * u[0], a[1] + t * u[1]];
  }
  function crossing(mode) {
    if (mode === 'inscribed') {
      const { points: [a, b, c, d], body } = circlePoints('ABCD', [110, 170, 260, 360]);
      const x = intersection(a, c, b, d);
      return body + line(a, c) + line(b, d) + line(d, a, orange) + line(b, c, orange) +
        dot(o, 'O', 18, 24) + dot(x, 'X', -15, -10) +
        angle(d, a, b, '30°') + angle(b, d, c, '50°') + text(210, 254, 'AC và BD cắt nhau tại X; ∠AXB = ?', 14);
    }
    const { points: [a, d, b, c], body } = circlePoints('ADBC', [100, 210, 290, 400]);
    const i = intersection(a, b, c, d);
    let result = body + line(a, b) + line(c, d) + dot(i, 'I', -13, -12);
    if (mode === 'central') {
      result += line(o, a, orange) + line(o, c, orange) + line(o, b, orange) + line(o, d, orange) +
        dot(o, 'O', 16, 17) + angle(o, a, c, '60°', 23) + angle(o, b, d, '80°', 28) +
        note('Thứ tự A, D, B, C; ∠AID = ?');
    } else result += dot(o, 'O', 15, 22) + note('Hai dây AB và CD cắt nhau tại I.');
    return result;
  }
  function equilateral(radiusLabel, incircle = false, diameter = false) {
    const center = [210, 143], rr = incircle ? 104 : 82;
    const points = [90, 210, 330].map(a => polar(center, rr, a));
    const inner = rr / 2, radius = incircle ? inner : rr;
    let body = circle(center, radius) + polygon(points) + dot(center, 'O', -14, 6);
    points.forEach((p, i) => { body += dot(p, 'ABC'[i], i === 1 ? -14 : 14, i ? 17 : -12); });
    const end = diameter ? [center[0] + radius, center[1]] : incircle ? [center[0], center[1] + inner] : points[0];
    body += line(diameter ? [center[0] - radius, center[1]] : center, end, orange) +
      text(315, 129, radiusLabel, 14, 'start');
    if (incircle && !diameter) body += right(end, center, points[2]);
    return body + note('AB = BC = CA = a; a chưa biết.');
  }
  function rightCircum() {
    const center = [210, 132], a = [210, 47], b = [125, 132], c = [295, 132];
    return circle(center, 85) + polygon([a, b, c]) + right(a, b, c) +
      dot(a, 'A', 0, -12) + dot(b, 'B', -15, 7) + dot(c, 'C', 15, 7) +
      dot(center, 'O', 0, 20) + line(center, a, orange, '5 4') +
      text(143, 79, '2√2 cm', 14) + text(278, 79, '2√2 cm', 14) +
      text(232, 106, 'R = ?', 15, 'start') + note('ABC vuông cân tại A; AB = AC = 2√2 cm.');
  }
  function contacts() {
    const a = [210, 40], b = [106.077, 220], c = [313.923, 220], i = [210, 160];
    const e = [158.039, 130], f = [261.961, 130];
    return polygon([a, b, c]) + circle(i, 60) + line(i, e, orange) + line(i, f, orange) +
      right(e, a, i) + right(f, a, i) + dot(a, 'A', 0, -12) +
      dot(b, 'B', -13, 15) + dot(c, 'C', 13, 15) + dot(i, 'I', 0, 23) +
      dot(e, 'E', -18, -5) + dot(f, 'F', 18, -5) +
      angle(a, b, c, 'α', 26) + angle(i, e, f, '?', 24);
  }
  function cyclic(angles, givens) {
    const { points, body } = circlePoints('ABCD', angles);
    let result = body + polygon(points);
    givens.forEach((value, i) => {
      if (value) result += angle(points[i], points[(i + 3) % 4], points[(i + 1) % 4], value, 21);
    });
    return result;
  }
  function circumRectangle(parallelogram = false) {
    const center = [210, 128], w = 150, h = 75;
    const points = [[135, 90.5], [285, 90.5], [285, 165.5], [135, 165.5]];
    let body = circle(center, Math.hypot(w / 2, h / 2)) + polygon(points) + dot(center, 'O', -10, 19);
    points.forEach((p, i) => { body += dot(p, 'ABCD'[i], i === 0 || i === 3 ? -15 : 15, i < 2 ? -9 : 17); });
    if (parallelogram) return body + line(points[0], points[2], orange, '4 4') +
      note('AB ∥ CD; AD ∥ BC; A, B, C, D cùng thuộc (O).');
    return body + line(center, points[2], orange) + right(points[0], points[1], points[3]) +
      text(210, 76, '2x', 15) + text(306, 134, 'x', 15) +
      text(244, 195, 'R = 2,5 cm', 15) + note('Chiều dài gấp đôi chiều rộng; S = ?');
  }
  function rhombus() {
    const a = [80, 193], b = [220, 193], d = [150, 71.756], c = [290, 71.756];
    const m = mid(a, b), n = mid(b, c), p = mid(c, d), q = mid(d, a);
    let body = polygon([a, b, c, d]) + polygon([m, b, n, p, d, q], pale, orange) +
      angle(a, b, d, '60°', 24);
    [a, b, c, d, m, n, p, q].forEach((v, i) => {
      body += dot(v, 'ABCDMNPQ'[i], i === 0 || i === 7 ? -15 : 12, i === 1 || i === 4 ? 19 : -10);
    });
    return body + text(210, 27, 'AB = BC = CD = DA', 16) + note('M, N, P, Q: trung điểm AB, BC, CD, DA.');
  }
  function rotatedTriangle() {
    const { points, body } = circlePoints('ADBECF', [90, 150, 210, 270, 330, 390]);
    return body + polygon(points, pale) + polygon([points[0], points[2], points[4]]) +
      polygon([points[1], points[3], points[5]], 'none', orange) +
      line(o, points[0], orange) + line(o, points[1], orange) +
      dot(o, 'O', 14, 6) + arc(o, 30, 90, 150) + text(166, 94, '60°', 14) +
      text(210, 254, 'Quay ngược chiều: A → D, B → E, C → F.', 14);
  }
  function pentagon() {
    const { points, body } = circlePoints('ABCDE', [90, 162, 234, 306, 378]);
    return body + polygon(points, pale) + dot(o, 'O', 12, 8) +
      line(o, points[0], orange) + line(o, points[1], orange) +
      arc(o, 29, 90, 162) + text(174, 98, 'α', 15) +
      note('Ngũ giác đều; xét phép quay tâm O.');
  }

  function cylinder(radiusLabel, heightLabel, detail, rotating = false) {
    const x = 190, top = 63, bottom = 198, r = 68, ry = 21;
    let body = path(`M ${x - r} ${top} L ${x - r} ${bottom} A ${r} ${ry} 0 0 0 ${x + r} ${bottom} L ${x + r} ${top}`, pale) +
      ellipse(x, top, r, ry, pale) +
      path(`M ${x - r} ${bottom} A ${r} ${ry} 0 0 1 ${x + r} ${bottom}`, 'none', green, '5 4') +
      line([x, top], [x, bottom], ink, '5 4') + line([x, bottom], [x + r, bottom], orange, '5 4') +
      text(225, 231, radiusLabel, 14) + text(284, 134, heightLabel, 14, 'start') + text(210, 26, detail, 16);
    if (rotating) {
      body += polygon([[x, top], [x, bottom], [x + r, bottom], [x + r, top]], 'none', orange) +
        dot([x, top], 'A', -12, -11) + dot([x, bottom], 'B', -13, 17) +
        dot([x + r, bottom], 'C', 14, 14) + dot([x + r, top], 'D', 14, -12);
    } else body += dot([x, top], 'O', -10, -10);
    return body;
  }
  function cone() {
    const s = [180, 42], center = [180, 195], a = [261.6, 195], l = [98.4, 195];
    return path(`M ${s} L ${l} A 81.6 23 0 0 0 ${a} Z`, pale) +
      path(`M ${l} A 81.6 23 0 0 1 ${a}`, 'none', green, '5 4') +
      line(s, center, ink, '5 4') + line(center, a, orange, '5 4') + right(center, s, a) +
      dot(s, 'S', 0, -12) + dot(center, 'O', -12, 18) + dot(a, 'A', 13, 17) +
      text(227, 229, 'OA = 8 cm', 14) + text(237, 114, 'SA = 17 cm', 14, 'start') +
      text(159, 119, 'SO = ?', 14, 'end') + text(210, 254, 'SOA vuông tại O; quay quanh SO.', 14);
  }
  function lamp() {
    const x = 115, top = 67, bottom = 197, r = 34;
    const corners = [[263, 87], [367, 87], [367, 191], [263, 191]], center = [315, 139];
    return polygon([[75, 44], [155, 44], [170, 61], [170, 211], [90, 211], [75, 194]], 'none') +
      line([75, 44], [90, 61]) + line([90, 61], [170, 61]) + line([90, 61], [90, 211]) +
      path(`M ${x - r} ${top} L ${x - r} ${bottom} A ${r} 10 0 0 0 ${x + r} ${bottom} L ${x + r} ${top}`, pale) +
      ellipse(x, top, r, 10, pale) + text(41, 134, '0,6 m', 14) +
      polygon(corners) + circle(center, 52) + line([263, 139], [367, 139], orange) +
      text(315, 78, '4 cm', 15) + text(315, 166, 'd = 4 cm', 14) +
      text(315, 215, 'r = ?', 15) + text(210, 26, 'Đèn đặt khít hộp; mặt cắt đáy vuông', 16);
  }
  function sphere(label, detail, diameter = false, center = [210, 126], radius = 79) {
    const [x, y] = center;
    return circle(center, radius, pale) +
      path(`M ${x - radius} ${y} A ${radius} ${radius * 0.3} 0 0 0 ${x + radius} ${y}`) +
      path(`M ${x - radius} ${y} A ${radius} ${radius * 0.3} 0 0 1 ${x + radius} ${y}`, 'none', green, '5 4') +
      line(diameter ? [x - radius, y] : center, [x + radius, y], orange) +
      dot(center, 'O', -10, -12) + text(x + (diameter ? 0 : radius / 2), y + 31, label, 14) +
      (detail ? note(detail) : '');
  }
  function scoops() {
    return text(210, 26, 'Ba viên kem hình cầu; mỗi viên R = 3 cm', 16) +
      [[95, 111], [210, 111], [325, 111]].map(p => sphere('3 cm', '', false, p, 43)).join('') +
      path('M 67 173 L 89 216 L 331 216 L 353 173', pale) +
      line([67, 173], [353, 173]) + note('Tổng thể tích kem: ?');
  }

  add(18, 'mc0 tf0', prism('a cm', '10 cm', 'Lăng trụ đứng đáy vuông'), 'Đáy vuông cạnh a cm, chiều cao 10 cm.');
  add(18, 'sa2', prism('2 cm', '10 cm', 'Lăng trụ đứng đáy vuông; V = ?'), 'Đáy vuông cạnh 2 cm, chiều cao 10 cm.');
  add(18, 'mc1', prism('a = ? cm', 'a = ? cm', 'S toàn phần = 54 cm²'), 'Hình lập phương có diện tích toàn phần 54 cm²; cạnh chưa biết.');
  add(18, 'tf1', prism('a cm', 'a cm', 'Hình lập phương cạnh a; S = ?'), 'Hình lập phương cạnh a cm; không coi công thức được nêu là dữ kiện.');
  add(18, 'mc2 sa3 sa4', parabola(0.5, null, true), 'Parabol y = ax² đi qua (2; 2); chỉ đánh dấu điểm đã cho.', true);
  add(18, 'sa0', parabola(0.25, -3), 'Hàm số y = 0,25x²; x = −3, tung độ cần tìm không được đánh dấu.', true);
  add(18, 'sa1', parabola(0.25, -2), 'Hàm số y = 0,25x²; x = −2, tung độ cần tìm không được đánh dấu.', true);
  add(19, 'tf1 sa0', flight(), 'Vật phóng từ mặt đất có h = 19,6t − 4,9t²; chỉ vẽ đoạn 0 ≤ t ≤ 2,8, không đánh dấu thời điểm rơi.', true);
  add(19, 'sa1 sa2', rectangle('x m', '(x + 6) m', 'S = 280 m²'), 'Vườn chữ nhật: rộng x m, dài x + 6 m, diện tích 280 m².');
  add(20, 'sa1 sa3', rectangle('x m', 'y m', 'S = 300 m²; P = 74 m'), 'Bể bơi chữ nhật có diện tích 300 m², chu vi 74 m; x < y.');
  add(21, 'mc0 sa0', rectangle('x m', 'y m', 'S = 360 m²') +
    text(210, 222, 'Sau đổi: rộng x + 3; dài y − 4', 14), 'Đất chữ nhật diện tích 360 m²; tăng rộng 3 m, giảm dài 4 m, diện tích không đổi.');
  add(21, 'mc1 tf0', bars(['Ban đầu', 'Sau 2 năm'], [1200000, 1452000], 'Dân số (người); cùng tỉ lệ mỗi năm'),
    'Dân số ban đầu 1 200 000 người, sau hai năm 1 452 000 người; tỉ lệ mỗi năm chưa biết.');
  add(21, 'tf1 sa1 sa2', line([67, 91], [353, 91], green) + circle([67, 91], 4, green) +
    circle([353, 91], 4, green) + text(67, 72, 'Hà Nội', 15) + text(353, 72, 'Hải Phòng', 15) +
    text(210, 81, '120 km', 16) + text(210, 134, 'Ô tô khách: v km/h', 16) +
    text(210, 170, 'Ô tô con: (v + 20) km/h', 16) +
    text(210, 207, 'Xe con xuất phát sau 30 phút', 15) + note('Hai xe đến cùng lúc.'),
    'Quãng đường 120 km; xe con nhanh hơn 20 km/h, xuất phát sau 30 phút, đến cùng lúc; không ghi vận tốc kết luận.');
  add(22, 'mc0 mc1 tf0 tf1 sa0 sa1', survey(), 'Các ô giữ nguyên thứ tự kết quả khảo sát; chưa ghi tần số, tổng tần số hay mức ưu thế.');
  add(23, 'mc0 tf0 sa0', bars(['M', 'S', 'L'], [20, 13, 7], 'Cỡ áo lớp 9A: 40 bạn (tần số)'),
    'Lớp 9A: cỡ M có 20 bạn, S có 13 bạn, L có 7 bạn; không ghi tần số tương đối.');
  add(23, 'mc1 sa1', bars(['Xanh', 'Đỏ', 'Tím', 'Vàng'], [60, 30, 40, 20], 'Kết quả 150 lần quay (số lần)'),
    '150 lần quay: xanh 60, đỏ 30, tím 40, vàng 20; không suy đoán kích thước các phần trên bìa quay.');
  add(23, 'sa2', pie(), 'Biểu đồ tần số tương đối của 150 lần quay: xanh 60, đỏ 30, tím 40, vàng 20; góc quạt đỏ chưa ghi.');
  add(23, 'tf1', bars(['NLTS', 'CN-XD', 'Dịch vụ'], [3.36, 7.78, 9.99], 'Mức tăng trưởng GDP năm 2022', '%') +
    text(210, 246, 'NLTS: nông, lâm nghiệp, thủy sản', 14),
    'Tăng trưởng riêng: nông, lâm nghiệp và thủy sản 3,36%; công nghiệp và xây dựng 7,78%; dịch vụ 9,99%; không vẽ biểu đồ phân bố.');
  const internet = bars([['[0;', '0,5)'], ['[0,5;', '1,0)'], ['[1,0;', '1,5)'], ['[1,5;', '2,0)'], ['[2,0;', '2,5)']],
    [15, 27, 23, 18, 17], 'Internet (giờ): 2 000 phiếu', '%', true);
  add(24, 'mc0 sa0', internet, 'Các nhóm Internet [0; 0,5), [0,5; 1,0), [1,0; 1,5), [1,5; 2,0), [2,0; 2,5) có tỉ lệ 15%, 27%, 23%, 18%, 17%; 2 000 phiếu.');
  const running = bars([['[13;', '15)'], ['[15;', '17)'], ['[17;', '19)'], ['[19;', '21)']],
    [5, 20, 13, 2], 'Chạy 100 m: thời gian (giây), tần số', '', true);
  add(24, 'mc1 tf0', running, 'Nhóm thời gian chạy [13; 15), [15; 17), [17; 19), [19; 21) giây có tần số 5, 20, 13, 2; nhóm chứa đầu trái, không chứa đầu phải.');
  add(24, 'tf1 sa2', bars([['[15;', '16)'], ['[16;', '17)'], ['[17;', '18)'], ['[18;', '19)'], ['[19;', '20)'], ['[20;', '21)']],
    [8, 17, 30, 28, 12, 5], 'Chiều dài cà rốt (cm): tần số', '', true),
    'Các nhóm cà rốt [15; 16) đến [20; 21) cm có tần số 8, 17, 30, 28, 12, 5; không ghi phần trăm.');
  add(24, 'sa1', bars([['[0;', '5)'], ['[5;', '10)'], ['[10;', '15)'], ['[15;', '20)'], ['[20;', '25)'], ['[25;', '30)']],
    [15, 38, 50, 27, 20, 10], 'Chờ vé bóng đá (phút): tần số', '', true),
    'Nhóm chờ vé [0; 5) đến [25; 30) phút có tần số 15, 38, 50, 27, 20, 10.');
  add(25, 'mc0 tf0', cards('Hộp có đúng một thẻ mỗi số', ['1', '2', '3', '4', '5']) +
    text(210, 174, 'Lần 1 → lần 2; không hoàn lại', 16) + note('Ghi (số thẻ đầu; số thẻ sau).'),
    'Hộp chứa thẻ 1, 2, 3, 4, 5; rút hai thẻ có thứ tự, không hoàn lại; không vẽ cặp (2; 2).');
  add(25, 'mc1', cards('Ba bạn cần xếp: Mai, Việt, Lan', ['Mai', 'Việt', 'Lan'], 64) +
    line([85, 196], [335, 196], orange) + line([96, 196], [96, 216], orange) +
    line([324, 196], [324, 216], orange) + text(210, 172, '?       ?       ?', 17) +
    note('Ba chỗ trên ghế: từ trái sang phải; chưa xếp.'),
    'Xếp Mai, Việt, Lan vào ba chỗ có thứ tự từ trái sang phải; các thẻ tên không phải một cách ngồi đã chọn.');
  add(25, 'tf1 sa1', family(), 'Quan sát giới tính hai con theo thứ tự con lớn, con nhỏ; mỗi con trai hoặc gái; không liệt kê không gian mẫu.');
  add(25, 'sa0', cards('Nhóm I', ['Tùng', 'Sơn', 'Huy'], 61) + cards('Nhóm II', ['Hồng', 'Phương', 'Linh'], 164),
    'Nhóm I: Tùng, Sơn, Huy; nhóm II: Hồng, Phương, Linh; chọn một bạn mỗi nhóm.');
  add(26, 'mc0', family(), 'Hai con có giới tính độc lập, trai và gái đồng khả năng; ghi theo thứ tự con lớn, con nhỏ.');
  add(26, 'mc1 tf0 sa2', dice(), 'Hai xúc xắc I và II cân đối, đồng chất, gieo đồng thời; mỗi xúc xắc có các mặt 1 đến 6, chưa chọn kết quả.');
  add(26, 'tf1 sa1', twoBags(), 'Hai túi I, II mỗi túi chứa thẻ 1, 2, 3, 4; rút một thẻ mỗi túi rồi nhân; không ghi xác suất kết luận.');
  add(26, 'sa0 sa3', coinCards(), 'An gieo đồng xu cân đối; Bình rút một thẻ từ 1, 2, 3, 4, 5; hai phép thử độc lập.');
  add(27, 'mc0 tf0 sa0', threeArcs(), 'A, B, C trên (O); cung AB, BC, CA không chứa điểm thứ ba lần lượt 120°, 80°, 160°; không ghi góc nội tiếp.');
  add(27, 'mc1', crossing('inscribed'), 'A, B, C, D theo thứ tự trên (O); AC cắt BD tại X; ∠ADB = 30°, ∠DBC = 50°; ∠AXB chưa biết.');
  add(27, 'tf1', crossing('chords'), 'Hai dây AB và CD cắt nhau tại I bên trong (O); không ghi hệ thức tích đang xét.');
  add(27, 'sa1', crossing('central'), 'Thứ tự A, D, B, C trên (O); AB cắt CD tại I; góc ở tâm AOC = 60°, BOD = 80° chắn cung nhỏ.');
  add(28, 'mc0', rightCircum(), 'ABC vuông cân tại A; AB = AC = 2√2 cm; bán kính ngoại tiếp chưa biết, cạnh huyền không ghi số.');
  add(28, 'mc1', equilateral('r = 1 cm', true), 'Tam giác đều ABC ngoại tiếp đường tròn bán kính 1 cm; cạnh a chưa biết.');
  add(28, 'tf0 sa0', equilateral('R = 3 cm'), 'Tam giác đều ABC nội tiếp đường tròn bán kính 3 cm; không ghi cạnh hoặc diện tích suy ra.');
  add(28, 'tf1', contacts(), 'Đường tròn tâm I nội tiếp ABC, tiếp xúc AB tại E, AC tại F; IE vuông góc AB, IF vuông góc AC; không giả định hai góc bằng nhau.');
  add(28, 'sa1', equilateral('d = 30 cm', true, true), 'Khung tam giác đều ngoại tiếp đồng hồ tròn đường kính 30 cm, tiếp xúc cả ba cạnh; không ghi bán kính suy ra hoặc cạnh khung.');
  add(29, 'mc0 sa0', cyclic([110, 210, 310, 330], ['60°', '80°', '', '']),
    'Tứ giác ABCD nội tiếp; ∠A = 60°, ∠B = 80°; không ghi hai góc còn lại.');
  add(29, 'mc1', circumRectangle(), 'Hình chữ nhật dài 2x, rộng x, bán kính ngoại tiếp 2,5 cm; không ghi đường chéo suy ra hoặc diện tích.');
  add(29, 'tf0', cyclic([100, 200, 320, 380], ['', '70°', '90°', '']),
    'Tứ giác ABCD nội tiếp; ∠B = 70°, ∠C = 90°; ∠A không ghi số.');
  add(29, 'tf1', circumRectangle(true), 'ABCD là hình bình hành nội tiếp đường tròn; không coi góc A = 60° là dữ kiện.');
  add(29, 'sa1', cyclic([100, 220, 320, 380], ['80°', '', '', '110°']),
    'Tứ giác ABCD nội tiếp; ∠D = 110°, ∠A = 80°; ∠B chưa biết.');
  add(29, 'sa2', cyclic([100, 160, 220, 320], ['', '', '100°', '60°']),
    'Tứ giác ABCD nội tiếp; ∠C = 100°, ∠D = 60°; ∠A chưa biết.');
  add(30, 'mc0 sa2', rhombus(), 'Hình thoi ABCD có ∠A = 60°; M, N, P, Q là trung điểm AB, BC, CD, DA; tô lục giác MBNPDQ, không ghi cạnh hoặc góc cần tìm.');
  add(30, 'mc1', rotatedTriangle(), 'ABC đều nội tiếp (O), thứ tự ngược chiều kim đồng hồ; quay ngược chiều 60° cho D, E, F; thứ tự lục giác ADBECF.');
  add(30, 'tf0 tf1 sa1', pentagon(), 'Ngũ giác đều nội tiếp (O); chưa ghi giá trị góc quay giữ nguyên hình, không vẽ ảnh theo kết luận.');
  add(30, 'sa0', equilateral('R = 2 cm'), 'Tam giác đều ABC nội tiếp đường tròn bán kính 2 cm; cạnh a chưa biết.');
  add(31, 'mc0 sa2', cylinder('BC = 4 cm', 'AB = 3 cm', 'Quay ABCD quanh AB một vòng', true),
    'Hình chữ nhật ABCD có AB = 3 cm, BC = 4 cm; quay quanh AB tạo trụ; AB là trục, BC là bán kính.');
  add(31, 'mc1 sa0', cone(), 'SOA vuông tại O, OA = 8 cm, SA = 17 cm; quay quanh SO tạo nón; chiều cao SO chưa ghi số.');
  add(31, 'tf0 sa1', lamp(), 'Đèn trụ đặt khít hộp dài 0,6 m, đáy vuông cạnh 4 cm, bỏ qua bề dày; đường kính đèn 4 cm, bán kính chưa ghi số.');
  add(31, 'tf1', cylinder('r = 8 cm', 'h = ?', 'S xung quanh = 192π cm²'),
    'Hình trụ bán kính 8 cm, diện tích xung quanh 192π cm²; chiều cao chưa biết.');
  add(31, 'sa3', cylinder('r = 4 cm', 'h = 6 cm', 'Diện tích xung quanh: ?'),
    'Hình trụ bán kính 4 cm, chiều cao 6 cm; diện tích xung quanh cần tìm.');
  add(31, 'sa4', cylinder('r = 3 cm', 'h = 5 cm', 'Thể tích: ?'),
    'Hình trụ bán kính 3 cm, chiều cao 5 cm; thể tích cần tìm.');
  add(32, 'mc0', sphere('R = 3 cm', 'Diện tích mặt cầu: ?'), 'Hình cầu bán kính 3 cm; diện tích mặt cầu chưa biết.');
  add(32, 'mc1', scoops(), 'Cốc có ba viên kem hình cầu, mỗi viên bán kính 3 cm; không ghi thể tích.');
  add(32, 'tf0', sphere('R = ?', 'S mặt cầu = 100π cm²'), 'Hình cầu diện tích mặt cầu 100π cm²; không ghi bán kính kết luận.');
  add(32, 'tf1 sa1', sphere('d = 35 cm', 'Diện tích mặt ngoài: ?', true), 'Quả cầu gỗ đường kính 35 cm; không ghi bán kính suy ra hoặc diện tích kết luận.');
  add(32, 'sa0', sphere('R = ?', 'V = 972π cm³'), 'Hình cầu có thể tích 972π cm³; bán kính cần tìm.');
  add(32, 'sa2', sphere('R = ?', 'Miếng da: 49,83 cm²; số miếng: ?') +
    text(210, 26, 'Chu vi đường tròn lớn: 68,5 cm', 16),
    'Bóng cầu có chu vi đường tròn lớn 68,5 cm; mỗi miếng da diện tích 49,83 cm²; không ghi bán kính, diện tích cầu hoặc số miếng.');

  // Equation-only items: b19 mc0/mc1/tf0; b20 mc0/mc1/tf0/tf1/sa0/sa2.
  window.GeometryExercises.register(9, registry);
})();
