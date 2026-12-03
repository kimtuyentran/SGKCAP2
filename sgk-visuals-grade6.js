(function () {
  'use strict';

  const green = '#16766a', orange = '#e4ac62', ink = '#213c44', pale = '#dceee3';
  const registry = {};
  const text = (x, y, value, size = 15, anchor = 'middle') =>
    window.MathFormat.svgText(x, y, value, size, ink, anchor);
  const line = (a, b, color = green, dash = '') =>
    `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${color}" stroke-width="2"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  const polygon = (points, fill = pale, color = green) =>
    `<polygon points="${points.map(p => p.join(',')).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="2"/>`;
  const circle = (p, r, fill = 'none', color = green) =>
    `<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="${fill}" stroke="${color}" stroke-width="2"/>`;
  const rect = (x, y, w, h, fill = pale, color = green) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${color}" stroke-width="2"/>`;
  const dot = (p, label = '', dx = 0, dy = -13) =>
    circle(p, 3, green) + (label ? text(p[0] + dx, p[1] + dy, label) : '');
  const polar = (o, r, degrees) => [
    o[0] + r * Math.cos(degrees * Math.PI / 180),
    o[1] - r * Math.sin(degrees * Math.PI / 180)
  ];
  const arrow = (a, b, color = green) => {
    const angle = Math.atan2(b[1] - a[1], b[0] - a[0]);
    const back = d => [b[0] - 9 * Math.cos(angle + d), b[1] - 9 * Math.sin(angle + d)];
    return line(a, b, color) + polygon([b, back(0.4), back(-0.4)], color, color);
  };
  const right = (x, y) => line([x + 11, y], [x + 11, y + 11]) + line([x + 11, y + 11], [x, y + 11]);
  const heading = value => text(210, 25, value, 16);
  const note = value => text(210, 245, value, 15);
  const fmt = value => String(value).replace('-', '−').replace('.', ',');
  function add(lesson, type, index, body, caption, metric = false) {
    const key = `${lesson}:sgk-${type}:${index}`;
    if (Object.prototype.hasOwnProperty.call(registry, key)) throw new Error(`Hình SGK trùng khóa: ${key}`);
    registry[key] = { body, caption: caption + (metric ? '' : ' Hình minh họa, không theo tỉ lệ.') };
  }
  function share(lesson, entries, body, caption, metric = false) {
    entries.forEach(([type, index]) => add(lesson, type, index, body, caption, metric));
  }
  const MC = 'multipleChoice', TF = 'trueFalse', SA = 'shortAnswer';

  function bracket(x1, x2, y, label) {
    return line([x1, y - 5], [x1, y + 5], orange) + line([x1, y], [x2, y], orange) +
      line([x2, y - 5], [x2, y + 5], orange) + text((x1 + x2) / 2, y + 24, label);
  }
  function numberLine(min, max, step, points, unit = '') {
    const X = n => 45 + (n - min) * 330 / (max - min);
    let body = heading(unit) + arrow([30, 140], [393, 140], ink);
    for (let n = min; n <= max + step / 100; n += step) {
      const v = Math.round(n * 1e8) / 1e8;
      body += line([X(v), 135], [X(v), 145], ink) + text(X(v), 170, fmt(v), 14);
    }
    points.forEach(([n, label, y = 112]) => {
      body += dot([X(n), 140]) + text(X(n), y, label);
    });
    return body;
  }
  function bars(labels, values, max, step, unit, title = '', colors = []) {
    const x0 = 52, x1 = 394, top = 55, bottom = 196;
    const Y = n => bottom - n / max * (bottom - top);
    const gap = (x1 - x0) / labels.length, w = Math.min(42, gap * 0.6);
    let body = heading(title) + text(35, 45, unit, 14, 'start');
    for (let n = 0; n <= max; n += step) {
      body += line([x0, Y(n)], [x1, Y(n)], pale) + text(x0 - 8, Y(n) + 5, fmt(n), 14, 'end');
    }
    body += line([x0, top], [x0, bottom], ink) + line([x0, bottom], [x1, bottom], ink);
    labels.forEach((label, i) => {
      const x = x0 + gap * (i + 0.5);
      if (values[i]) body += rect(x - w / 2, Y(values[i]), w, bottom - Y(values[i]), colors[i] || green);
      body += text(x, Y(values[i]) - 8, fmt(values[i]), 14);
      const parts = Array.isArray(label) ? label : [label];
      parts.forEach((p, k) => { body += text(x, 218 + 19 * k, p, 14); });
    });
    return body;
  }
  function table(headers, rows, title = '') {
    const x = 20, y = 56, w = 380 / headers.length, h = Math.min(36, 172 / (rows.length + 1));
    let body = heading(title);
    [headers, ...rows].forEach((row, r) => row.forEach((cell, c) => {
      body += rect(x + c * w, y + r * h, w, h, r ? '#ffffff' : pale) +
        text(x + (c + 0.5) * w, y + (r + 0.5) * h + 5, cell, 14);
    }));
    return body;
  }
  function rectangle(width, height, query, names = '') {
    const a = [110, 65], b = [330, 65], c = [330, 195], d = [110, 195];
    let body = polygon([a, b, c, d]) + right(110, 65) +
      text(220, 47, width) + text(96, 137, height, 15, 'end') + text(220, 137, query, 16);
    if (names) [a, b, c, d].forEach((p, i) => {
      body += dot(p, names[i], i === 0 || i === 3 ? -13 : 13, i < 2 ? -7 : 21);
    });
    return body;
  }
  function square(side, query = '') {
    return polygon([[140, 60], [280, 60], [280, 200], [140, 200]]) + right(140, 60) +
      text(210, 46, side) + text(210, 135, query, 16);
  }
  function equilateral() {
    return polygon([[210, 54], [125, 201], [295, 201]]) +
      text(150, 126, '2 cm', 15, 'end') + text(270, 126, '2 cm', 15, 'start') + text(210, 226, '2 cm');
  }
  function rhombus(side = '', names = '', diagonals = false) {
    const points = [[90, 130], [210, 55], [330, 130], [210, 205]];
    let body = polygon(points);
    if (side) body += text(142, 81, side);
    if (diagonals) body += line(points[0], points[2], orange, '5 4') + line(points[1], points[3], orange, '5 4');
    if (names) points.forEach((p, i) => { body += dot(p, names[i], i === 0 ? -16 : i === 2 ? 16 : 0, i === 3 ? 23 : -13); });
    return body;
  }
  function parallelogram(diagonals = false) {
    const p = [[125, 70], [325, 70], [275, 185], [75, 185]];
    let body = polygon(p);
    if (diagonals) {
      body += line(p[0], p[2], orange) + line(p[1], p[3], orange) + dot([200, 127.5], 'I', 0, 23);
      p.forEach((v, i) => { body += dot(v, 'ABCD'[i], i < 2 ? 0 : -8, i < 2 ? -14 : 23); });
    } else body += text(225, 51, '6 cm') + text(93, 127, '3 cm', 15, 'end');
    return body;
  }
  function regular(n, o = [210, 130], r = 88, start = 0) {
    return Array.from({ length: n }, (_, i) => polar(o, r, start + i * 360 / n));
  }

  share('v1-b3', [[MC, 1], [SA, 1]],
    bars(['An', 'Bắc', 'Cường'], [150, 153, 148], 160, 40, 'cm', 'Chiều cao ba bạn'),
    'Chiều cao đã cho: An 150 cm, Bắc 153 cm, Cường 148 cm; các cột cùng thang đo.', true);
  add('v1-b3', TF, 0, arrow([45, 140], [380, 140], ink) +
    dot([100, 140], 'a') + dot([210, 140], 'b') + dot([320, 140], 'c') + heading('a nhỏ nhất; b nằm giữa a và c'),
    'Tia số có a nhỏ nhất và b nằm giữa a, c; khoảng cách không biểu diễn giá trị cụ thể.');
  add('v1-b3', SA, 0, heading('Hai nhóm số liên tiếp') +
    line([60, 95], [360, 95]) + line([60, 180], [360, 180]) +
    dot([85, 95], '?') + dot([210, 95], '3 532') + dot([335, 95], '?') +
    dot([85, 180], '?') + dot([210, 180], '3 529') + dot([335, 180], '?') +
    note('Mỗi bước sang phải: tăng 1'),
    'Mỗi hàng gồm số liền trước, số đã cho và số liền sau; các số cần tìm để dấu hỏi.');
  function neighbors(value) {
    return heading('Các số liên tiếp trên tia số') + arrow([50, 135], [375, 135], ink) +
      dot([90, 135], '?') + dot([210, 135], value) + dot([330, 135], '?') +
      text(90, 185, 'Liền trước') + text(330, 185, 'Liền sau') + note('Mỗi bước sang phải: tăng 1');
  }
  add('v1-b3', MC, 0, neighbors('3 532'),
    'Số đã cho là 3 532; hai vị trí kề là số liền trước và số liền sau, chưa ghi các giá trị cần tìm.');
  add('v1-b3', TF, 1, neighbors('3 529'),
    'Số đã cho là 3 529; vị trí liền sau để dấu hỏi, không dùng giá trị 3 531 trong nhận định.');
  add('v1-b7', SA, 0, table(['Giai đoạn', 'Số tháng', 'Số ti vi'], [
    ['Đầu năm', '8', 'Tổng: 1 264'], ['Cuối năm', '4', '164 mỗi tháng']
  ], 'Doanh số ti vi trong năm') + note('Trung bình mỗi tháng: ? ti vi'),
    'Tám tháng đầu bán tổng cộng 1 264 ti vi, bốn tháng cuối mỗi tháng 164 ti vi. Không giả định doanh số từng tháng đầu bằng nhau.', true);
  add('v1-b7', SA, 1, heading('Căn hộ: 105 m²') + rect(45, 55, 330, 145, '#ffffff') +
    rect(45, 55, 95, 145, pale) + rect(140, 55, 85, 145, orange) +
    text(92, 103, 'Bếp, WC') + text(92, 131, '30 m²') + text(182, 103, 'Gỗ loại 1') +
    text(182, 131, '18 m²') + text(298, 103, 'Gỗ loại 2') + text(298, 131, '? m²') +
    text(210, 224, 'Gỗ: 350 và 170 nghìn đồng/m²', 14) + note('Công lát: 30 nghìn đồng/m²'),
    'Sơ đồ phân khu: căn hộ 105 m², bếp và nhà vệ sinh 30 m² không lát gỗ, gỗ loại 1 lát 18 m²; chưa biết diện tích loại 2.');

  function depth(total, description, query, part = '') {
    let body = heading(description) + line([55, 68], [355, 68], ink) + text(355, 55, 'Mặt nước', 14, 'end') +
      arrow([130, 68], [130, 205], orange) + text(145, 143, `${total} m`, 16, 'start') +
      text(285, 153, query, 16);
    if (part) body += text(210, 225, part);
    return body;
  }
  add('v1-b13', MC, 0, depth(80, 'Vịnh Thái Lan', 'Độ cao = ?'),
    'Đáy vịnh ở dưới mực nước biển 80 m; mực nước biển là mốc 0, số nguyên biểu diễn độ cao chưa ghi.');
  const integers = [-3, 4, 7, -7, 0, -1, 15, -8, 25];
  share('v1-b13', [[MC, 1], [SA, 1]],
    numberLine(-10, 25, 5, integers.map(n => [n, fmt(n), [-7, -1, 4, 15].includes(n) ? 105 : 75]), 'Các số đã cho'),
    'Các số −3, +4, 7, −7, 0, −1, +15, −8, 25 đặt đúng vị trí trên trục số; chưa chọn số nhỏ nhất hay lớn nhất.', true);
  add('v1-b13', TF, 0, numberLine(-60, -30, 10, [[-39, '−39'], [-54, '−54']], 'So sánh hai số nguyên'),
    'Hai số đã cho −39 và −54 trên cùng một trục số, không ghi kết luận so sánh.', true);
  add('v1-b13', TF, 1, numberLine(-3300, -3100, 50, [[-3179, '−3 179', 92], [-3279, '−3 279', 112]]),
    'Hai số −3 179 và −3 279 được đặt theo thang đo tuyến tính; không sử dụng kết luận trong nhận định.', true);
  add('v1-b13', SA, 0, heading('Nhiệt độ tháng 1 ở Siberia') +
    line([210, 65], [210, 200], ink) + line([195, 65], [225, 65], ink) + text(240, 70, '0°C', 16, 'start') +
    arrow([180, 65], [180, 200], orange) + text(164, 139, '25°C', 16, 'end') + text(240, 205, '?°C', 16, 'start'),
    'Nhiệt độ nằm dưới mốc 0°C một khoảng 25°C; giá trị có dấu cần tìm để dấu hỏi.');

  const hex = regular(6);
  add('v1-b18', MC, 0, polygon(hex) + hex.map((p, i) =>
    rect(p[0] - 10, p[1] - 8, 20, 16) + polygon([[p[0] - 13, p[1] - 8], [p[0], p[1] - 19], [p[0] + 13, p[1] - 8]], orange) +
    text(p[0] + (p[0] < 210 ? -25 : 25), p[1] + 5, `${i + 1}`, 14)).join('') + heading('Trạm biến áp đặt ở đâu?'),
    'Sáu ngôi nhà ở sáu đỉnh của hình lục giác đều; chưa đánh dấu vị trí trạm biến áp.');
  share('v1-b18', [[MC, 1], [TF, 1]], equilateral(),
    'Tam giác đều có cạnh 2 cm; các nhãn cạnh chỉ thể hiện độ dài đã cho, không ghi tổng.');
  share('v1-b18', [[TF, 0], [SA, 0]], square('5 cm'),
    'Hình vuông có cạnh 5 cm; chưa ghi tổng độ dài bốn cạnh.');
  let antGrid = rect(120, 40, 180, 180, '#ffffff');
  for (let i = 1; i < 3; i++) antGrid += line([120 + 60 * i, 40], [120 + 60 * i, 220]) + line([120, 40 + 60 * i], [300, 40 + 60 * i]);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
    const x = 120 + c * 60, y = 40 + r * 60;
    antGrid += line([x, y], [x + 60, y + 60], orange, '4 4') + line([x, y + 60], [x + 60, y], orange, '4 4');
  }
  add('v1-b18', SA, 1, antGrid + dot([120, 220], 'A', -16, 5) + dot([300, 40], 'B', 16, 5),
    'Lưới 3 × 3 ô vuông; A ở góc dưới trái, B ở góc trên phải. Nét đứt thể hiện các đường chéo được phép đi, không chọn sẵn đường ngắn nhất.');
  add('v1-b19', MC, 0, rectangle('6 cm', '4 cm', 'P = ?'),
    'Hình chữ nhật có hai cạnh kề 6 cm và 4 cm; chu vi là đại lượng cần tìm.');
  add('v1-b19', MC, 1, rhombus('4 cm') + note('Tổng độ dài các cạnh = ?'),
    'Hình thoi có cạnh 4 cm; chưa ghi tổng độ dài bốn cạnh.');
  add('v1-b19', TF, 0, parallelogram(true),
    'Hình bình hành ABCD có hai đường chéo AC và BD cắt nhau tại I; không ghi các đẳng thức cần xét.');
  share('v1-b19', [[TF, 1], [SA, 0]], parallelogram(),
    'Hình bình hành có hai cạnh kề 6 cm và 3 cm; không dùng nhận định bốn cạnh đều dài 6 cm.');
  add('v1-b19', SA, 1, rhombus('', '', true),
    'Hình thoi với hai đường chéo làm đường cắt; chưa đánh số hoặc ghi số mảnh.');
  add('v1-b20', MC, 0, polygon([[150, 55], [270, 55], [270, 205], [150, 205]]) + right(150, 55) +
    dot([150, 55], 'A', -15, -5) + dot([270, 55], 'B', 15, -5) +
    dot([270, 205], 'C', 15, 22) + dot([150, 205], 'D', -15, 22) +
    text(210, 41, '4 cm') + text(290, 137, '6 cm', 15, 'start') + text(210, 137, 'S = ?'),
    'Hình chữ nhật ABCD có AB = 4 cm và BC = 6 cm; chưa ghi diện tích.');
  add('v1-b20', MC, 1, rhombus('6 cm', 'MNPQ') + note('P = ?'),
    'Hình thoi MNPQ có MN = 6 cm; chu vi cần tìm.');
  add('v1-b20', TF, 0, heading('Khu vườn hình chữ nhật') + rect(100, 60, 240, 140) +
    line([180, 200], [260, 200], '#ffffff') + line([180, 200], [180, 180], orange) +
    line([260, 200], [260, 180], orange) + text(220, 46, '15 m') +
    text(86, 134, '10 m', 15, 'end') + bracket(180, 260, 215, 'Cổng: 1/3 chiều dài'),
    'Vườn dài 15 m, rộng 10 m; khoảng mở cổng bằng 1/3 chiều dài. Không ghi độ dài hàng rào trong nhận định.');
  const tiling = rectangle('9 m', '3 m', 'Phòng cần lát') +
    rect(350, 170, 32, 32, orange) + text(366, 224, '30 cm', 14);
  share('v1-b20', [[TF, 1], [SA, 1]], tiling,
    'Phòng dài 9 m, rộng 3 m; mẫu gạch vuông cạnh 30 cm vẽ riêng bên phải, không phải một lưới đã đếm số viên.');
  add('v1-b20', SA, 0, rectangle('4 cm', '6 cm', 'P = ?'),
    'Hai cạnh kề hình chữ nhật là 4 cm và 6 cm; chưa tính chu vi.');

  function hexSymmetry(mode) {
    let body = polygon(hex);
    if (mode === 'vertices') hex.forEach(p => { body += dot(p); });
    if (mode === 'sides') hex.forEach((p, i) => {
      const q = hex[(i + 1) % 6]; body += circle([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], 4, orange, orange);
    });
    return body + heading('Hình lục giác đều');
  }
  add('v1-b21', MC, 0, hexSymmetry(''), 'Hình lục giác đều để xét các trục đối xứng; chưa kẻ hoặc đếm các trục.');
  const trapezoid = polygon([[145, 65], [275, 65], [335, 195], [85, 195]]) +
    line([145, 57], [275, 57], orange) + line([85, 205], [335, 205], orange);
  share('v1-b21', [[MC, 1], [TF, 0]], trapezoid,
    'Hình thang cân với đáy lớn dài hơn đáy nhỏ; hai đáy được tô nhấn, chưa kẻ trục đối xứng.');
  add('v1-b21', TF, 1, `<path d="M 155 210 V 50 H 220 Q 280 50 280 100 Q 280 150 220 150 H 185 V 210 Z M 185 78 V 122 H 220 Q 250 122 250 100 Q 250 78 220 78 Z" fill="${green}" fill-rule="evenodd"/>`,
    'Chữ P nét khối có một nét đứng và một vòng ở nửa trên bên phải; không kẻ một trục đối xứng giả.');
  add('v1-b21', SA, 0, hexSymmetry('vertices'),
    'Lục giác đều với các đỉnh được đánh dấu để xét các trục qua hai đỉnh đối diện; chưa kẻ hay ghi số trục.');
  add('v1-b21', SA, 1, hexSymmetry('sides'),
    'Lục giác đều với trung điểm các cạnh đánh dấu màu cam; chưa kẻ hay ghi số trục qua các trung điểm đối diện.');
  const fourCircles = [[150, 70], [270, 70], [270, 190], [150, 190]].map(p => circle(p, 37, pale) + dot(p)).join('') +
    polygon([[150, 70], [270, 70], [270, 190], [150, 190]], 'none', orange);
  share('v1-b22', [[MC, 0], [SA, 1]], fourCircles,
    'Bốn đường tròn cùng bán kính có tâm tại bốn đỉnh hình vuông; nét cam nối các tâm, chưa chọn tâm đối xứng hoặc ghép cặp.');
  add('v1-b22', MC, 1, polygon(regular(5, [210, 132], 88, 90)),
    'Hình ngũ giác đều; không đánh dấu một tâm đối xứng giả.');
  let fourArrows = '';
  for (const degrees of [0, 90, 180, 270]) fourArrows +=
    `<g transform="rotate(${degrees} 210 130)">${polygon([[225, 120], [275, 120], [275, 109], [302, 130], [275, 151], [275, 140], [225, 140]])}</g>`;
  add('v1-b22', TF, 0, fourArrows + dot([210, 130], 'O', 0, 6),
    'Bốn mũi tên bằng nhau hướng lên, xuống, trái, phải, bố trí đối xứng quanh điểm O.');
  let wings = '';
  for (const degrees of [0, 120, 240]) wings += `<g transform="rotate(${degrees} 210 130)">${rect(210, 130, 95, 34)}</g>`;
  add('v1-b22', TF, 1, wings + dot([210, 130], 'O', -15, -12),
    'Ba hình chữ nhật bằng nhau có chung một đỉnh O; các cánh cách nhau 120°. Không diễn giải đối xứng quay 120° thành đối xứng tâm.');
  const octagon = (cx, cy) => {
    const a = 45, b = a * (Math.sqrt(2) - 1);
    return polygon([[cx - b, cy - a], [cx + b, cy - a], [cx + a, cy - b], [cx + a, cy + b],
      [cx + b, cy + a], [cx - b, cy + a], [cx - a, cy + b], [cx - a, cy - b]]);
  };
  add('v1-b22', SA, 0, [[165, 85], [255, 85], [165, 175], [255, 175]].map(p => octagon(...p)).join(''),
    'Mẫu gồm các bát giác bằng nhau xếp hai hàng, hai cột, để lại lỗ hình vuông ở giữa; không ghi số bát giác.');

  const tank = heading('Vòi chảy đều vào bể trống') + rect(120, 70, 180, 130, '#ffffff') +
    arrow([85, 48], [140, 85], orange) + text(210, 126, 'Sau 10 phút') + text(210, 155, 'Phần bể = ?') +
    note('Sau 40 phút: đầy bể');
  share('v2-b23', [[TF, 1], [SA, 0]], tank,
    'Vòi nước chảy đều, 40 phút đầy bể ban đầu trống; xét sau 10 phút. Không vẽ mức nước 1/2 theo nhận định.');
  const timeStrip = (minutes, query) => {
    const total = minutes > 60 ? 120 : 60, x = 50, w = 320;
    let body = heading(`${minutes} phút; ${query}`) + rect(x, 95, w, 50, '#ffffff') +
      rect(x, 95, w * minutes / total, 50, orange);
    for (let n = 0; n <= total; n += 15) body += line([x + w * n / total, 95], [x + w * n / total, 145]) +
      text(x + w * n / total, 170, n, 14);
    return body + note('Vạch chia: phút; 60 phút = 1 giờ');
  };
  add('v2-b23', MC, 0, timeStrip(15, '? giờ'),
    'Thanh thời gian 60 phút có các vạch cách đều; tô 15 phút đã cho, chưa ghi phần của một giờ.', true);
  share('v2-b23', [[TF, 0], [SA, 1]], timeStrip(90, '? giờ'),
    'Thanh thời gian 120 phút có mốc 60 phút bằng một giờ; tô 90 phút đã cho, không ghi số giờ cần xét.', true);
  add('v2-b23', MC, 1, heading('Tiền thưởng: 200 000 đồng') + rect(45, 90, 330, 65, '#ffffff') +
    rect(45, 90, 132, 65, orange) + text(111, 115, 'Mua quà') + text(111, 142, '80 000 đồng', 14) +
    text(276, 127, 'Còn lại') + note('Đã tiêu: ? phần tiền thưởng'),
    'Khung biểu diễn 200 000 đồng tiền thưởng, miền cam là 80 000 đồng mua quà; không ghi phân số đã tiêu.', true);
  add('v2-b24', MC, 0, heading('Phần học sinh yêu thích từng môn') +
    ['Bóng bàn', 'Bóng đá', 'Bóng chuyền'].map((s, i) => {
      const y = 65 + 55 * i, fractions = [4 / 5, 7 / 10, 1 / 2], labels = ['4/5', '7/10', '1/2'];
      return text(115, y + 22, s, 15, 'end') + rect(130, y, 220, 32, '#ffffff') +
        rect(130, y, 220 * fractions[i], 32) + text(368, y + 22, labels[i], 16);
    }).join(''),
    'Ba thanh cùng biểu diễn cả lớp: bóng bàn 4/5, bóng đá 7/10, bóng chuyền 1/2. Các nhóm sở thích có thể trùng nhau.', true);
  const apple = (x, y) => circle([x - 4, y], 8, orange) + circle([x + 4, y], 8, orange) +
    line([x, y - 7], [x + 3, y - 14], ink);
  const apples = heading('Chia đều 15 quả táo cho 4 người') +
    Array.from({ length: 15 }, (_, i) => apple(110 + (i % 5) * 50, 65 + Math.floor(i / 5) * 32)).join('') +
    [0, 1, 2, 3].map(i => rect(35 + i * 96, 175, 84, 40, '#ffffff') + text(77 + i * 96, 201, '? quả')).join('') +
    note('Mỗi ô là phần của một người');
  share('v2-b24', [[MC, 1], [SA, 0]], apples,
    'Mười lăm quả táo và bốn ô phần nhận bằng nhau; chưa chia sẵn táo hoặc ghi phần mỗi người.');
  add('v2-b24', TF, 0, numberLine(0, 2, 0.5, [[5 / 3, '5/3', 88], [15 / 11, '15/11', 112]], 'Khối lượng (kg)'),
    'Hai khối lượng 5/3 kg và 15/11 kg đặt đúng vị trí trên cùng trục tuyến tính; chưa ghi quan hệ so sánh.', true);
  add('v2-b24', TF, 1, numberLine(0.7, 0.9, 0.05, [[5 / 6, '5/6', 88], [4 / 5, '4/5', 112]], 'Vận tốc (km/h)'),
    'Hai vận tốc 5/6 km/h và 4/5 km/h trên cùng thang đo; không dùng quan hệ nhỏ hơn trong nhận định.', true);
  add('v2-b25', SA, 1, heading('Toàn bộ tiền lương') + rect(40, 85, 340, 75, '#ffffff') +
    rect(40, 85, 136, 75) + rect(176, 85, 85, 75, orange) +
    text(108, 115, 'Chi tiêu') + text(108, 143, '2/5') + text(218, 115, 'Mua quà') +
    text(218, 143, '1/4') + text(320, 115, 'Còn lại') + text(320, 143, '?'),
    'Tiền lương chia thành phần chi tiêu 2/5, mua quà 1/4 và phần còn lại chưa ghi giá trị.', true);
  add('v2-b26', MC, 1, rectangle('7/2 cm', '? cm', 'S = 21/10 cm²'),
    'Hình chữ nhật dài 7/2 cm, diện tích 21/10 cm²; chiều rộng chưa biết.');
  add('v2-b26', SA, 1, heading('Toàn bộ học sinh lớp 6A') + rect(65, 55, 290, 150, '#ffffff') +
    rect(65, 55, 290 / 3, 150) + rect(65, 55, 290 / 3, 75, orange) +
    text(245, 113, 'Nhóm thích Toán:') + text(245, 140, '1/3 cả lớp') +
    text(245, 172, 'Thích Văn: 1/2 nhóm Toán', 14) + note('Thích cả hai: ? phần cả lớp'),
    'Khung là cả lớp; miền xanh và cam là 1/3 thích Toán, miền cam là 1/2 của nhóm đó thích Ngữ văn. Không giả định về sở thích ngoài nhóm Toán.', true);
  add('v2-b27', MC, 1, heading('Lấy 2/5 của đoạn dài 30 m') + line([60, 130], [360, 130]) +
    Array.from({ length: 6 }, (_, i) => line([60 + i * 60, 123], [60 + i * 60, 137])).join('') +
    line([60, 130], [180, 130], orange) + bracket(60, 360, 185, '30 m') + text(120, 108, '? m'),
    'Đoạn dài 30 m được chia năm phần bằng nhau; hai phần đầu tô cam là độ dài cần tìm.');
  add('v2-b27', TF, 1, heading('1 ha = 10 000 m²') + rect(135, 55, 150, 150, '#ffffff') +
    rect(135, 55, 75, 75) + rect(210, 55, 75, 75) + rect(135, 130, 75, 75) + note('Phần tô màu: 3/4 ha'),
    'Một hình vuông biểu diễn 1 ha, chia bốn phần bằng nhau và tô ba phần. Không ghi số mét vuông trong nhận định.');
  add('v2-b27', SA, 1, depth(300, 'Độ sâu tối đa của tàu ngầm', 'Độ sâu = ?', 'Đang lặn: 2/5 độ sâu tối đa'),
    'Mặt nước biển là mốc; độ sâu tối đa 300 m. Tàu đang ở 2/5 độ sâu tối đa, chưa đánh dấu vị trí bằng giá trị tính được.');
  add('v2-b28', MC, 1, numberLine(-7.6, -7.5, 0.02, [[-7.6, '−7,6', 90], [-7.52, '−7,52', 112]]),
    'Hai số −7,6 và −7,52 đặt chính xác trên cùng trục số tuyến tính, không ghi kết luận so sánh.', true);
  add('v2-b28', TF, 0, numberLine(-500, 100, 100, [[-421.3, '−421,3'], [0.15, '0,15', 90]]),
    'Các số −421,3 và 0,15 được đặt trên cùng thang đo; số dương nằm hơi bên phải mốc 0.', true);
  function freezing(includeWater) {
    return numberLine(-120, 0, 30, [[-117, 'Rượu', 90], [-38.83, 'Thủy ngân', 112], ...(includeWater ? [[0, 'Nước', 90]] : [])], 'Nhiệt độ đông đặc (°C)') +
      text(85, 217, 'Rượu: −117°C') + text(277, 217, 'Thủy ngân: −38,83°C') +
      (includeWater ? text(210, 245, 'Nước: 0°C') : '');
  }
  add('v2-b28', TF, 1, freezing(false),
    'Nhiệt độ đông đặc đã cho: rượu −117°C, thủy ngân −38,83°C. Không dùng thứ tự lớn hơn trong nhận định.', true);
  add('v2-b28', SA, 1, freezing(true),
    'Nhiệt độ đông đặc: rượu −117°C, nước 0°C, thủy ngân −38,83°C; chưa chọn nhiệt độ nhỏ nhất.', true);
  add('v2-b29', SA, 1, numberLine(-5, 0, 1, [[-4.5, 'Nước đá: −4,5°C', 90], [0, '0°C', 112]], 'Tăng đến nhiệt độ nóng chảy') +
    bracket(78, 375, 200, 'Độ tăng = ?°C'),
    'Từ nhiệt độ ban đầu −4,5°C đến mốc nóng chảy 0°C; khoảng cần tăng để dấu hỏi.', true);
  const wood = heading('Thanh gỗ dài 6,32 m') + rect(50, 100, 320, 42) +
    [1, 2, 3].map(i => line([50 + i * 80, 100], [50 + i * 80, 142], orange)).join('') +
    [0, 1, 2, 3].map(i => text(90 + i * 80, 127, '? m')).join('') + note('Chia thành 4 đoạn bằng nhau');
  share('v2-b30', [[MC, 1], [SA, 0]], wood,
    'Thanh gỗ dài 6,32 m, chia bốn đoạn bằng nhau; chưa ghi chiều dài chính xác hoặc làm tròn của mỗi đoạn.');

  const intersection = line([55, 150], [365, 150]) + line([115, 225], [315, 35], orange) +
    dot([140, 150], 'A') + dot([215, 130], 'B', 18, 3) + dot([115 + 200 * 75 / 190, 150], 'P', 0, 23) +
    text(365, 137, 'a') + text(321, 41, 'b');
  share('v2-b32', [[MC, 0], [TF, 0]], intersection,
    'Hai đường thẳng a, b cắt tại P; A thuộc a, không thuộc b; B thuộc b, không thuộc a.');
  const collinear = line([45, 145], [380, 145]) + [80, 165, 250, 335].map((x, i) => dot([x, 145], 'ABCD'[i])).join('');
  share('v2-b32', [[MC, 1], [TF, 1], [SA, 1]], collinear,
    'Bốn điểm A, B, C, D phân biệt cùng nằm trên một đường thẳng; thứ tự vẽ chỉ là một cách bố trí, không thêm giả thiết độ dài.');
  add('v2-b32', SA, 0, line([45, 160], [380, 160]) + [100, 210, 320].map((x, i) => dot([x, 160], 'ABC'[i])).join('') +
    dot([245, 65], 'S'),
    'A, B, C phân biệt và thẳng hàng; S nằm ngoài đường thẳng ABC. Không ghi số bộ ba thẳng hàng.');
  const orderedRay = arrow([75, 145], [380, 145]) + dot([75, 145], 'A') + dot([205, 145], 'C') +
    dot([320, 145], 'B') + text(379, 126, 'x') + heading('C ∈ tia Ax; B ∈ tia Cx');
  share('v2-b33', [[MC, 0], [MC, 1], [TF, 0], [TF, 1]], orderedRay,
    'A, B, C phân biệt; C trên tia Ax và B trên tia Cx. Không vẽ CB, BC thành hai tia đối chung gốc.');
  const noncollinear = dot([95, 190], 'A', -15, 15) + dot([285, 110], 'B', 14, -7) + dot([170, 55], 'C', -14, -10);
  add('v2-b33', SA, 0, noncollinear + line([95, 190], [285, 110], orange, '5 4') +
    line([95, 190], [170, 55], orange, '5 4') + line([285, 110], [170, 55], orange, '5 4'),
    'Ba điểm A, B, C không thẳng hàng; các nét đứt nối từng cặp để xác định tia, chưa vẽ hoặc đếm tất cả các tia.');
  add('v2-b33', SA, 1, noncollinear + arrow([95, 190], [356.25, 80], green) +
    arrow([170, 55], [331, 132], orange),
    'Ba điểm không thẳng hàng; tia AB đi từ A qua B và tia CB đi từ C qua B, cả hai đều tiếp tục sau B.');

  let ruler = heading('Đo AB bằng thước bị gãy') + rect(40, 130, 345, 55, pale) +
    `<path d="M 40 130 l 8 10 l -8 9 l 8 10 l -8 10 l 8 10 l -8 6" fill="none" stroke="${ink}" stroke-width="2"/>`;
  const rulerX = n => 50 + (n - 2) * 25;
  for (let n = 2; n <= 15; n++) ruler += line([rulerX(n), 130], [rulerX(n), 142], ink) + text(rulerX(n), 165, n, 14);
  add('v2-b34', MC, 0, ruler + line([rulerX(3), 95], [rulerX(12), 95], orange) +
    dot([rulerX(3), 95], 'A') + dot([rulerX(12), 95], 'B') +
    line([rulerX(3), 95], [rulerX(3), 130], orange, '4 4') +
    line([rulerX(12), 95], [rulerX(12), 130], orange, '4 4') + note('Các vạch trên thước: cm; AB = ?'),
    'A trùng vạch 3 cm, B trùng vạch 12 cm trên thước bị gãy; các vạch cách đều, chưa ghi độ dài AB.', true);
  let steps = heading('Chiều dài lớp học: ? m') + line([40, 145], [380, 145]);
  for (let i = 0; i <= 18; i++) steps += line([40 + i * 340 / 18, 139], [40 + i * 340 / 18, 151]);
  add('v2-b34', MC, 1, steps + bracket(40, 380, 185, '18 bước') + text(210, 110, 'Mỗi bước khoảng 0,6 m'),
    'Chiều dài lớp học gồm 18 bước, mỗi bước khoảng 0,6 m; chưa ghi tích là độ dài lớp.');
  function circleRadii(two) {
    const o = [200, 130], r = 77, m = polar(o, r, 25), n = polar(o, r, 140);
    let body = circle(o, r, pale) + dot(o, 'O', -10, 23) + dot(m, 'M', 13, 4) +
      heading('Đường tròn tâm O, bán kính 2 cm');
    if (two) body += line(o, m) + line(o, n, orange) + dot(n, 'N', -15, -5);
    else body += line(o, m, orange) + note('OM = ? mm');
    return body;
  }
  add('v2-b34', TF, 0, circleRadii(true),
    'M và N thuộc đường tròn tâm O, bán kính 2 cm; OM, ON là các đoạn cần xét.');
  add('v2-b34', SA, 1, circleRadii(false),
    'M nằm đúng trên đường tròn tâm O có bán kính 2 cm; độ dài OM theo milimét chưa ghi.');
  const brokenTree = heading('Hai phần của cây bị gãy') + line([65, 215], [345, 215], ink) +
    rect(125, 85, 14, 130) + line([125, 85], [139, 85], orange) +
    line([244, 155], [285, 91], green) + text(110, 157, '3 m', 16, 'end') +
    text(298, 126, '1,75 m', 16, 'start') + note('Chiều cao trước khi gãy = ? m');
  share('v2-b34', [[TF, 1], [SA, 0]], brokenTree,
    'Thân còn lại dài 3 m; ngọn gãy dài 1,75 m được vẽ riêng. Không giả định ngọn chạm đất và không dùng chiều cao trong nhận định.');

  function midpointI(query) {
    return heading('I là trung điểm AB') + line([60, 125], [360, 125]) +
      dot([60, 125], 'A') + dot([210, 125], 'I') + dot([360, 125], 'B') +
      line([132, 119], [138, 131], orange) + line([282, 119], [288, 131], orange) +
      text(135, 158, '4,5 cm') + text(285, 158, '? cm') + note(query);
  }
  add('v2-b35', MC, 0, midpointI('AB = ? cm'),
    'I là trung điểm AB, IA = 4,5 cm; hai nửa đánh dấu bằng nhau, không ghi độ dài IB hay AB.');
  add('v2-b35', TF, 1, midpointI('Xét độ dài IB'),
    'I là trung điểm AB, IA = 4,5 cm; không ghi IB = 9 cm theo nhận định.');
  function nestedMidpoint(query) {
    return heading('C là trung điểm AB; D là trung điểm AC') + line([60, 125], [360, 125]) +
      [[60, 'A'], [135, 'D'], [210, 'C'], [360, 'B']].map(([x, s]) => dot([x, 125], s)).join('') +
      line([95, 119], [101, 131], orange) + line([170, 119], [176, 131], orange) +
      text(172, 158, '2 cm') + note(query);
  }
  add('v2-b35', MC, 1, nestedMidpoint('AB = ? cm'), 'C là trung điểm AB, D là trung điểm AC, CD = 2 cm; chưa ghi độ dài AB.');
  add('v2-b35', TF, 0, nestedMidpoint('AD = ? cm'), 'C là trung điểm AB, D là trung điểm AC, CD = 2 cm; AD chưa ghi giá trị cần xét.');
  add('v2-b35', SA, 0, nestedMidpoint('AC = ? cm'), 'C là trung điểm AB, D là trung điểm AC, CD = 2 cm; AC chưa biết.');
  add('v2-b35', SA, 1, nestedMidpoint('DB = ? cm'), 'C là trung điểm AB, D là trung điểm AC, CD = 2 cm; DB chưa biết.');

  const threeRays = dot([110, 195], 'O', -15, 17) +
    [[0, 'a'], [40, 'b'], [80, 'c']].map(([angle, label]) => {
      const p = polar([110, 195], 160, angle);
      return arrow([110, 195], p) + text(p[0] + 14, p[1] + 3, label);
    }).join('');
  share('v2-b36', [[MC, 0], [TF, 1], [SA, 1]], threeRays,
    'Ba tia phân biệt Oa, Ob, Oc chung gốc, không có hai tia đối nhau; cách bố trí không thêm số đo góc, không ghi số góc.');
  const xy = arrow([210, 140], [40, 140]) + arrow([210, 140], [380, 140]) +
    dot([140, 140], 'A') + dot([270, 140], 'B') + text(40, 123, 'x') + text(380, 123, 'y');
  share('v2-b36', [[MC, 1], [TF, 0], [SA, 0]], xy,
    'Hai điểm A, B phân biệt thuộc đường thẳng xy; x, y chỉ hai hướng của đường thẳng, chưa ghi loại hoặc số góc.');
  function measuredAngle(o, degrees, label, r = 65) {
    const a = polar(o, r, 0), b = polar(o, r, degrees), arcA = polar(o, 23, 0), arcB = polar(o, 23, degrees);
    return arrow(o, a) + arrow(o, b) +
      `<path d="M ${arcA} A 23 23 0 0 0 ${arcB}" fill="none" stroke="${orange}" stroke-width="2"/>` +
      dot(o) + text(o[0], o[1] + 24, label);
  }
  const fourAngles = measuredAngle([82, 105], 63, 'A = 63°') + measuredAngle([307, 105], 135, 'M = 135°') +
    measuredAngle([82, 221], 91, 'B = 91°') + measuredAngle([307, 221], 179, 'T = 179°');
  share('v2-b37', [[MC, 0], [MC, 1], [SA, 0], [SA, 1]], fourAngles,
    'Các góc được vẽ đúng số đo 63°, 135°, 91°, 179°; chưa phân loại, chọn góc lớn nhất hay ghi số góc từng loại.');
  add('v2-b37', TF, 0, measuredAngle([210, 190], 91, 'B = 91°', 130),
    'Góc B có số đo đã cho 91°; chưa ghi tên loại góc.');
  add('v2-b37', TF, 1, measuredAngle([210, 155], 179, 'T = 179°', 140),
    'Góc T được vẽ 179°, hai cạnh không thẳng hàng; không vẽ thành góc 180° theo nhận định.');

  const cases = bars(['Hà Nội', ['Bình', 'Thuận'], 'TP.HCM'], [20, 9, 9], 20, 5, 'ca', 'Bản tin ngày 18-3-2020');
  share('v2-b38', [[MC, 0], [SA, 0]], cases,
    'Ca mắc mới đã cho: Hà Nội 20, Bình Thuận 9, Thành phố Hồ Chí Minh 9; chưa ghi tổng hoặc chọn địa phương.', true);
  add('v2-b38', SA, 1, table(['Tổng ca', 'Người nước ngoài', 'Không phải N.N.'], [['60', '24', '?']], 'Bản tin: 60 ca trong 12 ngày'),
    'Trong 60 ca đã nêu có 24 người nước ngoài; số ca không phải người nước ngoài chưa biết.', true);

  function car(x, y) {
    return `<path d="M ${x - 12} ${y + 3} V ${y - 3} L ${x - 6} ${y - 9} H ${x + 5} L ${x + 11} ${y - 3} V ${y + 3} Z" fill="${pale}" stroke="${green}" stroke-width="2"/>` +
      circle([x - 7, y + 4], 3, ink, ink) + circle([x + 7, y + 4], 3, ink, ink);
  }
  function carRows(labels, counts) {
    let body = heading('Bãi đỗ xe') + car(145, 238) + text(230, 243, '= 3 ô tô');
    labels.forEach((s, i) => {
      const y = 65 + i * 33;
      body += text(104, y + 5, s, 15, 'end');
      for (let k = 0; k < counts[i]; k++) body += car(132 + k * 35, y);
    });
    return body;
  }
  add('v2-b39', MC, 0, carRows(['Thứ Hai'], [5]),
    'Thứ Hai có 5 biểu tượng ô tô; mỗi biểu tượng ứng với 3 ô tô. Chưa ghi tổng số ô tô.', true);
  add('v2-b39', TF, 0, carRows(['Thứ Ba', 'Thứ Tư'], [7, 3]),
    'Thứ Ba có 7 biểu tượng, thứ Tư có 3; mỗi biểu tượng ứng với 3 ô tô. Không ghi chênh lệch trong nhận định.', true);
  add('v2-b39', SA, 1, carRows(['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu'], [5, 7, 3, 4, 6]),
    'Số biểu tượng từ thứ Hai đến thứ Sáu là 5, 7, 3, 4, 6; mỗi biểu tượng tương ứng 3 ô tô, chưa ghi tổng.', true);
  const envelope = (x, y) => rect(x - 15, y - 10, 30, 20, '#ffffff') +
    line([x - 15, y - 10], [x, y + 2]) + line([x, y + 2], [x + 15, y - 10]);
  add('v2-b39', MC, 1, heading('Thứ Sáu: 8 tin nhắn') + envelope(155, 105) +
    text(245, 110, '= 2 tin nhắn') + text(210, 178, 'Cần ? biểu tượng', 17),
    'Thứ Sáu nhận 8 tin nhắn; một phong bì biểu diễn 2 tin nhắn. Chưa vẽ số biểu tượng cần tìm.', true);
  add('v2-b39', TF, 1, heading('Thứ Năm: 2 tin nhắn') + envelope(155, 105) +
    text(245, 110, '= 2 tin nhắn') + text(210, 178, 'Số biểu tượng cần vẽ: ?'),
    'Thứ Năm nhận 2 tin nhắn, mỗi biểu tượng ứng với 2 tin nhắn; phong bì trong hình chỉ là chú giải, không vẽ hai biểu tượng theo nhận định.', true);
  add('v2-b39', SA, 0, bars(['T2', 'T3', 'T4', 'T5', 'T6'], [6, 4, 4, 2, 8], 8, 2, 'tin nhắn', 'Tin nhắn từ thứ Hai đến thứ Sáu'),
    'Số tin nhắn theo thứ tự từ thứ Hai đến thứ Sáu: 6, 4, 4, 2, 8; chưa ghi tổng.', true);

  const days = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
  const study = [80, 100, 60, 80, 120, 90, 0];
  share('v2-b40', [[MC, 0], [MC, 1], [SA, 0]], bars(days, study, 120, 30, 'phút', 'Thời gian tự học của An'),
    'Từ thứ Hai đến Chủ nhật: 80, 100, 60, 80, 120, 90, 0 phút; các cột có chung mốc 0 và chưa ghi tổng.', true);
  add('v2-b40', TF, 0, bars(['Thứ Tư', 'Thứ Sáu'], [60, 120], 120, 30, 'phút', 'Thời gian tự học đã cho'),
    'Thứ Tư 60 phút, thứ Sáu 120 phút; không ghi kết luận về tỉ số.', true);
  add('v2-b40', TF, 1, bars([['Hành', 'động'], ['Khoa học', 'viễn tưởng'], ['Hoạt', 'hình'], 'Hài'], [6, 5, 12, 8], 12, 3, 'bạn', 'Sở thích xem phim'),
    'Số bạn thích phim hành động 6, khoa học viễn tưởng 5, hoạt hình 12, hài 8; các cột theo đúng số liệu, không theo kết luận sai.', true);
  add('v2-b40', SA, 1, bars(days, [80, 100, 60, 80, 120, 90, 50], 120, 30, 'phút', 'Kịch bản Chủ nhật thêm 50 phút'),
    'Sáu ngày đầu có 80, 100, 60, 80, 120, 90 phút; Chủ nhật theo giả thiết mới là 50 phút, không dùng 0 phút của câu khác.', true);
  add('v2-b41', MC, 0, bars(['6A', '6B', '6C', '6D'], [8, 7, 12, 15], 16, 4, 'học sinh', 'Học sinh giỏi Toán'),
    'Số học sinh giỏi Toán của 6A, 6B, 6C, 6D: 8, 7, 12, 15; chưa chọn lớp nhiều nhất.', true);
  add('v2-b41', MC, 1, bars([['Bóng', 'đá'], ['Cầu', 'lông'], ['Cờ', 'vua'], ['Bóng', 'bàn']], [5, 6, 12, 9], 12, 3, 'bạn nữ', 'Sở thích thể thao của nữ'),
    'Số bạn nữ theo môn bóng đá, cầu lông, cờ vua, bóng bàn lần lượt 5, 6, 12, 9; chỉ vẽ số liệu nữ đã cho.', true);
  add('v2-b41', TF, 0, bars(['Nam', 'Nữ'], [10, 12], 12, 3, 'bạn', 'Các bạn thích cờ vua', [green, orange]),
    'Có 10 bạn nam và 12 bạn nữ thích cờ vua; hai cột dùng cùng thang đo.', true);
  add('v2-b41', TF, 1, bars(['Ngữ văn', 'Toán'], [11, 7], 12, 3, 'học sinh', 'Học sinh giỏi của lớp 6B', [green, orange]),
    '6B có 11 học sinh giỏi Ngữ văn, 7 học sinh giỏi Toán; chiều cao cột theo dữ kiện, không theo nhận định.', true);
  add('v2-b41', SA, 0, bars(['6A', '6B', '6C', '6D'], [9, 11, 16, 12], 16, 4, 'học sinh', 'Học sinh giỏi Ngữ văn'),
    'Số học sinh giỏi Ngữ văn của 6A, 6B, 6C, 6D lần lượt 9, 11, 16, 12; không ghi tổng.', true);
  function fanBars() {
    const values = [[35, 51], [41, 49], [37, 32]], bottom = 194, Y = n => bottom - n * 2.2;
    let body = heading('Số quạt bán theo tháng') + text(35, 47, 'chiếc', 14, 'start');
    for (let n = 0; n <= 60; n += 15) body += line([52, Y(n)], [390, Y(n)], pale) + text(44, Y(n) + 5, n, 14, 'end');
    body += line([52, Y(60)], [52, bottom], ink) + line([52, bottom], [390, bottom], ink);
    values.forEach((pair, i) => {
      const x = 110 + i * 112;
      pair.forEach((n, j) => { body += rect(x - 29 + j * 32, Y(n), 26, bottom - Y(n), j ? orange : green) + text(x - 16 + j * 32, Y(n) - 8, n, 14); });
      body += text(x, 216, `Tháng ${i + 5}`, 14);
    });
    return body + rect(98, 234, 13, 13, green) + text(118, 246, 'Quạt trần', 14, 'start') +
      rect(240, 234, 13, 13, orange) + text(260, 246, 'Quạt cây', 14, 'start');
  }
  add('v2-b41', SA, 1, fanBars(),
    'Biểu đồ cột kép: tháng 5 (35 quạt trần; 51 quạt cây), tháng 6 (41; 49), tháng 7 (37; 32). Chưa ghi tổng.', true);

  function die(x, y, value, size = 44) {
    const positions = {
      1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]],
      4: [[-1, -1], [1, -1], [-1, 1], [1, 1]],
      5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]],
      6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]]
    };
    return rect(x - size / 2, y - size / 2, size, size, '#ffffff') +
      positions[value].map(([a, b]) => circle([x + a * size / 4, y + b * size / 4], 3, ink, ink)).join('');
  }
  add('v2-b42', MC, 0, heading('Các mặt của xúc xắc') + [1, 2, 3, 4, 5, 6].map((n, i) =>
    die(100 + (i % 3) * 110, 85 + Math.floor(i / 3) * 95, n) + text(100 + (i % 3) * 110, 125 + Math.floor(i / 3) * 95, n)).join(''),
    'Sáu mặt xúc xắc có 1 đến 6 chấm; không đánh dấu sẵn các mặt có số chấm nguyên tố.');
  function rolls(an, binh) {
    let body = heading('Trúng số: +10 điểm; không trúng: −5 điểm');
    const rows = [];
    if (an) rows.push(['An chọn 3', [2, 3, 6, 4, 3]]);
    if (binh) rows.push(['Bình chọn 4', [4, 3, 4, 5, 4]]);
    rows.forEach(([s, nums], i) => {
      const y = 97 + i * 90;
      body += text(20, y - 35, s, 15, 'start');
      nums.forEach((n, k) => { body += die(55 + k * 77, y, n); });
    });
    return body;
  }
  add('v2-b42', MC, 1, rolls(true, true),
    'An chọn 3 và gieo 2; 3; 6; 4; 3. Bình chọn 4 và gieo 4; 3; 4; 5; 4. Chỉ vẽ các lần gieo, chưa tính điểm hoặc chọn người thắng.');
  add('v2-b42', TF, 0, heading('Kết quả gieo: 5 chấm') + die(210, 128, 5, 100) + note('Xét sự kiện: số chấm không phải 6'),
    'Kết quả thực tế là mặt 5 chấm; chưa ghi kết luận sự kiện.');
  add('v2-b42', TF, 1, heading('Tấm bìa có các ô Gấu, Nai, Cáo') +
    ['Gấu', 'Nai', 'Cáo'].map((s, i) => rect(60 + i * 100, 110, 100, 65) + text(110 + i * 100, 151, s, 17)).join('') +
    arrow([210, 70], [210, 108], orange) + note('Mũi tên dừng ở ô Nai'),
    'Sơ đồ các ô Gấu, Nai, Cáo và mũi tên chỉ ô Nai. Bố trí ô chỉ minh họa kết quả, không giả định diện tích hoặc xác suất bằng nhau.');
  add('v2-b42', SA, 0, rolls(true, false) + note('Điểm của An = ?'),
    'An chọn 3, năm kết quả 2; 3; 6; 4; 3; quy tắc +10 khi trúng, −5 khi không trúng. Không ghi tổng điểm.');
  add('v2-b42', SA, 1, rolls(false, true) + note('Điểm của Bình = ?'),
    'Bình chọn 4, năm kết quả 4; 3; 4; 5; 4; quy tắc +10 khi trúng, −5 khi không trúng. Không ghi tổng điểm.');
  share('v2-b43', [[MC, 0], [MC, 1]], bars(['1', '2', '3', '4', '5', '6'], [15, 20, 18, 22, 10, 15], 25, 5, 'lần', 'Minh gieo xúc xắc 100 lần') +
    text(210, 245, 'Trục ngang: số chấm', 14),
    'Số lần xuất hiện các mặt 1, 2, 3, 4, 5, 6 lần lượt 15, 20, 18, 22, 10, 15; không cộng sẵn nhóm kết quả hay ghi xác suất.', true);
  const balls = bars(['Xanh', 'Đỏ', 'Tím', 'Vàng'], [43, 22, 18, 17], 50, 10, 'lần', 'Bình lấy bóng 100 lần, có hoàn lại',
    [green, '#b64f4f', '#8063a6', orange]);
  share('v2-b43', [[TF, 0], [TF, 1], [SA, 1]], balls,
    'Kết quả 100 lần lấy bóng có hoàn lại: xanh 43, đỏ 22, tím 18, vàng 17. Không vẽ số bóng trong túi hoặc ghi xác suất cần xét.', true);
  add('v2-b43', SA, 0, table(['Số lần thử', 'Số lần được bi đỏ', 'Xác suất đỏ'], [['30', '13', '?']], 'Khoa lấy bi, trả lại sau mỗi lần'),
    'Thí nghiệm gồm 30 lần lấy và hoàn lại, có 13 lần được bi đỏ; xác suất thực nghiệm chưa ghi.', true);

  window.GeometryExercises.register(6, registry);
})();
