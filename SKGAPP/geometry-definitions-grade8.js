(function () {
  'use strict';

  const green = '#16766a', pale = '#dceee3', gold = '#d18b36', blue = '#557da6', ink = '#213c44';
  const escape = value => String(value).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
  const text = (x, y, value, size = 16, color = ink) =>
    `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="middle" font-family="system-ui, sans-serif">${escape(value)}</text>`;
  const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
  const mul = (a, k) => [a[0] * k, a[1] * k];
  const mix = (a, b, k) => add(a, mul(sub(b, a), k));
  const length = a => Math.hypot(a[0], a[1]);
  const unit = a => mul(a, 1 / length(a));
  const distance = (a, b) => length(sub(a, b));
  const wave = t => (1 - Math.cos(2 * Math.PI * t)) / 2;
  const number = n => n.toFixed(2).replace('.', ',');
  const line = (a, b, color = green, dashed = false) =>
    `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${color}" stroke-width="2.3"${dashed ? ' stroke-dasharray="5 4"' : ''}/>`;
  const polygon = (points, fill = pale, color = green) =>
    `<polygon points="${points.map(p => p.join(',')).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="2.3" stroke-linejoin="round"/>`;
  const dot = p => `<circle cx="${p[0]}" cy="${p[1]}" r="3" fill="${gold}"/>`;
  const label = (p, name, dx = 0, dy = 0) => text(p[0] + dx, p[1] + dy, name, 15);
  function tick(a, b, count = 1, color = green) {
    const u = unit(sub(b, a)), normal = [-u[1], u[0]], middle = mix(a, b, 0.5);
    let body = '';
    for (let i = 0; i < count; i++) {
      const p = add(middle, mul(u, (i - (count - 1) / 2) * 5));
      body += line(add(p, mul(normal, -5)), add(p, mul(normal, 5)), color);
    }
    return body;
  }
  function parallel(a, b, count = 1) {
    const u = unit(sub(b, a)), normal = [-u[1], u[0]], middle = mix(a, b, 0.5);
    let body = '';
    for (let i = 0; i < count; i++) {
      const p = add(middle, mul(u, (i - (count - 1) / 2) * 9));
      body += line(add(p, add(mul(u, -5), mul(normal, -4))), p) +
        line(add(p, add(mul(u, -5), mul(normal, 4))), p);
    }
    return body;
  }
  function right(p, a, b, size = 10) {
    const u = mul(unit(sub(a, p)), size), v = mul(unit(sub(b, p)), size);
    return line(add(p, u), add(add(p, u), v), gold) +
      line(add(add(p, u), v), add(p, v), gold);
  }
  function arc(p, a, b, radius = 19, color = gold) {
    const u = unit(sub(a, p)), v = unit(sub(b, p));
    const start = add(p, mul(u, radius)), end = add(p, mul(v, radius));
    const sweep = u[0] * v[1] - u[1] * v[0] > 0 ? 1 : 0;
    return `<path d="M${start.join(' ')} A${radius} ${radius} 0 0 ${sweep} ${end.join(' ')}" fill="none" stroke="${color}" stroke-width="2"/>`;
  }
  function angle(p, a, b) {
    const u = unit(sub(a, p)), v = unit(sub(b, p));
    return Math.acos(Math.max(-1, Math.min(1, u[0] * v[0] + u[1] * v[1]))) * 180 / Math.PI;
  }
  const frame = (body, caption) => ({ body, caption });

  function quadrilateral(type, t, cx = 210, small = false) {
    const w = wave(t), scale = small ? 0.56 : 1;
    const cy = small ? 116 : 119;
    let raw;
    if (type === 'plain') raw = [[-112 + 25 * w, -65], [89, -75 + 20 * w], [122 - 20 * w, 65], [-122, 72 - 15 * w]];
    if (type === 'trap') raw = [[-66 + 12 * w, -61], [66 - 12 * w, -61], [119, 66], [-119, 66]];
    if (type === 'generaltrap') raw = [[-90 + 58 * w, -61], [35 + 58 * w, -61], [119, 66], [-119, 66]];
    if (type === 'para') {
      const skew = -38 + 76 * w;
      raw = [[-93 + skew, -61], [93 + skew, -61], [93 - skew, 61], [-93 - skew, 61]];
    }
    if (type === 'rect') {
      const a = 91 + 24 * w, b = 65 - 15 * w;
      raw = [[-a, -b], [a, -b], [a, b], [-a, b]];
    }
    if (type === 'rhomb') {
      const a = 110 - 23 * w, b = 48 + 32 * w;
      raw = [[0, -b], [a, 0], [0, b], [-a, 0]];
    }
    if (type === 'square') {
      const a = 60 + 18 * w;
      raw = [[-a, -a], [a, -a], [a, a], [-a, a]];
    }
    const p = raw.map(v => add([cx, cy], mul(v, scale)));
    let body = polygon(p);
    p.forEach((v, i) => {
      const offset = mul(unit(sub(v, [cx, cy])), 17);
      body += label(v, 'ABCD'[i], offset[0], offset[1] + 5);
    });
    body += line(p[0], p[2], blue, true) + line(p[1], p[3], blue, true);
    if (type === 'plain') {
      p.forEach((v, i) => { body += arc(v, p[(i + 3) % 4], p[(i + 1) % 4], 16); });
      const angles = p.map((v, i) => angle(v, p[(i + 3) % 4], p[(i + 1) % 4]));
      body += text(cx, 220, angles.map(a => number(a) + '°').join(' + '), 15) +
        text(cx, 246, 'Tổng bốn góc luôn bằng 360°', 16);
    }
    if (['trap', 'generaltrap', 'para', 'rect', 'square'].includes(type)) {
      body += parallel(p[0], p[1]) + parallel(p[3], p[2]);
    }
    if (type === 'generaltrap') body += text(cx, 202, 'AB ∥ CD', 14);
    if (['para', 'rect', 'square'].includes(type)) {
      body += parallel(p[0], p[3], 2) + parallel(p[1], p[2], 2);
    }
    if (type === 'trap') {
      body += arc(p[0], p[1], p[3]) + arc(p[1], p[2], p[0]) +
        tick(p[0], p[3]) + tick(p[1], p[2]) +
        text(cx, small ? 202 : 220, 'AB ∥ CD; ∠A = ∠B', small ? 14 : 16);
      if (!small) body += text(cx, 246, 'AD = BC; AC = BD');
    }
    if (['para', 'rect', 'rhomb', 'square'].includes(type)) {
      body += dot([cx, cy]) + label([cx, cy], 'O', 12, -9);
    }
    if (['rect', 'square'].includes(type)) {
      p.forEach((v, i) => { body += right(v, p[(i + 3) % 4], p[(i + 1) % 4], small ? 7 : 11); });
    }
    if (['rhomb', 'square'].includes(type)) {
      p.forEach((v, i) => { body += tick(v, p[(i + 1) % 4]); });
      body += right([cx, cy], p[1], p[2], 8);
    }
    if (type === 'para') {
      // Half-diagonal marks identify the equal pairs, not the whole diagonals.
      body += tick(p[0], [cx, cy], 1, blue) + tick([cx, cy], p[2], 1, blue) +
        tick(p[1], [cx, cy], 2, gold) + tick([cx, cy], p[3], 2, gold);
      p.forEach((v, i) => {
        body += arc(v, p[(i + 3) % 4], p[(i + 1) % 4], small ? 10 : 18, i % 2 ? gold : blue);
      });
      body += text(cx, small ? 191 : 221, 'AB ∥ CD; AD ∥ BC', small ? 14 : 16);
      if (!small) body += text(cx, 247, 'OA = OC; OB = OD; góc đối bằng nhau');
    }
    if (type === 'rect') {
      body += text(cx, small ? 191 : 220, 'Bốn góc vuông', small ? 14 : 16);
      if (!small) body += text(cx, 246, 'AC = BD; OA = OC; OB = OD');
    }
    if (type === 'rhomb' || type === 'square') {
      body += text(cx, small ? 202 : 223, type === 'rhomb' ? 'Bốn cạnh bằng nhau' : 'Cạnh bằng; góc vuông', small ? 14 : 16);
    }
    return body;
  }
  function quadFrame(type, t) {
    if (type === 'trap') return frame(
      text(108, 26, 'Hình thang') + text(312, 26, 'Hình thang cân') +
      quadrilateral('generaltrap', t, 108, true) + quadrilateral('trap', t, 312, true) +
      text(210, 242, 'Hình thang cân: AD = BC; AC = BD', 16),
      'Cả hai hình giữ hai đáy song song. Hình thang cân còn giữ hai góc kề mỗi đáy, hai cạnh bên và hai đường chéo bằng nhau.');
    if (type === 'both') return frame(
      text(108, 26, 'Hình thoi') + text(312, 26, 'Hình vuông') +
      quadrilateral('rhomb', t, 108, true) + quadrilateral('square', t, 312, true),
      'Hình thoi đổi góc nhưng giữ bốn cạnh bằng nhau; hình vuông đổi kích thước, giữ thêm bốn góc vuông.');
    return frame(quadrilateral(type, t), {
      plain: 'Các đỉnh di chuyển vẫn tạo tứ giác lồi; đường chéo chia hình thành hai tam giác, tổng góc là 360°.',
      trap: 'Hai đáy luôn song song; hai góc kề mỗi đáy bằng nhau, hai cạnh bên và hai đường chéo bằng nhau.',
      para: 'Kéo nghiêng hình: cạnh đối vẫn song song và bằng nhau, góc đối bằng nhau, hai đường chéo vẫn chia đôi nhau.',
      rect: 'Chiều dài và chiều rộng thay đổi độc lập; bốn góc vẫn vuông và hai đường chéo vẫn bằng nhau.'
    }[type]);
  }

  function triangleFrame(mode, t) {
    const w = wave(t), a = [155 + 95 * w, 40], b = [65 - 12 * w, 180], c = [346 + 12 * w, 180];
    let body = polygon([a, b, c]) + label(a, 'A', 0, -13) + label(b, 'B', -13, 16) + label(c, 'C', 13, 16);
    if (mode === 'bisector') {
      const ab = distance(a, b), ac = distance(a, c), d = mix(b, c, ab / (ab + ac));
      const ratio = ab / ac;
      body += line(a, d, gold) + dot(d) + label(d, 'D', 0, 19) +
        arc(a, b, d, 24) + arc(a, d, c, 24) +
        text(210, 222, 'BD/DC = AB/AC = ' + number(ratio), 18);
      return frame(body, 'A di chuyển; AD luôn chia đôi góc A. D được dựng theo BD/DC = AB/AC, không ép D thành trung điểm.');
    }
    const k = mode === 'mid' ? 0.5 : 0.23 + 0.5 * w;
    const d = mix(a, b, k), e = mix(a, c, k), names = mode === 'mid' ? ['M', 'N'] : ['D', 'E'];
    body += line(d, e, gold) + dot(d) + dot(e) + label(d, names[0], -18, 0) + label(e, names[1], 18, 0) +
      parallel(d, e) + parallel(b, c);
    if (mode === 'mid') {
      body += tick(a, d) + tick(d, b) + tick(a, e, 2) + tick(e, c, 2) +
        text(210, 224, 'AM = MB; AN = NC; MN = BC/2', 17);
      return frame(body, 'Tam giác đổi hình nhưng M, N luôn là hai trung điểm: MN song song BC và bằng một nửa BC.');
    }
    body += text(210, 218, 'AD/AB = AE/AC = DE/BC = ' + number(k), 17) +
      text(210, 246, 'DE ∥ BC ⇔ AD/DB = AE/EC', 16);
    return frame(body, 'Đường DE trượt song song BC: ba tỉ số cùng thay đổi. Ngược lại, lấy cùng tỉ lệ trên AB và AC luôn cho DE song song BC.');
  }

  function similarFrame(t, mode = 'triangles') {
    const w = wave(t), k = 1 + 0.6 * w, align = t * t * (3 - 2 * t);
    const origin = [65, 175], target = mix([256, 175], origin, align);
    const shape = mode === 'right' ? [[0, 0], [0, -65], [87, 0]] :
      mode === 'figures' ? [[0, 0], [0, -74], [39, -74], [39, -40], [88, -40], [88, 0]] :
        [[0, 0], [24 + 9 * w, -72], [91, 0]];
    const first = shape.map(p => add(origin, p)), second = shape.map(p => add(target, mul(p, k)));
    let body = polygon(first) + `<g fill-opacity="0.28">${polygon(second, '#e4ac62', gold)}</g>`;
    if (mode === 'figures') {
      body += text(210, 219, 'Mọi độ dài × ' + number(k), 18) + text(210, 246, 'Diện tích × ' + number(k * k), 16);
      return frame(body, 'Phóng đều hình chữ L rồi đưa về cùng vị trí: mọi hướng cùng tỉ số k; diện tích đổi theo k².');
    }
    first.forEach((p, i) => { body += label(p, 'ABC'[i], i === 0 ? -14 : 0, i === 1 ? -12 : 18); });
    second.forEach((p, i) => { body += label(p, 'ABC'[i] + '′', i === 0 ? -16 : 0, i === 1 ? -13 : 35); });
    if (mode === 'right') {
      body += right(first[0], first[1], first[2]) + right(second[0], second[1], second[2]) +
        arc(first[2], first[0], first[1]) + arc(second[2], second[0], second[1]);
    } else {
      first.forEach((p, i) => {
        body += arc(p, first[(i + 1) % 3], first[(i + 2) % 3], 12 + 3 * i) +
          arc(second[i], second[(i + 1) % 3], second[(i + 2) % 3], 12 + 3 * i);
      });
    }
    body += text(210, 223, 'A′B′/AB = B′C′/BC = C′A′/CA = ' + number(k), 16);
    return frame(body, mode === 'right' ?
      'Hai góc vuông luôn được giữ; góc nhọn bằng nhau, hai cạnh góc vuông cùng tỉ lệ, cạnh huyền cũng cùng tỉ lệ.' :
      'Đỉnh A ↔ A′, B ↔ B′, C ↔ C′. Phóng đều rồi chồng hình: góc tương ứng bằng nhau và ba cạnh cùng tỉ lệ.');
  }
  function casesFrame(t, rightTriangles = false) {
    const part = Math.min(2, Math.floor(t * 3)), local = Math.min(1, t * 3 - part);
    const result = similarFrame(local, rightTriangles ? 'right' : 'triangles');
    const criteria = rightTriangles ?
      ['Góc nhọn bằng nhau', 'Hai cạnh góc vuông tỉ lệ', 'Cạnh huyền và một cạnh tỉ lệ'] :
      ['Cạnh – cạnh – cạnh', 'Cạnh – góc xen giữa – cạnh', 'Góc – góc'];
    result.body = text(210, 25, criteria[part], 18) + result.body;
    result.caption = rightTriangles ?
      ['Đã có hai góc vuông; thêm một cặp góc nhọn bằng nhau đủ để đồng dạng.',
        'Đã có hai góc vuông; hai cặp cạnh góc vuông tương ứng cùng tỉ lệ đủ để đồng dạng.',
        'Đã có hai góc vuông; cạnh huyền và một cặp cạnh góc vuông tương ứng cùng tỉ lệ đủ để đồng dạng.'][part] :
      ['Ba cặp cạnh tương ứng có cùng tỉ số: trường hợp cạnh – cạnh – cạnh.',
        'Hai cặp cạnh tương ứng cùng tỉ số và góc xen giữa bằng nhau: trường hợp cạnh – góc – cạnh.',
        'Hai cặp góc tương ứng bằng nhau: trường hợp góc – góc; góc thứ ba cũng bằng nhau.'][part];
    return result;
  }

  function pythagorasFrame(t) {
    const w = wave(t), a = 43 + 14 * w, b = 33 + 9 * w;
    const o = [117, 132], p = add(o, [a, 0]), q = add(o, [0, -b]), outward = [b, -a];
    const aSquare = [o, p, add(p, [0, a]), add(o, [0, a])];
    const bSquare = [o, q, add(q, [-b, 0]), add(o, [-b, 0])];
    const cSquare = [p, q, add(q, outward), add(p, outward)];
    const aa = a * a / 100, bb = b * b / 100, cc = aa + bb;
    const body = polygon(aSquare) + polygon(bSquare, '#f4dfbd', gold) + polygon(cSquare, '#dbe6f0', blue) +
      polygon([o, p, q], 'white') + right(o, p, q) +
      label(mix(o, p, 0.5), 'a', 0, -8) + label(mix(o, q, 0.5), 'b', 12, 5) +
      label(mix(p, q, 0.5), 'c', 9, -8) +
      text(117 + a / 2, 137 + a / 2, 'a²', 16) +
      text(117 - b / 2, 137 - b / 2, 'b²', 16) +
      text(117 + (a + b) / 2, 137 - (a + b) / 2, 'c²', 16) +
      text(314, 80, 'Diện tích (đv²)', 16) + text(314, 111, 'a² = ' + number(aa), 17, green) +
      text(314, 141, 'b² = ' + number(bb), 17, gold) + text(314, 171, 'c² = ' + number(cc), 17, blue) +
      text(210, 224, 'a² + b² = c²', 21) + text(210, 249, 'Hệ thức đúng ⇔ góc đối diện c vuông', 16);
    return frame(body, 'Các hình vuông dựng thật trên ba cạnh cùng đổi diện tích: tổng hai hình vuông trên cạnh góc vuông bằng hình vuông trên cạnh huyền.');
  }

  function pyramidFrame(t, sides, yearExample = false) {
    const side = 6, h = yearExample ? 2 + 2 * t : 2 + 4 * wave(t), scale = 17;
    const rotation = 2 * Math.PI * t, radius = scale * side / (2 * Math.sin(Math.PI / sides)), height = scale * h;
    const apothem = side / (2 * Math.tan(Math.PI / sides)), d = Math.hypot(h, apothem);
    const area = sides * side * apothem / 2, lateralArea = sides * side * d / 2;
    // Orthographic oblique projection of an actual regular base and axial apex.
    const project = p => [145 + p[0] * Math.cos(rotation) - p[1] * Math.sin(rotation),
      168 + 0.38 * (p[0] * Math.sin(rotation) + p[1] * Math.cos(rotation)) - p[2]];
    const base = Array.from({ length: sides }, (_, i) => {
      const theta = -Math.PI / 2 + 2 * Math.PI * i / sides;
      return [radius * Math.cos(theta), radius * Math.sin(theta), 0];
    });
    const apex = project([0, 0, height]), center = project([0, 0, 0]), projected = base.map(project);
    let body = polygon(projected, '#dbe6f0', blue);
    const faces = base.map((p, i) => ({
      i, depth: mix(p, base[(i + 1) % sides], 0.5)[0] * Math.sin(rotation) +
        mix(p, base[(i + 1) % sides], 0.5)[1] * Math.cos(rotation)
    })).sort((a, b) => a.depth - b.depth);
    faces.forEach(({ i }) => {
      body += `<g fill-opacity="0.24">${polygon([apex, projected[i], projected[(i + 1) % sides]], '#e4ac62')}</g>`;
    });
    const midpoint3 = base[0].map((v, i) => (v + base[1][i]) / 2), midpoint = project(midpoint3);
    body += line(apex, center, blue, true) + line(apex, midpoint, gold) +
      dot(center) + dot(midpoint) + label(apex, 'S', 0, -12) + label(center, 'O', -12, 15) +
      label(midpoint, 'M', 10, 15) + label(mix(apex, center, 0.5), 'h', -13, 0) +
      label(mix(apex, midpoint, 0.5), 'd', 13, 0);
    const plan = base.map(p => [331 + p[0] * 0.59, 111 + p[1] * 0.59]);
    body += text(331, 35, 'Nhìn vuông góc đáy', 14) + polygon(plan);
    plan.forEach((p, i) => {
      body += tick(p, plan[(i + 1) % sides]);
      if (sides === 4) body += right(p, plan[(i + sides - 1) % sides], plan[(i + 1) % sides], 7);
    });
    const planMid = mix(plan[0], plan[1], 0.5);
    body += dot([331, 111]) + label([331, 111], 'O', 0, 20) + line([331, 111], planMid, blue, true) +
      text(331, 181, sides === 3 ? 'Đáy tam giác đều' : 'Đáy hình vuông', 15) +
      text(331, 201, 'a = 6 cm', 15) +
      text(210, 222, `h = ${number(h)} cm; d ≈ ${number(d)} cm`, 16) +
      text(210, 247, `V = ${number(area * h / 3)} cm³; Sxq ≈ ${number(lateralArea)} cm²`, 16);
    return frame(body, `Đáy đều cạnh 6 cm giữ nguyên; đỉnh S dịch trên đường vuông góc đáy qua tâm O, ${sides} cạnh bên luôn bằng nhau và các mặt bên là tam giác cân bằng nhau. SO ⟂ đáy; SM ⟂ cạnh đáy; h ≠ d. V = Sđáy × h/3; Sxq = (Cđáy/2) × d. Hình chiếu xiên mang tính sơ đồ; hình nhìn vuông góc đáy giữ đúng dạng đều.${yearExample ? ' Khi h đạt 4 cm: Sđáy = 36 cm², V = 36 × 4/3 = 48 cm³, đúng ví dụ ôn cuối năm.' : ''}`);
  }

  function yearReviewFrame(t) {
    const scenes = [
      local => triangleFrame('thales', local),
      local => similarFrame(local),
      pythagorasFrame,
      local => pyramidFrame(local, 4, true)
    ];
    const progress = t * scenes.length, index = Math.min(scenes.length - 1, Math.floor(progress));
    const result = scenes[index](progress - index);
    result.caption = `Chỉ minh họa phần hình học của bài ôn tập cuối năm hỗn hợp. Cảnh ${index + 1}/${scenes.length}: ${result.caption}`;
    return result;
  }

  function constructionFrame(t) {
    let body = text(108, 28, 'Dựng hình chữ nhật') + text(312, 28, 'Dựng hình bình hành') +
      quadrilateral('rect', t, 108, true) + quadrilateral('para', t, 312, true);
    const w = wave(t), a = (91 + 24 * w) * 0.56, b = (65 - 15 * w) * 0.56;
    body += line([108 - a - 13, 116 + b], [108 + a + 13, 116 + b], blue, true) +
      line([108 + a, 116 - b - 13], [108 + a, 116 + b + 13], blue, true) +
      text(210, 239, 'Kéo đỉnh vẫn giữ điều kiện dựng', 17);
    return frame(body, 'Dựng cạnh kề vuông góc rồi dựng các đường song song cho hình chữ nhật; hình bình hành giữ hai cặp cạnh đối song song và bằng nhau.');
  }
  function measureFrame(t) {
    const phase = Math.min(2, Math.floor(t * 3)), local = Math.min(1, t * 3 - phase);
    if (phase === 0) {
      const result = triangleFrame('thales', local);
      result.caption = 'Đo gián tiếp bằng Thalès: dựng DE song song BC trước khi dùng các tỉ số độ dài tương ứng.';
      return result;
    }
    if (phase === 2) {
      const result = pythagorasFrame(local);
      result.caption = 'Đo khoảng cách thẳng từ hai đoạn đường vuông góc; cùng đơn vị, dùng c² = a² + b².';
      return result;
    }
    const slope = 0.65 + 0.35 * wave(local), treeHeight = 111, stakeHeight = 37;
    const tree = [[52, 185], [52, 185 - treeHeight], [52 + treeHeight / slope, 185]];
    const stake = [[286, 185], [286, 185 - stakeHeight], [286 + stakeHeight / slope, 185]];
    const body = line([28, 185], [386, 185], ink) + polygon(tree) + polygon(stake, '#f4dfbd', gold) +
      right(tree[0], tree[1], tree[2]) + right(stake[0], stake[1], stake[2]) +
      parallel(tree[1], tree[2]) + parallel(stake[1], stake[2]) +
      text(52, 58, 'Cây') + text(286, 132, 'Cọc') +
      text(210, 223, 'Chiều cao cây / cọc = bóng cây / cọc = 3', 16);
    return frame(body, 'Đổi hướng tia nắng cùng lúc: tia nắng song song, cây và cọc vuông góc mặt đất, hai tam giác luôn đồng dạng; các bóng đổi cùng tỉ lệ.');
  }

  const registry = {};
  function register(ids, title, draw, interactive, duration = 7000) {
    const entry = {
      title, duration, interactive, printProgress: 0.5,
      frame(t) {
        return draw(Math.max(0, Math.min(1, Number.isFinite(t) ? t : 0)));
      }
    };
    ids.forEach(id => { registry[id] = entry; });
  }
  register(['g8-v1-b10', 'g8-v1-c3-review-3', 'g8-v1-c3-review-9'],
    'Tứ giác lồi và tổng góc', t => quadFrame('plain', t), 'Thay đổi các đỉnh');
  register(['g8-v1-b11'], 'Hình thang và hình thang cân', t => quadFrame('trap', t), 'Thay đổi độ dài đáy');
  register(['g8-v1-b12', 'g8-v1-c3-review-5'],
    'Hình bình hành giữ các quan hệ', t => quadFrame('para', t), 'Độ nghiêng của hình');
  register(['g8-v1-b13', 'g8-v1-c3-review-8'],
    'Hình chữ nhật biến đổi kích thước', t => quadFrame('rect', t), 'Chiều dài và chiều rộng');
  register(['g8-v1-b14'], 'Hình thoi và hình vuông', t => quadFrame('both', t), 'Đổi góc và kích thước');
  register(['g8-v1-b15', 'g8-v1-c4-review-4', 'g8-v1-c4-review-5'],
    'Thalès và định lí đảo', t => triangleFrame('thales', t), 'Vị trí đường song song');
  register(['g8-v1-b16'], 'Hai trung điểm và đường trung bình', t => triangleFrame('mid', t), 'Thay đổi tam giác');
  register(['g8-v1-b17'], 'Phân giác chia cạnh theo tỉ số', t => triangleFrame('bisector', t), 'Vị trí đỉnh A');
  register(['g8-v2-b33', 'g8-v2-c4-review-3', 'g8-v2-c4-review-8'],
    'Tam giác đồng dạng: phóng và chồng hình', t => similarFrame(t), 'Phóng và chồng hai tam giác');
  register(['g8-v2-b34'], 'Ba trường hợp đồng dạng', t => casesFrame(t), 'Chọn bước kiểm tra đồng dạng', 12000);
  register(['g8-v2-b35', 'g8-v2-c4-review-7'],
    'Pythagore: diện tích ba hình vuông', pythagorasFrame, 'Thay đổi hai cạnh góc vuông');
  register(['g8-v2-b36'], 'Đồng dạng của tam giác vuông', t => casesFrame(t, true), 'Chọn điều kiện đồng dạng', 12000);
  register(['g8-v2-b37'], 'Phóng đều một hình', t => similarFrame(t, 'figures'), 'Tỉ số phóng hình và chồng hình');
  register(['g8-v2-b38', 'g8-v2-c5-review-3', 'g8-v2-c5-review-4'],
    'Chóp tam giác đều thay đổi chiều cao', t => pyramidFrame(t, 3), 'Chiều cao và góc quay của hình chóp', 10000);
  register(['g8-v2-b39'], 'Chóp tứ giác đều và đáy vuông', t => pyramidFrame(t, 4), 'Chiều cao và góc quay của hình chóp', 10000);
  register(['g8-v1-c6-activity-3'], 'Dựng và kéo hình đúng điều kiện', constructionFrame, 'Kéo hình đã dựng');
  register(['g8-v2-c6-activity-2'], 'Đo gián tiếp: song song, đồng dạng, vuông góc',
    measureFrame, 'Chọn mô hình đo và thay đổi hình', 15000);
  register(['g8-v2-c7-review-1'], 'Ôn cuối năm: riêng phần hình học',
    yearReviewFrame, 'Tiến trình Thalès, đồng dạng, Pythagore và hình chóp', 26000);
  registry['g8-v2-c7-review-1'].printProgress = 1;

  window.GeometryDefinitions.register(8, registry);
})();
