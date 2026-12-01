(function () {
  'use strict';

  const C = { green: '#16766a', mint: '#dceee3', orange: '#e4ac62', blue: '#829ebe', ink: '#213c44', white: '#ffffff' };
  const escape = value => String(value).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
  const math = window.MathFormat;
  if (!math) throw new Error('Chưa nạp được math-format.js để định dạng phân số trong hình minh họa.');
  const text = (x, y, value, size = 16, color = C.ink, anchor = 'middle') =>
    math.svgText(x, y, value, size, color, anchor);
  const rect = (x, y, w, h, fill = C.mint, stroke = C.green) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
  const line = (x1, y1, x2, y2, color = C.green, dash = '') =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" fill="none" stroke="${color}" stroke-width="2"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  const circle = (x, y, r = 5, fill = C.green) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${C.ink}" stroke-width="1"/>`;
  const polygon = (points, fill = C.mint, stroke = C.green) =>
    `<polygon points="${points}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
  const path = (d, color = C.green, fill = 'none') =>
    `<path d="${d}" fill="${fill}" stroke="${color}" stroke-width="2"/>`;
  const arrow = (x1, y1, x2, y2, color = C.orange) => {
    const a = Math.atan2(y2 - y1, x2 - x1);
    const p = a + 0.5, q = a - 0.5;
    return line(x1, y1, x2, y2, color) + polygon(
      `${x2},${y2} ${x2 - 10 * Math.cos(p)},${y2 - 10 * Math.sin(p)} ${x2 - 10 * Math.cos(q)},${y2 - 10 * Math.sin(q)}`, color, color);
  };
  const svg = (label, body) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 210" role="img" aria-label="${escape(label)}">${body}</svg>`;
  const spec = (title, caption, body) => ({ title, caption, body });
  const panel = s => `<figure class="visual-panel"><h3>${math.html(s.title)}</h3>${svg(s.caption, s.body)}<figcaption>${math.html(s.caption)}</figcaption></figure>`;
  const board = pair => `<div class="visual-board">${pair.map(panel).join('')}</div>`;
  const bar = (x, y, n, shaded, w = 280, h = 30, color = C.green) => {
    let out = '';
    for (let i = 0; i < n; i++) out += rect(x + i * w / n, y, w / n, h, i < shaded ? color : C.white);
    return out;
  };
  const grid = (x, y, cols, rows, count, cell = 22, color = C.green) => {
    let out = '';
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++)
      out += rect(x + c * cell, y + r * cell, cell, cell, r * cols + c < count ? color : C.white);
    return out;
  };
  const dots = (x, y, cols, rows, spacing = 24, color = C.green) => {
    let out = '';
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) out += circle(x + c * spacing, y + r * spacing, 6, color);
    return out;
  };
  const numberline = (min, max, y = 135, highlights = []) => {
    const x = n => 30 + (n - min) * 300 / (max - min);
    let out = arrow(25, y, 342, y, C.ink);
    for (let n = min; n <= max; n++) {
      out += line(x(n), y - 5, x(n), y + 5, C.ink) + text(x(n), y + 25, n, 14);
      if (highlights.includes(n)) out += circle(x(n), y, 5, C.orange);
    }
    return { body: out, x };
  };
  const jumps = (min, max, start, steps, equation) => {
    const nl = numberline(min, max);
    let out = nl.body, current = start;
    steps.forEach((step, i) => {
      const end = current + step, y = 62 + i * 30;
      out += line(nl.x(current), 130, nl.x(current), y, C.blue, '4 4');
      out += arrow(nl.x(current), y, nl.x(end), y);
      out += text((nl.x(current) + nl.x(end)) / 2, y - 8, step > 0 ? `+${step}` : `−${-step}`, 14);
      current = end;
    });
    return out + circle(nl.x(current), 135, 5, C.orange) + text(180, 195, equation, 18);
  };
  const flow = (rows, result) => {
    let out = '';
    rows.forEach((row, i) => {
      const y = 15 + i * 50;
      out += rect(35, y, 290, 34, i % 2 ? C.mint : C.white) + text(180, y + 23, row, 18);
      if (i < rows.length - 1) out += arrow(180, y + 35, 180, y + 48, C.orange);
    });
    return out + (result ? text(180, 195, result, 17) : '');
  };
  const fractionPair = (a, b, n, equation) =>
    text(180, 28, a[0], 18) + bar(40, 40, n, a[1]) +
    text(180, 103, b[0], 18) + bar(40, 115, n, b[1], 280, 30, C.blue) + text(180, 185, equation, 18);
  const groups = (count, perGroup, equation) => {
    let out = '';
    for (let i = 0; i < count; i++) {
      const x = 25 + i * (310 / count), w = 290 / count;
      out += rect(x, 52, w, 92, C.white);
      for (let j = 0; j < perGroup; j++) out += circle(x + 16 + j % 2 * 22, 74 + Math.floor(j / 2) * 22, 6);
    }
    return out + text(180, 185, equation, 18);
  };
  const place = (headings, digits, values, equation) => {
    let out = '';
    headings.forEach((h, i) => {
      const x = 20 + i * 320 / headings.length, w = 320 / headings.length;
      out += rect(x, 30, w, 105, i % 2 ? C.white : C.mint);
      out += text(x + w / 2, 54, h, 14) + text(x + w / 2, 90, digits[i], 25);
      out += text(x + w / 2, 120, values[i], 14);
    });
    return out + text(180, 180, equation, 17);
  };
  const setDrawing = (name, items, outside, footer) => {
    let out = `<ellipse cx="153" cy="99" rx="122" ry="65" fill="${C.mint}" stroke="${C.green}" stroke-width="2"/>`;
    out += text(50, 35, name, 20);
    items.forEach((v, i) => out += text(83 + i % 3 * 65, 85 + Math.floor(i / 3) * 40, v, 21));
    return out + text(313, 103, outside, 21) + text(180, 192, footer, 17);
  };
  const signTable = (operator) => {
    const mult = operator === '×';
    let out = text(180, 23, mult ? 'Dấu của tích' : 'Dấu của thương', 18);
    const cells = [[operator, '+', '−'], ['+', '+', '−'], ['−', '−', '+']];
    cells.forEach((row, r) => row.forEach((v, c) => {
      out += rect(75 + c * 70, 35 + r * 43, 70, 43, r && c ? C.mint : C.white);
      out += text(110 + c * 70, 64 + r * 43, v, 22);
    }));
    return out + text(180, 193, mult ? '(−3) × (−4) = 12' : '(−12) : 3 = −4', 18);
  };
  const segment = (points, footer, ticks = false) => {
    let out = line(40, 100, 320, 100);
    points.forEach(([x, label]) => out += circle(x, 100) + text(x, 80, label, 18));
    if (ticks) out += line(110, 92, 110, 108) + line(250, 92, 250, 108);
    return out + text(180, 166, footer, 18);
  };
  const angle = (cx, cy, degrees, length = 85, label = true) => {
    const a = degrees * Math.PI / 180;
    const x = cx + length * Math.cos(a), y = cy - length * Math.sin(a);
    let out = arrow(cx, cy, cx + length, cy, C.green) + arrow(cx, cy, x, y, C.green) + circle(cx, cy, 3);
    if (degrees === 90) out += path(`M ${cx + 15} ${cy} L ${cx + 15} ${cy - 15} L ${cx} ${cy - 15}`, C.orange);
    else out += path(`M ${cx + 24} ${cy} A 24 24 0 0 0 ${cx + 24 * Math.cos(a)} ${cy - 24 * Math.sin(a)}`, C.orange);
    return out + (label ? text(cx + 36, cy + 27, `${degrees}°`, 16) : '');
  };
  const chart = (names, values, unit, second) => {
    const x0 = 48, y0 = 157, scale = 17, step = 280 / names.length;
    let out = text(48, 19, unit, 14, C.ink, 'start');
    for (let n = 0; n <= 6; n += 2) out += line(48, y0 - n * scale, 330, y0 - n * scale, C.blue, '3 5') + text(34, y0 - n * scale + 5, n, 14);
    out += line(x0, 45, x0, y0, C.ink) + line(x0, y0, 334, y0, C.ink);
    names.forEach((name, i) => {
      const x = x0 + i * step + 20, w = second ? 23 : 36;
      out += rect(x, y0 - values[i] * scale, w, values[i] * scale, C.green);
      out += text(x + w / 2, y0 - values[i] * scale - 6, values[i], 14);
      if (second) {
        out += rect(x + 27, y0 - second[i] * scale, w, second[i] * scale, C.orange, C.ink);
        out += text(x + 27 + w / 2, y0 - second[i] * scale - 6, second[i], 14);
      }
      out += text(x + (second ? 25 : 18), 180, name, 14);
    });
    if (second) out += rect(98, 193, 12, 12, C.green) + text(118, 204, '6A', 14, C.ink, 'start') +
      rect(208, 193, 12, 12, C.orange) + text(228, 204, '6B', 14, C.ink, 'start');
    return out;
  };
  const table = (names, counts, heading = 'Số bạn') => {
    let out = rect(40, 20, 280, 34) + text(105, 43, 'Nhóm', 16) + text(240, 43, heading, 16);
    names.forEach((name, i) => {
      out += rect(40, 54 + i * 36, 280, 36, C.white) + line(175, 54 + i * 36, 175, 90 + i * 36);
      out += text(105, 78 + i * 36, name, 16) + text(240, 78 + i * 36, counts[i], 18);
    });
    return out;
  };
  const pictogram = () => {
    let out = '';
    ['Bóng đá', 'Bơi', 'Cầu lông'].forEach((v, i) => {
      out += text(20, 50 + i * 48, v, 14, C.ink, 'start');
      for (let j = 0; j < [3, 2, 1][i]; j++) out += circle(147 + j * 55, 45 + i * 48, 11, C.orange);
    });
    return out + circle(90, 185, 8, C.orange) + text(205, 191, '= 2 bạn; tổng 12 bạn', 15);
  };
  const L = {};
  L[1] = [
    spec('Gom thành tập hợp', 'Các số nhỏ hơn 6 nằm trong A.', setDrawing('A', [0, 1, 2, 3, 4, 5], 6, '4 ∈ A; 6 ∉ A')),
    spec('Chọn theo đặc điểm', 'B gồm bốn số chẵn từ 4 đến 10.', setDrawing('B', [4, 6, 8, 10], 9, 'B = {4; 6; 8; 10}'))
  ];
  L[2] = [
    spec('Mỗi hàng một giá trị', '4072 gồm 4 nghìn, 0 trăm, 7 chục, 2 đơn vị.', place(['Nghìn', 'Trăm', 'Chục', 'Đơn vị'], [4, 0, 7, 2], [4000, 0, 70, 2], '4072 = 4000 + 70 + 2')),
    spec('Ghép số La Mã', 'XXIV ghép 20 và 4 thành 24.', rect(40, 55, 120, 70) + rect(200, 55, 120, 70, C.orange) + text(100, 85, 'XX', 26) + text(100, 112, '20', 18) + text(180, 96, '+', 22) + text(260, 85, 'IV', 26) + text(260, 112, '4', 18) + text(180, 182, 'XXIV = 24', 22))
  ];
  L[3] = [
    spec('Lớn dần sang phải', '0 < 2 < 5 trên tia số.', numberline(0, 6, 115, [0, 2, 5]).body + text(180, 185, '0 < 2 < 5', 22)),
    spec('Liền trước, liền sau', '13 và 15 đứng hai bên số 14.', [13, 14, 15].map((v, i) => rect(25 + i * 110, 55, 90, 65, i === 1 ? C.orange : C.mint) + text(70 + i * 110, 97, v, 26)).join('') + text(70, 155, 'Trước', 16) + text(180, 155, '14', 16) + text(290, 155, 'Sau', 16))
  ];
  L[4] = [
    spec('Gộp hai phần', '7 phần xanh và 5 phần cam tạo thành 12.', bar(30, 70, 12, 7, 300) + Array.from({ length: 5 }, (_, i) => rect(205 + i * 25, 70, 25, 30, C.orange)).join('') + text(115, 55, '7', 20) + text(265, 55, '5', 20) + text(180, 165, '7 + 5 = 12', 22)),
    spec('Trừ bằng bước lùi', 'Từ 9 lùi 4 đơn vị đến 5.', jumps(0, 10, 9, [-4], '9 − 4 = 5'))
  ];
  L[5] = [
    spec('Nhân theo hàng cột', 'Ba hàng, mỗi hàng bốn chấm: 12 chấm.', dots(115, 65, 4, 3, 35) + text(180, 180, '3 × 4 = 12', 22)),
    spec('Chia thành nhóm đều', '12 chấm chia thành 3 nhóm, mỗi nhóm 4.', groups(3, 4, '12 : 3 = 4'))
  ];
  L[6] = [
    spec('Lũy thừa là tích lặp', 'Ba thừa số 2 tạo thành 2³ = 8.', flow(['2³', '2 × 2 × 2', '8'], '3 là số mũ; 2 là cơ số')),
    spec('Bình phương bằng ô vuông', 'Hình vuông 4 hàng, 4 cột có 16 ô.', grid(124, 32, 4, 4, 16, 28) + text(180, 184, '4² = 4 × 4 = 16', 20))
  ];
  L[7] = [
    spec('Nhân trước, cộng sau', 'Tính 3 × 4 trước khi cộng 2.', flow(['2 + 3 × 4', '2 + 12', '14'])),
    spec('Ngoặc trước, lũy thừa sau', 'Tính trong ngoặc rồi bình phương kết quả.', flow(['(2 + 3)²', '5²', '25']))
  ];
  L[8] = [
    spec('Chia hết không còn dư', '12 chia hết cho 3 vì có 4 nhóm.', groups(4, 3, '12 = 3 × 4')),
    spec('Cùng chia hết cho 3', 'Hai mảng chia hết cho 3; tổng cũng vậy.', grid(35, 55, 3, 2, 6, 25) + grid(205, 30, 3, 3, 9, 25, C.blue) + text(72, 140, '6 = 3 × 2', 16) + text(245, 140, '9 = 3 × 3', 16) + text(180, 190, '6 + 9 = 15 = 3 × 5', 18))
  ];
  L[9] = [
    spec('Nhìn chữ số cuối', 'Chia hết cho 2: tận cùng chẵn; cho 5: 0 hoặc 5.', rect(30, 40, 300, 50) + text(140, 72, '12', 24) + rect(159, 47, 35, 35, C.orange) + text(176, 72, '0', 24) + text(260, 72, '÷ 2; ÷ 5', 16) + rect(30, 115, 300, 50) + text(143, 146, '13', 24) + rect(161, 122, 35, 35, C.orange) + text(178, 147, '5', 24) + text(260, 147, '÷ 5', 16)),
    spec('Cộng các chữ số', 'Tổng chữ số quyết định chia hết cho 3 và 9.', flow(['123 → 1 + 2 + 3 = 6', '123 chia hết cho 3', '729 → 7 + 2 + 9 = 18'], '729 chia hết cho 3 và 9'))
  ];
  L[10] = [
    spec('Nguyên tố chỉ hai ước', '7 chỉ có ước dương 1 và 7.', grid(68, 70, 7, 1, 7, 32) + text(180, 40, '1 × 7', 20) + text(180, 165, 'Ư(7) = {1; 7}', 20)),
    spec('Hợp số có nhiều ước', '12 xếp được thành 3 hàng, 4 cột.', grid(124, 35, 4, 3, 12, 28) + text(180, 155, '12 = 3 × 4', 20) + text(180, 190, 'Ư(12) = {1; 2; 3; 4; 6; 12}', 16))
  ];
  L[11] = [
    spec('Ước chung lớn nhất', 'Các ước chung của 12 và 18 là 1, 2, 3, 6.', rect(20, 25, 320, 50) + text(180, 55, 'Ư(12): 1, 2, 3, 4, 6, 12', 17) + rect(20, 85, 320, 50, C.white) + text(180, 115, 'Ư(18): 1, 2, 3, 6, 9, 18', 17) + rect(55, 153, 250, 40, C.orange) + text(180, 179, 'ƯCLN(12, 18) = 6', 19)),
    spec('Chia sáu túi giống nhau', 'Mỗi túi có 2 viên xanh và 3 viên cam.', Array.from({ length: 6 }, (_, i) => {
      const x = 15 + i * 56;
      return rect(x, 50, 48, 85, C.white) + dots(x + 14, 68, 2, 1, 20) + dots(x + 14, 95, 1, 3, 14, C.orange);
    }).join('') + text(180, 182, '12 xanh + 18 cam → 6 túi', 18))
  ];
  const timelines = () => {
    let out = '';
    [4, 6].forEach((period, r) => {
      const y = 64 + r * 62;
      out += line(35, y, 325, y, C.ink) + text(20, y - 17, `Mỗi ${period} phút`, 14, C.ink, 'start');
      for (let n = 0; n <= 12; n += period) out += circle(35 + n * 23, y, 6, n === 12 ? C.orange : C.green) + text(35 + n * 23, y + 23, n, 14);
    });
    return out + text(180, 193, 'Cùng gặp lại sau 12 phút', 18);
  };
  L[12] = [
    spec('Hai lịch cùng nhịp', 'Bội chung dương đầu tiên của 4 và 6 là 12.', timelines()),
    spec('Tìm bội chung nhỏ nhất', '12 là số dương nhỏ nhất trong cả hai danh sách.', rect(30, 35, 300, 45) + text(180, 64, 'B(4): 0, 4, 8, 12, 16, …', 17) + rect(30, 95, 300, 45, C.white) + text(180, 124, 'B(6): 0, 6, 12, 18, …', 17) + text(180, 182, 'BCNN(4, 6) = 12', 21))
  ];
  L[13] = [
    spec('Nhiệt độ âm và dương', '−2°C thấp hơn 0°C; 3°C cao hơn 0°C.', rect(95, 25, 25, 135, C.white) + rect(99, 70, 17, 90, C.orange) + circle(107, 172, 17, C.orange) + [-2, 0, 3, 5].map(n => line(125, 130 - n * 12, 142, 130 - n * 12) + text(155, 135 - n * 12, `${n}°C`, 15, C.ink, 'start')).join('') + text(270, 95, '−2 < 0 < 3', 19) + text(270, 126, 'Mức đo: 5°C', 16)),
    spec('Thứ tự số nguyên', 'Số bên trái nhỏ hơn số bên phải.', numberline(-4, 4, 115, [-3, 0, 2]).body + text(180, 186, '−3 < 0 < 2', 22))
  ];
  L[14] = [
    spec('Cộng bước sang phải', 'Từ −2 cộng 5 được 3.', jumps(-4, 5, -2, [5], '−2 + 5 = 3')),
    spec('Trừ bước sang trái', 'Từ 2 trừ 5 được −3.', jumps(-4, 5, 2, [-5], '2 − 5 = −3'))
  ];
  L[15] = [
    spec('Dấu trừ đổi dấu', 'Bỏ ngoặc sau dấu trừ: đổi dấu từng số hạng.', flow(['7 − (3 − 2)', '7 − 3 + 2', '6'])),
    spec('Dấu cộng giữ dấu', 'Bỏ ngoặc sau dấu cộng: giữ nguyên các dấu.', flow(['7 + (−3 + 2)', '7 − 3 + 2', '6']))
  ];
  L[16] = [
    spec('Bảng dấu phép nhân', 'Cùng dấu cho tích dương; khác dấu cho tích âm.', signTable('×')),
    spec('Ba lần số âm', 'Ba bước −2 đưa từ 0 đến −6.', jumps(-6, 0, 0, [-2, -2, -2], '3 × (−2) = −6'))
  ];
  L[17] = [
    spec('Bảng dấu phép chia', 'Chia hai số nguyên khác dấu cho thương âm.', signTable(':')),
    spec('Bội âm và bội dương', 'Các bội của 3 trải sang hai phía số 0.', numberline(-6, 6, 115, [-6, -3, 0, 3, 6]).body + text(180, 186, '…, −6, −3, 0, 3, 6, …', 18))
  ];
  const regularShapes = () => polygon('25,145 85,41.08 145,145') + text(85, 176, 'Tam giác đều', 15) +
    rect(205, 40, 105, 105) + text(257, 176, 'Hình vuông', 15);
  const hexagon = () => {
    const pts = Array.from({ length: 6 }, (_, i) => `${180 + 70 * Math.cos(i * Math.PI / 3)},${95 + 70 * Math.sin(i * Math.PI / 3)}`);
    return polygon(pts.join(' ')) + text(180, 193, '6 cạnh bằng nhau; 6 góc 120°', 17);
  };
  L[18] = [
    spec('Ba cạnh, bốn cạnh đều', 'Tam giác đều có góc 60°; hình vuông có góc 90°.', regularShapes()),
    spec('Lục giác đều', 'Sáu cạnh bằng nhau, mỗi góc trong bằng 120°.', hexagon())
  ];
  const quadOne = () => rect(25, 48, 140, 84) + text(95, 174, 'Chữ nhật', 16) +
    polygon('255,30 320,95 255,160 190,95', C.orange) + text(255, 187, 'Hình thoi', 16);
  const quadTwo = () => polygon('25,140 55,55 165,55 135,140') + text(95, 177, 'Bình hành', 16) +
    polygon('195,140 225,55 285,55 315,140', C.orange) + text(255, 177, 'Thang cân', 16);
  L[19] = [
    spec('Chữ nhật và hình thoi', 'Chữ nhật có bốn góc vuông; hình thoi có bốn cạnh bằng.', quadOne()),
    spec('Bình hành và thang cân', 'Bình hành có cạnh đối song song; thang cân có chân bằng.', quadTwo())
  ];
  const quadArea = () => polygon('25,90 55,30 165,30 135,90') + line(55, 30, 55, 90, C.orange, '4 4') +
    text(43, 68, 'h', 14) + text(93, 109, 'a', 14) + text(95, 132, 'S = a × h', 16) +
    polygon('200,90 225,30 290,30 315,90', C.orange) + line(225, 30, 225, 90, C.ink, '4 4') +
    text(212, 68, 'h', 14) + text(258, 23, 'b', 14) + text(258, 109, 'a', 14) +
    text(260, 132, 'S = (a + b)h/2', 15) + polygon('70,157 115,137 160,157 115,177') +
    line(70, 157, 160, 157, C.orange) + line(115, 137, 115, 177, C.orange) + text(259, 170, 'Thoi: S = d₁d₂/2', 15);
  L[20] = [
    spec('Đếm ô tính diện tích', 'Chữ nhật 6 × 4 có diện tích 24 và chu vi 20.', grid(90, 35, 6, 4, 24, 30) + text(180, 25, '6 cm', 16) + text(54, 103, '4 cm', 16) + text(180, 182, 'S = 24 cm²; P = 20 cm', 18)),
    spec('Đáy, chiều cao, đường chéo', 'Diện tích bình hành, thang và thoi dùng các độ dài tương ứng.', quadArea())
  ];
  const axisSymmetry = () => polygon('180,40 95,155 265,155') + line(180, 20, 180, 182, C.orange, '5 4') +
    circle(140, 95, 5, C.blue) + circle(220, 95, 5, C.blue) + line(140, 95, 220, 95, C.blue) +
    text(180, 202, 'Hai phía trùng nhau khi gấp', 17);
  const centralSymmetry = () => rect(70, 45, 220, 110) + line(95, 65, 265, 135, C.blue) +
    circle(95, 65, 5, C.orange) + circle(265, 135, 5, C.orange) + circle(180, 100, 5) +
    text(86, 58, 'A', 16) + text(278, 147, 'A′', 16) + text(180, 91, 'O', 16) +
    path('M 205 70 A 39 39 0 0 1 155 130', C.orange) + text(232, 98, '180°', 16) + text(180, 192, 'OA = OA′; A, O, A′ thẳng hàng', 16);
  L[21] = [
    spec('Gấp theo trục đối xứng', 'Trục dọc chia tam giác cân thành hai nửa trùng nhau.', axisSymmetry()),
    spec('Hình vuông có bốn trục', 'Hai đường chéo và hai đường trung trực đều là trục.', rect(110, 30, 140, 140) + line(180, 15, 180, 185, C.orange, '4 4') + line(95, 100, 265, 100, C.orange, '4 4') + line(110, 30, 250, 170, C.blue, '4 4') + line(250, 30, 110, 170, C.blue, '4 4') + text(180, 203, '4 trục đối xứng', 18))
  ];
  L[22] = [
    spec('Quay nửa vòng', 'Quay 180° quanh O đưa A đến A′.', centralSymmetry()),
    spec('Tâm của hình bình hành', 'Giao hai đường chéo là tâm đối xứng.', polygon('55,145 105,45 305,45 255,145') + line(55, 145, 305, 45, C.orange) + line(105, 45, 255, 145, C.blue) + circle(180, 95) + text(180, 84, 'O', 18) + text(180, 193, 'Quay 180°: hình trùng chính nó', 17))
  ];
  L[23] = [
    spec('Hai cách chia cùng lượng', 'Dấu âm đặt ngoài thanh; phần tô biểu diễn độ lớn.', text(21, 76, '−', 24) + bar(40, 55, 4, 3) + text(21, 146, '−', 24) + bar(40, 125, 8, 6) + text(180, 192, '−3/4 = −6/8', 22)),
    spec('Cùng đổi dấu tử mẫu', 'Hai dấu âm triệt tiêu; độ lớn giữ nguyên.', fractionPair(['(−2)/(−3)', 2], ['2/3', 2], 3, '(−2)/(−3) = 2/3'))
  ];
  L[24] = [
    spec('So sánh cùng một đơn vị', 'Hai thanh cùng độ dài: 2/3 lớn hơn 1/2.', fractionPair(['2/3 = 4/6', 4], ['1/2 = 3/6', 3], 6, '4/6 > 3/6')),
    spec('Phần nguyên và phần lẻ', 'Một thanh đầy và hai phần ba là 1⅔.', bar(30, 70, 3, 3, 135) + bar(195, 70, 3, 2, 135) + text(96, 133, '1', 22) + text(261, 133, '2/3', 22) + text(180, 190, '1 + 2/3 = 5/3', 22))
  ];
  L[25] = [
    spec('Cộng phần cùng mẫu', 'Đổi 1/2 thành 3/6 rồi cộng 1/6.', bar(30, 55, 6, 3, 300) + rect(180, 55, 50, 30, C.orange) + text(105, 115, '3/6', 20) + text(205, 115, '1/6', 20) + text(180, 180, '1/2 + 1/6 = 4/6 = 2/3', 18)),
    spec('Bớt phần cùng mẫu', 'Từ 5/6 bỏ 2/6 còn 3/6.', bar(30, 60, 6, 3, 300) + rect(180, 60, 50, 30, C.orange) + rect(230, 60, 50, 30, C.orange) + line(183, 85, 227, 65, C.ink) + line(233, 85, 277, 65, C.ink) + text(180, 150, 'Bỏ hai phần cam', 17) + text(180, 188, '5/6 − 2/6 = 3/6 = 1/2', 18))
  ];
  const areaFraction = () => {
    let out = '';
    for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++)
      out += rect(90 + c * 60, 40 + r * 42, 60, 42, r === 0 && c < 2 ? C.green : c < 2 ? C.mint : r === 0 ? C.orange : C.white);
    return out + text(180, 27, '2/3 chiều ngang', 16) + text(180, 154, 'Lấy 1/2 của phần xanh nhạt', 16) + text(180, 196, '1/2 × 2/3 = 2/6 = 1/3', 18);
  };
  L[26] = [
    spec('Phân số của diện tích', 'Hai trong sáu ô là một nửa của hai phần ba.', areaFraction()),
    spec('Chia theo phần tư', 'Trong 3/4 có đúng ba nhóm 1/4.', bar(40, 55, 4, 3) + text(75, 117, '1/4', 18) + text(145, 117, '1/4', 18) + text(215, 117, '1/4', 18) + text(180, 183, '3/4 : 1/4 = 3', 22))
  ];
  L[27] = [
    spec('Biết toàn thể, tìm phần', 'Ba phần năm của 20 là 12.', bar(30, 70, 5, 3, 300) + [4, 4, 4, 4, 4].map((v, i) => text(60 + i * 60, 92, v, 18, i < 3 ? C.white : C.ink)).join('') + text(180, 40, 'Toàn thể: 20', 19) + text(180, 173, '20 × 3/5 = 12', 22)),
    spec('Biết phần, tìm toàn thể', 'Nếu 3/5 là 12 thì toàn thể là 20.', bar(30, 70, 5, 3, 300) + text(120, 53, '3 phần = 12', 18) + text(270, 125, '2 phần = 8', 16) + text(180, 181, '12 : (3/5) = 20', 22))
  ];
  L[28] = [
    spec('Vị trí sau dấu phẩy', '2,35 gồm 2 đơn vị, 3 phần mười, 5 phần trăm.', place(['Đơn vị', 'Phần mười', 'Phần trăm'], [2, 3, 5], ['2', '0,3', '0,05'], '2,35 = 2 + 0,3 + 0,05')),
    spec('Ba phần mười', '30 ô trong 100 ô biểu diễn 0,3.', grid(110, 15, 10, 10, 30, 14) + text(180, 188, '0,3 = 3/10 = 30/100', 19))
  ];
  L[29] = [
    spec('Cộng thẳng hàng dấu phẩy', 'Cộng riêng từng hàng, giữ đúng dấu phẩy.', place(['Đơn vị', 'Phần mười', 'Phần trăm'], ['1 + 0', '2 + 3', '5 + 4'], ['1', '5', '9'], '1,25 + 0,34 = 1,59')),
    spec('Nhân chia theo phần mười', 'Ba nhóm 0,4 tạo thành 1,2; chia ngược được 3.', bar(30, 65, 12, 12, 300) + [0, 1, 2].map(i => rect(30 + i * 100, 65, 100, 30, i % 2 ? C.orange : C.mint) + text(80 + i * 100, 88, '0,4', 18)).join('') + text(180, 144, '0,4 × 3 = 1,2', 21) + text(180, 186, '1,2 : 0,4 = 3', 21))
  ];
  const rounding = () => line(35, 100, 325, 100, C.ink) + [0, 1, 2].map(i => line(35 + i * 145, 92, 35 + i * 145, 108) + text(35 + i * 145, 134, ['3,4', '3,45', '3,5'][i], 17)).join('') +
    circle(238, 100, 6, C.orange) + text(238, 74, '3,47', 18) + arrow(245, 55, 320, 55) + text(180, 189, 'Làm tròn đến phần mười: 3,5', 18);
  L[30] = [
    spec('Chọn mốc gần hơn', '3,47 nằm sau trung điểm 3,45 nên làm tròn thành 3,5.', rounding()),
    spec('Ước lượng để kiểm tra', 'Làm tròn đến hàng chục cho tổng gần 80.', flow(['49 + 32 = 81', '49 ≈ 50; 32 ≈ 30', '50 + 30 = 80'], '81 gần 80'))
  ];
  L[31] = [
    spec('Phần trăm trên 100 ô', '25 ô được tô trong 100 ô: 25%.', grid(110, 12, 10, 10, 25, 14) + text(180, 187, '25/100 = 1/4 = 25%', 20)),
    spec('Tỉ số phần và toàn thể', '3 trong 12 bạn tương ứng 25%.', dots(90, 55, 6, 2, 35, C.blue) + dots(90, 55, 3, 1, 35, C.orange) + text(180, 157, '3 : 12 = 1 : 4', 21) + text(180, 192, '3/12 × 100% = 25%', 20))
  ];
  L[32] = [
    spec('Điểm thuộc đường thẳng', 'A và B thuộc d; C không thuộc d.', arrow(35, 110, 325, 110, C.green) + arrow(325, 110, 35, 110, C.green) + circle(90, 110) + circle(235, 110) + circle(175, 48, 5, C.orange) + text(90, 94, 'A', 18) + text(235, 94, 'B', 18) + text(175, 33, 'C', 18) + text(322, 97, 'd', 16) + text(180, 184, 'A ∈ d; B ∈ d; C ∉ d', 18)),
    spec('Ba điểm thẳng hàng', 'A, B, C cùng thuộc một đường thẳng.', arrow(25, 105, 340, 105, C.green) + arrow(340, 105, 25, 105, C.green) + [[65, 'A'], [180, 'B'], [300, 'C']].map(([x, v]) => circle(x, 105) + text(x, 86, v, 18)).join('') + text(180, 178, 'A, B, C thẳng hàng', 20))
  ];
  L[33] = [
    spec('Điểm nằm giữa', 'B nằm giữa A và C: AB + BC = AC.', segment([[40, 'A'], [152, 'B'], [320, 'C']], '2 cm + 3 cm = 5 cm') + text(96, 125, '2 cm', 16) + text(236, 125, '3 cm', 16)),
    spec('Hai tia đối nhau', 'Ox và Oy chung gốc O, đi về hai hướng đối nhau.', arrow(180, 100, 330, 100, C.green) + arrow(180, 100, 30, 100, C.orange) + circle(180, 100) + text(180, 82, 'O', 18) + text(315, 80, 'x', 18) + text(45, 80, 'y', 18) + text(180, 178, 'Ox và Oy là hai tia đối nhau', 18))
  ];
  L[34] = [
    spec('Đo bằng thước', 'Hai đầu đoạn thẳng đặt ở vạch 0 và 5 cm.', line(55, 70, 305, 70) + circle(55, 70) + circle(305, 70) + text(55, 50, 'A', 18) + text(305, 50, 'B', 18) + rect(45, 90, 275, 60, C.white) + Array.from({ length: 6 }, (_, i) => line(55 + i * 50, 90, 55 + i * 50, 108) + text(55 + i * 50, 131, i, 16)).join('') + text(180, 185, 'AB = 5 cm', 21)),
    spec('Cộng độ dài đoạn thẳng', 'M nằm giữa A và B: 3 + 4 = 7 cm.', segment([[40, 'A'], [160, 'M'], [320, 'B']], 'AB = AM + MB = 7 cm') + text(100, 125, '3 cm', 16) + text(240, 125, '4 cm', 16))
  ];
  L[35] = [
    spec('Trung điểm chia đôi', 'M thẳng hàng với A, B và AM = MB.', segment([[40, 'A'], [180, 'M'], [320, 'B']], 'AM = MB = 3 cm; AB = 6 cm', true)),
    spec('Bằng nhau chưa đủ', 'N cách đều A, B nhưng không nằm trên đoạn AB.', line(65, 145, 295, 145) + line(65, 145, 180, 40, C.blue) + line(295, 145, 180, 40, C.blue) + circle(65, 145) + circle(295, 145) + circle(180, 40, 5, C.orange) + text(65, 168, 'A', 18) + text(295, 168, 'B', 18) + text(180, 27, 'N', 18) + text(180, 199, 'NA = NB; N không là trung điểm', 17))
  ];
  L[36] = [
    spec('Hai tia chung đỉnh', 'Góc xOy tạo bởi hai tia Ox, Oy chung đỉnh O.', angle(100, 145, 60, 140, false) + text(85, 163, 'O', 18) + text(245, 140, 'x', 18) + text(177, 25, 'y', 18) + text(180, 195, 'Đỉnh O; cạnh Ox và Oy', 19)),
    spec('Điểm trong góc', 'M nằm giữa hai tia giới hạn góc 60°.', angle(85, 150, 60, 145, false) + circle(166, 111, 5, C.orange) + text(180, 103, 'M', 18) + text(71, 165, 'O', 18) + text(180, 193, 'M nằm trong góc', 19))
  ];
  L[37] = [
    spec('Góc nhọn và góc vuông', '45° là góc nhọn; 90° là góc vuông.', angle(40, 130, 45, 100) + angle(220, 130, 90, 90) + text(95, 190, 'Nhọn', 18) + text(265, 190, 'Vuông', 18)),
    spec('Góc tù và góc bẹt', '120° là góc tù; 180° là góc bẹt.', angle(100, 125, 120, 80) + angle(268, 125, 180, 65) + text(100, 191, 'Tù', 18) + text(268, 191, 'Bẹt', 18))
  ];
  const collection = () => {
    let out = '';
    ['Bóng đá', 'Bơi', 'Cầu lông'].forEach((name, i) => {
      out += rect(20 + i * 110, 32, 100, 122, C.white) + text(70 + i * 110, 57, name, 14);
      out += dots(48 + i * 110, 85, [3, 2, 1][i], 1, 22, C.orange);
    });
    return out + text(180, 190, 'Mỗi chấm = 1 câu trả lời', 18);
  };
  L[38] = [
    spec('Thu thập theo câu hỏi', 'Mỗi bạn chọn một môn; gom câu trả lời theo nhóm.', collection()),
    spec('Dữ liệu loại và số', 'Tên môn là dữ liệu loại; số bạn là dữ liệu số.', table(['Bóng đá', 'Bơi', 'Cầu lông'], [6, 4, 2]) + text(180, 199, 'Khảo sát 12 bạn, mỗi bạn chọn 1 môn', 15))
  ];
  L[39] = [
    spec('Bảng tần số', '6 + 4 + 2 = 12 bạn tham gia khảo sát.', table(['Bóng đá', 'Bơi', 'Cầu lông'], [6, 4, 2]) + text(180, 199, 'Tổng: 12 bạn', 18)),
    spec('Biểu đồ tranh có khóa', 'Một hình tròn đại diện đúng hai bạn.', pictogram())
  ];
  L[40] = [
    spec('Cột cao biểu diễn số bạn', 'Trục dọc tính bằng bạn; ba cột cao 6, 4, 2.', chart(['Đá bóng', 'Bơi', 'Cầu lông'], [6, 4, 2], 'Số bạn')),
    spec('Đọc giá trị và chênh lệch', 'Sáu bạn đá bóng, bốn bạn bơi: chênh hai bạn.', bar(30, 45, 6, 6, 300) + text(180, 31, 'Đá bóng: 6 bạn', 18) + bar(30, 112, 6, 4, 300, 30, C.blue) + text(180, 99, 'Bơi: 4 bạn', 18) + text(180, 191, '6 − 4 = 2 bạn', 21))
  ];
  L[41] = [
    spec('So sánh hai lớp', 'Cùng thang đo; màu xanh là 6A, cam là 6B.', chart(['Bóng đá', 'Bơi', 'Cầu lông'], [6, 4, 2], 'Số bạn', [4, 6, 3])),
    spec('Đọc từng cặp dữ liệu', 'Mỗi hàng ghi số bạn của cả hai lớp.', rect(25, 25, 310, 35) + text(95, 49, 'Môn', 16) + text(210, 49, '6A', 18, C.green) + text(290, 49, '6B', 18, C.green) + ['Bóng đá', 'Bơi', 'Cầu lông'].map((name, i) => rect(25, 60 + i * 40, 310, 40, C.white) + text(95, 86 + i * 40, name, 15) + text(210, 86 + i * 40, [6, 4, 2][i], 18, C.green) + text(290, 86 + i * 40, [4, 6, 3][i], 18, C.ink)).join(''))
  ];
  const outcomes = () => Array.from({ length: 6 }, (_, i) => {
    const x = 45 + i % 3 * 105, y = 25 + Math.floor(i / 3) * 72;
    return rect(x, y, 60, 55, (i + 1) % 2 === 0 ? C.orange : C.mint) + text(x + 30, y + 36, i + 1, 23);
  }).join('') + text(180, 196, 'Ω = {1; 2; 3; 4; 5; 6}', 19);
  L[42] = [
    spec('Kết quả có thể', 'Gieo xúc xắc: kết quả là một trong sáu số.', outcomes()),
    spec('Sự kiện là nhóm kết quả', 'Sự kiện số chẵn gồm 2, 4, 6.', setDrawing('Chẵn', [2, 4, 6], '1, 3, 5', 'E = {2; 4; 6} ⊂ Ω'))
  ];
  const experiment = () => {
    let out = '';
    const results = ['N', 'S', 'N', 'N', 'S', 'N', 'S', 'N', 'N', 'S'];
    results.forEach((v, i) => out += circle(60 + i % 5 * 60, 50 + Math.floor(i / 5) * 58, 20, v === 'N' ? C.mint : C.orange) + text(60 + i % 5 * 60, 56 + Math.floor(i / 5) * 58, v, 18));
    return out + text(180, 158, 'N: ngửa (6); S: sấp (4)', 17) + text(180, 193, '10 lần tung đã ghi nhận', 18);
  };
  L[43] = [
    spec('Đếm kết quả thực nghiệm', 'Mẫu 10 lần tung ghi nhận 6 ngửa và 4 sấp.', experiment()),
    spec('Tỉ số từ quan sát', 'Xác suất thực nghiệm ngửa là 6/10, không mặc định 1/2.', bar(30, 55, 10, 6, 300) + text(180, 120, '6 ngửa / 10 lần tung', 20) + text(180, 163, '6/10 = 0,6 = 60%', 21) + text(180, 195, 'Tỉ số của mẫu đã quan sát', 16))
  ];

  const budget = [
    spec('Phân bổ 100 nghìn đồng', '40 nghìn sách, 30 nghìn ăn, 30 nghìn tiết kiệm.', bar(30, 55, 10, 4, 300) + rect(150, 55, 90, 30, C.orange) + rect(240, 55, 90, 30, C.blue) + text(90, 118, 'Sách: 40', 15) + text(196, 145, 'Ăn: 30', 15) + text(289, 118, 'Để dành: 30', 15) + text(180, 189, 'Đơn vị: nghìn đồng; tổng 100', 17)),
    spec('Theo dõi tiền còn lại', 'Có 100 nghìn, chi 70 nghìn, còn 30 nghìn.', flow(['100 − (40 + 30)', '100 − 70', '30 nghìn đồng']))
  ];
  const tools = [
    spec('Dựng hình bằng dụng cụ', 'Thước xác định đoạn AB; compa vẽ đường tròn tâm O.', rect(25, 115, 160, 38, C.white) + Array.from({ length: 6 }, (_, i) => line(35 + i * 27, 115, 35 + i * 27, 130)).join('') + line(35, 92, 170, 92) + circle(35, 92) + circle(170, 92) + text(35, 79, 'A', 17) + text(170, 79, 'B', 17) + `<circle cx="263" cy="111" r="52" fill="none" stroke="${C.blue}" stroke-width="2"/>` + line(263, 111, 282, 40) + line(282, 40, 315, 111) + circle(282, 40) + circle(263, 111, 3) + text(251, 111, 'O', 16) + text(180, 194, 'Đo độ dài, giữ nguyên bán kính', 17)),
    spec('Dựng hình trên lưới', 'Bốn đỉnh xác định hình chữ nhật 4 × 3.', grid(90, 25, 6, 5, 0, 28) + rect(118, 53, 112, 84, C.mint) + [[118, 53, 'A'], [230, 53, 'B'], [230, 137, 'C'], [118, 137, 'D']].map(([x, y, v]) => circle(x, y) + text(x, y < 100 ? y - 8 : y + 20, v, 15)).join('') + text(180, 193, 'AB = 4 ô; BC = 3 ô', 18))
  ];
  const calculator = [
    spec('Bàn phím tính toán', 'Nhập 12 × 3 rồi nhấn bằng để được 36.', rect(92, 12, 176, 187, C.mint) + rect(105, 25, 150, 35, C.white) + text(240, 49, '36', 23, C.ink, 'end') + ['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '−', '0', ',', '=', '+'].map((v, i) => {
      const x = 104 + i % 4 * 38, y = 71 + Math.floor(i / 4) * 29;
      return rect(x, y, 32, 24, v === '=' ? C.orange : C.white) + text(x + 16, y + 18, v, 16);
    }).join('')),
    spec('Kiểm tra bằng phép ngược', 'Lấy kết quả chia cho 3 để kiểm tra phép nhân.', flow(['12 × 3 = 36', '36 : 3 = 12', 'Kết quả khớp']))
  ];
  const card = [
    spec('Tấm thiệp cân đối', 'Gấp thiệp theo trục dọc để hai nửa trùng nhau.', rect(75, 25, 210, 140) + polygon('180,48 145,100 180,148 215,100', C.orange) + line(180, 15, 180, 180, C.blue, '5 4') + text(180, 202, 'Thiệp có trục đối xứng', 18)),
    spec('Sắp xếp phòng học', 'Mỗi ô là 1 m²; phòng 6 × 4 có 24 m².', grid(90, 25, 6, 4, 0, 30) + [0, 1, 2].map(i => rect(105 + i * 50, 40, 30, 20, C.orange) + rect(105 + i * 50, 90, 30, 20, C.orange)).join('') + text(180, 184, '6 bàn trong phòng 24 m²', 19))
  ];
  const sports = [
    spec('Khảo sát sở thích thể thao', 'Mỗi bạn chọn một môn; bảng ghi 12 câu trả lời.', table(['Bóng đá', 'Bơi', 'Cầu lông'], [6, 4, 2]) + text(180, 199, '6 + 4 + 2 = 12 bạn', 18)),
    spec('Trình bày kết quả khảo sát', 'Bóng đá được chọn nhiều nhất trong mẫu khảo sát.', chart(['Đá bóng', 'Bơi', 'Cầu lông'], [6, 4, 2], 'Số bạn'))
  ];
  const chapterPairs = {
    'v1-c1': [L[1][0], L[7][0]],
    'v1-c2': [L[11][0], L[12][0]],
    'v1-c3': [L[14][0], L[16][0]],
    'v1-c4': [L[18][0], L[20][1]],
    'v1-c5': [L[21][0], L[22][0]],
    'v1-experience': [card[0], tools[0]],
    'v2-c6': [L[23][0], L[26][0]],
    'v2-c7': [L[28][0], L[31][0]],
    'v2-c8': [L[35][0], L[37][0]],
    'v2-c9': [L[41][0], L[43][1]],
    'v2-practice': [budget[0], sports[1]]
  };
  const numberedChapters = [
    [1, 7, 'v1-c1'], [8, 12, 'v1-c2'], [13, 17, 'v1-c3'], [18, 20, 'v1-c4'],
    [21, 22, 'v1-c5'], [23, 27, 'v2-c6'], [28, 31, 'v2-c7'],
    [32, 37, 'v2-c8'], [38, 43, 'v2-c9']
  ];
  const reviews = {
    'v1-c1': ['v1-c1-practice1', 'v1-c1-practice2', 'v1-c1-review'],
    'v1-c2': ['v1-c2-practice1', 'v1-c2-practice2', 'v1-c2-review'],
    'v1-c3': ['v1-c3-practice1', 'v1-c3-practice2', 'v1-c3-review'],
    'v1-c4': ['v1-c4-practice1', 'v1-c4-review'],
    'v1-c5': ['v1-c5-practice1', 'v1-c5-review'],
    'v2-c6': ['v2-c6-review1', 'v2-c6-review2', 'v2-c6-end'],
    'v2-c7': ['v2-c7-review1', 'v2-c7-end'],
    'v2-c8': ['v2-c8-review1', 'v2-c8-review2', 'v2-c8-end'],
    'v2-c9': ['v2-c9-review1', 'v2-c9-review2', 'v2-c9-end'],
    'v2-practice': ['v2-year-review']
  };
  const activities = {
    'v1-activity1': ['v1-experience', card],
    'v1-activity2': ['v1-experience', tools],
    'v1-activity3': ['v1-experience', calculator],
    'v2-activity-budget': ['v2-practice', budget],
    'v2-activity-sports': ['v2-practice', sports],
    'v2-activity-geogebra': ['v2-practice', tools]
  };
  const requireChapter = chapter => {
    if (!chapter || !Object.prototype.hasOwnProperty.call(chapterPairs, chapter.id))
      throw new Error('MathVisuals: chương không được hỗ trợ.');
    return chapter.id;
  };

  function midpointSvg() {
    return `<svg viewBox="0 0 360 178" role="img" aria-label="AB = 6 cm; M nằm giữa A, B và AM = MB = 3 cm">
      <path d="M40 32v-8h280v8" fill="none" stroke="${C.ink}" stroke-width="2"/>
      ${text(180, 18, 'AB = 6 cm', 17)}
      <line x1="40" y1="78" x2="320" y2="78" stroke="${C.ink}" stroke-width="4"/>
      <line data-mid="left" x1="40" y1="78" x2="180" y2="78" stroke="${C.green}" stroke-width="6"/>
      <line data-mid="right" x1="180" y1="78" x2="320" y2="78" stroke="#94520f" stroke-width="6"/>
      <circle data-mid="halo" cx="180" cy="78" r="17" fill="none" stroke="${C.green}" stroke-width="3"/>
      ${circle(40, 78)}${circle(320, 78)}${text(40, 104, 'A', 17)}${text(320, 104, 'B', 17)}
      <g data-mid="point" transform="translate(180 78)"><circle r="7" fill="#fff" stroke="${C.ink}" stroke-width="3"/>
        ${text(0, -22, 'M', 19)}</g>
      <path data-mid="am-line" d="M40 116v8h140v-8" fill="none" stroke="${C.green}" stroke-width="2"/>
      <path data-mid="mb-line" d="M180 146v8h140v-8" fill="none" stroke="#94520f" stroke-width="2"/>
      <text data-mid="am-text" x="110" y="145" text-anchor="middle" fill="${C.green}" font-size="15">AM = 3 cm</text>
      <text data-mid="mb-text" x="250" y="175" text-anchor="middle" fill="#94520f" font-size="15">MB = 3 cm</text>
      <g data-mid="ticks" stroke="${C.ink}" stroke-width="3"><path d="M106 70l8 16M246 70l8 16"/></g>
    </svg>`;
  }

  function midpointDefinition(lesson) {
    if (lesson?.id !== 'v2-b35') return '';
    return `<figure class="midpoint-demo" data-midpoint-definition aria-labelledby="midpoint-title">
      <figcaption id="midpoint-title">Khám phá: khi nào M là trung điểm?</figcaption>
      <div class="midpoint-screen">
        ${midpointSvg()}
        <div class="midpoint-measures"><strong data-mid="am-value">AM = 3 cm</strong><b data-mid="relation">=</b><strong data-mid="mb-value">MB = 3 cm</strong></div>
        <ul class="midpoint-conditions"><li data-mid="between" data-met="true">✓ M nằm giữa A và B</li><li data-mid="equal" data-met="true">✓ AM = MB: M cách đều A và B</li></ul>
        <p class="midpoint-verdict" data-mid="verdict" role="status" aria-live="polite">Đủ hai điều kiện: M là trung điểm AB.</p>
        <div class="midpoint-controls">
          <button type="button" class="secondary" data-mid="play" aria-label="Phát chuyển động của M" aria-pressed="false">Phát</button>
          <button type="button" class="secondary" data-mid="replay">Phát lại từ A</button>
          <label for="midpoint-position">Vị trí M trên AB (cm tính từ A)</label>
          <input id="midpoint-position" data-mid="range" type="range" min="0" max="6" step="0.1" value="3" aria-describedby="midpoint-help" aria-valuetext="AM = 3 cm, MB = 3 cm; M là trung điểm">
        </div>
        <p class="midpoint-help" id="midpoint-help">Kéo thanh hoặc dùng phím mũi tên; Home về A, End về B. Mỗi bước 0,1 cm. Chuyển động dừng để quan sát ở giữa, rồi kết thúc tại trung điểm.</p>
        <p class="midpoint-help" data-mid="motion-note" hidden>Đã giảm chuyển động: hình đứng yên. Em vẫn có thể dùng thanh vị trí để khám phá.</p>
      </div>
      <div class="midpoint-print">${midpointSvg()}<p>✓ M nằm giữa A và B. ✓ AM = MB = 3 cm.<br>Đủ hai điều kiện: M là trung điểm AB.</p></div>
      <p class="midpoint-rule">${math.html('Khi M là trung điểm: AM = MB = AB/2 = 3 cm.')}<br>Chỉ nằm giữa chưa đủ; chỉ cách đều nhưng không nằm trên đoạn AB cũng chưa đủ.</p>
    </figure>`;
  }

  function mountMidpointDefinition(container) {
    const root = container.querySelector('[data-midpoint-definition]');
    if (!root) return () => {};
    const screen = root.querySelector('.midpoint-screen');
    const get = name => screen.querySelector(`[data-mid="${name}"]`);
    const range = get('range'), play = get('play'), replay = get('replay');
    const image = screen.querySelector('svg');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let position = 30, elapsed = 0, lastTime = null, frame = null;
    let playing = false, printing = false, away = false, disposed = false;
    let lastVerdict = '';
    const listeners = [];
    const listen = (target, type, handler) => {
      target.addEventListener(type, handler);
      listeners.push(() => target.removeEventListener(type, handler));
    };
    const cm = units => (units / 10).toLocaleString('vi-VN', { maximumFractionDigits: 1 });

    function draw(units) {
      position = Math.max(0, Math.min(60, Math.round(units)));
      const x = 40 + position * 280 / 60;
      const between = position > 0 && position < 60, equal = position === 30;
      const am = `AM = ${cm(position)} cm`, mb = `MB = ${cm(60 - position)} cm`;
      get('point').setAttribute('transform', `translate(${x} 78)`);
      get('left').setAttribute('x2', x);
      get('right').setAttribute('x1', x);
      get('am-line').setAttribute('d', `M40 116v8h${x - 40}v-8`);
      get('mb-line').setAttribute('d', `M${x} 146v8h${320 - x}v-8`);
      // Separate measurement rows keep even short segments' labels readable.
      get('am-text').setAttribute('x', Math.max(95, (40 + x) / 2));
      get('mb-text').setAttribute('x', Math.min(265, (x + 320) / 2));
      get('am-text').textContent = get('am-value').textContent = am;
      get('mb-text').textContent = get('mb-value').textContent = mb;
      get('relation').textContent = equal ? '=' : '≠';
      get('between').textContent = between ? '✓ M nằm giữa A và B' : '✗ M trùng đầu mút, không nằm giữa A và B';
      get('equal').textContent = equal ? '✓ AM = MB: M cách đều A và B' : '✗ AM ≠ MB: M chưa cách đều A và B';
      get('between').dataset.met = String(between);
      get('equal').dataset.met = String(equal);
      root.dataset.midpoint = String(equal && between);
      get('halo').setAttribute('display', equal ? 'inline' : 'none');
      get('ticks').setAttribute('display', equal ? 'inline' : 'none');
      const verdict = equal && between ? 'Đủ hai điều kiện: M là trung điểm AB.' : 'Chưa đủ hai điều kiện: M không là trung điểm AB.';
      if (verdict !== lastVerdict) {
        get('verdict').textContent = verdict;
        lastVerdict = verdict;
      }
      range.value = String(position / 10);
      range.setAttribute('aria-valuetext', `${am}, ${mb}; ${verdict}`);
      image.setAttribute('aria-label', `AB = 6 cm; ${am}; ${mb}. ${get('between').textContent}. ${verdict}`);
    }

    function cancelFrame() {
      if (frame !== null) window.cancelAnimationFrame(frame);
      frame = null;
      lastTime = null;
    }
    function sync() {
      cancelFrame();
      play.disabled = motion.matches;
      get('motion-note').hidden = !motion.matches;
      replay.textContent = motion.matches ? 'Về trung điểm' : 'Phát lại từ A';
      play.textContent = playing ? 'Tạm dừng' : 'Phát';
      play.setAttribute('aria-label', playing ? 'Tạm dừng chuyển động của M' : 'Phát chuyển động của M');
      play.setAttribute('aria-pressed', String(playing));
      if (playing && !motion.matches && !document.hidden && !printing && !away && !disposed) {
        frame = window.requestAnimationFrame(tick);
      }
    }
    // A → midpoint (hold) → B → midpoint (hold); finish on the definition.
    function tick(time) {
      frame = null;
      if (lastTime !== null) elapsed += Math.min(100, Math.max(0, time - lastTime));
      lastTime = time;
      const units = elapsed < 3000 ? elapsed / 100 :
        elapsed < 4500 ? 30 :
        elapsed < 7500 ? 30 + (elapsed - 4500) / 100 :
        elapsed < 10500 ? 60 - (elapsed - 7500) / 100 : 30;
      draw(units);
      if (elapsed >= 12000) {
        playing = false;
        sync();
      } else {
        frame = window.requestAnimationFrame(tick);
      }
    }
    function restart() {
      elapsed = 0;
      playing = !motion.matches;
      draw(motion.matches ? 30 : 0);
      sync();
    }
    const forwardTime = () => position <= 30 ? position * 100 : 4500 + (position - 30) * 100;
    listen(play, 'click', () => {
      if (motion.matches) return;
      if (playing) playing = false;
      else {
        // Continue forward from the explored position, without jumping M.
        if (elapsed >= 12000) elapsed = forwardTime();
        playing = true;
      }
      sync();
    });
    listen(replay, 'click', restart);
    listen(range, 'input', () => {
      playing = false;
      draw(Number(range.value) * 10);
      elapsed = forwardTime();
      sync();
    });
    listen(document, 'visibilitychange', sync);
    listen(window, 'beforeprint', () => { printing = true; sync(); });
    listen(window, 'afterprint', () => { printing = false; sync(); });
    listen(window, 'pagehide', () => { away = true; sync(); });
    listen(window, 'pageshow', () => { away = false; sync(); });
    listen(motion, 'change', () => {
      if (motion.matches) { playing = false; draw(30); elapsed = 12000; }
      sync();
    });
    restart();
    return () => {
      disposed = true;
      playing = false;
      cancelFrame();
      listeners.forEach(remove => remove());
    };
  }

  window.MathVisuals = {
    definition: midpointDefinition,
    mountDefinition: mountMidpointDefinition,
    lesson: function (lesson, chapter) {
      const chapterId = requireChapter(chapter);
      if (!lesson || typeof lesson.id !== 'string') throw new Error('MathVisuals: cấu trúc bài không hợp lệ.');
      if (lesson.kind === 'lesson' && Number.isInteger(lesson.number)) {
        const range = numberedChapters.find(([min, max]) => lesson.number >= min && lesson.number <= max);
        if (range && range[2] === chapterId && lesson.id === `${chapterId.slice(0, 2)}-b${lesson.number}`)
          return board(L[lesson.number]);
      } else if (lesson.number === null && lesson.kind === 'review') {
        if (reviews[chapterId] && reviews[chapterId].includes(lesson.id)) {
          const pair = lesson.id === 'v2-year-review' ? [L[27][0], L[43][1]] : chapterPairs[chapterId];
          return board(pair);
        }
      } else if (lesson.number === null && lesson.kind === 'activity') {
        if (Object.prototype.hasOwnProperty.call(activities, lesson.id) && activities[lesson.id][0] === chapterId)
          return board(activities[lesson.id][1]);
      }
      throw new Error(`MathVisuals: bài không được hỗ trợ: ${String(lesson.id)}.`);
    },
    chapter: function (chapter) {
      const pair = chapterPairs[requireChapter(chapter)];
      return svg(pair[0].caption, pair[0].body);
    }
  };
}());
