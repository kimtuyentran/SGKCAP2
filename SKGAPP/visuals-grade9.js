(function () {
  'use strict';
  window.MATH_VISUAL_GRADES = window.MATH_VISUAL_GRADES || {};
  const green = '#16766a', pale = '#dceee3', gold = '#e4ac62', blue = '#829ebe', ink = '#213c44';
  const escape = value => String(value).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
  const text = (x, y, value, size = 16, color = ink, anchor = 'middle') =>
    window.MathFormat.svgText(x, y, value, size, color, anchor);
  const line = (x1, y1, x2, y2, color = green, dash = '') =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="2"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  const rect = (x, y, w, h, fill = pale, stroke = green) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
  const circle = (x, y, r, fill = 'none', stroke = green) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
  const dot = (x, y, label, dx = 0, dy = -12) => circle(x, y, 3, green) + (label ? text(x + dx, y + dy, label, 14) : '');
  const path = (d, fill = 'none', stroke = green) =>
    `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
  const poly = (points, fill = pale, stroke = green) =>
    `<polygon points="${points.map(p => p.join(',')).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
  const right = (x, y, sx = 1, sy = -1) =>
    path(`M ${x + 10 * sx} ${y} L ${x + 10 * sx} ${y + 10 * sy} L ${x} ${y + 10 * sy}`);
  const panel = (title, body, caption) => ({ title, body, caption });
  const svg = (body, label) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 210" role="img" aria-label="${escape(label)}">${body}</svg>`;

  function graph(fn, label, config = {}) {
    const { xmin = -3, xmax = 3, ymin = -1, ymax = 5, points = [], second, secondLabel } = config;
    const X = x => 45 + (x - xmin) * 270 / (xmax - xmin);
    const Y = y => 175 - (y - ymin) * 145 / (ymax - ymin);
    const ox = X(0), oy = Y(0);
    let body = '';
    for (let x = Math.ceil(xmin); x <= xmax; x++) {
      body += line(X(x), 30, X(x), 175, pale);
      if (x !== 0) body += text(X(x), Math.min(193, oy + 19), String(x), 14);
    }
    const yTickStep = Math.max(1, Math.ceil((ymax - ymin) / 7));
    for (let y = Math.ceil(ymin); y <= ymax; y++) {
      body += line(45, Y(y), 315, Y(y), pale);
      if (y !== 0 && (y % yTickStep === 0 || y === ymin || y === ymax)) body += text(ox - 9, Y(y) + 5, String(y), 14, ink, 'end');
    }
    body += line(35, oy, 329, oy, ink) + line(ox, 187, ox, 20, ink);
    body += text(338, oy + 5, 'x', 14) + text(ox - 14, 17, 'y', 14) + text(ox + 12, oy + 19, '0', 14);
    function curve(f, color) {
      let d = '', drawing = false;
      for (let i = 0; i <= 240; i++) {
        const x = xmin + i * (xmax - xmin) / 240, y = f(x);
        if (!Number.isFinite(y) || y < ymin || y > ymax) { drawing = false; continue; }
        d += `${drawing ? ' L' : ' M'} ${X(x).toFixed(2)} ${Y(y).toFixed(2)}`;
        drawing = true;
      }
      return path(d, 'none', color);
    }
    body += curve(fn, green);
    if (second) body += curve(second, gold);
    body += text(315, 15, label, 14, green, 'end');
    if (secondLabel) body += text(180, 207, secondLabel, 14, ink);
    for (const [x, y, name, dx = 12, dy = -12] of points) body += dot(X(x), Y(y), name, dx, dy);
    return body;
  }
  function numberLine(bound = 3, toRight = true, closed = true) {
    const X = x => 50 + (x + 4) * 30, y = 105;
    let b = line(35, y, 330, y, ink);
    for (let i = -4; i <= 5; i++) b += line(X(i), y - 5, X(i), y + 5, ink) + text(X(i), 132, String(i), 14);
    const bx = X(bound), end = toRight ? 330 : 35;
    b += line(bx, y, end, y, green) + line(bx, y + 3, end, y + 3, green);
    b += path(toRight ? 'M 321 96 L 330 106 L 321 116' : 'M 44 96 L 35 106 L 44 116');
    b += circle(bx, y, 6, closed ? green : '#ffffff');
    b += text(180, 40, `x ${toRight ? (closed ? '≥' : '>') : (closed ? '≤' : '<')} ${bound}`, 20);
    b += text(180, 177, closed ? 'Đầu mút được nhận' : 'Đầu mút không được nhận', 16);
    return b;
  }
  function square(side, area, cells = 0) {
    let b = rect(120, 38, 120, 120);
    if (cells) for (let i = 1; i < cells; i++) {
      b += line(120 + i * 120 / cells, 38, 120 + i * 120 / cells, 158, blue);
      b += line(120, 38 + i * 120 / cells, 240, 38 + i * 120 / cells, blue);
    }
    b += text(180, 102, `S = ${area}`, 20) + text(180, 185, `cạnh = ${side}`, 18);
    return b;
  }
  function triangle(mode = 'trig') {
    let b = poly([[65, 155], [225, 155], [225, 35]]) + right(225, 155, -1, -1);
    b += text(57, 172, 'A', 14) + text(238, 173, 'B', 14) + text(238, 49, 'C', 14);
    b += path('M 105 155 A 40 40 0 0 0 97 131', 'none', gold) + text(111, 141, 'α', 16);
    if (mode === 'trig') {
      b += text(145, 180, 'kề = 8', 16) + text(254, 89, 'đối', 16);
      b += text(143, 78, 'huyền = 10', 16) + text(254, 114, '6', 16);
      b += text(180, 24, 'sin α = 6/10; tan α = 6/8', 16);
    } else {
      b += text(145, 180, 'khoảng ngang d', 16) + text(247, 108, 'h', 18);
      b += text(180, 24, 'h = d × tan α', 18);
    }
    return b;
  }
  function circleScene(mode) {
    let b = circle(175, 102, 67) + dot(175, 102, 'O', -17, -8);
    if (mode === 'points') {
      b += line(175, 102, 242, 102) + text(209, 92, 'R', 16);
      b += dot(145, 84, 'M') + dot(262, 75, 'N', 12) + dot(175, 35, 'A', 0, -9);
      b += text(180, 196, 'OM < R; OA = R; ON > R', 16);
    } else if (mode === 'diameter') {
      b += line(108, 102, 242, 102) + dot(108, 102, 'A', -12, 5) + dot(242, 102, 'B', 12, 5);
      b += line(175, 28, 175, 174, blue, '4 4') + text(180, 196, 'AB = 2R; trục qua O', 16);
    } else if (mode === 'arc' || mode === 'inscribed') {
      const A = [127.62, 149.38], B = [222.38, 149.38], C = [175, 35];
      b += path(`M ${A[0]} ${A[1]} A 67 67 0 0 0 ${B[0]} ${B[1]}`, 'none', gold);
      b += line(175, 102, ...A) + line(175, 102, ...B);
      if (mode === 'arc') b += line(...A, ...B, blue);
      b += text(175, 133, '90°', 16) + dot(...A, 'A', -12, 15) + dot(...B, 'B', 12, 15);
      if (mode === 'inscribed') {
        b += line(...C, ...A, blue) + line(...C, ...B, blue) + dot(...C, 'C', 0, -10);
        b += text(198, 72, '45°', 16, ink);
      }
      b += text(180, 196, mode === 'arc' ? 'Cung nhỏ AB = 90°; dây AB' : 'Cùng cung AB: góc C = góc O/2', 16);
    } else if (mode === 'semicircle') {
      b += line(108, 102, 242, 102) + line(108, 102, 175, 35, blue) + line(175, 35, 242, 102, blue);
      b += path('M 167.93 42.07 L 175 49.14 L 182.07 42.07');
      b += dot(108, 102, 'A', -12, 5) + dot(242, 102, 'B', 12, 5) + dot(175, 35, 'C', 0, -10);
      b += text(180, 196, 'AB là đường kính ⇒ ∠ACB = 90°', 16);
    }
    return b;
  }
  function sector() {
    let b = circle(160, 105, 65);
    b += path('M 160 105 L 225 105 A 65 65 0 0 0 192.5 48.71 Z', pale);
    b += line(160, 105, 225, 105) + line(160, 105, 192.5, 48.71);
    b += text(188, 91, '60°', 16) + text(210, 127, 'R = 9', 16);
    b += text(180, 188, 'l = 3π; S = 27π/2', 18);
    return b;
  }
  function annulus() {
    return circle(180, 102, 70, pale) + circle(180, 102, 40, '#ffffff') +
      line(180, 102, 250, 102) + line(180, 102, 180, 62, gold) +
      text(222, 124, 'R = 7', 16) + text(160, 82, 'r = 4', 16) +
      text(180, 195, 'S = π(7² − 4²) = 33π', 18);
  }
  function tangent(two = false) {
    if (two) {
      // P(300,105), O(120,105), R=60; tangent points have x=140.
      const ay = 105 - Math.sqrt(3200), by = 105 + Math.sqrt(3200);
      let b = circle(120, 105, 60) + line(120, 105, 300, 105, blue, '5 4');
      b += line(300, 105, 140, ay) + line(300, 105, 140, by);
      b += line(120, 105, 140, ay, gold) + line(120, 105, 140, by, gold);
      b += dot(120, 105, 'O', -10, 17) + dot(300, 105, 'P', 12, 5);
      b += dot(140, ay, 'A', 0, -10) + dot(140, by, 'B', 0, 18);
      return b + text(180, 197, 'PA = PB; OA ⟂ PA; OB ⟂ PB', 16);
    }
    return circle(155, 105, 60) + line(215, 30, 215, 179, gold) + line(155, 105, 215, 105) +
      right(215, 105, -1, -1) + dot(155, 105, 'O', -10, 17) + dot(215, 105, 'A', 15, 5) +
      text(180, 197, 'd = R ⇒ một tiếp điểm A', 17);
  }
  function twoCircles(mode) {
    const x1 = 125, y = 100, r1 = 60, r2 = 40, distance = mode === 'cut' ? 75 : mode === 'outside' ? 120 : 20;
    let b = circle(x1, y, r1) + circle(x1 + distance, y, r2, 'none', gold);
    b += line(x1, y, x1 + distance, y, blue, '4 4');
    b += dot(x1, y, 'O', -12, 18) + dot(x1 + distance, y, 'I', 12, 18);
    b += text(180, 25, mode === 'cut' ? 'R = 6; r = 4; d = 7,5' : mode === 'outside' ? 'R = 6; r = 4; d = 12' : 'R = 6; r = 4; d = 2', 16);
    if (mode === 'cut') {
      const dx = (r1 * r1 - r2 * r2 + distance * distance) / (2 * distance);
      const dy = Math.sqrt(r1 * r1 - dx * dx);
      b += dot(x1 + dx, y - dy, 'A') + dot(x1 + dx, y + dy, 'B', 0, 18);
    }
    return b + text(180, 195, mode === 'cut' ? '|R − r| < d < R + r' : mode === 'outside' ? 'd > R + r: không giao nhau' : 'd = R − r > 0: tiếp xúc trong', 16);
  }
  function bars(relative = false, grouped = false) {
    let b = line(50, 165, 310, 165, ink) + line(50, 165, 50, 30, ink);
    const values = grouped ? [3, 6, 3] : [2, 4, 2];
    const labels = grouped ? ['[0;10)', '[10;20)', '[20;30)'] : ['A', 'B', 'C'];
    const scale = grouped ? 18 : 27;
    for (let i = 0; i < 3; i++) {
      const x = grouped ? 65 + i * 75 : 77 + i * 80, w = grouped ? 75 : 48, h = values[i] * scale;
      b += rect(x, 165 - h, w, h, [pale, gold, blue][i]);
      b += text(x + w / 2, 155 - h, relative ? ['25%', '50%', '25%'][i] : String(values[i]), 16);
      b += text(x + w / 2, 190, labels[i], 14);
    }
    for (let i = 0; i <= (grouped ? 6 : 4); i += grouped ? 2 : 1) {
      b += line(46, 165 - i * scale, 50, 165 - i * scale, ink);
      b += text(40, 170 - i * scale, relative ? `${i * 12.5}%` : String(i), 14, ink, 'end');
    }
    b += text(175, 18, relative ? 'Tần số tương đối; N = 8' : grouped ? 'Tần số nhóm; N = 12' : 'Tần số; N = 8', 16);
    return b;
  }
  function pie() {
    let b = circle(115, 105, 65, pale);
    b += path('M 115 105 L 115 40 A 65 65 0 0 1 115 170 Z', gold);
    b += path('M 115 105 L 115 170 A 65 65 0 0 1 50 105 Z', blue);
    b += line(115, 105, 115, 40) + line(115, 105, 50, 105);
    b += text(145, 109, '50%', 16) + text(84, 82, '25%', 14) + text(84, 140, '25%', 14);
    for (const [i, label, color] of [[0, 'A: 25% = 90°', pale], [1, 'B: 50% = 180°', gold], [2, 'C: 25% = 90°', blue]]) {
      b += rect(198, 57 + i * 38, 14, 14, color) + text(220, 69 + i * 38, label, 14, ink, 'start');
    }
    return b + text(180, 196, 'Tổng góc quạt = 360°', 16);
  }
  function frequencyLine() {
    let b = line(60, 160, 300, 160, ink) + line(60, 160, 60, 35, ink);
    const pts = [[100, 110], [180, 60], [260, 110]];
    b += path('M 100 110 L 180 60 L 260 110');
    for (let i = 0; i < pts.length; i++) {
      b += dot(...pts[i], String([2, 4, 2][i])) + text(pts[i][0], 184, ['A', 'B', 'C'][i], 16);
    }
    for (const n of [0, 2, 4]) b += text(45, 165 - n * 25, String(n), 14) + line(55, 160 - n * 25, 60, 160 - n * 25, ink);
    return b + text(180, 22, 'Biểu đồ đoạn thẳng: 2, 4, 2', 16);
  }
  function sampleTree() {
    let b = dot(45, 105, 'Bắt đầu', 10, -20);
    const endpoints = [[295, 32, 'NN'], [295, 77, 'NS'], [295, 133, 'SN'], [295, 178, 'SS']];
    for (const [y, label] of [[57, 'N'], [153, 'S']]) {
      b += line(45, 105, 150, y) + dot(150, y, label, 0, -11);
    }
    for (let i = 0; i < 4; i++) {
      const [x, y, label] = endpoints[i];
      b += line(150, i < 2 ? 57 : 153, x, y, i === 0 ? gold : green) + dot(x, y, label, 23, 5);
    }
    return b + text(180, 207, 'Hai lần: 4 kết quả theo thứ tự', 16);
  }
  function die(chosen = [2, 4, 6]) {
    let b = '';
    const pips = [
      [[0, 0]], [[-12, -12], [12, 12]], [[-12, -12], [0, 0], [12, 12]],
      [[-12, -12], [12, -12], [-12, 12], [12, 12]],
      [[-12, -12], [12, -12], [0, 0], [-12, 12], [12, 12]],
      [[-12, -15], [12, -15], [-12, 0], [12, 0], [-12, 15], [12, 15]]
    ];
    for (let n = 1; n <= 6; n++) {
      const x = 73 + ((n - 1) % 3) * 106, y = n <= 3 ? 65 : 142;
      b += rect(x - 27, y - 27, 54, 54, chosen.includes(n) ? gold : pale);
      for (const [dx, dy] of pips[n - 1]) b += circle(x + dx, y + dy, 3, ink, ink);
      b += text(x, y + 43, String(n), 14);
    }
    return b + text(180, 27, `Thuận lợi: ${chosen.join(', ')}; P = ${chosen.length}/6`, 16);
  }
  function incircle(exterior = false) {
    // Equilateral triangle, center (180,110), R=80 and r=40.
    const A = [180, 30], B = [110.72, 150], C = [249.28, 150];
    let b = exterior ? circle(180, 110, 80, 'none', blue) : circle(180, 110, 40, 'none', gold);
    b += poly([A, B, C], 'none') + dot(180, 110, exterior ? 'O' : 'I', -12, 5);
    if (exterior) {
      b += line(180, 110, 180, 30, blue) + text(202, 72, 'R', 18);
      b += line(180, 20, 180, 185, gold, '4 4');
      b += right(180, 150, 1, -1);
    } else {
      b += line(...A, 180, 150, blue, '4 4');
      b += line(...B, 214.64, 90, blue, '4 4');
      b += line(180, 110, 180, 150, gold) + right(180, 150, 1, -1);
      b += text(195, 137, 'r', 16);
    }
    return b + text(180, 207, exterior ? 'Trung trực → tâm ngoại tiếp' : 'Phân giác → tâm nội tiếp', 16);
  }
  function cyclic() {
    // Four points on the circle: (-60,-45), (60,-45), (60,45), (-60,45).
    const pts = [[120, 55], [240, 55], [240, 145], [120, 145]];
    let b = circle(180, 100, 75, 'none', blue) + poly(pts, 'none');
    for (let i = 0; i < pts.length; i++) b += dot(...pts[i], ['A', 'B', 'C', 'D'][i], i === 0 || i === 3 ? -15 : 15, i < 2 ? -9 : 17);
    for (const [x, y, sx, sy] of [[120, 55, 1, 1], [240, 55, -1, 1], [240, 145, -1, -1], [120, 145, 1, -1]]) b += right(x, y, sx, sy);
    return b + text(180, 194, '∠A + ∠C = 90° + 90° = 180°', 16);
  }
  function obliqueCyclic() {
    const angles = [-150, -35, 45, 140], center = [180, 100], r = 73;
    const pts = angles.map(a => [center[0] + r * Math.cos(a * Math.PI / 180), center[1] + r * Math.sin(a * Math.PI / 180)]);
    let b = circle(...center, r, 'none', blue) + poly(pts, 'none');
    for (let i = 0; i < 4; i++) b += dot(...pts[i], ['A', 'B', 'C', 'D'][i], pts[i][0] < 180 ? -14 : 14, pts[i][1] < 100 ? -10 : 18);
    // Consecutive arcs: 115°, 80°, 95°, 70°. A sees arc BCD=175°.
    b += text(133, 87, '87,5°', 14) + text(208, 138, '92,5°', 14);
    return b + text(180, 197, 'Góc đối: 87,5° + 92,5° = 180°', 16);
  }
  function polygon(n = 6, rotation = false) {
    const x = 180, y = 103, r = 70;
    const pts = Array.from({ length: n }, (_, i) => [x + r * Math.cos(-Math.PI / 2 + i * 2 * Math.PI / n), y + r * Math.sin(-Math.PI / 2 + i * 2 * Math.PI / n)]);
    let b = circle(x, y, r, 'none', blue) + poly(pts, pale);
    b += line(x, y, ...pts[0], gold) + line(x, y, ...pts[1], gold) + dot(x, y, 'O', -12, 16);
    b += text(207, 80, `${360 / n}°`, 16);
    if (rotation) {
      b += path('M 180 19 A 84 84 0 0 1 239.40 43.60', 'none', gold);
      b += path('M 229 42 L 239.4 43.6 L 238 33', 'none', gold);
      b += text(283, 54, 'Quay', 16);
    }
    return b + text(180, 198, rotation ? 'Bát giác: quay 45° trùng chính nó' : 'Lục giác: góc trong 120°', 16);
  }
  function cylinder() {
    let b = rect(115, 55, 130, 105);
    b += `<ellipse cx="180" cy="55" rx="65" ry="20" fill="${pale}" stroke="${green}" stroke-width="2"/>`;
    b += `<ellipse cx="180" cy="160" rx="65" ry="20" fill="none" stroke="${green}" stroke-width="2"/>`;
    b += line(180, 55, 245, 55, gold) + text(210, 45, 'r', 18);
    b += line(180, 55, 180, 160, blue, '4 4') + text(196, 109, 'h', 18);
    b += line(273, 55, 273, 160, ink) + line(267, 55, 279, 55, ink) + line(267, 160, 279, 160, ink);
    return b + text(180, 202, 'Trụ: V = πr²h', 18);
  }
  function cone() {
    let b = path('M 115 161 L 180 30 L 245 161', pale);
    b += `<ellipse cx="180" cy="161" rx="65" ry="18" fill="${pale}" stroke="${green}" stroke-width="2"/>`;
    b += line(180, 30, 180, 161, blue, '4 4') + line(180, 161, 245, 161, gold);
    b += right(180, 161, 1, -1) + text(165, 105, 'h', 18) + text(224, 96, 'l', 18) + text(213, 154, 'r', 18);
    return b + text(180, 202, 'Nón: l² = r² + h²; V = πr²h/3', 16);
  }
  function sphere(section = false) {
    let b = circle(180, 99, 70, pale);
    b += `<ellipse cx="180" cy="99" rx="70" ry="20" fill="none" stroke="${blue}" stroke-width="2" stroke-dasharray="5 4"/>`;
    b += line(180, 99, 250, 99, gold) + dot(180, 99, 'O', -10, -10) + text(214, 89, 'R', 18);
    if (section) {
      b = circle(180, 99, 70, pale) + line(110, 99, 250, 99, gold) + line(180, 99, 250, 99);
      b += dot(180, 99, 'O', 0, -12) + text(216, 120, 'R', 18);
      b += text(180, 24, 'Mặt phẳng qua tâm', 16);
      b += text(180, 197, 'Thiết diện là hình tròn: S = πR²', 16);
    } else b += text(180, 195, 'S = 4πR²; V = 4πR³/3', 18);
    return b;
  }
  function balance() {
    let b = line(70, 73, 290, 73, ink) + poly([[180, 82], [163, 147], [197, 147]], pale);
    b += line(80, 73, 80, 110, ink) + line(280, 73, 280, 110, ink);
    b += path('M 40 110 Q 80 146 120 110', 'none', green) + path('M 240 110 Q 280 146 320 110', 'none', green);
    b += rect(51, 89, 25, 22, pale) + rect(81, 89, 25, 22, pale) + text(64, 105, 'x', 16) + text(94, 105, 'x', 16);
    b += circle(278, 93, 15, gold, gold) + text(278, 99, '6', 16);
    return b + text(180, 30, '2x = 6', 20) + text(180, 194, 'Chia hai vế cho 2 ⇒ x = 3', 18);
  }
  function productZeros() {
    const X = x => 180 + x * 25;
    let b = line(45, 110, 315, 110, ink);
    for (let i = -5; i <= 5; i++) b += line(X(i), 105, X(i), 115, ink) + text(X(i), 137, String(i), 14);
    b += circle(X(-4), 110, 6, gold, gold) + circle(X(3), 110, 6, green);
    b += text(180, 28, '(2x − 6)(x + 4) = 0', 18);
    b += text(87, 76, 'x + 4 = 0', 16) + text(265, 76, '2x − 6 = 0', 16);
    return b + text(180, 184, 'Nghiệm là −4 hoặc 3', 18);
  }
  function inequalityScale() {
    let b = line(55, 65, 305, 65, ink) + line(55, 145, 305, 145, ink);
    b += circle(110, 65, 6, green) + circle(230, 65, 6, gold, gold);
    b += text(110, 48, '2', 18) + text(230, 48, '5', 18);
    b += circle(230, 145, 6, green) + circle(110, 145, 6, gold, gold);
    b += text(110, 172, '−5', 18) + text(230, 172, '−2', 18);
    b += line(110, 72, 230, 138, blue, '4 4') + line(230, 72, 110, 138, blue, '4 4');
    return b + text(180, 25, '2 < 5', 18) + text(180, 112, '× (−1)', 16) + text(180, 200, '−2 > −5 : đảo chiều', 18);
  }
  function cube() {
    const a = [[105, 77], [215, 77], [215, 167], [105, 167]];
    let b = poly(a) + poly([[105, 77], [145, 42], [255, 42], [215, 77]], gold);
    b += poly([[215, 77], [255, 42], [255, 132], [215, 167]], blue);
    b += text(160, 127, 'V = 216', 18) + text(165, 192, 'cạnh = ∛216 = 6', 18);
    return b;
  }
  function vieteTiles() {
    // Area model x² + 9x + 20 = (x + 4)(x + 5).
    let b = rect(84, 35, 100, 100) + rect(184, 35, 40, 100, gold) +
      rect(84, 135, 100, 50, blue) + rect(184, 135, 40, 50, pale);
    b += text(134, 88, 'x²', 20) + text(204, 88, '4x', 20) + text(134, 167, '5x', 20) + text(204, 167, '20', 20);
    b += text(134, 24, 'x', 16) + text(204, 24, '4', 16) + text(68, 88, 'x', 16) + text(68, 167, '5', 16);
    return b + text(180, 207, '4 + 5 = 9; 4 × 5 = 20', 16);
  }
  function rectangleModel() {
    let b = rect(80, 35, 200, 125);
    b += line(205, 35, 205, 160, gold) + text(142, 105, 'x²', 22) + text(243, 105, '3x', 22);
    b += text(62, 103, 'x', 18) + text(142, 24, 'x', 18) + text(243, 24, '3', 18);
    return b + text(180, 178, 'x(x + 3) = 40; x > 0', 18) + text(180, 204, 'Rộng 5; dài 8', 16);
  }
  function ticketModel() {
    let b = '';
    for (let i = 0; i < 14; i++) {
      const x = 42 + (i % 7) * 40, y = i < 7 ? 63 : 113;
      b += rect(x, y, 29, 32, i < 8 ? pale : gold);
      b += circle(x + 14.5, y + 9, 4, ink, ink) + line(x + 7, y + 24, x + 22, y + 24, ink);
    }
    b += text(180, 29, '14 vé: 8 người lớn + 6 trẻ em', 16);
    return b + text(180, 178, '8 × 50 + 6 × 30 = 580', 18) + text(180, 204, 'Đơn vị tiền: nghìn đồng', 14);
  }
  function mixture() {
    let b = '';
    for (const [x, w, h, label, fill] of [[40, 68, 70, '200 g; 8%', pale], [142, 68, 105, '300 g; 3%', gold], [244, 68, 120, '500 g; 5%', blue]]) {
      b += path(`M ${x} 35 L ${x} 160 L ${x + w} 160 L ${x + w} 35`);
      b += rect(x + 3, 160 - h, w - 6, h - 3, fill, fill);
      b += text(x + w / 2, 185, label, 14);
    }
    return b + text(180, 20, 'Chất tan: 16 g + 9 g = 25 g', 16);
  }
  function dilution() {
    let b = rect(50, 60, 90, 90, gold) + rect(220, 35, 90, 115, pale);
    b += line(145, 100, 215, 100, ink) + path('M 205 92 L 215 100 L 205 108', 'none', ink);
    b += text(95, 98, '12 g', 18) + text(265, 98, '12 g', 18) +
      text(95, 174, '100 g; 12%', 16) + text(265, 174, '150 g; 8%', 16);
    return b + text(180, 22, 'Thêm 50 g nước; chất tan giữ nguyên', 16) + text(180, 203, 'Khối lượng dung dịch tăng', 16);
  }
  function construction() {
    let b = circle(115, 100, 68, 'none', blue) + circle(183, 100, 68, 'none', gold);
    const cy = 100 - 68 * Math.sqrt(3) / 2;
    b += poly([[115, 100], [183, 100], [149, cy]], 'none');
    b += dot(115, 100, 'A', -10, 18) + dot(183, 100, 'B', 10, 18) + dot(149, cy, 'C', 0, -9);
    return b + text(180, 203, 'AC = BC = AB: tam giác đều', 16);
  }
  function bisector() {
    let b = line(65, 105, 295, 105) + line(180, 22, 180, 179, gold);
    b += right(180, 105, 1, -1) + dot(65, 105, 'A', 0, 20) + dot(295, 105, 'B', 0, 20) + dot(180, 105, 'M', -12, 20);
    b += dot(180, 48, 'P', 15, 0) + line(180, 48, 65, 105, blue) + line(180, 48, 295, 105, blue);
    b += line(120, 100, 120, 110) + line(240, 100, 240, 110);
    return b + text(180, 203, 'AM = MB; PM ⟂ AB; PA = PB', 16);
  }
  function genes() {
    let b = '';
    b += text(180, 22, 'Aa × Aa: mỗi ô xác suất 1/4', 16);
    for (const [x, label] of [[155, 'A'], [245, 'a']]) b += text(x, 48, label, 18);
    for (const [y, label] of [[92, 'A'], [152, 'a']]) b += text(95, y, label, 18);
    for (const [x, y, label, fill] of [[110, 60, 'AA', pale], [200, 60, 'Aa', gold], [110, 120, 'aA', gold], [200, 120, 'aa', blue]]) {
      b += rect(x, y, 90, 60, fill) + text(x + 45, y + 37, label, 20);
    }
    return b + text(180, 202, 'Aa và aA cùng kiểu gen', 16);
  }
  function phenotype() {
    let b = '';
    for (let i = 0; i < 4; i++) {
      const x = 66 + i * 76;
      b += line(x, 99, x, 146) + path(`M ${x} 134 Q ${x - 28} 116 ${x - 14} 143`, pale);
      for (const [dx, dy] of [[-12, 0], [12, 0], [0, -12], [0, 12]]) b += circle(x + dx, 75 + dy, 12, i < 3 ? gold : blue, i < 3 ? gold : blue);
      b += circle(x, 75, 8, pale) + text(x, 166, ['AA', 'Aa', 'aA', 'aa'][i], 16);
    }
    return b + text(180, 24, 'Trội hoàn toàn: 3 trội, 1 lặn', 16) + text(180, 196, 'P(trội) = 3/4; P(lặn) = 1/4', 16);
  }
  const scenes = {
    system: () => [
      panel('Nghiệm là giao điểm', graph(x => 4 - x, 'x + y = 4', { xmin: -1, xmax: 5, ymin: -1, ymax: 5, second: x => x - 2, secondLabel: 'x − y = 2', points: [[3, 1, 'P(3;1)', 0, -15]] }), 'P thỏa đồng thời cả hai phương trình.'),
      panel('Hai đường song song', graph(x => 2 - x, 'x + y = 2', { second: x => 4 - x, secondLabel: 'x + y = 4: không có nghiệm chung' }), 'Hai đường thẳng phân biệt, song song không có điểm chung.')
    ],
    eliminate: () => [
      panel('Cộng để khử y', graph(x => 7 - x, 'x + y = 7', { xmin: 0, xmax: 7, ymin: 0, ymax: 7, second: x => 2 * x - 5, secondLabel: '2x − y = 5; nghiệm (4;3)', points: [[4, 3, 'P', 12, -12]] }), 'Cộng hai phương trình: 3x = 12, rồi tìm y = 3.'),
      panel('Thế y = 2x', graph(x => 2 * x, 'y = 2x', { xmin: 0, xmax: 6, ymin: 0, ymax: 9, second: x => 9 - x, secondLabel: 'x + y = 9; nghiệm (3;6)', points: [[3, 6, 'P', 12, -12]] }), 'Thế vào phương trình còn lại cho 3x = 9.')
    ],
    tickets: () => [panel('Đếm hai loại vé', ticketModel(), 'Màu xanh: người lớn; màu vàng: trẻ em.'),
      panel('Quan hệ kích thước', rectangleModel(), 'Tổng và hiệu chiều dài cũng có thể biểu diễn bằng hệ phương trình.')],
    equation: () => [panel('Phương trình tích', productZeros(), 'Mỗi thừa số bằng 0 cho một nghiệm.'),
      panel('Giữ cân bằng hai vế', balance(), 'Chia cả hai vế cho cùng số khác 0 không đổi nghiệm.')],
    inequality: () => [panel('Nhân số âm đảo chiều', inequalityScale(), 'Đổi dấu tạo đối xứng số trên trục và đảo thứ tự.'),
      panel('Miền nghiệm', numberLine(3, true, true), '−3x + 9 ≤ 0 cho x ≥ 3.')],
    numberline: () => [panel('Nhận đầu mút', numberLine(3, true, true), 'Chấm đặc nhận 3; mũi tên chỉ mọi giá trị lớn hơn.'),
      panel('Không nhận đầu mút', numberLine(-3, false, false), '5 − 2x > 11 cho x < −3; chấm rỗng không nhận −3.')],
    root: () => [panel('Căn là độ dài không âm', square('5', '25', 5), '√25 = 5 vì 5 ≥ 0 và 5² = 25.'),
      panel('Điều kiện dưới căn', numberLine(4, true, true), '√(2x − 8) xác định khi x ≥ 4.')],
    rootproduct: () => [panel('Tách thừa số chính phương', square('3√2', '18', 3), 'Chín ô vuông bằng nhau, mỗi ô diện tích 2: √18 = 3√2.'),
      panel('Căn của thương', square('7/10', '49/100'), '√(49/100) = 7/10; mẫu phải dương.')],
    cube: () => [panel('Căn bậc ba và thể tích', cube(), 'Khối lập phương cạnh 6 có thể tích 216.'),
      panel('Căn bậc ba giữ dấu', graph(x => x * x * x, 'y = x³', { xmin: -2, xmax: 2, ymin: -8, ymax: 8, points: [[-1, -1, '(−1;−1)', -35, -13], [1, 1, '(1;1)', 48, 20]] }), '∛(−1) = −1; căn bậc ba nhận cả số âm.')],
    trig: () => [panel('Chọn đối, kề, huyền', triangle(), 'Tên đối và kề phụ thuộc góc α; B là góc vuông.'),
      panel('Góc nhọn phụ nhau', poly([[100, 160], [240, 160], [240, 20]]) + right(240, 160, -1, -1) +
        text(127, 149, '45°', 16) + text(227, 63, '45°', 16) + text(170, 170, 'a', 18) + text(265, 100, 'a', 18) +
        text(180, 196, 'tan 45° = a/a = 1', 16), 'Tam giác vuông cân có hai góc nhọn 45°.')],
    height: () => [panel('Đo theo phương ngang', triangle('height'), 'Cạnh đối h được tính từ khoảng ngang d và góc nâng α.'),
      panel('Cộng độ cao dụng cụ', line(45, 170, 315, 170, ink) + rect(276, 35, 15, 135, pale) +
        line(65, 150, 276, 150, blue, '4 4') + line(65, 150, 276, 35) + line(65, 150, 65, 170, gold) +
        right(276, 150, -1, -1) + text(46, 169, 'e', 16) + text(292, 100, 'h', 18) +
        text(160, 177, 'd', 18) + text(102, 146, 'α', 16) + text(180, 205, 'H = d × tan α + e', 18),
      'e là độ cao mắt; h là phần vật cao hơn mắt.')],
    circle: () => [panel('Trong, trên, ngoài', circleScene('points'), 'So sánh khoảng cách đến tâm với bán kính R.'),
      panel('Đường kính và đối xứng', circleScene('diameter'), 'Đường kính qua O, dài 2R; trục nét đứt là một trục đối xứng.')],
    arc: () => [panel('Góc ở tâm và cung', circleScene('arc'), 'Cung vàng là cung nhỏ AB; đoạn AB là dây.'),
      panel('Cung nửa đường tròn', circleScene('diameter'), 'Mỗi cung do đường kính chia ra có số đo 180°.')],
    sector: () => [panel('Quạt là một phần hình tròn', sector(), 'Góc 60° chiếm 1/6 cả vòng tròn.'),
      panel('Vành khuyên', annulus(), 'Phần tô màu là diện tích hình tròn lớn trừ hình tròn nhỏ.')],
    tangent: () => [panel('Bán kính vuông góc tiếp tuyến', tangent(), 'A trên đường tròn; đường vàng vuông góc OA tại A.'),
      panel('Hai tiếp tuyến từ P', tangent(true), 'P ở ngoài; hai đoạn tiếp tuyến PA và PB bằng nhau.')],
    circles: () => [panel('Hai điểm chung', twoCircles('cut'), 'A, B là hai giao điểm khi khoảng cách tâm nằm giữa hiệu và tổng bán kính.'),
      panel('Một điểm chung bên trong', twoCircles('inside'), 'Tiếp xúc trong tại phía phải; khoảng cách tâm bằng hiệu bán kính.')],
    mixture: () => [panel('Cộng khối lượng chất tan', mixture(), 'Hai phần dung dịch ban đầu cho 25 g chất tan trong 500 g dung dịch.'),
      panel('Pha loãng bằng nước', dilution(), 'Cùng 12 g chất tan, tổng khối lượng tăng nên nồng độ giảm.')],
    parabola: () => [panel('Parabol mở lên', graph(x => x * x, 'y = x²', { points: [[-2, 4, '(−2;4)', -30, -13], [2, 4, '(2;4)', 30, -13]] }), 'Hai điểm có hoành độ đối nhau đối xứng qua Oy.'),
      panel('Parabol mở xuống', graph(x => -x * x, 'y = −x²', { ymin: -5, ymax: 1, points: [[-2, -4, '(−2;−4)', -31, 20], [2, -4, '(2;−4)', 31, 20]] }), 'a < 0 nên y ≤ 0; đỉnh vẫn là O.')],
    quadratic: () => [panel('Hai nghiệm qua giao điểm', graph(x => x * x, 'y = x²', { xmin: -1, xmax: 3, ymin: -1, ymax: 5, second: x => 2 * x, secondLabel: 'y = 2x; x² − 2x = 0', points: [[2, 4, 'P(2;4)', 38, -14]] }), 'Hoành độ 0 và 2 là hai nghiệm của x² − 2x = 0.'),
      panel('Không có nghiệm thực', graph(x => x * x, 'y = x²', { ymin: -2, ymax: 5, second: () => -1, secondLabel: 'y = −1; không giao nhau' }), 'x² + 1 = 0 có Δ = −4 < 0.')],
    viete: () => [panel('Tổng và tích hai số', vieteTiles(), 'Mô hình diện tích có hai độ tăng 4 và 5: tổng 9, tích 20.'),
      panel('Hai nghiệm thực', graph(x => (x - 2) * (x - 3), 'y = x² − 5x + 6', { xmin: 0, xmax: 4, ymin: -1, ymax: 6, points: [[2, 0, '2', -10, -14], [3, 0, '3', 10, -14]] }), 'Hai nghiệm 2, 3 có tổng 5 và tích 6; Δ = 1 > 0.')],
    rectangle: () => [panel('Diện tích tạo phương trình', rectangleModel(), 'Nhận nghiệm x = 5 > 0, không nhận độ dài âm.'),
      panel('Tích hai số liên tiếp', rect(92, 28, 162, 144) + text(72, 104, 'n', 18) +
        text(173, 18, 'n + 1', 18) + text(173, 107, 'S = 72', 22) +
        text(180, 201, 'n(n + 1) = 72; n = 8', 18), 'Hai số nguyên dương liên tiếp 8, 9 có tích 72.')],
    frequency: () => [panel('Độ cao là số đếm', bars(), 'Các giá trị A, B, C có tần số 2, 4, 2, tổng 8.'),
      panel('Biểu diễn cùng dữ liệu', frequencyLine(), 'Điểm và đoạn thẳng biểu diễn cùng bảng tần số.')],
    relative: () => [panel('Cột theo phần trăm', bars(true), 'Tần số 2, 4, 2 trong N = 8 tương ứng 25%, 50%, 25%.'),
      panel('Góc quạt theo tỉ lệ', pie(), 'Chú giải ghi rõ ba giá trị và góc quạt; tổng 100%.')],
    histogram: () => [panel('Cột ghép nhóm liền nhau', bars(false, true), 'Các nhóm cùng độ rộng 10, tần số 3, 6, 3; nhận đầu trái, không nhận đầu phải.'),
      panel('Ranh giới không đếm đôi', line(45, 105, 315, 105, ink) + line(45, 96, 45, 114) +
        line(180, 96, 180, 114) + line(315, 96, 315, 114) +
        rect(45, 58, 135, 25, pale) + rect(180, 132, 135, 25, gold) +
        circle(45, 70, 4, green) + circle(180, 70, 4, '#ffffff') +
        circle(180, 145, 4, green) + circle(315, 145, 4, '#ffffff') +
        text(110, 48, '[0; 10)', 18) + text(247, 182, '[10; 20)', 18) +
        text(45, 127, '0', 14) + text(180, 127, '10', 14) + text(315, 127, '20', 14) +
        text(180, 206, 'Giá trị 10 thuộc nhóm thứ hai', 16), 'Chấm đặc nhận đầu trái; chấm rỗng loại đầu phải.')],
    sample: () => [panel('Liệt kê không gian mẫu', sampleTree(), 'N là ngửa, S là sấp; NS khác SN.'),
      panel('Biến cố số chẵn', die(), 'Ba mặt tô vàng là tập con {2,4,6} của Ω.')],
    probability: () => [panel('Đếm kết quả thuận lợi', die([5, 6]), 'Xúc xắc cân đối: P(số lớn hơn 4) = 2/6 = 1/3.'),
      panel('Hai lượt độc lập', sampleTree(), 'Đồng xu cân đối, hai lượt độc lập: mỗi nhánh cuối có xác suất 1/4.')],
    inscribed: () => [panel('Nội tiếp bằng nửa ở tâm', circleScene('inscribed'), 'Hai góc cùng chắn cung vàng AB không chứa C.'),
      panel('Góc chắn đường kính', circleScene('semicircle'), 'Đỉnh C nằm trên đường tròn; góc ACB là góc vuông.')],
    incircle: () => [panel('Ngoại tiếp đi qua đỉnh', incircle(true), 'Tam giác đều: trục trung trực đi qua tâm; R nối tâm tới đỉnh.'),
      panel('Nội tiếp chạm ba cạnh', incircle(false), 'Phân giác nét đứt gặp nhau ở I; r vuông góc cạnh đáy.')],
    cyclic: () => [panel('Góc đối bù nhau', obliqueCyclic(), 'Bốn đỉnh cùng nằm trên đường tròn; hai góc đối có tổng 180°.'),
      panel('Hình chữ nhật nội tiếp', cyclic(), 'Tâm đường tròn là giao hai đường chéo; mọi góc đều 90°.')],
    polygon: () => [panel('Góc ở tâm lục giác', polygon(), 'Các bán kính chia lục giác đều thành sáu tam giác đều.'),
      panel('Phép quay bát giác', polygon(8, true), 'Quay quanh O một bước 45° đưa các đỉnh tới đỉnh kế tiếp.')],
    solids: () => [panel('Trụ: bán kính và chiều cao', cylinder(), 'Nét đứt là trục; h là khoảng cách vuông góc giữa hai đáy.'),
      panel('Nón: h khác đường sinh l', cone(), 'Nửa thiết diện qua trục là tam giác vuông có các cạnh r, h, l.')],
    sphere: () => [panel('Mặt cầu và hình cầu', sphere(), 'R là bán kính; đường nét đứt gợi đường tròn lớn qua tâm.'),
      panel('Thiết diện qua tâm', sphere(true), 'Diện tích thiết diện πR² khác diện tích mặt cầu 4πR².')],
    construction: () => [panel('Dựng bằng hai đường tròn', construction(), 'C là giao của hai đường tròn cùng bán kính AB.'),
      panel('Dựng trung trực', bisector(), 'P trên đường vuông góc tại trung điểm M nên PA = PB.')],
    genes: () => [panel('Bốn tổ hợp giao tử', genes(), 'Giả thiết A, a đồng khả năng và độc lập ở hai bố mẹ.'),
      panel('Kiểu hình theo giả thiết', phenotype(), 'Ba tổ hợp có A biểu hiện trội; aa biểu hiện lặn.')],
    year: () => [panel('Ôn nghiệm thực bậc hai', graph(x => (x - 2) * (x - 5), 'y = x² − 7x + 10', { xmin: 0, xmax: 6, ymin: -3, ymax: 5, points: [[2, 0, '2', -10, -14], [5, 0, '5', 10, -14]] }), 'Hai nghiệm 2 và 5 có tổng 7, tích 10.'),
      panel('Ôn mô hình hình khối', cone(), 'Thể tích nón dùng h, diện tích xung quanh dùng l.')]
  };
  function lesson(lesson, chapter) {
    const create = scenes[lesson.visual];
    if (!create) throw new Error(`Missing grade 9 visual: ${lesson.id} in ${chapter && chapter.id}`);
    const panels = create();
    return `<div class="visual-board">${panels.map(p =>
      `<figure class="visual-panel"><h3>${window.MathFormat.html(p.title)}</h3>${svg(p.body, p.title)}<figcaption>${window.MathFormat.html(p.caption)}</figcaption></figure>`
    ).join('')}</div>`;
  }
  function chapterOverview(chapter) {
    const first = chapter.lessons[0];
    if (!first || !scenes[first.visual]) throw new Error(`Missing grade 9 chapter visual: ${chapter.id}`);
    const p = scenes[first.visual]()[0];
    return svg(p.body, chapter.title);
  }
  window.MATH_VISUAL_GRADES[9] = { lesson, chapter: chapterOverview };
})();
