(function () {
  'use strict';

  const green = '#16766a', pale = '#dceee3', gold = '#e4ac62';
  const blue = '#829ebe', ink = '#213c44', rad = Math.PI / 180;
  const escape = value => String(value).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
  const text = (x, y, value, size = 14, color = ink, anchor = 'middle') =>
    window.MathFormat && window.MathFormat.svgText
      ? window.MathFormat.svgText(x, y, value, size, color, anchor)
      : `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" text-anchor="${anchor}">${escape(value)}</text>`;
  const line = (a, b, color = green, dash = '') =>
    `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${color}" stroke-width="2"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  const circle = (p, r, fill = 'none', color = green) =>
    `<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="${fill}" stroke="${color}" stroke-width="2"/>`;
  const path = (d, fill = 'none', color = green) =>
    `<path d="${d}" fill="${fill}" stroke="${color}" stroke-width="2" stroke-linejoin="round"/>`;
  const poly = (points, fill = 'none', color = green) =>
    `<polygon points="${points.map(p => p.join(',')).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="2" stroke-linejoin="round"/>`;
  const dot = (p, label = '', dx = 0, dy = -10, color = green) =>
    circle(p, 3, color, color) + (label ? text(p[0] + dx, Math.max(40, Math.min(211, p[1] + dy)), label, 13, color) : '');
  const polar = (o, r, angle) => [o[0] + r * Math.cos(angle * rad), o[1] + r * Math.sin(angle * rad)];
  const distance = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const mix = (a, b, t) => a + (b - a) * t;
  const fmt = n => n.toFixed(2).replace('.', ',');
  const smooth = t => t * t * (3 - 2 * t);
  const wave = t => (1 - Math.cos(2 * Math.PI * t)) / 2;
  const unit = (a, b) => {
    const d = distance(a, b);
    return [(b[0] - a[0]) / d, (b[1] - a[1]) / d];
  };
  const foot = (p, a, b) => {
    const u = unit(a, b), d = (p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1];
    return [a[0] + d * u[0], a[1] + d * u[1]];
  };
  const right = (p, a, b) => {
    const u = unit(p, a), v = unit(p, b), s = 7;
    return path(`M ${p[0] + s * u[0]} ${p[1] + s * u[1]} L ${p[0] + s * (u[0] + v[0])} ${p[1] + s * (u[1] + v[1])} L ${p[0] + s * v[0]} ${p[1] + s * v[1]}`, 'none', gold);
  };
  const arc = (o, r, start, sweep, color = gold) => {
    const a = polar(o, r, start), b = polar(o, r, start + sweep);
    return path(`M ${a.join(' ')} A ${r} ${r} 0 ${Math.abs(sweep) > 180 ? 1 : 0} ${sweep >= 0 ? 1 : 0} ${b.join(' ')}`, 'none', color);
  };
  const angle = (a, p, b) => {
    const u = unit(p, a), v = unit(p, b);
    return Math.acos(Math.max(-1, Math.min(1, u[0] * v[0] + u[1] * v[1]))) / rad;
  };
  const angleMark = (a, p, b, color = gold) => {
    const start = Math.atan2(a[1] - p[1], a[0] - p[0]) / rad;
    const end = Math.atan2(b[1] - p[1], b[0] - p[0]) / rad;
    const sweep = ((end - start + 540) % 360) - 180;
    return arc(p, 17, start, sweep, color);
  };
  const scene = (heading, body, formulas, caption) => ({
    body: text(210, 20, heading, 16) + body +
      formulas.map((f, i) => text(210, 230 + i * 19, f, 14)).join(''),
    caption
  });

  function trig(t) {
    const alpha = 20 + 50 * wave(t), a = alpha * rad, c = 155;
    const A = [48, 194], B = [48 + c * Math.cos(a), 194];
    const C = [B[0], 194 - c * Math.sin(a)];
    let b = poly([A, B, C], pale) + right(B, A, C) + angleMark(B, A, C);
    b += dot(A, 'A', -12, 4) + dot(B, 'B', 10, 10) + dot(C, 'C', 10, -8);
    b += text((A[0] + B[0]) / 2, 213, 'kề', 13);
    b += text(B[0] + 18, (B[1] + C[1]) / 2, 'đối', 13);
    b += text((A[0] + C[0]) / 2 - 16, (A[1] + C[1]) / 2 - 10, 'huyền', 13);
    b += text(310, 64, `α = ${fmt(alpha)}°`) + text(310, 85, `β = ${fmt(90 - alpha)}°`);
    b += text(310, 112, `sin α = ${fmt(Math.sin(a))}`);
    b += text(310, 133, `cos α = ${fmt(Math.cos(a))}`);
    b += text(310, 154, `tan α = ${fmt(Math.tan(a))}`);
    b += text(310, 175, `cot α = ${fmt(1 / Math.tan(a))}`);
    return scene('Tỉ số lượng giác trong tam giác vuông', b,
      ['sin α = đối/huyền; cos α = kề/huyền', 'α + β = 90°; sin α = cos β; tan α = cot β'],
      'Đổi góc α, giữ cạnh huyền: đối = huyền × sin α, kề = huyền × cos α; đối² + kề² = huyền². Góc B luôn vuông. Các số hiển thị đã làm tròn.');
  }

  function height(t) {
    // Keep the object's height fixed while moving the observer.
    const e = 1.5, h = 8, d = 5 + 7 * wave(t), scale = 15;
    const ground = 205, x = 320, A = [x - d * scale, ground - e * scale];
    const B = [x, A[1]], C = [x, ground - h * scale];
    const alpha = Math.atan((h - e) / d) / rad;
    let b = line([65, ground], [355, ground], ink);
    b += poly([[x - 5, ground], [x + 5, ground], [x + 5, C[1]], [x - 5, C[1]]], pale);
    b += line(A, B, blue, '4 4') + line(A, C) + line(A, [A[0], ground], gold);
    b += right(B, A, C) + angleMark(B, A, C) + dot(A, 'Mắt', -13, -10);
    b += text((A[0] + x) / 2, 199, `d = ${fmt(d)} m`, 13);
    b += text(A[0] - 20, 206, 'e', 13) + text(350, 139, 'H', 14);
    b += text(160, 52, `α = ${fmt(alpha)}°; e = 1,50 m`);
    return scene('Đo gián tiếp chiều cao', b,
      ['H − e = d × tan α', 'H = d × tan α + e = 8,00 m'],
      'Người quan sát di chuyển trên mặt đất ngang; vật vẫn cao 8 m. Góc nâng và khoảng ngang phối hợp để giữ H không đổi.');
  }

  function circlePoints(t) {
    const O = [135, 121], R = 76, a = -90 + 360 * t;
    const M = polar(O, R, a), N = polar(O, R, a + 180);
    const rho = knots(t, [0.5, 1, 1.5, 1, 0.5]), P = [305, 121], Q = [305, 121 - 45 * rho];
    let b = circle(O, R) + line(N, M, green) + dot(O, 'O', -10, 15);
    b += dot(M, 'M', (M[0] - O[0]) * 0.15, (M[1] - O[1]) * 0.15);
    b += dot(N, 'N', (N[0] - O[0]) * 0.15, (N[1] - O[1]) * 0.15);
    const axis = a + 45, X = polar(O, R * 0.6, a + 85);
    const Y = polar(O, R * 0.6, 2 * axis - (a + 85));
    b += line(polar(O, 88, axis), polar(O, 88, axis + 180), blue, '4 4');
    b += dot(X) + dot(Y) + line(X, Y, gold, '3 3');
    b += circle(P, 45, 'none', blue) + line(P, Q, gold) + dot(P, 'I', 12, 8) + dot(Q, 'P', 12, -5);
    b += text(305, 188, `IP/R = ${fmt(rho)}`, 13);
    b += text(305, 207, rho < 1 ? 'P ở trong' : rho > 1 ? 'P ở ngoài' : 'P trên đường tròn', 13);
    return scene('Đường tròn, đường kính và đối xứng', b,
      ['OM = ON = R; MN = 2R', 'IP < R: trong; IP = R: trên; IP > R: ngoài'],
      'M chuyển động trên đường tròn với OM không đổi. N đối xứng M qua O; hai chấm nhỏ đối xứng qua trục nét đứt. Bên phải so sánh khoảng cách với bán kính.');
  }

  function arcs(t, inscribed = false, diameter = false) {
    const O = [152, 123], R = 77, n = diameter ? 180 : 40 + 120 * wave(t);
    const A = polar(O, R, 90 - n / 2), B = polar(O, R, 90 + n / 2);
    const C = polar(O, R, 245 + 50 * t), D = polar(O, R, 310 + 20 * t);
    let b = circle(O, R) + arc(O, R, 90 - n / 2, n);
    b += line(O, A, blue) + line(O, B, blue) + dot(O, 'O', -10, -7);
    b += dot(A, 'A', 12, 12) + dot(B, 'B', -12, 12);
    if (inscribed) {
      b += line(C, A) + line(C, B) + dot(C, 'C', 0, -12) + angleMark(A, C, B);
      b += line(D, A, blue, '4 4') + line(D, B, blue, '4 4') + dot(D, 'D', 12, -8);
      if (diameter) b += right(C, A, B);
      b += text(325, 84, `Cung AB: ${fmt(n)}°`);
      b += text(325, 112, `∠ACB = ${fmt(n / 2)}°`);
      b += text(325, 140, `∠ADB = ${fmt(n / 2)}°`);
    } else {
      b += line(A, B) + angleMark(A, O, B);
      b += text(325, 77, `Cung nhỏ: ${fmt(n)}°`, 13);
      b += text(325, 104, `Cung lớn: ${fmt(360 - n)}°`, 13);
      b += text(325, 137, `Dây/R = ${fmt(2 * Math.sin(n * rad / 2))}`, 13);
    }
    return scene(inscribed ? 'Góc nội tiếp và cung bị chắn' : 'Cung, dây và góc ở tâm', b,
      inscribed ? ['∠ACB = ∠ADB = số đo cung AB/2', diameter ? 'AB = 2R ⇒ góc nội tiếp bằng 90°' : 'Cung vàng AB không chứa C hoặc D']
        : ['Số đo cung nhỏ AB = ∠AOB', 'Cung nhỏ tăng ⇒ độ dài dây tăng (cùng R)'],
      inscribed ? 'C và D luôn trên cung còn lại: hai góc cùng chắn cung vàng bằng nhau, bằng nửa số đo cung. Đổi đỉnh không làm đổi quan hệ.'
        : 'Hai đầu dây luôn trên cùng đường tròn. Góc ở tâm và cung nhỏ tăng cùng nhau; cung lớn là phần còn lại.');
  }

  function sector(t) {
    const O = [108, 123], R = 65, n = 30 + 300 * wave(t), a = polar(O, R, -90);
    const bEnd = polar(O, R, n - 90), I = [310, 123], r = 20 + 30 * wave(t);
    let b = circle(O, R, 'none', blue);
    b += path(`M ${O.join(' ')} L ${a.join(' ')} A ${R} ${R} 0 ${n > 180 ? 1 : 0} 1 ${bEnd.join(' ')} Z`, pale);
    b += arc(O, R, -90, n) + dot(O, 'O', -10, 15);
    b += text(108, 207, `n = ${fmt(n)}°; R = 6`, 13);
    b += circle(I, 65, pale) + circle(I, r, '#ffffff', gold);
    b += line(I, [375, 123]) + line(I, [310, 123 - r], gold);
    b += text(310, 207, `R = 6; r = ${fmt(r * 6 / 65)}`, 13);
    return scene('Cung, quạt tròn và vành khuyên', b,
      [`l = πRn/180; S quạt = πR²n/360`, `S vành = π(R² − r²); 0 < r < R`],
      `Quạt chiếm ${fmt(n / 3.6)}% vòng tròn; độ dài cung và diện tích quạt cùng tỉ phần n/360. Vành khuyên bên phải thay đổi bán kính trong, không đổi bán kính ngoài.`);
  }

  // A dwell at each knot makes exact tangencies reachable by slider and autoplay.
  function knots(t, values) {
    const z = t * (values.length - 1), i = Math.min(values.length - 2, Math.floor(z));
    const u = z - i;
    return mix(values[i], values[i + 1], smooth(Math.max(0, Math.min(1, (u - 0.2) / 0.6))));
  }

  function lineCircle(t) {
    const O = [155, 121], R = 66, d = knots(t, [91, 66, 25, 66, 91]), x = O[0] + d;
    const H = [x, O[1]];
    let b = circle(O, R) + line([x, 39], [x, 207], gold);
    b += line(O, H, blue) + dot(O, 'O', -12, 14) + dot(H, 'H', 13, 5);
    b += right(H, O, [x, 39]);
    let status;
    if (d < R) {
      const h = Math.sqrt(R * R - d * d);
      b += dot([x, O[1] - h], 'A', 14, -7) + dot([x, O[1] + h], 'B', 14, 15);
      status = 'd < R: 2 điểm chung';
    } else if (d === R) {
      b += dot(H, 'T', 0, -12);
      status = 'd = R: 1 tiếp điểm';
    } else status = 'd > R: 0 điểm chung';
    b += text(333, 95, `d/R = ${fmt(d / R)}`, 13) + text(333, 121, 'OH ⟂ đường thẳng', 12);
    return scene('Đường thẳng và đường tròn', b,
      [status, 'd = OH; tiếp tuyến tại T vuông góc OT'],
      'Đường thẳng tiến vào rồi ra khỏi đường tròn. Các chấm là giao điểm tính từ phương trình đường tròn; tại d = R chúng hợp thành đúng một tiếp điểm.');
  }

  function tangents(t) {
    const O = [117, 123], R = 65, d = 130 + 85 * wave(t), P = [117 + d, 123];
    const dx = R * R / d, dy = Math.sqrt(R * R - dx * dx);
    const A = [117 + dx, 123 - dy], B = [117 + dx, 123 + dy];
    let b = circle(O, R) + line(O, P, blue, '4 4');
    for (const T of [A, B]) b += line(O, T, gold) + line(P, T) + right(T, O, P);
    b += dot(O, 'O', -12, 15) + dot(P, 'P', 12, 5) + dot(A, 'A', 4, -12) + dot(B, 'B', 4, 18);
    b += angleMark(A, P, O) + angleMark(O, P, B);
    return scene('Hai tiếp tuyến từ một điểm ngoài', b,
      ['PA = PB; OA ⟂ PA; OB ⟂ PB', `PO phân giác ∠APB; PA/R = ${fmt(Math.sqrt(d * d - R * R) / R)}`],
      'P di chuyển nhưng luôn ở ngoài đường tròn. Hai tiếp điểm được tính chính xác; tam giác OAP luôn vuông và PA² = OP² − R².');
  }

  function twoCircles(t) {
    const O = [127, 123], R = 70;
    let r = 43, d;
    if (t <= 0.8) d = knots(t / 0.8, [140, 113, 65, 27, 12, 0]);
    else {
      d = 0;
      r = knots((t - 0.8) / 0.2, [43, 70]);
    }
    const I = [O[0] + d, O[1]];
    let b = circle(O, R) + circle(I, r, 'none', gold) + line(O, I, blue, '4 4');
    b += dot(O, d === 0 ? 'O = I' : 'O', -15, 16);
    if (d !== 0) b += dot(I, 'I', 10, 16);
    let status, rule;
    if (d === 0) {
      status = R === r ? 'Trùng nhau: vô số điểm chung' : 'Đồng tâm: 0 điểm chung';
      rule = R === r ? 'd = 0; R = r' : 'd = 0; R ≠ r';
    } else if (d > R + r || d < R - r) {
      status = d > R + r ? 'Ngoài nhau: 0 điểm chung' : 'Chứa nhau: 0 điểm chung';
      rule = d > R + r ? 'd > R + r' : '0 < d < R − r';
    } else {
      const x = (R * R - r * r + d * d) / (2 * d);
      const h = Math.sqrt(Math.max(0, R * R - x * x));
      const tangent = d === R + r || d === R - r;
      b += dot([O[0] + x, O[1] - h], tangent ? 'T' : 'A', 0, -12);
      if (!tangent) b += dot([O[0] + x, O[1] + h], 'B', 0, 18);
      status = tangent ? 'Tiếp xúc: 1 điểm chung' : 'Cắt nhau: 2 điểm chung';
      rule = tangent ? (d === R + r ? 'd = R + r' : 'd = R − r > 0') : 'R − r < d < R + r';
    }
    b += text(340, 69, `R = ${fmt(R / 10)}`, 13) + text(340, 91, `r = ${fmt(r / 10)}`, 13);
    b += text(340, 113, `d = ${fmt(d / 10)}`, 13);
    return scene('Vị trí tương đối của hai đường tròn', b, [status, rule],
      'Khoảng cách tâm giảm qua tổng và hiệu bán kính, rồi tới đồng tâm. Cuối cùng bán kính nhỏ tăng tới R để hai đường tròn trùng nhau. Chỉ vẽ các giao điểm thực.');
  }

  function centers(t, rightTriangle = false) {
    const O = [150, 122], R = 77, s = 25 * wave(t);
    const pts = rightTriangle
      ? [polar(O, R, -125 + 70 * t), polar(O, R, 0), polar(O, R, 180)]
      : [polar(O, R, -90), polar(O, R, 30 + s), polar(O, R, 150 - s)];
    const [A, B, C] = pts;
    const weights = [distance(B, C), distance(C, A), distance(A, B)];
    const perimeter = weights.reduce((a, b) => a + b, 0);
    const I = [0, 1].map(k => pts.reduce((sum, p, i) => sum + p[k] * weights[i], 0) / perimeter);
    const r = distance(I, foot(I, B, C));
    let b = circle(O, R, 'none', blue) + poly(pts) + circle(I, r, 'none', gold);
    for (let i = 0; i < 3; i++) {
      const a = pts[i], c = pts[(i + 1) % 3], midpoint = [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2];
      // Include O, also when it is the midpoint of the hypotenuse.
      const u = distance(midpoint, O) > 0.001 ? unit(midpoint, O) : [-unit(a, c)[1], unit(a, c)[0]];
      const end = [O[0] + u[0] * 18, O[1] + u[1] * 18];
      const other = [midpoint[0] - u[0] * 8, midpoint[1] - u[1] * 8];
      b += line(other, end, blue, '4 4') + right(midpoint, a, end);
      const F = foot(I, a, c);
      b += line(I, F, gold) + right(F, I, a) + dot(F, '', 0, 0, gold);
      const opposite = pts[(i + 2) % 3], uBis = unit(opposite, I);
      b += line(opposite, [I[0] + uBis[0] * 18, I[1] + uBis[1] * 18], gold, '3 4');
      b += dot(a, ['A', 'B', 'C'][i], (a[0] - O[0]) * 0.15, (a[1] - O[1]) * 0.15);
    }
    b += dot(O, 'O', -13, -10, blue) + dot(I, 'I', 13, 15, gold);
    if (rightTriangle) b += right(A, B, C);
    b += text(326, 67, 'O: trung trực', 13, blue) + text(326, 94, 'I: phân giác', 13, gold);
    b += text(326, 128, `R/r = ${fmt(R / r)}`, 13);
    b += text(326, 160, rightTriangle ? 'O là trung điểm BC' : s === 0 ? 'Tam giác đều: R = 2r' : 'Tam giác thay đổi', 12);
    return scene('Ngoại tiếp và nội tiếp tam giác', b,
      ['OA = OB = OC = R', 'Khoảng cách từ I đến ba cạnh đều bằng r'],
      'Xanh: trung trực và đường tròn qua ba đỉnh. Vàng: phân giác trong và đường tròn tiếp xúc ba cạnh; bán kính tới tiếp điểm vuông góc cạnh. Các tâm được dựng theo quan hệ thực.');
  }

  function cyclic(t) {
    const O = [153, 123], R = 76, s = wave(t);
    const pts = [-145, -35 + 25 * s, 45, 135 - 20 * s].map(a => polar(O, R, a));
    let b = circle(O, R, 'none', blue) + poly(pts, pale);
    const angles = pts.map((p, i) => angle(pts[(i + 3) % 4], p, pts[(i + 1) % 4]));
    pts.forEach((p, i) => {
      b += dot(p, ['A', 'B', 'C', 'D'][i], (p[0] - O[0]) * 0.17, (p[1] - O[1]) * 0.17);
      b += angleMark(pts[(i + 3) % 4], p, pts[(i + 1) % 4], i % 2 ? blue : gold);
    });
    b += text(326, 76, `∠A = ${fmt(angles[0])}°`, 13);
    b += text(326, 103, `∠C = ${fmt(angles[2])}°`, 13);
    b += text(326, 143, `∠B = ${fmt(angles[1])}°`, 13);
    b += text(326, 170, `∠D = ${fmt(angles[3])}°`, 13);
    return scene('Tứ giác nội tiếp: hai cặp góc đối', b,
      ['∠A + ∠C = 180°; ∠B + ∠D = 180°', 'Tứ giác lồi có một cặp góc đối bù ⇔ nội tiếp'],
      'B và D di chuyển trên đường tròn; thứ tự bốn đỉnh luôn giữ nguyên nên tứ giác luôn lồi. Hai cặp góc đối thay đổi nhưng luôn bù nhau.');
  }

  function polygon(t, n = 6) {
    const O = [145, 123], R = 76, rotation = 360 * t / n;
    const vertices = turn => Array.from({ length: n }, (_, i) => polar(O, R, -90 + 360 * i / n + turn));
    const original = vertices(0), moving = vertices(rotation);
    let b = circle(O, R, 'none', blue) + poly(original, 'none', blue) + poly(moving, pale);
    b += line(O, moving[0], gold) + line(O, moving[1], gold) + dot(O, 'O', -12, 14);
    b += dot(original[1], 'B', 13, -10, blue) + dot(moving[0], 'A′', 0, -12, gold);
    b += angleMark(moving[0], O, moving[1]);
    b += text(322, 72, `${n} cạnh bằng nhau`);
    b += text(322, 103, `${n} góc bằng nhau`);
    b += text(322, 138, `Quay: ${fmt(rotation)}°`);
    b += text(322, 170, t === 0 || t === 1 ? 'Trùng hình ban đầu' : 'Đang quay quanh O', 13);
    return scene('Đa giác đều và phép quay', b,
      [`Góc ở tâm = 360°/${n} = ${fmt(360 / n)}°`, `Góc trong = (${n} − 2) × 180°/${n} = ${fmt((n - 2) * 180 / n)}°`],
      `Quay thật một bước ${fmt(360 / n)}° quanh O: đỉnh A tới vị trí B và đa giác trùng chính nó ở cuối bước. Trong chuyển động, cạnh và góc vẫn bằng nhau.`);
  }

  const ellipse = (p, rx, ry, fill = 'none', color = green, dash = '') =>
    `<ellipse cx="${p[0]}" cy="${p[1]}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${color}" stroke-width="2"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  function solids(t) {
    const phi = 2 * Math.PI * t, r = 45, h = 115, depth = 0.28;
    const project = (x, y, z, center) => [center + x, 187 - y - depth * z];
    let b = '';
    for (const [x, cone] of [[105, false], [307, true]]) {
      const bottom = [x, 187], top = [x, 187 - h];
      if (cone) b += poly([[x - r, 187], top, [x + r, 187]], pale);
      else b += poly([[x - r, 187], [x - r, top[1]], [x + r, top[1]], [x + r, 187]], pale);
      b += ellipse(bottom, r, depth * r);
      if (!cone) b += ellipse(top, r, depth * r, pale);
      b += line(bottom, top, blue, '4 4');
      const P = project(r * Math.cos(phi), 0, r * Math.sin(phi), x);
      const Q = cone ? top : project(r * Math.cos(phi), h, r * Math.sin(phi), x);
      // This generator is the rotated side of the rectangle / right triangle.
      b += poly([bottom, P, Q, top], 'none', gold);
      b += line(P, Q, gold, Math.sin(phi) > 0 ? '4 4' : '');
      b += dot(P, '', 0, 0, gold) + dot(Q, '', 0, 0, gold);
      b += text(x - 12, 133, 'h', 13, blue) + text(x + 18, 205, 'r', 13, gold);
      if (cone) b += text(x + 54, 123, 'l', 14, gold);
      b += text(x, 46, cone ? 'Tam giác vuông → nón' : 'Hình chữ nhật → trụ', 13);
    }
    return scene('Quay quanh trục: hình trụ và hình nón', b,
      ['Trụ: Sxq = 2πrh; V = πr²h', 'Nón: l² = r² + h²; Sxq = πrl; V = πr²h/3'],
      'Đường sinh vàng quay quanh trục thẳng đứng, quét mặt trụ hoặc mặt nón. Hai khối có cùng r, h nên thể tích nón bằng một phần ba trụ. Diện tích toàn phần: trụ cộng 2πr², nón cộng πr².');
  }

  function sphere(t) {
    const O = [142, 123], R = 77, z = 65 * Math.sin(2 * Math.PI * t);
    const rho = Math.sqrt(R * R - z * z), y = O[1] - z;
    let b = circle(O, R, pale) + ellipse(O, R, 18, 'none', blue, '4 4');
    b += ellipse([O[0], y], rho, rho * 0.22, '#ffffff', gold);
    b += line(O, [O[0], y], blue, '4 4') + line([O[0], y], [O[0] + rho, y], gold);
    b += line(O, [O[0] + rho, y]) + dot(O, 'O', -12, 15);
    if (Math.abs(z) > 1) b += right([O[0], y], O, [O[0] + rho, y]);
    const I = [321, 123], factor = 0.65;
    b += circle(I, R * factor, 'none', blue) + circle(I, rho * factor, pale, gold);
    b += line(I, [I[0] + rho * factor, I[1]], gold);
    b += text(321, 45, 'Thiết diện thật', 13) + text(321, 198, `ρ/R = ${fmt(rho / R)}`, 13);
    return scene('Mặt cầu, hình cầu và thiết diện', b,
      ['ρ² = R² − z²; z = 0 ⇒ ρ = R', 'S mặt cầu = 4πR²; V hình cầu = 4πR³/3'],
      'Mặt phẳng ngang di chuyển cách tâm một khoảng |z|. Thiết diện là hình tròn bán kính ρ; hình bên phải nhìn vuông góc mặt phẳng cắt. Qua tâm cho hình tròn lớn nhất; thiết diện không phải toàn bộ mặt cầu.');
  }

  function construction(t) {
    const A = [102, 184], B = [225 + 16 * wave(t), 184 - 16 * wave(t)];
    const d = distance(A, B), M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
    const u = unit(A, B), v = [u[1], -u[0]];
    const C = [M[0] + v[0] * d * Math.sqrt(3) / 2, M[1] + v[1] * d * Math.sqrt(3) / 2];
    const P = [M[0] + v[0] * (25 + 40 * wave(t)), M[1] + v[1] * (25 + 40 * wave(t))];
    // The full equal-radius circles are large; show their relevant intersecting arcs.
    const direction = Math.atan2(B[1] - A[1], B[0] - A[0]) / rad;
    let b = arc(A, d, direction - 85, 90, blue) + arc(B, d, direction + 175, 90, gold);
    b += poly([A, B, C]) + line([M[0] - v[0] * 35, M[1] - v[1] * 35], [M[0] + v[0] * 130, M[1] + v[1] * 130], blue, '4 4');
    b += line(P, A, gold) + line(P, B, gold) + right(M, A, P);
    b += dot(A, 'A', -12, 12) + dot(B, 'B', 12, 12) + dot(C, 'C', 0, -12);
    b += dot(M, 'M', 0, 17) + dot(P, 'P', 14, 0, gold);
    b += text(330, 77, 'AC = BC = AB', 13) + text(330, 105, 'AM = MB', 13);
    b += text(330, 133, 'PM ⟂ AB', 13) + text(330, 161, 'PA = PB', 13);
    return scene('Phép dựng giữ quan hệ khi kéo điểm', b,
      ['C: giao hai cung tâm A, B cùng bán kính AB', 'Trung trực AB = tập hợp các điểm P có PA = PB'],
      'Kéo B: C vẫn là đỉnh tam giác đều được dựng bằng hai đường tròn bán kính AB. P luôn thuộc trung trực thực của AB, không phải đường vẽ giống bằng mắt.');
  }

  function sequence(parts) {
    return t => {
      const index = Math.min(parts.length - 1, Math.floor(t * parts.length));
      const local = t === 1 ? 1 : t * parts.length - index;
      const result = parts[index](local);
      return { body: result.body, caption: `Mô hình ${index + 1}/${parts.length}. ${result.caption}` };
    };
  }

  const registry = {};
  function add(id, title, frame, interactive, duration = 10000, printProgress = 0.5) {
    registry[id] = {
      title,
      frame(t) {
        const progress = Number.isFinite(t) ? Math.max(0, Math.min(1, t)) : 0;
        return frame(progress);
      },
      duration,
      interactive,
      printProgress
    };
  }
  const inscribed = t => arcs(t, true);
  const semicircle = t => arcs(t, true, true);
  const rightCenters = t => centers(t, true);
  const octagon = t => polygon(t, 8);
  add('g9-v1-b11', 'Tỉ số lượng giác của góc nhọn', trig, 'Thay đổi góc nhọn');
  add('g9-v1-b12', 'Hệ thức cạnh, góc và đo chiều cao', sequence([trig, height]), 'Góc và vị trí quan sát', 18000, 0.75);
  add('g9-v1-c4-review79', 'Ôn giải tam giác vuông', trig, 'Thay đổi góc nhọn');
  add('g9-v1-c4-review81', 'Ôn đo chiều cao và khoảng cách', height, 'Di chuyển điểm quan sát');
  add('g9-v1-b13', 'Đường tròn và tính đối xứng', circlePoints, 'Di chuyển điểm và trục đối xứng', 10000, 0.25);
  add('g9-v1-b14', 'Cung, dây và góc ở tâm', arcs, 'Thay đổi góc ở tâm');
  add('g9-v1-b15', 'Cung tròn, quạt tròn và vành khuyên', sector, 'Thay đổi góc quạt và bán kính trong');
  add('g9-v1-c5-review96', 'Ôn cung, quạt tròn và vành khuyên', sector, 'Thay đổi tỉ phần hình tròn');
  add('g9-v1-b16', 'Đường thẳng, đường tròn và tiếp tuyến', sequence([lineCircle, tangents]), 'Khoảng cách và hai tiếp tuyến', 20000, 0.125);
  add('g9-v1-b17', 'Vị trí tương đối của hai đường tròn', twoCircles, 'Thay đổi khoảng cách tâm và bán kính', 18000, 0.32);
  add('g9-v1-c5-review108', 'Ôn số điểm chung', sequence([lineCircle, twoCircles]), 'Khảo sát các vị trí tương đối', 24000, 0.66);
  add('g9-v1-c5-review112', 'Ôn đường tròn, tiếp tuyến và quạt', sequence([circlePoints, tangents, sector]), 'Điểm, tiếp tuyến và quạt tròn', 24000, 0.5);
  add('g9-v1-cactivities-activity116', 'Thực hành đo chiều cao và khoảng cách', height, 'Di chuyển vị trí đo');
  add('g9-v2-b27', 'Góc nội tiếp và góc chắn đường kính', sequence([inscribed, semicircle]), 'Thay đổi cung và đỉnh góc', 18000, 0.25);
  add('g9-v2-b28', 'Đường tròn ngoại tiếp và nội tiếp tam giác', sequence([centers, rightCenters]), 'Thay đổi tam giác', 18000, 0.25);
  add('g9-v2-c9-review78', 'Ôn góc nội tiếp và tâm tam giác', sequence([inscribed, rightCenters]), 'Cung bị chắn và tâm tam giác', 18000, 0.75);
  add('g9-v2-b29', 'Tứ giác nội tiếp', cyclic, 'Di chuyển các đỉnh trên đường tròn');
  add('g9-v2-b30', 'Đa giác đều và phép quay', sequence([polygon, octagon]), 'Quay lục giác và bát giác', 18000, 0.5);
  add('g9-v2-c9-review90', 'Ôn tứ giác nội tiếp và đa giác đều', sequence([cyclic, polygon]), 'Góc đối và phép quay', 18000, 0.25);
  add('g9-v2-c9-review92', 'Ôn góc, tâm và đa giác trên đường tròn', sequence([semicircle, centers, polygon]), 'Góc nội tiếp, các tâm và phép quay', 24000, 0.5);
  add('g9-v2-b31', 'Hình trụ và hình nón tròn xoay', solids, 'Quay mặt phẳng sinh', 10000, 0.125);
  add('g9-v2-b32', 'Hình cầu và thiết diện', sphere, 'Di chuyển mặt phẳng cắt', 10000, 0.5);
  add('g9-v2-c10-review106', 'Ôn thể tích trụ, nón và cầu', sequence([solids, sphere]), 'Khối tròn xoay và thiết diện cầu', 18000, 0.75);
  add('g9-v2-c10-review108', 'Ôn diện tích và thể tích hình khối', sequence([solids, sphere]), 'Đường sinh và thiết diện', 18000, 0.0625);
  add('g9-v2-cactivities-activity115', 'Thực hành dựng hình theo quan hệ', construction, 'Kéo điểm B và điểm trên trung trực', 10000, 0.25);
  add('g9-v2-cyear-review127', 'Ôn cuối năm: phần hình học', sequence([height, cyclic, solids, sphere]), 'Ôn các mô hình hình học', 32000, 0.53125);

  window.GeometryDefinitions.register(9, registry);
})();
