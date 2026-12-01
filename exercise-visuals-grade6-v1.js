(() => {
  "use strict";
  const G = "#16766a", O = "#94520f", I = "#213c44", M = "#dceee3", B = "#e3edf7";
  const A = "#e4ac62", BL = "#829ebe", S = "#fbeedd", W = "#ffffff";

  const T = (x, y, v, size = 14, color = I, anchor = "middle") =>
    window.MathFormat.svgText(x, y, v, size, color, anchor);
  const est = (s, size) => String(s).length * size * 0.58;
  const nf = v => {
    const s = String(Math.abs(v));
    return (v < 0 ? "−" : "") + (s.length >= 4 ? s.replace(/\B(?=(\d{3})+(?!\d))/g, " ") : s);
  };
  const line = (x1, y1, x2, y2, c = G, w = 2, dash = "") =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const rect = (x, y, w, h, fill = M, stroke = G, rx = 6, dash = "") =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="2"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const circ = (x, y, r, fill = G, stroke = G) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
  const head = (x, y, ang, c = G) => {
    const p = d => `${(x - 9 * Math.cos(ang + d)).toFixed(1)},${(y - 9 * Math.sin(ang + d)).toFixed(1)}`;
    return `<polygon points="${x},${y} ${p(0.42)} ${p(-0.42)}" fill="${c}"/>`;
  };
  const arrow = (x1, y1, x2, y2, c = G, w = 2) =>
    line(x1, y1, x2, y2, c, w) + head(x2, y2, Math.atan2(y2 - y1, x2 - x1), c);
  // Arc from xa to xb above (h > 0) or below (h < 0) the axis at height y.
  const jump = (xa, xb, y, h, label = "", c = O, size = 12) => {
    const cy = y - 2 * h;
    return `<path d="M ${xa} ${y} Q ${(xa + xb) / 2} ${cy} ${xb} ${y}" fill="none" stroke="${c}" stroke-width="2"/>` +
      head(xb, y, Math.atan2(y - cy, xb - (xa + xb) / 2), c) +
      (label ? T((xa + xb) / 2, h > 0 ? y - h - 6 : y - h + 15, label, size, c) : "");
  };
  const chip = (cx, cy, label, { w, h = 32, fill = M, stroke = G, size = 15, color = I } = {}) => {
    const width = w || est(label, size) + 22;
    return rect(cx - width / 2, cy - h / 2, width, h, fill, stroke) + T(cx, cy + size * 0.36, label, size, color);
  };
  const title = s => T(210, 28, s, 15, G);
  const note = s => T(210, 247, s, 13, O);
  const brace = (x1, x2, y, label, down = true, c = O) => {
    const d = down ? 8 : -8;
    return `<path d="M ${x1} ${y} q 0 ${d} 8 ${d} H ${(x1 + x2) / 2 - 6} l 6 ${d} l 6 ${-d} H ${x2 - 8} q 8 0 8 ${-d}" fill="none" stroke="${c}" stroke-width="2"/>` +
      (label ? T((x1 + x2) / 2, down ? y + 2 * d + 14 : y + 2 * d - 6, label, 12, c) : "");
  };
  const frac = (cx, cy, num, den, size = 18, c = I) => {
    const w = Math.max(est(num, size), est(den, size)) + 8;
    return T(cx, cy - 7, num, size, c) + line(cx - w / 2, cy, cx + w / 2, cy, c, 2) + T(cx, cy + size + 3, den, size, c);
  };
  const spec = (body, caption) => ({ body, caption });

  function numberLine(min, max, { x0 = 40, x1 = 380, y = 150, step = 1, every = 1, size = 12, fmt = nf, labels = true, ly = 24 } = {}) {
    const X = v => x0 + (v - min) / (max - min) * (x1 - x0);
    let svg = arrow(x0 - 14, y, x1 + 20, y, I);
    for (let v = min; v <= max + 1e-9; v += step) {
      const major = Math.abs(((v - min) / every) - Math.round((v - min) / every)) < 1e-9;
      svg += line(X(v), y - (major ? 7 : 4), X(v), y + (major ? 7 : 4), I, major ? 2 : 1.5);
      if (labels && major) svg += T(X(v), y + ly, fmt(v), size);
    }
    return { svg, X };
  }
  const dot = (x, y, fill = G) => circ(x, y, 6, fill, fill);
  const open = (x, y, c = O) => circ(x, y, 6, W, c);

  function setOval(cx, cy, rx, ry, name, items, size = 16) {
    const cols = Math.min(items.length, Math.max(2, Math.ceil(Math.sqrt(items.length * 2.2))));
    const rows = Math.ceil(items.length / cols);
    const dx = rx * 1.35 / cols, dy = Math.min(32, ry * 1.2 / rows);
    let svg = `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${M}" stroke="${G}" stroke-width="2"/>` +
      T(cx - rx + 4, cy - ry + 6, name, 18, G);
    items.forEach((v, k) => {
      const r = Math.floor(k / cols), c = k % cols;
      const inRow = Math.min(cols, items.length - r * cols);
      svg += T(cx + (c - (inRow - 1) / 2) * dx, cy + (r - (rows - 1) / 2) * dy + size * 0.36, v, size);
    });
    return svg;
  }

  function ladder(rows, notes = [], { y0 = 62, gap = 42, size = 17 } = {}) {
    let svg = "";
    rows.forEach((r, k) => {
      const y = y0 + k * gap;
      const last = k === rows.length - 1;
      if (last) svg += chip(210, y - 6, r, { fill: S, stroke: O, size });
      else svg += T(210, y, r, size, k === 0 ? G : I);
      if (!last) {
        svg += arrow(210, y + 8, 210, y + gap - 24, BL, 2);
        if (notes[k]) svg += T(224, y + gap / 2 - 2, notes[k], 12, O, "start");
      }
    });
    return svg;
  }

  function divLadder(pairs, x = 130, y0 = 62, gap = 30) {
    let svg = line(x, y0 - 20, x, y0 + (pairs.length - 1) * gap + 8, G, 2);
    pairs.forEach(([n, p], k) => {
      const y = y0 + k * gap;
      svg += T(x - 12, y, nf(n), 17, I, "end");
      if (p) svg += T(x + 12, y, String(p), 17, O, "start");
    });
    return svg;
  }

  function table(x, y, widths, h, rows, { headFill = B, size = 13, fills = {} } = {}) {
    let svg = "";
    rows.forEach((row, r) => {
      let cx = x;
      row.forEach((cell, c) => {
        const fill = fills[`${r},${c}`] || (r === 0 ? headFill : W);
        svg += `<rect x="${cx}" y="${y + r * h}" width="${widths[c]}" height="${h}" fill="${fill}" stroke="${G}" stroke-width="1.5"/>`;
        if (cell !== "") svg += T(cx + widths[c] / 2, y + r * h + h / 2 + size * 0.36, cell, size, r === 0 ? G : I);
        cx += widths[c];
      });
    });
    return svg;
  }

  function digitBoxes(cx, y, digits, { hi = [], size = 22, w = 42 } = {}) {
    const x0 = cx - digits.length * w / 2;
    return digits.map((d, k) =>
      rect(x0 + k * w, y, w - 4, 46, hi.includes(k) ? A : M, hi.includes(k) ? O : G, 6) +
      T(x0 + k * w + (w - 4) / 2, y + 31, d, size)).join("");
  }

  function placeValue(digits, values, hi) {
    const heads = ["Chục nghìn", "Nghìn", "Trăm", "Chục", "Đơn vị"];
    const fills = {};
    [1, 2].forEach(r => { fills[`${r},${hi}`] = r === 1 ? A : S; });
    fills[`0,${hi}`] = A;
    return table(15, 50, [86, 72, 72, 72, 88], 40, [heads, digits, values], { fills, size: 14 });
  }

  function chipRow(items, y, { gap = 10, size = 17 } = {}) {
    const widths = items.map(it => it.op ? est(it.t, size) + 6 : est(it.t, size) + 24);
    const total = widths.reduce((a, b) => a + b, 0) + gap * (items.length - 1);
    let x = 210 - total / 2, svg = "";
    items.forEach((it, k) => {
      const cx = x + widths[k] / 2;
      if (it.op) svg += T(cx, y + size * 0.36, it.t, size + 2, I);
      else svg += chip(cx, y, it.t, { w: widths[k], fill: it.fill || M, stroke: it.stroke || G, size, h: 36 });
      if (it.label) svg += line(cx, y + 20, cx, y + 34, O, 1.5) + T(cx, y + 50, it.label, 12, O);
      if (it.top) svg += T(cx, y - 26, it.top, 13, G);
      x += widths[k] + gap;
    });
    return svg;
  }

  function bag(x, y, label, fill = M) {
    return `<path d="M ${x - 18} ${y - 12} Q ${x - 24} ${y + 20} ${x} ${y + 22} Q ${x + 24} ${y + 20} ${x + 18} ${y - 12} Z" fill="${fill}" stroke="${G}" stroke-width="2"/>` +
      line(x - 10, y - 16, x + 10, y - 16, O, 3) + T(x, y + 10, label, 13);
  }

  function grid(x, y, cols, rows, cell, fill, stroke = G) {
    let s = "";
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        s += `<rect x="${x + c * cell}" y="${y + r * cell}" width="${cell - 2}" height="${cell - 2}" rx="2" fill="${fill}" stroke="${stroke}" stroke-width="1"/>`;
      }
    }
    return s;
  }

  function calculator(x, y, l1, l2) {
    let s = rect(x, y, 150, 190, "#eef2f0", I, 14) + rect(x + 12, y + 14, 126, 52, "#cfe3d4", G, 4) +
      T(x + 132, y + 34, l1, 13, I, "end") + T(x + 132, y + 57, l2, 15, I, "end");
    const keys = ["7", "8", "9", "÷", "4", "5", "6", "×", "1", "2", "3", "−", "0", ",", "=", "+"];
    keys.forEach((k, n) => {
      const kx = x + 14 + (n % 4) * 31, ky = y + 78 + Math.floor(n / 4) * 26;
      s += rect(kx, ky, 26, 21, k === "=" ? A : W, BL, 4) + T(kx + 13, ky + 15, k, 12);
    });
    return s;
  }

  function digitSumCard(digs, hiIdx, sumText, lo, hi, tag) {
    const nl = numberLine(lo, hi, { x0: 60, x1: 360, y: 196 });
    let s = digitBoxes(210, 40, digs, { hi: [hiIdx] }) +
      T(210, 114, sumText, 16, G) + T(210, 140, tag, 13, O) + nl.svg +
      brace(nl.X(lo), nl.X(hi), 182, "", false, BL) + T(210, 157, "các giá trị có thể của 9 + a", 12, BL);
    for (let k = lo; k <= hi; k++) s += circ(nl.X(k), 196, 4, BL, BL);
    return s;
  }

  const v = {};

  // Bài 1. Tập hợp
  v["v1-b1:example:0"] = (() => {
    const nl = numberLine(0, 8, { x0: 50, x1: 370, y: 200 });
    let s = setOval(150, 100, 115, 52, "A", ["0", "1", "2", "3", "4", "5"], 18);
    s += chip(335, 78, "4", { fill: A, stroke: O }) + T(335, 112, "∈ A hay ∉ A?", 12, O);
    s += chip(335, 150, "6", { fill: S, stroke: O });
    s += nl.svg;
    for (let k = 0; k <= 5; k++) s += dot(nl.X(k), 200);
    return spec(title("A = {x ∈ ℕ | x < 6}") + s + open(nl.X(6), 200),
      "Các số tự nhiên nhỏ hơn 6 là các chấm xanh nằm bên trái vạch 6. Hãy xem 4 và 6 có nằm trong tập A không.");
  })();

  v["v1-b1:example:1"] = (() => {
    const nl = numberLine(2, 12, { x0: 45, x1: 375, y: 175 });
    let s = nl.svg + open(nl.X(3), 175) + open(nl.X(11), 175);
    [4, 6, 8, 10].forEach(k => { s += dot(nl.X(k), 175); });
    s += line(nl.X(3), 140, nl.X(11), 140, O, 2, "5 4") + T(210, 132, "3 < x < 11, x chẵn", 13, O);
    s += rect(25, 48, 175, 58, M, G) + T(112, 70, "Cách 1: liệt kê", 13, G) + T(112, 94, "B = {?}", 15);
    s += rect(220, 48, 175, 58, B, BL) + T(307, 70, "Cách 2: tính chất", 13, G) + T(307, 94, "B = {x ∈ ℕ | …}", 14);
    return spec(title("Tập hợp B viết theo hai cách") + s,
      "Hai vòng tròn rỗng là 3 và 11 (không lấy). Các chấm xanh là số chẵn nằm giữa chúng.");
  })();

  v["v1-b1:quiz"] = spec(
    title("Tập hợp C = {1; 3; 5; 7}") + setOval(160, 132, 125, 70, "C", ["1", "3", "5", "7"], 22) +
    T(340, 110, "Mỗi số trong", 13, O) + T(340, 128, "đáp án có nằm", 13, O) + T(340, 146, "trong C không?", 13, O),
    "Phần tử thuộc C là các số nằm bên trong vòng. Kiểm tra từng số 2, 3, 5, 7 trong các đáp án.");

  // Bài 2. Cách ghi số tự nhiên
  v["v1-b2:example:0"] = spec(
    title("Số 58 306 trong bảng hàng") +
    placeValue(["5", "8", "3", "0", "6"], ["50 000", "?", "300", "0", "6"], 1) +
    T(210, 200, "58 306 = 50 000 + ? + 300 + 6", 16, G) + note("Chữ số 8 đứng ở hàng nào?"),
    "Mỗi chữ số có giá trị theo hàng nó đứng. Ô cam là chữ số 8 cần tìm giá trị.");

  v["v1-b2:example:1"] = spec(
    title("Số La Mã: I = 1, V = 5, X = 10") +
    chip(80, 70, "I = 1") + chip(160, 70, "V = 5") + chip(240, 70, "X = 10") + chip(330, 70, "IV = 4", { fill: S, stroke: O }) +
    T(30, 128, "24 = 20 + 4", 16, I, "start") + chip(220, 123, "XX", { w: 60 }) + T(260, 129, "+", 18) + chip(300, 123, "?", { w: 50, fill: S, stroke: O }) +
    T(30, 190, "XXIX =", 16, I, "start") + chip(150, 185, "X", { w: 40 }) + chip(195, 185, "X", { w: 40 }) + chip(258, 185, "IX", { w: 56, fill: A, stroke: O }) +
    T(150, 222, "10", 13, O) + T(195, 222, "10", 13, O) + T(258, 222, "10 − 1", 13, O) + T(330, 190, "= ?", 18, G),
    "Tách số thành hàng chục và hàng đơn vị rồi ghép kí hiệu La Mã. Chữ I đứng trước X nghĩa là bớt 1.");

  v["v1-b2:quiz"] = spec(
    title("Số 16 205 trong bảng hàng") +
    placeValue(["1", "6", "2", "0", "5"], ["", "?", "", "", ""], 1) +
    note("Chữ số 6 đứng ở hàng nào thì có giá trị bao nhiêu?"),
    "Đặt từng chữ số của 16 205 vào đúng hàng; cột cam chứa chữ số 6.");

  // Bài 3. Thứ tự trong tập hợp số tự nhiên
  v["v1-b3:example:0"] = (() => {
    const nl = numberLine(6800, 8000, { x0: 40, x1: 380, y: 170, step: 100, every: 200, size: 11 });
    let s = nl.svg;
    [[6999, 70, "6 999"], [7090, 115, "7 090"], [7900, 80, "7 900"]].forEach(([n, y, l]) => {
      s += line(nl.X(n), y + 8, nl.X(n), 164, O, 1.5, "3 3") + dot(nl.X(n), 170, O) + chip(nl.X(n), y - 8, l, { size: 14, fill: S, stroke: O, h: 28 });
    });
    return spec(title("Đặt ba số lên tia số") + s + note("? < ? < ?"),
      "Trên tia số, số nằm bên trái nhỏ hơn. Ba số được đặt theo đúng vị trí giữa 6 800 và 8 000.");
  })();

  v["v1-b3:example:1"] = (() => {
    const nl = numberLine(10, 18, { x0: 45, x1: 375, y: 160, ly: -16 });
    let s = nl.svg + open(nl.X(12), 160) + open(nl.X(16), 160);
    [13, 14, 15].forEach(k => { s += dot(nl.X(k), 160) + T(nl.X(k), 122, "x", 14, G); });
    s += jump(nl.X(15), nl.X(16), 160, -30, "+1", O);
    s += line(nl.X(12), 95, nl.X(16), 95, O, 2, "5 4") + T(210, 86, "12 < x < 16", 14, O);
    return spec(title("Các số x nằm giữa 12 và 16") + s + note("Số liền sau của số lớn nhất là ?"),
      "Vòng rỗng 12 và 16 không được lấy. Mũi tên +1 đi từ số lớn nhất tới số liền sau của nó.");
  })();

  v["v1-b3:quiz"] = (() => {
    const nl = numberLine(0, 8, { x0: 50, x1: 370, y: 160 });
    let s = nl.svg;
    [5, 4, 3].forEach(k => { s += jump(nl.X(k), nl.X(k - 1), 160, 28, "−1"); });
    return spec(title("Số liền trước của a là a − 1") + s +
      T(210, 80, "Lùi 1 bước trên tia số để được số liền trước", 13, G) + note("Số tự nhiên nào không lùi được thêm bước nào?"),
      "Mỗi mũi tên lùi 1 đơn vị đến số liền trước. Tia số tự nhiên bắt đầu ở vạch đầu tiên.");
  })();

  // Bài 4. Phép cộng và phép trừ
  v["v1-b4:example:0"] = spec(
    title("168 + 57 + 32") +
    chip(100, 70, "168") + chip(210, 70, "57", { fill: B, stroke: BL }) + chip(320, 70, "32") +
    `<path d="M 100 88 Q 210 160 320 88" fill="none" stroke="${O}" stroke-width="2"/>` +
    chip(210, 142, "168 + 32 = 200", { fill: S, stroke: O }) +
    T(210, 200, "200 + 57 = ?", 17, G) + note("Nhóm hai số có tổng tròn trăm trước"),
    "Đổi chỗ và nhóm 168 với 32 cho được số tròn trăm, rồi cộng thêm 57.");

  v["v1-b4:example:1"] = (() => {
    const w87 = 340 * 87 / 245;
    return spec(title("Bài toán tìm phần còn lại") +
      brace(40, 380, 80, "", false) + T(210, 62, "Có tất cả 245 quyển", 14, G) +
      rect(40, 90, w87, 46, A, O, 4) + T(40 + w87 / 2, 119, "Đã phát 87", 14) +
      rect(40 + w87, 90, 340 - w87, 46, M, G, 4) + T(40 + w87 + (340 - w87) / 2, 119, "Còn lại ?", 14) +
      T(210, 185, "245 − 87 = ?", 17, G) + note("Thử lại: số còn lại + 87 = 245"),
      "Cả thanh là 245 quyển; phần cam đã phát đi, phần xanh là số vở còn lại cần tìm.");
  })();

  v["v1-b4:quiz"] = (() => {
    const w38 = 340 * 38 / 90;
    return spec(title("x + 38 = 90") +
      brace(40, 380, 80, "", false) + T(210, 62, "Tổng: 90", 14, G) +
      rect(40, 90, 340 - w38, 46, M, G, 4) + T(40 + (340 - w38) / 2, 119, "x = ?", 15) +
      rect(380 - w38, 90, w38, 46, A, O, 4) + T(380 - w38 / 2, 119, "38", 15) +
      note("Số hạng chưa biết = tổng − số hạng đã biết"),
      "Thanh dài 90 gồm hai phần: phần đã biết 38 và phần x chưa biết.");
  })();

  // Bài 5. Phép nhân và phép chia
  v["v1-b5:example:0"] = (() => {
    let s = rect(50, 70, 324, 100, M, G, 2);
    for (let k = 1; k < 9; k++) s += line(50 + k * 36, 70, 50 + k * 36, 170, G, 1.5, "4 3");
    for (let k = 0; k < 9; k++) s += T(68 + k * 36, 125, "100", 12, O) + T(68 + k * 36, 62, "4", 12, G);
    s += T(35, 125, "25", 15) + T(212, 194, "36 = 4 × 9 (chín cột, mỗi cột rộng 4)", 13, G);
    return spec(title("25 × 36 = 25 × 4 × 9") + s + note("25 × 36 = 100 × 9 = ?"),
      "Hình chữ nhật 25 × 36 được chia thành 9 cột 25 × 4; mỗi cột có diện tích 100.");
  })();

  v["v1-b5:example:1"] = (() => {
    let s = "";
    [60, 115, 170, 225].forEach(x => { s += bag(x, 95, "12"); });
    s += T(275, 102, "…", 22) + bag(325, 95, "12") + circ(385, 100, 5, A, O) + T(385, 82, "dư", 12, O);
    s += brace(38, 348, 128, "Có ? túi đầy, mỗi túi 12 hạt", true);
    return spec(title("157 hạt cườm, mỗi túi 12 hạt") + s +
      T(210, 200, "157 = 12 × ? + ?", 18, G) + note("Số dư phải nhỏ hơn 12"),
      "Chia 157 hạt vào các túi 12 hạt: số túi đầy là thương, số hạt lẻ còn lại là số dư.");
  })();

  v["v1-b5:quiz"] = (() => {
    let s = "";
    [0, 1, 2].forEach(g => {
      const x0 = 40 + g * 92;
      s += rect(x0, 60, 80, 54, M, G, 8);
      for (let k = 0; k < 7; k++) s += circ(x0 + 14 + (k % 4) * 17, 75 + Math.floor(k / 4) * 22, 5, G, G);
    });
    s += T(325, 94, "…", 24) + rect(352, 60, 42, 54, S, O, 8, "4 3") + T(373, 93, "?", 16, O);
    s += T(170, 140, "mỗi nhóm 7", 12, G) + T(373, 140, "dư", 12, O);
    return spec(title("Chia 94 cho 7") + s + T(210, 188, "94 = 7 × ? + ?", 18, G) +
      note("Số dư nhỏ hơn số chia 7"),
      "Xếp 94 vật thành các nhóm 7: số nhóm là thương, số vật lẻ là số dư.");
  })();

  // Luyện tập chung chương I (1)
  v["v1-c1-practice1:example:0"] = (() => {
    const nl = numberLine(7, 17, { x0: 45, x1: 375, y: 170 });
    let s = nl.svg + dot(nl.X(8), 170, O) + open(nl.X(16), 170);
    [9, 11, 13, 15].forEach(k => { s += dot(nl.X(k), 170); });
    s += jump(nl.X(9), nl.X(15), 170, 70, "9 + 15 = 24", G, 12);
    s += jump(nl.X(11), nl.X(13), 170, 32, "11 + 13", G, 12);
    return spec(title("A: số lẻ, 8 ≤ x < 16") + s + note("Tổng các phần tử = ?"),
      "Chấm cam 8 được lấy nhưng là số chẵn; vòng rỗng 16 không được lấy. Ghép đầu – cuối để cộng nhanh.");
  })();

  v["v1-c1-practice1:example:1"] = (() => {
    let s = "";
    [40, 90, 140].forEach(x => { s += rect(x, 55, 42, 42, M, G, 4) + T(x + 21, 82, "24", 14); });
    s += T(115, 118, "3 hộp", 12, G) + arrow(190, 76, 225, 76, O) + T(207, 66, "− 17", 12, O);
    s += chip(280, 76, "? bút", { fill: B, stroke: BL }) + T(280, 118, "còn lại", 12, G);
    s += arrow(280, 132, 280, 152, O) + T(320, 146, "chia 5 túi", 12, O);
    [110, 160, 210, 260, 310].forEach(x => { s += bag(x, 185, "?"); });
    return spec(title("3 hộp × 24 bút, lấy 17, chia 5 túi") + s + note("Mỗi túi có bao nhiêu bút?"),
      "Đi theo thứ tự: tính tổng số bút, bớt 17 bút, rồi chia đều phần còn lại vào 5 túi.");
  })();

  v["v1-c1-practice1:quiz"] = (() => {
    let s = "";
    for (let k = 0; k < 6; k++) s += rect(20 + k * 46, 60, 40, 56, M, G, 5) + T(40 + k * 46, 94, "8", 16);
    s += T(155, 138, "6 gói, mỗi gói 8 thẻ", 13, G);
    s += chip(355, 88, "dùng 13", { fill: S, stroke: O }) + line(325, 102, 385, 74, O, 2);
    return spec(title("Còn lại bao nhiêu thẻ?") + s + T(210, 190, "Còn lại = (số thẻ ban đầu) − 13 = ?", 15, G) +
      note("Tính số thẻ ban đầu trước"),
      "Có 6 gói giống nhau, mỗi gói 8 thẻ; sau đó dùng mất 13 thẻ.");
  })();

  // Bài 6. Lũy thừa
  v["v1-b6:example:0"] = spec(
    title("3 × 3 × 3 × 3") +
    T(210, 72, "3 × 3 × 3 × 3", 22) + brace(150, 270, 82, "4 thừa số 3 → 3⁴", true) +
    chip(60, 175, "3") + arrow(80, 175, 115, 175, O) + T(97, 165, "×3", 12, O) +
    chip(140, 175, "9") + arrow(160, 175, 195, 175, O) + T(177, 165, "×3", 12, O) +
    chip(225, 175, "27") + arrow(250, 175, 285, 175, O) + T(267, 165, "×3", 12, O) +
    chip(320, 175, "?", { fill: S, stroke: O }) + note("3⁴ = ?"),
    "Đếm số thừa số bằng nhau để viết số mũ, rồi nhân dần từng lần với 3.");

  v["v1-b6:example:1"] = (() => {
    let s = "";
    for (let k = 0; k < 8; k++) {
      const x = 60 + k * 43;
      s += circ(x, 100, 17, k < 5 ? M : B, k < 5 ? G : BL) + T(x, 106, "2", 16);
      if (k < 6) s += line(x - 13, 113, x + 13, 87, O, 2);
    }
    s += brace(43, 249, 70, "2⁵", false) + brace(249, 377, 70, "2³", false, BL);
    s += brace(43, 292, 128, "÷ 2⁶ : bỏ đi 6 thừa số 2", true);
    return spec(title("2⁵ × 2³ ÷ 2⁶") + s + T(210, 210, "Còn lại các thừa số 2 chưa gạch → ?", 15, G) +
      note("Nhân cùng cơ số: cộng số mũ; chia: trừ số mũ"),
      "Viết 8 thừa số 2 của 2⁵ × 2³, gạch đi 6 thừa số khi chia cho 2⁶.");
  })();

  v["v1-b6:quiz"] = spec(
    title("5³ ÷ 5³") +
    chip(110, 100, "5 × 5 × 5", { w: 130 }) + T(210, 106, "÷", 24) + chip(310, 100, "5 × 5 × 5", { w: 130 }) +
    T(110, 140, "5³", 14, G) + T(310, 140, "5³", 14, G) +
    T(210, 190, "Một số khác 0 chia cho chính nó bằng ?", 15, G) + note("So sánh số bị chia và số chia"),
    "Số bị chia và số chia đều là 5³ = 5 × 5 × 5.");

  // Bài 7. Thứ tự thực hiện các phép tính
  v["v1-b7:example:0"] = spec(
    title("Thứ tự: lũy thừa → nhân, chia → cộng, trừ") +
    ladder(["72 ÷ 3² + 4 × 5", "72 ÷ 9 + 4 × 5", "8 + 20", "?"], ["① lũy thừa", "② nhân, chia", "③ cộng"], { y0: 70, gap: 50 }),
    "Mỗi mũi tên là một bước tính theo đúng thứ tự thực hiện phép tính.");

  v["v1-b7:example:1"] = spec(
    title("Ngoặc ( ) → ngoặc [ ] → nhân → trừ") +
    ladder(["150 − 2 × [18 + (15 − 9)]", "150 − 2 × [18 + 6]", "150 − 2 × 24", "150 − 48", "?"],
      ["① ngoặc tròn", "② ngoặc vuông", "③ nhân", "④ trừ"], { y0: 62, gap: 44 }),
    "Tính từ ngoặc trong ra ngoặc ngoài, sau đó nhân trước, trừ sau.");

  v["v1-b7:quiz"] = spec(
    title("48 ÷ 6 × 2") +
    chipRow([{ t: "48", label: "" }, { t: "÷", op: true }, { t: "6" }, { t: "×", op: true }, { t: "2" }], 100) +
    arrow(110, 150, 310, 150, O) + T(210, 175, "chỉ có nhân, chia: làm lần lượt từ trái sang phải", 13, O) +
    note("48 ÷ 6 × 2 = ?"),
    "Biểu thức chỉ có phép nhân và chia nên thực hiện theo chiều mũi tên, từ trái sang phải.");

  // Luyện tập chung (2)
  v["v1-c1-practice2:example:0"] = spec(
    title("Lũy thừa, ngoặc → chia, nhân → cộng") +
    ladder(["4² + 60 ÷ (9 − 4) × 2", "16 + 60 ÷ 5 × 2", "16 + 12 × 2", "16 + 24", "?"],
      ["① lũy thừa và ngoặc", "② chia trước (trái sang phải)", "③ nhân", "④ cộng"], { y0: 62, gap: 44 }),
    "Phép chia đứng trước phép nhân nên làm chia trước, đi từ trái sang phải.");

  v["v1-c1-practice2:example:1"] = (() => {
    let s = brace(40, 380, 80, "", false) + T(210, 62, "2⁵ + 10 = 32 + 10 = 42", 14, G);
    for (let k = 0; k < 3; k++) {
      const x = 40 + k * 113.3;
      s += rect(x, 90, 113.3, 44, k === 0 ? A : M, k === 0 ? O : G, 3) + T(x + 56.6, 118, "x + 4", 15);
    }
    s += rect(40, 160, 85, 34, S, O, 3) + T(82, 182, "x = ?", 14) + rect(125, 160, 28, 34, B, BL, 3) + T(139, 182, "4", 14);
    s += line(40, 136, 40, 158, O, 1.5, "3 3") + line(153, 136, 153, 158, O, 1.5, "3 3");
    return spec(title("3 × (x + 4) = 2⁵ + 10") + s + T(290, 182, "một phần = 42 ÷ 3", 14, G) +
      note("Tìm một phần, rồi bớt 4 để được x"),
      "Thanh dài 42 gồm 3 phần bằng nhau, mỗi phần là x + 4.");
  })();

  v["v1-c1-practice2:quiz"] = spec(
    title("2³ + 3 × (7 − 5)") +
    chipRow([{ t: "2³", label: "lũy thừa" }, { t: "+", op: true }, { t: "3" }, { t: "×", op: true }, { t: "(7 − 5)", label: "ngoặc" }], 100) +
    T(210, 190, "Thứ tự: ngoặc, lũy thừa → nhân → cộng", 14, G) + note("Kết quả = ?"),
    "Mỗi phần được đánh dấu loại phép tính; thực hiện theo thứ tự ưu tiên.");

  // Ôn tập chương I
  v["v1-c1-review:example:0"] = (() => {
    const nl = numberLine(18, 26, { x0: 45, x1: 375, y: 160 });
    let s = nl.svg + open(nl.X(25), 160);
    [20, 21, 22, 23, 24].forEach(k => { s += dot(nl.X(k), 160); });
    s += chip(nl.X(20), 95, "nhỏ nhất", { size: 12, h: 26, fill: S, stroke: O }) + line(nl.X(20), 108, nl.X(20), 150, O, 1.5, "3 3");
    s += chip(nl.X(24), 95, "lớn nhất", { size: 12, h: 26, fill: S, stroke: O }) + line(nl.X(24), 108, nl.X(24), 150, O, 1.5, "3 3");
    return spec(title("A = {x ∈ ℕ | 20 ≤ x < 25}") + s + note("Phần tử nhỏ nhất + phần tử lớn nhất = ?"),
      "Chấm đặc 20 được lấy, vòng rỗng 25 không được lấy; các chấm xanh là phần tử của A.");
  })();

  v["v1-c1-review:example:1"] = spec(
    title("Hóa đơn mua đồ") +
    table(30, 48, [100, 80, 90, 90], 34, [
      ["Món", "Số lượng", "Đơn giá", "Thành tiền"],
      ["Tập giấy", "8", "12 000 đ", "?"],
      ["Bút", "3", "7 000 đ", "?"],
      ["Tổng", "", "", "?"]
    ], { fills: { "3,3": S } }) +
    chip(140, 205, "Đưa 150 000 đ", { fill: B, stroke: BL }) + arrow(215, 205, 250, 205, O) +
    chip(310, 205, "Thối lại ?", { fill: S, stroke: O }),
    "Tính tiền từng món, cộng lại thành tổng, rồi lấy số tiền đưa trừ tổng.");

  v["v1-c1-review:quiz"] = spec(
    title("100 − (4² + 6 × 7)") +
    chipRow([{ t: "100" }, { t: "−", op: true }, { t: "( 4² + 6 × 7 )", fill: S, stroke: O, label: "tính trong ngoặc trước" }], 100) +
    T(210, 192, "Trong ngoặc: lũy thừa → nhân → cộng", 14, G) + note("Kết quả = ?"),
    "Phần trong ngoặc được tính trước; bên trong cũng theo thứ tự lũy thừa, nhân, cộng.");

  // Bài 8. Quan hệ chia hết
  v["v1-b8:example:0"] = (() => {
    const u = 340 / 210;
    let s = "";
    for (let k = 0; k < 30; k++) {
      const first = k < 12;
      s += `<rect x="${40 + k * 7 * u}" y="95" width="${7 * u}" height="40" fill="${first ? M : B}" stroke="${first ? G : BL}" stroke-width="1.5"/>`;
    }
    s += brace(40, 40 + 84 * u, 88, "84 = 7 × 12", false) + brace(40 + 84 * u, 380, 88, "126 = 7 × 18", false, BL);
    s += T(210, 160, "mỗi ô là 7 đơn vị", 12, O);
    return spec(title("84 + 126 có chia hết cho 7?") + s + T(210, 200, "84 + 126 = 7 × (12 + 18) → ?", 16, G) +
      note("Cả hai số hạng đều chia hết cho 7"),
      "Cả hai thanh đều chia được thành các ô 7 đơn vị, nên cả tổng cũng xếp vừa các ô 7.");
  })();

  v["v1-b8:example:1"] = (() => {
    const nl = numberLine(0, 30, { x0: 45, x1: 375, y: 190, every: 5 });
    let s = T(210, 60, "Ước của 18: tìm các cặp nhân bằng 18", 14, G) +
      chip(110, 92, "1 × 18") + chip(210, 92, "2 × 9") + chip(310, 92, "3 × 6");
    s += nl.svg;
    for (let k = 0; k < 30; k += 6) s += jump(nl.X(k), nl.X(k + 6), 190, 18, "+6", O, 11);
    for (let k = 0; k <= 24; k += 6) s += dot(nl.X(k), 190);
    s += line(nl.X(25), 140, nl.X(25), 200, "#b3261e", 2, "5 4") + T(nl.X(25), 134, "< 25", 12, "#b3261e");
    return spec(title("Ước của 18 và bội của 6") + s,
      "Trên: các cặp thừa số cho ước của 18. Dưới: nhảy từng bước 6 từ 0, dừng trước vạch 25.");
  })();

  v["v1-b8:quiz"] = (() => {
    let s = "";
    const group = (x, c) => {
      let g = rect(x, 70, 40, 40, c === G ? M : B, c, 6);
      for (let k = 0; k < 4; k++) g += circ(x + 12 + (k % 2) * 16, 82 + Math.floor(k / 2) * 16, 5, c, c);
      return g;
    };
    [40, 88, 136].forEach(x => { s += group(x, G); });
    [250, 298].forEach(x => { s += group(x, BL); });
    s += T(110, 132, "a chia hết cho 4", 12, G) + T(294, 132, "b chia hết cho 4", 12, BL) + T(215, 96, "+", 22);
    s += T(210, 175, "Nếu cả a và b chia hết cho 4 thì a + b chia hết cho 4", 13, G);
    return spec(title("Tổng nào chắc chắn chia hết cho 4?") + s +
      note("Kiểm tra từng số hạng trong mỗi tổng"),
      "Mỗi nhóm có 4 chấm. Khi hai số hạng đều xếp đủ nhóm 4 thì cả tổng cũng xếp đủ.");
  })();

  // Bài 9. Dấu hiệu chia hết
  v["v1-b9:example:0"] = spec(
    title("Số 4 230") + digitBoxes(210, 44, ["4", "2", "3", "0"], { hi: [3] }) +
    rect(25, 118, 175, 80, S, O) + T(112, 142, "Chữ số tận cùng: 0", 13, O) + T(112, 168, "chia hết cho 2? cho 5?", 13) +
    rect(220, 118, 175, 80, M, G) + T(307, 142, "Tổng chữ số:", 13, G) + T(307, 168, "4 + 2 + 3 + 0 = ?", 13) +
    T(307, 188, "chia hết cho 3? cho 9?", 12) + note("Dùng dấu hiệu chia hết, không cần chia"),
    "Chữ số tận cùng quyết định chia hết cho 2 và 5; tổng các chữ số quyết định chia hết cho 3 và 9.");

  v["v1-b9:example:1"] = spec(
    title("Tìm a để 7a2 chia hết cho 2 và 9") +
    digitSumCard(["7", "a", "2"], 1, "7 + a + 2 = 9 + a (a từ 0 đến 9)", 9, 18, "Tận cùng là 2 → luôn chia hết cho 2") +
    note("9 + a là bội của 9 → a = ?"),
    "Tổng chữ số 9 + a chỉ nằm trong đoạn từ 9 đến 18 trên tia số; tìm các bội của 9 trong đoạn ấy.");

  v["v1-b9:quiz"] = spec(
    title("Chia hết cho 3 nhưng không chia hết cho 9") +
    rect(30, 52, 170, 60, M, G) + T(115, 76, "Chia hết cho 3:", 13, G) + T(115, 98, "tổng chữ số chia hết cho 3", 12) +
    rect(220, 52, 170, 60, B, BL) + T(305, 76, "Chia hết cho 9:", 13, G) + T(305, 98, "tổng chữ số chia hết cho 9", 12) +
    chip(75, 160, "729") + chip(165, 160, "414") + chip(255, 160, "432") + chip(345, 160, "123") +
    note("Tính tổng các chữ số của từng số"),
    "Hai dấu hiệu được dùng để kiểm tra lần lượt bốn số trong đáp án.");

  // Bài 10. Số nguyên tố
  v["v1-b10:example:0"] = (() => {
    let s = T(30, 62, "29 chấm: thử xếp thành hình chữ nhật (nhiều hàng)?", 13, G, "start");
    for (let k = 0; k < 29; k++) s += circ(42 + k * 11.8, 82, 4, A, O);
    s += T(30, 120, "39 chấm: xếp được 3 hàng × 13 cột", 13, G, "start");
    for (let r = 0; r < 3; r++) for (let c = 0; c < 13; c++) s += circ(100 + c * 18, 142 + r * 18, 5, G, G);
    return spec(title("29 và 39: số nguyên tố hay hợp số?") + s +
      note("Số chỉ có ước 1 và chính nó là số nguyên tố"),
      "29 chấm chỉ xếp được một hàng; 39 chấm xếp được hình chữ nhật 3 × 13 nên 39 có thêm ước 3.");
  })();

  v["v1-b10:example:1"] = spec(
    title("Chia liên tiếp cho số nguyên tố") +
    divLadder([[180, 2], [90, 2], [45, 3], [15, 3], [5, 5], [1]], 140, 66, 30) +
    rect(220, 90, 175, 90, M, G) + T(307, 120, "Gom các thừa số", 13, G) + T(307, 150, "180 = 2 × 2 × 3 × 3 × 5", 13) + T(307, 170, "= ?", 15) +
    note("Chia đến khi thương bằng 1"),
    "Cột phải là các số nguyên tố dùng để chia; cột trái là thương sau mỗi lần chia.");


  v["v1-b10:quiz"] = spec(
    title("Thử chia cho các số nguyên tố nhỏ") +
    table(45, 50, [70, 66, 66, 66, 66], 32, [
      ["Số", "chia 2", "chia 3", "chia 5", "chia 7"],
      ["1", "?", "?", "?", "?"], ["21", "?", "?", "?", "?"], ["31", "?", "?", "?", "?"], ["49", "?", "?", "?", "?"]
    ]) + note("Số nguyên tố: lớn hơn 1, chỉ có hai ước là 1 và chính nó"),
    "Điền vào bảng xem mỗi số có chia hết cho 2, 3, 5, 7 không, rồi đối chiếu định nghĩa số nguyên tố.");

  // Luyện tập chung chương II (1)
  v["v1-c2-practice1:example:0"] = spec(
    title("Tìm a để 4a5 chia hết cho 9") +
    digitSumCard(["4", "a", "5"], 1, "4 + a + 5 = 9 + a (a từ 0 đến 9)", 9, 18, "Tận cùng là 5 → chia hết cho 5?") +
    note("9 + a là bội của 9 → a = ?"),
    "Tổng chữ số 9 + a nằm trong đoạn từ 9 đến 18; chữ số tận cùng 5 dùng để xét chia hết cho 5.");

  v["v1-c2-practice1:example:1"] = spec(
    title("Phân tích 252 ra thừa số nguyên tố") +
    divLadder([[252, 2], [126, 2], [63, 3], [21, 3], [7, 7], [1]], 140, 66, 30) +
    rect(220, 80, 175, 100, M, G) + T(307, 108, "252 = 2 × 2 × 3 × 3 × 7", 12) + T(307, 134, "= ?", 15) +
    T(307, 162, "Hợp số hay nguyên tố?", 12, O) + note("Chia đến khi thương bằng 1"),
    "Mỗi hàng chia cho một số nguyên tố; gom các thừa số giống nhau thành lũy thừa.");

  v["v1-c2-practice1:quiz"] = spec(
    title("Phân tích 90 ra thừa số nguyên tố") +
    chip(210, 72, "90", { fill: S, stroke: O, size: 20 }) +
    T(210, 120, "Các số nguyên tố nhỏ:", 13, G) +
    [2, 3, 5, 7, 11, 13].map((p, k) => chip(85 + k * 50, 152, String(p), { w: 40 })).join("") +
    T(210, 200, "Mỗi thừa số phải là số nguyên tố và tích bằng 90", 13, G) + note("Kiểm tra cả hai điều kiện"),
    "Một phân tích đúng chỉ dùng các số nguyên tố như 2, 3, 5, 7, … và nhân lại phải bằng 90.");

  // Bài 11. Ước chung, ƯCLN
  v["v1-b11:example:0"] = spec(
    title("ƯCLN(48, 72) bằng phân tích thừa số") +
    table(60, 50, [120, 90, 90], 36, [
      ["Số", "thừa số 2", "thừa số 3"],
      ["48 = 2⁴ × 3", "2⁴", "3¹"],
      ["72 = 2³ × 3²", "2³", "3²"],
      ["số mũ nhỏ nhất", "?", "?"]
    ], { fills: { "3,1": S, "3,2": S } }) +
    T(210, 215, "ƯCLN = ? ; ước chung = các ước của ƯCLN", 14, G),
    "Với mỗi thừa số chung, chọn số mũ nhỏ nhất rồi nhân lại; các ước chung là ước của ƯCLN.");

  v["v1-b11:example:1"] = spec(
    title("36 nhãn xanh, 60 nhãn vàng") +
    grid(30, 52, 6, 6, 14, M) + grid(130, 52, 10, 6, 14, A, O) +
    T(72, 154, "36 xanh", 12, G) + T(200, 154, "60 vàng", 12, O) +
    rect(300, 56, 95, 84, B, BL) + T(347, 78, "1 bộ", 13, G) + T(347, 102, "? xanh", 13) + T(347, 124, "? vàng", 13, O) +
    T(210, 192, "Số bộ nhiều nhất = ƯCLN(36, 60) = ?", 15, G) + note("Mỗi màu phải chia đều, không thừa"),
    "Mỗi bộ giống nhau nên số bộ phải là ước chung của 36 và 60; chọn ước chung lớn nhất.");

  v["v1-b11:quiz"] = spec(
    title("ƯCLN(18, 30)") +
    rect(40, 70, 180, 34, M, G, 3) + T(130, 93, "18", 15) +
    rect(40, 135, 300, 34, A, O, 3) + T(190, 158, "30", 15) +
    T(210, 205, "Đoạn dài nhất chia đều cả hai thanh dài bao nhiêu?", 13, G) + note("Đó là ước chung lớn nhất"),
    "Hai thanh dài 18 và 30 đơn vị; cần đoạn dài nhất đo vừa khít cả hai thanh.");

  // Bài 12. Bội chung, BCNN
  v["v1-b12:example:0"] = (() => {
    const nl = numberLine(0, 40, { x0: 45, x1: 375, y: 205, step: 2, every: 10 });
    let s = nl.svg + T(30, 72, "Đèn 1", 12, G, "start") + T(30, 142, "Đèn 2", 12, BL, "start");
    for (let k = 0; k < 36; k += 12) s += jump(nl.X(k), nl.X(k + 12), 100, 18, "12 giây", G, 11);
    for (let k = 0; k < 36; k += 18) s += jump(nl.X(k), nl.X(k + 18), 170, 18, "18 giây", BL, 11);
    [0, 12, 24, 36].forEach(k => { s += circ(nl.X(k), 100, 6, A, O); });
    [0, 18, 36].forEach(k => { s += circ(nl.X(k), 170, 6, B, BL); });
    s += line(nl.X(36), 92, nl.X(36), 205, O, 1.5, "4 3") + T(nl.X(36) + 18, 128, "?", 18, O);
    return spec(title("Hai đèn cùng nháy lại lúc nào?") + s,
      "Mỗi chấm là một lần nháy. Lần cùng nháy tiếp theo là bội chung nhỏ nhất của 12 và 18.");
  })();

  v["v1-b12:example:1"] = spec(
    title("Quy đồng 5/12 và 7/18") +
    T(210, 62, "Mẫu chung nhỏ nhất = BCNN(12, 18) = 36", 14, G) +
    frac(110, 115, "5", "12", 20) + T(150, 122, "=", 20) + frac(190, 115, "?", "36", 20, O) +
    T(150, 96, "×3", 12, O) +
    frac(250, 190, "7", "18", 20) + T(290, 197, "=", 20) + frac(330, 190, "?", "36", 20, O) +
    T(290, 171, "×2", 12, O) + note("Nhân cả tử và mẫu với cùng một số"),
    "Tìm thừa số phụ: 36 ÷ 12 và 36 ÷ 18, rồi nhân cả tử lẫn mẫu với thừa số đó.");

  v["v1-b12:quiz"] = (() => {
    const nl = numberLine(0, 48, { x0: 45, x1: 375, y: 150, step: 4, every: 4, size: 11, ly: 64 });
    let s = nl.svg;
    for (let k = 0; k < 48; k += 8) s += jump(nl.X(k), nl.X(k + 8), 150, 26, "+8", G, 11);
    for (let k = 0; k < 48; k += 12) s += jump(nl.X(k), nl.X(k + 12), 150, -34, "+12", BL, 11);
    return spec(title("Bội của 8 (trên) và bội của 12 (dưới)") + s +
      note("BCNN là bội chung nhỏ nhất khác 0"),
      "Các bước nhảy +8 và +12 xuất phát từ 0; tìm vạch khác 0 đầu tiên mà cả hai cùng đến.");
  })();

  // Luyện tập chung chương II (2)
  v["v1-c2-practice2:example:1"] = (() => {
    const nl = numberLine(0, 80, { x0: 45, x1: 375, y: 140, step: 5, every: 10, size: 11, ly: 82 });
    let s = nl.svg;
    for (let k = 0; k < 75; k += 15) s += jump(nl.X(k), nl.X(k + 15), 140, 24, "+15", G, 11);
    for (let k = 0; k < 80; k += 20) s += jump(nl.X(k), nl.X(k + 20), 140, -30, "+20", BL, 11);
    s += line(nl.X(60), 70, nl.X(60), 205, O, 1.5, "4 3") + T(nl.X(60) + 14, 80, "?", 18, O);
    return spec(title("Số nhỏ nhất chia hết cho 15 và 20") + s +
      note("BCNN(15, 20) = ?"),
      "Bước +15 ở trên, bước +20 ở dưới; nơi hai dãy gặp nhau lần đầu (khác 0) là BCNN.");
  })();

  v["v1-c2-practice2:quiz"] = (() => {
    const nl = numberLine(0, 48, { x0: 45, x1: 375, y: 150, step: 2, every: 4, size: 11, ly: 20 });
    let s = nl.svg + T(30, 92, "6 phút", 12, G, "start") + T(30, 212, "8 phút", 12, BL, "start");
    for (let k = 0; k <= 48; k += 6) s += circ(nl.X(k), 115, 5, A, O);
    for (let k = 0; k <= 48; k += 8) s += circ(nl.X(k), 190, 5, B, BL);
    return spec(title("Hai chu kì 6 phút và 8 phút") + s +
      note("Lần tiếp theo cùng bắt đầu sau ít nhất ? phút"),
      "Chấm cam: các lúc chu kì 6 phút bắt đầu; chấm xanh: chu kì 8 phút. Tìm lần trùng đầu tiên sau 0.");
  })();

  // Ôn tập chương II
  v["v1-c2-review:example:0"] = (() => {
    const nl = numberLine(60, 190, { x0: 40, x1: 380, y: 160, step: 10, every: 20, size: 11 });
    let s = `<rect x="${nl.X(100)}" y="146" width="${nl.X(160) - nl.X(100)}" height="28" fill="${M}" opacity="0.8"/>` + nl.svg;
    s += open(nl.X(100), 160) + open(nl.X(160), 160);
    for (let k = 72; k < 180; k += 36) s += jump(nl.X(k), nl.X(k + 36), 160, 26, "+36", O, 11);
    [72, 180].forEach(k => { s += circ(nl.X(k), 160, 5, BL, BL); });
    [108, 144].forEach(k => { s += dot(nl.X(k), 160); });
    s += T(210, 70, "Bội chung của 12 và 18 = bội của BCNN = 36", 13, G);
    return spec(title("Số chia hết cho 12 và 18, 100 < x < 160") + s + note("Các chấm xanh trong vùng là số nào?"),
      "Vùng xanh là khoảng từ 100 đến 160 (không lấy hai đầu). Nhảy từng bước 36 để tìm bội chung.");
  })();

  v["v1-c2-review:example:1"] = spec(
    title("54 thẻ đỏ, 90 thẻ xanh") +
    grid(28, 50, 9, 6, 12, "#f4c9b8", O) + grid(150, 50, 15, 6, 12, B, BL) +
    T(82, 136, "54 đỏ", 12, O) + T(240, 136, "90 xanh", 12, BL) +
    T(210, 166, "Số bộ nhiều nhất = ƯCLN(54, 90) = ?", 14, G) +
    chip(130, 206, "1 bộ: ? đỏ + ? xanh", { fill: S, stroke: O, size: 13 }) +
    chip(320, 206, "ƯCLN(?, ?) = 1 ?", { fill: M, size: 13 }),
    "Chia đều cả hai màu vào nhiều bộ nhất, rồi kiểm tra hai số thẻ trong một bộ có ƯCLN bằng 1 không.");

  v["v1-c2-review:quiz"] = spec(
    title("a và b nguyên tố cùng nhau khi ƯCLN(a, b) = 1") +
    table(80, 52, [120, 140], 34, [
      ["Cặp số", "ƯCLN"], ["8 và 15", "?"], ["9 và 12", "?"], ["14 và 21", "?"], ["10 và 25", "?"]
    ]) + note("Tìm ƯCLN của từng cặp"),
    "Lập bảng ƯCLN cho từng cặp số trong đáp án.");

  // Bài 13. Tập hợp các số nguyên
  v["v1-b13:example:0"] = (() => {
    const nl = numberLine(-7, 4, { x0: 40, x1: 380, y: 150 });
    let s = nl.svg;
    [-6, -2, 0, 3].forEach(k => { s += dot(nl.X(k), 150, O) + chip(nl.X(k), 100, nf(k), { size: 14, h: 28, fill: S, stroke: O }); });
    s += arrow(80, 200, 340, 200, G) + T(210, 222, "càng sang phải càng lớn", 12, G);
    return spec(title("Sắp xếp −6, 3, 0, −2") + s + note("? < ? < ? < ?"),
      "Đặt bốn số lên trục số; đọc từ trái sang phải được thứ tự tăng dần.");
  })();

  v["v1-b13:quiz"] = (() => {
    const nl = numberLine(-9, 2, { x0: 40, x1: 380, y: 160 });
    return spec(title("Số nguyên nào lớn nhất?") +
      chip(90, 75, "−8") + chip(170, 75, "−1") + chip(250, 75, "0") + chip(330, 75, "−3") +
      nl.svg + arrow(80, 212, 340, 212, G) + T(210, 234, "trên trục số, số bên phải lớn hơn", 12, G),
      "Hãy hình dung đặt bốn số lên trục số và tìm số nằm xa nhất về bên phải.");
  })();

  // Bài 14. Phép cộng và phép trừ số nguyên
  v["v1-b14:example:0"] = (() => {
    const nl = numberLine(-20, 2, { x0: 40, x1: 380, y: 165, every: 2, size: 11 });
    let s = nl.svg + dot(nl.X(-18), 165, O) + jump(nl.X(-18), nl.X(-11), 165, 40, "+7", G);
    s += T(nl.X(-11), 150, "?", 15, O);
    s += rect(60, 48, 300, 40, B, BL) + T(210, 74, "(−18) − (−7) = (−18) + 7", 15);
    return spec(title("(−18) + 7 và (−18) − (−7)") + s + note("Trừ một số âm = cộng số đối của nó"),
      "Bắt đầu ở −18, đi sang phải 7 đơn vị. Phép trừ −7 cũng chính là cộng 7.");
  })();

  v["v1-b14:example:1"] = (() => {
    const y = t => 210 - (t + 8) * 9;
    let s = rect(140, y(10) - 6, 24, 196, W, I, 12) + circ(152, 222, 14, "#e57373", "#b3261e");
    for (let t = -8; t <= 10; t += 2) s += line(164, y(t), 172, y(t), I, 1.5) + T(178, y(t) + 4, nf(t), 11, I, "start");
    s += line(118, y(0), 172, y(0), I, 1.5, "3 3");
    s += circ(152, y(-4), 6, BL, BL) + T(40, y(-4) + 5, "Sáng −4 °C", 13, I, "start");
    s += arrow(225, y(-4), 225, y(5), "#b3261e") + T(240, y(0) + 10, "tăng 9 °C", 13, "#b3261e", "start");
    s += circ(152, y(5), 6, A, O) + T(40, y(5) + 5, "Trưa ? °C", 13, I, "start");
    s += arrow(320, y(5), 320, y(-1), BL) + T(330, y(2) + 4, "giảm 6 °C", 13, BL, "start");
    s += T(330, y(-1) + 22, "Chiều ? °C", 13, O, "start");
    return spec(title("Nhiệt độ thay đổi trong ngày") + s,
      "Nhiệt kế bắt đầu ở −4 °C; mũi tên đỏ là tăng 9 °C, mũi tên xanh là giảm 6 °C.");
  })();

  v["v1-b14:quiz"] = (() => {
    const nl = numberLine(-14, 2, { x0: 40, x1: 380, y: 160, labels: false });
    let s = nl.svg + T(nl.X(-7), 184, "−7", 12) + T(nl.X(0), 184, "0", 12);
    s += dot(nl.X(-7), 160, O) + jump(nl.X(-7), nl.X(-12), 160, 40, "trừ 5: sang trái 5 bước", O);
    s += T(nl.X(-12), 145, "?", 15, O);
    return spec(title("(−7) − 5") + s + note("Đếm 5 vạch sang trái từ −7"),
      "Trừ một số dương là đi sang trái trên trục số; mỗi vạch là 1 đơn vị.");
  })();

  // Bài 15. Quy tắc dấu ngoặc
  v["v1-b15:example:0"] = spec(
    title("Dấu − trước ngoặc: đổi dấu các số hạng") +
    ladder(["24 − (9 − 16)", "24 − 9 + 16", "(24 + 16) − 9", "?"], ["bỏ ngoặc, đổi dấu 9 và −16", "nhóm cho tròn chục", "tính"], { y0: 70, gap: 50 }),
    "Khi bỏ ngoặc có dấu trừ đằng trước, +9 thành −9 và −16 thành +16.");

  v["v1-b15:example:1"] = spec(
    title("Bỏ ngoặc rồi nhóm số đối") +
    ladder(["35 + (−12 + 8) − (35 + 6)", "35 − 12 + 8 − 35 − 6", "(35 − 35) + (−12 + 8 − 6)", "?"],
      ["ngoặc 1 giữ dấu, ngoặc 2 đổi dấu", "nhóm 35 và −35", "tính"], { y0: 70, gap: 50 }),
    "Ngoặc có dấu + đằng trước giữ nguyên dấu; ngoặc có dấu − đằng trước đổi dấu mọi số hạng.");

  v["v1-b15:quiz"] = spec(
    title("10 − (3 − 8)") +
    rect(30, 55, 170, 70, M, G) + T(115, 82, "+ ( … ): giữ nguyên", 13, G) + T(115, 106, "dấu các số hạng", 13) +
    rect(220, 55, 170, 70, S, O) + T(305, 82, "− ( … ): đổi dấu", 13, O) + T(305, 106, "mọi số hạng trong ngoặc", 13) +
    T(210, 175, "10 − (3 − 8) = 10 ? 3 ? 8", 19, G) + note("Dấu trước ngoặc ở đây là dấu −"),
    "Hai quy tắc bỏ ngoặc; áp dụng quy tắc phù hợp với dấu đứng trước ngoặc.");

  // Luyện tập chung chương III (1)
  v["v1-c3-practice1:example:0"] = spec(
    title("Bỏ ngoặc rồi nhóm số đối") +
    ladder(["(−25) + 17 − (8 − 25)", "−25 + 17 − 8 + 25", "(−25 + 25) + (17 − 8)", "?"],
      ["bỏ ngoặc, đổi dấu 8 và −25", "nhóm hai số đối", "tính"], { y0: 70, gap: 50 }),
    "Dấu trừ trước ngoặc (8 − 25) làm đổi dấu cả 8 và −25; hai số đối có tổng bằng 0.");

  v["v1-c3-practice1:example:1"] = (() => {
    const nl = numberLine(-16, 0, { x0: 40, x1: 380, y: 170, every: 2, size: 11 });
    let s = nl.svg + dot(nl.X(-4), 170, O) + T(nl.X(-4), 155, "−4", 13, O);
    s += circ(nl.X(-13), 170, 6, S, O) + T(nl.X(-13), 155, "x = ?", 13, O);
    s += jump(nl.X(-13), nl.X(-4), 170, 50, "+9", G);
    s += rect(80, 46, 260, 36, B, BL) + T(210, 70, "x − (−9) = −4  →  x + 9 = −4", 15);
    return spec(title("Tìm x") + s + note("Từ x đi sang phải 9 bước thì tới −4"),
      "Trừ số âm −9 tức là cộng 9. Số x nằm bên trái −4 đúng 9 đơn vị.");
  })();

  v["v1-c3-practice1:quiz"] = spec(
    title("−6 + (4 − 9)") +
    chipRow([{ t: "−6" }, { t: "+", op: true }, { t: "(4 − 9)", fill: S, stroke: O, label: "tính trước" }], 95) +
    T(210, 185, "−6 + (kết quả trong ngoặc) = ?", 15, G) + note("4 − 9: số bị trừ nhỏ hơn số trừ"),
    "Tính phần trong ngoặc trước, rồi cộng với −6.");

  // Bài 16. Phép nhân số nguyên
  v["v1-b16:example:0"] = (() => {
    let s = chipRow([{ t: "(−6)", fill: S, stroke: O }, { t: "×", op: true }, { t: "(−4)", fill: S, stroke: O }, { t: "×", op: true }, { t: "(−5)", fill: S, stroke: O }], 85);
    s += T(210, 140, "Có 3 thừa số âm → dấu của tích: ?", 15, O);
    s += T(210, 180, "Độ lớn: 6 × 4 × 5 = ?", 15, G);
    return spec(title("(−6) × (−4) × (−5)") + s + note("Số thừa số âm chẵn → dương; lẻ → âm"),
      "Xét dấu trước bằng cách đếm thừa số âm, sau đó nhân các độ lớn.");
  })();

  v["v1-b16:example:1"] = spec(
    title("(−7) × 18 + (−7) × 2") +
    rect(60, 60, 270, 80, M, G, 2) + rect(330, 60, 40, 80, A, O, 2) +
    T(195, 105, "(−7) × 18", 15) + T(350, 160, "(−7) × 2", 12, O) +
    T(195, 52, "18", 13, G) + T(350, 52, "2", 13, O) + T(38, 105, "−7", 14) +
    T(210, 200, "(−7) × (18 + 2) = (−7) × 20 = ?", 16, G) + note("Đặt thừa số chung −7 ra ngoài"),
    "Hai phần có chung thừa số −7, gộp lại thành (−7) nhân với 18 + 2.");

  v["v1-b16:quiz"] = spec(
    title("(−3)²") +
    T(210, 80, "(−3)² = (−3) × (−3)", 22, G) +
    table(95, 110, [115, 115], 34, [["Hai thừa số", "Tích"], ["cùng dấu", "dương"], ["khác dấu", "âm"]]) +
    note("(−3)² = ?"),
    "Bình phương là tích của hai thừa số bằng nhau; dùng quy tắc dấu ở bảng.");

  // Bài 17. Phép chia hết, ước và bội của số nguyên
  v["v1-b17:example:0"] = spec(
    title("(−84) ÷ 7 và (−84) ÷ (−7)") +
    T(210, 62, "Độ lớn: 84 ÷ 7 = 12", 15, G) +
    rect(30, 85, 170, 100, S, O) + T(115, 112, "(−84) ÷ 7", 16) + T(115, 140, "khác dấu → âm", 13, O) + T(115, 168, "= ?", 16) +
    rect(220, 85, 170, 100, M, G) + T(305, 112, "(−84) ÷ (−7)", 16) + T(305, 140, "cùng dấu → dương", 13, G) + T(305, 168, "= ?", 16) +
    note("Chia độ lớn, rồi đặt dấu"),
    "Hai phép chia có cùng độ lớn thương, chỉ khác nhau ở dấu.");

  v["v1-b17:example:1"] = (() => {
    const nl = numberLine(-10, 10, { x0: 40, x1: 380, y: 185, every: 2, size: 11 });
    let s = T(210, 58, "Ước của −10: 10 = 1 × 10 = 2 × 5, thêm các số đối", 13, G);
    s += chip(140, 92, "±1  ±2  ±5  ±10", { fill: S, stroke: O, size: 14 }) + T(300, 97, "(8 ước)", 13, O);
    s += nl.svg + line(nl.X(-9), 140, nl.X(9), 140, O, 2, "5 4") + T(210, 132, "từ −9 đến 9", 12, O);
    for (let k = 0; k < 8; k += 4) s += jump(nl.X(k), nl.X(k + 4), 185, 16, "+4", G, 11) + jump(nl.X(-k), nl.X(-k - 4), 185, 16, "−4", G, 11);
    s += dot(nl.X(0), 185);
    return spec(title("Ước của −10 và bội của 4") + s,
      "Trên: ước của −10 gồm các ước dương của 10 và số đối của chúng. Dưới: nhảy ±4 từ 0 mà không ra khỏi đoạn.");
  })();

  v["v1-b17:quiz"] = spec(
    title("a là ước của −12 khi −12 chia hết cho a") +
    table(90, 55, [100, 140], 34, [["a", "−12 ÷ a"], ["−3", "?"], ["0", "?"], ["4", "?"], ["−6", "?"]]) +
    note("Phép chia nào không thực hiện được?"),
    "Thử chia −12 cho từng số trong đáp án; nhớ rằng số chia phải khác 0.");

  // Luyện tập chung chương III (2)
  v["v1-c3-practice2:example:0"] = spec(
    title("Nhân, chia trước; cộng, trừ sau") +
    ladder(["45 ÷ (−5) − 3 × (−4)", "(−9) − (−12)", "−9 + 12", "?"], ["chia, nhân trước", "trừ số âm = cộng số đối", "cộng"], { y0: 70, gap: 50 }),
    "Tính phép chia và phép nhân trước, sau đó đổi phép trừ số âm thành phép cộng.");

  v["v1-c3-practice2:example:1"] = spec(
    title("(−8) × x = 56") +
    ladder(["x = 56 ÷ (−8)", "56 dương, −8 âm → x âm", "độ lớn: 56 ÷ 8", "x = ?"], ["dấu", "độ lớn", "ghép dấu và độ lớn"], { y0: 66, gap: 46 }) +
    note("Kiểm tra: (−8) × x phải bằng 56"),
    "Thừa số chưa biết bằng tích chia cho thừa số đã biết; xét dấu riêng rồi xét độ lớn.");

  v["v1-c3-practice2:quiz"] = spec(
    title("(−24) ÷ (−6) + (−2) × 3") +
    chipRow([{ t: "(−24) ÷ (−6)", label: "① chia" }, { t: "+", op: true }, { t: "(−2) × 3", label: "② nhân" }], 95) +
    T(210, 190, "③ cộng hai kết quả", 15, G) + note("Kết quả = ?"),
    "Tính phép chia và phép nhân trước, cuối cùng mới cộng.");

  // Ôn tập chương III
  v["v1-c3-review:example:0"] = (() => {
    const nl = numberLine(-140, 60, { x0: 40, x1: 380, y: 150, step: 10, every: 20, size: 11 });
    let s = nl.svg + dot(nl.X(-120), 150, O) + T(nl.X(-120), 196, "bắt đầu", 11, O);
    [-120, -70, -20].forEach(k => { s += jump(nl.X(k), nl.X(k + 50), 150, 30, "+50", G, 11); });
    s += line(nl.X(30), 150, nl.X(30), 212, "#b3261e", 1.5, "3 3") + line(nl.X(-10), 150, nl.X(-10), 212, O, 1.5, "3 3");
    s += arrow(nl.X(30), 210, nl.X(-10) + 2, 210, "#b3261e") + T(nl.X(30) + 8, 214, "chi 40", 12, "#b3261e", "start");
    s += T(nl.X(-10) - 10, 214, "?", 16, O, "end");
    return spec(title("Số dư quỹ (nghìn đồng)") + s + T(330, 60, "đơn vị: nghìn đồng", 11, G),
      "Bắt đầu ở −120 nghìn, nhận ba lần 50 nghìn (mũi tên xanh), rồi chi 40 nghìn (mũi tên đỏ).");
  })();

  v["v1-c3-review:example:1"] = (() => {
    const nl = numberLine(-5, 5, { x0: 50, x1: 370, y: 90 });
    let s = nl.svg + open(nl.X(-5), 90) + open(nl.X(5), 90);
    for (let k = -4; k <= 4; k++) s += dot(nl.X(k), 90, k === 0 ? BL : G);
    const row1 = ["x"], row2 = ["chia hết?"];
    for (let k = -4; k <= 4; k++) { row1.push(nf(k)); row2.push(k === 0 ? "loại" : "?"); }
    s += table(13, 150, [70, 36, 36, 36, 36, 36, 36, 36, 36, 36], 34, [row1, row2], { fills: { "1,5": "#eeeeee" }, size: 12 });
    s += T(210, 140, "18 có chia hết cho x không?", 12, G);
    return spec(title("Số nguyên x với −5 < x < 5 và x là ước của 18") + s + note("Số chia phải khác 0"),
      "Các chấm là số nguyên giữa −5 và 5. Kiểm tra 18 có chia hết cho từng số không.");
  })();

  v["v1-c3-review:quiz"] = (() => {
    const nl = numberLine(-6, 6, { x0: 50, x1: 370, y: 170, labels: false });
    let s = chip(210, 72, "(−4) × 6 = ?", { fill: S, stroke: O, size: 17 });
    s += nl.svg + T(nl.X(0), 194, "0", 12) + dot(nl.X(-4), 170, O) + dot(nl.X(4), 170, G);
    s += T(nl.X(-4), 152, "a", 15, O) + T(nl.X(4), 152, "−a", 15, G);
    s += jump(nl.X(-4), nl.X(0), 170, -22, "", BL) + jump(nl.X(4), nl.X(0), 170, -22, "", BL);
    s += T(210, 120, "Số đối: cách đều 0, nằm ở phía bên kia", 13, G);
    return spec(title("Số đối của một tích") + s + note("Tính tích trước rồi lấy số đối"),
      "Hai số đối nhau nằm cách đều điểm 0 ở hai phía trục số.");
  })();

  // Hoạt động: máy tính cầm tay
  v["v1-activity3:example:0"] = spec(
    title("Ước lượng rồi bấm máy") +
    rect(20, 55, 190, 140, M, G) + T(115, 82, "Ước lượng", 14, G) + T(115, 110, "36 + 4 = 40", 14) +
    T(115, 136, "125 > 100", 14) + T(115, 162, "→ kết quả > 4 000", 13, O) +
    calculator(240, 38, "125×(36+4)", "?") + note("So sánh kết quả máy với ước lượng"),
    "Ước lượng trước để phát hiện bấm nhầm; màn hình máy hiển thị đúng biểu thức cần tính.");

  v["v1-activity3:example:1"] = spec(
    title("Thương và số dư của 238 ÷ 9") +
    calculator(20, 38, "238÷9", "26,444…") +
    rect(190, 55, 210, 60, S, O) + T(295, 80, "Thương nguyên: 26", 14) + T(295, 103, "phần thập phân ≠ số dư", 13, O) +
    rect(190, 135, 210, 60, M, G) + T(295, 160, "Số dư = 238 − 9 × 26", 14) + T(295, 183, "= ?", 15, G) +
    note("Số dư phải nhỏ hơn 9"),
    "Máy cho thương dạng thập phân; lấy phần nguyên làm thương rồi tính số dư bằng phép trừ.");

  v["v1-activity3:quiz"] = spec(
    title("157 chia cho 12") +
    calculator(30, 38, "157÷12", "13,0833…") +
    rect(205, 60, 190, 120, M, G) + T(300, 88, "Thương nguyên: 13", 14) +
    T(300, 116, "Số dư không phải là", 13, O) + T(300, 136, "phần 0833…", 13, O) + T(300, 164, "Số dư = ?", 15, G) +
    note("Số bị chia = số chia × thương + số dư"),
    "Màn hình chỉ cho thương dạng thập phân; cần một phép tính khác để có số dư.");

  window.GeometryExercises.register(6, v);
})();
