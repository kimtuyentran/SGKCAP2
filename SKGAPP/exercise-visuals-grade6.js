(function () {
  'use strict';

  const G = '#16766a', P = '#dceee3', O = '#e4ac62', I = '#213c44';
  const text = (x, y, value, size = 14, color = I) =>
    window.MathFormat.svgText(x, y, value, size, color);
  const line = (x1, y1, x2, y2, color = G, dash = '') =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="2"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  const polygon = (points, fill = P, stroke = G) =>
    `<polygon points="${points.map(p => p.join(',')).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
  const circle = (x, y, r, fill = 'none', stroke = G) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
  const point = (x, y, name, dy = -13) =>
    circle(x, y, 3, G) + (name ? text(x, y + dy, name) : '');
  const arrow = (x1, y1, x2, y2, color = G) => {
    const a = Math.atan2(y2 - y1, x2 - x1);
    return line(x1, y1, x2, y2, color) + polygon([
      [x2, y2],
      [x2 - 8 * Math.cos(a - 0.4), y2 - 8 * Math.sin(a - 0.4)],
      [x2 - 8 * Math.cos(a + 0.4), y2 - 8 * Math.sin(a + 0.4)]
    ], color, color);
  };
  const right = (x, y, sx = 1, sy = -1) =>
    `<path d="M ${x + sx * 9} ${y} v ${sy * 9} h ${-sx * 9}" fill="none" stroke="${O}" stroke-width="2"/>`;
  const tick = (a, b, count = 1) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], length = Math.hypot(dx, dy);
    return Array.from({ length: count }, (_, n) => {
      const shift = (n - (count - 1) / 2) * 5;
      const x = (a[0] + b[0]) / 2 + dx / length * shift;
      const y = (a[1] + b[1]) / 2 + dy / length * shift;
      return line(x - dy / length * 5, y + dx / length * 5,
        x + dy / length * 5, y - dx / length * 5, O);
    }).join('');
  };
  const dim = (x1, x2, y, label) =>
    line(x1, y, x2, y, I) + line(x1, y - 4, x1, y + 4, I) +
    line(x2, y - 4, x2, y + 4, I) + text((x1 + x2) / 2, y - 9, label);
  const note = value => text(210, 242, value, 14);
  const spec = (body, caption) => ({
    body,
    caption: `${caption} Hình minh họa, không theo tỉ lệ.`
  });
  const regularPoints = (n, cx, cy, r, start = -Math.PI / 2) =>
    Array.from({ length: n }, (_, k) => [
      cx + r * Math.cos(start + 2 * Math.PI * k / n),
      cy + r * Math.sin(start + 2 * Math.PI * k / n)
    ]);

  function rectangle(length, width, question, square = false) {
    const x = square ? 135 : 90, y = 55, w = square ? 150 : 240;
    const h = square ? 150 : 135;
    return polygon([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]) +
      (length ? dim(x, x + w, y - 17, length) : '') +
      (width ? text(x - 35, y + h / 2, width) : '') +
      (question ? note(question) : '');
  }

  function triangle(side, question, cx = 210, cy = 132, r = 96) {
    const pts = regularPoints(3, cx, cy, r);
    return polygon(pts) + pts.map((p, k) => tick(p, pts[(k + 1) % 3])).join('') +
      point(...pts[2], 'A', 22) + point(...pts[1], 'B', 22) +
      point(...pts[0], 'C') + text(cx, cy + r / 2 - 14, side) +
      (question ? note(question) : '');
  }

  function hexagon(side, radius, question) {
    const pts = regularPoints(6, 210, 125, 86, 0);
    return polygon(pts) + pts.map((p, k) => tick(p, pts[(k + 1) % 6])).join('') +
      (radius ? circle(210, 125, 86) + line(210, 125, 296, 125, O) +
        point(210, 125, 'O', 20) + text(250, 115, radius, 13) : '') +
      (side ? text(290, 78, side) : '') + note(question);
  }

  function parallelogram(base, side, height, bottomLabel, leftLabel, question) {
    const scale = 17, h = (height || 4) * scale;
    const shift = height ? Math.sqrt(side * side - height * height) * scale : 42;
    const x = 70, y = 195, w = base * scale;
    const pts = [[x, y], [x + w, y], [x + w + shift, y - h], [x + shift, y - h]];
    let body = polygon(pts) + text(x + w / 2, y + 23, `${base} cm`) +
      text(x + w + shift / 2 + 25, y - h / 2, `${side} cm`) +
      point(...pts[0], 'A', 45) + point(...pts[1], 'B', 45) +
      point(...pts[2], 'C') + point(...pts[3], 'D');
    if (bottomLabel) body += text(x + shift + w / 2, y - h - 15, bottomLabel);
    if (leftLabel) body += text(x + shift / 2 - 30, y - h / 2, leftLabel);
    if (height) body += line(x + shift, y - h, x + shift, y, O, '4 3') +
      right(x + shift, y) + text(x + shift + 30, y - h / 2, `${height} cm`);
    return body + text(210, 25, question);
  }

  function trapezoid(base, top, leg, height, unit, question) {
    const scale = 18, h = (height || Math.sqrt(leg * leg - ((base - top) / 2) ** 2)) * scale;
    const left = 210 - base * scale / 2, rightX = 210 + base * scale / 2;
    const inset = (base - top) * scale / 2, y = 187;
    const pts = [[left, y], [rightX, y], [rightX - inset, y - h], [left + inset, y - h]];
    return polygon(pts) + dim(left, rightX, 215, `${base} ${unit}`) +
      text(210, y - h - 14, `${top} ${unit}`) +
      text(left + inset / 2 - 26, y - h / 2, `${leg} ${unit}`) +
      text(rightX - inset / 2 + 28, y - h / 2, height ? `${leg} ${unit}` : '?') +
      (height ? line(left + inset, y - h, left + inset, y, O, '4 3') +
        right(left + inset, y) + text(left + inset + 29, y - h / 2, `${height} ${unit}`) : '') +
      note(question);
  }

  function rhombus(d1, d2, side, question) {
    const rx = 110, ry = rx * d2 / d1;
    return polygon([[100, 125], [210, 125 - ry], [320, 125], [210, 125 + ry]]) +
      line(100, 125, 320, 125, O, '4 3') + line(210, 125 - ry, 210, 125 + ry, O, '4 3') +
      text(210, 147, `${d1} cm`) + text(238, 99, `${d2} cm`) +
      (side ? text(130, 125 - ry / 2 - 9, `${side} cm`) : '') + note(question);
  }

  function segment(points, lengths = [], total = '', rays = false, y = 132) {
    const first = points[0][1], last = points[points.length - 1][1];
    let body = rays ? arrow(first - 26, y, last + 32, y) : line(first, y, last, y);
    body += points.map(([name, x]) => point(x, y, name)).join('');
    body += lengths.map(([a, b, value]) => dim(points[a][1], points[b][1], y + 40, value)).join('');
    if (total) body += dim(first, last, y - 47, total);
    return body;
  }

  function angle(cx, cy, degrees, radius, names, label, size = 14) {
    const a = degrees * Math.PI / 180;
    const x = cx + radius * Math.cos(a), y = cy - radius * Math.sin(a), r = 25;
    let body = arrow(cx, cy, cx + radius, cy) + arrow(cx, cy, x, y);
    body += `<path d="M ${cx + r} ${cy} A ${r} ${r} 0 0 0 ${cx + r * Math.cos(a)} ${cy - r * Math.sin(a)}" fill="none" stroke="${O}" stroke-width="2"/>`;
    if (names) {
      body += point(cx, cy, names[1], 21) +
        point(cx + radius * 0.78, cy, names[0], 21) +
        point(cx + radius * 0.78 * Math.cos(a), cy - radius * 0.78 * Math.sin(a), names[2]);
    }
    if (label) body += text(cx + 45 * Math.cos(a / 2), cy - 45 * Math.sin(a / 2), label, size);
    return body;
  }

  function centerNumberLine(a, center, unknown) {
    const xA = 85, xO = 210, xB = 335, y = 125;
    return arrow(40, y, 385, y) + point(xA, y, 'A') + point(xO, y, 'O') +
      point(xB, y, 'B') + text(xA, 156, a) + text(xO, 156, center) +
      text(xB, 156, unknown) + tick([xA, y], [xO, y]) + tick([xO, y], [xB, y]);
  }

  function fold(length, width) {
    return polygon([[90, 60], [330, 60], [330, 200], [90, 200]]) +
      polygon([[90, 60], [210, 60], [210, 200], [90, 200]], O) +
      line(210, 49, 210, 210, G, '5 4') + dim(90, 330, 35, length) +
      text(53, 137, width) + text(150, 128, 'Một mặt', 13) +
      text(150, 151, 'S = ?') + arrow(295, 114, 232, 114, I) +
      dim(90, 210, 225, '?') + text(300, 240, 'Nếp gấp ở giữa', 12);
  }

  function shapeChoices() {
    return polygon([[30, 45], [155, 45], [155, 105], [30, 105]]) +
      text(92, 130, 'Chữ nhật', 12) +
      polygon(regularPoints(3, 310, 80, 46)) + text(310, 142, 'Tam giác đều', 12) +
      polygon([[30, 207], [137, 207], [157, 157], [50, 157]]) +
      text(93, 231, 'Bình hành', 12) + circle(310, 187, 36, P) +
      text(310, 241, 'Hình tròn', 12);
  }

  const registry = {
    'v1-c2-practice2:example:0': spec(
      segment([['', 65], ['', 265]], [], '84 cm', false, 84) +
      segment([['', 65], ['', 365]], [], '126 cm', false, 172) +
      note('Đoạn cắt dài nhất = ?; số đoạn = ?'),
      'Hai sợi dây dài 84 cm và 126 cm cần được cắt thành các đoạn bằng nhau, không thừa.'),

    'v1-b13:example:1': spec(
      centerNumberLine('−5', '0', '?') + dim(85, 335, 195, 'AB = ? đơn vị'),
      'A biểu diễn −5; B đối xứng với A qua gốc 0 trên trục số.'),

    'v1-b18:example:0': spec(triangle('7 cm', 'Độ dài dây quanh khung = ?'),
      'Khung tam giác đều có cạnh 7 cm.'),
    'v1-b18:example:1': spec(hexagon('Cạnh = ?', '4 cm', 'Tổng độ dài sáu cạnh = ?'),
      'Lục giác đều được dựng trên đường tròn tâm O, bán kính 4 cm.'),
    'v1-b18:quiz': spec(rectangle('', '', 'Cạnh và góc của hình vuông có đặc điểm gì?', true),
      'Hình vuông dùng để xét các nhận định về cạnh, góc và đường chéo.'),

    'v1-b19:example:0': spec(parallelogram(9, 5, null, 'CD = ?', 'DA = ?', 'Tổng độ dài bốn cạnh = ?'),
      'Hình bình hành ABCD có AB = 9 cm, BC = 5 cm.'),
    'v1-b19:example:1': spec(trapezoid(12, 6, 5, null, 'cm', 'Chu vi = ?; chiều cao có bằng 5 cm?'),
      'Hình thang cân có hai đáy 12 cm, 6 cm và một cạnh bên 5 cm; chưa cho chiều cao.'),
    'v1-b19:quiz': spec(
      polygon([[85, 125], [210, 55], [335, 125], [210, 195]]) +
      note('Đặc điểm nào luôn đúng với hình thoi?'),
      'Một hình thoi không vuông để xét các nhận định; không có số đo nào được cho.'),

    'v1-b20:example:0': spec(parallelogram(11, 7, 6, '', '', 'P = ?; S = ?'),
      'Tấm bìa hình bình hành có đáy 11 cm, cạnh bên 7 cm và chiều cao tương ứng 6 cm.'),
    'v1-b20:example:1': spec(trapezoid(14, 8, 5, 4, 'm', 'P = ?; S = ?'),
      'Vườn hình thang cân có hai đáy 14 m, 8 m, hai cạnh bên 5 m và chiều cao 4 m.'),
    'v1-b20:quiz': spec(rhombus(10, 6, null, 'S = ? cm²'),
      'Hình thoi có hai đường chéo dài 10 cm và 6 cm.'),

    'v1-c4-practice1:example:0': spec(rectangle('1 m', '60 cm', 'P = ? cm; S = ? cm²'),
      'Tấm bảng hình chữ nhật dài 1 m, rộng 60 cm.'),
    'v1-c4-practice1:example:1': spec(
      polygon([[80, 65], [248, 65], [248, 113], [296, 113], [296, 209], [80, 209]]) +
      line(248, 65, 296, 65, O, '4 3') + line(296, 65, 296, 113, O, '4 3') +
      dim(80, 296, 39, '18 cm') + text(45, 145, '12 cm') +
      text(273, 89, 'Bỏ', 12) + text(335, 103, '4 cm') + note('Diện tích phần còn lại = ?'),
      'Bìa chữ nhật 18 cm × 12 cm bị cắt bỏ hình vuông cạnh 4 cm ở góc trên bên phải.'),
    'v1-c4-practice1:quiz': spec(parallelogram(9, 5, 4, '', '', 'S = ? cm²'),
      'Hình bình hành có đáy 9 cm, chiều cao ứng với đáy 4 cm và cạnh bên 5 cm.'),

    'v1-c4-review:example:0': spec(
      rectangle('3 m', '2 m', 'Số miếng vuông để phủ kín = ?') +
      polygon([[90, 55], [130, 55], [130, 95], [90, 95]], O) +
      text(165, 83, '50 cm', 12),
      'Mảng tường chữ nhật 3 m × 2 m được phủ kín bằng các miếng vuông cạnh 50 cm; một miếng được tô màu.'),
    'v1-c4-review:example:1': spec(rhombus(8, 6, 5, 'Dây viền = ?; diện tích giấy = ?'),
      'Hình thoi có cạnh 5 cm, hai đường chéo 6 cm và 8 cm.'),
    'v1-c4-review:quiz': spec(hexagon('3 cm', '', 'Chu vi = ?'),
      'Lục giác đều có mỗi cạnh dài 3 cm.'),

    'v1-b21:example:0': spec(rectangle('10 cm', '6 cm', 'Các trục đối xứng ở đâu?'),
      'Tấm bìa hình chữ nhật dài 10 cm, rộng 6 cm, không có họa tiết.'),
    'v1-b21:example:1': spec(
      line(210, 35, 210, 214, O, '5 4') + text(225, 42, 'd') +
      line(85, 125, 335, 125) + right(210, 125) +
      point(85, 125, 'A') + point(335, 125, 'B') +
      dim(85, 210, 173, '3 cm') + dim(210, 335, 173, '?') +
      dim(85, 335, 212, 'AB = ?'),
      'A cách trục gấp d một đoạn vuông góc 3 cm; B là điểm đối xứng của A qua d.'),
    'v1-b21:quiz': spec(rectangle('', '', 'Số trục đối xứng = ?', true),
      'Hình vuông không có họa tiết; các trục đối xứng chưa được vẽ.'),

    'v1-b22:example:0': spec(
      polygon([[75, 185], [290, 185], [345, 65], [130, 65]]) +
      line(75, 185, 345, 65, O) + line(290, 185, 130, 65, O) +
      point(75, 185, 'A', 23) + point(290, 185, 'B', 23) +
      point(345, 65, 'C') + point(130, 65, 'D') + point(210, 125, 'O', 23) +
      note('Quay 180° quanh O: A → ?; B → ?'),
      'Hai đường chéo hình bình hành ABCD cắt nhau tại O; xét phép quay nửa vòng quanh O.'),
    'v1-b22:example:1': spec(centerNumberLine('−3', '2', '?') + note('B là ảnh của A qua tâm O'),
      'Trên trục số, O biểu diễn 2, A biểu diễn −3; B đối xứng với A qua O.'),
    'v1-b22:quiz': spec(shapeChoices() + text(210, 23, 'Hình nào không có tâm đối xứng?'),
      'Bốn hình để so sánh: chữ nhật, tam giác đều, bình hành và hình tròn, đều không có họa tiết.'),

    'v1-c5-practice1:example:0': spec(
      polygon(regularPoints(3, 105, 110, 74)) +
      polygon([[230, 70], [385, 70], [385, 165], [230, 165]]) +
      text(105, 185, 'Tam giác đều', 13) + text(307, 185, 'Chữ nhật không vuông', 12) +
      note('Trục đối xứng? Tâm đối xứng?'),
      'So sánh một tam giác đều và một hình chữ nhật không vuông; cả hai không có trang trí.'),
    'v1-c5-practice1:example:1': spec(
      segment([['A', 70], ['O', 210], ['B', 350]]) +
      text(70, 165, '1 cm') + text(210, 165, '? cm') + text(350, 165, '9 cm') +
      tick([70, 132], [210, 132]) + tick([210, 132], [350, 132]) +
      note('Các vị trí tính từ cùng một mốc'),
      'A ở vị trí 1 cm, B ở vị trí 9 cm trên cùng một đường thẳng; O là tâm đối xứng cần tìm.'),
    'v1-c5-practice1:quiz': spec(
      polygon([[100, 175], [275, 175], [320, 75], [145, 75]]) +
      point(210, 125, 'O', 23) + text(210, 35, 'Kiểm tra tâm O bằng phép biến đổi nào?') +
      text(210, 224, 'Gấp? Quay? Dịch chuyển?', 14),
      'Một mẫu hình bình hành và điểm O được dùng để xét cách kiểm tra tâm đối xứng.'),

    'v1-c5-review:example:0': spec(
      polygon([[135, 45], [285, 45], [285, 195], [135, 195]]) +
      circle(210, 45, 6, G) + circle(210, 195, 6, G) +
      line(135, 45, 285, 195, O, '5 4') + line(285, 45, 135, 195, O, '5 4') +
      note('Hai đường chéo còn là trục của cả mẫu?'),
      'Hai chấm giống nhau ở trung điểm cạnh trên và cạnh dưới hình vuông. Nét đứt là hai đường chéo đang được xét, chưa khẳng định là trục.'),
    'v1-c5-review:example:1': spec(
      arrow(50, 130, 370, 130) + arrow(210, 215, 210, 40) +
      point(210, 130, 'O', 22) + circle(310, 80, 5, G) + text(325, 67, 'A') +
      line(310, 80, 310, 130, O, '4 3') + line(210, 80, 310, 80, O, '4 3') +
      text(260, 68, '2 cm') + text(347, 110, '1 cm') +
      note('Chấm đối xứng qua O ở đâu?'),
      'Chấm đã có nằm bên phải O 2 cm và phía trên O 1 cm; cần bổ sung chấm giống hệt để mẫu có tâm O.'),
    'v1-c5-review:quiz': spec(hexagon('', '', 'Số trục = ?; có tâm đối xứng không?'),
      'Lục giác đều không có trang trí; chưa vẽ các trục hay tâm đối xứng.'),

    'v1-activity1:example:0': spec(fold('24 cm', '16 cm'),
      'Bìa chữ nhật 24 cm × 16 cm được gấp ở giữa chiều 24 cm; phần tô màu biểu diễn một mặt thiệp.'),
    'v1-activity1:example:1': spec(
      rectangle('6 m', '4 m', 'Số viên lát kín = ?; mua thêm 8 viên') +
      polygon([[90, 55], [110, 55], [110, 75], [90, 75]], O) +
      text(155, 81, '50 cm', 12),
      'Sàn chữ nhật 6 m × 4 m được lát bằng gạch vuông cạnh 50 cm, không tính khe; một viên được tô màu.'),
    'v1-activity1:quiz': spec(fold('20 cm', '14 cm'),
      'Bìa chữ nhật 20 cm × 14 cm gấp đôi theo chiều 20 cm; cần tìm diện tích một mặt sau gấp.'),
    'v1-activity2:example:0': spec(triangle('AB = 5 cm', 'Chu vi tam giác đều = ?'),
      'Dựng tam giác đều trên đoạn AB dài 5 cm.'),
    'v1-activity2:example:1': spec(
      rectangle('AB = 4 cm', '', 'S = ? cm²', true) + point(135, 55, 'A') + point(285, 55, 'B'),
      'Hình vuông có cạnh AB dài 4 cm, cần tính diện tích trước khi kiểm tra bằng phần mềm.'),
    'v1-activity2:quiz': spec(
      segment([['A', 110], ['B', 310]]) + text(210, 65, 'Polygon(A, B, 4)', 18) +
      note('Hình được dựng là hình gì?'),
      'Hai điểm A, B phân biệt là đầu vào của lệnh dựng đa giác; chưa vẽ kết quả.'),

    'v2-c6-end:example:1': spec(
      polygon([[55, 60], [365, 60], [365, 93], [55, 93]]) +
      dim(55, 365, 37, '48 m') +
      polygon([[55, 60], [132.5, 60], [132.5, 93], [55, 93]], O) +
      text(94, 122, 'Cắt 1/4', 13) +
      line(132.5, 93, 132.5, 164, I, '3 3') +
      polygon([[132.5, 164], [365, 164], [365, 197], [132.5, 197]]) +
      polygon([[132.5, 164], [184.1667, 164], [184.1667, 197], [132.5, 197]], O) +
      text(249, 149, 'Cắt tiếp 2/9 phần còn lại', 13) + text(274, 188, '? m') +
      note('Hai lần cắt dùng hai toàn bộ khác nhau'),
      'Cuộn dây ban đầu dài 48 m; cắt 1/4 cuộn, rồi cắt 2/9 phần còn lại.'),
    'v2-b31:example:0': spec(
      polygon([[65, 60], [158, 60], [158, 85], [65, 85]], O) +
      dim(65, 158, 108, '45 cm') +
      polygon([[65, 156], [375, 156], [375, 181], [65, 181]]) +
      dim(65, 375, 207, '1,5 m') + note('Tỉ số phần trăm hai độ dài = ?'),
      'Hai dải vải có độ dài 45 cm và 1,5 m; cần so sánh độ dài bằng tỉ số phần trăm.'),

    'v2-b32:example:0': spec(
      line(40, 145, 380, 145) + point(90, 145, 'A') + point(200, 145, 'B') +
      point(305, 145, 'C') + point(260, 65, 'D') + note('Bộ ba nào chắc chắn thẳng hàng?'),
      'A, B phân biệt; C thuộc đường thẳng AB, D không thuộc đường thẳng AB. Vị trí C trên hình chỉ là một trường hợp.'),
    'v2-b32:example:1': spec(
      line(65, 65, 350, 207) + line(80, 205, 340, 75) +
      point(210, 137.25, 'P', 25) + text(70, 51, 'm') + text(343, 64, 'n') +
      note('Có thể có thêm giao điểm Q khác P?'),
      'Hai đường thẳng phân biệt m, n cùng đi qua P; Q là giao điểm thứ hai giả định, không được đặt như một dữ kiện.'),
    'v2-b32:quiz': spec(
      point(105, 165, 'A') + point(315, 90, 'B') +
      note('Qua A và B có bao nhiêu đường thẳng?'),
      'Chỉ cho hai điểm phân biệt A và B; chưa vẽ đường thẳng cần xét.'),

    'v2-b33:example:0': spec(
      arrow(210, 130, 40, 130) + arrow(210, 130, 380, 130) +
      point(85, 130, 'A') + point(210, 130, 'M') + point(335, 130, 'B') +
      note('Quan hệ giữa tia MA và tia MB?'),
      'Ba điểm trên đường thẳng có thứ tự A, M, B; hai tia đang xét cùng gốc M.'),
    'v2-b33:example:1': spec(
      arrow(70, 132, 380, 132) + point(70, 132, 'O') + point(170, 132, 'C') +
      point(290, 132, 'D') + note('Tia OC và tia OD có trùng nhau?'),
      'Các điểm phân biệt có thứ tự O, C, D trên cùng đường thẳng.'),
    'v2-b33:quiz': spec(
      segment([['A', 80], ['B', 210], ['C', 340]], [], '', true) +
      note('Cặp tia nào đối nhau?'),
      'B nằm giữa A và C; cần xét gốc và hướng của các cặp tia trong đáp án.'),

    'v2-b34:example:0': spec(
      segment([['A', 65], ['M', 182.47], ['B', 355]], [[0, 1, '3,2 cm'], [1, 2, '4,7 cm']], 'AB = ?'),
      'M nằm giữa A và B, AM = 3,2 cm, MB = 4,7 cm.'),
    'v2-b34:example:1': spec(
      line(45, 154, 375, 154) +
      Array.from({ length: 8 }, (_, k) =>
        line(60 + k * 42, 154, 60 + k * 42, 166, I) + text(60 + k * 42, 189, k, 12)).join('') +
      segment([['A', 118.8], ['B', 345.6]], [], 'AB = ?', false, 101) +
      line(118.8, 101, 118.8, 165, O, '3 3') + line(345.6, 101, 345.6, 165, O, '3 3') +
      text(118.8, 215, '1,4 cm') + text(345.6, 215, '6,8 cm'),
      'Hai đầu đoạn thẳng ứng với vạch 1,4 cm và 6,8 cm trên thước, không bắt đầu từ vạch 0.'),
    'v2-b34:quiz': spec(
      segment([['P', 65], ['N', 185.83], ['Q', 355]], [[0, 1, '5 cm'], [1, 2, '? cm']], '12 cm'),
      'N nằm giữa P và Q, PQ = 12 cm, PN = 5 cm.'),

    'v2-b35:example:0': spec(
      segment([['A', 65], ['M', 210], ['B', 355]], [[0, 1, '? cm'], [1, 2, '? cm']], '9 cm') +
      tick([65, 132], [210, 132]) + tick([210, 132], [355, 132]),
      'M là trung điểm đoạn AB dài 9 cm; hai dấu gạch chỉ hai đoạn bằng nhau đã cho.'),
    'v2-b35:example:1': spec(
      segment([['O', 55], ['A', 115], ['M', 235], ['B', 355]], [], '', true) +
      dim(55, 115, 93, '2 cm') + dim(55, 235, 55, '6 cm') +
      dim(55, 355, 189, '10 cm') + note('M có là trung điểm AB?'),
      'A, B thuộc tia Ox, OA = 2 cm, OB = 10 cm; M thuộc AB và OM = 6 cm.'),
    'v2-b35:quiz': spec(
      line(35, 90, 175, 90) + point(35, 90, 'A', 22) + point(175, 90, 'B', 22) +
      point(105, 38, 'M') + line(35, 90, 105, 38, O, '4 3') +
      line(175, 90, 105, 38, O, '4 3') +
      text(105, 139, 'M ngoài đường thẳng AB', 11) +
      segment([['A', 240], ['M', 280], ['B', 385]], [], '', false, 90) +
      text(312, 139, 'M nằm giữa A, B', 12) +
      note('Điều kiện nào đủ để M là trung điểm?'),
      'Hai vị trí minh họa để phân biệt điều kiện nằm giữa với điều kiện cách đều; chưa đánh dấu trường hợp nào là trung điểm.'),

    'v2-c8-review1:example:0': spec(
      segment([['O', 65], ['A', 173.75], ['B', 355]], [[0, 1, '3 cm'], [1, 2, '?']], 'OB = 8 cm', true) +
      note('A có là trung điểm OB?'),
      'A và B thuộc tia Ox, OA = 3 cm, OB = 8 cm.'),
    'v2-c8-review1:example:1': spec(
      segment([['A', 50], ['M', 130], ['B', 210], ['C', 370]], [[0, 2, '6 cm'], [2, 3, '6 cm']], 'AC = ?') +
      tick([50, 132], [130, 132]) + tick([130, 132], [210, 132]) +
      dim(130, 370, 215, 'MC = ?'),
      'A, B, C thẳng hàng theo thứ tự, AB = BC = 6 cm; M là trung điểm AB.'),
    'v2-c8-review1:quiz': spec(
      segment([['O', 65], ['A', 210], ['B', 355]], [[0, 1, '4 cm']], 'OB = 8 cm', true) +
      note('A có vai trò gì đối với OB?'),
      'A, B thuộc tia Ox, OA = 4 cm và OB = 8 cm; không bổ sung kết luận về A.'),

    'v2-b36:example:0': spec(angle(125, 184, 60, 190, ['P', 'M', 'Q'], '?') +
      note('Đỉnh? Hai cạnh? Hai cách gọi tên?'),
      'Hai tia MP và MQ tạo một góc chung gốc M; không cho số đo góc.'),
    'v2-b36:example:1': spec(
      angle(210, 130, 180, 160, ['B', 'O', 'A'], '?') + note('Góc AOB là góc gì?'),
      'A, O, B là ba điểm phân biệt thẳng hàng, O nằm giữa A và B.'),
    'v2-b36:quiz': spec(angle(130, 190, 68, 190, ['R', 'S', 'T'], '?') +
      note('Đỉnh của góc RST là điểm nào?'),
      'Góc được đặt tên RST; các điểm R và T nằm trên hai cạnh.'),

    'v2-b37:example:0': spec(
      `<path d="M 60 200 A 150 150 0 0 1 360 200" fill="none" stroke="${G}" stroke-width="2"/>` +
      Array.from({ length: 19 }, (_, k) => {
        const a = k * Math.PI / 18;
        return line(210 + 142 * Math.cos(a), 200 - 142 * Math.sin(a),
          210 + 150 * Math.cos(a), 200 - 150 * Math.sin(a), I);
      }).join('') +
      angle(210, 200, 40, 150, null, '?') +
      text(371, 218, '0°', 12) + text(48, 218, '180°', 12) +
      text(335, 81, '40° / 140°', 13) + note('Đọc thang bắt đầu từ bên phải'),
      'Cạnh đầu trùng vạch 0° bên phải; cạnh kia qua vạch mang hai số 40° và 140° trên hai thang.'),
    'v2-b37:example:1': spec(
      angle(50, 108, 90, 70, null, '') + text(83, 136, '90°') +
      angle(220, 108, 128, 70, null, '') + text(222, 136, '128°') +
      angle(210, 202, 180, 90, null, '') + text(210, 224, '180°') +
      text(210, 25, 'Phân loại ba góc đã cho'),
      'Ba góc cần phân loại có số đo 90°, 128° và 180°.'),
    'v2-b37:quiz': spec(
      angle(62, 103, 89, 80, null, '') + text(100, 128, '89°') +
      angle(273, 103, 90, 80, null, '') + text(311, 128, '90°') +
      angle(62, 214, 91, 73, null, '') + text(100, 242, '91°') +
      angle(310, 214, 180, 75, null, '') + text(310, 242, '180°'),
      'Bốn góc tương ứng bốn số đo trong lựa chọn; chưa ghi tên loại góc.'),

    'v2-c8-review2:example:0': spec(
      angle(65, 178, 72, 120, ['A', 'B', 'C'], '72°', 12) +
      angle(285, 178, 108, 110, ['D', 'E', 'F'], '108°', 12) +
      note('Xác định đỉnh; so sánh hai góc'),
      'Góc ABC bằng 72°, góc DEF bằng 108°; mỗi chữ giữa tên góc là một điểm đã ghi trên hình.'),
    'v2-c8-review2:example:1': spec(
      angle(205, 185, 135, 150, null, '135°') + point(205, 185, 'O', 22) +
      text(370, 189, 'x') + text(89, 70, 'y') + note('Mô tả cách dựng và phân loại'),
      'Góc xOy cần dựng có số đo 135°, tia Ox hướng sang phải.'),
    'v2-c8-review2:quiz': spec(
      angle(60, 184, 65, 100, null, '65°', 12) +
      angle(235, 184, 65, 160, null, '65°', 12) +
      note('So sánh hai góc'),
      'Hai góc cùng số đo 65° được vẽ với phần cạnh nhìn thấy dài khác nhau.'),

    'v2-c8-end:example:0': spec(
      arrow(210, 132, 32, 132) + arrow(210, 132, 388, 132) +
      point(85, 132, 'B') + point(210, 132, 'O') + point(385, 132, 'A') +
      text(32, 160, 'y') + text(396, 160, 'x') +
      dim(85, 210, 182, '2,5 cm') + dim(210, 385, 182, '3,5 cm') +
      dim(85, 385, 79, 'AB = ?') + note('Góc AOB = ?'),
      'A thuộc tia Ox, B thuộc tia Oy đối của Ox; OA = 3,5 cm và OB = 2,5 cm.'),
    'v2-c8-end:example:1': spec(
      arrow(210, 132, 35, 132) + arrow(210, 132, 385, 132) +
      segment([['P', 70], ['O', 210], ['Q', 350]], [[0, 1, '4 cm'], [1, 2, '4 cm']], 'PQ = ?') +
      note('O có là trung điểm PQ?'),
      'P, Q lần lượt nằm trên hai tia đối nhau gốc O, OP = OQ = 4 cm.'),
    'v2-c8-end:quiz': spec(
      segment([['A', 60], ['O', 145.71], ['B', 360]], [[0, 1, '2 cm'], [1, 2, '5 cm']]) +
      text(210, 63, 'Góc AOB = 180°') + note('O có là trung điểm AB?'),
      'Góc AOB bằng 180°, OA = 2 cm và OB = 5 cm; chưa kết luận về trung điểm.'),

    'v2-activity-geogebra:example:0': spec(
      segment([['A', 80], ['M', 180], ['B', 280]], [[0, 1, '?'], [1, 2, '?']], '8 đơn vị', false, 85) +
      tick([80, 85], [180, 85]) + tick([180, 85], [280, 85]) +
      segment([['A', 80], ['M', 217.5], ['B', 355]], [[0, 1, '?'], [1, 2, '?']], '', false, 188) +
      tick([80, 188], [217.5, 188]) + tick([217.5, 188], [355, 188]) +
      text(210, 155, 'Sau khi kéo: AB = 11 đơn vị', 13),
      'Trước khi kéo, AB dài 8 đơn vị; sau khi kéo B, AB dài 11 đơn vị. M luôn được dựng là trung điểm.'),
    'v2-activity-geogebra:example:1': spec(
      arrow(55, 195, 375, 195) + arrow(105, 223, 105, 40) +
      point(105, 195, 'O', 22) + point(315, 195, 'A', 22) + point(105, 55, 'B') +
      text(315, 178, '(3; 0)', 13) + text(145, 61, '(0; 2)', 13) +
      text(66, 236, '(0; 0)', 12) + text(205, 141, 'Góc AOB = ?') +
      text(388, 200, 'x') + text(106, 28, 'y'),
      'Trên hệ trục vuông góc, A = (3; 0), O = (0; 0), B = (0; 2); cần đo góc nhỏ AOB.'),
    'v2-activity-geogebra:quiz': spec(
      angle(135, 185, 64, 180, ['A', 'B', 'C'], '?') +
      note('Thứ tự chọn ba điểm để đo góc đỉnh B?'),
      'Hai cạnh góc chung gốc B đi qua A và C; chưa ghi thứ tự chọn điểm trong phần mềm.'),

    'v2-year-review:example:1': spec(
      polygon([[85, 70], [325, 70], [325, 190], [85, 190]]) +
      point(85, 70, 'A') + point(205, 70, 'M') + point(325, 70, 'B') +
      dim(85, 325, 35, '12 m') + text(50, 139, '8 m') +
      tick([85, 70], [205, 70]) + tick([205, 70], [325, 70]) +
      text(205, 124, 'P = ?; S = ?') + text(205, 154, 'AM = ?') +
      text(210, 216, '40 lần tung; 18 lần ngửa', 13) +
      text(210, 242, 'Xác suất thực nghiệm ngửa = ?', 13),
      'Sân chữ nhật 12 m × 8 m, M là trung điểm cạnh dài AB. Phần dữ kiện kèm theo: 18 lần ngửa trong 40 lần tung. Nét dọc được thu gọn để dành chỗ ghi dữ kiện.')
  };

  window.GeometryExercises.register(6, registry);
})();
