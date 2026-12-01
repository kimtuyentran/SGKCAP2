(function () {
  'use strict';

  const C = { green: '#16766a', mint: '#dceee3', orange: '#e4ac62', blue: '#829ebe', ink: '#213c44', white: '#ffffff' };
  const PI = Math.PI;
  const clamp = t => Math.max(0, Math.min(1, Number.isFinite(t) ? t : 0));
  const mix = (a, b, t) => a + (b - a) * t;
  const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
  const mul = (p, k) => [p[0] * k, p[1] * k];
  const mid = (a, b) => mul(add(a, b), 0.5);
  const length = p => Math.hypot(...p);
  const dist = (a, b) => length(sub(a, b));
  const unit = p => mul(p, 1 / length(p));
  const normal = p => [-p[1], p[0]];
  const esc = value => String(value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const num = n => n.toFixed(1).replace('.', ',');
  const text = (x, y, value, size = 16, color = C.ink, anchor = 'middle') =>
    `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-family="system-ui, sans-serif">${esc(value)}</text>`;
  const line = (a, b, color = C.green, dash = '') =>
    `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${color}" stroke-width="2" fill="none"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  const poly = (points, fill = C.mint, stroke = C.green) =>
    `<polygon points="${points.map(p => p.join(',')).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/>`;
  const path = (d, color = C.green, fill = 'none') =>
    `<path d="${d}" stroke="${color}" stroke-width="2" fill="${fill}" stroke-linejoin="round"/>`;
  const circle = (p, r = 4, fill = C.orange, stroke = C.ink) =>
    `<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`;
  const rect = (x, y, w, h, fill = C.mint) => poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], fill);
  const label = (p, name, dx = 0, dy = -12) => text(p[0] + dx, p[1] + dy, name);
  const polar = (p, r, a) => add(p, [r * Math.cos(a), r * Math.sin(a)]);
  function arc(p, r, start, sweep, color = C.orange, fill = false) {
    const a = polar(p, r, start), b = polar(p, r, start + sweep);
    const curve = `A${r},${r} 0 ${Math.abs(sweep) > PI ? 1 : 0} ${sweep >= 0 ? 1 : 0} ${b.join(',')}`;
    return path(fill ? `M${p.join(',')} L${a.join(',')} ${curve} Z` : `M${a.join(',')} ${curve}`, color, fill ? color : 'none');
  }
  function angle(a, p, b, r = 22, color = C.orange) {
    const u = sub(a, p), v = sub(b, p);
    let sweep = Math.atan2(u[0] * v[1] - u[1] * v[0], u[0] * v[0] + u[1] * v[1]);
    return { body: arc(p, r, Math.atan2(u[1], u[0]), sweep, color), degrees: Math.abs(sweep) * 180 / PI };
  }
  function tick(a, b, count = 1, color = C.ink) {
    const u = unit(sub(b, a)), v = mul(normal(u), 5);
    let out = '';
    for (let i = 0; i < count; i++) {
      const p = add(mid(a, b), mul(u, (i - (count - 1) / 2) * 6));
      out += line(sub(p, v), add(p, v), color);
    }
    return out;
  }
  function foot(p, a, b) {
    const d = sub(b, a);
    return add(a, mul(d, (sub(p, a)[0] * d[0] + sub(p, a)[1] * d[1]) / (length(d) ** 2)));
  }
  function right(h, a, p) {
    let along = sub(a, h), across = sub(p, h);
    if (length(along) < 1e-8) along = length(across) < 1e-8 ? [1, 0] : normal(across);
    if (length(across) < 1e-8) across = normal(along);
    const u = mul(unit(along), 8), v = mul(unit(across), 8);
    return path(`M${add(h, u).join(',')} L${add(add(h, u), v).join(',')} L${add(h, v).join(',')}`, C.ink);
  }
  function infinite(p, direction, color = C.blue, dash = '4 4') {
    const d = unit(direction);
    let lo = -1000, hi = 1000;
    // Clip construction lines to the diagram area, leaving room for text.
    [[0, 25, 395], [1, 38, 214]].forEach(([axis, min, max]) => {
      if (Math.abs(d[axis]) > 1e-9) {
        const a = (min - p[axis]) / d[axis], b = (max - p[axis]) / d[axis];
        lo = Math.max(lo, Math.min(a, b));
        hi = Math.min(hi, Math.max(a, b));
      }
    });
    return lo <= hi ? line(add(p, mul(d, lo)), add(p, mul(d, hi)), color, dash) : '';
  }
  const result = (heading, body, footer, caption) => ({
    body: text(210, 23, heading, 17) + body + text(210, 246, footer, 16),
    caption
  });
  function sequence(scenes) {
    return t => {
      const progress = clamp(t) * scenes.length;
      const index = Math.min(scenes.length - 1, Math.floor(progress));
      const frame = scenes[index](progress - index);
      return { body: frame.body, caption: `Cảnh ${index + 1}/${scenes.length}. ${frame.caption}` };
    };
  }
  function spec(title, scenes, interactive) {
    const entry = { title, duration: scenes.length * 6500, printProgress: scenes.length === 1 ? 0.65 : (scenes.length - 0.45) / scenes.length, frame: sequence(scenes) };
    if (interactive) entry.interactive = interactive;
    return entry;
  }

  function crossing(t) {
    const O = [210, 128], theta = mix(35, 78, t) * PI / 180;
    const u = [Math.cos(theta), -Math.sin(theta)];
    const alpha = theta * 180 / PI;
    let body = line([45, 128], [375, 128], C.ink) + line(add(O, mul(u, -95)), add(O, mul(u, 95)));
    body += arc(O, 29, -theta, theta) + arc(O, 29, PI - theta, theta);
    body += arc(O, 40, PI, PI - theta, C.blue) + arc(O, 40, 0, PI - theta, C.blue);
    body += text(270, 115, `${num(alpha)}°`, 15) + text(146, 150, `${num(alpha)}°`, 15);
    body += text(155, 76, `${num(180 - alpha)}°`, 15, C.blue) + text(272, 185, `${num(180 - alpha)}°`, 15, C.blue) + label(O, 'O', -13, 22);
    return result('Đối đỉnh và kề bù', body, 'α = α′ ; α + β = 180°',
      'Hai đường thẳng đổi góc cắt nhau: góc đối đỉnh luôn bằng nhau; hai góc kề có hai cạnh còn lại đối nhau luôn bù nhau.');
  }
  function bisector(t, proof = false) {
    const O = [205, 185], theta = mix(45, 125, t) * PI / 180;
    const x = polar(O, 145, 0), y = polar(O, 130, -theta), u = polar(O, 130, -theta / 2);
    let body = line([45, 185], x, C.ink) + line(O, y, C.ink) + line(O, u);
    body += arc(O, 28, -theta, theta / 2) + arc(O, 40, -theta / 2, theta / 2);
    body += label(O, 'O', -12, 22) + label(x, 'x', 12, 4) + label(y, 'y') + label(u, 'u', 9, -8);
    body += text(312, 216, `${num(theta * 90 / PI)}°`, 15);
    if (proof) {
      const v = polar(O, 130, -(PI + theta) / 2);
      body += line(O, v, C.blue) + label(v, 'v', -10, -6);
      body += arc(O, 53, -(PI + theta) / 2, PI / 2, C.blue);
      return result('Phân giác của hai góc kề bù', body, 'α/2 + (180° − α)/2 = 90°',
        'Giả thiết: hai góc kề bù và hai tia phân giác trong góc. Mỗi phân giác chia đôi góc của nó; tổng hai góc nhỏ là 90°, suy ra Ou vuông góc Ov. Đây là lập luận, không phải kết luận từ đo hình.');
    }
    body += text(117, 216, `${num(theta * 90 / PI)}°`, 15);
    return result('Tia phân giác nằm trong góc', body, '∠xOu = ∠uOy = ∠xOy/2',
      'Góc xOy thay đổi; tia Ou luôn nằm trong góc và chia góc thành hai phần bằng nhau. Hai số đo dưới hình là hai nửa góc.');
  }
  function parallels(t, mode = 'alternate') {
    const theta = mix(45, 75, t) * PI / 180, dx = 80 / Math.tan(theta);
    const A = [230, 78], B = [230 - dx, 158], u = [Math.cos(theta), -Math.sin(theta)];
    let body = line([40, 78], [380, 78]) + line([40, 158], [380, 158]) + infinite(A, u, C.ink, '');
    body += text(383, 67, 'a') + text(383, 147, 'b') + label(A, 'A', 10, -15) + label(B, 'B', -10, 24);
    body += arc(A, 24, PI - theta, theta);
    const same = mode === 'same', corresponding = mode === 'corresponding';
    body += arc(B, 24, corresponding ? PI - theta : -theta, same ? -(PI - theta) : theta, C.blue);
    const alpha = num(theta * 180 / PI), beta = num(same ? 180 - theta * 180 / PI : theta * 180 / PI);
    body += text(127, 113, `${alpha}°`, 15) + text(same || corresponding ? B[0] - 48 : B[0] + 51, corresponding ? 190 : 145, `${beta}°`, 15, C.blue);
    const name = same ? 'Hai góc trong cùng phía' : corresponding ? 'Hai góc đồng vị' : 'Hai góc so le trong';
    return result(name, body, same ? 'a ∥ b ⇒ α + β = 180°' : 'α = β ; a ∥ b',
      `${name} được đánh dấu đúng vị trí khi cát tuyến quay. ${same ? 'Giả thiết a song song b cho tổng hai góc bằng 180°.' : 'Cặp góc bằng nhau là dấu hiệu song song; khi đã có song song, đó cũng là tính chất.'}`);
  }
  function perpendicularParallel(t) {
    const theta = mix(-0.22, 0.22, t), u = [Math.cos(theta), Math.sin(theta)], v = normal(u);
    const A = add([200, 128], mul(v, -43)), B = add([200, 128], mul(v, 43));
    let body = infinite(A, u, C.green, '') + infinite(B, u, C.green, '') + infinite(A, v, C.ink, '');
    body += right(A, add(A, u), B) + right(B, add(B, u), A);
    body += label(add(A, mul(u, 150)), 'a') + label(add(B, mul(u, 150)), 'b') + label(add(A, mul(v, -27)), 'd', -13, 0);
    return result('Cùng vuông góc ⇒ song song', body, 'a ⟂ d ; b ⟂ d ; a ≠ b ⇒ a ∥ b',
      'Giả thiết: hai đường phân biệt cùng vuông góc d. Cặp góc đồng vị đều là góc vuông; theo dấu hiệu đồng vị bằng nhau, kết luận a song song b. Quay cả hệ không thay đổi các điều kiện.');
  }
  function euclid(t) {
    const M = [185, 85], slope = mix(-0.5, 0.5, t), d = [1, slope];
    let body = line([40, 174], [380, 174]) + line([40, 85], [380, 85], C.blue);
    body += infinite(M, d, C.orange, '5 4') + circle(M) + label(M, 'M', -12, -15);
    body += text(381, 162, 'a') + text(381, 72, 'b');
    const parallel = Math.abs(slope) < 1e-9;
    return result('Qua M chỉ có một đường song song', body, parallel ? 'Đường thử trùng b' : 'b qua M ; b ∥ a',
      'M nằm ngoài a. Đường thử màu vàng quay quanh M; chỉ khi nằm ngang nó trùng b, đường duy nhất qua M song song a. Với độ nghiêng khác 0, đường thử kéo dài sẽ cắt a.');
  }

  function triangle(t, isRight = false) {
    return isRight ? [[80, 68], [80, 182], [mix(225, 340, t), 182]] :
      [[mix(127, 280, t), 62], [65, 182], [345, 182]];
  }
  function triangleBody(points) {
    return poly(points) + label(points[0], 'A') + label(points[1], 'B', -12, 20) + label(points[2], 'C', 12, 20);
  }
  function triangleSum(t, isRight = false) {
    const p = triangle(t, isRight), colors = [C.orange, C.blue, C.green];
    let body = triangleBody(p), start = PI;
    p.forEach((v, i) => {
      const a = angle(p[(i + 1) % 3], v, p[(i + 2) % 3], 23, colors[i]);
      body += a.body + arc([210, 220], 22, start, a.degrees * PI / 180, colors[i]);
      start += a.degrees * PI / 180;
    });
    if (isRight) body += right(p[1], p[0], p[2]);
    return result(isRight ? 'Tam giác vuông tại B' : 'Tổng ba góc trong tam giác', body,
      isRight ? '∠A + ∠C = 90°' : '∠A + ∠B + ∠C = 180°',
      'Các cung được tính từ vị trí đỉnh, không gán góc theo hình ước lệ. Ba cung màu ghép ở dưới thành góc bẹt; khi đỉnh thay đổi, tổng luôn bằng 180°.' + (isRight ? ' Góc B luôn vuông, hai góc còn lại phụ nhau.' : ''));
  }
  function congruent(t, mode = 'ccc') {
    const rightMode = mode.startsWith('right');
    const original = rightMode ? [[-53, 40], [53, 40], [-53, -55]] : [[-53, 40], [53, 40], [-18, -60]];
    const P = original.map(p => add(p, [112, 135]));
    const theta = (1 - t) * 0.35, dx = (1 - t) * 183;
    const Q = original.map(([x, y]) => [112 + dx + x * Math.cos(theta) - y * Math.sin(theta), 135 + x * Math.sin(theta) + y * Math.cos(theta)]);
    let body = poly(P, '#f8f5eb') + poly(Q, 'none', C.blue);
    [P, Q].forEach((p, k) => {
      const color = k ? C.blue : C.ink;
      if (mode === 'ccc') body += tick(p[0], p[1], 1, color) + tick(p[1], p[2], 2, color) + tick(p[2], p[0], 3, color);
      if (mode === 'sas') body += tick(p[0], p[1], 1, color) + tick(p[0], p[2], 2, color) + angle(p[1], p[0], p[2], 22, color).body;
      if (mode === 'asa') body += tick(p[0], p[1], 1, color) + angle(p[1], p[0], p[2], 22, color).body + angle(p[0], p[1], p[2], 22, color).body;
      if (rightMode) {
        body += right(p[0], p[1], p[2]);
        if (mode === 'right-hl' || mode === 'right-ha') body += tick(p[1], p[2], 1, color);
        if (mode === 'right-hl' || mode === 'right-ll' || mode === 'right-la') body += tick(p[0], p[1], 2, color);
        if (mode === 'right-ll') body += tick(p[0], p[2], 3, color);
        if (mode === 'right-ha' || mode === 'right-la') body += angle(p[0], p[1], p[2], 24, color).body;
      }
      if (t < 0.92 || !k) {
        const names = t >= 0.92 ? ['A/D', 'B/E', 'C/F'] : k ? ['D', 'E', 'F'] : ['A', 'B', 'C'];
        body += label(p[0], names[0], -7, 23) + label(p[1], names[1], 9, 23) + label(p[2], names[2], 0, -12);
      }
    });
    const names = { ccc: 'Cạnh – cạnh – cạnh', sas: 'Cạnh – góc – cạnh', asa: 'Góc – cạnh – góc',
      'right-hl': 'Cạnh huyền – cạnh góc vuông', 'right-ll': 'Hai cạnh góc vuông',
      'right-ha': 'Cạnh huyền – góc nhọn', 'right-la': 'Cạnh góc vuông – góc nhọn' };
    return result(names[mode], body, 'A ↔ D ; B ↔ E ; C ↔ F',
      'Tam giác DEF được quay và tịnh tiến cứng để chồng khít ABC: mọi cạnh và góc tương ứng thật sự bằng nhau, không co giãn hình. ' +
      (mode === 'sas' ? 'Góc đánh dấu xen giữa hai cạnh đánh dấu.' : mode === 'asa' ? 'Cạnh đánh dấu nằm giữa hai góc đánh dấu.' : rightMode ? 'Hai góc vuông là giả thiết chung; các dấu chỉ dữ kiện tương ứng của trường hợp này.' : 'Ba cặp cạnh tương ứng có cùng số dấu gạch.'));
  }
  function isosceles(t) {
    const A = [210, mix(52, 112, t)], B = [85, 186], D = [335, 186], M = mid(B, D);
    const a = angle(A, B, D), b = angle(B, D, A);
    let body = triangleBody([A, B, D]) + tick(A, B) + tick(A, D) + a.body + b.body;
    body += line(A, M, C.blue, '4 4') + right(M, B, A) + tick(B, M, 2) + tick(M, D, 2) + label(M, 'M', 0, 21);
    return result('Tam giác cân và trục đối xứng', body, `∠B = ∠C = ${num(a.degrees)}°`,
      'Đỉnh A di chuyển trên trung trực BC nên AB = AC. Hai góc đáy được tính từ hình luôn bằng nhau; AM vừa đi qua trung điểm vừa vuông góc đáy.');
  }
  function equilateral(t) {
    const theta = mix(-0.18, 0.18, t);
    const points = [-PI / 2, PI / 6, 5 * PI / 6].map(a => polar([210, 132], 85, a + theta));
    let body = triangleBody(points);
    points.forEach((p, i) => { body += tick(p, points[(i + 1) % 3]) + angle(points[(i + 1) % 3], p, points[(i + 2) % 3]).body; });
    return result('Tam giác đều', body, 'Ba cạnh bằng nhau ; ba góc 60°',
      'Ba đỉnh chia đường tròn thành ba phần bằng nhau. Quay cứng tam giác không thay đổi ba cạnh bằng nhau và ba góc 60°.');
  }
  function perpendicularBisector(t, movingEnds = false) {
    const theta = movingEnds ? mix(-0.23, 0.23, t) : 0, u = [Math.cos(theta), Math.sin(theta)], v = normal(u);
    const M = [210, 171], half = movingEnds ? mix(75, 110, t) : 100;
    const A = add(M, mul(u, -half)), B = add(M, mul(u, half));
    const P = add(M, mul(v, -mix(64, 117, t)));
    let body = line(A, B, C.ink) + infinite(M, v) + poly([P, A, B], 'none');
    body += tick(A, M, 2) + tick(M, B, 2) + tick(P, A) + tick(P, B) + right(M, B, P);
    body += circle(M) + circle(P) + label(A, 'A', -12, 20) + label(B, 'B', 12, 20) + label(M, 'M', -14, 20) + label(P, 'P', 0, -14);
    return result('Trung trực: vuông góc tại trung điểm', body, 'MA = MB ; PA = PB',
      movingEnds ? 'Khi hai đầu mút A, B thay đổi, M được tính lại là trung điểm, d vuông góc AB tại M và P phụ thuộc vào d. Quan hệ PA = PB được bảo toàn, không đặt điểm bằng mắt.' :
        'P chạy dọc trung trực AB, luôn cách đều A và B. Hai nửa đoạn AB bằng nhau; dấu vuông xác nhận trung trực đi qua trung điểm và vuông góc AB.');
  }
  function sideAngle(t) {
    const p = triangle(t), colors = [C.orange, C.blue, C.green];
    let body = triangleBody(p);
    const degrees = [], sides = [];
    p.forEach((v, i) => {
      const a = p[(i + 1) % 3], b = p[(i + 2) % 3], an = angle(a, v, b, 25, colors[i]);
      degrees.push(an.degrees);
      sides.push(dist(a, b) / 30);
      body += line(a, b, colors[i]) + an.body;
    });
    const order = [0, 1, 2].sort((a, b) => sides[a] - sides[b]);
    body += text(210, 216, degrees.map(a => `${num(a)}°`).join(' ; '), 15);
    const opposite = ['BC', 'CA', 'AB'];
    const separator = (a, b) => Math.abs(sides[a] - sides[b]) < 1e-8 ? ' = ' : ' < ';
    return result('Góc và cạnh đối diện cùng màu', body,
      opposite[order[0]] + separator(order[0], order[1]) + opposite[order[1]] + separator(order[1], order[2]) + opposite[order[2]],
      'Mỗi góc và cạnh đối diện có cùng màu. Các số đo dưới hình lần lượt là góc A, B, C; thứ tự cạnh cập nhật theo độ dài thật khi A di chuyển. Trong cùng tam giác, góc lớn hơn đối diện cạnh lớn hơn và ngược lại.');
  }
  function oblique(t) {
    const A = [150, 61], H = [150, 182], B = [mix(184, 350, t), 182];
    let body = line([40, 182], [380, 182], C.ink) + line(A, H) + line(A, B, C.orange) + right(H, B, A);
    body += circle(A) + circle(B) + label(A, 'A') + label(H, 'H', -10, 22) + label(B, 'B', 0, 22) + text(386, 173, 'd');
    body += text(99, 122, 'AH', 16, C.green) + text(270, 113, 'AB', 16, C.orange);
    return result('Đường vuông góc ngắn nhất', body, `AH = ${num(121 / 20)} ; AB = ${num(dist(A, B) / 20)}`,
      'B chạy trên d nhưng không trùng H: AH vuông góc d, AB là đường xiên. Các độ dài cùng một thang đo; AB luôn lớn hơn AH. Khoảng cách từ A đến d là AH.');
  }
  function inequality(t) {
    const b = 160, c = 130;
    const a = mix(80, 260, t), x = (c * c + a * a - b * b) / (2 * a);
    const h = Math.sqrt(c * c - x * x);
    // A fixed pair of side lengths closes over the whole strict interval sampled.
    const actualScale = 0.95, base = a * actualScale;
    const left = [210 - base / 2, 191], end = [210 + base / 2, 191];
    const A = [left[0] + x * actualScale, 191 - h * actualScale];
    let body = triangleBody([A, left, end]) + tick(A, left) + tick(A, end, 2);
    body += text(95, 217, 'b = 8', 15) + text(210, 217, `a = ${num(a / 20)}`, 15) + text(325, 217, 'c = 6,5', 15);
    return result('Hai cạnh cố định, cạnh thứ ba đổi', body, '|8 − 6,5| < a < 8 + 6,5',
      'Hai cạnh b = 8 và c = 6,5 giữ nguyên độ dài. Cạnh a thay đổi trong khoảng nghiêm ngặt; đỉnh tính bằng giao hai đường tròn nên tam giác luôn không suy biến. Hình được giữ cùng thang đo trong suốt chuyển động.');
  }
  function inequalityContrast(t) {
    const A = [80, 148], joint = polar(A, 105, -mix(65, 0, t) * PI / 180);
    const end = add(joint, [140, 0]);
    let body = line(A, joint) + line(joint, end, C.orange) + line(A, end, C.blue, '4 4');
    body += circle(A) + circle(joint) + circle(end) + label(A, 'B', -10, 22) + label(joint, 'A') + label(end, 'C', 10, 22);
    body += text(110, 204, '3') + text(278, 204, '4');
    const flat = t >= 1;
    return result('Cận bằng tổng: trường hợp loại', body, flat ? 'BC = 3 + 4 = 7 : không là tam giác' : `BC ≈ ${num(dist(A, end) / 35)} ; BC < 3 + 4`,
      flat ? 'Hai thanh dài 3 và 4 duỗi thẳng tạo đoạn dài 7: ba điểm thẳng hàng, không phải tam giác. Đây là tương phản suy biến có chủ ý.' :
        'Hai thanh cố định 3 và 4 dần duỗi thẳng. Khi còn góc không bẹt, cạnh nối hai đầu nhỏ hơn 7; tại điểm cuối bằng 7 thì không còn tam giác.');
  }

  function centersTriangle(t) {
    return [[mix(132, 242, t), 64], [75, 184], [345, 184]];
  }
  function centroid(t) {
    const p = centersTriangle(t), G = mul(add(add(p[0], p[1]), p[2]), 1 / 3);
    let body = triangleBody(p);
    p.forEach((v, i) => {
      const a = p[(i + 1) % 3], b = p[(i + 2) % 3], m = mid(a, b);
      body += line(v, m, [C.orange, C.blue, C.green][i]) + tick(a, m, i + 1) + tick(m, b, i + 1);
      if (!i) body += label(m, 'M', 0, 20);
    });
    body += circle(G) + label(G, 'G', 15, 4);
    return result('Ba trung tuyến đồng quy', body, 'AG = 2GM ; AG = 2AM/3',
      'Mỗi trung tuyến nối đỉnh với trung điểm cạnh đối diện. Đỉnh A di chuyển, ba trung điểm và trọng tâm G được tính lại; G luôn chia từng trung tuyến theo tỉ số 2 : 1 kể từ đỉnh.');
  }
  function incenter(t) {
    const p = centersTriangle(t), weights = p.map((v, i) => dist(p[(i + 1) % 3], p[(i + 2) % 3]));
    const total = weights.reduce((a, b) => a + b, 0);
    const I = p.reduce((sum, v, i) => add(sum, mul(v, weights[i] / total)), [0, 0]);
    const r = dist(I, foot(I, p[1], p[2]));
    let body = triangleBody(p) + circle(I, r, 'none', C.blue);
    p.forEach((v, i) => {
      const a = p[(i + 1) % 3], b = p[(i + 2) % 3];
      const m = mul(add(mul(a, dist(v, b)), mul(b, dist(v, a))), 1 / (dist(v, a) + dist(v, b)));
      const h = foot(I, a, b);
      body += line(v, m, C.blue) + line(I, h, C.orange) + right(h, a, I) + tick(I, h);
      body += angle(a, v, I, 18).body + angle(I, v, b, 24).body;
    });
    body += circle(I) + label(I, 'I', 13, -8);
    return result('Ba phân giác và đường tròn nội tiếp', body, 'Khoảng cách đến ba cạnh đều bằng r',
      'Ba phân giác trong gặp nhau tại I. Các chân vuông góc và đường tròn tiếp xúc ba cạnh được tính từ tam giác đang đổi; ba bán kính luôn bằng nhau. Không nhầm I với trọng tâm.');
  }
  function circumcenter(t) {
    const p = centersTriangle(t), [A, B, D] = p;
    const O = [mid(B, D)[0], 0];
    O[1] = ((A[0] ** 2 + A[1] ** 2 - B[0] ** 2 - B[1] ** 2) / 2 - O[0] * (A[0] - B[0])) / (A[1] - B[1]);
    const r = dist(O, A);
    // Similarity fit includes the whole circumcircle, not just the triangle.
    const scale = Math.min(1, 83 / r), map = v => add([210, 129], mul(sub(v, O), scale));
    const q = p.map(map), center = map(O);
    let body = circle(center, r * scale, 'none', C.blue) + triangleBody(q);
    q.forEach((v, i) => {
      const b = q[(i + 1) % 3], m = mid(v, b);
      body += infinite(m, normal(sub(b, v))) + tick(v, m, i + 1) + tick(m, b, i + 1);
      body += right(m, b, add(m, normal(sub(b, v)))) + line(center, v, C.orange) + tick(center, v, 4);
    });
    body += circle(center) + label(center, 'O', 13, -9);
    return result('Ba trung trực và đường tròn ngoại tiếp', body, 'OA = OB = OC',
      'Ba trung trực đều vuông góc tại trung điểm cạnh tương ứng. Chúng gặp ở O, tâm đường tròn qua cả ba đỉnh; bán kính tính chính xác từ hình đang đổi. Toàn hình được thu phóng đồng dạng để vòng tròn không vượt khung.');
  }
  function orthocenter(t) {
    const A = [mix(105, 270, t), 102], B = [105, 186], D = [315, 186], p = [A, B, D];
    const H = [A[0], 186 - (A[0] - B[0]) * (D[0] - A[0]) / (186 - A[1])];
    let body = triangleBody(p);
    p.forEach((v, i) => {
      const a = p[(i + 1) % 3], b = p[(i + 2) % 3], h = foot(v, a, b), color = [C.green, C.blue, C.orange][i];
      body += infinite(a, sub(b, a), C.blue) + infinite(v, normal(sub(b, a)), color, '');
      const markPoint = dist(v, h) > 1e-8 ? v : add(h, normal(sub(b, a)));
      body += right(h, a, markPoint);
    });
    body += circle(H) + label(H, 'H', -15, -9);
    const vertexCosines = p.map((v, i) => {
      const u = unit(sub(p[(i + 1) % 3], v)), w = unit(sub(p[(i + 2) % 3], v));
      return u[0] * w[0] + u[1] * w[1];
    });
    const rightTriangle = vertexCosines.some(cosine => Math.abs(cosine) <= 1e-8);
    const obtuse = vertexCosines.some(cosine => cosine < -1e-8);
    return result('Ba đường cao đồng quy', body, rightTriangle ? 'Tam giác vuông: H là đỉnh góc vuông' : obtuse ? 'Tam giác tù: H ở ngoài' : 'Tam giác nhọn: H ở trong',
      'A đổi vị trí từ tam giác vuông, qua tam giác nhọn đến tam giác tù. H là giao ba đường cao tính chính xác; các cạnh được kéo dài khi cần. Chân đường cao không nhất thiết nằm trên đoạn cạnh.');
  }

  function project(p, yaw, scale, origin = [210, 171]) {
    const elevation = 0.48, x = p[0] * Math.cos(yaw) + p[2] * Math.sin(yaw);
    const depth = -p[0] * Math.sin(yaw) + p[2] * Math.cos(yaw);
    return [origin[0] + scale * x, origin[1] + scale * (depth * Math.sin(elevation) - p[1] * Math.cos(elevation))];
  }
  function faces3d(faces, yaw, scale, origin, fills) {
    const depth = p => (-p[0] * Math.sin(yaw) + p[2] * Math.cos(yaw)) * Math.cos(0.48) + p[1] * Math.sin(0.48);
    return faces.map((face, i) => ({ face, i, depth: face.reduce((s, p) => s + depth(p), 0) / face.length }))
      .sort((a, b) => a.depth - b.depth)
      .map(({ face, i }) => poly(face.map(p => project(p, yaw, scale, origin)), fills ? fills[i] : [C.mint, '#f8f5eb', C.blue, C.orange][i % 4])).join('');
  }
  function prismFaces(base, h) {
    const bottom = base.map(([x, z]) => [x, 0, z]), top = base.map(([x, z]) => [x, h, z]);
    return [bottom, top, ...bottom.map((p, i) => [p, bottom[(i + 1) % base.length], top[(i + 1) % base.length], top[i]])];
  }
  function solid(t, kind = 'box', measure = false) {
    const cube = kind === 'cube', triangular = kind === 'triangle', trapezoid = kind === 'quadrilateral';
    const base = triangular ? [[-4 / 3, -1], [8 / 3, -1], [-4 / 3, 2]] :
      trapezoid ? [[-2, -1.5], [2, -1.5], [1, 1.5], [-1, 1.5]] :
        cube ? [[-1.5, -1.5], [1.5, -1.5], [1.5, 1.5], [-1.5, 1.5]] :
          [[-3, -2], [3, -2], [3, 2], [-3, 2]];
    const h = measure ? mix(2, 5, t) : cube ? 3 : triangular ? mix(4, 8, t) : mix(2, 3, t);
    const yaw = mix(-0.65, 0.65, t), scale = triangular ? 15 : 21;
    let body = faces3d(prismFaces(base, h), yaw, scale, [210, 189]);
    const edgeA = project([base[0][0], 0, base[0][1]], yaw, scale, [210, 189]);
    const edgeB = project([base[0][0], h, base[0][1]], yaw, scale, [210, 189]);
    body += line(edgeA, edgeB, C.ink) + label(mid(edgeA, edgeB), `h = ${num(h)}`, -39, 0);
    let footer, caption;
    if (measure) {
      const area = triangular ? 6 : 24, perimeter = triangular ? 12 : 20;
      footer = `V = ${num(area * h)} ; Sxq = ${num(perimeter * h)}`;
      caption = `Chiều cao thay đổi, đáy giữ nguyên. ${triangular ? 'Đáy vuông 3–4–5: diện tích 6, chu vi 12.' : 'Đáy chữ nhật 6 × 4: diện tích 24, chu vi 20.'} V = Sđáy × h; Sxq = Cđáy × h. Hình chiếu trực giao của khối 3D có cạnh bên thật sự vuông góc mặt phẳng đáy; không suy góc không gian từ góc hình chiếu.`;
    } else {
      footer = cube ? 'a = b = h = 3 ; V = 27' : triangular ? `V = ${num(6 * h)} ; Sxq = ${num(12 * h)}` :
        trapezoid ? `V = ${num(9 * h)} ; Sxq = ${num((6 + 2 * Math.sqrt(10)) * h)}` : `V = ${num(24 * h)} ; Sxq = ${num(20 * h)}`;
      caption = cube ? 'Lập phương quay: cả ba kích thước đều bằng 3, sáu mặt là hình vuông. Sxq = 4a², Stp = 6a² và V = a³.' :
        triangular ? `Đáy vuông 3–4–5 giữ nguyên, đáy trên dịch vuông góc đáy dưới: h tăng từ 4 đến 8. Hai đáy bằng nhau, song song; ba mặt bên chữ nhật. Có 6 đỉnh, 9 cạnh, 5 mặt; V = 6h = ${num(6 * h)}, Sxq = 12h = ${num(12 * h)}.` :
          trapezoid ? `Đáy hình thang có hai đáy 4 và 2, chiều cao đáy 3, hai cạnh bên √10. Đáy trên dịch vuông góc đáy dưới: h tăng từ 2 đến 3. Hai đáy bằng nhau, song song; bốn mặt bên chữ nhật. Có 8 đỉnh, 12 cạnh, 6 mặt; V = 9h, Sxq = (6 + 2√10)h. Chiều cao khối khác chiều cao hình thang đáy.` :
            `Đáy chữ nhật 6 × 4 giữ nguyên, đáy trên dịch vuông góc đáy dưới: h tăng từ 2 đến 3. Sáu mặt chữ nhật, tám đỉnh, mười hai cạnh; V = 24h = ${num(24 * h)}, Sxq = 20h = ${num(20 * h)}. Phép chiếu trực giao giữ cấu trúc 3D, không coi góc trên màn hình là góc không gian.`;
    }
    return result(cube ? 'Hình lập phương' : triangular ? 'Lăng trụ đứng tam giác' : trapezoid ? 'Lăng trụ đứng tứ giác' : 'Hình hộp chữ nhật', body, footer, caption);
  }
  function cubeFold(t) {
    const f = t * PI / 2, c = Math.cos(f), s = Math.sin(f);
    const faces = [
      [[-0.5, 0, -0.5], [0.5, 0, -0.5], [0.5, 0, 0.5], [-0.5, 0, 0.5]],
      [[-0.5, 0, -0.5], [-0.5 - c, s, -0.5], [-0.5 - c, s, 0.5], [-0.5, 0, 0.5]],
      [[0.5, 0, -0.5], [0.5 + c, s, -0.5], [0.5 + c, s, 0.5], [0.5, 0, 0.5]],
      [[-0.5, 0, -0.5], [0.5, 0, -0.5], [0.5, s, -0.5 - c], [-0.5, s, -0.5 - c]],
      [[-0.5, 0, 0.5], [0.5, 0, 0.5], [0.5, s, 0.5 + c], [-0.5, s, 0.5 + c]],
      [[0.5 + c, s, -0.5], [0.5 + c + Math.cos(2 * f), s + Math.sin(2 * f), -0.5],
        [0.5 + c + Math.cos(2 * f), s + Math.sin(2 * f), 0.5], [0.5 + c, s, 0.5]]
    ];
    const body = faces3d(faces, 0.4, 67, [182, 158], [C.mint, C.orange, C.blue, '#f8f5eb', C.mint, C.orange]);
    return result('Từ sáu hình vuông đến hộp quà', body, '6 mặt vuông ; Stp = 6a²',
      'Sáu mặt vuông quay cứng quanh cạnh ghép, từ một hình khai triển chữ thập hợp lệ đến lập phương kín. Mặt nắp gắn vào mặt bên nên có hai phép quay bản lề, không co giãn hay chồng mặt. Mép dán và hao hụt giấy chưa được tính.');
  }
  function prismFold(t) {
    // Three equal rectangles form an equilateral triangular sleeve by hinges.
    const h = 2.4, angle = t * 2 * PI / 3;
    const L = [-0.5 - Math.cos(angle), Math.sin(angle)], R = [0.5 + Math.cos(angle), Math.sin(angle)];
    const strip = [
      [[-0.5, 0, 0], [0.5, 0, 0], [0.5, h, 0], [-0.5, h, 0]],
      [[0.5, 0, 0], [R[0], 0, R[1]], [R[0], h, R[1]], [0.5, h, 0]],
      [[-0.5, 0, 0], [L[0], 0, L[1]], [L[0], h, L[1]], [-0.5, h, 0]]
    ];
    const body = faces3d(strip, 0.45, 57, [210, 207], [C.mint, C.blue, C.orange]);
    return result('Gấp dải ba mặt bên thành chân đế', body, '3 hình chữ nhật ; Sxq = Cđáy × h',
      'Ba mặt chữ nhật bằng nhau quay quanh cạnh chung thành một ống lăng trụ đứng tam giác đều. Ở cuối, hai mép tự do gặp nhau; hai đầu để mở như dải đỡ lịch. Đây là tiết diện đều minh họa; với đáy 5–5–6 và chiều dài 12, bìa ba mặt bên là (5 + 5 + 6) × 12 = 192 cm², chưa tính mép dán.');
  }
  function lateralArea(t, triangular = false) {
    const widths = triangular ? [3, 4, 5] : [6, 4, 6, 4], h = triangular ? 8 : 3;
    const scale = triangular ? 12 : 13, start = (420 - widths.reduce((a, b) => a + b, 0) * scale) / 2;
    let body = '', x = start;
    widths.forEach((w, i) => {
      body += rect(x, 78, w * scale, h * scale, [C.mint, C.blue, C.orange, '#f8f5eb'][i]);
      const highlight = clamp(t * widths.length - i);
      if (highlight > 0) body += rect(x, 78, w * scale * highlight, h * scale, C.orange);
      body += text(x + w * scale / 2, 64, String(w), 16) + text(x + w * scale / 2, 78 + h * scale / 2 + 5, `${w}h`, 15);
      x += w * scale;
    });
    body += text(start - 17, 104, 'h', 16) + text(210, 213, triangular ? 'Cđáy = 3 + 4 + 5 = 12' : 'Cđáy = 6 + 4 + 6 + 4 = 20', 16);
    return result('Dải mặt bên trải trên mặt phẳng', body, triangular ? 'h = 8 ; Sxq = 12 × 8 = 96' : 'h = 3 ; Sxq = 20 × 3 = 60',
      'Các mặt bên được tô lần lượt như cộng diện tích những hình chữ nhật. Dải có chiều dài bằng chu vi đáy, chiều rộng là chiều cao khối; Sxq = Cđáy × h. Thể tích dùng diện tích đáy, không dùng chu vi đáy. Các kích thước dải cùng thang đo.');
  }
  function yearBox(t) {
    const h = 4, base = [[-5, -7.5], [5, -7.5], [5, 7.5], [-5, 7.5]];
    const body = faces3d(prismFaces(base, h), mix(-0.45, 0.45, t), 12, [210, 150]) + text(210, 216, 'a = 10 cm ; b = 15 cm ; h = 4 cm', 15);
    return result('Ôn cuối năm: phần hình khối', body, 'V = 10 × 15 × 4 = 600 cm³',
      'Chỉ minh họa phần hình học của bài ôn hỗn hợp: đáy chữ nhật có hai cạnh tỉ lệ 2 : 3 và tổng 25 cm, nên a = 10, b = 15; chiều cao 4 cm. Hộp quay với đúng kích thước 3D. V = Sđáy × h và Sxq = Cđáy × h, các chiều phải cùng đơn vị.');
  }

  const S = {
    angles: [crossing, bisector],
    parallel: [t => parallels(t), t => parallels(t, 'corresponding'), perpendicularParallel],
    euclid: [euclid, t => parallels(t), t => parallels(t, 'same')],
    proof: [perpendicularParallel, t => bisector(t, true)],
    sum: [triangleSum, t => triangleSum(t, true)],
    ccc: [t => congruent(t, 'ccc')],
    criteria: [t => congruent(t, 'sas'), t => congruent(t, 'asa')],
    right: [t => congruent(t, 'right-hl'), t => congruent(t, 'right-ll'), t => congruent(t, 'right-la'), t => congruent(t, 'right-ha')],
    isosceles: [isosceles, equilateral, perpendicularBisector],
    centers: [centroid, incenter],
    perpendicularCenters: [circumcenter, orthocenter],
    box: [t => solid(t, 'box'), t => solid(t, 'cube'), cubeFold],
    prism: [t => solid(t, 'triangle'), t => solid(t, 'quadrilateral')],
    boxMeasure: [t => solid(t, 'box', true), lateralArea, t => solid(t, 'cube')],
    prismMeasure: [t => solid(t, 'triangle', true), t => lateralArea(t, true)]
  };
  const registry = {
    'g7-v1-b8': spec('Góc đặc biệt và tia phân giác', S.angles, 'Tiến trình: góc và phân giác'),
    'g7-v1-b9': spec('Dấu hiệu nhận biết song song', S.parallel),
    'g7-v1-c3-review-50': spec('Ôn góc và dấu hiệu song song', [crossing, t => parallels(t), t => parallels(t, 'corresponding')]),
    'g7-v1-b10': spec('Tiên đề Euclid và tính chất song song', S.euclid),
    'g7-v1-b11': spec('Giả thiết, căn cứ và kết luận', S.proof),
    'g7-v1-c3-review-58': spec('Tính chất song song và chứng minh', [t => parallels(t, 'same'), perpendicularParallel, t => bisector(t, true)]),
    'g7-v1-c3-review-59': spec('Từ dấu hiệu đến tính chất song song', [t => parallels(t), t => parallels(t, 'corresponding'), t => parallels(t, 'same')]),

    'g7-v1-b12': spec('Tổng góc tam giác và tam giác vuông', S.sum, 'Tiến trình thay đổi tam giác'),
    'g7-v1-b13': spec('Tam giác bằng nhau theo c.c.c', S.ccc, 'Mức chồng khít hai tam giác'),
    'g7-v1-c4-review-68': spec('Tổng góc và bằng nhau theo c.c.c', [...S.sum, ...S.ccc]),
    'g7-v1-b14': spec('Bằng nhau theo c.g.c và g.c.g', S.criteria, 'Tiến trình chồng khít theo hai trường hợp'),
    'g7-v1-c4-review-74': spec('Ghép đúng cạnh, góc và đỉnh tương ứng', S.criteria),
    'g7-v1-b15': spec('Các trường hợp bằng nhau của tam giác vuông', S.right, 'Tiến trình các trường hợp tam giác vuông'),
    'g7-v1-b16': spec('Tam giác cân và trung trực', S.isosceles, 'Tiến trình: cân, đều và trung trực'),
    'g7-v1-c4-review-85': spec('Tam giác vuông, cân và trục đối xứng', [S.right[0], S.right[2], isosceles, perpendicularBisector]),
    'g7-v1-c4-review-87': spec('Kết hợp tổng góc, bằng nhau và tam giác cân', [...S.sum, ...S.criteria, isosceles]),

    'g7-v2-b31': spec('Quan hệ góc và cạnh đối diện', [sideAngle], 'Vị trí đỉnh A'),
    'g7-v2-b32': spec('Đường vuông góc và đường xiên', [oblique], 'Vị trí B trên đường thẳng'),
    'g7-v2-b33': spec('Bất đẳng thức tam giác', [inequality, inequalityContrast], 'Tiến trình khép và duỗi hai thanh'),
    'g7-v2-c9-review-70': spec('Ôn góc, cạnh, vuông góc và bất đẳng thức', [sideAngle, oblique, inequality, inequalityContrast]),
    'g7-v2-b34': spec('Trọng tâm và giao ba phân giác', S.centers, 'Tiến trình hai tâm của tam giác'),
    'g7-v2-b35': spec('Tâm ngoại tiếp và trực tâm', S.perpendicularCenters, 'Tiến trình trung trực và đường cao'),
    'g7-v2-c9-review-82': spec('Phân biệt bốn điểm đồng quy', [...S.centers, ...S.perpendicularCenters]),
    'g7-v2-c9-review-84': spec('Các yếu tố và đường đặc biệt trong tam giác', [sideAngle, inequality, centroid, incenter, circumcenter, orthocenter]),

    'g7-v2-b36': spec('Hộp chữ nhật và lập phương', S.box, 'Tiến trình quay khối và gấp hộp'),
    'g7-v2-c10-review-92': spec('Diện tích và thể tích hộp', S.boxMeasure),
    'g7-v2-b37': spec('Lăng trụ đứng tam giác và tứ giác', S.prism, 'Tiến trình tăng chiều cao hai loại lăng trụ'),
    'g7-v2-c10-review-100': spec('Diện tích và thể tích lăng trụ đứng', S.prismMeasure),
    'g7-v2-c10-review-102': spec('Công thức chung cho các lăng trụ đứng', [S.boxMeasure[0], S.prismMeasure[0], lateralArea, t => lateralArea(t, true)]),

    'g7-v1-activities-activity-110': spec('Vẽ hình đơn giản với phần mềm GeoGebra', [t => perpendicularBisector(t, true), bisector, S.ccc[0]], 'Tiến trình dựng các đối tượng phụ thuộc'),
    'g7-v2-activities-activity-108': spec('Hộp quà và chân đế lịch để bàn của em', [cubeFold, prismFold], 'Tiến trình gấp các mặt quanh cạnh ghép'),
    'g7-v2-year-review-review-110': spec('Ôn cuối năm: riêng phần hình học', [triangleSum, isosceles, S.ccc[0], incenter, circumcenter, yearBox])
  };
  window.GeometryDefinitions.register(7, registry);
})();
