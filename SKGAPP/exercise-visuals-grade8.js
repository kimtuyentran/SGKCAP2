(function () {
  'use strict';
  const green = '#16766a', pale = '#dceee3', orange = '#e4ac62', ink = '#213c44';
  const registry = {};
  const text = (x, y, value, size = 15) => window.MathFormat.svgText(x, y, value, size, ink, 'middle');
  const line = (a, b, dashed = false, color = green) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${color}" stroke-width="2"${dashed ? ' stroke-dasharray="5 4"' : ''}/>`;
  const polygon = points => `<polygon points="${points.map(p => p.join(',')).join(' ')}" fill="${pale}" stroke="${green}" stroke-width="2"/>`;
  const mix = (a, b, t = 0.5) => a.map((v, i) => v + (b[i] - v) * t);
  const center = points => points.reduce((a, p) => a.map((v, i) => v + p[i] / points.length), [0, 0]);
  function label(p, c, value, distance = 20) {
    const dx = p[0] - c[0], dy = p[1] - c[1], length = Math.hypot(dx, dy) || 1;
    return text(p[0] + distance * dx / length, p[1] + distance * dy / length + 5, value);
  }
  const side = (a, b, c, value, distance = 20) => label(mix(a, b), c, value, distance);
  function named(points, names) {
    const c = center(points);
    return polygon(points) + points.map((p, i) => label(p, c, names[i], 17)).join('');
  }
  function fit(points, box = [75, 50, 270, 150]) {
    const xs = points.map(p => p[0]), ys = points.map(p => p[1]);
    const minX = Math.min(...xs), minY = Math.min(...ys);
    const w = Math.max(...xs) - minX, h = Math.max(...ys) - minY;
    const s = Math.min(box[2] / (w || 1), box[3] / (h || 1));
    return points.map(p => [box[0] + (box[2] - w * s) / 2 + (p[0] - minX) * s,
      box[1] + (box[3] - h * s) / 2 + (p[1] - minY) * s]);
  }
  function tick(a, b, count = 1) {
    const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const u = [(b[0] - a[0]) / length, (b[1] - a[1]) / length], m = mix(a, b);
    return Array.from({ length: count }, (_, i) => {
      const p = m.map((v, j) => v + (i - (count - 1) / 2) * 5 * u[j]);
      return line([p[0] - u[1] * 5, p[1] + u[0] * 5], [p[0] + u[1] * 5, p[1] - u[0] * 5], false, orange);
    }).join('');
  }
  function right(p, a, b) {
    const unit = q => {
      const d = Math.hypot(q[0] - p[0], q[1] - p[1]);
      return q.map((v, i) => (v - p[i]) * 10 / d);
    };
    const u = unit(a), v = unit(b), x = p.map((n, i) => n + u[i]), y = p.map((n, i) => n + v[i]);
    return line(x, x.map((n, i) => n + v[i])) + line(y, y.map((n, i) => n + u[i]));
  }
  function arc(p, a, b, radius = 23) {
    let start = Math.atan2(a[1] - p[1], a[0] - p[0]), end = Math.atan2(b[1] - p[1], b[0] - p[0]);
    let delta = (end - start + Math.PI * 3) % (Math.PI * 2) - Math.PI;
    end = start + delta;
    return `<path d="M ${p[0] + radius * Math.cos(start)} ${p[1] + radius * Math.sin(start)} A ${radius} ${radius} 0 0 ${delta > 0 ? 1 : 0} ${p[0] + radius * Math.cos(end)} ${p[1] + radius * Math.sin(end)}" fill="none" stroke="${orange}" stroke-width="2"/>`;
  }
  const spec = (body, caption) => ({ body, caption: caption + ' Hình minh họa, không theo tỉ lệ.' });
  const put = (lesson, slot, drawing) => { registry[`${lesson}:${slot}`] = drawing; };
  function lesson(id, drawings) {
    ['example:0', 'example:1', 'quiz'].forEach((slot, i) => put(id, slot, drawings[i]));
  }
  // Reviews repeat source exercises, not a lesson-wide representative diagram.
  function repeat(id, sources) {
    ['example:0', 'example:1', 'quiz'].forEach((slot, i) => {
      if (sources[i]) registry[`${id}:${slot}`] = { ...registry[sources[i]] };
    });
  }
  const key = (id, slot) => `${id}:${slot}`;
  const rad = degrees => degrees * Math.PI / 180;
  function angleQuad(angles, values, caption) {
    const [a, b, c] = angles;
    const A = [0, 0], B = [1, 0];
    const C = [1 + 0.65 * Math.cos(rad(b - 180)), 0.65 * Math.sin(rad(b - 180))];
    const u = [Math.cos(rad(b + c - 360)), Math.sin(rad(b + c - 360))];
    const v = [Math.cos(rad(-a)), Math.sin(rad(-a))];
    const cross = (x, y) => x[0] * y[1] - x[1] * y[0];
    const t = -cross(C, v) / cross(u, v);
    const points = fit([A, B, C, [C[0] + t * u[0], C[1] + t * u[1]]]);
    const mid = center(points);
    return spec(named(points, ['A', 'B', 'C', 'D']) + points.map((p, i) =>
      arc(p, points[(i + 3) % 4], points[(i + 1) % 4], 17) + label(p, mid, values[i], -34)).join(''), caption);
  }
  const q10 = [
    angleQuad([75, 110, 95, 80], ['75°', '110°', '95°', '?'], 'Ba góc đã biết của tứ giác ABCD; tìm góc D.'),
    angleQuad([90, 90, 65, 115], ['90°', '90°', '65°', '?'], 'Tứ giác ABCD có hai góc vuông và góc C bằng 65°.'),
    spec(named([[65, 185], [310, 205], [345, 90], [135, 50]], ['A', 'B', 'C', 'D']) +
      text(210, 135, '∠A + ∠B + ∠C + ∠D = ?'), 'Xét tổng bốn góc trong của một tứ giác lồi.')
  ];
  lesson('g8-v1-b10', q10);

  function trapezoid(angle, diagonal = false) {
    let points;
    if (diagonal) {
      const h = Math.sqrt(32), x = Math.sqrt(68);
      points = fit([[0, 0], [x + 2, 0], [x, -h], [2, -h]]);
    } else {
      const offset = 130 / Math.tan(rad(angle));
      points = [[65, 205], [355, 205], [355 - offset, 75], [65 + offset, 75]];
    }
    const [A, B, C, D] = points, c = center(points);
    let body = named(points, ['A', 'B', 'C', 'D']);
    if (diagonal) {
      body += line(A, C, true) + line(B, D, true) + side(A, D, c, '6 cm') + side(B, C, c, '?');
      body += text(210, 29, 'AC = BD = 10 cm');
    } else {
      body += arc(A, B, D) + label(A, c, `${angle}°`, -43);
      body += label(D, c, '?', -27);
      if (angle === 68) body += label(B, c, '?', -27) + label(C, c, '?', -27);
      body += tick(A, D) + tick(B, C) + text(210, 28, 'Hình thang cân; AB ∥ CD');
    }
    return spec(body, diagonal ? 'AB ∥ CD; hai đường chéo dài 10 cm, cạnh AD dài 6 cm.' : `Hình thang cân ABCD, AB ∥ CD, góc A bằng ${angle}°.`);
  }
  lesson('g8-v1-b11', [trapezoid(68), trapezoid(0, true), trapezoid(75)]);

  function parallelogram(mode) {
    let points;
    if (mode === 'diagonals') {
      const u = [4, 0], v = [3 * Math.cos(rad(65)), 3 * Math.sin(rad(65))];
      points = fit([u, v, u.map(n => -n), v.map(n => -n)]);
    } else {
      const angle = mode === 'angle' ? 70 : 60, a = 8, b = 5;
      points = fit([[0, 0], [a, 0], [a + b * Math.cos(rad(angle)), -b * Math.sin(rad(angle))],
        [b * Math.cos(rad(angle)), -b * Math.sin(rad(angle))]]);
    }
    const [A, B, C, D] = points, c = center(points);
    let body = named(points, ['A', 'B', 'C', 'D']), caption;
    if (mode === 'perimeter') {
      body += side(A, B, c, '8 cm') + side(B, C, c, '5 cm') + text(210, 25, 'AB ∥ CD; AD ∥ BC; P = ?');
      caption = 'Hình bình hành có AB = 8 cm, BC = 5 cm.';
    } else if (mode === 'angle') {
      body += arc(A, B, D) + label(A, c, '70°', -42) + label(B, c, '?', -32);
      caption = 'Hình bình hành ABCD có góc A bằng 70°; tìm góc B.';
    } else {
      body += line(A, C) + line(B, D) + text(c[0] + 8, c[1] - 8, 'O');
      [[A, C, 1], [B, D, 2]].forEach(([p, q, n]) => {
        body += tick(p, c, n) + tick(c, q, n);
      });
      body += text(210, 25, 'OA = OC = 4; OB = OD = 3');
      caption = 'Hai đường chéo AC, BD cắt nhau tại O và được chia thành các cặp đoạn bằng nhau.';
    }
    return spec(body, caption);
  }
  lesson('g8-v1-b12', [parallelogram('perimeter'), parallelogram('diagonals'), parallelogram('angle')]);

  function rectangle(mode) {
    const points = [[85, 195], [335, 195], [335, 65], [85, 65]], [A, B, C, D] = points, O = center(points);
    let body = named(points, ['A', 'B', 'C', 'D']), caption;
    if (mode === 'proof') {
      body += right(A, B, D) + text(210, 29, 'AB ∥ CD; AD ∥ BC; ∠A = 90°');
      caption = 'Hình bình hành ABCD có góc A vuông; xét loại tứ giác.';
    } else {
      body += line(A, C) + line(B, D) + text(220, 121, 'O');
      body += text(210, 28, `AC = ${mode === 'quiz' ? '10' : '14'} cm`);
      body += text(mode === 'quiz' ? 139 : 281, 175, '?');
      caption = `Hình chữ nhật ABCD, hai đường chéo cắt nhau tại O; tìm ${mode === 'quiz' ? 'OA' : 'OB'}.`;
      body += right(A, B, D);
    }
    return spec(body, caption);
  }
  lesson('g8-v1-b13', [rectangle('length'), rectangle('proof'), rectangle('quiz')]);

  function rhombus(square, quiz = false) {
    const points = square ? [[140, 205], [290, 205], [290, 55], [140, 55]] :
      [[65, 130], [210, 55], [355, 130], [210, 205]];
    const [A, B, C, D] = points, c = center(points);
    let body = named(points, ['A', 'B', 'C', 'D']) + points.map((p, i) => tick(p, points[(i + 1) % 4])).join('');
    if (square) body += right(A, B, D);
    if (!square) body += side(A, B, c, '7 cm') + text(210, 242, 'P = ?');
    else body += text(210, 29, quiz ? 'Hình thoi; ∠A = 90°; loại hình: ?' : 'Hình chữ nhật; AB = BC');
    return spec(body, !square ? 'Hình thoi có bốn cạnh bằng nhau, mỗi cạnh dài 7 cm.' :
      quiz ? 'Hình thoi ABCD có một góc vuông.' : 'Hình chữ nhật ABCD có hai cạnh kề AB và BC bằng nhau.');
  }
  lesson('g8-v1-b14', [rhombus(false), rhombus(true), rhombus(true, true)]);

  function triangle(ab, ac, bc, box) {
    const x = (ab * ab + bc * bc - ac * ac) / (2 * bc);
    return fit([[x, -Math.sqrt(ab * ab - x * x)], [0, 0], [bc, 0]], box);
  }
  function section(mode) {
    const midpoint = mode.startsWith('mid'), fraction = midpoint ? 0.5 : mode === 'thalesQuiz' ? 0.4 : 1 / 3;
    const points = triangle(9, mode === 'thalesQuiz' ? 15 : 12, 14), [A, B, C] = points, c = center(points);
    const D = mix(A, B, fraction), E = mix(A, C, fraction);
    let body = named(points, ['A', 'B', 'C']) + line(D, E, false, orange);
    body += label(D, c, midpoint ? 'M' : 'D') + label(E, c, midpoint ? 'N' : 'E');
    let caption;
    if (mode === 'thales') {
      body += side(A, D, c, '3') + side(A, E, c, '?') + text(210, 26, 'DE ∥ BC; AB = 9; AC = 12');
      caption = 'D ∈ AB, E ∈ AC, DE ∥ BC; AD = 3, AB = 9, AC = 12.';
    } else if (mode === 'thalesQuiz') {
      body += side(A, E, c, '?') + text(210, 26, 'DE ∥ BC; AD/AB = 2/5; AC = 15');
      caption = 'DE ∥ BC; AD/AB = 2/5 và AC = 15.';
    } else {
      body += tick(A, D) + tick(D, B);
      if (mode !== 'midAC') body += tick(A, E, 2) + tick(E, C, 2);
      if (mode === 'midMN') {
        body += side(B, C, c, '18 cm') + text(225, D[1] - 8, '?');
        caption = 'M, N là trung điểm AB, AC; BC dài 18 cm.';
      } else if (mode === 'midAC') {
        body += side(A, E, c, '5 cm') + text(210, 26, 'MN ∥ BC; AC = ?');
        caption = 'M là trung điểm AB, MN ∥ BC, N ∈ AC và AN = 5 cm.';
      } else {
        body += text(225, D[1] - 8, '7 cm') + side(B, C, c, '?');
        caption = 'MN là đường trung bình của tam giác ABC, MN dài 7 cm.';
      }
    }
    return spec(body, caption);
  }
  function converse() {
    const points = triangle(6, 9, 10), [A, B, C] = points, c = center(points);
    const D = mix(A, B, 1 / 3), E = mix(A, C, 1 / 3);
    return spec(named(points, ['A', 'B', 'C']) + line(D, E, false, orange) +
      label(D, c, 'D') + label(E, c, 'E') +
      side(A, D, c, '2') + side(D, B, c, '4') + side(A, E, c, '3') + side(E, C, c, '6') +
      text(210, 25, 'DE ∥ BC ?'), 'D thuộc AB, E thuộc AC; AD = 2, DB = 4, AE = 3, EC = 6.');
  }
  lesson('g8-v1-b15', [section('thales'), converse(), section('thalesQuiz')]);
  lesson('g8-v1-b16', [section('midMN'), section('midAC'), section('midQuiz')]);

  function bisector(mode) {
    const ab = mode === 0 ? 6 : 10, ac = mode === 0 ? 9 : mode === 1 ? 14 : 10;
    const bc = mode === 0 ? 10 : 12;
    const points = triangle(ab, ac, bc), [A, B, C] = points, c = center(points), D = mix(B, C, ab / (ab + ac));
    let body = named(points, ['A', 'B', 'C']) + line(A, D, false, orange) + label(D, c, 'D');
    body += arc(A, B, D, 25) + arc(A, D, C, 25) + side(A, B, c, String(ab)) + side(A, C, c, mode === 1 ? '?' : String(ac));
    if (mode === 0) body += side(B, D, c, '?') + side(D, C, c, '?') + text(210, 25, 'AD là phân giác; BC = 10');
    if (mode === 1) body += side(B, D, c, '5') + side(D, C, c, '7') + text(210, 25, 'AD là phân giác');
    if (mode === 2) body += tick(A, B) + tick(A, C) + text(210, 25, 'AD là phân giác; quan hệ BD, DC: ?');
    return spec(body, mode === 0 ? 'AB = 6, AC = 9, BC = 10; AD chia đôi góc A.' :
      mode === 1 ? 'AD là phân giác, AB = 10, BD = 5, DC = 7; tìm AC.' :
        'Tam giác ABC có AB = AC và AD là phân giác trong góc A.');
  }
  lesson('g8-v1-b17', [bisector(0), bisector(1), bisector(2)]);

  put('g8-v1-b19', 'example:0', spec(
    `<circle cx="185" cy="130" r="80" fill="${pale}" stroke="${green}" stroke-width="2"/>` +
    `<path d="M185 130 L265 130 A80 80 0 0 0 185 50 Z" fill="${orange}" stroke="${green}" stroke-width="2"/>` +
    text(222, 105, '?') + text(322, 85, '10 bạn') + text(210, 236, 'Cả nhóm: 40 bạn'),
    'Hình quạt màu cam biểu diễn 10 trong tổng số 40 bạn; tìm góc ở tâm.'));

  function axes(box = [65, 35, 285, 170], range = [-4, 7, -2, 9]) {
    const [x, y, w, h] = box, [xmin, xmax, ymin, ymax] = range;
    const s = Math.min(w / (xmax - xmin), h / (ymax - ymin));
    const P = (a, b) => [x + (a - xmin) * s, y + h - (b - ymin) * s];
    let body = line(P(xmin, 0), P(xmax, 0)) + line(P(0, ymin), P(0, ymax));
    body += text(...P(xmax, 0).map((v, i) => v + (i ? -7 : 12)), 'x') +
      text(...P(0, ymax).map((v, i) => v + (i ? -10 : 0)), 'y') +
      text(...P(0, 0).map((v, i) => v + (i ? 16 : -12)), 'O', 13);
    for (let a = Math.ceil(xmin); a <= xmax; a++) {
      if (!a) continue;
      const p = P(a, 0);
      body += line([p[0], p[1] - 3], [p[0], p[1] + 3]);
      if (a % 2 === 0) body += text(p[0], p[1] + 16, String(a), 11);
    }
    for (let b = Math.ceil(ymin); b <= ymax; b++) {
      if (!b) continue;
      const p = P(0, b);
      body += line([p[0] - 3, p[1]], [p[0] + 3, p[1]]);
      if (b % 2 === 0) body += text(p[0] - 13, p[1] + 4, String(b), 11);
    }
    return { P, body };
  }
  function construction(second) {
    const { P, body: grid } = axes([65, 35, 285, 170], [-1, 8, -1, 5]);
    const coordinates = second ? [[0, 0], [4, 0], [5, 3], [1, 3]] : [[0, 0], [6, 0], [6, 4], [0, 4]];
    const points = coordinates.map(p => P(...p));
    return spec(grid + named(points, second ? ['A', 'B', 'C ?', 'D'] : ['A', 'B', 'C', 'D ?']) +
      text(210, 238, second ? 'A(0; 0), B(4; 0), D(1; 3)' : 'A(0; 0), B(6; 0), C(6; 4)'),
    second ? 'Dựng C để ABCD là hình bình hành; các tọa độ đã cho ghi dưới hình.' :
      'Dựng D để ABCD là hình chữ nhật; chưa ghi tọa độ cần tìm.');
  }
  lesson('g8-v1-c6-activity-3', [construction(false), construction(true),
    spec(named([[130, 195], [290, 195], [290, 65], [130, 65]], ['A', 'B', 'C', 'D']) +
      arc([130, 195], [290, 195], [130, 65]) + text(158, 171, '?'),
    'Xét quan hệ cần có giữa hai cạnh kề AB, AD khi dựng hình chữ nhật.')]);

  function pointExercise(quiz) {
    const { P, body } = axes([65, 40, 285, 165], [-4, 4, -2, 4]);
    const [x, y] = quiz ? [2, -1] : [-3, 2], p = P(x, y);
    return spec(body + line(P(x, 0), p, true) + line(P(0, y), p, true) +
      `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="${orange}"/>` +
      text(p[0] + 24, p[1] - 10, quiz ? 'M' : 'A') +
      text(210, 240, quiz ? 'M(2; −1); tung độ = ?' : 'A(−3; 2)'),
    quiz ? 'Điểm M có hoành độ 2 và tung độ cần đọc từ cặp tọa độ (2; −1).' : 'Điểm A có tọa độ (−3; 2) trên mặt phẳng tọa độ.');
  }
  put('g8-v2-b27', 'example:1', pointExercise(false));
  put('g8-v2-b27', 'quiz', pointExercise(true));
  function plot(lines, range, labels, extra = '') {
    const { P, body: grid } = axes([70, 40, 280, 165], range);
    let body = grid;
    lines.forEach(([a, b], i) => {
      const [xmin, xmax, ymin, ymax] = range;
      const candidates = [[xmin, a * xmin + b], [xmax, a * xmax + b], [(ymin - b) / a, ymin], [(ymax - b) / a, ymax]]
        .filter(([x, y]) => x >= xmin - 1e-8 && x <= xmax + 1e-8 && y >= ymin - 1e-8 && y <= ymax + 1e-8);
      const unique = candidates.filter((p, j) => !candidates.slice(0, j).some(q => Math.hypot(p[0] - q[0], p[1] - q[1]) < 1e-7));
      body += line(P(...unique[0]), P(...unique[1]), false, i ? orange : green);
    });
    labels.forEach(([x, y, value]) => {
      const p = P(x, y);
      body += `<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="${orange}"/>` +
        text(p[0] + 27, p[1] - 12, value, 14);
    });
    return body + extra;
  }
  put('g8-v2-b28', 'example:0', spec(plot([[2, -1]], [-2, 4, -2, 6], []) +
    text(210, 25, 'y = 2x − 1'), 'Đường thẳng y = 2x − 1 trên hệ trục tọa độ; xác định hai điểm để vẽ.'));
  put('g8-v2-b28', 'example:1', spec(plot([[2, -1]], [-1, 5, -2, 7], [[3, 5, 'M(3; 5)']]) +
    text(210, 25, 'M có thuộc y = 2x − 1 ?'), 'Xét vị trí điểm M(3; 5) so với đường thẳng đã cho.'));
  put('g8-v2-b29', 'example:0', spec(plot([[3, -1]], [-1, 5, -2, 10], [[1, 2, 'A(1; 2)'], [3, 8, 'B(3; 8)']]) +
    text(210, 25, 'Hệ số góc AB = ?'), 'Đường thẳng đi qua A(1; 2), B(3; 8); tìm hệ số góc.'));
  const parallelLines = spec(plot([[-2, 1], [-2, -4]], [-3, 4, -6, 6], []) +
    text(210, 25, 'y = −2x + 1; y = −2x − 4'), 'Hai đường thẳng có phương trình đã cho; xét vị trí tương đối.');
  put('g8-v2-b29', 'example:1', parallelLines);
  put('g8-v2-b29', 'quiz', spec(plot([[3, 2]], [-2, 3, -3, 8], []) +
    text(210, 25, 'd: y = 3x + 2') + text(210, 238, 'Đường thẳng nào song song d ?'),
    'Đường thẳng d có phương trình y = 3x + 2; chọn phương trình đường thẳng song song.'));
  put('g8-v2-c6-activity-3', 'example:1', spec(plot([[-1, 3], [1, 1]], [-2, 5, -2, 6], []) +
    text(210, 25, 'y = −x + 3; y = x + 1') + text(210, 238, 'Tọa độ giao điểm: ?'),
    'Hai đường thẳng đã cho cắt nhau; chưa ghi tọa độ giao điểm cần tìm.'));

  function pairedTriangles(kind) {
    let left, rightPoints, leftLabels, rightLabels, heading, caption, extra = '';
    if (kind === 'sides') {
      left = triangle(6, 9, 8, [50, 110, 100, 90]);
      rightPoints = triangle(9, 13.5, 12, [230, 65, 150, 135]);
      leftLabels = ['6', '8', '']; rightLabels = ['9', '?', ''];
      heading = 'ABC ∼ DEF'; caption = 'ABC ∼ DEF; AB = 6, DE = 9, BC = 8; tìm EF.';
    } else if (kind === 'sss') {
      left = triangle(3, 5, 4, [60, 125, 100, 75]);
      rightPoints = triangle(6, 10, 8, [190, 50, 200, 150]);
      leftLabels = ['3', '4', '5']; rightLabels = ['6', '8', '10'];
      heading = 'Hai tam giác có đồng dạng ?'; caption = 'Hai tam giác có ba cạnh lần lượt 3, 4, 5 và 6, 8, 10.';
    } else if (kind === 'aa') {
      const ac = 5 * Math.sin(rad(70)) / Math.sin(rad(50));
      const ab = 5 * Math.sin(rad(60)) / Math.sin(rad(50));
      left = triangle(ab, ac, 5, [50, 105, 125, 95]);
      rightPoints = triangle(ab, ac, 5, [225, 65, 165, 135]);
      leftLabels = rightLabels = ['', '', ''];
      [left, rightPoints].forEach(p => {
        const c = center(p);
        extra += label(p[0], c, '50°', -32) + label(p[1], c, '70°', -32);
      });
      heading = 'ABC và DEF'; caption = 'Góc A = góc D = 50°; góc B = góc E = 70°.';
    } else if (kind === 'rightLegs' || kind === 'hypotenuse') {
      const ratio = kind === 'rightLegs' ? 3 : 1.5;
      const width = kind === 'rightLegs' ? 60 : 100, height = width * 0.75;
      left = fit([[0, -3], [0, 0], [4, 0]], [55, 200 - height, width, height]);
      rightPoints = fit([[0, -3 * ratio], [0, 0], [4 * ratio, 0]], [205, 200 - height * ratio, width * ratio, height * ratio]);
      leftLabels = kind === 'rightLegs' ? ['3', '4', ''] : ['6', '', '10'];
      rightLabels = kind === 'rightLegs' ? ['9', '12', ''] : ['9', '?', '15'];
      extra += right(left[1], left[0], left[2]) + right(rightPoints[1], rightPoints[0], rightPoints[2]);
      heading = kind === 'rightLegs' ? 'Hai tam giác vuông' : 'Tìm cạnh góc vuông còn lại';
      caption = kind === 'rightLegs' ? 'Hai tam giác vuông có các cạnh góc vuông 3, 4 và 9, 12.' :
        'Hai tam giác vuông có cạnh huyền 10, 15 và cạnh góc vuông tương ứng 6, 9.';
    } else {
      const ratio = kind === 'area' ? 2 : 1.5;
      left = triangle(5, 6, 7, [50, 130, 85, 70]);
      rightPoints = triangle(5, 6, 7, [210, 200 - 70 * ratio, 85 * ratio, 70 * ratio]);
      leftLabels = rightLabels = ['', '', ''];
      heading = kind === 'area' ? 'Tỉ số cạnh nhỏ/lớn = 1/2' : 'Tỉ số cạnh nhỏ/lớn = 2/3';
      extra += text(110, 239, kind === 'area' ? 'S nhỏ / S lớn = ?' : 'P nhỏ = ?') +
        (kind === 'area' ? '' : text(292, 239, 'P lớn = 30 cm'));
      caption = kind === 'area' ? 'Hai tam giác đồng dạng có tỉ số cạnh nhỏ/lớn bằng 1/2.' :
        'Hai tam giác đồng dạng có tỉ số cạnh nhỏ/lớn bằng 2/3; chu vi lớn 30 cm.';
    }
    let body = named(left, ['A', 'B', 'C']) + named(rightPoints, ['D', 'E', 'F']);
    [[left, leftLabels], [rightPoints, rightLabels]].forEach(([p, labels]) => {
      const c = center(p);
      [[0, 1], [1, 2], [2, 0]].forEach(([a, b], i) => { if (labels[i]) body += side(p[a], p[b], c, labels[i], 15); });
    });
    return spec(body + extra + text(210, 25, heading), caption);
  }
  lesson('g8-v2-b33', [pairedTriangles('sides'), pairedTriangles('perimeter'), pairedTriangles('area')]);
  const sas = (() => {
    const left = triangle(5, 6, 7, [45, 80, 135, 120]), other = triangle(5, 6, 7, [235, 80, 135, 120]);
    let body = named(left, ['A', 'B', 'C']) + named(other, ['D', 'E', 'F']);
    [left, other].forEach(p => {
      body += line(p[0], p[1], false, orange) + line(p[0], p[2], false, orange);
      const c = center(p);
      p.forEach(v => { body += label(v, c, '?', -22); });
    });
    return spec(body + text(210, 25, 'AB/DE = AC/DF; góc nào cần bằng nhau ?'),
      'Hai cặp cạnh màu cam tương ứng tỉ lệ; xét góc cần thêm để dùng cạnh–góc–cạnh.');
  })();
  lesson('g8-v2-b34', [pairedTriangles('sss'), pairedTriangles('aa'), sas]);

  function pythagoras(mode) {
    const a = mode === 0 ? 6 : 5, b = mode === 0 ? 8 : 12;
    const points = fit([[0, -a], [0, 0], [b, 0]]), [A, B, C] = points, c = center(points);
    let body = named(points, ['A', 'B', 'C']) +
      side(A, B, c, mode === 0 ? '6 cm' : '5') +
      side(B, C, c, mode === 2 ? '?' : mode === 0 ? '8 cm' : '12') +
      side(C, A, c, mode === 0 ? '?' : '13');
    if (mode !== 1) body += right(B, A, C);
    else body += arc(B, A, C) + label(B, c, '?', -29);
    return spec(body, mode === 0 ? 'Tam giác vuông tại B có hai cạnh góc vuông dài 6 cm và 8 cm.' :
      mode === 1 ? 'Tam giác có ba cạnh 5, 12, 13; chưa giả thiết góc vuông.' :
        'Tam giác vuông tại B có cạnh huyền 13 và một cạnh góc vuông 5.');
  }
  lesson('g8-v2-b35', [pythagoras(0), pythagoras(1), pythagoras(2)]);
  const right35 = (() => {
    const small = fit([[0, 0], [0, -Math.tan(rad(35))], [1, 0]], [55, 130, 120, 70]);
    const large = fit([[0, 0], [0, -Math.tan(rad(35))], [1, 0]], [215, 95, 175, 105]);
    let body = '';
    [small, large].forEach((p, i) => {
      body += named(p, i ? ['D', 'E', 'F'] : ['A', 'B', 'C']) + right(p[0], p[1], p[2]);
      body += arc(p[2], p[0], p[1]) + label(p[2], center(p), '35°', -35);
    });
    return spec(body + text(210, 25, 'Quan hệ giữa hai tam giác: ?'), 'Hai tam giác vuông cùng có một góc nhọn bằng 35°.');
  })();
  lesson('g8-v2-b36', [pairedTriangles('rightLegs'), pairedTriangles('hypotenuse'), right35]);

  function scaledRect(mode) {
    const a = mode === 0 ? 8 : mode === 1 ? 4 : 6, b = mode === 0 ? 5 : 4;
    const k = mode === 1 ? 2 : 1.5, s = mode === 1 ? 17 : 15;
    const small = [[45, 200], [45 + a * s, 200], [45 + a * s, 200 - b * s], [45, 200 - b * s]];
    const big = [[215, 200], [215 + a * s * k, 200], [215 + a * s * k, 200 - b * s * k], [215, 200 - b * s * k]];
    const c = center(small), d = center(big);
    let body = polygon(small) + polygon(big);
    if (mode === 1) body += text(c[0], c[1] + 5, 'S = 16 cm²') + text(d[0], d[1] + 5, 'S = ?') + text(210, 25, 'Cạnh mới gấp đôi cạnh cũ');
    else {
      body += side(small[0], small[1], c, String(a)) + side(small[1], small[2], c, String(b), 16);
      body += side(big[0], big[1], d, mode === 2 ? '9' : '?') + side(big[1], big[2], d, mode === 2 ? '6' : '?', 16);
      body += text(210, 25, mode === 0 ? 'Phóng đều 1,5 lần (đơn vị: cm)' : 'Hai hình chữ nhật có đồng dạng ?');
    }
    return spec(body, mode === 0 ? 'Ảnh hình chữ nhật 8 cm × 5 cm được phóng đều 1,5 lần.' :
      mode === 1 ? 'Hình vuông có diện tích 16 cm², hình mới có cạnh gấp đôi.' :
        'Hai hình chữ nhật có kích thước 6 × 4 và 9 × 6.');
  }
  lesson('g8-v2-b37', [scaledRect(0), scaledRect(1), scaledRect(2)]);

  // Parallel projection of regular bases; S is above their true center O.
  function pyramid(square, mode) {
    const a = square ? mode === 0 ? 8 : mode === 1 ? 6 : 3 : 6;
    const area = square ? a * a : mode === 1 ? 24 : mode === 2 ? 18 : a * a * Math.sqrt(3) / 4;
    const baseA = square ? a : Math.sqrt(4 * area / Math.sqrt(3));
    const h = mode === 0 ? Math.sqrt(25 - (square ? a / 2 : baseA * Math.sqrt(3) / 6) ** 2) :
      square ? mode === 1 ? 4 : 6 : mode === 1 ? 9 : 5;
    const base = square ? [[-a / 2, -a / 2], [a / 2, -a / 2], [a / 2, a / 2], [-a / 2, a / 2]] :
      [[-baseA / 2, -baseA * Math.sqrt(3) / 6], [baseA / 2, -baseA * Math.sqrt(3) / 6], [0, baseA * Math.sqrt(3) / 3]];
    const scale = Math.min(230 / (baseA * 1.35), 155 / (h + baseA * 0.55));
    const project = ([x, y], z = 0) => [205 + scale * (x + 0.45 * y), 194 + scale * (0.32 * y - z)];
    const points = base.map(p => project(p)), O = project([0, 0]), S = project([0, 0], h), M = mix(points[0], points[1]);
    let body = polygon(points) + points.map(p => line(S, p)).join('') + line(S, O, true) +
      label(S, O, 'S', 16) + text(O[0] - 12, O[1] + 4, 'O');
    points.forEach((p, i) => { body += label(p, O, 'ABCD'[i], 15); });
    if (mode === 0) {
      body += line(S, M, true, orange) + text(M[0] + 12, M[1] + 2, 'M');
      body += text(307, 90, 'SM = 5 cm') + text(210, 25, square ? 'a = 8 cm; S toàn phần = ?' : 'a = 6 cm; S xung quanh = ?');
      body += tick(points[0], M) + tick(M, points[1]);
    } else {
      body += text(307, 90, `SO = ${h}${square || mode === 1 ? ' cm' : ''}`) +
        text(210, 25, square ? `Đáy vuông cạnh ${a}; V = ?` : `S đáy = ${area}; V = ?`);
    }
    return spec(body, mode === 0 ? `Chóp ${square ? 'tứ' : 'tam'} giác đều, cạnh đáy ${a} cm, trung đoạn SM = 5 cm; M là trung điểm AB.` :
      `Chóp ${square ? 'tứ' : 'tam'} giác đều có ${square ? `đáy vuông cạnh ${a}` : `diện tích đáy ${area}`}, đường cao SO = ${h}; SO vuông góc mặt đáy.`);
  }
  lesson('g8-v2-b38', [pyramid(false, 0), pyramid(false, 1), pyramid(false, 2)]);
  lesson('g8-v2-b39', [pyramid(true, 0), pyramid(true, 1), pyramid(true, 2)]);

  function shadows(quiz) {
    const smallHeight = quiz ? 2 : 1.5, smallShadow = quiz ? 3 : 2, largeShadow = quiz ? 12 : 8;
    const scale = 19, baseline = 200, origin = 105, largeHeight = largeShadow * smallHeight / smallShadow;
    const A = [origin, baseline], B = [origin, baseline - largeHeight * scale], C = [origin + largeShadow * scale, baseline];
    const D = [origin, baseline - smallHeight * scale], E = [origin + smallShadow * scale, baseline];
    return spec(polygon([A, B, C]) + line(A, B) + line(D, E, false, orange) + right(A, B, C) +
      text(58, D[1] + 3, `${String(smallHeight).replace('.', ',')} m`) +
      text(78, B[1] + 40, 'h = ?') + text((A[0] + E[0]) / 2, 222, `${smallShadow} m`) +
      text(255, 242, `Bóng cây: ${largeShadow} m`) + text(245, 25, 'Tia nắng song song'),
    `Cọc cao ${String(smallHeight).replace('.', ',')} m có bóng ${smallShadow} m; cây có bóng ${largeShadow} m cùng lúc trên đất phẳng. Hai tam giác được đặt chung chân để so sánh.`);
  }
  const pathTriangle = (() => {
    const p = fit([[0, -9], [0, 0], [12, 0]]), [A, B, C] = p, c = center(p);
    return spec(named(p, ['A', 'B', 'C']) + right(B, A, C) + side(A, B, c, '9 m') +
      side(B, C, c, '12 m') + line(A, C, true, orange) + side(A, C, c, 'd = ?'),
    'Đường đi A–B–C gồm hai đoạn vuông góc dài 9 m và 12 m; AC là khoảng cách thẳng.');
  })();
  lesson('g8-v2-c6-activity-2', [shadows(false), pathTriangle, shadows(true)]);

  repeat('g8-v1-c3-review-3', [key('g8-v1-b10', 'example:0'), key('g8-v1-b11', 'example:1'), key('g8-v1-b11', 'quiz')]);
  repeat('g8-v1-c3-review-5', [key('g8-v1-b12', 'example:0'), key('g8-v1-b12', 'example:1'), key('g8-v1-b12', 'quiz')]);
  repeat('g8-v1-c3-review-8', [key('g8-v1-b13', 'example:0'), key('g8-v1-b14', 'example:1'), key('g8-v1-b14', 'quiz')]);
  repeat('g8-v1-c3-review-9', [key('g8-v1-b10', 'example:0'), key('g8-v1-b14', 'example:1'), key('g8-v1-b12', 'quiz')]);
  ['g8-v1-c4-review-4', 'g8-v1-c4-review-5'].forEach(id => repeat(id,
    [key('g8-v1-b15', 'example:0'), key('g8-v1-b17', 'example:1'), key('g8-v1-b16', 'quiz')]));
  repeat('g8-v2-c2-review-7', [null, key('g8-v2-b29', 'example:1'), null]);
  repeat('g8-v2-c2-review-8', [null, key('g8-v2-b29', 'example:1'), key('g8-v2-b27', 'quiz')]);
  repeat('g8-v2-c4-review-3', [key('g8-v2-b33', 'example:0'), key('g8-v2-b34', 'example:1'), key('g8-v2-b34', 'quiz')]);
  repeat('g8-v2-c4-review-7', [key('g8-v2-b35', 'example:0'), key('g8-v2-b37', 'example:1'), key('g8-v2-b36', 'quiz')]);
  repeat('g8-v2-c4-review-8', [key('g8-v2-b33', 'example:0'), key('g8-v2-b37', 'example:1'), key('g8-v2-b35', 'quiz')]);
  ['g8-v2-c5-review-3', 'g8-v2-c5-review-4'].forEach(id => repeat(id,
    [key('g8-v2-b38', 'example:0'), key('g8-v2-b39', 'example:1'), key('g8-v2-b39', 'quiz')]));
  repeat('g8-v2-c7-review-1', [null, key('g8-v2-b39', 'example:1'), null]);

  window.GeometryExercises.register(8, registry);
})();
