(function () {
  'use strict';

  const green = '#16766a', orange = '#e4ac62', ink = '#213c44', pale = '#dceee3';
  const registry = {};
  const n = v => Math.round(v * 100) / 100;
  const text = (x, y, value, size = 15, anchor = 'middle') =>
    window.MathFormat.svgText(n(x), n(y), value, size, ink, anchor);
  const line = (a, b, color = green, dash = '') =>
    `<line x1="${n(a[0])}" y1="${n(a[1])}" x2="${n(b[0])}" y2="${n(b[1])}" stroke="${color}" stroke-width="2"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  const path = (d, fill = 'none', color = green) =>
    `<path d="${d}" fill="${fill}" stroke="${color}" stroke-width="2"/>`;
  const rect = (x, y, w, h, fill = pale) =>
    `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${fill}" stroke="${green}" stroke-width="2"/>`;
  const circle = (p, r, fill = pale) =>
    `<circle cx="${n(p[0])}" cy="${n(p[1])}" r="${r}" fill="${fill}" stroke="${ink}" stroke-width="1.5"/>`;
  const polygon = points => `<polygon points="${points.map(p => p.map(n).join(',')).join(' ')}" fill="${pale}" stroke="${green}" stroke-width="2"/>`;
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const unit = (a, b) => {
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
    return [(b[0] - a[0]) / d, (b[1] - a[1]) / d];
  };
  const dot = (p, label, dx = 0, dy = -12) =>
    circle(p, 3, green) + (label ? text(p[0] + dx, p[1] + dy, label) : '');
  function arrow(a, b, color = ink) {
    const u = unit(a, b), v = [-u[1], u[0]];
    return line(a, b, color) + polygon([
      b, [b[0] - 8 * u[0] + 3 * v[0], b[1] - 8 * u[1] + 3 * v[1]],
      [b[0] - 8 * u[0] - 3 * v[0], b[1] - 8 * u[1] - 3 * v[1]]
    ]);
  }
  function right(p, a, b) {
    const u = unit(p, a), v = unit(p, b), k = 11;
    const q = [p[0] + k * u[0], p[1] + k * u[1]];
    const r = [p[0] + k * v[0], p[1] + k * v[1]];
    return path(`M ${q.map(n)} L ${n(q[0] + k * v[0])},${n(q[1] + k * v[1])} L ${r.map(n)}`);
  }
  function tick(a, b, count = 1) {
    const p = mid(a, b), u = unit(a, b), v = [-u[1], u[0]];
    let body = '';
    for (let i = 0; i < count; i++) {
      const d = (i - (count - 1) / 2) * 6;
      body += line([p[0] + d * u[0] - 5 * v[0], p[1] + d * u[1] - 5 * v[1]],
        [p[0] + d * u[0] + 5 * v[0], p[1] + d * u[1] + 5 * v[1]], orange);
    }
    return body;
  }
  function angle(p, a, b, label, radius = 23) {
    const u = unit(p, a), v = unit(p, b);
    const start = [p[0] + radius * u[0], p[1] + radius * u[1]];
    const end = [p[0] + radius * v[0], p[1] + radius * v[1]];
    const sweep = u[0] * v[1] - u[1] * v[0] > 0 ? 1 : 0;
    let body = path(`M ${start.map(n)} A ${radius},${radius} 0 0 ${sweep} ${end.map(n)}`, 'none', orange);
    if (label) {
      const w = unit([0, 0], [u[0] + v[0], u[1] + v[1]]);
      body += text(p[0] + (radius + 23) * w[0], p[1] + (radius + 23) * w[1] + 5, label);
    }
    return body;
  }
  const title = value => text(210, 25, value, 16);
  const note = value => text(210, 246, value);
  const spec = (body, caption, scale = false) => ({
    body, caption: caption + (scale ? '' : ' Hình minh họa, không theo tỉ lệ.')
  });
  function lesson(volume, number, slots) {
    const kinds = ['multipleChoice', 'multipleChoice', 'trueFalse', 'trueFalse', 'shortAnswer', 'shortAnswer'];
    slots.forEach((figure, slot) => {
      if (!figure) return;
      const key = `g7-v${volume}-b${number}:sgk-${kinds[slot]}:${slot % 2}`;
      if (Object.prototype.hasOwnProperty.call(registry, key)) throw new Error(`Trùng hình: ${key}`);
      registry[key] = figure;
    });
  }
  function cards(rows, heading, footer = '') {
    let body = title(heading);
    const gap = Math.min(57, 170 / rows.length);
    rows.forEach((row, i) => {
      const y = 45 + gap * i;
      body += rect(45, y, 330, gap - 8, i % 2 ? '#fff' : pale) + text(210, y + (gap - 8) / 2 + 5, row);
    });
    return body + (footer ? note(footer) : '');
  }
  function numberLine(min, max, step, points, heading, footer = '') {
    const X = v => 48 + (v - min) * 324 / (max - min);
    let body = title(heading) + arrow([35, 145], [390, 145]);
    for (let i = 0; min + i * step <= max + 1e-8; i++) {
      const v = min + i * step;
      body += line([X(v), 139], [X(v), 151], ink);
      body += text(X(v), 176, String(n(v)).replace('.', ','), 14);
    }
    points.forEach(([v, label]) => { body += dot([X(v), 145], label, 0, -25); });
    return spec(body + (footer ? note(footer) : ''), `${heading}. ${footer}`, true);
  }
  function square(area, unitName, tile = '') {
    let body = rect(100, 55, 155, 155) + text(177, 132, `S = ${area} ${unitName}²`) +
      text(177, 230, 'cạnh = ?');
    if (tile) body += rect(300, 125, 55, 55, '#fff') + text(327, 113, 'Gạch vuông') + text(327, 203, tile);
    return spec(body, `Hình vuông diện tích ${area} ${unitName}²${tile ? `; gạch vuông cạnh ${tile}, bỏ qua mạch ghép` : '; cạnh chưa biết'}.`);
  }
  function rays({ opposite = false, bisector = false, query = '' } = {}) {
    const o = [165, 190], x = [355, 190], y = [250, 43], t = [312, 105], m = [40, 190];
    let body = arrow(o, x, green) + arrow(o, y, green) + dot(o, 'O', -10, 22) +
      text(367, 195, 'x') + text(255, 34, 'y') + angle(o, x, y, bisector ? '' : '60°', 48);
    if (opposite) body += arrow(o, m, green) + text(30, 195, 'm');
    if (bisector) body += text(328, 55, 'xOy = 60°') + arrow(o, t, orange) + text(322, 99, 't') +
      angle(o, x, t, '', 27) + angle(o, t, y, '', 27);
    return spec(body + note(query), `Góc xOy = 60°${opposite ? '; Om là tia đối của Ox' : ''}${bisector ? '; Ot là phân giác góc xOy' : ''}. ${query}`);
  }
  function equalRays(mode) {
    const panel = (cx, outside, mark) => {
      const o = [cx, 137], x = [cx + 66, 176], y = [cx + 66, 98], t = [cx + (outside ? -62 : 82), 137];
      let body = arrow(o, x, green) + arrow(o, y, green) + arrow(o, t, orange) +
        dot(o, 'O', -8, 22) + text(x[0] + 8, x[1] + 12, 'x') +
        text(y[0] + 8, y[1] - 8, 'y') + text(t[0], t[1] - 12, 't');
      if (mark) body += angle(o, x, t, '', 18) + angle(o, t, y, '', 18);
      return body;
    };
    if (mode === 'inside') return spec(panel(140, false, true) + note('Ot nằm trong góc xOy; xOt ? tOy'),
      'Góc xOy không bẹt, Ot là tia phân giác nằm trong góc.');
    return spec(title('Xét cả vị trí tia Ot') + panel(90, false, true) + panel(310, true, true) +
      note('Hai góc xOt, tOy bằng nhau; xét vị trí Ot'),
    'Hai cấu hình có xOt = tOy: tia Ot nằm trong hoặc ngoài góc xOy không bẹt; không giả định Ot là phân giác.');
  }
  function alternate() {
    const e = [120, 195], m = [255, 195 - 135 * Math.tan(40 * Math.PI / 180)], f = [350, 195], nn = [45, m[1]];
    return spec(line([35, 195], [375, 195]) + line([35, m[1]], [375, m[1]]) +
      line([80, 195 + 40 * Math.tan(40 * Math.PI / 180)], [305, 195 - 185 * Math.tan(40 * Math.PI / 180)], orange) + dot(e, 'E', -13, 24) +
      dot(m, 'M', 13, -13) + dot(f, 'F', 0, 23) + dot(nn, 'N', 0, -15) +
      angle(e, f, m, '40°') + angle(m, nn, e, '40°') + note('EF ? MN'),
    'Cát tuyến EM tạo hai góc so le trong MEF và EMN đều bằng 40°; chưa đánh dấu kết luận song song.');
  }
  function outsideLine() {
    return spec(line([45, 178], [375, 178]) + text(385, 183, 'd') +
      dot([190, 85], 'A') + note('Đường d′ qua A, song song d: vẽ thế nào?'),
    'Điểm A không thuộc đường thẳng d; chưa vẽ hoặc đếm đường song song cần tìm.');
  }
  function triangleFrame(points, labels) {
    const center = points.reduce((a, p) => [a[0] + p[0] / 3, a[1] + p[1] / 3], [0, 0]);
    let body = polygon(points);
    points.forEach((p, i) => {
      const u = unit(center, p);
      body += dot(p, labels[i], u[0] * 17, u[1] * 17 + 5);
    });
    return body;
  }
  function triangleAngles(labels, degrees, shown, heading = '') {
    const B = degrees[1] * Math.PI / 180, C = degrees[2] * Math.PI / 180;
    const x = Math.sin(C) * Math.cos(B) / Math.sin(B + C), h = Math.sin(C) * Math.sin(B) / Math.sin(B + C);
    const scale = Math.min(270, 150 / h), left = 210 - scale / 2;
    const p = [[left + scale * x, 205 - scale * h], [left, 205], [left + scale, 205]];
    let body = triangleFrame(p, labels);
    shown.forEach(([i, value]) => { body += angle(p[i], p[(i + 1) % 3], p[(i + 2) % 3], value, 22); });
    return spec(body + (heading ? title(heading) : ''), `Tam giác${labels.some(Boolean) ? ` ${labels.join('')}` : ''}; ${shown.map(([i, v]) => `${labels[i] ? `góc ${labels[i]}` : 'góc'} = ${v}`).join('; ')}.`);
  }
  function triangleOnly(vertex) {
    const p = [[175, 60], [75, 205], [345, 205]];
    return spec(triangleFrame(p, ['A', 'B', 'C']) + note(`Qua ${vertex}, vẽ đường song song ${vertex === 'A' ? 'BC' : 'AC'}`),
      `Tam giác ABC; xét đường thẳng qua ${vertex} song song ${vertex === 'A' ? 'BC' : 'AC'}, chưa vẽ hay đếm đường cần tìm.`);
  }
  function perpendicular(both) {
    let body = line([55, 82], [365, 82]) + line([55, 182], [365, 182]) +
      line([180, 40], [180, 220], orange) + text(380, 87, 'a') +
      text(380, 187, 'b') + text(180, 31, 'c') + right([180, 82], [220, 82], [180, 40]);
    if (both) body += right([180, 182], [220, 182], [180, 140]);
    else body += text(285, 130, 'a ∥ b') + angle([180, 182], [220, 182], [180, 140], '?');
    return spec(body + note(both ? 'Quan hệ a và b?' : 'Góc tạo bởi c và b = ?'),
      both ? 'Hai đường thẳng phân biệt a, b cùng vuông góc với c; chưa đánh dấu kết luận.' : 'a song song b, c vuông góc a; góc tại giao điểm c và b chưa biết.');
  }
  function congruentDiamond(full, query = '') {
    const d = [80, 125], b = [300, 125], a = full ? [245, 29.74] : [180, 48], c = full ? [245, 220.26] : [180, 202];
    let body = polygon([d, a, b, c]) + line(d, b, orange) +
      dot(a, 'A', 13, -12) + dot(b, 'B', 16, 5) + dot(c, 'C', 13, 20) + dot(d, 'D', -16, 5) +
      tick(a, b) + tick(c, b) + tick(a, d, 2) + tick(c, d, 2);
    if (full) body += right(a, d, b) + angle(d, b, c, '30°', 24);
    return spec(body + (query ? note(query) : ''),
      `AB = CB, AD = CD, BD chung${full ? '; góc DAB = 90°, góc BDC = 30°' : ''}. ${query}`);
  }
  function diagonals() {
    const a = [70, 65], b = [295, 50], c = [350, 205], d = [125, 220], o = [210, 135];
    return spec(polygon([a, b, c, d]) + line(a, c, orange) + line(b, d, orange) +
      dot(a, 'A', -12, -12) + dot(b, 'B', 12, -12) + dot(c, 'C', 12, 16) +
      dot(d, 'D', -12, 18) + dot(o, 'O', 0, 24) +
      tick(a, o) + tick(o, c) + tick(b, o, 2) + tick(o, d, 2),
    'AC và BD cắt nhau tại O; OA = OC, OB = OD. Chỉ đánh dấu các đoạn bằng nhau đã cho.');
  }
  function rectangleTriangles() {
    const a = [75, 55], b = [330, 55], c = [330, 205], d = [75, 205], m = [330, 130];
    return spec(polygon([a, b, c, d]) + line(a, m, orange) + line(d, m, orange) +
      dot(a, 'A', -14, -12) + dot(b, 'B', 14, -12) + dot(c, 'C', 14, 20) +
      dot(d, 'D', -14, 20) + dot(m, 'M', 22, 5) + tick(b, m) + tick(m, c) +
      right(b, a, c) + right(c, b, d),
    'Hình chữ nhật ABCD; M là trung điểm BC. Xét hai tam giác ABM và DCM.');
  }
  function isosceles(midpoint = true) {
    const a = [210, 45], b = [70, 205], c = [350, 205], m = [midpoint ? 210 : 260, 205];
    return spec(triangleFrame([a, b, c], ['A', 'B', 'C']) + line(a, m, orange) +
      dot(m, 'M', 0, 23) + tick(a, b) + tick(a, c) +
      (midpoint ? tick(b, m, 2) + tick(m, c, 2) : ''),
    `Tam giác ABC cân tại A, AB = AC; ${midpoint ? 'M là trung điểm BC' : 'M nằm giữa B và C, vị trí có thể thay đổi'}. Không đánh dấu vuông góc hoặc phân giác chưa chứng minh.`);
  }
  function rightIsosceles(given45) {
    const a = [110, 65], b = [110, 205], c = [250, 205];
    return spec(triangleFrame([a, b, c], ['', '', '']) + right(b, a, c) +
      (given45 ? angle(a, b, c, '45°') : tick(a, b) + tick(b, c)) +
      angle(c, a, b, '?') + (given45 ? '' : angle(a, b, c, '?')),
    given45 ? 'Tam giác vuông có một góc nhọn 45°; góc nhọn còn lại chưa biết, chưa đánh dấu hai cạnh bằng nhau.'
      : 'Tam giác vuông cân: hai cạnh góc vuông bằng nhau; các góc nhọn chưa biết.');
  }
  function chart(xs, values, heading, xLabel, yLabel, max, step, bar = false) {
    const left = 53, top = 55, bottom = 202, width = 310;
    const X = (v, i) => bar ? left + width * (i + 0.5) / xs.length : left + width * (v - xs[0]) / (xs[xs.length - 1] - xs[0]);
    const Y = v => bottom - v / max * (bottom - top);
    let body = title(heading);
    for (let v = 0; v <= max; v += step) body += line([left, Y(v)], [375, Y(v)], pale) + text(43, Y(v) + 5, v, 14, 'end');
    body += arrow([left, bottom], [left, 40]) + arrow([left, bottom], [390, bottom]);
    body += text(55, 42, yLabel, 14, 'start') + text(xs.length > 7 ? 410 : 380, 243, xLabel, 14, 'end');
    if (!bar) body += `<polyline points="${values.map((v, i) => `${n(X(xs[i], i))},${n(Y(v))}`).join(' ')}" fill="none" stroke="${green}" stroke-width="2.5"/>`;
    values.forEach((v, i) => {
      const x = X(xs[i], i);
      body += bar ? rect(x - 19, Y(v), 38, bottom - Y(v)) : circle([x, Y(v)], 4, orange);
      body += text(x, xs.length > 7 && i % 2 ? 241 : 221, xs[i], 14);
      body += text(x, Y(v) - 9, String(v).replace('.', ','), 14);
    });
    return spec(body, `${heading}: ${xs.map((x, i) => `${x}: ${String(values[i]).replace('.', ',')}`).join('; ')}. Trục tung ${yLabel}, trục hoành ${xLabel}.`, true);
  }
  function sector(o, r, start, end, fill) {
    const p = f => [o[0] + r * Math.sin(f * 2 * Math.PI), o[1] - r * Math.cos(f * 2 * Math.PI)];
    return path(`M ${o} L ${p(start).map(n)} A ${r},${r} 0 ${end - start > 0.5 ? 1 : 0} 1 ${p(end).map(n)} Z`, fill);
  }
  function population() {
    const labels = ['Á', 'Phi', 'Âu', 'Mỹ', 'Úc'], values = [59.52, 17.21, 9.61, 13.11, 0.55];
    const colors = [green, orange, pale, '#fff', ink];
    let body = title('Tỉ lệ dân số năm 2020'), start = 0;
    values.forEach((v, i) => {
      body += sector([119, 139], 86, start, start + v / 100, colors[i]);
      start += v / 100;
      body += rect(235, 58 + i * 34, 15, 15, colors[i]) +
        text(262, 71 + i * 34, `${labels[i]}: ${String(v).replace('.', ',')}%`, 15, 'start');
    });
    return spec(body, 'Dân số năm 2020: Á 59,52%, Phi 17,21%, Âu 9,61%, Mỹ 13,11%, Úc 0,55%; các góc quạt tỉ lệ với phần trăm.', true);
  }
  function ratioBars(labels, ratios, heading, footer) {
    const max = Math.max(...ratios);
    let body = title(heading);
    ratios.forEach((v, i) => {
      const y = 60 + i * 51, w = 225 * v / max;
      body += text(78, y + 23, labels[i], 15, 'end') + rect(94, y, w, 32) +
        text(94 + w / 2, y + 22, `${v} phần`);
    });
    return spec(body + note(footer), `${heading}; tỉ lệ ${ratios.join(' : ')}. ${footer}`);
  }
  function cuboid(length, width, height, heading, footer, extra = '') {
    const a = [80, 105], b = [285, 105], c = [285, 210], d = [80, 210];
    const aa = [135, 65], bb = [340, 65], cc = [340, 170], dd = [135, 170];
    const body = title(heading) + polygon([a, b, c, d]) + polygon([a, aa, bb, b]) +
      polygon([b, bb, cc, c]) + line(d, dd, ink, '5 4') + line(dd, aa, ink, '5 4') +
      line(dd, cc, ink, '5 4') + text(182, 233, length) + text(330, 205, width) +
      (height.length > 8 ? text(100, 132, height, 15, 'start') : text(67, 164, height, 15, 'end')) +
      (extra ? text(185, 175, extra, 15) : '');
    return spec(body + (footer ? text(210, 43, footer, 15) : ''), `${heading}; dài ${length}, rộng ${width}, cao ${height}. ${footer}${extra ? ` ${extra}.` : ''}`);
  }
  function tank(full) {
    let body = cuboid('2 m', 'rộng = ?', 'cao = ?', 'Bể ban đầu rỗng', '', '').body;
    body += polygon([[80, 153], [135, 113], [340, 113], [285, 153]]) +
      line([80, 153], [285, 153], orange) + text(185, 184, '120 thùng × 20 lít') +
      line([365, 153], [365, 210], orange) + text(374, 185, '0,8 m', 14, 'start');
    if (full) body += text(210, 43, 'Thêm 60 thùng × 20 lít thì đầy', 15);
    return spec(body, `Bể chữ nhật dài 2 m, ban đầu rỗng; 120 thùng, mỗi thùng 20 lít, cho mực nước 0,8 m${full ? '; thêm 60 thùng cùng loại thì đầy' : ''}; chiều rộng và chiều cao chưa biết.`);
  }

  // Each slot is MC0, MC1, TF0, TF1, SA0, SA1; shared figures have identical givens.
  const oppositeNumber = numberLine(-1, 1, 0.5, [[-0.75, '−0,75']], 'Số đã cho: −0,75', 'Số đối: ?; hai điểm đối xứng qua 0');
  const compareNumbers = numberLine(-2.6, -2.1, 0.1, [[-2.5, '−2,5'], [-2.125, '−2,125']], 'Hai số trên trục số', 'So sánh −2,5 và −2,125');
  lesson(1, 1, [oppositeNumber, compareNumbers, null, compareNumbers, null, oppositeNumber]);
  const shelf = spec(rect(45, 88, 330, 106, '#fff') +
    rect(58, 99, 15, 85) + rect(73, 99, 15, 85) + rect(88, 99, 15, 85) +
    text(250, 151, '…') + text(210, 70, 'Ngăn dài 120 cm') +
    text(135, 217, 'Mỗi cuốn dày 2,4 cm') + note('Số cuốn chứa vừa: ?'),
  'Ngăn sách dài 120 cm; các cuốn sách cùng dày 2,4 cm. Dấu … không biểu thị số cuốn đã tính.');
  lesson(1, 2, [shelf, null, null, shelf, null, shelf]);
  const cake = spec(cards(['Gạo: 0,5 kg; đậu: 0,125 kg', 'Lá: 0,04 kg; thịt: ? kg'], 'Bánh chưng: tổng 0,8 kg'), 'Bánh chưng nặng 0,8 kg gồm 0,5 kg gạo, 0,125 kg đậu, 0,04 kg lá; khối lượng thịt chưa biết.');
  lesson(1, 4, [null, null, null, cake, cake, null]);
  lesson(1, 6, [null, null, null, square(81, 'dm'), null, square(100, 'm', '50 cm')]);
  const absolute = numberLine(-4, 4, 1, [[-3.5, '−3,5']], 'Khoảng cách từ −3,5 đến 0', '|−3,5| = ?');
  const absoluteB = numberLine(-5, 5, 1, [[-4.1, 'b = −4,1']], 'Khoảng cách từ b đến 0', '|b| = ?');
  const absoluteX = numberLine(-3, 3, 1, [], '|x| = 2,5', 'Tìm các điểm cách 0 một khoảng 2,5; x = ?');
  lesson(1, 7, [absolute, absoluteX, absoluteB, absoluteX, absolute, absoluteX]);
  lesson(1, 8, [
    rays({ opposite: true, query: 'yOm = ?' }),
    rays({ opposite: true, bisector: true, query: 'tOm = ?' }),
    rays({ opposite: true, query: 'Xét hai góc xOy và yOm' }),
    rays({ bisector: true, query: 'tOy = ?' }),
    rays({ opposite: true, query: 'yOm = ?' }),
    rays({ bisector: true, query: 'tOy = ?' })
  ]);
  lesson(1, 9, [alternate(), outsideLine(), alternate(), outsideLine(), alternate(), outsideLine()]);
  lesson(1, 10, [triangleOnly('A'), triangleOnly('B'), triangleOnly('A'), triangleOnly('B'), triangleOnly('A'), triangleOnly('B')]);
  lesson(1, 11, [perpendicular(true), perpendicular(false), equalRays('inside'), equalRays('both'), perpendicular(false), equalRays('both')]);
  const abcAngles = triangleAngles(['A', 'B', 'C'], [50, 90, 40], [[0, '50°'], [2, '40°'], [1, '?']]);
  const defAngles = triangleAngles(['D', 'E', 'F'], [62, 55, 63], [[1, '55°'], [2, '63°'], [0, '?']]);
  const unnamedAngles = triangleAngles(['', '', ''], [50, 30, 100], [[0, '50°'], [1, '30°'], [2, '?']]);
  lesson(1, 12, [abcAngles, defAngles, unnamedAngles, defAngles, abcAngles, unnamedAngles]);
  lesson(1, 13, [
    congruentDiamond(true, 'ADB = ?'), congruentDiamond(true, 'ABD = ?'), congruentDiamond(false),
    congruentDiamond(true, 'DCB = ?'), congruentDiamond(true, 'DCB = ?'), congruentDiamond(true, 'ABD = ?')
  ]);
  lesson(1, 14, Array.from({ length: 6 }, () => diagonals()));
  lesson(1, 15, Array.from({ length: 6 }, () => rectangleTriangles()));
  lesson(1, 16, [rightIsosceles(false), isosceles(), rightIsosceles(true), isosceles(), rightIsosceles(false), isosceles()]);

  const footballSample = spec(rect(40, 49, 340, 158, '#fff') + text(210, 73, 'Học sinh toàn trường') +
    rect(75, 96, 270, 87) + text(210, 121, 'Mẫu: 50 bạn nam') + text(210, 151, '30 bạn thích bóng đá') +
    note('Mẫu khảo sát và toàn trường khác nhau'),
  'Bình khảo sát 50 bạn nam, trong đó 30 bạn thích bóng đá; chưa có số liệu của các học sinh khác.');
  const clubSample = spec(rect(40, 50, 340, 155, '#fff') + text(210, 76, 'Học sinh toàn trường') +
    rect(85, 100, 250, 80) + text(210, 129, 'Chỉ CLB bóng đá') + text(210, 157, 'Chạy 1 000 m'),
  'Đánh giá thể lực toàn trường nhưng mẫu chỉ gồm thành viên câu lạc bộ bóng đá chạy 1 000 m; không tự giả định tính đại diện.');
  const orderedSurvey = spec(cards(['Rất đồng ý → Đồng ý', 'Không đồng ý → Rất không đồng ý'], 'Các mức trả lời về đọc sách'),
    'Các mức trả lời đã cho về thói quen đọc sách, trình bày theo mức độ đồng ý.');
  const householdSample = spec(cards(['Toàn bộ: 5 000 hộ', 'Hộ được chọn: 1, 11, 21, …, 4 991'], 'Khảo sát theo khoảng cách 10', 'Số hộ khảo sát: ?'),
    'Trong 5 000 hộ, chọn các hộ số 1, 11, 21, …, 4 991; chưa tính số hộ được khảo sát.');
  lesson(1, 17, [null, clubSample, footballSample, orderedSurvey, footballSample, householdSample]);
  const continentsOnly = spec(title('Các nhóm dân số được biểu diễn') +
    circle([110, 140], 80, '#fff') + text(110, 146, '?') +
    text(300, 90, 'Châu Á, châu Phi') + text(300, 135, 'Châu Âu, châu Mỹ') +
    text(300, 180, 'Châu Úc'),
    'Biểu đồ biểu diễn riêng dân số châu Á, Phi, Âu, Mỹ, Úc; đề không cho tỉ lệ nên chưa chia quạt.');
  const australia = spec(title('Tổng: 7 773 triệu người') + circle([135, 138], 85, '#fff') +
    sector([135, 138], 85, 0, 0.0055, orange) + text(300, 105, 'Châu Úc: 0,55%') +
    text(300, 143, 'Dân số: ?') + line([138, 53], [252, 83], orange),
    'Tổng dân số 5 châu lục là 7 773 triệu người; quạt châu Úc chiếm 0,55% hình tròn. Dân số châu Úc chưa tính.', true);
  lesson(1, 18, [population(), population(), population(), population(), continentsOnly, australia]);
  const temperature = chart([8, 10, 12, 14, 16, 18, 20], [23, 25, 34, 32, 26, 22, 18], 'Nhiệt độ Hà Nội', 'Giờ', '°C', 40, 10);
  const wins = chart([2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020], [36, 42, 15, 23, 25, 35, 32, 20], 'Số trận thắng theo năm', 'Năm', 'Trận', 50, 10);
  const twoTemperatures = chart([12, 20], [34, 18], 'Hai thời điểm Hà Nội', 'Giờ', '°C', 40, 10);
  lesson(1, 19, [temperature, wins, temperature, wins, twoTemperatures, wins]);

  const plough = spec(cards(['Cùng cánh đồng; máy cùng năng suất', '18 máy: 14 ngày', '? máy: 12 ngày'], 'Máy cày và thời gian'), 'Cùng cánh đồng, các máy cùng năng suất; 18 máy cần 14 ngày; số máy để xong trong 12 ngày chưa biết.');
  const salt = spec(cards(['27 g muối ↔ 3 lít nước', '45 g muối ↔ ? lít nước'], 'Pha cùng một tỉ lệ'), 'Pha theo tỉ lệ 27 g muối với 3 lít nước tinh khiết; lượng nước ứng với 45 g muối chưa biết.');
  lesson(2, 20, [null, plough, salt, plough, salt, null]);
  const trees = ratioBars(['7A', '7B', '7C'], [7, 8, 9], 'Tổng số cây: 120', 'Số cây từng lớp: ?');
  const workers = spec(cards(['Số sản phẩm ít / nhiều = 0,95', 'Số nhiều − số ít = 10'], 'Hai công nhân', 'Số sản phẩm mỗi người: ?'), 'Hai công nhân có tỉ số số sản phẩm 0,95; chênh lệch 10 sản phẩm; chưa tính số sản phẩm mỗi người.');
  lesson(2, 21, [null, trees, null, workers, workers, trees]);
  const chemical = ratioBars(['Phần 1', 'Phần 2', 'Phần 3'], [4, 5, 6], 'Tổng hóa chất: 1,5 lít', 'Thể tích mỗi phần: ? lít');
  const proportionalPlot = chart([5, 9, 15, 24], [15, 27, 45, 72], 'Các cặp (x; y) đã cho', 'x', 'y', 80, 20);
  lesson(2, 22, [chemical, null, proportionalPlot, chemical, chemical, chemical]);
  const teams = spec(cards(['Đội 1: 4 ngày; đội 2: 6 ngày', 'Đội 3: 8 ngày; n₁ − n₂ = 2 máy', 'Cùng diện tích; máy cùng năng suất'], 'Ba đội máy cày', 'Số máy mỗi đội: ?'), 'Ba cánh đồng cùng diện tích; máy cùng năng suất; các đội xong trong 4, 6, 8 ngày; đội 1 hơn đội 2 hai máy.');
  const paper = spec(cards(['Cùng số tiền: 17 tập loại I', 'Giá loại II = 85% giá loại I', 'Số tập loại II: ?'], 'So sánh hai loại giấy A4'), 'Cùng số tiền mua 17 tập giấy A4 loại I; giá một tập loại II bằng 85% giá loại I; chưa tính số tập loại II.');
  lesson(2, 23, [paper, teams, null, teams, teams, teams]);
  const trapezoid = spec(polygon([[125, 60], [285, 60], [355, 200], [65, 200]]) +
    text(205, 48, 'a') + text(210, 222, 'b') + line([125, 60], [125, 200], orange, '5 4') +
    right([125, 200], [160, 200], [125, 60]) + text(111, 138, 'h', 15, 'end') + text(230, 135, 'S = ?'),
    'Hình thang có hai đáy a, b và chiều cao h, cùng đơn vị đo; chưa ghi công thức diện tích cần xét.');
  const pumps = spec(cards(['Máy 1: 5 m³/giờ, chạy x giờ', 'Máy 2: 3,5 m³/giờ, chạy y giờ'], 'Hai máy bơm', 'Tổng lượng nước: ? m³'), 'Máy thứ nhất bơm 5 m³/giờ trong x giờ; máy thứ hai bơm 3,5 m³/giờ trong y giờ.');
  const numericPumps = spec(cards(['Máy 1: 5 m³/giờ × 2 giờ', 'Máy 2: 3,5 m³/giờ × 3 giờ'], 'Hai máy bơm', 'Tổng lượng nước: ? m³'), 'Máy thứ nhất bơm 5 m³/giờ trong 2 giờ; máy thứ hai bơm 3,5 m³/giờ trong 3 giờ.');
  lesson(2, 24, [null, pumps, trapezoid, null, numericPumps, null]);
  const filling = spec(cards(['Ban đầu: 1,5 m³ nước', 'Hai máy: 22 và 16 m³/giờ, cùng x giờ', 'Chỉ máy 2: thêm 0,5 giờ thì đầy'], 'Các giai đoạn bơm nước', 'Dung tích bể: ? m³'), 'Bể có sẵn 1,5 m³; hai máy bơm 22 và 16 m³/giờ cùng chạy x giờ; máy thứ hai chạy thêm 0,5 giờ thì đầy.');
  const spending = spec(cards(['Ban đầu: 100 nghìn đồng', 'Dụng cụ: 37; sách: x nghìn đồng', 'Tiền còn lại: ? nghìn đồng'], 'Tiền của Quỳnh'), 'Quỳnh có 100 nghìn đồng, mua dụng cụ 37 nghìn đồng và sách giá x nghìn đồng; chưa viết đa thức tiền còn lại.');
  const spentAll = spec(cards(['Ban đầu: 100 nghìn đồng', 'Dụng cụ: 37 nghìn đồng', 'Sách: ?; sau mua còn 0'], 'Quỳnh tiêu vừa hết tiền'), 'Quỳnh có 100 nghìn đồng; mua dụng cụ 37 nghìn đồng rồi mua sách và tiêu vừa hết tiền; giá sách chưa biết.');
  lesson(2, 25, [filling, spending, null, spending, null, spentAll]);
  const bookCosts = spec(cards(['Khoa học: x cuốn × 21 500 đồng', 'Tham khảo: (x + 8) cuốn × 12 500 đồng', 'Truyện: (x + 5) cuốn × 15 000 đồng'], 'Các nhóm sách Nam mua', 'Tổng tiền: ? đồng'), 'Nam mua x sách khoa học giá 21 500 đồng/cuốn, x + 8 sách tham khảo giá 12 500 đồng/cuốn, x + 5 truyện tranh giá 15 000 đồng/cuốn.');
  const pool = spec(rect(85, 85, 270, 90) + text(220, 69, 'dài gấp 3 lần rộng') +
    text(70, 136, 'x m', 15, 'end') + text(220, 139, 'S = ? m²'),
    'Bể bơi hình chữ nhật có chiều rộng x m, chiều dài gấp 3 lần chiều rộng; không ghi diện tích đang xét.');
  lesson(2, 26, [null, bookCosts, bookCosts, pool, null, null]);
  lesson(2, 27, [null, cuboid('x cm', '(x + 1) cm', '(x − 1) cm', 'Hình hộp chữ nhật; x > 1', 'V = ? cm³'), null, null, null, null]);

  function marbles() {
    let body = path('M 80,60 Q 210,90 340,60 L 355,210 Q 210,240 65,210 Z', pale);
    for (let row = 0; row < 2; row++) for (let i = 0; i < 5; i++) body += circle([108 + i * 51, 122 + row * 57], 16, row ? ink : '#fff');
    return spec(title('Lấy ngẫu nhiên một viên bi') + body, 'Túi chỉ có 5 bi trắng và 5 bi đen cùng kích thước; không thêm bi đỏ hoặc xác định kết quả lấy.');
  }
  function numberCards() {
    let body = title('Chọn ngẫu nhiên một số');
    [2, 3, 5, 6, 7, 8, 10].forEach((v, i) => {
      const x = 40 + (i % 4) * 87, y = i < 4 ? 76 : 151;
      body += rect(x, y, 69, 49, '#fff') + text(x + 34.5, y + 32, v, 17);
    });
    return spec(body + note('Không đánh dấu kết quả của biến cố'), 'Các số có thể chọn: 2, 3, 5, 6, 7, 8, 10; các thẻ có cùng cách trình bày, không phân loại số thay học sinh.');
  }
  lesson(2, 29, [marbles(), numberCards(), marbles(), numberCards(), numberCards(), numberCards()]);
  function dice(two) {
    let body = title(two ? 'Mai và Việt mỗi người gieo một xúc xắc' : 'Xúc xắc cân đối sáu mặt');
    const row = (y, label) => {
      let s = text(210, y - 15, label);
      for (let i = 1; i <= 6; i++) s += rect(38 + (i - 1) * 58, y, 46, 46, '#fff') + text(61 + (i - 1) * 58, y + 30, i, 17);
      return s;
    };
    body += two ? row(76, 'Mai: các mặt có thể xuất hiện') + row(170, 'Việt: các mặt có thể xuất hiện') : row(111, 'Các mặt có thể xuất hiện');
    return spec(body, `${two ? 'Mỗi người Mai và Việt gieo một' : 'Gieo một'} xúc xắc sáu mặt ghi từ 1 đến 6${two ? '' : ', cân đối'}; không đánh dấu mặt trúng hay tính xác suất.`);
  }
  const foodBoxes = spec(rect(60, 95, 130, 95) + rect(230, 95, 130, 95) +
    text(125, 79, 'Hà Lan') + text(295, 79, 'Tây Ban Nha') + text(125, 150, 'Thức ăn') +
    text(295, 150, 'Thức ăn') + note('Paul chọn ngẫu nhiên một trong hai hộp'),
    'Hai hộp thức ăn giống nhau, một gắn cờ Hà Lan, một gắn cờ Tây Ban Nha; không đánh dấu hộp được chọn.');
  const pupils = spec(cards(['5 bạn nam', '5 bạn nữ'], 'Gọi ngẫu nhiên một bạn', 'So sánh khả năng được gọi'),
    'Tổ có 5 bạn nam và 5 bạn nữ; gọi ngẫu nhiên một bạn lên bảng; chưa ghi xác suất.');
  lesson(2, 30, [dice(true), foodBoxes, pupils, dice(false), dice(true), dice(false)]);

  const obtuse105 = triangleAngles(['A', 'B', 'C'], [105, 35, 40], [[0, '105°'], [1, '35°'], [2, '?']]);
  const travellers = spec(line([50, 205], [250, 205]) + line([50, 205], [345, 65], orange) +
    line([145, 205], [345, 65], orange) + line([250, 205], [345, 65], orange) +
    dot([50, 205], 'A', 0, 22) + dot([145, 205], 'B', 0, 22) + dot([250, 205], 'C', 0, 22) +
    dot([345, 65], 'D', 10, -13) + angle([250, 205], [145, 205], [345, 65], '', 24) +
    title('Mai: AD; Việt: BD; Hà: CD') + text(295, 178, 'ACD tù', 15) + note('So sánh ba quãng đường'),
    'A, B, C thẳng hàng theo thứ tự A–B–C; góc ACD tù; Mai, Việt, Hà đi đến D theo AD, BD, CD.');
  const speaker = spec(triangleFrame([[180, 170], [345, 170], [95, 55]], ['A', 'B', 'C']) +
    dot([265, 170], 'M', 0, 22) + line([265, 170], [95, 55], orange, '5 4') +
    text(114, 130, '500 m') + text(255, 69, 'Loa tại M ∈ AB') + text(265, 97, 'Bán kính: 500 m') +
    angle([180, 170], [345, 170], [95, 55], '', 24) + text(209, 152, 'A tù', 14) + note('CM so với bán kính nghe rõ?'),
    'Tam giác ABC có góc A tù, AC = 500 m; loa ở M nằm giữa A và B, bán kính nghe rõ 500 m; không giả định C nghe được.');
  const isosceles96 = triangleAngles(['', '', ''], [96, 42, 42], [[0, '96°'], [1, '?'], [2, '?']], 'Tam giác cân');
  isosceles96.body += text(210, 43, 'Hai cạnh bên bằng nhau', 14);
  lesson(2, 31, [obtuse105, travellers, obtuse105, speaker, obtuse105, isosceles96]);
  function squareABCD(diagonal) {
    const a = [115, 55], b = [285, 55], c = [285, 225], d = [115, 225];
    let body = polygon([a, b, c, d]) + dot(a, 'A', -14, -12) + dot(b, 'B', 14, -12) +
      dot(c, 'C', 14, 18) + dot(d, 'D', -14, 18) + right(a, b, d);
    if (diagonal) body += line(a, c, orange, '5 4');
    else body += line([65, 55], [340, 55], orange) + line([115, 30], [115, 242], orange);
    return spec(body, `Hình vuông ABCD; xét ${diagonal ? 'khoảng cách từ các đỉnh đến A và C' : 'khoảng cách từ các đỉnh đến hai đường thẳng AB và AD'}; không đánh dấu đỉnh trả lời.`);
  }
  const innerRight = spec(triangleFrame([[95, 205], [95, 55], [335, 205]], ['A', 'B', 'C']) +
    right([95, 205], [95, 55], [335, 205]) + dot([95, 122], 'M', -19, 5) +
    dot([225, 205], 'N', 0, 23) + line([95, 122], [225, 205], orange),
    'ABC vuông tại A; M nằm trong cạnh AB, N nằm trong cạnh AC, không trùng đỉnh; không ghi bất đẳng thức cần xét.');
  lesson(2, 32, [isosceles(false), squareABCD(false), innerRight, isosceles(false), squareABCD(true), isosceles(false)]);
  function segments(lengths, heading) {
    let body = title(heading);
    lengths.forEach((v, i) => {
      const y = 67 + i * 55;
      body += line([75, y], [75 + v * 37, y], orange) + dot([75, y], '') +
        dot([75 + v * 37, y], '') + text(75 + v * 18.5, y - 12, `${v} cm`);
    });
    return spec(body, `${heading}: các đoạn dài ${lengths.join(' cm, ')} cm; chưa ghép thành tam giác hoặc tính tổng.`, true);
  }
  const threeSets = spec(cards(['3 cm; 4 cm; 6 cm', '2 cm; 4 cm; 5 cm', '2 cm; 3 cm; 5 cm'], 'Các bộ ba độ dài', 'Bộ nào ghép được thành tam giác?'),
    'Ba bộ độ dài cần kiểm tra: 3, 4, 6 cm; 2, 4, 5 cm; 2, 3, 5 cm. Chưa vẽ tam giác cho bộ có thể không hợp lệ.');
  const interiorM = spec(triangleFrame([[160, 50], [65, 205], [355, 205]], ['A', 'B', 'C']) +
    line([160, 50], [230, 205], orange) + dot([205, 149.64], 'M', 14, -8) +
    dot([230, 205], 'N', 0, 23) + line([65, 205], [205, 149.64], orange),
    'M nằm trong tam giác ABC; đường AM cắt BC tại N, theo thứ tự A–M–N; xét MB, MN và NB.');
  const shortSideScale = 243 / 7, shortSideX = shortSideScale / 14;
  const integerSide = spec(triangleFrame([[92 + shortSideX, 205 - Math.sqrt(shortSideScale ** 2 - shortSideX ** 2)], [92, 205], [335, 205]], ['A', 'B', 'C']) +
    text(64, 190, '1 cm', 15, 'end') + text(212, 230, '7 cm') + text(225, 165, 'CA = ? cm, số nguyên'),
    'Tam giác ABC có AB = 1 cm, BC = 7 cm; CA là số nguyên cm chưa biết.');
  lesson(2, 33, [threeSets, interiorM, segments([3, 4, 6], 'Ba đoạn thẳng'), segments([2, 4, 5], 'Ba đoạn thẳng'), integerSide, segments([3, 4, 6], 'Ba đoạn thẳng')]);

  function medians(names, inequality = false) {
    const a = [165, 50], b = [65, 205], c = [355, 205], onAC = mid(a, c), onAB = mid(a, b);
    const g = [(a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3];
    let body = triangleFrame([a, b, c], ['A', 'B', 'C']) + line(b, onAC, orange) +
      line(c, onAB, orange) + dot(onAC, names[0], 16, -8) + dot(onAB, names[1], -17, -8) +
      dot(g, 'G', 0, -14) + tick(a, onAC) + tick(onAC, c) + tick(a, onAB, 2) + tick(onAB, b, 2);
    if (inequality) body += title('GBC > GCB') + angle(b, c, g, '', 35) + angle(c, b, g, '', 35);
    return spec(body, `Tam giác ABC, trung tuyến B${names[0]}, C${names[1]} cắt nhau tại trọng tâm G; ${names[0]}, ${names[1]} là trung điểm AC, AB${inequality ? '; góc GBC lớn hơn góc GCB' : ''}. Không ghi tỉ số hoặc quan hệ độ dài cần tìm.`);
  }
  function incenterScene(feet) {
    const a = feet ? [185, 45] : [190, 155], b = [65, 215], c = [355, 215];
    const ab = Math.hypot(a[0] - b[0], a[1] - b[1]), ac = Math.hypot(a[0] - c[0], a[1] - c[1]), bc = 290;
    const o = [(bc * a[0] + ac * b[0] + ab * c[0]) / (bc + ab + ac), (bc * a[1] + ac * b[1] + ab * c[1]) / (bc + ab + ac)];
    // The 120° scene uses a symmetric triangle with apex height 290/(2√3).
    if (!feet) {
      a[0] = 210; a[1] = 215 - 145 / Math.sqrt(3);
      const side = Math.hypot(145, 145 / Math.sqrt(3));
      o[0] = 210; o[1] = (290 * a[1] + 2 * side * 215) / (290 + 2 * side);
    }
    const label = feet ? 'D' : 'I';
    let body = triangleFrame([a, b, c], ['A', 'B', 'C']) + line(b, o, orange) + line(c, o, orange) +
      dot(o, label, 0, -15) + angle(b, a, o, '', 24) + angle(b, o, c, '', 24) +
      angle(c, b, o, '', 24) + angle(c, o, a, '', 24);
    if (!feet) body += line(a, o, orange) + angle(a, b, c, '120°', 23) + text(210, 202, 'BIC = ?', 15);
    else {
      const foot = (p, q) => {
        const u = unit(p, q), k = (o[0] - p[0]) * u[0] + (o[1] - p[1]) * u[1];
        return [p[0] + k * u[0], p[1] + k * u[1]];
      };
      [[b, c, 'P'], [c, a, 'Q'], [a, b, 'R']].forEach(([p, q, name]) => {
        const f = foot(p, q);
        body += line(o, f, ink, '5 4') + right(f, o, q) + dot(f, name, name === 'P' ? 0 : name === 'Q' ? 17 : -17, name === 'P' ? 23 : 0);
      });
    }
    return spec(body, feet ? 'Hai phân giác góc B và C cắt nhau tại D; DP ⟂ BC, DQ ⟂ CA, DR ⟂ AB; P, Q, R trên các đường tương ứng; chưa đánh dấu các khoảng cách bằng nhau.'
      : 'I là giao điểm ba phân giác của tam giác ABC; góc BAC = 120°; góc BIC chưa biết.');
  }
  lesson(2, 34, [medians(['M', 'N'], true), incenterScene(false), medians(['N', 'P']), incenterScene(true), medians(['N', 'P']), medians(['N', 'P'])]);
  function orthocenter(obtuse) {
    const b = [65, 220], c = [355, 220];
    const a = obtuse ? [210, 220 - 145 / Math.tan(50 * Math.PI / 180)] : [170, 60];
    const h = [a[0], 220 - (a[0] - b[0]) * (c[0] - a[0]) / (220 - a[1])];
    const foot = (p, q, v) => {
      const u = unit(p, q), k = (v[0] - p[0]) * u[0] + (v[1] - p[1]) * u[1];
      return [p[0] + k * u[0], p[1] + k * u[1]];
    };
    const f = foot(a, c, b), e = foot(a, b, c), d = [a[0], 220];
    let body = triangleFrame([a, b, c], ['A', 'B', 'C']) +
      line(a, d, orange) + line(b, f, orange) + line(c, e, orange) +
      right(d, a, c) + right(f, b, c) + right(e, c, b) + dot(h, 'H', 16, -13);
    if (obtuse) body += line(a, h, orange, '5 4') + line(f, h, orange, '5 4') +
      line(e, h, orange, '5 4') + line(a, f, ink, '5 4') +
      line(a, e, ink, '5 4') + angle(a, b, c, '100°', 24) + angle(h, b, c, '', 24) +
      text(315, 85, 'BHC = ?');
    return spec(body, obtuse ? 'ABC có góc A = 100°; H là trực tâm nằm ngoài tam giác. Các đường cao và phần kéo dài được vẽ; góc BHC chưa biết.'
      : 'ABC không vuông; H là trực tâm. Vẽ các đường cao và tam giác HBC để xét trực tâm của HBC, không đánh dấu đáp án.');
  }
  const communities = spec(triangleFrame([[140, 60], [65, 210], [350, 210]], ['A', 'B', 'C']) +
    title('Ba khu dân cư không thẳng hàng') + note('Tìm vị trí M cách đều A, B, C'),
    'Ba khu dân cư tại A, B, C không thẳng hàng; cần tìm M cách đều ba điểm để đặt trường, chưa vẽ giao điểm cần xác định.');
  const equalRadius = spec(triangleFrame([[123, 94], [65, 210], [355, 210]], ['A', 'B', 'C']) +
    dot([210, 210], 'O', 0, 23) + line([123, 94], [210, 210], orange) +
    tick([123, 94], [210, 210]) + tick([65, 210], [210, 210]) + tick([210, 210], [355, 210]) +
    title('OA = OB = OC; O ∈ BC'),
    'O cách đều A, B, C và nằm trên cạnh BC; chỉ đánh dấu OA = OB = OC, chưa đánh dấu góc A vuông hoặc kết luận cần chứng minh.');
  lesson(2, 35, [orthocenter(false), communities, equalRadius, orthocenter(true), orthocenter(true), equalRadius]);
  const milk = cuboid('10 cm', 'rộng = ?', '20 cm', 'Hộp sữa hình hộp chữ nhật', 'Dung tích 1 lít', 'Vỏ hộp: S = ?');
  lesson(2, 36, [cuboid('5,6 m', '2 m', '2 m', 'Lòng thùng xe đông lạnh', 'V = ?'), tank(false), tank(true), milk, milk, tank(true)]);
  const masks = cuboid('20 cm', '10 cm', '8 cm', 'Hộp khẩu trang kín', 'Bỏ qua mép dán', 'V = ?; S vỏ = ?');
  lesson(2, 37, Array.from({ length: 6 }, () => masks));

  window.GeometryExercises.register(7, registry);
})();
