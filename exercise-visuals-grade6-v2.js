(() => {
  "use strict";
  const G = "#16766a", O = "#94520f", I = "#213c44", M = "#dceee3", B = "#e3edf7";
  const A = "#e4ac62", U = "#829ebe", W = "#ffffff", S = "#c9d6da", P = "#f6e3c6";
  const T = (x, y, value, size = 14, color = I, anchor = "middle") =>
    window.MathFormat.svgText(x, y, value, size, color, anchor);
  const R = (x, y, w, h, fill = M, stroke = G, rx = 4, dash = "") =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="2"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const L = (x1, y1, x2, y2, color = I, w = 2, dash = "") =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const C = (x, y, r, fill = M, stroke = G, w = 2) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const head = (x, y, a, color) =>
    `<polygon points="${x},${y} ${x - 9 * Math.cos(a - 0.4)},${y - 9 * Math.sin(a - 0.4)} ${x - 9 * Math.cos(a + 0.4)},${y - 9 * Math.sin(a + 0.4)}" fill="${color}"/>`;
  const AR = (x1, y1, x2, y2, color = O) => L(x1, y1, x2, y2, color) + head(x2, y2, Math.atan2(y2 - y1, x2 - x1), color);
  const curve = (x1, y1, cx, cy, x2, y2, color = O) =>
    `<path d="M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}" fill="none" stroke="${color}" stroke-width="2"/>` +
    head(x2, y2, Math.atan2(y2 - cy, x2 - cx), color);
  const hop = (xa, xb, y, h, label, color = O) =>
    curve(xa, y, (xa + xb) / 2, y - h, xb, y, color) + (label ? T((xa + xb) / 2, h > 0 ? y - h / 2 - 8 : y - h / 2 + 20, label, 13, color) : "");
  const title = value => T(210, 28, value, 16);
  const note = value => T(210, 246, value, 13, O);
  const dim = (x1, x2, y, label, below = false, color = I) =>
    L(x1, y, x2, y, color, 1.5) + L(x1, y - 5, x1, y + 5, color, 1.5) + L(x2, y - 5, x2, y + 5, color, 1.5) +
    T((x1 + x2) / 2, below ? y + 20 : y - 9, label, 13, color);
  const spec = (body, caption) => ({ body, caption });

  function cells(x, y, w, h, n, fill, labels) {
    const cw = w / n;
    let s = "";
    for (let i = 0; i < n; i++) {
      const f = typeof fill === "function" ? fill(i) : (i < fill ? A : W);
      s += `<rect x="${x + i * cw}" y="${y}" width="${cw}" height="${h}" fill="${f}" stroke="${G}" stroke-width="1.5"/>`;
      if (labels && labels[i]) s += T(x + i * cw + cw / 2, y + h / 2 + 5, labels[i], 13);
    }
    return s;
  }

  function axis(x1, x2, y, min, max, step, labels = {}, minor = 0) {
    const X = v => x1 + (v - min) / (max - min) * (x2 - x1);
    let s = AR(x1 - 14, y, x2 + 18, y, I);
    if (minor) for (let k = 0; min + k * minor <= max + 1e-9; k++) s += L(X(min + k * minor), y - 4, X(min + k * minor), y + 4, I, 1);
    for (let k = 0; min + k * step <= max + 1e-9; k++) {
      const v = min + k * step;
      s += L(X(v), y - 7, X(v), y + 7, I, 2);
    }
    for (const [v, lab] of Object.entries(labels)) s += T(X(Number(v)), y + 28, lab, 13);
    return { s, X };
  }
  const dot = (x, y, color = O, label = "", dy = -16, size = 13) => C(x, y, 5, color, color) + (label ? T(x, y + dy, label, size, color) : "");

  function chart({ x = 70, y = 205, w = 300, h = 150, max, step, groups, colors = [G, A], values = true, legend, lx = 300, ly = 46 }) {
    let s = "";
    for (let v = 0; v <= max; v += step) {
      const yy = y - v / max * h;
      s += L(x, yy, x + w, yy, S, 1) + T(x - 8, yy + 4, String(v), 11, I, "end");
    }
    s += L(x, y, x + w, y) + L(x, y, x, y - h - 10);
    const gw = w / groups.length, n = groups[0].values.length, bw = Math.min(44, gw * 0.7 / n);
    groups.forEach((g, i) => {
      const cx = x + gw * (i + 0.5), start = cx - bw * n / 2;
      g.values.forEach((v, j) => {
        const bh = v / max * h, bx = start + j * bw;
        s += `<rect x="${bx + 1}" y="${y - bh}" width="${bw - 2}" height="${bh}" fill="${colors[j]}" stroke="${I}" stroke-width="1"/>`;
        if (values) s += T(bx + bw / 2, y - bh - 6, String(v), 12);
      });
      s += T(cx, y + 18, g.label, 12);
    });
    if (legend) legend.forEach((name, j) => {
      s += `<rect x="${lx}" y="${ly + j * 18}" width="12" height="12" fill="${colors[j]}" stroke="${I}" stroke-width="1"/>` +
        T(lx + 18, ly + j * 18 + 11, name, 12, I, "start");
    });
    return s;
  }

  function table(x, y, ws, rh, rows, hl = {}) {
    let s = "";
    rows.forEach((row, i) => {
      let xx = x;
      row.forEach((c, j) => {
        const f = i === 0 ? M : (hl[`${i},${j}`] || W);
        s += `<rect x="${xx}" y="${y + i * rh}" width="${ws[j]}" height="${rh}" fill="${f}" stroke="${G}" stroke-width="1.5"/>` +
          T(xx + ws[j] / 2, y + i * rh + rh / 2 + 5, c, 13);
        xx += ws[j];
      });
    });
    return s;
  }

  function flow(items, y = 150, h = 46, gap = 30) {
    const total = items.reduce((a, b) => a + b.w, 0) + gap * (items.length - 1);
    let x = 210 - total / 2, s = "";
    items.forEach((b, i) => {
      s += R(x, y, b.w, h, b.f || M, b.s || G, 8) + T(x + b.w / 2, y + h / 2 + 5, b.t, b.size || 13);
      if (i < items.length - 1) s += AR(x + b.w + 3, y + h / 2, x + b.w + gap - 3, y + h / 2);
      x += b.w + gap;
    });
    return s;
  }

  const under = (x1, x2, y, label, color = O) => L(x1, y, x2, y, color, 3) + T((x1 + x2) / 2, y + 20, label, 12, color);

  function pie(cx, cy, r, parts) {
    let a0 = -Math.PI / 2, s = "";
    parts.forEach(p => {
      const a1 = a0 + p.v * 2 * Math.PI;
      const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0), x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
      s += `<path d="M ${cx} ${cy} L ${x0} ${y0} A ${r} ${r} 0 ${p.v > 0.5 ? 1 : 0} 1 ${x1} ${y1} Z" fill="${p.f}" stroke="${W}" stroke-width="2"/>`;
      if (p.t) {
        const am = (a0 + a1) / 2;
        s += T(cx + r * 0.6 * Math.cos(am), cy + r * 0.6 * Math.sin(am) + 4, p.t, 12);
      }
      a0 = a1;
    });
    return s + C(cx, cy, r, "none", I, 1.5);
  }
  const spinner = (cx, cy, r, parts) => pie(cx, cy, r, parts) + AR(cx, cy, cx - r * 0.6, cy, I) + C(cx, cy, 5, I, I);

  function die(x, y, s, n) {
    const p = {
      1: [[0.5, 0.5]], 2: [[0.25, 0.25], [0.75, 0.75]], 3: [[0.25, 0.25], [0.5, 0.5], [0.75, 0.75]],
      4: [[0.25, 0.25], [0.75, 0.25], [0.25, 0.75], [0.75, 0.75]],
      5: [[0.25, 0.25], [0.75, 0.25], [0.5, 0.5], [0.25, 0.75], [0.75, 0.75]],
      6: [[0.25, 0.22], [0.75, 0.22], [0.25, 0.5], [0.75, 0.5], [0.25, 0.78], [0.75, 0.78]]
    }[n];
    return R(x, y, s, s, W, I, 8) + p.map(([a, b]) => C(x + a * s, y + b * s, s * 0.08, I, I, 1)).join("");
  }
  const person = (x, y, fill) => C(x, y - 9, 5, fill, I, 1) +
    `<path d="M ${x - 7} ${y + 9} Q ${x - 7} ${y - 3} ${x} ${y - 3} Q ${x + 7} ${y - 3} ${x + 7} ${y + 9} Z" fill="${fill}" stroke="${I}" stroke-width="1"/>`;
  const people = (x, y, cols, n, gap, colorOf) =>
    Array.from({ length: n }, (_, i) => person(x + (i % cols) * gap, y + Math.floor(i / cols) * (gap + 6), colorOf(i))).join("");
  const legendRow = (x, y, items) => items.map(([fill, name], j) =>
    `<rect x="${x}" y="${y + j * 20}" width="13" height="13" fill="${fill}" stroke="${I}" stroke-width="1"/>` +
    T(x + 20, y + j * 20 + 11, name, 12, I, "start")).join("");
  const book = (x, y, w = 30, fill = U) => R(x, y, w, 26, fill, I, 2) + L(x + Math.min(6, w / 3), y, x + Math.min(6, w / 3), y + 26, I, 1.5);
  const tree = (x, y) => R(x - 3, y + 6, 6, 14, O, O, 1) + C(x, y, 12, G, G);
  const tally = (x, y, n) => {
    let s = "";
    for (let i = 0; i < n; i++) {
      const g = Math.floor(i / 5), k = i % 5, gx = x + g * 38;
      s += k < 4 ? L(gx + k * 7, y - 9, gx + k * 7, y + 9, I, 2) : L(gx - 4, y + 6, gx + 26, y - 6, O, 2);
    }
    return s;
  };
  const check = (x, y, color = G) => `<path d="M ${x - 7} ${y} l 5 6 l 10 -12" fill="none" stroke="${color}" stroke-width="3"/>`;

  window.GeometryExercises.register(6, {
    // Chapter VI. Phân số
    "v2-b23:example:0": spec(
      title("Chia cả tử và mẫu cho cùng một số") +
      T(110, 140, "(−18)/24", 28) +
      AR(170, 104, 262, 104) + T(216, 92, ": 6", 14, O) +
      AR(170, 150, 262, 150) + T(216, 172, ": 6", 14, O) +
      T(320, 116, "?", 26) + L(300, 126, 340, 126, I, 2) + T(320, 156, "?", 26) +
      T(210, 212, "ƯCLN(18, 24) = 6", 15, G) +
      note("Dấu “−” vẫn giữ lại sau khi rút gọn"),
      "Chia cả tử và mẫu của (−18)/24 cho ước chung lớn nhất 6 của 18 và 24."),
    "v2-b23:example:1": spec(
      title("Đưa mẫu về số dương rồi so sánh phần tô màu") +
      T(70, 82, "5/(−8) = −5/8", 13) + cells(140, 62, 250, 32, 8, 5) +
      T(70, 162, "(−15)/24 = −15/24", 13) + cells(140, 142, 250, 32, 24, 15) +
      L(140 + 250 * 5 / 8, 54, 140 + 250 * 5 / 8, 100, O, 2, "5 4") + L(140 + 250 * 5 / 8, 136, 140 + 250 * 5 / 8, 182, O, 2, "5 4") +
      T(265, 118, "Hai phần tô có dài bằng nhau không?", 13, G) +
      note("Cả hai phân số đều mang dấu âm"),
      "Viết 5/(−8) thành −5/8 và (−15)/24 thành −15/24, rồi so sánh 5 phần của 8 với 15 phần của 24."),
    "v2-b23:quiz": spec(
      title("Phân số nào bằng (−6)/9?") +
      T(60, 128, "(−6)/9", 18) + cells(110, 100, 270, 40, 9, 6) +
      L(200, 92, 200, 148, I, 4) + L(290, 92, 290, 148, I, 4) +
      T(155, 168, "nhóm 3 ô", 12, G) + T(245, 168, "nhóm 3 ô", 12, G) + T(335, 168, "nhóm 3 ô", 12, G) +
      T(210, 205, "6 ô tô màu trong 9 ô", 14, G) +
      note("Rút gọn: chia tử và mẫu cho cùng một số, nhớ giữ dấu"),
      "Thanh 9 ô có 6 ô tô màu, nhóm từng 3 ô để tìm phân số bằng (−6)/9; chú ý dấu âm."),
    "v2-b24:example:0": (() => {
      const a = axis(50, 370, 140, -1, -0.5, 0.5, { "-1": "−1", "-0.5": "−1/2" }, 1 / 18);
      return spec(
        title("−5/6 ? −7/9") + a.s +
        dot(a.X(-15 / 18), 140, O, "−5/6", -24) + dot(a.X(-14 / 18), 140, G, "−7/9", 40) +
        T(210, 212, "Quy đồng mẫu 18: −5/6 = −15/18;  −7/9 = −14/18", 13, G) +
        note("Trên trục số, số nằm bên trái nhỏ hơn"),
        "Đặt −5/6 = −15/18 và −7/9 = −14/18 lên trục số chia mỗi khoảng thành phần mười tám rồi so sánh vị trí.");
    })(),
    "v2-b24:example:1": spec(
      T(105, 52, "19/6 → hỗn số", 14) +
      [0, 1, 2, 3].map(i => cells(30, 72 + i * 26, 150, 20, 6, i < 3 ? 6 : 1)).join("") +
      T(105, 196, "6 ô = 1 đơn vị", 12, G) +
      T(315, 52, "2 3/5 → phân số", 14) +
      [0, 1, 2].map(i => cells(240, 72 + i * 26, 150, 20, 5, i < 2 ? 5 : 3)).join("") +
      T(315, 196, "5 ô = 1 đơn vị", 12, G) +
      L(210, 40, 210, 205, S, 2, "4 4") +
      note("Đếm số đơn vị đầy và số ô lẻ"),
      "Bên trái: 19 ô loại một phần sáu; bên phải: 2 đơn vị và 3 ô loại một phần năm."),
    "v2-b24:quiz": spec(
      title("4 2/7 = ?/7") +
      [0, 1, 2, 3, 4].map(i => cells(70, 52 + i * 30, 245, 22, 7, i < 4 ? 7 : 2) +
        T(345, 68 + i * 30 + (i < 4 ? 0 : 4), i < 4 ? "1" : "2/7", 13, G)).join("") +
      note("Mỗi đơn vị gồm 7 phần bằng nhau"),
      "Bốn thanh đầy, mỗi thanh 7 phần, và thêm 2 phần của thanh thứ năm."),
    "v2-c6-review1:example:0": (() => {
      const a = axis(50, 370, 140, -1, 1, 1, { "-1": "−1", 0: "0", 1: "1" }, 1 / 12);
      return spec(
        title("Đặt ba số lên trục số") + a.s +
        dot(a.X(2 / 3), 140, G, "2/3", -24) + dot(a.X(-3 / 4), 140, O, "−3/4", -24) + dot(a.X(-1 / 2), 140, U, "−1/2", -24) +
        T(210, 205, "Mẫu chung 12: 8/12;  −9/12;  −6/12", 13, G) +
        note("Số bên trái nhỏ hơn số bên phải"),
        "Trục số từ −1 đến 1 chia thành phần mười hai, có các điểm 2/3, −3/4 và −1/2.");
    })(),
    "v2-c6-review1:example:1": spec(
      title("Tìm x để hai phân số bằng nhau") +
      T(120, 140, "x/15", 30) + T(210, 136, "=", 30) + T(300, 140, "(−4)/5", 30) +
      curve(296, 98, 210, 52, 128, 98) + T(210, 66, "× 3", 14, O) +
      curve(300, 170, 210, 216, 126, 170) + T(210, 206, "× 3", 14, O) +
      note("15 = 5 × 3 nên tử cũng nhân với 3"),
      "Mẫu 5 nhân 3 được 15, nên tử −4 cũng nhân 3 để được x."),
    "v2-c6-review1:quiz": (() => {
      const a = axis(50, 370, 190, -1, 1, 1, { "-1": "−1", 0: "0", 1: "1" });
      return spec(
        title("Số nào lớn nhất?") +
        ["−2/3", "−1/6", "0", "1/5"].map((v, i) => R(45 + i * 88, 60, 66, 52, i === 2 ? B : M, G, 10) + T(78 + i * 88, 92, v, 16)).join("") +
        a.s + note("Số âm < 0 < số dương"),
        "Bốn số −2/3, −1/6, 0, 1/5 và một trục số từ −1 đến 1 để so sánh.");
    })(),
    "v2-b25:example:0": (() => {
      const a = axis(40, 380, 160, -0.5, 0.5, 0.5, { "-0.5": "−1/2", 0: "0", 0.5: "1/2" }, 1 / 24);
      return spec(
        T(110, 50, "−3/8 = −9/24", 14, G) + T(310, 50, "5/12 = 10/24", 14, G) + a.s +
        hop(a.X(0), a.X(-9 / 24), 160, 80, "−9/24") +
        hop(a.X(-9 / 24), a.X(1 / 24), 160, -70, "+10/24", G) +
        dot(a.X(1 / 24), 160, G, "?", -16, 15) + dot(a.X(0), 160, I) +
        note("Quy đồng mẫu 24 rồi cộng trên trục số"),
        "Từ 0 lùi 9/24 đến −3/8, rồi tiến 10/24; điểm dừng là kết quả cần tìm.");
    })(),
    "v2-b25:example:1": spec(
      R(60, 50, 90, 170, W, I, 6) + `<rect x="62" y="${218 - 0.7 * 166}" width="86" height="${0.7 * 166}" fill="${B}" stroke="none"/>` +
      Array.from({ length: 9 }, (_, k) => L(60, 218 - (k + 1) * 16.6, 74, 218 - (k + 1) * 16.6, I, 1)).join("") +
      T(105, 140, "7/10 l", 15, G) +
      R(200, 44, 180, 34, M, G, 8) + T(290, 66, "Có 7/10 l", 13) + AR(290, 80, 290, 92) +
      R(200, 94, 180, 34, P, O, 8) + T(290, 116, "Rót ra 1/4 l", 13) + AR(290, 130, 290, 142) +
      R(200, 144, 180, 34, B, U, 8) + T(290, 166, "Thêm 1/5 l", 13) + AR(290, 180, 290, 192) +
      R(200, 194, 180, 34, W, G, 8) + T(290, 216, "Còn ? l", 13) +
      note("Quy đồng mẫu 20 để trừ rồi cộng"),
      "Bình có 7/10 lít; rót ra 1/4 lít rồi thêm 1/5 lít. Quy đồng mẫu 20 để tính lượng nước cuối."),
    "v2-b25:quiz": (() => {
      const a = axis(60, 360, 150, 0, 1, 1, { 0: "0", 1: "1" }, 1 / 6);
      return spec(
        title("1/3 − (−1/6) = ?") + a.s + dot(a.X(1 / 3), 150, G, "1/3", -24) +
        T(210, 210, "Mỗi khoảng nhỏ dài 1/6", 13, G) +
        note("Trừ một số âm là cộng với số đối của nó"),
        "Trục số từ 0 đến 1 chia thành phần sáu, đánh dấu điểm 1/3.");
    })(),
    "v2-b26:example:0": spec(
      title("Rút gọn chéo trước khi nhân") +
      T(70, 132, "−", 30) + T(130, 105, "7", 28) + L(100, 120, 160, 120, I, 2) + T(130, 160, "12", 28) +
      T(185, 130, "×", 28) + T(240, 105, "18", 28) + L(210, 120, 270, 120, I, 2) + T(240, 160, "35", 28) +
      L(140, 88, 228, 156, O, 2, "5 3") + L(144, 154, 226, 92, U, 2, "5 3") +
      T(335, 90, "7 và 35: chia 7", 12, O) + T(335, 125, "12 và 18: chia 6", 12, U) +
      T(335, 160, "Dấu của tích:", 12, G) + T(335, 178, "âm × dương = âm", 12, G) +
      note("Rút gọn xong mới nhân tử với tử, mẫu với mẫu"),
      "Tính −7/12 × 18/35: rút gọn 7 với 35 và 12 với 18, xác định dấu âm rồi nhân."),
    "v2-b26:example:1": spec(
      title("9/10 l = 18/20 l, mỗi cốc 3/20 l") +
      cells(30, 100, 360, 40, 20, i => i < 18 ? (Math.floor(i / 3) % 2 ? U : B) : W) +
      dim(30, 30 + 18 * 18, 82, "nước quả: 18/20 l") +
      [0, 1, 2, 3, 4, 5].map(g => L(32 + g * 54, 150, 82 + g * 54, 150, O, 3) + T(57 + g * 54, 170, "1 cốc", 12, O)).join("") +
      T(210, 205, "Số cốc = 9/10 : 3/20 = ?", 15, G) +
      note("Mỗi nhóm 3 ô là một cốc 3/20 lít"),
      "Thanh 20 ô, tô 18 ô ứng với 9/10 lít; mỗi nhóm 3 ô là một cốc 3/20 lít."),
    "v2-b26:quiz": spec(
      title("−2/5 ÷ 4/15 = ?") +
      T(210, 100, "−2/5 ÷ 4/15", 28) +
      T(120, 180, "÷ 4/15", 22) + AR(170, 172, 250, 172) + T(210, 160, "nghịch đảo", 12, O) + T(300, 180, "× 15/4", 22, G) +
      note("Chia cho một phân số = nhân với số nghịch đảo của nó"),
      "Đổi phép chia cho 4/15 thành phép nhân với số nghịch đảo, chú ý dấu."),
    "v2-b27:example:0": spec(
      title("3/8 của 56 cây") +
      cells(50, 100, 320, 44, 8, 3) + dim(50, 370, 80, "56 cây") + dim(50, 170, 162, "? cây hoa", true, O) +
      T(270, 205, "Mỗi phần: 56 : 8 = 7 cây", 14, G) +
      note("Lấy 3 phần trong 8 phần bằng nhau"),
      "Chia 56 cây thành 8 phần bằng nhau, lấy 3 phần là số cây hoa."),
    "v2-b27:example:1": spec(
      title("24 trang ứng với 2/5 cuốn sổ") +
      cells(60, 100, 300, 44, 5, 2) + dim(60, 360, 80, "? trang") + dim(60, 180, 162, "24 trang", true, O) +
      T(210, 210, "2 phần = 24 trang → 1 phần = 24 : 2", 14, G) +
      note("Cả cuốn sổ gồm 5 phần như vậy"),
      "Hai phần trong năm phần ứng với 24 trang; tìm cả 5 phần."),
    "v2-b27:quiz": spec(
      title("3/4 của một số bằng 27") +
      cells(70, 100, 280, 44, 4, 3) + dim(70, 350, 80, "?") + dim(70, 280, 162, "27", true, O) +
      note("Số cần tìm gồm 4 phần bằng nhau"),
      "Thanh chia 4 phần, 3 phần tô màu ứng với 27."),
    "v2-c6-review2:example:0": spec(
      title("Thứ tự thực hiện") +
      T(150, 80, "(3/4 − 1/6)", 24) + T(290, 80, "÷ 7/12", 24) +
      under(100, 200, 104, "① trong ngoặc") + under(258, 322, 104, "② phép chia", U) +
      R(30, 158, 170, 46, M, G, 8) + T(115, 186, "9/12 − 2/12 = ?", 13) +
      AR(204, 181, 232, 181) +
      R(236, 158, 156, 46, B, U, 8) + T(314, 186, "? × 12/7", 13) +
      note("Quy đồng mẫu 12, rồi nhân với số nghịch đảo"),
      "Tính trong ngoặc trước bằng mẫu chung 12, sau đó chia cho 7/12."),
    "v2-c6-review2:example:1": spec(
      title("Đã xuất 2/7 số gạo, ứng với 18 kg") +
      cells(35, 100, 350, 44, 7, 2) + dim(35, 385, 80, "Ban đầu: ? kg") +
      dim(35, 135, 162, "18 kg", true, O) + dim(135, 385, 162, "Còn lại: ? kg", true, G) +
      T(210, 215, "2 phần = 18 kg → 1 phần = 9 kg", 14, G) +
      note("Số gạo ban đầu gồm 7 phần bằng nhau"),
      "Thanh 7 phần: 2 phần đã xuất là 18 kg, 5 phần còn lại chưa biết."),
    "v2-c6-review2:quiz": spec(
      title("2/3 + 1/3 × 3/4 = ?") +
      T(110, 110, "2/3", 28) + T(160, 108, "+", 28) + T(260, 110, "1/3 × 3/4", 28) +
      under(205, 315, 140, "① nhân trước") + under(140, 180, 140, "② cộng sau", U) +
      note("Nhân, chia trước; cộng, trừ sau"),
      "Biểu thức có phép cộng và phép nhân: thực hiện phép nhân trước."),
    "v2-c6-end:example:0": spec(
      title("−5/9 + 2/3 × 3/4") +
      T(100, 100, "−5/9", 28) + T(155, 98, "+", 28) + T(255, 100, "2/3 × 3/4", 28) +
      under(200, 310, 130, "① nhân trước") + under(135, 175, 130, "② cộng sau", U) +
      R(40, 176, 150, 40, M, G, 8) + T(115, 201, "2/3 × 3/4 = ?", 13) + AR(194, 196, 226, 196) +
      R(230, 176, 160, 40, B, U, 8) + T(310, 201, "−5/9 + ? : âm hay dương?", 12) +
      note("So sánh kết quả với 0"),
      "Tính tích 2/3 × 3/4 trước, cộng với −5/9 rồi so sánh với 0."),
    "v2-c6-end:quiz": spec(
      title("30 viên bi chia thành 5 phần bằng nhau") +
      [0, 1, 2, 3, 4].map(g => R(30 + g * 74, 70, 64, 92, g < 2 ? P : M, g < 2 ? O : G, 8) +
        Array.from({ length: 6 }, (_, k) => C(50 + g * 74 + (k % 2) * 24, 92 + Math.floor(k / 2) * 24, 8, g < 2 ? A : U, I, 1)).join("") +
        T(62 + g * 74, 182, "1/5", 13)).join("") +
      dim(30, 168, 202, "Lấy ra 2/5", true, O) + dim(178, 390, 202, "Còn lại: ? viên", true, G) +
      note("Mỗi phần có cùng số viên bi"),
      "30 viên bi chia thành 5 nhóm bằng nhau; 2 nhóm được lấy ra."),

    // Chapter VII. Số thập phân
    "v2-b28:example:0": spec(
      title("Bảng hàng của số thập phân") +
      table(15, 50, [44, 62, 22, 86, 86, 90], 36, [
        ["Dấu", "Đơn vị", ",", "Phần mười", "Phần trăm", "Phần nghìn"],
        ["−", "0", ",", "0", "4", "7"],
        ["", "3", ",", "0", "8", ""]
      ], { "1,5": P, "2,4": P }) +
      T(210, 190, "−47/1000: chữ số 7 ở hàng phần nghìn", 13, G) +
      T(210, 214, "3,08: chữ số 8 ở hàng phần trăm → mẫu 100", 13, G) +
      note("Số chữ số thập phân = số chữ số 0 ở mẫu"),
      "Bảng hàng giúp viết −47/1000 thành số thập phân và 3,08 thành phân số thập phân."),
    "v2-b28:example:1": (() => {
      const a = axis(50, 370, 140, -3, -2, 0.5, { "-3": "−3", "-2.5": "−2,5", "-2": "−2" }, 0.1);
      return spec(
        title("−2,07 ? −2,7") + a.s + dot(a.X(-2.7), 140, O, "−2,7", -22) + dot(a.X(-2.07), 140, G, "−2,07", -22) +
        note("Trên trục số, số nằm bên phải lớn hơn"),
        "Trục số từ −3 đến −2 chia phần mười, có điểm −2,7 và −2,07.");
    })(),
    "v2-b28:quiz": spec(
      title("Số nào bằng 6/100?") +
      cells(135, 50, 150, 15, 10, i => i < 6 ? A : W) +
      Array.from({ length: 9 }, (_, r) => cells(135, 65 + r * 15, 150, 15, 10, () => W)).join("") +
      T(350, 120, "6 ô tô màu", 13, O) + T(350, 140, "trong 100 ô", 13, G) +
      note("Viết phân số thập phân dưới dạng số thập phân"),
      "Bảng 100 ô vuông, có 6 ô tô màu."),
    "v2-b29:example:0": (() => {
      const a = axis(40, 380, 170, -4, 0.5, 1, { "-4": "−4", "-3": "−3", "-2": "−2", 0: "0" }, 0.5);
      return spec(
        title("−3,45 + 1,8 − (−0,65)") + a.s +
        hop(a.X(0), a.X(-3.45), 170, 100, "−3,45") +
        hop(a.X(-3.45), a.X(-1.65), 170, -56, "+1,8", G) +
        hop(a.X(-1.65), a.X(-1), 170, 40, "+0,65", U) +
        dot(a.X(0), 170, I) + dot(a.X(-1), 170, U, "?", 32, 15) +
        note("Trừ −0,65 nghĩa là cộng 0,65"),
        "Từ 0 lùi 3,45, tiến 1,8 rồi tiến 0,65 trên trục số; điểm dừng là kết quả.");
    })(),
    "v2-b29:example:1": spec(
      title("2,4 kg chia thành các túi 0,15 kg") +
      cells(30, 100, 360, 40, 16, i => i === 0 ? A : (i < 3 ? P : W)) + dim(30, 390, 82, "2,4 kg") +
      AR(52, 170, 44, 146) + T(80, 186, "1 túi: 0,15 kg", 13, O) +
      T(300, 186, "Số túi: ?", 14, G) +
      note("2,4 : 0,15 = 240 : 15"),
      "Thanh dài 2,4 kg được chia thành các đoạn bằng nhau, mỗi đoạn 0,15 kg."),
    "v2-b29:quiz": spec(
      title("−1,2 × 0,5 = ?") +
      R(30, 70, 170, 110, M, G, 10) + T(115, 100, "Xét dấu", 15, G) + T(115, 140, "(−) × (+) → ?", 15) +
      R(220, 70, 170, 110, B, U, 10) + T(305, 100, "Chữ số thập phân", 14, U) +
      T(305, 130, "1,2: 1 chữ số", 13) + T(305, 155, "0,5: 1 chữ số", 13) +
      note("Nhân như số tự nhiên, rồi đặt dấu phẩy và dấu"),
      "Hai bước: xét dấu của tích và đếm số chữ số thập phân của hai thừa số."),
    "v2-b30:example:0": (() => {
      const a = axis(50, 370, 85, 18.7, 18.8, 0.05, { 18.7: "18,7", 18.75: "18,75", 18.8: "18,8" }, 0.01);
      const b = axis(50, 370, 185, 18.74, 18.75, 0.005, { 18.74: "18,74", 18.745: "18,745", 18.75: "18,75" }, 0.001);
      return spec(
        a.s + dot(a.X(18.746), 85, O, "18,746", -16) + L(a.X(18.75), 75, a.X(18.75), 99, G, 1.5, "4 3") +
        b.s + dot(b.X(18.746), 185, O, "18,746", -16) + L(b.X(18.745), 175, b.X(18.745), 199, G, 1.5, "4 3") +
        T(210, 135, "Phóng to đoạn 18,74 – 18,75", 12, U) +
        note("So với điểm giữa (nét đứt) để biết gần số nào hơn"),
        "Trên: 18,746 giữa 18,7 và 18,8; dưới: phóng to giữa 18,74 và 18,75. Nét đứt là điểm giữa.");
    })(),
    "v2-b30:example:1": spec(
      title("Ước lượng 19,8 × 5,1") +
      R(60, 70, 297, 102, M, G, 2) + R(60, 70, 300, 100, "none", O, 2, "6 4") +
      T(208, 58, "19,8 ≈ 20", 14) + T(30, 125, "5,1", 13) + T(30, 143, "≈ 5", 13) +
      T(208, 125, "Diện tích ≈ 20 × 5 = ?", 15, G) +
      T(210, 205, "Hình chữ nhật thật (xanh) gần trùng hình ước lượng (nét đứt)", 12, O) +
      note("Ước lượng trước, tính chính xác sau để đối chiếu"),
      "Hình chữ nhật 19,8 × 5,1 gần trùng với hình 20 × 5 dùng để ước lượng."),
    "v2-b30:quiz": (() => {
      const a = axis(50, 370, 140, 7.9, 8, 0.05, { 7.9: "7,9", 7.95: "7,95", 8: "8" }, 0.01);
      return spec(
        title("Làm tròn 7,96 đến hàng phần mười") + a.s + dot(a.X(7.96), 140, O, "7,96", -22) +
        L(a.X(7.95), 100, a.X(7.95), 152, G, 1.5, "4 3") +
        note("Nét đứt là điểm giữa 7,95"),
        "Trục số từ 7,9 đến 8 chia phần trăm, có điểm 7,96 và điểm giữa 7,95.");
    })(),
    "v2-b31:example:1": spec(
      title("Giảm 15% của 240 000 đồng") +
      R(40, 100, 289, 50, M, G, 2) + R(329, 100, 51, 50, P, O, 2) +
      T(184, 131, "Còn 85% → ? đồng", 14) + T(354, 131, "15%", 13, O) +
      dim(40, 380, 82, "Giá gốc 240 000 đồng = 100%") + dim(329, 380, 168, "giảm", true, O) +
      note("Giá mới = 240 000 − 15% của 240 000"),
      "Thanh 100% là 240 000 đồng; phần 15% bị giảm, phần 85% là giá mới."),
    "v2-b31:quiz": spec(
      title("20% của khoản tiền là 50 000 đồng") +
      cells(60, 100, 300, 50, 5, 1, ["20%", "20%", "20%", "20%", "20%"]) +
      dim(60, 360, 82, "100% = ? đồng") + dim(60, 120, 170, "50 000 đồng", true, O) +
      note("100% gồm 5 phần 20%"),
      "Thanh 100% chia 5 phần, mỗi phần 20%; một phần ứng với 50 000 đồng."),
    "v2-c7-review1:example:0": spec(
      title("4,8 ÷ 0,6 − 1,25 × 2") +
      T(105, 90, "4,8 ÷ 0,6", 24) + T(205, 88, "−", 24) + T(305, 90, "1,25 × 2", 24) +
      under(55, 155, 112, "① chia") + under(255, 355, 112, "① nhân") + under(192, 218, 112, "② trừ", U) +
      R(40, 168, 140, 40, M, G, 8) + T(110, 193, "48 ÷ 6 = ?", 13) +
      R(240, 168, 140, 40, M, G, 8) + T(310, 193, "1,25 × 2 = ?", 13) +
      note("Chia và nhân trước, sau đó lấy hiệu"),
      "Tính 4,8 ÷ 0,6 và 1,25 × 2 trước rồi mới trừ."),
    "v2-c7-review1:example:1": spec(
      title("14 trong 36 bạn chọn đọc sách") +
      people(50, 66, 6, 36, 22, i => i < 14 ? G : B) +
      legendRow(225, 70, [[G, "Đọc sách: 14 bạn"], [B, "Khác: 22 bạn"]]) +
      T(310, 150, "14/36 × 100% ≈ ?%", 15, O) +
      note("Làm tròn đến hàng phần mười"),
      "36 hình người, 14 hình tô xanh là các bạn chọn đọc sách."),
    "v2-c7-review1:quiz": spec(
      title("0,375 = ?%") +
      ["0", ",", "3", "7", "5"].map((d, i) => R(110 + i * 42, 100, 38, 48, d === "," ? P : M, G, 6) + T(129 + i * 42, 132, d, 22)).join("") +
      hop(171, 213, 96, 40, "") + hop(213, 255, 96, 40, "") +
      T(210, 190, "Nhân với 100: dời dấu phẩy sang phải 2 chữ số", 13, G) +
      note("Viết kèm kí hiệu %"),
      "Các chữ số của 0,375 và hai bước dời dấu phẩy khi nhân với 100."),
    "v2-c7-end:example:0": spec(
      title("Mua cam và nhận tiền thừa") +
      Array.from({ length: 5 }, (_, k) => C(60 + k * 22, 82 - (k % 2) * 8, 11, A, O, 1.5)).join("") +
      R(40, 92, 120, 14, W, I, 3) + T(100, 128, "1,25 kg cam", 13) +
      R(170, 62, 110, 44, P, O, 8) + T(225, 90, "32 000 đ/kg", 13) +
      R(295, 60, 100, 48, M, G, 4) + T(345, 89, "50 000 đ", 13, G) + T(345, 128, "tiền đưa", 12, G) +
      flow([{ w: 170, t: "Tiền cam = 1,25 × 32 000" }, { w: 180, t: "Tiền thừa = 50 000 − ?", f: B, s: U }], 160) +
      note("Tính tiền cam trước"),
      "1,25 kg cam giá 32 000 đồng/kg, trả 50 000 đồng; tính tiền cam rồi tiền thừa."),
    "v2-c7-end:example:1": spec(
      title("Tăng 10% rồi giảm 10%") +
      T(65, 79, "Giá đầu", 13, I, "end") + R(80, 60, 220, 30, M, G, 2) + T(360, 80, "200 000 đ", 13) +
      T(65, 134, "Tăng 10%", 13, I, "end") + R(80, 115, 220, 30, M, G, 2) + R(300, 115, 22, 30, P, O, 2) + T(360, 135, "? đ", 13) +
      T(65, 189, "Giảm 10%", 13, I, "end") + R(80, 170, 217.8, 30, M, G, 2) + R(297.8, 170, 24.2, 30, W, O, 2, "4 3") + T(360, 190, "? đ", 13) +
      L(300, 50, 300, 210, I, 1.5, "3 3") +
      T(326, 112, "+10%", 11, O, "start") + T(310, 216, "−10% giá mới", 11, O) +
      note("10% của giá mới khác 10% của giá đầu"),
      "Ba thanh: giá đầu 200 000 đồng, sau khi tăng 10% và sau khi giảm 10% trên giá mới. Nét đứt đánh dấu mốc giá đầu."),
    "v2-c7-end:quiz": spec(
      title("80 tăng 25%") +
      cells(50, 100, 240, 44, 4, 4, ["25%", "25%", "25%", "25%"]) + R(290, 100, 60, 44, W, O, 0, "5 3") + T(320, 127, "+25%", 13, O) +
      dim(50, 290, 82, "80 = 100%") + dim(50, 350, 164, "Sau khi tăng: ?", true, G) +
      note("Thêm một phần 25% vào 100%"),
      "Thanh 80 ứng với 100%, chia 4 phần 25%; thêm một phần 25% nữa."),

    // Chapter IX. Dữ liệu và xác suất thực nghiệm
    "v2-b38:example:0": spec(
      title("Mỗi thẻ là một bản ghi") +
      ["Đi bộ", "Xe đạp", "Xe buýt", "Xe đạp", "Đi bộ"].map((v, i) => {
        const f = v === "Đi bộ" ? M : v === "Xe đạp" ? P : B;
        return T(50 + i * 80, 70, `Bạn ${i + 1}`, 12, G) + R(17 + i * 80, 80, 66, 56, f, I, 8) + T(50 + i * 80, 113, v, 13);
      }).join("") +
      T(210, 180, "Bao nhiêu bản ghi? Có mấy loại phương tiện?", 14, G) +
      T(210, 206, "Dữ liệu là chữ hay là số?", 14, G) +
      note("Cùng màu là cùng một loại phương tiện"),
      "Năm thẻ ghi phương tiện đi học của 5 bạn, tô màu theo loại phương tiện."),
    "v2-b38:example:1": spec(
      title("Chiều cao của 4 bạn (cm)") +
      table(30, 70, [120, 65, 65, 65, 65], 40, [
        ["Bạn", "1", "2", "3", "4"],
        ["Chiều cao", "145", "152", "−148", "149"]
      ], { "1,3": P }) +
      AR(312, 185, 312, 154) + T(290, 205, "Chiều cao có thể âm không?", 13, O) +
      note("Bản ghi bất thường cần được kiểm tra lại"),
      "Bảng chiều cao 4 bạn; ô −148 được tô màu vì là giá trị bất thường."),
    "v2-b38:quiz": spec(
      title("Dữ liệu nào cộng lại có ý nghĩa?") +
      R(20, 60, 120, 110, M, G, 10) + T(80, 85, "Số đo", 14, G) + T(80, 118, "Chiều cao:", 12) + T(80, 138, "145 cm", 12) +
      R(150, 60, 120, 110, B, U, 10) + T(210, 85, "Số để gọi tên", 13, U) + T(210, 118, "Số áo cầu thủ:", 12) + T(210, 138, "10", 12) +
      R(280, 60, 120, 110, P, O, 10) + T(340, 85, "Không là số", 14, O) + T(340, 118, "Màu mắt:", 12) + T(340, 138, "đen", 12) +
      T(210, 205, "Chỉ số đo thật mới cộng để tính tổng", 13, G) +
      note("Một mã số có chữ số chưa chắc là số đo"),
      "Ba loại dữ liệu: số đo, số dùng để gọi tên và dữ liệu không là số."),
    "v2-b39:example:0": spec(
      ["T", "C", "T", "L", "C", "T", "L", "T"].map((v, i) =>
        C(52 + i * 45, 52, 16, v === "T" ? O : v === "C" ? A : G, I, 1) + T(52 + i * 45, 57, v, 13, W)).join("") +
      table(60, 86, [110, 120, 70], 30, [
        ["Loại quả", "Kiểm đếm", "Số bạn"],
        ["Táo (T)", "", "?"], ["Cam (C)", "", "?"], ["Lê (L)", "", "?"]
      ]) +
      tally(190, 131, 4) + tally(190, 161, 2) + tally(190, 191, 2) +
      note("Mỗi vạch là một bạn; tổng phải bằng 8"),
      "Tám lựa chọn quả được ghi lần lượt và bảng kiểm đếm theo từng loại."),
    "v2-b39:example:1": spec(
      title("Số sách của hai nhóm") +
      T(60, 85, "Nhóm A", 14, I, "end") + [0, 1, 2].map(k => book(80 + k * 42, 66)).join("") + book(206, 66, 15) +
      T(60, 135, "Nhóm B", 14, I, "end") + [0, 1].map(k => book(80 + k * 42, 116)).join("") +
      R(260, 160, 140, 66, W, S, 6) + book(270, 168) + T(345, 186, "= 4 quyển", 12, I) + book(270, 196, 15) +
      T(345, 214, "= 2 quyển", 12, I) +
      T(130, 190, "A hơn B ? quyển", 15, O) +
      note("Nửa biểu tượng ứng với 2 quyển"),
      "Biểu đồ tranh: nhóm A có 3 biểu tượng và một nửa, nhóm B có 2 biểu tượng; một biểu tượng là 4 quyển."),
    "v2-b39:quiz": spec(
      title("Đọc biểu đồ tranh") +
      T(90, 115, "Lớp 6A", 14, I, "end") + [0, 1, 2, 3].map(k => tree(130 + k * 50, 100)).join("") + T(355, 115, "= ? cây", 15, O) +
      R(130, 160, 160, 44, W, S, 6) + tree(160, 172) + T(230, 188, "= 5 cây", 13) +
      note("Mỗi biểu tượng đầy đủ đại diện cùng một số cây"),
      "Một hàng có 4 biểu tượng cây; chú giải: mỗi biểu tượng là 5 cây."),
    "v2-b40:example:0": spec(
      title("Số cây trồng của ba tổ") +
      chart({ max: 20, step: 5, groups: [{ label: "Tổ A", values: [12] }, { label: "Tổ B", values: [18] }, { label: "Tổ C", values: [15] }] }) +
      note("So sánh chiều cao cột, rồi cộng ba giá trị"),
      "Biểu đồ cột: tổ A 12 cây, tổ B 18 cây, tổ C 15 cây."),
    "v2-b40:example:1": spec(
      title("Đọc giá trị trên trục dọc (quyển)") +
      chart({ max: 20, step: 5, values: false, groups: [{ label: "Cột 1", values: [15] }, { label: "Cột 2", values: [10] }] }) +
      L(70, 205 - 15 / 20 * 150, 145, 205 - 15 / 20 * 150, O, 1.5, "4 3") + L(70, 205 - 10 / 20 * 150, 295, 205 - 10 / 20 * 150, O, 1.5, "4 3") +
      note("Đỉnh cột chạm vạch nào thì đọc giá trị vạch đó"),
      "Trục dọc có vạch 0, 5, 10, 15, 20; đỉnh cột thứ nhất ở vạch 15, cột thứ hai ở vạch 10."),
    "v2-b40:quiz": spec(
      title("Ba cột có giá trị 7, 11, 9") +
      chart({ max: 12, step: 2, groups: [{ label: "Cột 1", values: [7] }, { label: "Cột 2", values: [11] }, { label: "Cột 3", values: [9] }] }) +
      note("So sánh cột thứ hai với cột thứ nhất"),
      "Biểu đồ ba cột với các giá trị 7, 11 và 9."),
    "v2-b41:example:0": spec(
      title("Số sách mượn qua hai tuần") +
      chart({ max: 20, step: 5, w: 220, groups: [{ label: "Lớp A", values: [12, 15] }, { label: "Lớp B", values: [18, 16] }], legend: ["Tuần 1", "Tuần 2"], lx: 312, ly: 70 }) +
      note("So sánh cột tuần 2 với cột tuần 1 của từng lớp"),
      "Biểu đồ cột kép: lớp A 12 và 15 quyển, lớp B 18 và 16 quyển."),
    "v2-b41:example:1": spec(
      title("Số cây sống ở ba khu") +
      chart({ max: 14, step: 2, w: 240, groups: [{ label: "Khu 1", values: [8, 9] }, { label: "Khu 2", values: [10, 7] }, { label: "Khu 3", values: [12, 11] }], legend: ["Vườn X", "Vườn Y"], lx: 322, ly: 70 }) +
      note("Cộng ba cột cùng màu của mỗi vườn"),
      "Biểu đồ cột kép: vườn X có 8, 10, 12 cây; vườn Y có 9, 7, 11 cây."),
    "v2-b41:quiz": spec(
      title("Một nhóm trong biểu đồ cột kép") +
      chart({ max: 30, step: 5, w: 200, groups: [{ label: "Nhóm", values: [24, 19] }], legend: ["Dãy A", "Dãy B"], lx: 300, ly: 80 }) +
      note("Tìm hiệu hai cột trong cùng nhóm"),
      "Hai cột cạnh nhau: dãy A là 24, dãy B là 19."),
    "v2-c9-review1:example:0": spec(
      title("20 bạn chọn hoạt động") +
      people(40, 76, 10, 20, 24, i => i < 8 ? U : i < 13 ? A : G) +
      legendRow(300, 62, [[U, "Bơi: 8"], [A, "Chạy: 5"], [G, "Đạp xe: 7"]]) +
      T(210, 170, "Bơi chiếm 8/20 × 100% = ?%", 15, O) +
      note("Tỉ lệ tính trên 20 bạn được hỏi"),
      "20 hình người tô theo hoạt động: bơi 8, chạy 5, đạp xe 7."),
    "v2-c9-review1:example:1": spec(
      title("Giấy thu gom (kg)") +
      chart({ max: 10, step: 2, w: 240, groups: [{ label: "Ngày 1", values: [4, 3] }, { label: "Ngày 2", values: [6, 7] }, { label: "Ngày 3", values: [5, 8] }], legend: ["Đội A", "Đội B"], lx: 322, ly: 70 }) +
      note("Tính tổng ba ngày của mỗi đội rồi so sánh"),
      "Biểu đồ cột kép: đội A 4, 6, 5 kg; đội B 3, 7, 8 kg."),
    "v2-c9-review1:quiz": spec(
      title("Mỗi bạn chọn đúng một môn") +
      table(20, 80, [100, 70, 70, 70, 70], 40, [
        ["Lựa chọn", "Môn 1", "Môn 2", "Môn 3", "Tổng"],
        ["Số bạn", "12", "10", "8", "?"]
      ], { "1,4": P }) +
      note("Mỗi câu trả lời được đếm đúng một lần"),
      "Bảng số đếm 12, 10, 8 của ba môn và ô tổng cần tìm."),
    "v2-b42:example:0": spec(
      title("Sự kiện: rút được số lớn hơn 3") +
      [1, 2, 3, 4, 5].map((n, i) => R(45 + i * 70, 80, 56, 76, n > 3 ? P : W, n > 3 ? O : I, 8) + T(73 + i * 70, 126, String(n), 24)).join("") +
      dim(255, 371, 182, "lớn hơn 3", true, O) +
      note("Các kết quả có thể: 1, 2, 3, 4, 5"),
      "Năm thẻ ghi 1 đến 5; các thẻ lớn hơn 3 được tô màu."),
    "v2-b42:example:1": spec(
      T(160, 34, "Lần 1", 13, G) + T(280, 34, "Lần 2", 13, G) + T(360, 34, "Kết quả", 13, G) +
      C(50, 130, 6, I, I) +
      L(50, 130, 150, 80, S) + L(50, 130, 150, 180, S) +
      C(160, 80, 14, M) + T(160, 85, "N", 13) + C(160, 180, 14, B, U) + T(160, 185, "S", 13) +
      [[80, 55, "N"], [80, 105, "S"], [180, 155, "N"], [180, 205, "S"]].map(([y0, y1, f]) =>
        L(174, y0, 266, y1, S) + C(280, y1, 14, f === "N" ? M : B, f === "N" ? G : U) + T(280, y1 + 5, f, 13)).join("") +
      [["NN", 55], ["NS", 105], ["SN", 155], ["SS", 205]].map(([v, y]) =>
        R(332, y - 14, 56, 28, v === "NS" || v === "SN" ? P : W, v === "NS" || v === "SN" ? O : I, 6) + T(360, y + 5, v, 13)).join("") +
      note("N: ngửa, S: sấp"),
      "Sơ đồ cây tung đồng xu hai lần; các kết quả có đúng một lần ngửa được tô màu."),
    "v2-b42:quiz": spec(
      title("Các mặt của xúc xắc") +
      [1, 2, 3, 4, 5, 6].map((n, i) => die(36 + i * 60, 90, 48, n) + T(60 + i * 60, 165, String(n), 14)).join("") +
      note("Liệt kê các mặt có số chấm là số chẵn"),
      "Sáu mặt xúc xắc từ 1 đến 6 chấm."),
    "v2-b43:example:0": spec(
      title("Tung đồng xu 40 lần") +
      cells(30, 60, 220, 22, 10, i => i < 10 ? G : W) +
      [1, 2, 3].map(r => cells(30, 60 + r * 26, 220, 22, 10, i => r * 10 + i < 23 ? G : B)).join("") +
      legendRow(280, 66, [[G, "Ngửa: 23 lần"], [B, "Sấp: 17 lần"]]) +
      T(320, 145, "Xác suất thực nghiệm", 13, O) + T(320, 172, "= 23/40 = ?", 15, O) +
      note("Số lần ngửa chia cho tổng số lần tung"),
      "40 ô ứng với 40 lần tung; 23 ô xanh là các lần ra mặt ngửa."),
    "v2-b43:example:1": spec(
      title("Ra mặt 6: thực nghiệm và lí thuyết") +
      T(110, 80, "Thực nghiệm: 8/60", 13, I, "end") + R(130, 62, 260, 30, W, G, 2) + R(130, 62, 260 * 8 / 60, 30, A, O, 2) +
      T(110, 140, "Lí thuyết: 1/6 = 10/60", 13, I, "end") + R(130, 122, 260, 30, W, G, 2) + R(130, 122, 260 / 6, 30, U, I, 2) +
      L(130 + 260 / 6, 52, 130 + 260 / 6, 162, I, 1.5, "4 3") +
      T(210, 200, "Hai phần tô chênh nhau ít", 13, G) +
      note("Chênh lệch nhỏ chưa đủ kết luận xúc xắc lệch"),
      "So sánh thanh 8/60 của 60 lần gieo với thanh 1/6 của mô hình cân đối."),
    "v2-b43:quiz": spec(
      title("Quay kim 50 lần") +
      spinner(120, 130, 80, [{ v: 0.35, f: G, t: "xanh" }, { v: 0.35, f: A, t: "cam" }, { v: 0.3, f: B, t: "lam" }]) +
      R(240, 90, 160, 80, M, G, 8) + T(320, 120, "Số lần quay: 50", 13) + T(320, 148, "Vào xanh: 18 lần", 13, G) +
      note("Xét số lần sự kiện xảy ra và tổng số lần thử"),
      "Vòng quay có vùng xanh; quay 50 lần, kim vào vùng xanh 18 lần."),
    "v2-c9-review2:example:0": spec(
      title("Gieo xúc xắc 30 lần") +
      table(15, 70, [90, 50, 50, 50, 50, 50, 50], 40, [
        ["Mặt", "1", "2", "3", "4", "5", "6"],
        ["Số lần", "4", "6", "3", "5", "7", "5"]
      ], { "1,2": P, "1,4": P, "1,6": P }) +
      T(210, 180, "Số lần ra số chẵn: 6 + 5 + 5", 14, O) +
      T(210, 206, "Xác suất thực nghiệm = ?/30", 14, G) +
      note("Mặt chẵn: 2, 4, 6"),
      "Bảng số lần ra từng mặt; các cột mặt chẵn được tô màu."),
    "v2-c9-review2:example:1": spec(
      title("Gộp hai đợt tung đồng xu") +
      T(90, 76, "Đợt 1: 6/10", 13, I, "end") + cells(105, 60, 280, 24, 10, i => i < 6 ? G : W) +
      T(90, 126, "Đợt 2: 12/30", 13, I, "end") + cells(105, 110, 280, 24, 30, i => i < 12 ? G : W) +
      T(90, 176, "Gộp: ?/40", 13, O, "end") + R(105, 160, 280, 24, W, O, 2, "5 3") +
      T(210, 212, "Cộng số lần ngửa và số lần tung, không lấy trung bình", 12, G) +
      note("Ô xanh: lần ngửa"),
      "Đợt 1 có 6 lần ngửa trong 10 lần, đợt 2 có 12 lần ngửa trong 30 lần; gộp lại là 40 lần."),
    "v2-c9-review2:quiz": spec(
      title("12 lần thử, sự kiện xảy ra 0 lần") +
      Array.from({ length: 12 }, (_, i) => R(30 + i * 31, 100, 26, 34, W, I, 4) + T(43 + i * 31, 160, String(i + 1), 11)).join("") +
      T(210, 200, "Không ô nào có sự kiện xảy ra", 13, G) +
      note("Kết luận chỉ dựa trên 12 lần thử này"),
      "12 ô ứng với 12 lần thử, không lần nào sự kiện xảy ra."),
    "v2-c9-end:example:0": spec(
      title("25 bạn chọn cách đi học") +
      chart({ max: 12, step: 2, groups: [{ label: "Đi bộ", values: [9] }, { label: "Xe đạp", values: [10] }, { label: "Xe buýt", values: [6] }] }) +
      note("Tỉ lệ = số bạn : 25 × 100%"),
      "Biểu đồ cột: đi bộ 9, xe đạp 10, xe buýt 6 bạn."),
    "v2-c9-end:example:1": spec(
      title("Thử vòng quay 80 lần") +
      spinner(120, 132, 80, [{ v: 0.3, f: O, t: "đỏ" }, { v: 0.4, f: B, t: "" }, { v: 0.3, f: M, t: "" }]) +
      R(240, 80, 160, 104, M, G, 8) + T(320, 108, "Số lần thử: 80", 13) + T(320, 134, "Vào đỏ: 28 lần", 13, O) + T(320, 160, "Xác suất ≈ ?", 13, G) +
      note("Kết quả lần sau vẫn có thể là đỏ hoặc không"),
      "Vòng quay có vùng đỏ; 28 trong 80 lần thử kim vào vùng đỏ."),
    "v2-c9-end:quiz": spec(
      title("k lần xảy ra trong n lần thử") +
      Array.from({ length: 10 }, (_, i) => R(40 + i * 35, 80, 30, 34, i < 3 ? M : W, I, 4) + (i < 3 ? check(55 + i * 35, 98) : "")).join("") +
      T(210, 150, "Ví dụ: n = 10 lần thử, k = 3 lần xảy ra", 14, G) +
      T(210, 185, "k nhỏ nhất có thể là bao nhiêu? lớn nhất là bao nhiêu?", 13, O) +
      note("Số lần xảy ra không thể vượt quá số lần thử"),
      "Mười ô thử, có dấu tích ở những lần sự kiện xảy ra."),

    // Hoạt động thực hành và ôn tập
    "v2-activity-budget:example:0": spec(
      title("Ngân sách 300 000 đồng") +
      R(40, 100, 136, 60, P, O, 0) + T(108, 125, "Dụng cụ", 12) + T(108, 145, "120 000", 12) +
      R(176, 100, 68, 60, B, U, 0) + T(210, 125, "Đi lại", 12) + T(210, 145, "60 000", 12) +
      R(244, 100, 51, 60, M, G, 0) + T(269.5, 125, "Giải trí", 11) + T(269.5, 145, "45 000", 11) +
      R(295, 100, 85, 60, W, G, 0, "5 3") + T(337.5, 125, "Tiết kiệm", 12, G) + T(337.5, 145, "?", 14, G) +
      dim(40, 380, 82, "300 000 đồng = 100%") + dim(295, 380, 180, "? đồng = ?%", true, G) +
      note("Phần còn lại sau các khoản chi là tiết kiệm"),
      "Thanh ngân sách 300 000 đồng gồm dụng cụ, đi lại, giải trí và phần tiết kiệm chưa biết."),
    "v2-activity-budget:example:1": spec(
      title("Ngân sách tuần 2 000 000 đồng") +
      T(30, 80, "Ngân sách", 12, I, "start") + R(40, 88, 320, 30, M, G, 2) +
      T(30, 145, "Dự kiến", 12, I, "start") +
      R(40, 153, 224, 40, P, O, 0) + T(152, 171, "Thiết yếu", 12) + T(152, 187, "1 400 000", 12) +
      R(264, 153, 80, 40, B, U, 0) + T(304, 171, "Linh hoạt", 11) + T(304, 187, "500 000", 11) +
      R(344, 153, 32, 40, M, G, 0) + T(360, 211, "Tiết kiệm 200 000", 11, G, "end") +
      L(360, 80, 360, 200, O, 2, "5 3") + T(360, 72, "Mức tối đa", 11, O) +
      note("Phần vượt qua nét đứt cần cắt ở chi linh hoạt"),
      "Thanh dự kiến (thiết yếu, linh hoạt, tiết kiệm) dài hơn thanh ngân sách 2 000 000 đồng."),
    "v2-activity-budget:quiz": spec(
      title("Ngân sách 500 000 đồng") +
      R(50, 100, 224, 50, P, O, 0) + T(162, 130, "Đã chi 350 000", 13) +
      R(274, 100, 96, 50, W, G, 0, "5 3") + T(322, 130, "Còn lại", 13, G) +
      dim(50, 370, 82, "500 000 đồng = 100%") + dim(274, 370, 168, "?%", true, G) +
      note("So sánh phần còn lại với cả ngân sách"),
      "Thanh ngân sách 500 000 đồng, đã chi 350 000 đồng, phần còn lại chưa biết tỉ lệ."),
    "v2-activity-sports:example:0": spec(
      title("24 bạn chọn hoạt động") +
      chart({ max: 10, step: 2, groups: [{ label: "Bơi", values: [9] }, { label: "Cầu lông", values: [7] }, { label: "Bóng đá", values: [6] }, { label: "Khác", values: [2] }] }) +
      note("Tỉ lệ = số bạn : 24 × 100%"),
      "Biểu đồ cột: bơi 9, cầu lông 7, bóng đá 6, khác 2 bạn."),
    "v2-activity-sports:example:1": spec(
      title("Mời 30 bạn, 25 bạn trả lời") +
      people(40, 70, 10, 30, 24, i => i < 10 ? G : i < 25 ? B : S) +
      legendRow(290, 62, [[G, "Cầu lông: 10"], [B, "Lựa chọn khác"], [S, "Chưa trả lời: 5"]]) +
      T(210, 200, "Tỉ lệ cầu lông = 10 : ? × 100%", 14, O) +
      note("Không đoán thay câu trả lời của người chưa trả lời"),
      "30 hình người: 10 chọn cầu lông, 15 chọn khác, 5 bạn màu xám chưa trả lời."),
    "v2-activity-sports:quiz": spec(
      title("So sánh tỉ lệ chọn bơi") +
      R(35, 70, 160, 100, M, G, 10) + T(115, 100, "Nhóm 1", 15, G) + T(115, 128, "20 người", 13) + T(115, 152, "10 người chọn bơi", 12) +
      R(225, 70, 160, 100, B, U, 10) + T(305, 100, "Nhóm 2", 15, U) + T(305, 128, "30 người", 13) + T(305, 152, "12 người chọn bơi", 12) +
      T(210, 205, "Số người chọn / số người của nhóm", 13, O) +
      note("So sánh tỉ lệ, không chỉ so sánh số người"),
      "Nhóm 1 có 10 trong 20 người chọn bơi, nhóm 2 có 12 trong 30 người."),
    "v2-year-review:example:0": spec(
      title("24 bút và 36 vở chia thành phần quà") +
      Array.from({ length: 24 }, (_, i) => L(40 + (i % 12) * 14, 50 + Math.floor(i / 12) * 26, 40 + (i % 12) * 14, 70 + Math.floor(i / 12) * 26, O, 4)).join("") +
      T(220, 72, "24 bút", 13, O, "start") +
      Array.from({ length: 36 }, (_, i) => R(34 + (i % 12) * 14, 106 + Math.floor(i / 12) * 18, 10, 14, B, U, 1)).join("") +
      T(220, 136, "36 vở", 13, U, "start") +
      T(330, 104, "Số phần quà", 13, G) + T(330, 124, "nhiều nhất", 13, G) + T(330, 146, "= ƯCLN(24, 36)", 13, G) +
      T(80, 210, "Tặng 3/4", 13, I) + cells(130, 190, 220, 30, 4, 3) +
      note("Còn lại bao nhiêu phần trăm số phần quà?"),
      "24 bút và 36 vở chia đều thành nhiều phần quà nhất; thanh 4 phần, 3 phần được tặng."),
    "v2-year-review:quiz": spec(
      title("(−8) + 3 × 5 − 1/2 ÷ 1/4") +
      T(55, 110, "(−8)", 22) + T(100, 108, "+", 22) + T(155, 110, "3 × 5", 22) + T(210, 108, "−", 22) + T(300, 110, "1/2 ÷ 1/4", 22) +
      under(122, 188, 134, "① nhân") + under(250, 350, 134, "① chia") +
      T(210, 196, "② Cộng, trừ lần lượt từ trái sang phải", 14, U) +
      note("Nhân, chia trước; cộng, trừ sau"),
      "Biểu thức có cộng, trừ, nhân, chia với số nguyên và phân số.")
  });
})();
