(() => {
  "use strict";
  const G = "#16766a", O = "#94520f", I = "#213c44", M = "#dceee3", B = "#e3edf7";
  const A = "#e4ac62", L = "#829ebe", R = "#c4573f", W = "#ffffff", Q = "#fff4e3";
  const registry = {};
  const f = n => Number(n.toFixed(1));
  const T = (x, y, v, s = 14, c = I, a = "middle") => window.MathFormat.svgText(f(x), f(y), String(v), s, c, a);
  const rect = (x, y, w, h, fill = M, stroke = G, rx = 6, sw = 2, dash = "") =>
    `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const ln = (x1, y1, x2, y2, c = G, w = 2, dash = "") =>
    `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const circ = (cx, cy, r, fill = M, stroke = G, sw = 2) =>
    `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
  const title = v => T(210, 30, v, 16, G);
  const foot = (v, y = 244) => T(210, y, v, 14, I);
  const chip = (x, y, w, h, v, fill = M, s = 15, c = I, stroke = G) =>
    rect(x, y, w, h, fill, stroke, 7) + T(x + w / 2, y + h / 2 + s * 0.36, v, s, c);
  function head(x, y, a, c) {
    const h = 9, p = d => `${f(x - h * Math.cos(a + d))},${f(y - h * Math.sin(a + d))}`;
    return `<polygon points="${f(x)},${f(y)} ${p(0.42)} ${p(-0.42)}" fill="${c}"/>`;
  }
  const arrow = (x1, y1, x2, y2, c = O) => ln(x1, y1, x2, y2, c) + head(x2, y2, Math.atan2(y2 - y1, x2 - x1), c);
  function curve(x1, y1, x2, y2, cx, cy, label, c = O) {
    const apex = (y1 + 2 * cy + y2) / 4;
    return `<path d="M${f(x1)},${f(y1)} Q${f(cx)},${f(cy)} ${f(x2)},${f(y2)}" fill="none" stroke="${c}" stroke-width="2"/>` +
      head(x2, y2, Math.atan2(y2 - cy, x2 - cx), c) + (label ? T((x1 + x2) / 2, apex + (cy < y1 ? -7 : 17), label, 14, O) : "");
  }
  function put(key, body, caption) {
    if (registry[key]) throw new Error(`Trùng hình Toán 7 tập 2: ${key}`);
    registry[key] = { body, caption };
  }

  // ---------- reusable pictures ----------
  function fractionBar(x, y, w, h, n, k, label, fill = A, mark = "") {
    let s = T(x - 14, y + h / 2 + 6, label, 16, I, "end");
    for (let i = 0; i < n; i++) s += rect(x + i * w / n, y, w / n, h, i < k ? fill : W, G, 0, 1.5);
    if (mark) s += T(x + w / 2, y + h + 22, mark, 15, O);
    return s;
  }
  function ratioBars(rows, { total, diff, top = 62, notes = [] }) {
    const n = Math.max(...rows.map(r => r.units)), u = Math.min(32, 220 / n), x0 = 84, h = 34;
    const gap = rows.length > 2 ? 16 : 30;
    let s = "";
    rows.forEach((r, i) => {
      const y = top + i * (h + gap);
      s += T(x0 - 12, y + h / 2 + 6, r.name, 17, I, "end");
      for (let k = 0; k < r.units; k++) s += rect(x0 + k * u, y, u, h, r.fill || M, G, 0, 1.5) + T(x0 + k * u + u / 2, y + h / 2 + 5, "?", 12, O);
    });
    const bottom = top + rows.length * (h + gap) - gap;
    if (total !== undefined) {
      const bx = x0 + n * u + 14;
      s += `<path d="M${f(bx)},${top} q8,0 8,10 V${f((top + bottom) / 2 - 6)} l7,6 l-7,6 V${f(bottom - 10)} q0,10 -8,10" fill="none" stroke="${O}" stroke-width="2"/>`;
      s += T(bx + 22, (top + bottom) / 2 - 4, "tổng", 14, O, "start") + T(bx + 22, (top + bottom) / 2 + 16, total, 17, O, "start");
    }
    if (diff !== undefined) {
      const y = top + h + gap, a = x0 + rows[1].units * u, b = x0 + rows[0].units * u;
      s += rect(a, y, b - a, h, Q, O, 0, 2, "5 4") + T((a + b) / 2, y + h / 2 + 6, `hiệu ${diff}`, 14, O);
      s += ln(a, top + h, a, y + h, O, 1.2, "3 3") + ln(b, top + h, b, y + h, O, 1.2, "3 3");
    }
    notes.forEach((v, i) => { s += foot(v, bottom + 30 + i * 24); });
    return s;
  }
  function table(x, y, cw, rh, rows, { header = false, size = 15 } = {}) {
    let s = "";
    rows.forEach((r, i) => {
      let cx = x;
      r.forEach((c, j) => {
        const w = Array.isArray(cw) ? cw[j] : cw, isHead = j === 0 || (header && i === 0);
        s += rect(cx, y + i * rh, w, rh, isHead ? B : c === "?" ? Q : W, G, 0, 1.5);
        s += T(cx + w / 2, y + i * rh + rh / 2 + size * 0.36, c, size, c === "?" ? O : I);
        cx += w;
      });
    });
    return s;
  }
  function machine(steps, y = 118) {
    const n = steps.length, bw = 74, gap = (380 - n * bw) / (n - 1);
    let s = "";
    steps.forEach((v, i) => {
      const x = 20 + i * (bw + gap);
      if (i === 0 || i === n - 1) s += `<ellipse cx="${f(x + bw / 2)}" cy="${y}" rx="${bw / 2}" ry="26" fill="${i ? Q : B}" stroke="${i ? O : L}" stroke-width="2"/>` + T(x + bw / 2, y + 6, v, 17, i ? O : I);
      else s += chip(x, y - 24, bw, 48, v, M, 17);
      if (i < n - 1) s += arrow(x + bw + 4, y, x + bw + gap - 4, y);
    });
    return s;
  }
  function inverseAreas(a, b, labels) {
    const y2 = a.x * a.y / b.x, wk = 140 / Math.max(a.x, b.x), hk = 140 / Math.max(a.y, y2);
    let s = "";
    [[a.x, a.y, 70, a.yl, a.xl], [b.x, y2, 252, b.yl, b.xl]].forEach(([x, y, left, yl, xl], i) => {
      const w = x * wk, h = y * hk, top = 200 - h;
      s += rect(left, top, w, h, i ? Q : M, i ? O : G, 0);
      s += T(left + w / 2, 222, xl, 14) + T(left - 7, top + h / 2 + 5, yl, 14, I, "end");
      s += T(left + w / 2, top + h / 2 + 5, labels[i], 14, i ? O : G);
    });
    return s;
  }
  function die(x, y, s, n, hi = false) {
    const p = [[0.25, 0.25], [0.5, 0.25], [0.75, 0.25], [0.25, 0.5], [0.5, 0.5], [0.75, 0.5], [0.25, 0.75], [0.5, 0.75], [0.75, 0.75]];
    const map = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
    let out = rect(x, y, s, s, hi ? Q : W, hi ? O : I, 8, hi ? 3 : 2);
    map[n].forEach(k => { out += `<circle cx="${f(x + p[k][0] * s)}" cy="${f(y + p[k][1] * s)}" r="${f(s * 0.08)}" fill="${I}"/>`; });
    return out;
  }
  function dice(y, hi = [], labels = true) {
    let s = "";
    for (let n = 1; n <= 6; n++) {
      const x = 30 + (n - 1) * 62;
      s += die(x, y, 48, n, hi.includes(n));
      if (labels) s += T(x + 24, y + 68, n, 14, hi.includes(n) ? O : I);
    }
    return s;
  }
  function cards(labels, y, hi = [], w = 40, h = 54) {
    const gap = 10, x0 = 210 - (labels.length * (w + gap) - gap) / 2;
    return labels.map((v, i) => {
      const on = hi.includes(v);
      return rect(x0 + i * (w + gap), y, w, h, on ? Q : B, on ? O : L, 6, on ? 3 : 2) + T(x0 + i * (w + gap) + w / 2, y + h / 2 + 7, v, 19, on ? O : I);
    }).join("");
  }
  function bag(balls) {
    let s = `<path d="M150,70 Q140,52 165,50 L255,50 Q280,52 270,70 Q320,120 300,190 Q290,215 255,215 L165,215 Q130,215 120,190 Q100,120 150,70 Z" fill="${B}" stroke="${L}" stroke-width="2"/>`;
    s += ln(160, 66, 260, 66, L, 3);
    balls.forEach((c, i) => {
      const col = i % 3, row = Math.floor(i / 3);
      s += circ(170 + col * 40, 115 + row * 46, 17, c, I, 1.5);
    });
    return s;
  }
  function polyBins(groups) {
    let s = "";
    groups.forEach((g, i) => {
      const x = 20 + i * 130;
      s += rect(x, 92, 120, 120, g.fill, G, 10) + T(x + 60, 116, g.name, 14, G);
      g.items.forEach((v, k) => { s += chip(x + 14, 128 + k * 40, 92, 32, v, W, 16); });
    });
    return s;
  }
  function grid(rowHeads, colHeads, cells, x0 = 130, y0 = 74, cw = 80, rh = 52) {
    let s = "";
    colHeads.forEach((v, j) => { s += T(x0 + j * cw + cw / 2, y0 - 10, v, 17, O); });
    rowHeads.forEach((v, i) => {
      s += T(x0 - 12, y0 + i * rh + rh / 2 + 6, v, 17, O, "end");
      colHeads.forEach((_, j) => {
        const c = cells[i][j];
        s += rect(x0 + j * cw, y0 + i * rh, cw, rh, (i + j) % 2 ? B : M, G, 0, 1.5) + (c ? T(x0 + j * cw + cw / 2, y0 + i * rh + rh / 2 + 6, c, 16, c === "?" ? O : I) : "");
      });
    });
    return s;
  }
  function longDiv(dividend, divisor, quotient, lines, hint) {
    let s = T(40, 70, dividend, 19, I, "start") + ln(232, 48, 232, 214, I, 2) + T(248, 70, divisor, 19, G, "start") +
      ln(232, 82, 390, 82, I, 2) + T(248, 108, quotient, 19, O, "start");
    lines.forEach((v, i) => {
      const y = 104 + i * 28;
      if (v === "-") s += ln(40, y - 22, 200, y - 22, I, 1.5);
      else s += T(40, y - 6, v, 17, v.includes("?") ? O : I, "start");
    });
    return s + (hint ? T(311, 150, hint[0], 13, G) + T(311, 170, hint[1], 13, G) : "");
  }
  const bagIcon = (x, y, fill = A) => `<path d="M${x + 6},${y + 10} L${x + 4},${y + 6} L${x + 22},${y + 6} L${x + 20},${y + 10} Q${x + 30},${y + 22} ${x + 26},${y + 38} L${x},${y + 38} Q${x - 4},${y + 22} ${x + 6},${y + 10} Z" fill="${fill}" stroke="${O}" stroke-width="1.5"/>`;
  const ticket = (x, y) => rect(x, y, 26, 40, B, L, 4) + ln(x + 3, y + 12, x + 23, y + 12, L, 1.5, "3 2") + T(x + 13, y + 30, "vé", 11, I);
  function icons(rows, draw, step = 34) {
    const end = 84 + Math.max(...rows.map(r => r.n)) * step;
    let s = "";
    rows.forEach((r, i) => {
      const y = 62 + i * 70;
      s += T(70, y + 26, r.label, 15, I, "end");
      for (let k = 0; k < r.n; k++) s += draw(84 + k * step, y);
      s += arrow(end + 4, y + 20, end + 30, y + 20) + T(end + 36, y + 26, r.value, 16, r.value.includes("?") ? O : G, "start");
    });
    return s;
  }
  const coin = (cx, cy, v, name) => circ(cx, cy, 52, A, O, 3) + circ(cx, cy, 42, "none", O, 1.5) + T(cx, cy + 10, v, 28, I) + T(cx, cy + 80, name, 15);

  // ---------- Bài 20: tỉ lệ thức ----------
  put("g7-v2-b20:example:0",
    title("Hai thanh dài bằng nhau, so phần được tô") +
    fractionBar(110, 70, 270, 38, 9, 6, "6/9") + fractionBar(110, 140, 270, 38, 15, 10, "10/15", L) +
    foot("Kiểm tra tích chéo: 6 · 15 và 9 · 10 có bằng nhau?", 222),
    "Thanh trên chia 9 phần, tô 6; thanh dưới chia 15 phần, tô 10. Hai tỉ số lập thành tỉ lệ thức nếu chúng bằng nhau.");
  put("g7-v2-b20:example:1",
    T(140, 120, "x/12", 34) + T(210, 120, "=", 30) + T(280, 120, "7/4", 34) +
    curve(268, 58, 152, 58, 210, 28, "× ?") + curve(268, 150, 152, 150, 210, 186, "× 3") +
    foot("Mẫu 4 → 12 gấp 3 lần, nên tử 7 → x cũng gấp 3 lần. x = ?", 232),
    "Từ 4 đến 12 là nhân 3; tử số cũng phải nhân cùng số đó. Có thể kiểm tra bằng tích chéo x · 4 = 12 · 7.");
  put("g7-v2-b20:quiz",
    title("Tỉ lệ thức: tích chéo bằng nhau") +
    T(140, 128, "x/5", 34) + T(280, 128, "6/15", 34) +
    ln(160, 92, 262, 150, O, 2, "6 4") + ln(160, 150, 262, 92, L, 2, "6 4") + rect(194, 104, 32, 26, W, W, 4, 0) + T(210, 128, "=", 30) +
    T(100, 205, "x · 15", 17, O) + T(210, 205, "=", 17) + T(320, 205, "5 · 6", 17, L) +
    foot("Tìm x thỏa mãn đẳng thức trên."),
    "Tỉ lệ thức x/5 = 6/15; hai tích chéo x · 15 và 5 · 6 bằng nhau.");

  // ---------- Bài 21: dãy tỉ số bằng nhau ----------
  put("g7-v2-b21:example:0",
    title("a/3 = b/5: a gồm 3 phần, b gồm 5 phần bằng nhau") +
    ratioBars([{ name: "a", units: 3 }, { name: "b", units: 5, fill: B }], { total: 64, notes: ["3 + 5 = 8 phần ứng với 64 → 1 phần = ?"] }),
    "Mỗi ô là một phần bằng nhau; a chiếm 3 phần, b chiếm 5 phần, tổng a + b = 64.");
  put("g7-v2-b21:example:1",
    title("x/7 = y/4: x gồm 7 phần, y gồm 4 phần") +
    ratioBars([{ name: "x", units: 7 }, { name: "y", units: 4, fill: B }], { diff: 18, notes: ["7 − 4 = 3 phần ứng với 18 → 1 phần = ?"] }),
    "Phần dư ra của x so với y gồm 3 phần bằng nhau, đúng bằng hiệu x − y = 18.");
  put("g7-v2-b21:quiz",
    title("a/2 = b/3 và a + b = 25") +
    ratioBars([{ name: "a", units: 2 }, { name: "b", units: 3, fill: B }], { total: 25, notes: ["a gồm 2 phần, b gồm 3 phần bằng nhau."] }),
    "Sơ đồ đoạn thẳng: a có 2 phần, b có 3 phần, tổng hai đại lượng là 25.");

  // ---------- Luyện tập chung (chương VI) ----------
  put("g7-v2-c6-review-10:example:0",
    title("x/4 = y/7 và x + y = 55") +
    ratioBars([{ name: "x", units: 4 }, { name: "y", units: 7, fill: B }], { total: 55, notes: ["4 + 7 = 11 phần ứng với 55 → 1 phần = ?"] }),
    "x gồm 4 phần, y gồm 7 phần bằng nhau; cả hai cộng lại là 55.");
  put("g7-v2-c6-review-10:example:1",
    title("3/8 = t/24") +
    fractionBar(110, 62, 270, 36, 8, 3, "3/8") + fractionBar(110, 130, 270, 36, 24, 0, "t/24", L, "Cần tô t ô, t = ?") +
    foot("8 × 3 = 24 nên t = 3 × 3. Kiểm tra: 3 · 24 = 8 · t", 236),
    "Thanh 8 phần tô 3 phần; thanh cùng độ dài chia 24 phần, cần tô t phần để bằng nhau. Kiểm tra bằng tích chéo.");
  put("g7-v2-c6-review-10:quiz",
    title("a/5 = b/2 và a − b = 18") +
    ratioBars([{ name: "a", units: 5 }, { name: "b", units: 2, fill: B }], { diff: 18, notes: ["a gồm 5 phần, b gồm 2 phần bằng nhau."] }),
    "a nhiều hơn b đúng phần đóng khung, ứng với hiệu a − b = 18.");

  // ---------- Bài 22: tỉ lệ thuận ----------
  put("g7-v2-b22:example:0",
    title("Cùng đơn giá: số kg gấp bao nhiêu, tiền gấp bấy nhiêu") +
    icons([{ label: "3 kg", n: 3, value: "54 nghìn đồng" }, { label: "5 kg", n: 5, value: "? nghìn" }], (x, y) => bagIcon(x, y)) +
    foot("1 kg giá 54 : 3 = ? nghìn đồng", 226),
    "Mỗi túi là 1 kg gạo. 3 kg giá 54 nghìn đồng; tìm giá của 5 kg với cùng đơn giá.");
  put("g7-v2-b22:example:1",
    title("y tỉ lệ thuận với x: y = k · x") +
    table(85, 70, [90, 80, 80], 44, [["x", "−4", "6"], ["y", "10", "?"]], { size: 17 }) +
    curve(215, 66, 295, 66, 255, 40, "") +
    T(210, 182, "k = y : x = 10 : (−4) = ?", 16, G) + foot("Rồi tính y = k · 6", 214),
    "Bảng giá trị: x = −4 thì y = 10. Tìm hệ số k trước, rồi tính y khi x = 6.");
  put("g7-v2-b22:quiz",
    title("y = 4x") +
    table(80, 78, [90, 90, 90], 46, [["x", "x₀", "3 · x₀"], ["y", "4 · x₀", "?"]], { size: 17 }) +
    curve(215, 74, 305, 74, 260, 44, "× 3") +
    foot("x tăng gấp 3 lần thì y thay đổi thế nào?", 214),
    "Giá trị x tăng từ x₀ lên 3 · x₀; hãy xem giá trị tương ứng của y = 4x.");

  // ---------- Bài 23: tỉ lệ nghịch ----------
  put("g7-v2-b23:example:0",
    title("Tổng công việc = số máy · số giờ (không đổi)") +
    inverseAreas({ x: 4, y: 9, xl: "4 máy", yl: "9 giờ" }, { x: 6, xl: "6 máy", yl: "? giờ" }, ["4 · 9", "6 · ?"]) +
    foot("Hai hình chữ nhật có diện tích bằng nhau."),
    "Chiều ngang là số máy, chiều cao là số giờ; khối lượng công việc như nhau nên diện tích hai hình bằng nhau.");
  put("g7-v2-b23:example:1",
    title("x · y = −24 (tích không đổi)") +
    table(85, 70, [90, 80, 80], 44, [["x", "−3", "8"], ["y", "?", "?"]], { size: 17 }) +
    T(210, 186, "y = −24 : x", 17, G) + foot("Chú ý dấu khi chia số âm."),
    "Hai đại lượng tỉ lệ nghịch với tích xy = −24; tính y tương ứng với x = −3 và x = 8.");
  put("g7-v2-b23:quiz",
    title("Tỉ lệ nghịch: x · y không đổi") +
    inverseAreas({ x: 2, y: 15, xl: "x = 2", yl: "y = 15" }, { x: 5, xl: "x = 5", yl: "y = ?" }, ["2 · 15", "5 · ?"]) +
    foot("Hai hình chữ nhật có cùng diện tích."),
    "Mỗi hình có chiều ngang x và chiều cao y; tích x · y như nhau ở cả hai trường hợp.");

  // ---------- Luyện tập chung (bài 22–23) ----------
  put("g7-v2-c6-review-19:example:0",
    title("Vé cùng giá: tiền tỉ lệ thuận với số vé") +
    icons([{ label: "4 vé", n: 4, value: "100 nghìn" }, { label: "7 vé", n: 7, value: "? nghìn" }], ticket, 29) +
    foot("Giá 1 vé = 100 : 4 = ? nghìn đồng", 226),
    "4 vé cùng giá hết 100 nghìn đồng; tìm số tiền mua 7 vé.");
  put("g7-v2-c6-review-19:example:1",
    title("Công việc = số người · số ngày (không đổi)") +
    inverseAreas({ x: 5, y: 12, xl: "5 người", yl: "12 ngày" }, { x: 10, xl: "10 người", yl: "? ngày" }, ["5 · 12", "10 · ?"]) +
    foot("Số người gấp đôi thì số ngày thay đổi thế nào?"),
    "Năng suất như nhau nên số người và số ngày tỉ lệ nghịch; hai hình chữ nhật có cùng diện tích.");
  put("g7-v2-c6-review-19:quiz",
    title("Đại lượng nào không đổi?") +
    table(55, 52, [100, 70, 70, 70], 38, [["x", "2", "3", "6"], ["y", "12", "8", "4"], ["x · y", "?", "?", "?"], ["y : x", "?", "?", "?"]], { size: 16 }) +
    foot("Tính từng cột để kiểm tra tích hay thương không đổi.", 236),
    "Bảng ba cặp giá trị (2; 12), (3; 8), (6; 4) cùng hai dòng để học sinh tự tính tích và thương.");
  put("g7-v2-c6-review-21:example:0",
    title("Chia 84 cây theo tỉ lệ 2 : 3 : 7") +
    ratioBars([{ name: "Tổ 1", units: 2 }, { name: "Tổ 2", units: 3, fill: B }, { name: "Tổ 3", units: 7, fill: Q }], { total: 84, top: 52, notes: ["2 + 3 + 7 = 12 phần ứng với 84 cây → 1 phần = ?"] }),
    "Ba tổ nhận số cây theo 2, 3, 7 phần bằng nhau; tổng cộng 84 cây.");
  put("g7-v2-c6-review-21:example:1",
    title("Cùng quãng đường = vận tốc · thời gian") +
    inverseAreas({ x: 40, y: 3, xl: "40 km mỗi giờ", yl: "3 giờ" }, { x: 60, xl: "60 km mỗi giờ", yl: "? giờ" }, ["40 · 3", "60 · ?"]) +
    foot("Vận tốc và thời gian tỉ lệ nghịch."),
    "Chiều ngang là vận tốc, chiều cao là thời gian; quãng đường như nhau nên hai diện tích bằng nhau.");
  put("g7-v2-c6-review-21:quiz",
    title("y = k · x với k = −3") + machine(["x = 4", "× (−3)", "y = ?"]) +
    foot("Nhân x với hệ số tỉ lệ k để được y.", 200),
    "Máy nhân: đưa x = 4 vào, nhân với k = −3 để ra y.");

  // ---------- Bài 24–25: biểu thức, đa thức một biến ----------
  put("g7-v2-b24:example:1",
    title("2a² − 3a + 1 với a = −2") +
    chip(30, 62, 110, 40, "2a²", M, 18) + chip(155, 62, 110, 40, "− 3a", B, 18) + chip(280, 62, 110, 40, "+ 1", Q, 18) +
    arrow(85, 106, 85, 132) + arrow(210, 106, 210, 132) + arrow(335, 106, 335, 132) +
    chip(30, 136, 110, 40, "2 · (−2)²", W, 16) + chip(155, 136, 110, 40, "− 3 · (−2)", W, 16) + chip(280, 136, 110, 40, "+ 1", W, 16) +
    T(210, 206, "= ? + ? + 1 = ?", 17, O) + foot("Đặt −2 trong ngoặc; tính lũy thừa trước."),
    "Thay a = −2 vào từng hạng tử, nhớ viết số âm trong ngoặc rồi tính lũy thừa, nhân, cộng.");
  put("g7-v2-b24:quiz",
    title("Tính 3x + 2 tại x = −1") + machine(["x = −1", "× 3", "+ 2", "?"]) +
    foot("Làm lần lượt: nhân trước, cộng sau.", 200),
    "Máy tính giá trị: đưa x = −1 vào, nhân 3 rồi cộng 2.");
  put("g7-v2-b25:example:0",
    title("P(x) = 2x² − x + 3x² + 4") + T(210, 64, "Gom các hạng tử đồng dạng", 14, O) +
    polyBins([{ name: "Hạng tử x²", items: ["2x²", "3x²"], fill: M }, { name: "Hạng tử x", items: ["−x"], fill: B }, { name: "Hằng số", items: ["4"], fill: Q }]) +
    foot("Thu gọn → bậc = ? ; hệ số tự do = ?", 240),
    "Xếp các hạng tử cùng lũy thừa của x vào một nhóm rồi cộng, sau đó đọc bậc và hệ số tự do.");
  put("g7-v2-b25:example:1",
    title("Q(x) = 2x − 6. Thử x = 3") + machine(["x = 3", "× 2", "− 6", "?"]) +
    foot("Nếu Q(3) = 0 thì 3 là nghiệm của Q(x).", 200),
    "Thay x = 3 vào Q(x): nhân 2 rồi trừ 6, xem kết quả có bằng 0 không.");
  put("g7-v2-b25:quiz",
    title("4x³ − 4x³ + 2x − 7") + T(210, 64, "Thu gọn trước khi tìm bậc", 14, O) +
    polyBins([{ name: "Hạng tử x³", items: ["4x³", "−4x³"], fill: M }, { name: "Hạng tử x", items: ["2x"], fill: B }, { name: "Hằng số", items: ["−7"], fill: Q }]) +
    foot("Bậc là số mũ cao nhất của hạng tử khác 0.", 240),
    "Các hạng tử được xếp theo nhóm cùng lũy thừa; cần thu gọn rồi mới xét bậc.");

  // ---------- Bài 26: cộng, trừ đa thức ----------
  const cols3 = [120, 85, 85, 85];
  put("g7-v2-b26:example:0",
    title("Đặt hạng tử cùng bậc thẳng cột") +
    table(22, 52, cols3, 40, [["", "x²", "x", "hằng số"], ["P", "3x²", "2x", "−1"], ["Q", "x²", "−5x", "4"], ["P + Q", "?", "?", "?"]], { header: true }) +
    foot("Cộng các hệ số trong từng cột.", 236),
    "Bảng cột theo bậc: x², x và hằng số của P và Q; dòng cuối là tổng cần tìm.");
  put("g7-v2-b26:example:1",
    title("A − B = A + (−B)") +
    table(22, 44, cols3, 34, [["", "x²", "x", "hằng số"], ["A", "2x²", "−x", "5"], ["B", "−x²", "3x", "−2"], ["−B", "x²", "−3x", "2"], ["A − B", "?", "?", "?"]], { header: true }) +
    foot("Đổi dấu mọi hạng tử của B rồi cộng theo cột.", 240),
    "Dòng −B có các hạng tử đổi dấu so với B; cộng A với −B theo từng cột.");
  put("g7-v2-b26:quiz",
    title("(x² + 2) − (x² − 3x + 1)") +
    table(22, 54, cols3, 40, [["", "x²", "x", "hằng số"], ["x² + 2", "x²", "0", "2"], ["x² − 3x + 1", "x²", "−3x", "1"], ["Hiệu", "?", "?", "?"]], { header: true }) +
    foot("Trừ theo cột; chú ý dấu khi bỏ ngoặc.", 240),
    "Hai đa thức được xếp thẳng cột theo bậc; đa thức thứ nhất không có hạng tử x nên ghi 0.");
  put("g7-v2-c7-review-34:example:0",
    title("P + Q rồi thay x = 2") +
    table(22, 52, cols3, 40, [["", "x²", "x", "hằng số"], ["P", "2x²", "x", "−3"], ["Q", "−x²", "4x", "1"], ["P + Q", "?", "?", "?"]], { header: true }) +
    foot("Thu gọn P + Q, sau đó tính giá trị tại x = 2.", 236),
    "Cộng hai đa thức theo cột cùng bậc rồi thay x = 2 vào đa thức tổng.");
  put("g7-v2-c7-review-34:example:1",
    title("A = 3x − 5, B = x − 1") +
    table(60, 52, [120, 100, 100], 40, [["", "x", "hằng số"], ["A", "3x", "−5"], ["B", "x", "−1"], ["A − B", "?", "?"]], { header: true }) +
    foot("Giải A − B = 0 để tìm nghiệm x = ?", 236),
    "Trừ hai đa thức theo cột, rồi tìm giá trị x làm hiệu bằng 0.");
  put("g7-v2-c7-review-34:quiz",
    title("(3x² + x) − (5x² − 2)") +
    table(22, 56, cols3, 42, [["", "x²", "x", "hằng số"], ["3x² + x", "3x²", "x", "0"], ["5x² − 2", "5x²", "0", "−2"], ["Hiệu", "?", "?", "?"]], { header: true }) +
    `<rect x="142" y="56" width="85" height="168" fill="none" stroke="${A}" stroke-width="3" rx="4"/>` +
    foot("Chỉ cần xét cột x².", 244),
    "Cột x² được viền cam: xét hệ số của x² trong hai đa thức rồi trừ.");

  // ---------- Bài 27–28: nhân, chia đa thức ----------
  put("g7-v2-b27:example:0",
    title("3x(2x² − x + 4): nhân với từng hạng tử") +
    grid(["3x"], ["2x²", "−x", "4"], [["?", "?", "?"]], 110, 96, 90, 60) +
    foot("Cộng ba tích trong các ô: kết quả = ? + ? + ?", 206),
    "Mô hình diện tích: một cạnh 3x, cạnh kia gồm 2x², −x, 4; mỗi ô là một tích.");
  put("g7-v2-b27:example:1",
    title("(x + 2)(x − 3)") + grid(["x", "2"], ["x", "−3"], [["?", "?"], ["?", "?"]], 140, 76) +
    foot("Cộng bốn ô rồi thu gọn các hạng tử chứa x.", 222),
    "Bảng nhân: hàng là x và 2, cột là x và −3; mỗi ô là tích của hàng và cột.");
  put("g7-v2-b27:quiz",
    title("(x + 1)(x + 4)") + grid(["x", "1"], ["x", "4"], [["", ""], ["", ""]], 140, 76) +
    foot("Điền tích vào từng ô rồi cộng lại.", 222),
    "Mô hình diện tích của tích (x + 1)(x + 4); các ô còn trống.");
  put("g7-v2-b28:example:0",
    title("Chia từng hạng tử cho 3x") +
    chip(40, 60, 150, 44, "12x³ : 3x", M, 18) + chip(230, 60, 150, 44, "(−6x²) : 3x", B, 18) +
    arrow(115, 108, 115, 136) + arrow(305, 108, 305, 136) +
    chip(65, 140, 100, 40, "?", Q, 18, O, O) + chip(255, 140, 100, 40, "?", Q, 18, O, O) + T(210, 167, "+", 20) +
    foot("Chia hệ số cho hệ số, chia lũy thừa của x cho nhau.", 222),
    "Đa thức 12x³ − 6x² được chia cho 3x bằng cách chia lần lượt từng hạng tử.");
  put("g7-v2-b28:example:1",
    longDiv("x² + 3x + 5", "x + 1", "x + ?", ["− (x² + x)", "-", "2x + 5", "− ( ? )", "-", "dư ?"], ["Bước 1:", "x² : x = x"]),
    "Chia đa thức x² + 3x + 5 cho x + 1 theo cột: chia hạng tử bậc cao nhất, nhân ngược, trừ, lặp lại.");
  put("g7-v2-b28:quiz",
    longDiv("x² + 0x − 4", "x − 2", "?", ["− ( ? )", "-", "?", "− ( ? )", "-", "dư ?"], ["Viết thêm 0x", "cho đủ các bậc"]),
    "Đặt phép chia x² − 4 cho x − 2; bổ sung hạng tử 0x để xếp thẳng cột.");
  put("g7-v2-c7-review-44:example:0",
    title("Nhân trước, chia ngược lại sau") +
    grid(["x", "−4"], ["x", "2"], [["?", "?"], ["?", "?"]], 80, 80, 70, 48) +
    arrow(232, 128, 270, 128) + T(335, 108, "Tích : (x + 2)", 15, G) + T(335, 138, "= ?", 17, O) + T(335, 162, "dư ?", 15, O) +
    foot("Phép chia là phép toán ngược của phép nhân.", 222),
    "Bảng nhân (x − 4)(x + 2), sau đó lấy tích chia cho x + 2.");
  put("g7-v2-c7-review-44:example:1",
    longDiv("x² + 5x + 8", "x + 2", "x + ?", ["− (x² + 2x)", "-", "3x + 8", "− ( ? )", "-", "dư ?"], ["Bước 1:", "x² : x = x"]),
    "Chia x² + 5x + 8 cho x + 2 theo cột; bước đầu được x, trừ đi x² + 2x rồi chia tiếp.");
  put("g7-v2-c7-review-44:quiz",
    title("3x(x − 2)") + grid(["3x"], ["x", "−2"], [["", ""]], 150, 96, 90, 60) +
    foot("Nhân 3x với từng hạng tử trong ngoặc.", 206),
    "Mô hình diện tích: cạnh 3x nhân với hai phần x và −2; các ô còn trống.");
  put("g7-v2-c7-review-46:example:0",
    title("P = (x + 3)(x − 1) − (x² + 2x)") +
    grid(["x", "3"], ["x", "−1"], [["?", "?"], ["?", "?"]], 80, 80, 70, 48) +
    T(320, 100, "Tích = ?", 15, G) + T(320, 128, "− (x² + 2x)", 15, O) + T(320, 156, "P = ?, bậc ?", 15, O) +
    foot("Hạng tử x² và x có triệt tiêu không?", 222),
    "Nhân (x + 3)(x − 1) bằng bảng, rồi trừ x² + 2x và thu gọn để xác định bậc.");
  put("g7-v2-c7-review-46:example:1",
    title("Q = (x − 2)(x + 5)") +
    table(70, 50, [130, 70, 70], 36, [["x", "2", "−5"], ["x − 2", "?", "?"], ["x + 5", "?", "?"], ["Q = tích", "?", "?"]], { size: 15 }) +
    foot("Q bằng 0 thì là nghiệm; sau đó chia Q cho x − 2.", 222),
    "Thay x = 2 và x = −5 vào từng thừa số; một thừa số bằng 0 thì tích bằng 0.");
  put("g7-v2-c7-review-46:quiz",
    title("Bậc của đa thức") +
    table(70, 50, [170, 110], 32, [["Đa thức", "Bậc"], ["5x³ + 1", "3"], ["2x", "1"], ["7", "0"], ["0", "?"]], { header: true, size: 16 }) +
    foot("Đa thức 0 có hạng tử khác 0 nào không?", 236),
    "Bảng một số đa thức và bậc của chúng; dòng đa thức 0 cần trả lời.");

  // ---------- Bài 29–30: biến cố, xác suất ----------
  put("g7-v2-b29:example:0",
    title("Sáu kết quả có thể của xúc xắc") + dice(50) +
    chip(30, 150, 170, 52, "Số chấm < 7: ?", M, 15) + chip(220, 150, 170, 52, "Số chấm = 8: ?", B, 15) +
    foot("Đếm xem mỗi biến cố có mấy mặt làm nó xảy ra."),
    "Xúc xắc có các mặt 1 đến 6 chấm; so sánh từng mặt với 7 và với 8.");
  put("g7-v2-b29:example:1",
    title("Rút một thẻ, biến cố “số chẵn”") + cards(["1", "2", "3", "4"], 62, ["2", "4"], 56, 76) +
    T(210, 172, "Thẻ viền cam làm biến cố xảy ra", 14, O) +
    foot("Có thẻ làm xảy ra, có thẻ không → loại biến cố nào?", 214),
    "Bốn thẻ 1, 2, 3, 4; thẻ 2 và 4 là số chẵn, thẻ 1 và 3 thì không.");
  put("g7-v2-b29:quiz",
    title("Biến cố: “số chấm lớn hơn 0”") + dice(60) +
    foot("So sánh số chấm của từng mặt với 0.", 200),
    "Sáu mặt của xúc xắc từ 1 đến 6 chấm; xét từng mặt với điều kiện lớn hơn 0.");
  put("g7-v2-b30:example:0",
    title("Số chấm lớn hơn 4") + dice(56, [5, 6]) +
    T(210, 172, "Kết quả thuận lợi: mặt viền cam", 14, O) +
    foot("Xác suất = số kết quả thuận lợi : 6 = ?", 214),
    "Sáu kết quả đồng khả năng; mặt 5 và 6 chấm là thuận lợi cho biến cố.");
  put("g7-v2-b30:example:1",
    bag([G, G, G, R, R]) + T(60, 120, "3 xanh", 15, G) + T(360, 120, "2 đỏ", 15, R) +
    foot("P(đỏ) = số viên đỏ : tổng số viên = ?", 244),
    "Túi có 3 viên xanh và 2 viên đỏ cùng kích thước, trộn đều; mỗi viên có cùng khả năng được lấy.");
  put("g7-v2-b30:quiz",
    title("Đồng xu cân đối: hai mặt") + coin(130, 115, "N", "Ngửa") + coin(290, 115, "S", "Sấp") +
    foot("Hai kết quả đồng khả năng."),
    "Một đồng xu có hai mặt ngửa và sấp, khả năng xuất hiện như nhau.");
  put("g7-v2-c8-review-56:example:0",
    title("8 thẻ giống nhau ghi 1 đến 8") + cards(["1", "2", "3", "4", "5", "6", "7", "8"], 70, ["3", "6"]) +
    T(210, 162, "Thẻ viền cam: số chia hết cho 3", 14, O) +
    foot("Xác suất = số thẻ viền cam : 8 = ?", 206),
    "Tám kết quả đồng khả năng; các thẻ chia hết cho 3 được viền cam.");
  put("g7-v2-c8-review-56:example:1",
    title("Có mặt nào ghi 0 chấm không?") + dice(56) +
    foot("Biến cố “ra số 0” thuộc loại nào? Xác suất = ?", 200),
    "Các mặt xúc xắc có từ 1 đến 6 chấm; tìm mặt có 0 chấm.");
  put("g7-v2-c8-review-56:quiz",
    title("Biến cố: “ra số chấm lẻ”") + dice(56) +
    foot("Đếm các mặt có số chấm lẻ trong 6 mặt.", 200),
    "Sáu mặt đồng khả năng của xúc xắc cân đối.");
  put("g7-v2-c8-review-58:example:1",
    bag([R, R, R, R, R, R]) + T(60, 120, "6 viên đỏ", 15, R) + T(362, 120, "0 viên xanh", 15, G) +
    foot("P(đỏ) = ? ; P(xanh) = ?", 244),
    "Túi chỉ có 6 viên đỏ giống nhau, không có viên xanh nào.");
  put("g7-v2-c8-review-58:quiz",
    title("Rút ngẫu nhiên một thẻ") + cards(["A", "B", "B", "B", "B"], 76, [], 52, 72) +
    foot("Năm thẻ cùng kích thước, đồng khả năng.", 200),
    "Hộp có 1 thẻ A và 4 thẻ B cùng kích thước.");

  // ---------- Hoạt động thực hành, ôn tập cuối năm ----------
  {
    let s = title("Mỗi inch dài 2,54 cm");
    for (let i = 0; i < 18; i++) s += rect(30 + i * 20, 90, 20, 36, i ? M : Q, G, 0, 1.5);
    s += `<path d="M30,82 v-8 h20 v8" fill="none" stroke="${O}" stroke-width="2"/>` + T(40, 66, "1 inch = 2,54 cm", 13, O, "start");
    s += `<path d="M30,136 v8 h360 v-8" fill="none" stroke="${G}" stroke-width="2"/>` + T(210, 166, "18 inch = ? cm", 17, G);
    put("g7-v2-activities-activity-103:example:0", s + foot("y = 2,54 · x với x = 18", 210),
      "Thước gồm 18 ô, mỗi ô là 1 inch dài 2,54 cm; độ dài tính theo cm tỉ lệ thuận với số inch.");
  }
  put("g7-v2-activities-activity-103:example:1",
    T(110, 34, "Giảm giá 12%", 15, G) + rect(20, 62, 22, 40, A, O, 0) + rect(42, 62, 158, 40, M, G, 0) +
    T(31, 56, "12%", 12, O) + T(121, 88, "88%", 14) + T(110, 126, "Giá gốc 250 nghìn đồng", 13) +
    T(110, 160, "Giảm = 12% của 250", 13, O) + T(110, 184, "Trả = 250 − giảm = ?", 13, O) +
    ln(210, 20, 210, 210, L, 1.5, "4 4") +
    T(315, 34, "Quy tắc 72", 15, G) + circ(270, 92, 24, A, O) + T(270, 98, "1", 16) + arrow(298, 92, 330, 92) +
    circ(358, 92, 24, A, O) + T(358, 98, "2", 16) + T(315, 136, "Lãi 6% mỗi năm", 13) +
    T(315, 160, "Số năm gấp đôi", 13, O) + T(315, 184, "≈ 72 : 6 = ?", 13, O) +
    foot("Hai câu hỏi độc lập: tiền trả và số năm tiền gấp đôi.", 240),
    "Bên trái: thanh giá 250 nghìn đồng chia phần giảm 12%. Bên phải: tiền gấp đôi theo quy tắc 72 với lãi kép 6% mỗi năm.");
  put("g7-v2-activities-activity-103:quiz",
    title("Quy tắc 72 (lãi kép cố định)") +
    circ(120, 110, 32, A, O) + T(120, 117, "1", 20) + arrow(160, 110, 258, 110) + T(209, 98, "? năm", 15, O) +
    circ(300, 110, 32, A, O) + T(300, 117, "2", 20) + T(120, 166, "Tiền gốc", 14) + T(300, 166, "Gấp đôi", 14) +
    foot("Số năm gấp đôi ≈ 72 : lãi suất; ở đây lãi 8% mỗi năm.", 214),
    "Sơ đồ tiền gốc tăng gấp đôi sau một số năm; ước lượng bằng quy tắc 72 với lãi 8% mỗi năm.");
  {
    let s = title("40 lần quay: 13 lần vàng");
    for (let i = 0; i < 40; i++) s += rect(30 + (i % 20) * 18, 64 + Math.floor(i / 20) * 34, 18, 30, i < 13 ? A : W, G, 0, 1.2);
    s += ln(210, 54, 210, 140, O, 2.5, "5 3") + T(210, 160, "1/4 của 40 lần (10 lần)", 13, O);
    put("g7-v2-activities-activity-106:example:1",
      s + T(210, 192, "Tần suất = 13/40 = ?", 16, G) + foot("So sánh với 1/4 = 0,25; thử ngẫu nhiên có thể lệch.", 236),
      "Mỗi ô là một lần quay, 13 ô vàng là số lần ra vàng; vạch đứt ở hàng trên đánh dấu 10 lần, tức 1/4 của 40.");
  }
  put("g7-v2-year-review-review-110:example:0",
    T(110, 34, "Thẻ 1–10, số chẵn", 15, G) +
    ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"].map((v, i) => {
      const on = Number(v) % 2 === 0, x = 22 + (i % 5) * 36, y = 56 + Math.floor(i / 5) * 54;
      return rect(x, y, 30, 44, on ? Q : B, on ? O : L, 5, on ? 3 : 2) + T(x + 15, y + 28, v, 14, on ? O : I);
    }).join("") + T(110, 190, "P(chẵn) = ? : 10", 14, O) +
    ln(210, 20, 210, 210, L, 1.5, "4 4") +
    T(315, 34, "P(x) = x² − 3x", 15, G) + chip(262, 56, 106, 40, "x = 4", B, 16) + arrow(315, 100, 315, 124) +
    chip(250, 128, 130, 40, "4² − 3 · 4", M, 16) + T(315, 192, "P(4) = ?", 15, O) +
    foot("Hai câu hỏi riêng: xác suất và giá trị đa thức.", 240),
    "Bên trái: 10 thẻ đồng khả năng, thẻ số chẵn viền cam. Bên phải: thay x = 4 vào P(x) = x² − 3x.");

  window.GeometryExercises.register(7, registry);
})();
