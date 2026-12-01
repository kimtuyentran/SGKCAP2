(() => {
  "use strict";

  const G = "#16766a", O = "#94520f", I = "#213c44", M = "#dceee3", B = "#e3edf7", A = "#f8e6cc";
  const text = (x, y, value, size = 15, color = I) => window.MathFormat.svgText(x, y, value, size, color, "middle");
  const rect = (x, y, w, h, fill, stroke = "none", r = 8) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
  const line = (x, y, u, v, color = I, width = 2, dash = "") =>
    `<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${color}" stroke-width="${width}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const dot = (x, y, r = 4, fill = G, stroke = "none") =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}"/>`;
  const phase = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));
  const lerp = (a, b, t) => a + (b - a) * t;
  const fade = (p, body, dy = 0) => p > 0 ? `<g opacity="${p}" transform="translate(0 ${dy * (1 - p)})">${body}</g>` : "";
  const reveal = (t, a, body, dy = 0) => fade(phase(t, a, a + 0.1), body, dy);
  const note = (value, color = G) => rect(22, 210, 376, 40, color === O ? A : M) + text(210, 236, value, 14, color);
  const spec = (title, frame, duration = 11000) => ({ title, duration, printProgress: 1, frame });
  const sequence = (title, first, second) =>
    spec(title, t => t < 0.5 ? first.frame(t * 2) : second.frame(t * 2 - 1), 20000);
  const fraction = (x, y, n, d, w = 88, ink = I) =>
    text(x, y - 10, n, 18, ink) + line(x - w / 2, y, x + w / 2, y, ink) + text(x, y + 23, d, 18, ink);
  const arrow = (x, y, end, color = G) =>
    line(x, y, end, y, color) + line(end - 6, y - 4, end, y, color) + line(end - 6, y + 4, end, y, color);

  const domain = spec("Mẫu số quyết định điều kiện xác định", t => {
    const p = phase(t, 0.23, 0.55), x = lerp(174, 326, p);
    const body = text(210, 29, "Tử và mẫu đều là đa thức", 17)
      + fraction(140, 81, "x + 1", "x − 3", 100)
      + text(292, 72, "Tử số: x + 1", 15) + text(292, 104, "Mẫu số: x − 3", 15, O)
      + line(60, 164, 370, 164)
      + [2, 3, 4, 5].map((n, i) => line(98 + 76 * i, 159, 98 + 76 * i, 169) + text(98 + 76 * i, 190, n, 13)).join("")
      + dot(174, 164, 8, "#fff", O) + (p > 0 ? dot(x, 164, 5) : "")
      + (t < 0.55 ? note("x = 3 bị loại vì mẫu bằng 0", O) : note("x ≠ 3; tại x = 5, giá trị là 6/2 = 3"));
    return { body, caption: t < 0.23 ? "Tại x = 3, mẫu x − 3 bằng 0; vòng tròn rỗng đánh dấu giá trị bị loại."
      : t < 0.55 ? "Di chuyển đến x = 5, một giá trị được phép thay vào phân thức."
        : "Mẫu bằng 2 và tử bằng 6, nên giá trị phân thức tại x = 5 là 3." };
  });

  const cancel = (title, numerator, factor, other, excluded, check = "") => spec(title, t => {
    const cut = phase(t, 0.42, 0.59);
    const body = text(210, 31, "Tách nhân tử chung rồi rút gọn", 17)
      + fraction(95, 98, numerator, factor, 104)
      + reveal(t, 0.17, text(166, 102, "=", 18) + line(180, 98, 308, 98)
        + text(212, 88, `(${factor})`, 17) + text(275, 88, `(${other})`, 17) + text(244, 121, factor, 18))
      + fade(cut, line(183, 90, 241, 72, O, 2.5) + line(218, 124, 269, 108, O, 2.5))
      + reveal(t, 0.66, text(323, 102, "=", 18) + text(371, 102, other, 17, G), 8)
      + text(210, 171, check && t >= 0.78 ? check : `Chỉ chia được cho nhân tử ${factor} khi nó khác 0`, 14)
      + note(`Điều kiện ban đầu: x ≠ ${excluded}`, O);
    return { body, caption: t < 0.42 ? "Phân tích tử để thấy cùng một nhân tử xuất hiện ở cả tử và mẫu."
      : t < 0.66 ? "Chia cả tử lẫn mẫu cho nhân tử chung, nhưng chỉ khi nhân tử ấy khác 0."
        : `Kết quả là ${other}; vẫn phải giữ điều kiện x khác ${excluded}.` };
  });

  const combine = subtract => {
    const op = subtract ? "−" : "+", a = subtract ? 1 : 2, b = subtract ? 1 : 3, result = subtract ? 1 : 7;
    return spec(`${subtract ? "Trừ" : "Cộng"} phân thức qua mẫu chung`, t => {
      const body = text(210, 27, "Điều kiện: x ≠ 0", 15, O)
        + fraction(104, 67, a, "x", 62) + text(210, 72, op, 21) + fraction(316, 67, b, "2x", 62)
        + reveal(t, 0.2, text(104, 118, "Nhân tử và mẫu với 2", 13, G)
          + fraction(104, 158, 2 * a, "2x", 62, G) + text(210, 162, op, 21) + fraction(316, 158, b, "2x", 62), 12)
        + reveal(t, 0.63, note(`Giữ mẫu 2x: (${2 * a} ${op} ${b})/(2x) = ${result}/(2x)`), 8);
      return { body, caption: t < 0.2 ? "Hai mẫu ban đầu là x và 2x, đều phải khác 0."
        : t < 0.63 ? "Nhân cả tử và mẫu của phân thức đầu với 2; cả hai giờ có mẫu 2x."
          : `Thực hiện ${subtract ? "phép trừ" : "phép cộng"} ở tử, giữ mẫu 2x và điều kiện x khác 0.` };
    });
  };

  const product = spec("Nhân phân thức: ghép tử, ghép mẫu", t => ({
    body: text(210, 26, "Điều kiện: x ≠ 0 và x ≠ −1", 15, O)
      + fraction(104, 67, "x² − 1", "x", 84) + text(210, 72, "×", 21) + fraction(316, 67, "x", "x + 1", 84)
      + reveal(t, 0.2, text(139, 140, "(x − 1)", 18) + text(211, 140, "(x + 1)", 18)
        + text(260, 140, "×", 18) + text(285, 140, "x", 18) + line(102, 150, 308, 150)
        + text(160, 173, "x", 18) + text(185, 173, "×", 18) + text(232, 173, "(x + 1)", 18), 12)
      + reveal(t, 0.52, line(181, 143, 241, 125, O) + line(275, 143, 295, 126, O)
        + line(150, 176, 170, 159, O) + line(201, 176, 262, 158, O))
      + reveal(t, 0.72, note("Kết quả: x − 1; giữ điều kiện ban đầu"), 8),
    caption: t < 0.2 ? "Trước khi nhân, loại những giá trị làm một trong hai mẫu bằng 0."
      : t < 0.52 ? "Ghép tử với tử, mẫu với mẫu; tách x² − 1 thành (x − 1)(x + 1)."
        : "Rút gọn nhân tử x và x + 1. Kết quả là x − 1, nhưng x vẫn khác 0 và −1."
  }));
  const divide = spec("Chia phân thức: đổi sang phép nhân", t => {
    const p = phase(t, 0.28, 0.58);
    const body = text(210, 31, "Mẫu khác 0 và phân thức chia khác 0", 16, O)
      + fraction(106, 105, "2", "x") + text(210, 109, p < 1 ? ":" : "×", 23)
      + line(270, 105, 358, 105)
      + text(314 - 37 * Math.sin(Math.PI * p), lerp(95, 128, p), "x − 1", 18, O)
      + text(314 + 37 * Math.sin(Math.PI * p), lerp(128, 95, p), "x", 18, G)
      + text(210, 171, "x ≠ 0 và x ≠ 1", 15, O)
      + reveal(t, 0.65, note("Nhân rồi rút gọn x: kết quả là 2/(x − 1)"), 8);
    return { body, caption: t < 0.28 ? "Cả hai mẫu là x; số chia còn cần tử x − 1 khác 0."
      : t < 0.65 ? "Giữ phân thức thứ nhất và đảo tử, mẫu của phân thức thứ hai để chuyển sang phép nhân."
        : "Nhân rồi rút gọn x ở tử và mẫu, không bỏ hai điều kiện ban đầu." };
  });

  const balance = spec("Cân bằng hai vế để tìm x", t => {
    const step = t < 0.29 ? 0 : t < 0.65 ? 1 : 2;
    const tile = (x, y, value, color) => rect(x, y, 34, 32, color) + text(x + 17, y + 21, value, 14);
    const groups = (start, value, color) => Array.from({ length: step === 2 ? 1 : 4 }, (_, i) =>
      tile(start + (step === 2 ? 57 : i * 38), 102, value, color)).join("");
    const eq = ["4x − 12 = 0", "4x = 12", "x = 3"];
    const body = text(210, 28, "Dạng ax + b = 0, với a ≠ 0", 16)
      + text(210, 62, eq[step], 21, G)
      + groups(36, "x", M) + (step === 0 ? text(111, 153, "− 12", 14, O) : "")
      + (step === 0 ? tile(292, 102, "0", B) : groups(236, "3", B))
      + line(35, 162, 385, 162) + `<path d="M210 163l-18 33h36z" fill="${A}" stroke="${O}"/>`
      + note(["Cân thăng bằng: hai vế bằng nhau", "Cộng 12 vào cả hai vế", "Chia cả hai vế cho 4: nghiệm duy nhất x = 3"][step]);
    return { body, caption: ["Với a = 4 khác 0, ta có một phương trình bậc nhất một ẩn.",
      "Cộng 12 vào cả hai vế để được bốn phần x cân bằng với 12, tức bốn nhóm 3.",
      "Chia cả hai vế cho 4. Mỗi phần x bằng 3, đúng theo công thức x = −b/a."][step] };
  });

  const boxes = spec("Từ sơ đồ hai hộp bút đến phương trình", t => {
    const p = phase(t, 0.55, 0.72), w = lerp(147, 168, p);
    const bar = (y, label) => rect(108, y, w, 34, M, G) + text(108 + w / 2, y + 22, label, 15, G);
    const solved = t >= 0.72;
    const body = text(210, 30, "Hai hộp có tất cả 38 bút", 17)
      + text(62, 77, "Hộp 1", 14) + bar(55, solved ? "15" : "x")
      + text(62, 127, "Hộp 2", 14) + bar(105, solved ? "15" : "x")
      + rect(108 + w, 105, 78, 34, A, O) + text(147 + w, 127, "+ 8", 15, O)
      + reveal(t, 0.25, text(210, 176, solved ? "2x = 30  ⇒  x = 15" : "x + (x + 8) = 38", 19), 9)
      + (solved ? note("15 + 23 = 38; 23 − 15 = 8") : note("Gọi x là số bút hộp 1 (số nguyên dương)"));
    return { body, caption: t < 0.25 ? "Gọi x là số bút hộp một; hộp hai có cùng phần x và thêm 8 bút."
      : !solved ? "Cộng hai thanh thành 38 bút. Bớt 8 để được hai phần bằng nhau, tổng là 30."
        : "Hai hộp có 15 và 23 bút, đúng điều kiện và đúng cả tổng lẫn hiệu đã cho." };
  });

  const trip = spec("Đặt ẩn cho thời gian xe chạy", t => {
    const solved = t >= 0.63, w = lerp(205, 256, phase(t, 0.47, 0.63));
    const body = text(210, 33, "Xe chạy 45 km/h; tổng thời gian 2,5 giờ", 16)
      + rect(50, 67, w, 45, M, G) + text(50 + w / 2, 95, solved ? "Chạy 2 giờ" : "Chạy x giờ (x > 0)", 15)
      + rect(50 + w, 67, 64, 45, A, O) + text(82 + w, 95, "Nghỉ 0,5", 12, O)
      + reveal(t, 0.22, text(210, 161, solved ? "x = 2,5 − 0,5 = 2" : "x + 0,5 = 2,5", 19), 8)
      + (solved ? note("2 + 0,5 = 2,5; quãng đường: 45 × 2 = 90 km") : note("Tổng thời gian = thời gian chạy + thời gian nghỉ"));
    return { body, caption: t < 0.22 ? "Dùng x để biểu diễn thời gian xe thực sự chạy, không tính lúc nghỉ."
      : !solved ? "Dùng tổng thời gian để lập phương trình bậc nhất."
        : "Nghiệm 2 giờ thỏa điều kiện và cho quãng đường 90 km." };
  });

  const grid = (ox, oy, sx, sy, xmin, xmax, ymin, ymax) => {
    const X = x => ox + x * sx, Y = y => oy - y * sy;
    let body = "";
    for (let x = xmin; x <= xmax; x++) {
      body += line(X(x), Y(ymin), X(x), Y(ymax), x === 0 ? I : B, x === 0 ? 1.7 : 1);
      if (x !== 0) body += text(X(x), oy + 14, x, 11);
    }
    for (let y = ymin; y <= ymax; y++) {
      body += line(X(xmin), Y(y), X(xmax), Y(y), y === 0 ? I : B, y === 0 ? 1.7 : 1);
      if (y !== 0 && (sy >= 23 || y % 2 === 0)) body += text(ox - 13, Y(y) + 4, y, 11);
    }
    return { X, Y, body: body + text(ox - 11, oy + 14, "O", 11) + text(X(xmax) + 12, oy + 4, "x", 13)
      + text(ox, Y(ymax) - 6, "y", 13) };
  };

  const functionPoints = spec("Mỗi đầu vào có đúng một đầu ra", t => {
    const { X, Y, body: axes } = grid(277, 181, 27, 14, -3, 4, 0, 10);
    const mappings = [[-2, 4], [3, 9]].map(([x, y], i) => {
      const a = i * 0.33, yy = 75 + i * 68;
      return rect(18, yy - 22, 52, 33, B) + text(44, yy, x, 15)
        + reveal(t, a + 0.06, arrow(75, yy - 5, 110) + rect(116, yy - 22, 48, 33, M) + text(140, yy, y, 15, G))
        + reveal(t, a + 0.19, line(X(x), Y(0), X(x), Y(y), G, 1, "4 4")
          + dot(X(x), Y(y), 5) + text(X(x) + (x < 0 ? -8 : -30), Y(y) - 9, `(${x < 0 ? "−2" : x}; ${y})`, 12, G), 11);
    }).join("");
    const body = text(91, 28, "Quy tắc y = x²", 16) + text(44, 44, "Đầu vào", 12) + text(140, 44, "Đầu ra", 12)
      + axes + mappings + reveal(t, 0.65, note("Đồ thị gồm mọi điểm (x; y) thỏa y = x²"));
    return { body, caption: t < 0.33 ? "Thay x bằng −2 vào quy tắc y = x² cho đúng một kết quả là 4."
      : t < 0.65 ? "Với x = 3, giá trị y duy nhất là 9. Đặt điểm tương ứng vào hệ trục."
        : "Hai chấm là hai điểm mẫu; đồ thị còn có mọi điểm khác thỏa y = x²." };
  });

  const linear = spec("Qua hai điểm, vẽ một đường thẳng", t => {
    const { X, Y, body: axes } = grid(265, 126, 35, 25, -2, 3, -3, 3);
    const p = phase(t, 0.45, 0.79);
    const body = axes + text(95, 40, "y = 2x − 1", 18)
      + text(95, 63, "Hệ số a = 2 ≠ 0", 14)
      + reveal(t, 0.08, dot(X(0), Y(-1), 5) + text(91, 111, "x = 0 ⇒ y = −1", 14, G))
      + reveal(t, 0.27, dot(X(1), Y(1), 5, O) + text(91, 147, "x = 1 ⇒ y = 1", 14, O))
      + (p > 0 ? line(X(lerp(0, -1, p)), Y(lerp(-1, -3, p)),
        X(lerp(1, 2, p)), Y(lerp(1, 3, p)), G, 2.5) : "")
      + reveal(t, 0.77, note("Đường thẳng qua (0; −1) và (1; 1)"), 8);
    return { body, caption: t < 0.27 ? "Cho x bằng 0 để đánh dấu điểm (0; −1) trên trục tung."
      : t < 0.45 ? "Cho x bằng 1 để có điểm thứ hai (1; 1)."
        : "Kẻ đường thẳng qua hai điểm phân biệt: đó là đồ thị của hàm số bậc nhất y = 2x − 1." };
  });

  const slope = spec("Đọc hệ số góc bằng bước ngang và bước đứng", t => {
    const { X, Y, body: axes } = grid(242, 188, 40, 16, -1, 4, 0, 9);
    const h = phase(t, 0.19, 0.42), v = phase(t, 0.42, 0.7);
    const body = axes + line(X(1 / 3), Y(0), X(10 / 3), Y(9), G, 2.5)
      + dot(X(1), Y(2)) + dot(X(3), Y(8))
      + text(X(1) - 7, Y(2) - 11, "A", 13, G) + text(X(3) - 12, Y(8) - 6, "B", 13, G)
      + (h > 0 ? line(X(1), Y(2), X(1 + 2 * h), Y(2), O, 2.5) : "")
      + (v > 0 ? line(X(3), Y(2), X(3), Y(2 + 6 * v), O, 2.5) : "")
      + text(99, 48, "A(1; 2), B(3; 8)", 15)
      + reveal(t, 0.37, text(99, 91, "Δx = 3 − 1 = 2", 15, O))
      + reveal(t, 0.65, text(99, 124, "Δy = 8 − 2 = 6", 15, O))
      + reveal(t, 0.76, note("Hệ số góc: a = Δy/Δx = 6/2 = 3"));
    return { body, caption: t < 0.42 ? "Từ A sang phải 2 đơn vị để đến hoành độ của B."
      : t < 0.76 ? "Từ đó đi lên 6 đơn vị để đến B."
        : "Hệ số góc là độ thay đổi tung độ chia độ thay đổi hoành độ: 6 chia 2 bằng 3." };
  });

  const parallel = spec("Hai đường thẳng có cùng hệ số góc", t => {
    const { X, Y, body: axes } = grid(297, 86, 23, 18, -4, 4, -6, 2);
    const p = phase(t, 0.22, 0.52);
    const body = axes + text(99, 49, "y = −2x + 1", 16, G) + text(99, 79, "y = −2x − 4", 16, O)
      + line(X(-0.5), Y(2), X(3.5), Y(-6), G, 2.5)
      + (p > 0 ? line(X(-3), Y(2), X(lerp(-3, 1, p)), Y(lerp(2, -6, p)), O, 2.5) : "")
      + reveal(t, 0.56, [1, -4].map((b, i) => {
        const c = i ? O : G, x = i ? -1 : 1, y = -2 * x + b;
        return line(X(x), Y(y), X(x + 1), Y(y), c, 2, "3 3") + line(X(x + 1), Y(y), X(x + 1), Y(y - 2), c, 2, "3 3");
      }).join("") + text(99, 125, "Sang phải 1", 14) + text(99, 147, "Đi xuống 2", 14))
      + reveal(t, 0.71, note("Cùng a = −2 nhưng khác tung độ gốc ⇒ song song"));
    return { body, caption: t < 0.52 ? "Vẽ hai đường có cùng hệ số −2 nhưng cắt trục tung ở hai điểm khác nhau."
      : "Cả hai đường đều đi xuống 2 đơn vị mỗi khi sang phải 1 đơn vị, nên chúng song song." };
  });

  const pips = [
    [[0, 0]], [[-10, -10], [10, 10]], [[-10, -10], [0, 0], [10, 10]],
    [[-10, -10], [10, -10], [-10, 10], [10, 10]],
    [[-10, -10], [10, -10], [0, 0], [-10, 10], [10, 10]],
    [[-10, -10], [10, -10], [-10, 0], [10, 0], [-10, 10], [10, 10]]
  ];
  const outcomes = ({ title, heading, labels, selected, result, captions, dice = false }) => spec(title, t => {
    const gap = labels.length === 4 ? 89 : 58, w = gap - 10;
    const tiles = labels.map((label, i) => {
      const x = 210 + (i - (labels.length - 1) / 2) * gap;
      const active = selected.includes(i) && t >= 0.45;
      const marks = dice ? pips[i]
        .map(([dx, dy]) => dot(x + dx, 110 + dy, 3, active ? G : I)).join("") : text(x, 116, label, 20, active ? G : I);
      return reveal(t, 0.02 + i * 0.055, rect(x - w / 2, 80, w, 60, active ? M : B, active ? G : "none")
        + marks + (active ? text(x, 164, "✓", 18, G) : ""), 12);
    }).join("");
    const body = text(210, 32, heading, 17) + tiles
      + reveal(t, 0.35, text(210, 187, `Có ${labels.length} kết quả có thể`, 14))
      + reveal(t, 0.64, note(result), 8);
    return { body, caption: captions[t < 0.45 ? 0 : t < 0.64 ? 1 : 2] };
  });
  const coins = outcomes({
    title: "Liệt kê kết quả của hai đồng xu", heading: "N: ngửa   •   S: sấp   •   Ghi theo thứ tự",
    labels: ["NN", "NS", "SN", "SS"], selected: [1, 2], result: "Đúng một mặt ngửa: NS và SN",
    captions: ["Kết hợp hai khả năng ở lượt đầu với hai khả năng ở lượt sau; ghi đủ bốn cặp.",
      "Tô hai cặp làm biến cố «đúng một mặt ngửa» xảy ra. NS và SN khác nhau về thứ tự.",
      "Có bốn kết quả có thể và hai kết quả thuận lợi cho biến cố đã chọn."]
  });
  const primes = outcomes({
    title: "Chọn kết quả thuận lợi trong sáu thẻ", heading: "Rút một thẻ: số trên thẻ là số nguyên tố",
    labels: [1, 2, 3, 4, 5, 6], selected: [1, 2, 4], result: "Các kết quả thuận lợi: 2, 3 và 5",
    captions: ["Mỗi thẻ ghi một số từ 1 đến 6 là một kết quả có thể.",
      "Chỉ tô những số có đúng hai ước dương là 1 và chính nó; số 1 không thỏa.",
      "Ba kết quả 2, 3, 5 thuận lợi cho biến cố rút được một số nguyên tố."]
  });
  const even = outcomes({
    title: "Xác suất gieo được mặt chẵn", heading: "Gieo một xúc xắc cân đối", dice: true,
    labels: [1, 2, 3, 4, 5, 6], selected: [1, 3, 5], result: "P(mặt chẵn) = 3/6 = 1/2",
    captions: ["Xúc xắc cân đối có sáu mặt với khả năng xuất hiện như nhau.",
      "Các mặt 2, 4, 6 làm biến cố «ra số chẵn» xảy ra.",
      "Chia ba kết quả thuận lợi cho sáu kết quả đồng khả năng được xác suất một phần hai."]
  });

  const compareTrials = (title, event, checkpoints, theoretical, theoryLabel, result) => spec(title, t => {
    const i = Math.min(checkpoints.length - 1, Math.floor(t * (checkpoints.length + 0.2)));
    const [trials, hits] = checkpoints[i], observed = hits / trials;
    const end = 74 + 294 * theoretical;
    const bar = (y, value, fill) => rect(74, y, 294, 16, B, "none", 4) + rect(74, y, 294 * value, 16, fill, "none", 4);
    const body = text(210, 29, event, 16)
      + text(210, 60, `Đã thử ${trials} lần; biến cố xảy ra ${hits} lần`, 15)
      + text(210, 90, `Lí thuyết: ${theoryLabel}`, 14, O) + bar(108, theoretical, "#e4ac62")
      + text(210, 153, `Thực nghiệm: ${hits} ÷ ${trials}`, 14, G) + bar(167, observed, G)
      + line(end, 104, end, 185, O, 1.5, "3 4") + text(74, 199, "0%", 12) + text(368, 199, "100%", 12)
      + (i === checkpoints.length - 1 ? note(result) : note("Mỗi mốc dùng tất cả các lần thử đã thực hiện"));
    return { body, caption: i === checkpoints.length - 1
      ? "Tỉ lệ thực nghiệm có thể khác xác suất lí thuyết. Khi lặp lại nhiều lần trong cùng điều kiện, tỉ lệ này thường gần giá trị lí thuyết hơn, nhưng không nhất thiết tiến gần ở từng mốc."
      : `Trong ${trials} lần thử đầu tiên của một dãy minh họa, biến cố đã xảy ra ${hits} lần.` };
  });
  const tossTrials = compareTrials("So sánh hai loại xác suất khi tung đồng xu", "Biến cố: đồng xu cân đối ra mặt ngửa",
    [[10, 7], [20, 12], [40, 25], [80, 46]], 0.5, "50%", "Sau 80 lần: 46/80 = 57,5%, so với 50%");
  const sixTrials = compareTrials("So sánh xác suất ra mặt 6", "Biến cố: xúc xắc cân đối ra mặt 6",
    [[20, 2], [40, 7], [80, 11], [120, 18]], 1 / 6, "1/6", "Sau 120 lần: 18/120 = 15%, so với 1/6");

  const printing = spec("Phí in gồm phần cố định và phần theo trang", t => {
    const pages = Math.floor(15 * phase(t, 0.17, 0.74)), total = 10 + 2 * pages;
    const w = 17 * pages;
    const body = text(210, 29, "10 nghìn đồng mở đơn + 2 nghìn đồng mỗi trang", 15)
      + text(210, 66, "T = 2x + 10", 22, G)
      + rect(38, 101, 85, 49, A, O, 3) + text(80.5, 131, "10", 18, O)
      + (pages > 0 ? rect(123, 101, w, 49, M, G, 3)
        + Array.from({ length: pages - 1 }, (_, i) => line(140 + 17 * i, 102, 140 + 17 * i, 149, G, 1)).join("") : "")
      + text(210, 175, `x = ${pages} trang; T = ${total} nghìn đồng`, 16)
      + text(210, 195, "x là số trang nguyên không âm; chưa tính phí khác.", 13)
      + reveal(t, 0.76, note("15 trang: 10 + 2 × 15 = 40 nghìn đồng"));
    return { body, caption: t < 0.17 ? "Khoản mở đơn 10 nghìn đồng không đổi, kể cả tại mốc x = 0 trong mô hình."
      : pages < 15 ? "Mỗi ô mới là một trang, làm tổng chi phí tăng thêm đúng 2 nghìn đồng."
        : "Nếu biểu giá này áp dụng và không có khoản khác, in 15 trang hết 40 nghìn đồng." };
  });

  const intersection = spec("Kiểm tra giao điểm trên hệ trục", t => {
    const { X, Y, body: axes } = grid(277, 156, 31, 24, -2, 3, -1, 5);
    const p = phase(t, 0.27, 0.52), q = phase(t, 0.45, 0.69);
    const body = axes + text(103, 43, "y = −x + 3", 16, G) + text(103, 105, "y = x + 1", 16, O)
      + text(103, 65, "(0; 3) và (2; 1)", 13, G) + text(103, 127, "(0; 1) và (2; 3)", 13, O)
      + [[0, 3, G], [2, 1, G], [0, 1, O], [2, 3, O]].map(([x, y, c], i) =>
        reveal(t, 0.05 + 0.05 * i, dot(X(x), Y(y), 4, c))).join("")
      + (p > 0 ? line(X(-2), Y(5), X(lerp(-2, 3, p)), Y(lerp(5, 0, p)), G, 2) : "")
      + (q > 0 ? line(X(-2), Y(-1), X(lerp(-2, 3, q)), Y(lerp(-1, 4, q)), O, 2) : "")
      + reveal(t, 0.7, dot(X(1), Y(2), 5, I) + text(X(1) + 35, Y(2) + 5, "(1; 2)", 12)
        + note("Thử x = 1: −1 + 3 = 1 + 1 = 2"));
    return { body, caption: t < 0.27 ? "Từ công thức, chọn hai điểm phân biệt cho mỗi đường thẳng."
      : t < 0.7 ? "Vẽ hai đường qua các cặp điểm đã chọn và đọc giao điểm."
        : "Kiểm tra x = 1 trong cả hai công thức: cả hai đều cho y = 2, nên (1; 2) đúng là giao điểm." };
  });

  // A fixed sample keeps replay and seeking consistent.
  const draws = Array.from({ length: 50 }, (_, i) => (17 * i + 3) % 50 < 28);
  const spreadsheet = spec("Bảng tính đếm tần suất bóng xanh", t => {
    const count = Math.floor(50 * phase(t, 0.12, 0.77));
    const hits = draws.slice(0, count).filter(Boolean).length;
    const cells = draws.map((green, i) => {
      const x = 55 + i % 10 * 31, y = 78 + Math.floor(i / 10) * 21, filled = i < count;
      return rect(x, y, 30, 20, filled ? (green ? M : A) : "#f4f7f8", "#cad9dd", 0)
        + (filled ? text(x + 15, y + 14, green ? "X" : "V", 12, green ? G : O) : "");
    }).join("");
    const body = text(210, 29, "Túi có 3 bóng xanh và 2 bóng vàng", 17)
      + text(210, 57, "Rút đều rồi trả lại   •   X: xanh   •   V: vàng", 13)
      + cells + text(210, 198, `${hits} ô X trong ${count} ô đã có kết quả`, 14)
      + note(count === 50 ? "Tần suất: 28/50 = 0,56; xác suất lí thuyết: 0,6" : "Mỗi ô ghi kết quả của một lần mô phỏng");
    return { body, caption: t < 0.12 ? "Trả bóng vào túi sau mỗi lần rút để xác suất rút được bóng xanh vẫn là 3/5."
      : count < 50 ? "Ghi kết quả từng lần trong bảng tính, rồi đếm các ô X và tổng số ô đã có kết quả."
        : "Tần suất trong mẫu minh họa là 0,56, thấp hơn xác suất lí thuyết 0,6 đúng 0,04." };
  });

  const add = combine(false), subtract = combine(true);
  const reduce = cancel("Rút gọn mà không đổi điều kiện", "x² − 4", "x − 2", "x + 2", 2);
  window.GeometryDefinitions.register(8, {
    "g8-v2-b21": domain,
    "g8-v2-b22": reduce,
    "g8-v2-c1-review-3": sequence("Xác định rồi rút gọn phân thức", domain, reduce),
    "g8-v2-b23": add,
    "g8-v2-b24": sequence("Nhân và chia phân thức", product, divide),
    "g8-v2-c1-review-6": sequence("Ôn cộng và chia phân thức", add, divide),
    "g8-v2-c1-review-7": sequence("Giữ điều kiện khi tính với phân thức", domain, subtract),
    "g8-v2-b25": balance,
    "g8-v2-b26": boxes,
    "g8-v2-c2-review-3": sequence("Từ phương trình đến bài toán quãng đường", balance, trip),
    "g8-v2-b27": functionPoints,
    "g8-v2-b28": linear,
    "g8-v2-b29": slope,
    "g8-v2-c2-review-7": sequence("Đọc điểm và so sánh hai đường thẳng", functionPoints, parallel),
    "g8-v2-c2-review-8": sequence("Ôn phương trình bậc nhất và hệ số góc", balance, parallel),
    "g8-v2-b30": coins,
    "g8-v2-b31": even,
    "g8-v2-b32": tossTrials,
    "g8-v2-c3-review-4": sequence("Ôn kết quả thuận lợi và tần suất", coins, sixTrials),
    "g8-v2-c3-review-5": sequence("Từ kết quả thuận lợi đến xác suất", primes, even),
    "g8-v2-c6-activity-1": printing,
    "g8-v2-c6-activity-3": sequence("GeoGebra: kiểm tra phân thức và đồ thị",
      cancel("Rút gọn và thử tại x = 4", "x² − 9", "x − 3", "x + 3", 3, "Tại x = 4, giá trị là 4 + 3 = 7"), intersection),
    "g8-v2-c6-activity-4": spreadsheet
  });
})();
