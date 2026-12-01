(function () {
  'use strict';

  const green = '#16766a', pale = '#dceee3', orange = '#e4ac62', ink = '#213c44';
  const registry = {};
  const text = (x, y, value, size = 15, anchor = 'middle') =>
    window.MathFormat.svgText(x, y, value, size, ink, anchor);
  const line = (a, b, color = green, dash = '') =>
    `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${color}" stroke-width="2"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  const path = (d, fill = 'none', color = green, dash = '') =>
    `<path d="${d}" fill="${fill}" stroke="${color}" stroke-width="2"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  const circle = (o, r, fill = 'none', color = green) =>
    `<circle cx="${o[0]}" cy="${o[1]}" r="${r}" fill="${fill}" stroke="${color}" stroke-width="2"/>`;
  const polygon = (points, fill = pale) =>
    `<polygon points="${points.map(p => p.join(',')).join(' ')}" fill="${fill}" stroke="${green}" stroke-width="2"/>`;
  const dot = (p, label, dx = 0, dy = -10) =>
    circle(p, 2.5, green) + (label ? text(p[0] + dx, p[1] + dy, label, 14) : '');
  const polar = (o, r, angle) => [
    o[0] + r * Math.cos(angle * Math.PI / 180),
    o[1] - r * Math.sin(angle * Math.PI / 180)
  ];
  const arc = (o, r, start, end, color = orange) => {
    const a = polar(o, r, start), b = polar(o, r, end);
    return path(`M ${a} A ${r} ${r} 0 ${end - start > 180 ? 1 : 0} 0 ${b}`, 'none', color);
  };
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const unit = (a, b) => {
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
    return [(b[0] - a[0]) / d, (b[1] - a[1]) / d];
  };
  function right(p, a, b, size = 10) {
    const u = unit(p, a), v = unit(p, b);
    const q = [p[0] + size * u[0], p[1] + size * u[1]];
    const s = [p[0] + size * v[0], p[1] + size * v[1]];
    return path(`M ${q} L ${q[0] + size * v[0]} ${q[1] + size * v[1]} L ${s}`);
  }
  const note = value => text(210, 242, value, 15);
  function add(key, body, caption) {
    if (registry[key]) throw new Error(`Khóa hình bị lặp: ${key}`);
    registry[key] = { body, caption: `${caption} Hình minh họa, không theo tỉ lệ.` };
  }

  function rectangle(ratio, length, width, inside, extra = '') {
    const w = Math.min(230, 150 * ratio), h = w / ratio, x = 210 - w / 2, y = 125 - h / 2;
    const a = [x, y], b = [x + w, y], c = [x + w, y + h], d = [x, y + h];
    return polygon([a, b, c, d]) + right(a, b, d) + right(c, b, d) +
      text(210, y - 14, length) + text(x - 12, 130, width, 15, 'end') +
      text(210, 133, inside) + (extra ? note(extra) : '');
  }
  function triangle({ base = 8, height = 6, bottom = '', vertical = '', hyp = '', angle = 'α', topAngle = '', query = '' } = {}) {
    const scale = Math.min(230 / base, 155 / height);
    const a = [80, 205], b = [80 + base * scale, 205], c = [80 + base * scale, 205 - height * scale];
    const degrees = Math.atan2(height, base) * 180 / Math.PI;
    let body = polygon([a, b, c]) + right(b, a, c) +
      dot(a, 'A', -13, 16) + dot(b, 'B', 12, 16) + dot(c, 'C', 13, -5);
    if (angle) body += arc(a, 30, 0, degrees) + text(a[0] + 52, a[1] - 12, angle);
    if (topAngle) body += text(c[0] - 24, c[1] + 37, topAngle);
    if (bottom) body += text((a[0] + b[0]) / 2, 230, bottom);
    if (vertical) body += text(b[0] + 15, (b[1] + c[1]) / 2 + 5, vertical, 15, 'start');
    if (hyp) body += text((a[0] + c[0]) / 2 - 15, (a[1] + c[1]) / 2 - 14, hyp);
    return body + (query ? text(210, 22, query, 16) : '');
  }
  function heightScene(distance, eye, rise, angle, object) {
    const scale = 145 / (eye + rise), ground = 211;
    const x = 80, foot = [x + distance * scale, ground];
    const e = [x, ground - eye * scale], h = [foot[0], e[1]];
    const top = [foot[0], ground - (eye + rise) * scale];
    return line([45, ground], [365, ground], ink) +
      line(foot, top) + line([x, ground], e, orange) + dot(e, 'M', -13, -5) +
      line(e, top, orange) + line(e, h, green, '5 4') + right(h, e, top) +
      arc(e, 32, 0, angle) + text(x + 54, e[1] - 9, `${angle}°`) +
      text((x + foot[0]) / 2, 232, `${distance} m`) +
      text(x - 10, (ground + e[1]) / 2 + 5, `${String(eye).replace('.', ',')} m`, 14, 'end') +
      text(foot[0] + 16, (ground + top[1]) / 2, 'h = ?', 16, 'start') +
      text(210, 24, object, 16);
  }

  function pointCircle(radius, distance, name, diameter = '') {
    const o = [175, 125], r = 76, p = [175 + r * distance / radius, 125];
    let b = circle(o, r) + dot(o, 'O', -10, 22) + line(o, p, orange) + dot(p, name, 12, 22);
    b += line(o, [175, 49]) + text(158, 85, diameter ? 'R = ?' : `R = ${radius} cm`, 14, 'end');
    b += text((o[0] + p[0]) / 2, 113, `O${name} = ${distance} cm`, 14);
    if (diameter) b += line([99, 125], [251, 125], green, '4 4') + text(210, 24, diameter);
    return b + note(`Vị trí của ${name} so với đường tròn?`);
  }
  function central(degrees, { radius = '', query = '', angleUnknown = false, sector = false } = {}) {
    const o = [190, 132], r = 84, start = 10, end = start + degrees;
    const a = polar(o, r, start), b = polar(o, r, end);
    let body = circle(o, r);
    if (sector) body += path(`M ${o} L ${a} A ${r} ${r} 0 ${degrees > 180 ? 1 : 0} 0 ${b} Z`, pale);
    body += line(o, a) + line(o, b) + arc(o, r, start, end) + arc(o, 26, start, end);
    body += dot(o, 'O', -12, 20) + dot(a, 'A', 12, 4) + dot(b, 'B', -10, -9);
    const t = polar(o, 46, start + degrees / 2);
    body += text(t[0], t[1] + 4, angleUnknown ? '?' : `${degrees}°`);
    if (radius) body += text(285, 157, `R = ${radius}`, 14);
    return body + (query ? note(query) : '');
  }
  function annulus(R, r) {
    const o = [198, 126], big = 90, small = big * r / R;
    return circle(o, big, pale) + circle(o, small, '#ffffff') +
      line(o, polar(o, big, 25), orange) + line(o, polar(o, small, 150)) +
      dot(o, 'O', 5, 20) + text(271, 88, `R = ${R}`, 15) +
      text(144, 99, `r = ${r}`, 15) + note('Diện tích vành khuyên S = ?');
  }
  function circleLine(R, d) {
    const o = [195, 106], r = 75, y = o[1] + r * d / R, h = [195, y];
    return circle(o, r) + dot(o, 'O', -12, -9) +
      line([65, y], [345, y], orange) + text(357, y + 5, 'a') +
      line(o, h, green, '5 4') + right(h, o, [345, y]) +
      line(o, [120, 106]) + text(143, 96, `R = ${R} cm`, 14) +
      text(211, (106 + y) / 2, `d = ${d} cm`, 14, 'start') +
      note('Số giao điểm của a và đường tròn?');
  }
  function tangent(R, OP) {
    const o = [145, 145], r = 72, p = [145 + 72 * OP / R, 145];
    const theta = Math.acos(R / OP) * 180 / Math.PI, a = polar(o, r, theta);
    return circle(o, r) + line(o, p, green, '5 4') + line(o, a) + line(a, p, orange) +
      right(a, o, p) + dot(o, 'O', -14, 14) + dot(a, 'A', 0, -13) + dot(p, 'P', 12, 5) +
      text(132, 91, `OA = ${R} cm`, 14, 'end') + text((o[0] + p[0]) / 2, 173, `OP = ${OP} cm`, 14) +
      text((a[0] + p[0]) / 2 + 14, (a[1] + p[1]) / 2 - 12, 'PA = ?') +
      note('PA tiếp xúc đường tròn tại A.');
  }
  function twoCircles(R, r, d) {
    const s = Math.min(17, 290 / (R + d + r), 88 / R);
    const a = [65 + R * s, 119], b = [a[0] + d * s, 119];
    return circle(a, R * s) + circle(b, r * s, 'none', orange) +
      line(a, b, ink, '5 4') + dot(a, 'O', 0, 20) + dot(b, 'I', 0, 20) +
      line(a, [a[0], a[1] - R * s]) + line(b, [b[0], b[1] - r * s], orange) +
      text(a[0] - 8, a[1] - R * s / 2, `R = ${R}`, 14, 'end') +
      text(b[0] + 9, b[1] - r * s / 2, `r = ${r}`, 14, 'start') +
      text((a[0] + b[0]) / 2, 157, `OI = ${d}`, 14) +
      note('Vị trí tương đối / số điểm chung?');
  }
  function inscribed(degrees, given, query, diameter = false, doubleVertex = false) {
    const o = [195, 129], r = 85, start = 220, end = start + degrees;
    const a = polar(o, r, start), b = polar(o, r, end), c = polar(o, r, 100);
    let body = circle(o, r) + line(c, a) + line(c, b) + arc(o, r, start, end);
    body += dot(o, 'O', 0, 19) + dot(a, 'A', -12, 9) + dot(b, 'B', 13, 9) + dot(c, 'C', -7, -13);
    if (diameter) body += line(a, b, orange);
    body += text(c[0] + 4, c[1] + 38, given === 'angle' ? `${degrees / 2}°` : '?', 16);
    body += text(204, 229, given === 'arc' ? `Cung AB: ${degrees}°` : (diameter ? 'AB là đường kính' : 'Cung AB = ?'));
    if (doubleVertex) {
      const d = polar(o, r, 40);
      body += line(d, a, orange) + line(d, b, orange) + dot(d, 'D', 12, -5) +
        text(d[0] - 24, d[1] + 20, '?');
    }
    return body + text(210, 20, query, 15);
  }
  function circumRight(bottom, vertical, hyp, query, showCenter = true) {
    const a = [104, 196], b = [280, 196], c = [280, 64], o = mid(a, c), r = 110;
    return circle(o, r) + polygon([a, b, c], 'none') + right(b, a, c) +
      line(a, c, orange) + dot(a, 'A', -12, 13) + dot(b, 'B', 12, 13) + dot(c, 'C', 12, -2) +
      (showCenter ? dot(o, 'O', -12, -10) : '') +
      (bottom ? text(193, 221, bottom) : '') +
      (vertical ? text(294, 135, vertical, 14, 'start') : '') +
      (hyp ? text(167, 112, hyp) : '') + text(210, 19, query, 16);
  }
  function equilateral(circum = true, radii = true) {
    const o = [210, 132], R = 90, r = 45;
    const points = [90, 210, 330].map(a => polar(o, R, a));
    let b = (circum ? circle(o, R) : '') + polygon(points, 'none') + circle(o, r) +
      dot(o, 'I', -11, 0);
    points.forEach((p, i) => { b += dot(p, 'ABC'[i], i === 1 ? -12 : 12, i ? 14 : -10); });
    if (radii) {
      b += line(o, points[0], orange) + line(o, [210, 177], orange) +
        right([210, 177], o, points[2]) + text(227, 88, 'R = ?', 14, 'start') +
        text(227, 158, 'r = ?', 14, 'start') + text(210, 203, 'AB = BC = CA = 6 cm');
    }
    return b;
  }
  function cyclic(angles, labels, drawCircle = true) {
    const o = [210, 129], r = 88;
    const points = angles.map(a => polar(o, r, a + 25));
    let b = (drawCircle ? circle(o, r) : '') + polygon(points, 'none');
    points.forEach((p, i) => {
      const u = unit(o, p);
      b += dot(p, 'ABCD'[i], u[0] * 16, u[1] * 16 + 4);
      if (labels[i]) b += text(o[0] + (p[0] - o[0]) * 0.65, o[1] + (p[1] - o[1]) * 0.65 + 5, labels[i], 14);
    });
    return b;
  }
  function regular(n, query, rotation = false) {
    const o = [210, 129], r = 87, points = Array.from({ length: n }, (_, i) => polar(o, r, 90 + i * 360 / n));
    let b = circle(o, r) + polygon(points) + dot(o, 'O', 12, 16);
    b += line(o, points[0], orange) + line(o, points[1], orange) + arc(o, 29, 90, 90 + 360 / n);
    const q = polar(o, 46, 90 + 180 / n);
    b += text(q[0], q[1], '?') + dot(points[0], 'A', 0, -12) + dot(points[1], 'B', -15, 0);
    if (!rotation) b += text(points[0][0] + 13, points[0][1] + 29, '?');
    return b + note(query);
  }
  function cylinder(rLabel, hLabel, query, radius = 3, height = 7) {
    const r = Math.min(67, 140 * radius / height), h = Math.min(140, 67 * height / radius);
    const x = 210, top = 43, bottom = top + h, ry = r * 0.3;
    return path(`M ${x - r} ${top} L ${x - r} ${bottom} A ${r} ${ry} 0 0 0 ${x + r} ${bottom} L ${x + r} ${top}`, pale) +
      `<ellipse cx="${x}" cy="${top}" rx="${r}" ry="${ry}" fill="${pale}" stroke="${green}" stroke-width="2"/>` +
      path(`M ${x - r} ${bottom} A ${r} ${ry} 0 0 1 ${x + r} ${bottom}`, 'none', green, '5 4') +
      line([x, top], [x, bottom], ink, '5 4') +
      line([x, top], [x + r, top], orange) + dot([x, top], 'O', -12, -8) +
      text(x + r / 2, top - 13, rLabel, 14) +
      line([x + r + 14, top], [x + r + 14, bottom], orange) +
      text(x + r + 22, (top + bottom) / 2, hLabel, 14, 'start') + note(query);
  }
  function cone(rLabel, hLabel, query, radius = 3, height = 4) {
    const r = Math.min(85, 140 * radius / height), h = Math.min(140, 85 * height / radius);
    const a = [200, 39], o = [200, 39 + h], l = [200 - r, o[1]], rr = [200 + r, o[1]], ry = r * 0.28;
    return path(`M ${a} L ${l} A ${r} ${ry} 0 0 0 ${rr} Z`, pale) +
      path(`M ${l} A ${r} ${ry} 0 0 1 ${rr}`, 'none', green, '5 4') +
      line(a, o, ink, '5 4') + line(o, rr, orange, '5 4') + right(o, a, rr) +
      dot(a, 'S', 0, -12) + dot(o, 'O', -13, 17) +
      text(185, (a[1] + o[1]) / 2, hLabel, 14, 'end') +
      text(200 + r / 2, o[1] + 23, rLabel, 14) +
      text(220 + r / 2, (a[1] + o[1]) / 2 - 5, 'l = ?', 14, 'start') + note(query);
  }
  function sphere(label, query, diameter = false) {
    const o = [210, 120], r = 83;
    let b = circle(o, r, pale) +
      path('M 127 120 A 83 25 0 0 0 293 120') +
      path('M 127 120 A 83 25 0 0 1 293 120', 'none', green, '5 4') +
      line(diameter ? [127, 120] : o, [293, 120], orange) + dot(o, 'O', -10, -12) +
      text(250, 146, label, 15);
    return b + note(query);
  }
  function pairedSolids(query) {
    return `<g transform="translate(-8 25) scale(.7)">${cylinder('r', 'h', '', 3, 5)}</g>` +
      `<g transform="translate(143 25) scale(.7)">${cone('r', 'h', '', 3, 5)}</g>` +
      text(114, 199, 'Hình trụ', 15) + text(285, 199, 'Hình nón', 15) + note(query);
  }
  function pie(fractions, labels) {
    const o = [175, 128], r = 88;
    let start = 90, b = circle(o, r);
    fractions.forEach((f, i) => {
      const end = start + 360 * f, a = polar(o, r, start), c = polar(o, r, end);
      b += path(`M ${o} L ${a} A ${r} ${r} 0 ${f > 0.5 ? 1 : 0} 0 ${c} Z`, i % 2 ? pale : '#ffffff');
      const p = polar(o, r * 0.64, (start + end) / 2);
      b += text(p[0], p[1] + 4, labels[i], 14);
      start = end;
    });
    return b + text(308, 110, 'Góc quạt', 15) + text(308, 137, 'α = ?', 18);
  }

  add('g9-v1-b3:example:1', rectangle(11 / 6, 'Dài = ? m', 'Rộng = ? m', 'Chu vi 34 m', 'Chiều dài hơn chiều rộng 5 m.'),
    'Hình chữ nhật có chu vi 34 m, dài hơn rộng 5 m.');
  add('g9-v1-b11:example:0', triangle({ bottom: 'kề: 8 cm', vertical: 'đối: 6 cm', hyp: '? cm', query: 'sin α = ?; tan α = ?' }),
    'Tam giác vuông có cạnh đối góc α là 6 cm, cạnh kề là 8 cm.');
  add('g9-v1-b11:example:1',
    `<g transform="translate(2 18) scale(.54)">${triangle({ base: 1, height: Math.sqrt(3), angle: '60°', query: 'cos 60° = ?' })}</g>` +
    `<g transform="translate(201 18) scale(.54)">${triangle({ base: 1, height: 1, angle: '45°', query: 'cot 45° = ?' })}</g>` +
    note('Hai tam giác vuông xét riêng biệt.'),
    'Hai góc nhọn 60° và 45° trong hai tam giác vuông.');
  add('g9-v1-b11:quiz', triangle({ bottom: 'cạnh kề', vertical: 'cạnh đối', hyp: 'cạnh huyền', query: 'cos α = ?' }),
    'Tên cạnh được xét theo góc nhọn α trong tam giác vuông tại B.');
  add('g9-v1-b12:example:0', triangle({ base: 4, height: 4 * Math.sqrt(3), hyp: 'Thang 8 m', vertical: 'h = ?', angle: '60°' }),
    'Thang dài 8 m hợp với mặt đất nằm ngang góc 60°; tường thẳng đứng.');
  add('g9-v1-b12:example:1', triangle({ base: 12, height: 12, bottom: '12 m', vertical: 'h = ?', angle: '45°' }),
    'Điểm quan sát ở mặt đất cách chân cột thẳng đứng 12 m, góc nâng 45°.');
  add('g9-v1-b12:quiz', triangle({ base: Math.sqrt(3), height: 1, hyp: '10 cm', vertical: '? cm', angle: '30°' }),
    'Tam giác vuông có cạnh huyền 10 cm và góc nhọn 30°.');
  add('g9-v1-c4-review79:example:0', triangle({ base: 12, height: 5, bottom: '12 cm', vertical: '5 cm', hyp: '? cm', query: 'sin α = ?' }),
    'Tam giác vuông có hai cạnh góc vuông 5 cm và 12 cm; α đối diện cạnh 5 cm.');
  add('g9-v1-c4-review79:example:1', triangle({ base: Math.sqrt(3), height: 1, bottom: 'kề = ? cm', hyp: '14 cm', angle: '30°' }),
    'Tam giác vuông có cạnh huyền 14 cm và góc 30°; cần tìm cạnh kề.');
  add('g9-v1-c4-review79:quiz', triangle({ angle: 'α', topAngle: 'β', query: 'α + β = ?' }),
    'α và β là hai góc nhọn trong cùng một tam giác vuông.');
  add('g9-v1-c4-review81:example:0', heightScene(10, 1.5, 10, 45, 'Cột thẳng đứng; mặt đất nằm ngang'),
    'Mắt cao 1,5 m, cách chân cột 10 m; góc nâng 45°.');
  add('g9-v1-c4-review81:example:1', triangle({ base: Math.sqrt(3), height: 1, hyp: 'Dây 18 m', bottom: 'Hình chiếu = ? m', angle: '30°' }),
    'Dây thẳng dài 18 m hợp với phương ngang góc 30°.');
  add('g9-v1-c4-review81:quiz', triangle({ bottom: 'kề (đã biết)', vertical: 'đối = ?', query: 'Chọn hệ thức tìm cạnh đối.' }),
    'Tam giác vuông cho cạnh kề và góc nhọn α; cần tìm cạnh đối.');

  add('g9-v1-b13:example:0', pointCircle(5, 3, 'M'), 'Đường tròn tâm O bán kính 5 cm, OM = 3 cm.');
  add('g9-v1-b13:example:1', pointCircle(21, 21, 'N', 'Đường kính bánh xe: 42 cm'),
    'Bánh xe có đường kính 42 cm; ON = 21 cm.');
  add('g9-v1-b13:quiz', pointCircle(4, 6, 'M'), 'Đường tròn bán kính 4 cm; điểm M cách tâm 6 cm.');
  add('g9-v1-b14:example:0', central(110, { query: 'Số đo cung nhỏ AB = ?; cung lớn AB = ?' }),
    'Hai bán kính OA, OB tạo góc ở tâm 110°.');
  {
    const o = [205, 128], r = 87;
    const points = [15, 85, 165, 265].map(a => polar(o, r, a));
    let b = circle(o, r) + line(points[0], points[1]) + line(points[2], points[3], orange) +
      arc(o, r, 15, 85) + arc(o, r, 165, 265);
    points.forEach((p, i) => { const u = unit(o, p); b += dot(p, 'ABCD'[i], 15 * u[0], 15 * u[1] + 4); });
    b += text(261, 58, '70°') + text(113, 144, '100°') + note('So sánh dây AB và CD?');
    add('g9-v1-b14:example:1', b, 'Trên cùng đường tròn, cung nhỏ AB là 70°, cung nhỏ CD là 100°.');
  }
  add('g9-v1-b14:quiz', central(80, { query: 'Số đo cung nhỏ AB = ?' }), 'Góc ở tâm AOB bằng 80°.');
  add('g9-v1-b15:example:0', central(60, { radius: '9 cm', sector: true, query: 'Độ dài cung AB = ?; diện tích quạt = ?' }),
    'Quạt tròn bán kính 9 cm, góc ở tâm 60°.');
  add('g9-v1-b15:example:1', annulus(7, 4), 'Vành khuyên đồng tâm có hai bán kính 7 cm và 4 cm.');
  add('g9-v1-b15:quiz', central(90, { radius: '4 cm', sector: true, query: 'Diện tích quạt S = ?' }),
    'Quạt tròn có góc ở tâm 90°, bán kính 4 cm.');
  add('g9-v1-c5-review96:example:0', central(120, { radius: '6 cm', query: 'Độ dài cung AB = ?' }),
    'Cung tròn 120° thuộc đường tròn bán kính 6 cm.');
  add('g9-v1-c5-review96:example:1', central(180, { radius: '5 cm', sector: true, query: 'Diện tích quạt S = ?' }),
    'Quạt tròn bán kính 5 cm có góc ở tâm 180°.');
  add('g9-v1-c5-review96:quiz', annulus(5, 3), 'Vành khuyên có hai bán kính R = 5, r = 3, cùng đơn vị độ dài.');
  add('g9-v1-b16:example:0', circleLine(5, 3), 'Đường thẳng a cách tâm đường tròn 3 cm; bán kính 5 cm.');
  add('g9-v1-b16:example:1', tangent(6, 10), 'PA tiếp xúc tại A; OA = 6 cm, OP = 10 cm.');
  {
    const o = [160, 125], a = [240, 125];
    add('g9-v1-b16:quiz', circle(o, 80) + line(o, a) + line([240, 30], [240, 220], orange) +
      dot(o, 'O', -12, 16) + dot(a, 'A', 14, 5) + text(267, 32, 't') +
      text(218, 104, '?', 20) + note('t là tiếp tuyến tại A; góc giữa t và OA = ?'),
    'Đường thẳng t tiếp xúc đường tròn tâm O tại A.');
  }
  add('g9-v1-b17:example:0', twoCircles(6, 2, 7), 'Hai đường tròn có R = 6 cm, r = 2 cm, khoảng cách tâm 7 cm.');
  add('g9-v1-b17:example:1', twoCircles(5, 3, 2), 'Hai đường tròn có bán kính 5 cm và 3 cm; khoảng cách tâm 2 cm.');
  add('g9-v1-b17:quiz', twoCircles(4, 3, 7), 'Hai đường tròn có R = 4, r = 3, khoảng cách tâm 7, cùng đơn vị.');
  add('g9-v1-c5-review108:example:0', circleLine(8, 8), 'Bán kính 8 cm; khoảng cách vuông góc từ tâm đến đường thẳng là 8 cm.');
  add('g9-v1-c5-review108:example:1', twoCircles(7, 2, 3), 'Hai bán kính 7 cm và 2 cm, khoảng cách tâm 3 cm.');
  add('g9-v1-c5-review108:quiz', twoCircles(6, 4, 5), 'Hai bán kính 6 và 4; khoảng cách tâm 5, cùng đơn vị.');
  add('g9-v1-c5-review112:example:0', tangent(5, 13), 'PA tiếp xúc tại A; OP = 13 cm, OA = 5 cm.');
  add('g9-v1-c5-review112:example:1', central(45, { radius: '8 cm', sector: true, query: 'Diện tích quạt S = ?' }),
    'Quạt tròn có góc ở tâm 45°, bán kính 8 cm.');
  add('g9-v1-c5-review112:quiz', circle([210, 126], 84) + line([126, 126], [294, 126], orange) +
    dot([126, 126], 'A', -12, 0) + dot([294, 126], 'B', 12, 0) + dot([210, 126], 'O', 0, 20) +
    text(210, 104, 'AB = 18 cm') + text(250, 151, 'R = ?') + note('AB là đường kính.'),
    'Đường kính AB dài 18 cm, đi qua tâm O.');
  add('g9-v1-cactivities-activity116:example:0', heightScene(9, 1.4, 9, 45, 'Cây thẳng đứng; dụng cụ tại M'),
    'Dụng cụ cao 1,4 m, cách chân cây 9 m, góc nâng 45°.');
  add('g9-v1-cactivities-activity116:example:1', triangle({ base: 16, height: 16 / Math.sqrt(3), bottom: '16 m', vertical: '? m', angle: '30°' }),
    'Tam giác vuông có cạnh ngang 16 m và góc quan sát 30°; cần tìm cạnh đối.');
  add('g9-v1-cactivities-activity116:quiz',
    line([80, 214], [330, 214], ink) + line([280, 214], [280, 54]) +
    line([100, 187.3333333333], [280, 187.3333333333], green, '5 4') +
    line([100, 214], [100, 187.3333333333], orange) + dot([100, 187.3333333333], 'M', -12, -8) +
    text(87, 206, '1,6 m', 14, 'end') + text(267, 125, '8 m', 15, 'end') +
    text(300, 137, 'h = ?', 16, 'start') + note('Mặt đất nằm ngang; vật thẳng đứng.'),
    'Mắt M cao 1,6 m; phần vật cao hơn mắt là 8 m.');

  add('g9-v2-b21:example:0', rectangle(8 / 5, 'x + 3 (m)', 'x (m)', 'S = 40 m²', 'x > 0; kích thước = ?'),
    'Hình chữ nhật dài hơn rộng 3 m, diện tích 40 m².');
  add('g9-v2-b21:quiz', rectangle(1, '? m', '? m', 'S = 49 m²'), 'Hình vuông có diện tích 49 m²; cần tìm độ dài cạnh.');
  add('g9-v2-c6-review28:example:1', rectangle(8 / 6, 'x + 2 (m)', 'x (m)', 'S = 48 m²', 'x > 0; kích thước = ?'),
    'Hình chữ nhật rộng x m, dài (x + 2) m và có diện tích 48 m².');
  add('g9-v2-b23:example:0', pie([0.3, 0.7], ['9 phiếu', 'còn lại']) + text(210, 22, 'Tổng: 30 phiếu'),
    'Biểu đồ quạt cho lựa chọn có 9 trong 30 phiếu; cần tìm góc quạt của lựa chọn đó.');
  add('g9-v2-c7-review43:example:1', pie([0.4, 0.6], ['40%', '60%']) + text(210, 22, 'Tổng: 50 quan sát'),
    'Một nhóm chiếm 40% trong 50 quan sát; góc quạt của nhóm chưa biết.');
  add('g9-v2-c7-review54:example:1', pie([0.25, 0.75], ['12', 'còn lại']) + text(210, 22, 'Tổng: 48 quan sát'),
    'Nhóm cần xét có 12 trong 48 quan sát; cần tính phần trăm và góc quạt.');

  add('g9-v2-b27:example:0', inscribed(130, 'arc', '∠ACB = ?'), 'Góc ACB nội tiếp chắn cung AB 130° không chứa C.');
  add('g9-v2-b27:example:1', inscribed(180, '', '∠ACB = ?', true), 'AB là đường kính; C thuộc đường tròn, khác A và B.');
  add('g9-v2-b27:quiz', inscribed(70, 'angle', 'Số đo cung AB không chứa C = ?'), 'Góc nội tiếp ACB bằng 35°.');
  add('g9-v2-b28:example:0', circumRight('6 cm', '8 cm', '', 'Bán kính ngoại tiếp R = ?'),
    'Tam giác vuông tại B có hai cạnh góc vuông 6 cm và 8 cm.');
  add('g9-v2-b28:example:1', equilateral(), 'Tam giác đều cạnh 6 cm, có đường tròn ngoại tiếp và nội tiếp.');
  add('g9-v2-b28:quiz', equilateral(false, false) + note('Tâm I là giao của những đường nào?'),
    'Đường tròn tâm I tiếp xúc ba cạnh tam giác; cần xác định cách dựng tâm.');
  add('g9-v2-c9-review78:example:0', inscribed(150, 'arc', 'Góc nội tiếp ACB = ?'),
    'Cung AB không chứa đỉnh C có số đo 150°.');
  add('g9-v2-c9-review78:example:1', circumRight('', '', '18 cm', 'Bán kính ngoại tiếp R = ?'),
    'Tam giác vuông có cạnh huyền AC dài 18 cm.');
  add('g9-v2-c9-review78:quiz', inscribed(120, '', 'So sánh ∠ACB và ∠ADB?', false, true),
    'Hai góc nội tiếp ACB và ADB cùng chắn cung AB không chứa C, D.');
  add('g9-v2-b29:example:0', cyclic([0, 70, 210, 286], ['108°', '75°', '?', '?']) + note('ABCD nội tiếp; ∠C = ?; ∠D = ?'),
    'Tứ giác ABCD nội tiếp có góc A bằng 108°, góc B bằng 75°.');
  add('g9-v2-b29:example:1', cyclic([0, 60, 180, 244], ['92°', '', '88°', ''], false) + note('ABCD có nội tiếp được không?'),
    'Tứ giác lồi ABCD có hai góc đối A = 92°, C = 88°; chưa vẽ đường tròn kết luận.');
  add('g9-v2-b29:quiz', cyclic([0, 60, 120, 240], ['', '120°', '', '?']) + note('ABCD nội tiếp; ∠D = ?'),
    'Tứ giác ABCD nội tiếp có góc B bằng 120°.');
  add('g9-v2-b30:example:0', regular(6, 'Lục giác đều: góc ở tâm = ?; góc trong = ?'),
    'Lục giác đều, O là tâm, A và B là hai đỉnh liên tiếp.');
  add('g9-v2-b30:example:1', regular(8, 'Góc quay dương nhỏ nhất quanh O = ?', true),
    'Bát giác đều; xét phép quay quanh tâm đưa hình trùng chính nó.');
  add('g9-v2-b30:quiz', regular(5, 'Ngũ giác đều: góc trong tại A = ?'),
    'Ngũ giác đều có năm cạnh và năm góc bằng nhau.');
  add('g9-v2-c9-review90:example:0', cyclic([0, 60, 180, 254], ['?', '', '83°', '']) + note('ABCD nội tiếp; ∠A = ?'),
    'Tứ giác ABCD nội tiếp có góc C bằng 83°.');
  add('g9-v2-c9-review90:example:1', regular(10, 'Thập giác đều: góc AOB = ?', true),
    'Thập giác đều có tâm O, A và B là hai đỉnh liên tiếp.');
  {
    const a = [100, 65], b = [320, 65], c = [320, 195], d = [100, 195];
    add('g9-v2-c9-review90:quiz', polygon([a, b, c, d]) + right(a, b, d) + right(b, a, c) +
      right(c, b, d) + right(d, a, c) + dot(a, 'A', -12, -7) + dot(b, 'B', 12, -7) +
      dot(c, 'C', 12, 17) + dot(d, 'D', -12, 17) + note('Có đường tròn đi qua cả A, B, C, D không?'),
    'ABCD là hình chữ nhật; chưa vẽ đường tròn để không kết luận thay người học.');
  }
  add('g9-v2-c9-review92:example:0', inscribed(96, 'angle', 'Số đo cung AB không chứa C = ?'),
    'Góc nội tiếp ACB bằng 48°.');
  add('g9-v2-c9-review92:example:1', central(30, { query: 'Góc quay một bước 30°; số cạnh n = ?' }) +
    text(210, 22, 'OA, OB đi qua hai đỉnh liên tiếp'),
    'Hai bán kính tới hai đỉnh liên tiếp của đa giác đều tạo góc 30°; chỉ vẽ một phần để không lộ số cạnh.');
  add('g9-v2-c9-review92:quiz', circumRight('', '', '', 'Tâm ngoại tiếp tam giác nằm ở đâu?', false),
    'Tam giác ABC vuông tại B và đường tròn đi qua ba đỉnh; chưa đánh dấu tâm.');

  add('g9-v2-b31:example:0', cylinder('r = 3 cm', 'h = 7 cm', 'V = ?; diện tích toàn phần = ?'),
    'Hình trụ có bán kính đáy 3 cm, chiều cao 7 cm; nét đứt là phần khuất.');
  add('g9-v2-b31:example:1', cone('r = 3 cm', 'h = 4 cm', 'l = ?; V = ?; diện tích xung quanh = ?'),
    'Hình nón có bán kính đáy 3 cm, chiều cao vuông góc 4 cm; nét đứt là phần khuất.');
  add('g9-v2-b31:quiz', pairedSolids('Cùng r và h; V nón so với V trụ = ?'),
    'Hình trụ và hình nón cùng bán kính đáy r, cùng chiều cao h.');
  add('g9-v2-b32:example:0', sphere('R = 3 cm', 'Diện tích mặt cầu S = ?; thể tích V = ?'),
    'Hình cầu bán kính 3 cm; nửa đường xích đạo khuất vẽ nét đứt.');
  add('g9-v2-b32:example:1',
    `<g transform="translate(47 68) scale(.48)">${sphere('d = 4 cm', '', true)}</g>` +
    `<g transform="translate(76 10) scale(.96)">${sphere('d = 8 cm', '', true)}</g>` +
    note('Diện tích và thể tích tăng mấy lần?'),
    'Hai hình cầu có đường kính lần lượt 4 cm và 8 cm.');
  add('g9-v2-b32:quiz', sphere('R = 2 cm', 'Thể tích hình cầu V = ?'), 'Hình cầu có bán kính 2 cm.');
  add('g9-v2-c10-review106:example:0',
    cylinder('d = 10 cm', 'h = 8 cm', 'Thể tích V = ?', 5, 8)
      .replace(line([210, 43], [277, 43], orange), line([143, 43], [277, 43], orange)),
    'Hình trụ có đường kính đáy 10 cm, chiều cao 8 cm.');
  add('g9-v2-c10-review106:example:1', sphere('R = 6 cm', 'Diện tích mặt cầu S = ?'), 'Hình cầu có bán kính 6 cm.');
  add('g9-v2-c10-review106:quiz', cylinder('r', 'h', 'V = ? (đơn vị)', 3, 5) + text(210, 21, 'Các độ dài đo bằng cm'),
    'Một khối trụ có các kích thước đo bằng cm; cần chọn đơn vị đo thể tích.');
  add('g9-v2-c10-review108:example:0', cone('r = 5 cm', 'h = 12 cm', 'Diện tích xung quanh = ?', 5, 12),
    'Hình nón có bán kính đáy 5 cm, chiều cao 12 cm; đường sinh chưa biết.');
  add('g9-v2-c10-review108:example:1', pairedSolids('V trụ = 81π cm³; V nón = ?'),
    'Hình trụ có thể tích 81π cm³; hình nón cùng đáy và cùng chiều cao.');
  add('g9-v2-c10-review108:quiz', cylinder('r = 2 cm', 'h = 5 cm', 'Diện tích xung quanh = ?', 2, 5),
    'Hình trụ có bán kính đáy 2 cm, chiều cao 5 cm.');

  {
    const a = [100, 151], b = [320, 151], m = [210, 151];
    add('g9-v2-cactivities-activity115:example:0',
      line([65, 151], [355, 151], ink) + line([210, 216], [210, 32], ink) +
      dot(a, 'A(−4; 0)', 0, 25) + dot(b, 'B(4; 0)', 0, 25) + dot(m, 'O', -12, 20) +
      text(365, 155, 'x') + text(222, 29, 'y') +
      text(210, 20, 'Đường trung trực AB = ?') + note('Tìm đường thẳng cách đều A và B.'),
      'A(−4; 0), B(4; 0) trên trục hoành; hệ trục tọa độ dùng để dựng trung trực.');
    const aa = [155, 143], bb = [265, 143], cc = [210, 143 - 55 * Math.sqrt(3)];
    add('g9-v2-cactivities-activity115:example:1',
      circle(aa, 110) + circle(bb, 110, 'none', orange) + polygon([aa, bb, cc], 'none') +
      dot(aa, 'A', -12, 18) + dot(bb, 'B', 12, 18) + dot(cc, 'C', 0, -12) +
      text(210, 170, 'AB = 4 cm') + note('Hai đường tròn cùng bán kính 4 cm.'),
      'Hai đường tròn tâm A và B, cùng bán kính AB = 4 cm, cắt nhau tại C.');
    const p = [210, 60];
    add('g9-v2-cactivities-activity115:quiz',
      line(a, b) + line([210, 30], [210, 211], orange) + right(m, a, p) +
      dot(a, 'A', -12, 17) + dot(b, 'B', 12, 17) + dot(m, 'M', 12, 18) + dot(p, 'P', 13, 0) +
      line(a, p, green, '5 4') + line(b, p, green, '5 4') +
      text(155, 99, 'PA = ?', 14) + text(270, 99, 'PB = ?', 14) +
      text(210, 21, 'AM = MB; PM ⟂ AB') + note('P trên trung trực AB: quan hệ nào luôn đúng?'),
      'M là trung điểm AB, đường qua M vuông góc AB chứa P; chưa đánh dấu PA, PB bằng nhau.');
  }
  add('g9-v2-cactivities-activity120:example:1', pie([0.2, 0.3, 0.5], ['2', '3', '5']) + text(210, 21, 'Tần số: 2, 3, 5') +
    note('Ba góc quạt lần lượt bằng bao nhiêu?'),
    'Biểu đồ quạt ứng với ba tần số 2, 3, 5; chưa ghi số đo góc.');
  add('g9-v2-cyear-review127:example:1', cone('r = 3 cm', 'h = 6 cm', 'Thể tích hình nón V = ?', 3, 6),
    'Phần hình học của bài hỗn hợp: hình nón bán kính đáy 3 cm, chiều cao 6 cm.');

  window.GeometryExercises.register(9, registry);
})();
