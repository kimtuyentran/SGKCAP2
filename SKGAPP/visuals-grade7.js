(function () {
  'use strict';
  const C = { green: '#16766a', mint: '#dceee3', orange: '#e4ac62', blue: '#829ebe', ink: '#213c44', white: '#ffffff' };
  function text(x, y, value, size = 16, color = C.ink, anchor = 'middle') {
    const fraction = window.MathFormat.tokens(value).some(token => token.type === 'fraction');
    return window.MathFormat.svgText(x, fraction ? Math.min(192, Math.max(33, y)) : Math.min(202, y),
      value, fraction ? Math.max(20, size) : size, color, anchor);
  }
  const escape = value => String(value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const line = (x1, y1, x2, y2, color = C.green, dash = '') =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="2" fill="none"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  const rect = (x, y, w, h, fill = C.mint, stroke = C.green) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
  const circle = (x, y, r = 5, fill = C.green, stroke = C.ink) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`;
  const poly = (points, fill = C.mint, stroke = C.green) =>
    `<polygon points="${points.map(p => p.join(',')).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
  const path = (d, color = C.green, fill = 'none') => `<path d="${d}" stroke="${color}" stroke-width="2" fill="${fill}"/>`;
  function arrow(a, b, color = C.orange) {
    const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
    return line(...a, ...b, color) + poly([b,
      [b[0] - 8 * Math.cos(ang - 0.45), b[1] - 8 * Math.sin(ang - 0.45)],
      [b[0] - 8 * Math.cos(ang + 0.45), b[1] - 8 * Math.sin(ang + 0.45)]], color, color);
  }
  function arc(x, y, r, start, end, color = C.orange) {
    const rad = a => a * Math.PI / 180;
    const a = [x + r * Math.cos(rad(start)), y + r * Math.sin(rad(start))];
    const b = [x + r * Math.cos(rad(end)), y + r * Math.sin(rad(end))];
    return path(`M${a.join(',')} A${r},${r} 0 ${end - start > 180 ? 1 : 0} 1 ${b.join(',')}`, color);
  }
  const right = (x, y, sx = 1, sy = -1) => path(`M${x + sx * 10},${y} L${x + sx * 10},${y + sy * 10} L${x},${y + sy * 10}`, C.ink);
  function tick(a, b, count = 1, color = C.ink) {
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const ux = (b[0] - a[0]) / len, uy = (b[1] - a[1]) / len;
    let out = '';
    for (let i = 0; i < count; i++) {
      const shift = (i - (count - 1) / 2) * 6;
      const x = (a[0] + b[0]) / 2 + ux * shift, y = (a[1] + b[1]) / 2 + uy * shift;
      out += line(x - uy * 6, y + ux * 6, x + uy * 6, y - ux * 6, color);
    }
    return out;
  }
  function foot(p, a, b) {
    const dx = b[0] - a[0], dy = b[1] - a[1];
    const k = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy);
    return [a[0] + k * dx, a[1] + k * dy];
  }
  function footMark(p, h, a, b) {
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]), alt = Math.hypot(p[0] - h[0], p[1] - h[1]);
    const u = [(b[0] - a[0]) / len * 8, (b[1] - a[1]) / len * 8];
    const v = [(p[0] - h[0]) / alt * 8, (p[1] - h[1]) / alt * 8];
    return path(`M${h[0] + u[0]},${h[1] + u[1]} L${h[0] + u[0] + v[0]},${h[1] + u[1] + v[1]} L${h[0] + v[0]},${h[1] + v[1]}`, C.ink);
  }
  const svg = (label, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 210" role="img" aria-label="${escape(label)}">${body}</svg>`;
  const s = (title, caption, body) => ({ title, caption, body });
  function bar(x, y, n, shaded, w = 280, h = 28, color = C.green) {
    return Array.from({ length: n }, (_, i) => rect(x + i * w / n, y, w / n, h, i < shaded ? color : C.white)).join('');
  }
  function grid(x, y, cols, rows, shaded, cell = 16) {
    return Array.from({ length: cols * rows }, (_, i) =>
      rect(x + i % cols * cell, y + Math.floor(i / cols) * cell, cell, cell, i < shaded ? C.green : C.white)).join('');
  }
  function numberline(min, max, step, points = [], y = 115) {
    const x = n => 38 + (n - min) * 284 / (max - min);
    let out = arrow([28, y], [340, y], C.ink);
    for (let n = min; n <= max + 0.00001; n += step)
      out += line(x(n), y - 5, x(n), y + 5, C.ink) + text(x(n), y + 28, n === 0 ? '0' : String(+n.toFixed(2)).replace('.', ','), 14);
    for (const [value, label] of points) out += circle(x(value), y, 6, C.orange) + text(x(value), y - 23, label, 16);
    return { body: out, x };
  }
  function chart(xs, ys, xMax, yMax, xTitle, yTitle, xTicks, yTicks, join = true) {
    const px = x => 52 + x * 270 / xMax, py = y => 165 - y * 125 / yMax;
    let out = '';
    yTicks.forEach(y => { out += line(52, py(y), 322, py(y), C.blue, '3 4') + text(43, py(y) + 5, y, 14, C.ink, 'end'); });
    out += arrow([52, 165], [339, 165], C.ink) + arrow([52, 165], [52, 26], C.ink);
    xTicks.forEach(x => { out += line(px(x), 161, px(x), 169, C.ink) + text(px(x), 187, x, 14); });
    out += text(18, 20, yTitle, 14, C.ink, 'start') + text(336, 206, xTitle, 14, C.ink, 'end');
    xs.forEach((x, i) => {
      if (join && i) out += line(px(xs[i - 1]), py(ys[i - 1]), px(x), py(ys[i]), C.green);
      out += circle(px(x), py(ys[i]), 5, C.orange);
    });
    return out;
  }
  function pie(parts, labels, totalLabel) {
    const colors = [C.green, C.orange, C.blue, C.mint];
    let start = -90, out = '';
    parts.forEach((v, i) => {
      const end = start + v * 3.6, rad = a => a * Math.PI / 180;
      const a = [110 + 73 * Math.cos(rad(start)), 102 + 73 * Math.sin(rad(start))];
      const b = [110 + 73 * Math.cos(rad(end)), 102 + 73 * Math.sin(rad(end))];
      out += path(`M110,102 L${a.join(',')} A73,73 0 ${v > 50 ? 1 : 0} 1 ${b.join(',')} Z`, C.ink, colors[i]);
      const m = rad((start + end) / 2);
      out += text(110 + 45 * Math.cos(m), 107 + 45 * Math.sin(m), `${v}%`, 14, i === 0 ? C.white : C.ink);
      out += rect(205, 47 + i * 39, 14, 14, colors[i]) + text(228, 60 + i * 39, labels[i], 14, C.ink, 'start');
      start = end;
    });
    return out + text(180, 198, totalLabel, 15);
  }
  function parallel(mode = 'alternate') {
    const top = [207, 60], bottom = [161, 140];
    let out = line(35, 60, 325, 60) + line(35, 140, 325, 140) + line(133, 189, 236, 10, C.ink);
    out += text(320, 49, 'a', 16) + text(320, 129, 'b', 16) + text(248, 24, 'c', 16);
    out += arc(...top, 21, 120, 180) + text(171, 93, '60°', 15);
    if (mode === 'alternate') out += arc(...bottom, 21, 300, 360) + text(197, 122, '60°', 15);
    else out += arc(...bottom, 21, 180, 300) + text(120, 117, '120°', 15);
    return out;
  }
  function congruent(mode) {
    let out = '';
    for (let k = 0; k < 2; k++) {
      const dx = k * 175, A = [22 + dx, 158], B = [152 + dx, 158], D = [87 + dx, 45.4];
      out += poly([A, B, D], k ? C.mint : '#f8f5eb');
      out += text(A[0] - 7, 181, k ? 'D' : 'A') + text(B[0] + 6, 181, k ? 'E' : 'B') + text(D[0], 32, k ? 'F' : 'C');
      out += tick(A, B, 1);
      if (mode === 'ccc') out += tick(A, D, 2) + tick(B, D, 3);
      if (mode === 'sas') out += tick(A, D, 2) + arc(...A, 22, 300, 360) + text(A[0] + 39, A[1] - 14, '60°', 14);
      if (mode === 'asa') out += arc(...A, 22, 300, 360) + arc(...B, 22, 180, 240) + text(87 + dx, 142, '60°  60°', 14);
    }
    return out;
  }
  function rightTriangles(angles = false) {
    let out = '';
    for (let k = 0; k < 2; k++) {
      const dx = k * 175, A = [24 + dx, 160], B = [149 + dx, 160], D = [24 + dx, 55];
      out += poly([A, B, D]) + right(...A) + text(A[0] - 5, 185, k ? 'D' : 'A') + text(B[0], 185, k ? 'E' : 'B') + text(D[0], 42, k ? 'F' : 'C');
      out += tick(B, D, 1);
      if (angles) out += arc(...B, 26, 180, 220) + text(B[0] - 44, 145, 'β', 16);
      else out += tick(A, B, 2);
    }
    return out;
  }
  function areaProduct(left = 'x', extra = '2', down = 'x', bottom = '3') {
    const x = 67, y = 55, w = 135, h = 82, ew = 73, eh = 38;
    return rect(x, y, w, h) + rect(x + w, y, ew, h, C.orange) + rect(x, y + h, w, eh, C.blue) + rect(x + w, y + h, ew, eh, C.mint) +
      text(x + w / 2, 38, left) + text(x + w + ew / 2, 38, extra) +
      text(43, y + h / 2 + 5, down) + text(43, y + h + eh / 2 + 5, bottom) +
      text(x + w / 2, y + h / 2 + 5, left === 'x' && down === 'x' ? 'x²' : `${left} × ${down}`) +
      text(x + w + ew / 2, y + h / 2 + 5, `${extra}${down}`) +
      text(x + w / 2, y + h + eh / 2 + 5, `${bottom}${left}`) +
      text(x + w + ew / 2, y + h + eh / 2 + 5, Number(extra) * Number(bottom)) +
      text(180, 202, `(${left} + ${extra})(${down} + ${bottom})`, 16);
  }
  function tiles(coeffs, label) {
    let out = text(180, 24, label, 17), y = 43;
    coeffs.forEach(([power, count]) => {
      const w = power === 2 ? 34 : power === 1 ? 22 : 15, h = power === 2 ? 34 : power === 1 ? 34 : 15;
      const x0 = 82;
      out += text(52, y + 22, power === 2 ? 'x²' : power === 1 ? 'x' : '1', 16);
      for (let i = 0; i < Math.abs(count); i++) out += rect(x0 + i * (w + 4), y, w, h, count < 0 ? C.orange : C.mint);
      out += text(330, y + 23, count > 0 ? `+${count}` : count, 16);
      y += 47;
    });
    return out + text(180, 202, 'Xanh: + ; vàng: −', 14);
  }
  function die(x, y, value, selected = false) {
    let out = rect(x, y, 45, 45, selected ? C.mint : C.white);
    const positions = value === 1 ? [[0, 0]] : value === 2 ? [[-1, -1], [1, 1]] :
      value === 3 ? [[-1, -1], [0, 0], [1, 1]] : value === 4 ? [[-1, -1], [1, -1], [-1, 1], [1, 1]] :
      value === 5 ? [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]] : [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]];
    positions.forEach(([dx, dy]) => { out += circle(x + 22.5 + dx * 12, y + 22.5 + dy * 12, 3.5, C.ink); });
    return out;
  }
  function dice(selected) {
    return [1, 2, 3, 4, 5, 6].map((n, i) => die(87 + i % 3 * 67, 35 + Math.floor(i / 3) * 74, n, selected.includes(n))).join('');
  }
  function bag() {
    return path('M80,35 Q180,13 280,35 L303,165 Q180,202 57,165 Z', C.green, C.mint) +
      [[112, 85], [180, 75], [245, 87], [145, 143], [215, 143]].map(([x, y], i) => circle(x, y, 18, i < 3 ? C.green : C.orange)).join('') +
      text(180, 207, '3 xanh, 2 đỏ; 5 viên như nhau', 14);
  }
  function box() {
    const A = [66, 168], B = [224, 168], D = [121, 131], E = [66, 66], F = [224, 66], G = [279, 29], H = [121, 29], K = [279, 131];
    return poly([E, F, G, H], C.mint) + poly([B, K, G, F], C.blue) + poly([A, B, F, E], '#f8f5eb') +
      line(...A, ...D, C.ink, '4 4') + line(...D, ...K, C.ink, '4 4') + line(...D, ...H, C.ink, '4 4') +
      text(145, 192, '6 cm') + text(275, 160, '4 cm') + text(38, 119, '3 cm', 15) + text(180, 16, 'Đáy: 6 × 4 cm', 15);
  }
  function cubeNet() {
    const cells = [[50, 78], [90, 78], [130, 78], [170, 78], [90, 38], [90, 118]];
    return cells.map(([x, y]) => rect(x, y, 40, 40) + text(x + 20, y + 25, 'a²', 15)).join('') +
      text(273, 85, '6 mặt') + text(273, 115, 'Stp = 6a²', 16) + text(180, 193, 'Các cạnh mỗi mặt đều bằng a', 15);
  }
  function prism() {
    const A = [55, 169], B = [175, 169], D = [55, 79], shift = p => [p[0] + 142, p[1] - 40];
    return poly([A, B, shift(B), shift(A)], C.blue) + poly([D, B, shift(B), shift(D)], C.mint) + poly([A, B, D], '#f8f5eb') +
      line(...shift(A), ...shift(D), C.ink, '4 4') + line(...shift(A), ...shift(B), C.ink, '4 4') +
      right(...A) + text(111, 194, '4 cm') + text(28, 131, '3 cm', 14) + text(123, 113, '5 cm', 14) + text(273, 176, '8 cm') +
      text(180, 21, 'Sđáy = 3 × 4/2 = 6 cm²', 15);
  }
  function prismNet() {
    return rect(36, 85, 72, 40, C.blue) + rect(108, 85, 96, 40, C.mint) + rect(204, 85, 120, 40, C.orange) +
      poly([[108, 85], [204, 85], [108, 13]]) + poly([[108, 125], [204, 125], [108, 197]]) +
      right(108, 85, 1, -1) + right(108, 125, 1, 1) +
      text(72, 111, '3h') + text(156, 111, '4h') + text(264, 111, '5h') +
      text(248, 47, '2 đáy') + text(248, 176, 'h = 8 cm', 15);
  }

  const models = {
    b1() {
      const axis = numberline(-1, 1, 0.5, [[-0.75, '−3/4'], [0.5, '1/2']]);
      return [
        s('Một số, nhiều phân số', 'Hai thanh cùng độ dài: 2/3 = 4/6.', bar(40, 52, 3, 2) + bar(40, 124, 6, 4) + text(180, 39, '2/3') + text(180, 111, '4/6') + text(180, 193, 'Phần tô bằng nhau')),
        s('Thứ tự trên trục số', 'Điểm −3/4 bên trái 0; điểm 1/2 bên phải 0.', axis.body + text(180, 187, 'Bên trái nhỏ hơn', 16))
      ];
    },
    b2() {
      return [
        s('Ghép phần để cộng', '1/4 + 2/4 = 3/4: chỉ cộng số phần, giữ cùng đơn vị 1/4.',
          bar(40, 40, 4, 1) + bar(40, 92, 4, 2, 280, 28, C.blue) + bar(40, 144, 4, 3) + text(330, 61, '1/4', 14) + text(330, 113, '2/4', 14) + text(330, 165, '3/4', 14)),
        s('Đếm nhóm để chia', '3/4 : 1/4 = 3: có ba phần 1/4 trong 3/4.',
          [C.green, C.orange, C.blue, C.white].map((c, i) => rect(40 + i * 70, 82, 70, 50, c)).join('') +
          [1, 2, 3].map((n, i) => text(75 + i * 70, 113, n, 18, n === 1 ? C.white : C.ink)).join('') + text(180, 40, 'Mỗi nhóm: 1/4') + text(180, 182, '3 nhóm'))
      ];
    },
    b3() {
      let tree = '';
      const levels = [[180], [108, 252], [72, 144, 216, 288], [54, 90, 126, 162, 198, 234, 270, 306]];
      for (let k = 1; k < levels.length; k++) levels[k].forEach((x, i) => {
        tree += line(levels[k - 1][Math.floor(i / 2)], 30 + (k - 1) * 43, x, 30 + k * 43, i === 0 ? C.green : C.blue);
      });
      levels.forEach((xs, k) => xs.forEach((x, i) => { tree += circle(x, 30 + k * 43, 4, i === 0 ? C.green : C.white); }));
      return [
        s('Bình phương một phần', 'Một ô vuông cạnh 1/2 của hình vuông đơn vị có diện tích (1/2)² = 1/4.',
          grid(109, 45, 2, 2, 1, 65) + text(180, 26, 'Cạnh toàn hình: 1') + text(75, 84, '1/2', 16) + text(142, 86, '1/4', 18, C.white) + text(180, 201, '(1/2) × (1/2) = 1/4')),
        s('Ba lần chia đôi', 'Chia đôi ba lần tạo 8 phần bằng nhau; một phần bằng (1/2)³ = 1/8.', tree + text(180, 202, '(1/2)³ = 1/8'))
      ];
    },
    b4() {
      const weights = (x, n) => Array.from({ length: n }, (_, i) => rect(x + i * 19, 90, 16, 22, C.orange)).join('');
      return [
        s('Cân hai vế', 'x + 2 = 5: bỏ hai quả cân ở mỗi bên thì x = 3.',
          poly([[158, 173], [202, 173], [180, 130]], C.blue) + line(65, 118, 295, 118, C.ink) + line(92, 118, 92, 60, C.ink) + line(268, 118, 268, 60, C.ink) +
          path('M46,112 Q92,135 138,112', C.green) + path('M222,112 Q268,135 314,112', C.green) +
          rect(53, 82, 33, 29) + text(69, 103, 'x') + weights(94, 2) + weights(225, 5) + text(180, 33, 'x + 2 = 5') + text(180, 201, 'Hai vế cùng trừ 2')),
        s('Lũy thừa trước cộng', '2 + 3² = 11: hình vuông 3 × 3 có 9 ô rồi thêm 2 ô.',
          grid(110, 49, 3, 3, 9, 32) + rect(241, 82, 25, 25, C.orange) + rect(274, 82, 25, 25, C.orange) +
          text(220, 103, '+') + text(160, 32, '3²') + text(272, 137, '2') + text(180, 193, '9 + 2 = 11'))
      ];
    },
    b5() {
      return [
        s('Chu kì là nhóm lặp', '0,(45) có chu kì 45; các cặp chữ số lặp vô hạn.',
          Array.from({ length: 5 }, (_, i) => rect(30 + i * 58, 72, 52, 45, i % 2 ? C.orange : C.mint) + text(56 + i * 58, 102, '45', 22)).join('') +
          text(180, 39, '5/11 = 0,(45)') + arrow([40, 140], [314, 140]) + text(180, 180, '45  45  45  …', 18)),
        s('Số dư quay lại', 'Chia 5 cho 11: 50 cho chữ số 4, dư 6; 60 cho chữ số 5, dư 5.',
          circle(91, 96, 34, C.mint) + circle(266, 96, 34, C.orange) + text(91, 102, 'Dư 5') + text(266, 102, 'Dư 6') +
          arrow([125, 75], [232, 75]) + arrow([232, 120], [125, 120]) + text(180, 53, '50 : 11 → 4', 15) + text(180, 153, '60 : 11 → 5', 15) + text(180, 194, 'Lặp số dư ⇒ lặp chữ số', 15))
      ];
    },
    b6() {
      const axis = numberline(0, 3, 1, [[Math.sqrt(7), '√7']]);
      return [
        s('Căn là cạnh hình vuông', 'Diện tích 9 đơn vị vuông, cạnh không âm bằng √9 = 3.',
          grid(118, 45, 3, 3, 9, 38) + text(180, 28, '3') + text(96, 111, '3') + text(180, 112, '9', 24, C.white) + text(180, 197, '√9 = 3')),
        s('Kẹp căn giữa hai số', '4 < 7 < 9 nên 2 < √7 < 3.', axis.body + rect(80, 25, 30, 30) + rect(275, 15, 45, 45, C.orange) + text(95, 45, '4', 15) + text(297, 43, '9', 16) + text(180, 188, '2² < 7 < 3²'))
      ];
    },
    b7() {
      const axis = numberline(-3, 3, 1, [[-2, '−2'], [2, '2']], 111);
      return [
        s('Giá trị tuyệt đối', '|−2| = |2| = 2: khoảng cách đến 0 không âm.',
          axis.body + arrow([axis.x(0), 66], [axis.x(-2), 66]) + arrow([axis.x(0), 66], [axis.x(2), 66]) + text(180, 35, 'Hai khoảng cách bằng 2') + text(180, 191, '|x| ≥ 0')),
        s('Hữu tỉ nằm trong số thực', 'ℝ chứa ℚ và các số vô tỉ như √2, π.',
          `<ellipse cx="180" cy="104" rx="153" ry="83" fill="${C.mint}" stroke="${C.green}" stroke-width="2"/>` +
          `<ellipse cx="122" cy="108" rx="73" ry="55" fill="${C.white}" stroke="${C.blue}" stroke-width="2"/>` +
          text(282, 61, 'ℝ', 22) + text(122, 83, 'ℚ', 22) + text(122, 124, '−2 ; 1/3', 18) + text(241, 110, '√2') + text(252, 151, 'π'))
      ];
    },
    b8() {
      const O = [174, 140], end = deg => [O[0] + 115 * Math.cos(deg * Math.PI / 180), O[1] - 115 * Math.sin(deg * Math.PI / 180)];
      return [
        s('Đối đỉnh và kề bù', 'Hai đường cắt nhau tạo góc đối đỉnh 60°, hai góc kề còn lại 120°.',
          line(35, 106, 325, 106, C.ink) + line(125, 201, 235, 10) + arc(180, 106, 24, 300, 360) + arc(180, 106, 24, 120, 180) +
          text(227, 87, '60°') + text(129, 140, '60°') + text(145, 60, '120°') + text(224, 167, '120°')),
        s('Phân giác nằm trong góc', 'Ot chia góc 80° thành hai góc 40°.',
          line(...O, ...end(0), C.ink) + line(...O, ...end(80), C.ink) + line(...O, ...end(40), C.green) +
          arc(...O, 37, 280, 320) + arc(...O, 48, 320, 360) + text(204, 85, '40°', 15) + text(243, 124, '40°', 15) +
          text(158, 161, 'O') + text(307, 145, 'x') + text(201, 19, 'y') + text(280, 63, 't') + text(180, 193, '∠xOt = ∠tOy'))
      ];
    },
    b9() {
      return [
        s('Dấu hiệu so le trong', 'Hai góc so le trong 60° bằng nhau ⇒ a ∥ b.', parallel()),
        s('Cùng vuông góc', 'a và b phân biệt, cùng vuông góc d ⇒ a ∥ b.',
          line(43, 68, 318, 68) + line(43, 149, 318, 149) + line(142, 23, 142, 189, C.ink) + right(142, 68, 1, -1) + right(142, 149, 1, -1) +
          text(318, 55, 'a') + text(318, 136, 'b') + text(125, 28, 'd') + text(180, 207, '90° = 90°'))
      ];
    },
    b10() {
      return [
        s('Một đường qua M', 'M ở ngoài a: chỉ một đường b qua M song song a.',
          line(35, 149, 325, 149) + line(35, 65, 325, 65, C.blue) + circle(144, 65) + text(144, 43, 'M') + text(319, 137, 'a') + text(319, 53, 'b') +
          line(44, 95, 314, 14, C.orange, '4 4') + line(44, 25, 314, 133, C.orange, '4 4') + text(180, 195, 'b ∥ a ; các đường xiên không ∥ a', 14)),
        s('Tính chất khi đã song song', 'a ∥ b: hai góc trong cùng phía bù nhau, 60° + 120° = 180°.', parallel('same'))
      ];
    },
    b11() {
      return [
        s('Giả thiết dẫn đến kết luận', 'Hai đường phân biệt cùng vuông góc d: cặp đồng vị đều 90°, suy ra song song.',
          line(35, 65, 324, 65) + line(35, 133, 324, 133) + line(120, 26, 120, 172, C.ink) + right(120, 65) + right(120, 133) +
          text(320, 54, 'a') + text(320, 122, 'b') + text(105, 26, 'd') + text(236, 95, '90° = 90°', 16) + text(180, 199, 'a ⟂ d, b ⟂ d, a ≠ b ⇒ a ∥ b', 15)),
        s('Chứng minh bằng phân giác', 'Góc kề bù 60° và 120° có hai phân giác tạo góc 30° + 60° = 90°.',
          line(32, 157, 328, 157, C.ink) + line(180, 157, 249, 37, C.ink) + line(180, 157, 300, 87) + line(180, 157, 110, 37, C.blue) +
          arc(180, 157, 27, 240, 330) + text(243, 139, '30°', 14) + text(152, 81, '60°', 14) + text(198, 116, '90°', 14) +
          text(317, 86, 'u') + text(101, 26, 'v') + text(170, 180, 'O') + text(180, 200, 'Ou ⟂ Ov'))
      ];
    },
    b12() {
      return [
        s('Ba góc thành góc bẹt', 'Tam giác đều có ba góc 60°, tổng 180°.',
          poly([[100, 162], [260, 162], [180, 23.4]]) + arc(100, 162, 24, 300, 360) + arc(260, 162, 24, 180, 240) + arc(180, 23.4, 24, 60, 120) +
          text(131, 146, '60°', 14) + text(229, 146, '60°', 14) + text(180, 62, '60°', 14) + text(180, 198, '60° + 60° + 60° = 180°')),
        s('Tam giác vuông', 'Góc 90°, 60°, 30° có tổng 180°; hai góc nhọn có tổng 90°.',
          poly([[72, 162], [279.8, 162], [72, 42]]) + right(72, 162) + arc(279.8, 162, 30, 180, 210) + arc(72, 42, 26, 30, 90) +
          text(103, 84, '60°', 14) + text(235, 147, '30°', 14) + text(104, 149, '90°', 14) + text(180, 198, '60° + 30° = 90°'))
      ];
    },
    b13() {
      return [
        s('Ba cặp cạnh tương ứng', 'Các dấu gạch ghép AB ↔ DE, AC ↔ DF, BC ↔ EF: c.c.c.', congruent('ccc')),
        s('Tương ứng cả khi quay', 'Hai tam giác này là hai vị trí của cùng hình; A ↔ D, B ↔ E, C ↔ F.',
          poly([[47, 158], [152, 158], [47, 61]]) + poly([[315, 62], [210, 62], [315, 159]], C.blue) +
          tick([47, 158], [152, 158], 1) + tick([315, 62], [210, 62], 1) + tick([47, 158], [47, 61], 2) + tick([315, 62], [315, 159], 2) +
          tick([152, 158], [47, 61], 3) + tick([210, 62], [315, 159], 3) +
          text(40, 184, 'A') + text(155, 184, 'B') + text(39, 48, 'C') + text(323, 47, 'D') + text(204, 47, 'E') + text(322, 184, 'F') +
          arrow([164, 109], [196, 109]) + text(180, 202, 'ΔABC = ΔDEF', 16))
      ];
    },
    b14() {
      return [
        s('Cạnh – góc – cạnh', 'Hai cạnh đánh dấu và góc 60° xen giữa bằng nhau ⇒ hai tam giác bằng nhau.', congruent('sas')),
        s('Góc – cạnh – góc', 'Cạnh đánh dấu nằm giữa hai góc 60° tương ứng ⇒ hai tam giác bằng nhau.', congruent('asa'))
      ];
    },
    b15() {
      return [
        s('Cạnh huyền và một cạnh', 'Hai tam giác đều vuông; dấu đơn trên cạnh huyền, dấu kép trên cạnh góc vuông.', rightTriangles()),
        s('Cạnh huyền và góc nhọn', 'Hai tam giác vuông có cạnh huyền và góc nhọn β tương ứng bằng nhau.', rightTriangles(true))
      ];
    },
    b16() {
      return [
        s('Tam giác cân', 'AB = AC ⇒ hai góc đáy β bằng nhau.',
          poly([[180, 30], [83, 172], [277, 172]]) + tick([180, 30], [83, 172]) + tick([180, 30], [277, 172]) +
          arc(83, 172, 23, 304, 360) + arc(277, 172, 23, 180, 236) + text(114, 156, 'β') + text(247, 156, 'β') +
          text(180, 19, 'A') + text(75, 197, 'B') + text(285, 197, 'C')),
        s('Trung trực và cách đều', 'M là trung điểm AB, PM ⟂ AB ⇒ PA = PB.',
          line(38, 150, 322, 150, C.ink) + line(180, 20, 180, 187, C.blue) + line(180, 45, 88, 150) + line(180, 45, 272, 150) +
          right(180, 150) + tick([88, 150], [180, 150], 2) + tick([180, 150], [272, 150], 2) +
          tick([180, 45], [88, 150]) + tick([180, 45], [272, 150]) + circle(180, 45) +
          text(159, 43, 'P') + text(88, 177, 'A') + text(197, 174, 'M') + text(272, 177, 'B'))
      ];
    },
    b17() {
      const axis = numberline(140, 160, 5, [[148, '148'], [151, '151'], [153, '153']], 142);
      return [
        s('Từ câu trả lời đến bảng', 'Màu yêu thích của 6 bạn: xanh 3, đỏ 2, vàng 1. Màu là dữ liệu không phải số.',
          [C.green, C.orange, C.green, C.blue, C.orange, C.green].map((c, i) => circle(45 + i * 54, 42, 14, c) + text(45 + i * 54, 47, ['X', 'Đ', 'X', 'V', 'Đ', 'X'][i], 14, i === 1 || i === 3 || i === 4 ? C.ink : C.white)).join('') +
          [3, 2, 1].map((n, i) => text(28, 104 + i * 36, ['X', 'Đ', 'V'][i], 14) + bar(53, 84 + i * 36, 3, n, 210, 25, [C.green, C.orange, C.blue][i]) + text(296, 104 + i * 36, n)).join('')),
        s('Kiểm tra miền hợp lí', 'Chiều cao tính bằng cm phải dương. −150 cm cần xác minh, không tự sửa.',
          axis.body + text(180, 202, 'Trục: chiều cao (cm)', 15) + circle(69, 49, 28, C.orange) + text(69, 54, '−150', 14) +
          line(48, 28, 90, 70, C.ink) + text(211, 46, 'Giá trị bất hợp lí', 16) + text(211, 77, 'Kiểm tra phiếu đo', 15))
      ];
    },
    b18() {
      return [
        s('Quạt tròn và số lượng', 'Ví dụ giả định: 40 cây gồm 10 cam, 20 xoài, 10 ổi; tổng 100%.',
          pie([25, 50, 25], ['Cam: 10 cây', 'Xoài: 20 cây', 'Ổi: 10 cây'], 'Tổng: 40 cây')),
        s('Một phần tư tổng thể', '10/40 = 25%; quạt 25% có góc 90°.',
          grid(42, 54, 10, 4, 10, 25) + text(180, 28, '40 ô = 40 cây') + text(180, 184, '10 ô tô = 25% = 90°', 16))
      ];
    },
    b19() {
      return [
        s('Sách đọc theo tháng', 'Dữ liệu giả định: tháng 1, 2, 3 có 8, 12, 10 quyển; mỗi vạch đứng 4 quyển.',
          chart([1, 2, 3], [8, 12, 10], 3, 12, 'Tháng', 'Quyển', [1, 2, 3], [0, 4, 8, 12])),
        s('Nhiệt độ theo giờ', 'Dữ liệu giả định: 6 giờ 20°C, 9 giờ 24°C, 12 giờ 29°C; mỗi vạch đứng 10°C.',
          chart([6, 9, 12], [20, 24, 29], 12, 30, 'Giờ', '°C', [6, 9, 12], [0, 10, 20, 30]))
      ];
    },
    b20() {
      return [
        s('Hai tỉ số bằng nhau', 'Hai thanh cùng độ dài: 2/3 = 4/6.',
          bar(40, 51, 3, 2) + bar(40, 127, 6, 4) + text(180, 37, '2/3') + text(180, 112, '4/6') + text(180, 192, 'Cùng tỉ lệ phần tô')),
        s('Tích chéo', '6/9 = 10/15 vì 6 × 15 = 9 × 10 = 90.',
          line(82, 64, 275, 144, C.orange) + line(82, 144, 275, 64, C.blue) +
          text(82, 50, '6') + text(82, 165, '9') + text(275, 50, '10') + text(275, 165, '15') +
          line(62, 96, 102, 96, C.ink) + line(255, 96, 295, 96, C.ink) + text(180, 99, '=') + text(180, 199, 'Hai tích đều bằng 90', 16))
      ];
    },
    b21() {
      return [
        s('Chia tổng theo số phần', 'a/3 = b/5 và a + b = 64: 8 phần, mỗi phần 8; a = 24, b = 40.',
          Array.from({ length: 8 }, (_, i) => rect(36 + i * 36, 75, 36, 43, i < 3 ? C.mint : C.blue) + text(54 + i * 36, 102, '8')).join('') +
          text(91, 52, 'a: 3 phần') + text(234, 52, 'b: 5 phần') + text(180, 177, '64/(3 + 5) = 8')),
        s('Dùng phần chênh lệch', 'x/7 = y/4 và x − y = 18: chênh 3 phần, mỗi phần 6.',
          bar(40, 53, 7, 7, 280, 31) + bar(40, 123, 7, 4, 280, 31, C.blue) + text(180, 35, 'x: 7 phần') +
          text(125, 112, 'y: 4 phần') + line(200, 170, 320, 170, C.orange) + text(259, 197, '3 phần = 18', 15))
      ];
    },
    b22() {
      return [
        s('Tỉ lệ thuận y = 3x', 'Đồ thị minh họa các cặp x = 0, 1, 2, 3, 4; y = 0, 3, 6, 9, 12.',
          chart([0, 1, 2, 3, 4], [0, 3, 6, 9, 12], 4, 12, 'x', 'y', [0, 1, 2, 3, 4], [0, 3, 6, 9, 12])),
        s('Gấp đôi cả hai đại lượng', 'Mỗi ô cùng kích thước là một đơn vị: (x;y) = (2;6), (4;12); y/x = 3.',
          bar(46, 43, 12, 2, 240, 23, C.orange) + bar(46, 76, 12, 6, 240, 23) +
          bar(46, 122, 12, 4, 240, 23, C.orange) + bar(46, 155, 12, 12, 240, 23) +
          text(320, 61, 'x = 2', 14) + text(320, 94, 'y = 6', 14) + text(320, 140, 'x = 4', 14) + text(320, 173, 'y = 12', 14) +
          text(180, 204, 'Cam: x; xanh: y', 14))
      ];
    },
    b23() {
      return [
        s('Tích không đổi', 'Hai hình chữ nhật có cùng 24 ô: 6 × 4 = 8 × 3 = 24.',
          grid(24, 61, 6, 4, 24, 19) + grid(176, 80, 8, 3, 24, 19) + text(81, 43, '6 × 4') + text(251, 62, '8 × 3') + text(180, 190, 'xy = 24')),
        s('Máy tăng, giờ giảm', 'Cùng công việc 12 máy-giờ: (2;6), (3;4), (4;3), (6;2). Chỉ đánh dấu dữ liệu.',
          chart([2, 3, 4, 6], [6, 4, 3, 2], 6, 6, 'Số máy', 'Giờ', [2, 3, 4, 6], [0, 2, 4, 6], false))
      ];
    },
    b24() {
      return [
        s('Diện tích dùng chữ', 'Chiều rộng x > 0, chiều dài x + 3: diện tích x(x + 3). Hình sơ đồ không theo tỉ lệ.',
          rect(70, 61, 143, 101) + rect(213, 61, 72, 101, C.orange) + text(141, 43, 'x') + text(249, 43, '3') + text(44, 117, 'x') +
          text(141, 120, 'x²') + text(249, 120, '3x') + text(180, 195, 'x(x + 3) = x² + 3x')),
        s('Thay a = −2', '2a² − 3a + 1 tại a = −2 là 8 + 6 + 1 = 15.',
          grid(39, 61, 4, 2, 8, 25) + grid(168, 61, 3, 2, 6, 25) + rect(279, 73, 25, 25, C.orange) +
          text(89, 44, '2a² = 8', 15) + text(206, 44, '−3a = 6', 15) + text(292, 44, '+1', 15) +
          text(151, 98, '+') + text(260, 98, '+') + text(180, 178, '8 + 6 + 1 = 15'))
      ];
    },
    b25() {
      return [
        s('Hạng tử theo số mũ', 'Mỗi ô là một hạng tử đơn vị có dấu. P(x) = 2x² − x + 3, bậc 2.',
          tiles([[2, 2], [1, -1], [0, 3]], 'P(x) = 2x² − x + 3')),
        s('Nghiệm làm tổng bằng 0', 'Q(x) = 2x − 6 tại x = 3: 6 đơn vị dương triệt tiêu 6 đơn vị âm.',
          bar(60, 64, 6, 6, 240, 30) + bar(60, 119, 6, 6, 240, 30, C.orange) +
          Array.from({ length: 6 }, (_, i) => line(80 + i * 40, 95, 80 + i * 40, 118, C.ink, '3 3')).join('') +
          text(180, 45, '2 × 3 = 6') + text(180, 176, '6 + (−6) = 0'))
      ];
    },
    b26() {
      return [
        s('Cộng theo từng cột', '(x² + 2x + 1) + (2x² − x + 2) = 3x² + x + 3.',
          [91, 180, 269].map((x, i) => rect(x - 31, 39, 62, 116, C.mint) + text(x, 28, ['x²', 'x', '1'][i]) +
            text(x, 67, [1, 2, 1][i]) + text(x, 100, [2, '−1', 2][i]) + line(x - 23, 111, x + 23, 111, C.ink) + text(x, 140, [3, 1, 3][i])).join('') +
          text(38, 99, '+') + text(180, 191, 'Chỉ gộp cùng số mũ', 16)),
        s('Trừ là thêm số đối', '(2x² + x + 4) − (x² + 3x + 1) = x² − 2x + 3.',
          tiles([[2, 1], [1, -2], [0, 3]], 'x² − 2x + 3'))
      ];
    },
    b27() {
      return [
        s('Bốn tích đều xuất hiện', 'Mô hình diện tích với x > 0: (x + 2)(x + 3) = x² + 5x + 6.', areaProduct()),
        s('Đơn thức phân phối', 'Mô hình với x > 0: 2x(3x + 1) = 6x² + 2x.',
          rect(60, 62, 190, 100) + rect(250, 62, 50, 100, C.orange) + line(60, 112, 300, 112, C.blue) +
          line(123.33, 62, 123.33, 162, C.blue) + line(186.67, 62, 186.67, 162, C.blue) +
          text(155, 45, '3x') + text(275, 45, '1') + text(33, 119, '2x') + text(154, 108, '6x²', 20) + text(276, 114, '2x') +
          text(180, 196, '6x² + 2x'))
      ];
    },
    b28() {
      return [
        s('Chia đảo lại phép nhân', 'Mô hình x > 0: (6x² + 3x) : 3x = 2x + 1.',
          rect(68, 58, 140, 110) + rect(208, 58, 70, 110, C.orange) + text(138, 40, '2x') + text(243, 40, '1') +
          text(42, 119, '3x') + text(138, 120, '6x²') + text(243, 120, '3x') + text(180, 199, '3x(2x + 1) = 6x² + 3x')),
        s('Phần dư tách riêng', 'x² + 3x + 5 = (x + 1)(x + 2) + 3; thương x + 2, dư 3.',
          rect(52, 60, 133, 73) + rect(185, 60, 73, 73, C.orange) + rect(52, 133, 133, 30, C.blue) + rect(185, 133, 73, 30) +
          text(118, 42, 'x') + text(221, 42, '2') + text(29, 102, 'x') + text(29, 156, '1') +
          text(118, 104, 'x²') + text(221, 104, '2x') + text(118, 154, 'x') + text(221, 154, '2') +
          [76, 112, 148].map(y => circle(301, y, 9, C.orange)).join('') + text(301, 180, 'Dư 3', 14) + text(162, 197, '(x + 1)(x + 2)', 15))
      ];
    },
    b29() {
      return [
        s('Chắc chắn và không thể', 'Gieo xúc xắc: cả 6 kết quả đều < 7; không kết quả nào bằng 8.',
          dice([1, 2, 3, 4, 5, 6]) + text(180, 192, '< 7: chắc chắn; = 8: không thể', 15)),
        s('Biến cố số chẵn', 'Rút một thẻ 1–4: thẻ 2, 4 làm biến cố xảy ra; thẻ 1, 3 thì không.',
          [1, 2, 3, 4].map((n, i) => rect(47 + i * 68, 61, 53, 77, n % 2 ? C.white : C.mint) + text(73 + i * 68, 109, n, 24)).join('') +
          text(180, 37, 'Bốn thẻ: 1, 2, 3, 4') + text(180, 184, 'Có thể xảy ra hoặc không', 16))
      ];
    },
    b30() {
      return [
        s('Hai trong sáu kết quả', 'Xúc xắc cân đối: số > 4 là 5, 6. P = 2/6 = 1/3.',
          dice([5, 6]) + text(180, 192, 'Tô xanh: 5 và 6; P = 1/3', 16)),
        s('Đếm từng viên, không đếm màu', 'Năm viên giống kích thước được trộn đều: xác suất đỏ 2/5.', bag())
      ];
    },
    b31() {
      return [
        s('Cạnh lớn đối diện góc lớn', 'Tam giác có AB = 5, AC = 6, BC = 7: ∠C < ∠B < ∠A.',
          poly([[150.3061, 38.0282], [65, 170], [285, 170]]) + text(148, 26, 'A') + text(55, 196, 'B') + text(293, 196, 'C') +
          text(94, 101, '5') + text(233, 96, '6') + text(178, 194, '7') + arc(150.3061, 38.0282, 23, 45, 123) +
          arc(65, 170, 23, 303, 360) + arc(285, 170, 23, 180, 225)),
        s('Ghép góc với cạnh đối diện', 'Sơ đồ không theo tỉ lệ: ∠A = 40°, ∠B = 65°, ∠C = 75° ⇒ BC < AC < AB.',
          poly([[180, 30], [75, 170], [285, 170]]) + text(180, 58, '40°', 14) + text(106, 155, '65°', 14) + text(254, 155, '75°', 14) +
          line(180, 30, 180, 170, C.orange, '4 4') + text(180, 192, 'BC < AC < AB') +
          text(180, 18, 'A') + text(62, 182, 'B') + text(298, 182, 'C'))
      ];
    },
    b32() {
      return [
        s('Vuông góc ngắn nhất', 'AH ⟂ d, B thuộc d và B ≠ H: AH < AB.',
          line(35, 166, 325, 166, C.ink) + line(120, 35, 120, 166) + line(120, 35, 285, 166, C.orange) + right(120, 166) +
          text(120, 24, 'A') + text(108, 192, 'H') + text(285, 192, 'B') + text(331, 169, 'd') + text(97, 102, 'AH', 15) + text(232, 90, 'AB', 15)),
        s('Khoảng cách đến đường', 'H là chân vuông góc: khoảng cách từ A đến d bằng AH, không phải đường xiên.',
          line(25, 166, 335, 166, C.ink) + [60, 220, 310].map(x => line(142, 35, x, 166, C.blue)).join('') + line(142, 35, 142, 166) + right(142, 166) +
          circle(142, 35) + text(142, 22, 'A') + text(128, 191, 'H') + text(330, 153, 'd') + text(179, 95, 'AH', 15))
      ];
    },
    b33() {
      return [
        s('Khép được tam giác', 'Ba cạnh 3, 4, 6 tạo được tam giác vì 3 + 4 > 6; hình theo tỉ lệ.',
          poly([[169.7222, 82.9724], [65, 160], [325, 160]]) + text(108, 105, '3') + text(249, 100, '4') + text(194, 186, '6') + text(180, 34, '3 + 4 > 6')),
        s('Bằng tổng thì thẳng hàng', '3 + 4 = 7 chỉ tạo hình thẳng, không phải tam giác.',
          line(35, 109, 159, 109) + line(159, 109, 325, 109, C.orange) + [35, 159, 325].map(x => circle(x, 109)).join('') +
          text(97, 85, '3') + text(242, 85, '4') + line(35, 145, 325, 145, C.blue) + text(180, 176, '7') + text(180, 40, 'Phải là dấu >, không phải ≥', 15))
      ];
    },
    b34() {
      const A = [180, 25], B = [55, 170], D = [305, 170], M = [180, 170], N = [242.5, 97.5], P = [117.5, 97.5], G = [180, 121.67];
      const a = [180, 25], b = [60, 170], c = [300, 170];
      const side = Math.hypot(120, 145), r = 120 * 145 / (120 + side), I = [180, 170 - r];
      const h1 = foot(I, b, c), h2 = foot(I, a, b), h3 = foot(I, a, c);
      return [
        s('Ba trung tuyến gặp ở G', 'M, N, P là trung điểm; G là trọng tâm, AG = 2GM.',
          poly([A, B, D]) + line(...A, ...M) + line(...B, ...N, C.blue) + line(...D, ...P, C.orange) +
          tick(B, M) + tick(M, D) + circle(...G) + text(198, 127, 'G') + text(180, 18, 'A') + text(41, 185, 'B') + text(319, 185, 'C') +
          text(181, 194, 'M') + text(251, 96, 'N') + text(106, 94, 'P')),
        s('Giao phân giác cách đều cạnh', 'Các nét vuông góc từ I tới ba cạnh có cùng độ dài r.',
          poly([a, b, c]) + line(...a, ...I, C.blue) + line(...b, ...I, C.blue) + line(...c, ...I, C.blue) +
          [[h1, b, c], [h2, a, b], [h3, a, c]].map(([h, u, v]) => line(...I, ...h, C.orange) + footMark(I, h, u, v) + tick(I, h)).join('') +
          circle(...I) + text(198, I[1] + 3, 'I') + text(180, 18, 'A') + text(45, 185, 'B') + text(314, 185, 'C') + text(180, 202, 'Khoảng cách đều bằng r', 15))
      ];
    },
    b35() {
      const A = [180, 30], B = [65, 170], D = [295, 170], O = [180, 41225 / 280];
      const a = [180, 30], b = [60, 170], c = [300, 170], H = [180, 170 - 120 * 120 / 140];
      const hb = foot(b, a, c), hc = foot(c, a, b);
      return [
        s('Trung trực cách đều đỉnh', 'O nằm trên ba trung trực nên OA = OB = OC. Các nét gạch biểu thị bằng nhau.',
          poly([A, B, D]) + line(180, 15, 180, 192, C.blue) + line(...A, ...O, C.orange) + line(...B, ...O, C.orange) + line(...D, ...O, C.orange) +
          line(40, 32.2321, 245, 200.625, C.blue, '4 4') + line(115, 200.625, 320, 32.2321, C.blue, '4 4') + right(180, 170) +
          footMark(O, [122.5, 100], A, B) + footMark(O, [237.5, 100], A, D) +
          tick(A, O) + tick(B, O) + tick(D, O) + circle(...O) + text(199, O[1] - 5, 'O') +
          text(180, 19, 'A') + text(51, 186, 'B') + text(309, 186, 'C')),
        s('Ba đường cao gặp ở H', 'Tam giác nhọn: trực tâm H ở trong. Mỗi đường cao qua đỉnh và vuông góc cạnh đối diện.',
          poly([a, b, c]) + line(...a, 180, 188, C.blue) + line(...b, ...hb, C.orange) + line(...c, ...hc, C.green) +
          footMark(b, hb, a, c) + footMark(c, hc, a, b) + right(180, 170) + circle(...H) + text(198, H[1] + 4, 'H') +
          text(180, 18, 'A') + text(46, 185, 'B') + text(314, 185, 'C'))
      ];
    },
    b36() {
      return [
        s('Ba kích thước của hộp', 'Hình chiếu không theo tỉ lệ: đáy 6 × 4 cm, cao 3 cm; V = 72 cm³, Sxq = 60 cm².', box()),
        s('Khai triển lập phương', 'Một cách mở sáu mặt vuông; mỗi mặt diện tích a². Hình theo tỉ lệ các mặt.', cubeNet())
      ];
    },
    b37() {
      return [
        s('Lăng trụ đứng tam giác', 'Hình chiếu sơ đồ: đáy vuông 3–4–5 cm, cao 8 cm; Sxq = 96 cm², V = 48 cm³.', prism()),
        s('Dải ba mặt bên và hai đáy', 'Hình khai triển không theo tỉ lệ chiều cao h: các mặt bên 3h, 4h, 5h; hai đáy diện tích 6 cm².', prismNet())
      ];
    }
  };
  models.geo = () => [models.b16()[1], models.b8()[1]];
  models.population = () => [
    s('Quy mô qua ba năm', 'Dân số địa phương giả định, không phải dữ liệu Việt Nam: 20, 22, 25 nghìn người; mỗi vạch 5 nghìn.',
      chart([1, 2, 3], [20, 22, 25], 3, 25, 'Năm thứ', 'Nghìn người', [1, 2, 3], [0, 5, 10, 15, 20, 25])),
    s('Cơ cấu giả định', 'Tổng 40 nghìn người: dưới 15 tuổi 10, 15–64 tuổi 24, từ 65 tuổi 6 nghìn. Không phải dữ liệu Việt Nam.',
      pie([25, 60, 15], ['<15: 10 nghìn', '15–64: 24 nghìn', '≥65: 6 nghìn'], 'Tổng giả định: 40 nghìn'))
  ];
  models.proportion = () => [
    s('Hệ số đổi đơn vị', 'Một đoạn 18 inch dài 45,72 cm. Hai thước là hai đơn vị của cùng độ dài; 1 inch = 2,54 cm.',
      line(40, 81, 320, 81, C.ink) + line(40, 145, 320, 145, C.ink) +
      [0, 3, 6, 9, 12, 15, 18].map(n => line(40 + n * 280/18, 76, 40 + n * 280/18, 87) + text(40 + n * 280/18, 67, n, 14)).join('') +
      [0, 15.24, 30.48, 45.72].map(n => line(40 + n * 280/45.72, 139, 40 + n * 280/45.72, 151) + text(40 + n * 280/45.72, 171, String(n).replace('.', ','), 14)).join('') +
      text(180, 27, 'Thước trên: inch; dưới: cm', 15) + text(180, 203, '18 × 2,54 = 45,72', 16)),
    s('Giảm 12% của 250 nghìn', 'Mỗi ô 10 nghìn đồng = 4% giá gốc. Ba ô tô là tiền giảm 30 nghìn; trả 220 nghìn.',
      grid(115, 36, 5, 5, 3, 26) + text(180, 23, '25 ô = 250 nghìn đồng', 14) +
      text(180, 184, '3 ô giảm = 12% = 30 nghìn', 14) + text(180, 202, '22 ô còn = 220 nghìn', 14))
  ];
  models.spinner = () => {
    let wheel = '';
    for (let i = 0; i < 8; i++) {
      const a = (i * 45 - 90) * Math.PI / 180, b = a + Math.PI / 4;
      wheel += path(`M116,98 L${116 + 73 * Math.cos(a)},${98 + 73 * Math.sin(a)} A73,73 0 0 1 ${116 + 73 * Math.cos(b)},${98 + 73 * Math.sin(b)} Z`, C.ink, i < 2 ? C.orange : C.mint);
    }
    wheel += arrow([116, 98], [151, 44], C.ink) + circle(116, 98, 5, C.ink) + text(116, 192, '8 phần; mỗi phần 45°', 14) +
      rect(214, 53, 15, 15, C.orange) + text(238, 67, 'Vàng: 2', 15, C.ink, 'start') +
      rect(214, 96, 15, 15) + text(238, 110, 'Xanh: 6', 15, C.ink, 'start') + text(273, 156, 'P = 2/8', 16);
    return [
      s('Thiết kế vòng quay', 'Tám phần bằng nhau, cơ cấu công bằng: xác suất vàng 2/8 = 1/4.', wheel),
      s('Ghi kết quả thực nghiệm', 'Dữ liệu giả định: 40 lần quay, vàng 13, xanh 27. Tần suất vàng 13/40, không bắt buộc bằng 1/4.',
        grid(55, 45, 10, 4, 13, 25) + text(180, 26, '1 ô = 1 lần thử') + text(180, 160, 'Ô tô: vàng; ô trắng: xanh', 14) + text(180, 192, 'Tần suất = 13/40 = 0,325', 15))
    ];
  };
  models.gift = () => [models.b36()[1], models.b37()[1]];

  function pair(lesson) {
    const key = lesson.visualKey;
    if (models[key]) return models[key]();
    const match = /^r:(\d+):(\d+)$/.exec(key || '');
    if (match && models[`b${match[1]}`] && models[`b${match[2]}`])
      return [models[`b${match[1]}`]()[0], models[`b${match[2]}`]()[1]];
    throw new Error(`Thiếu mô hình trực quan Toán 7: ${lesson.id}`);
  }
  function panel(model) {
    return `<figure class="visual-panel"><h3>${window.MathFormat.html(model.title)}</h3>${svg(model.caption, model.body)}<figcaption>${window.MathFormat.html(model.caption)}</figcaption></figure>`;
  }
  window.MATH_VISUAL_GRADES = window.MATH_VISUAL_GRADES || {};
  window.MATH_VISUAL_GRADES[7] = {
    lesson(lesson, chapter) {
      if (!chapter || !chapter.id.startsWith('g7-') || !lesson.id.startsWith('g7-'))
        throw new Error('Mô hình Toán 7 chỉ nhận bài và chương của lớp 7.');
      return `<div class="visual-board">${pair(lesson).map(panel).join('')}</div>`;
    },
    chapter(chapter) {
      if (!chapter || !chapter.id.startsWith('g7-') || !chapter.lessons.length)
        throw new Error('Không có chương Toán 7 để minh họa.');
      const model = pair(chapter.lessons[0])[0];
      return svg(`${chapter.title}. ${model.caption}`, model.body);
    }
  };
})();
