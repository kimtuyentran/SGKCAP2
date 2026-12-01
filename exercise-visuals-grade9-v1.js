(() => {
  "use strict";
  // Toán 9, tập 1 (chương I–III và hoạt động pha chế): hình tĩnh cho ví dụ và câu hỏi nhanh.
  const G = "#16766a", O = "#94520f", I = "#213c44", M = "#dceee3", B = "#e3edf7", A = "#e4ac62", L = "#829ebe";
  const registry = {};
  const r1 = v => Math.round(v * 10) / 10;
  const text = (x, y, value, size = 15, color = I, anchor = "middle") =>
    window.MathFormat.svgText(r1(x), r1(y), value, size, color, anchor);
  const est = (value, size) => String(value).length * size * 0.56;
  const line = (x1, y1, x2, y2, color = G, width = 2, dash = "") =>
    `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" stroke="${color}" stroke-width="${width}"${dash ? ` stroke-dasharray="${dash}"` : ""} stroke-linecap="round"/>`;
  const rect = (x, y, w, h, fill = M, stroke = G, rx = 8, dash = "") =>
    `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="2"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const circle = (x, y, r, fill = "none", stroke = G, width = 2, dash = "") =>
    `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const title = value => text(210, 26, value, 15, G);
  function arrow(x1, y1, x2, y2, color = O, width = 2) {
    const d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d;
    const bx = x2 - ux * 9, by = y2 - uy * 9;
    return line(x1, y1, bx, by, color, width) +
      `<polygon points="${r1(x2)},${r1(y2)} ${r1(bx - uy * 5)},${r1(by + ux * 5)} ${r1(bx + uy * 5)},${r1(by - ux * 5)}" fill="${color}"/>`;
  }
  function tag(x, y, value, color = I, size = 13, fill = "#ffffff") {
    const w = est(value, size) + 10;
    return `<rect x="${r1(x - w / 2)}" y="${r1(y - size)}" width="${r1(w)}" height="${size + 7}" rx="5" fill="${fill}" fill-opacity="0.92"/>` + text(x, y, value, size, color);
  }
  // Card with centred lines; "—" draws a rule (as in column addition).
  function card(x, y, w, h, rows, { fill = M, stroke = G, size = 15, gap = 24, top = 26, dash = "" } = {}) {
    let out = rect(x, y, w, h, fill, stroke, 10, dash), cy = y + top;
    rows.forEach(row => {
      if (row === "—") { out += line(x + 22, cy - 13, x + w - 22, cy - 13, I, 1.5); cy += 8; return; }
      const item = typeof row === "string" ? { t: row } : row;
      out += text(x + w / 2, cy, item.t, item.size || size, item.c || I);
      cy += item.gap || gap;
    });
    return out;
  }
  function brace(x, y1, y2, color = G) {
    const m = (y1 + y2) / 2;
    return `<path d="M${x + 8} ${y1} Q${x} ${y1} ${x} ${y1 + 8} L${x} ${m - 6} Q${x} ${m} ${x - 6} ${m} Q${x} ${m} ${x} ${m + 6} L${x} ${y2 - 8} Q${x} ${y2} ${x + 8} ${y2}" fill="none" stroke="${color}" stroke-width="2"/>`;
  }
  function hbrace(x1, x2, y, label, down = true, color = O) {
    const s = down ? 1 : -1, m = (x1 + x2) / 2;
    return `<path d="M${x1} ${y} Q${x1} ${y + 7 * s} ${x1 + 8} ${y + 7 * s} L${m - 6} ${y + 7 * s} Q${m} ${y + 7 * s} ${m} ${y + 13 * s} Q${m} ${y + 7 * s} ${m + 6} ${y + 7 * s} L${x2 - 8} ${y + 7 * s} Q${x2} ${y + 7 * s} ${x2} ${y}" fill="none" stroke="${color}" stroke-width="2"/>` +
      text(m, down ? y + 31 : y - 19, label, 14, color);
  }
  function system(x, y, eq1, eq2, size = 16) {
    return brace(x, y - 18, y + 30) + text(x + 14, y, eq1, size, I, "start") + text(x + 14, y + 26, eq2, size, I, "start");
  }
  // Coordinate plane: lines are {a, b, c} meaning ax + by = c.
  function plane(bx, by, bw, bh, [x0, x1, y0, y1], lines = [], points = [], every = 2) {
    const s = Math.min(bw / (x1 - x0), bh / (y1 - y0));
    const ox = bx + (bw - (x1 - x0) * s) / 2, oy = by + (bh - (y1 - y0) * s) / 2;
    const X = v => ox + (v - x0) * s, Y = v => oy + (y1 - v) * s;
    let out = rect(ox, oy, (x1 - x0) * s, (y1 - y0) * s, "#ffffff", "#c9d8dc", 4);
    for (let v = Math.ceil(x0); v <= x1; v++) out += line(X(v), Y(y0), X(v), Y(y1), "#e3ecee", 1);
    for (let v = Math.ceil(y0); v <= y1; v++) out += line(X(x0), Y(v), X(x1), Y(v), "#e3ecee", 1);
    if (y0 <= 0 && y1 >= 0) out += arrow(X(x0), Y(0), X(x1) + 2, Y(0), I, 1.5) + text(X(x1) - 6, Y(0) - 7, "x", 12);
    if (x0 <= 0 && x1 >= 0) out += arrow(X(0), Y(y0), X(0), Y(y1) - 2, I, 1.5) + text(X(0) + 10, Y(y1) + 12, "y", 12);
    for (let v = Math.ceil(x0); v < x1; v++) if (v && v % every === 0) out += text(X(v), Y(0) + 14, String(v).replace("-", "−"), 11);
    for (let v = Math.ceil(y0); v < y1; v++) if (v && v % every === 0) out += text(X(0) - 9, Y(v) + 4, String(v).replace("-", "−"), 11);
    out += text(X(0) - 8, Y(0) + 14, "O", 11);
    const labels = [];
    lines.forEach(({ a, b, c, label, color = G, dash = "", at = 0.82, dy = -9, width = 2.5 }) => {
      const cand = [];
      if (b) [x0, x1].forEach(x => cand.push([x, (c - a * x) / b]));
      if (a) [y0, y1].forEach(y => cand.push([(c - b * y) / a, y]));
      const ok = cand.filter(([x, y]) => x >= x0 - 1e-9 && x <= x1 + 1e-9 && y >= y0 - 1e-9 && y <= y1 + 1e-9)
        .sort((p, q) => p[0] - q[0] || p[1] - q[1]);
      const p = ok[0], q = ok[ok.length - 1];
      out += line(X(p[0]), Y(p[1]), X(q[0]), Y(q[1]), color, width, dash);
      if (label) labels.push(tag(X(p[0]) + (X(q[0]) - X(p[0])) * at, Y(p[1]) + (Y(q[1]) - Y(p[1])) * at + dy, label, color, 12));
    });
    points.forEach(({ x, y, label, color = O, dx = 0, dy = -10, hollow = false }) => {
      out += circle(X(x), Y(y), 4.5, hollow ? "#ffffff" : color, color, 2);
      if (label) labels.push(tag(X(x) + dx, Y(y) + dy, label, color, 12));
    });
    return out + labels.join("");
  }
  // Number line with optional marks {v, fill: true|false|"?", label, color} and ray {v, dir, color}.
  function numberLine(x0, x1, y, min, max, { marks = [], ray = null, every = 1, labels = null } = {}) {
    const X = v => x0 + 12 + (v - min) * (x1 - x0 - 24) / (max - min);
    let out = "";
    if (ray) {
      const end = ray.dir > 0 ? x1 - 4 : x0 + 4;
      out += line(X(ray.v), y, end, y, ray.color || A, 7) + arrow(X(ray.v), y, end + ray.dir * 4, y, ray.color || A, 0.1);
    }
    out += arrow(x0 - 4, y, x1 + 6, y, I, 1.5);
    for (let v = min; v <= max; v += every) {
      out += line(X(v), y - 5, X(v), y + 5, I, 1.5);
      if (!labels || labels.includes(v)) out += text(X(v), y + 21, String(v).replace("-", "−"), 12);
    }
    marks.forEach(({ v, fill = true, label, color = O, dy = -13 }) => {
      if (fill === "?") out += circle(X(v), y, 7, "#ffffff", color, 2, "3 2") + text(X(v), y + 4, "?", 10, color);
      else out += circle(X(v), y, 5.5, fill ? color : "#ffffff", color, 2.5);
      if (label) out += tag(X(v), y + dy, label, color, 13);
    });
    return out;
  }
  // Boxes joined by arrows; {op} items are labels over the arrows.
  function chain(y, items, size = 15, gapW = 56) {
    const boxes = items.map(it => typeof it === "string" ? { t: it, w: est(it, size) + 22 } : { op: it.op, w: gapW, c: it.c });
    const total = boxes.reduce((s, b) => s + b.w, 0);
    const k = Math.min(1, 404 / total);
    let x = 0, out = "";
    boxes.forEach(b => {
      if (b.op !== undefined) out += arrow(x + 4, y, x + b.w - 4, y, b.c || O) + text(x + b.w / 2, y - 10, b.op, 13, b.c || O);
      else out += rect(x, y - 17, b.w, 34, M, G, 9) + text(x + b.w / 2, y + 5, b.t, size);
      x += b.w;
    });
    return `<g transform="translate(${r1(210 - total * k / 2)} ${r1(y * (1 - k))}) scale(${r1(k * 1000) / 1000})">${out}</g>`;
  }
  function grid(x, y, cols, rows, cell, shadeCols = 0, shadeRows = 0, fill = A) {
    let out = "";
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const on = c < shadeCols && r < shadeRows;
      out += `<rect x="${r1(x + c * cell)}" y="${r1(y + r * cell)}" width="${r1(cell)}" height="${r1(cell)}" fill="${on ? fill : M}" stroke="${G}" stroke-width="0.8"/>`;
    }
    return out + `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(cols * cell)}" height="${r1(rows * cell)}" fill="none" stroke="${G}" stroke-width="2"/>`;
  }
  function blocks(x, y, n, label, crossed = 0, fill = M, w = 42, gap = 6) {
    let out = "";
    for (let i = 0; i < n; i++) {
      const bx = x + i * (w + gap);
      out += rect(bx, y, w, 30, fill, G, 6) + text(bx + w / 2, y + 21, label, 14);
      if (i >= n - crossed) out += line(bx + 4, y + 4, bx + w - 4, y + 26, O, 2.5) + line(bx + w - 4, y + 4, bx + 4, y + 26, O, 2.5);
    }
    return out;
  }
  function cube(x, y, s, n, fill = M) {
    const d = s * 0.42, e = d * 0.55;
    let out = `<polygon points="${x},${y} ${x + d},${y - e} ${x + s + d},${y - e} ${x + s},${y}" fill="${B}" stroke="${G}" stroke-width="2"/>` +
      `<polygon points="${x + s},${y} ${x + s + d},${y - e} ${x + s + d},${y + s - e} ${x + s},${y + s}" fill="#c9dccf" stroke="${G}" stroke-width="2"/>` +
      `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${fill}" stroke="${G}" stroke-width="2"/>`;
    for (let i = 1; i < n; i++) {
      const t = s * i / n;
      out += line(x + t, y, x + t, y + s, G, 0.8) + line(x, y + t, x + s, y + t, G, 0.8) +
        line(x + t + 0, y, x + t + d, y - e, G, 0.8) + line(x + s + d * i / n, y - e * i / n, x + s + d * i / n, y + s - e * i / n, G, 0.8);
    }
    return out;
  }
  function beaker(x, y, w, h, level, fill = B) {
    const ly = y + h * (1 - level);
    return `<rect x="${x + 2}" y="${r1(ly)}" width="${w - 4}" height="${r1(y + h - ly - 2)}" fill="${fill}"/>` +
      `<path d="M${x - 6} ${y} L${x} ${y + 4} L${x} ${y + h - 6} Q${x} ${y + h} ${x + 6} ${y + h} L${x + w - 6} ${y + h} Q${x + w} ${y + h} ${x + w} ${y + h - 6} L${x + w} ${y}" fill="none" stroke="${G}" stroke-width="2.5"/>` +
      line(x + 2, ly, x + w - 2, ly, L, 1.5);
  }
  function salt(x, y, w, h, n) {
    let out = "";
    for (let i = 0; i < n; i++) out += circle(x + 8 + ((i * 0.618 + 0.2) % 1) * (w - 16), y + 8 + ((i * 0.382 + 0.5) % 1) * (h - 16), 2.2, O, O, 1);
    return out;
  }
  function tree(top, left, right, leftEnd, rightEnd) {
    return rect(115, 42, 190, 38, M, G, 10) + text(210, 67, top, 17) +
      line(170, 80, 105, 116, O) + line(250, 80, 315, 116, O) +
      text(125, 100, "hoặc", 12, O, "end") + text(295, 100, "hoặc", 12, O, "start") +
      card(30, 118, 150, 76, [left, { t: leftEnd, c: O }], { gap: 28 }) +
      card(240, 118, 150, 76, [right, { t: rightEnd, c: O }], { gap: 28 });
  }
  const note = value => text(210, 242, value, 14, I);
  function put(key, body, caption) {
    if (registry[key]) throw new Error(`Trùng hình Toán 9 tập 1: ${key}`);
    registry[key] = { body, caption };
  }

  // ---------- Chương I: Hệ phương trình bậc nhất hai ẩn ----------
  put("g9-v1-b1:example:0",
    title("Thay (2; 1) vào 3x + 2y = 8") +
    plane(14, 40, 200, 196, [-1, 4, -1, 5], [{ a: 3, b: 2, c: 8, label: "3x + 2y = 8", at: 0.18, dy: -6 }], [{ x: 2, y: 1, label: "(2; 1)", dx: 24, dy: -8 }], 1) +
    card(228, 52, 180, 150, ["x = 2, y = 1", "3 × 2 + 2 × 1", { t: "= ?", c: O }, { t: "So sánh với vế phải 8", size: 13 }], { gap: 30, top: 32 }),
    "Thay x = 2, y = 1 vào vế trái rồi so sánh với 8: nếu bằng nhau thì điểm (2; 1) nằm trên đường thẳng.");
  put("g9-v1-b1:example:1",
    title("Kiểm tra (3; 2) với cả hai phương trình") +
    plane(14, 40, 200, 196, [-1, 6, -2, 6], [{ a: 1, b: 1, c: 5, label: "x + y = 5", at: 0.25, dy: -10 }, { a: 1, b: -1, c: 1, label: "x − y = 1", color: L, at: 0.85, dy: 16 }], [{ x: 3, y: 2, label: "(3; 2)", dx: 26, dy: -6 }], 1) +
    card(228, 50, 180, 74, ["3 + 2 = ? ", { t: "có bằng 5?", size: 13, c: O }]) +
    card(228, 136, 180, 74, ["3 − 2 = ? ", { t: "có bằng 1?", size: 13, c: O }], { fill: B, stroke: L }),
    "Một cặp số là nghiệm của hệ khi thỏa mãn đồng thời cả hai phương trình.");
  put("g9-v1-b1:quiz",
    title("Cặp nào thỏa cả hai phương trình?") +
    system(150, 60, "x + y = 4", "x − y = 2") +
    (() => {
      let out = rect(40, 112, 340, 132, "#ffffff", G, 8) + line(40, 140, 380, 140, G, 1.5) + line(140, 112, 140, 244, G, 1.5) + line(260, 112, 260, 244, G, 1.5) +
        text(90, 132, "(x; y)", 14, G) + text(200, 132, "x + y", 14, G) + text(320, 132, "x − y", 14, G);
      ["(3; 1)", "(1; 3)", "(2; 2)", "(4; 0)"].forEach((p, i) => {
        const yy = 162 + i * 22;
        out += text(90, yy, p, 14) + text(200, yy, "?", 14, O) + text(320, yy, "?", 14, O);
      });
      return out;
    })(),
    "Tính x + y và x − y cho từng cặp, chọn cặp cho đúng 4 và 2.");

  put("g9-v1-b2:example:0",
    title("Cộng vế theo vế để khử y") +
    card(18, 44, 190, 172, ["x + y = 7", "2x − y = 5", "—", { t: "3x = 12", c: O }, { t: "x = ?, y = ?", c: O }], { top: 34, gap: 30, size: 16 }) +
    text(34, 78, "+", 20, O) + tag(113, 205, "y và −y triệt tiêu", G, 12, M) +
    plane(220, 40, 190, 196, [-1, 7, -1, 8], [{ a: 1, b: 1, c: 7, label: "x + y = 7", at: 0.25, dy: -10 }, { a: 2, b: -1, c: 5, label: "2x − y = 5", color: L, at: 0.7, dy: 16 }], [{ x: 4, y: 3, label: "?", dx: 12, dy: -6 }], 2),
    "Cộng hai phương trình thì y bị khử; nghiệm của hệ là giao điểm của hai đường thẳng.");
  put("g9-v1-b2:example:1",
    title("Thế y = 2x vào x + y = 9") +
    system(150, 58, "y = 2x", "x + y = 9") +
    text(60, 140, "x", 16, G) + rect(80, 120, 90, 34, M, G, 4) + text(125, 142, "x", 15) +
    text(60, 188, "y", 16, L) + rect(80, 168, 90, 34, B, L, 4) + rect(170, 168, 90, 34, B, L, 4) + text(125, 190, "x", 15) + text(215, 190, "x", 15) +
    hbrace(80, 260, 208, "x + 2x = 9", true, O) +
    card(286, 118, 120, 84, ["3x = 9", { t: "x = ?", c: O }, { t: "y = ?", c: O }], { gap: 24, top: 26 }),
    "Thay y bằng 2x: y gồm hai phần x, nên x + y là ba phần x bằng 9.");
  put("g9-v1-b2:quiz",
    title("So sánh các hệ số của hai phương trình") +
    system(150, 58, "x + y = 2", "2x + 2y = 5") +
    (() => {
      let out = rect(40, 110, 340, 116, "#ffffff", G, 8) + line(40, 138, 380, 138, G, 1.5);
      [[120, "Hệ số x"], [210, "Hệ số y"], [300, "Vế phải"]].forEach(([x, t]) => { out += text(x, 130, t, 13, G); });
      [175, 255].forEach(x => { out += line(x - 10, 112, x - 10, 226, "#c9d8dc", 1); });
      out += line(80, 112, 80, 226, "#c9d8dc", 1);
      [["PT 1", "1", "1", "2"], ["PT 2", "2", "2", "5"]].forEach((r, i) => {
        const yy = 162 + i * 26;
        out += text(58, yy, r[0], 13, G) + text(120, yy, r[1], 15) + text(210, yy, r[2], 15) + text(300, yy, r[3], 15);
      });
      out += text(58, 214, "Tỉ số", 13, O) + text(120, 216, "2 : 1 = ?", 13, O) + text(210, 216, "2 : 1 = ?", 13, O) + text(300, 216, "5 : 2 = ?", 13, O);
      return out;
    })(),
    "Lập tỉ số các hệ số tương ứng của hai phương trình rồi so sánh để biết số nghiệm.");

  put("g9-v1-c1-review19:example:0",
    title("Cộng hai phương trình để khử y") +
    card(18, 44, 190, 172, ["2x + y = 11", "x − y = 1", "—", { t: "3x = 12", c: O }, { t: "x = ?, y = ?", c: O }], { top: 34, gap: 30, size: 16 }) +
    text(34, 78, "+", 20, O) +
    plane(220, 40, 190, 196, [-1, 7, -1, 12], [{ a: 2, b: 1, c: 11, label: "2x + y = 11", at: 0.32, dy: -6 }, { a: 1, b: -1, c: 1, label: "x − y = 1", color: L, at: 0.62, dy: 18 }], [{ x: 4, y: 3, label: "?", dx: 12, dy: -6 }], 2),
    "Hệ số của y là 1 và −1 nên cộng vế theo vế để còn một ẩn x.");
  put("g9-v1-c1-review19:example:1",
    title("2y và −2y đối nhau: cộng vế theo vế") +
    card(18, 44, 190, 172, ["x + 2y = 8", "3x − 2y = 8", "—", { t: "4x = 16", c: O }, { t: "x = ?, y = ?", c: O }], { top: 34, gap: 30, size: 16 }) +
    text(34, 78, "+", 20, O) +
    plane(220, 40, 190, 196, [-1, 7, -2, 6], [{ a: 1, b: 2, c: 8, label: "x + 2y = 8", at: 0.2, dy: -6 }, { a: 3, b: -2, c: 8, label: "3x − 2y = 8", color: L, at: 0.3, dy: 4 }], [{ x: 4, y: 2, label: "?", dx: 12, dy: -6 }], 2),
    "Cộng hai phương trình khử được 2y, tìm x trước rồi thay lại để tìm y.");
  put("g9-v1-c1-review19:quiz",
    title("Hai đường biểu diễn trùng nhau") +
    plane(40, 40, 230, 196, [-1, 5, -1, 5], [{ a: 1, b: 1, c: 3, width: 6, color: A, label: "x + y = 3", at: 0.15, dy: -8 }, { a: 2, b: 2, c: 6, dash: "6 5", color: G, label: "2x + 2y = 6", at: 0.85, dy: -10 }], [], 1) +
    card(286, 80, 120, 110, ["Mỗi điểm", "trên đường", "là chung?", { t: "Đếm số nghiệm", size: 12, c: O }], { gap: 22, size: 14 }),
    "Ví dụ: x + y = 3 và 2x + 2y = 6 có cùng một đường biểu diễn. Hãy nghĩ xem hai đường có bao nhiêu điểm chung.");

  put("g9-v1-b3:example:0",
    title("14 vé: người lớn 50 nghìn, trẻ em 30 nghìn") +
    (() => {
      let out = "";
      for (let i = 0; i < 14; i++) {
        const x = 22 + i * 27;
        out += rect(x, 50, 23, 40, i < 14 ? M : B, G, 4) + text(x + 11.5, 75, "30", 11);
      }
      return out;
    })() +
    text(210, 112, "Nếu cả 14 vé đều là vé trẻ em: 14 × 30 = 420 nghìn đồng", 13) +
    rect(40, 128, 252, 30, B, L, 4) + text(166, 148, "420", 14) + rect(292, 128, 88, 30, A, O, 4) + text(336, 148, "thiếu 160", 13) +
    hbrace(40, 380, 162, "580 nghìn đồng", true, G) +
    card(60, 206, 300, 32, [{ t: "Đổi 1 vé trẻ em → người lớn: thêm 20 nghìn. Đổi ? vé", size: 12 }], { top: 21 }),
    "Lập hệ x + y = 14 và 50x + 30y = 580; mỗi vé người lớn đắt hơn vé trẻ em 20 nghìn đồng.");
  put("g9-v1-b3:quiz",
    title("Tổng 18, hiệu 4") +
    text(46, 82, "Số lớn", 13, G, "end") + rect(56, 62, 160, 32, M, G, 4) + rect(216, 62, 64, 32, A, O, 4) + text(248, 83, "4", 14, O) + text(136, 83, "?", 15, O) +
    text(46, 134, "Số nhỏ", 13, L, "end") + rect(56, 114, 160, 32, B, L, 4) +
    line(216, 100, 216, 152, O, 1.5, "4 3") +
    `<path d="M300 62 Q312 62 312 74 L312 98 Q312 104 320 104 Q312 104 312 110 L312 134 Q312 146 300 146" fill="none" stroke="${G}" stroke-width="2"/>` + text(352, 110, "18", 16, G) +
    card(80, 172, 260, 54, ["Hiệu 4 là phần dôi ra của số lớn", { t: "Số lớn = ?", c: O }], { top: 22, gap: 22, size: 14 }),
    "Sơ đồ đoạn thẳng: hai đoạn cộng lại bằng 18, đoạn trên dài hơn đoạn dưới 4.");

  put("g9-v1-c1-review24:example:0",
    title("Hai lớp có tổng 72 học sinh") +
    text(46, 82, "Lớp A", 13, G, "end") + rect(56, 62, 200, 32, M, G, 4) + rect(256, 62, 40, 32, A, O, 4) + text(276, 83, "6", 14, O) + text(156, 83, "a", 15) +
    text(46, 134, "Lớp B", 13, L, "end") + rect(56, 114, 200, 32, B, L, 4) + text(156, 135, "b", 15) +
    `<path d="M310 62 Q322 62 322 74 L322 98 Q322 104 330 104 Q322 104 322 110 L322 134 Q322 146 310 146" fill="none" stroke="${G}" stroke-width="2"/>` + text(362, 110, "72", 16, G) +
    card(40, 166, 340, 66, ["a + b = 72;  a − b = 6", { t: "Cộng: 2a = 78 → a = ?, b = ?", c: O }], { top: 25, gap: 26, size: 15 }),
    "Lớp A hơn lớp B 6 học sinh: bỏ phần dôi 6 thì còn hai phần bằng nhau.");
  put("g9-v1-c1-review24:example:1",
    title("Hai phương trình cùng có y: trừ vế theo vế") +
    card(18, 44, 190, 172, ["3x + y = 13", "x + y = 7", "—", { t: "2x = 6", c: O }, { t: "x = ?, y = ?", c: O }], { top: 34, gap: 30, size: 16 }) +
    text(34, 78, "−", 20, O) +
    plane(220, 40, 190, 196, [-1, 6, -1, 9], [{ a: 3, b: 1, c: 13, label: "3x + y = 13", at: 0.3, dy: -2 }, { a: 1, b: 1, c: 7, label: "x + y = 7", color: L, at: 0.85, dy: -8 }], [{ x: 3, y: 4, label: "?", dx: 12, dy: -6 }], 2),
    "Hệ số của y giống nhau nên trừ hai phương trình để khử y.");
  put("g9-v1-c1-review24:quiz",
    title("Hệ x + y = 3; x + y = 4") +
    card(40, 52, 150, 60, ["x + y = 3"], { top: 37, size: 18 }) +
    card(230, 52, 150, 60, ["x + y = 4"], { top: 37, size: 18, fill: B, stroke: L }) +
    arrow(115, 116, 190, 156) + arrow(305, 116, 230, 156, L) +
    card(130, 158, 160, 56, ["cùng một tổng x + y", { t: "= 3 và = 4 ?", c: O }], { top: 22, gap: 22, size: 14 }),
    "Hai phương trình có cùng vế trái x + y nhưng vế phải khác nhau. Hãy xét xem có cặp số nào thỏa cả hai.");

  // ---------- Chương II: Phương trình và bất phương trình bậc nhất một ẩn ----------
  put("g9-v1-b4:example:0",
    title("Tích bằng 0 khi một thừa số bằng 0") +
    tree("(2x − 6)(x + 4) = 0", "2x − 6 = 0", "x + 4 = 0", "x = ?", "x = ?") +
    note("Giải lần lượt từng phương trình bậc nhất"),
    "Tách phương trình tích thành hai phương trình bậc nhất rồi gộp các nghiệm.");
  put("g9-v1-b4:example:1",
    title("Điều kiện trước, khử mẫu sau") +
    card(30, 44, 160, 70, ["(x + 1)/(x − 2) = 3"], { top: 44, size: 17 }) +
    card(230, 44, 160, 70, ["Điều kiện:", { t: "x − 2 ≠ 0", c: O }], { top: 28, gap: 26 }) +
    numberLine(40, 380, 150, -1, 5, { marks: [{ v: 2, fill: false, label: "loại x = 2" }] }) +
    chain(210, ["x + 1 = 3(x − 2)", { op: "giải" }, "x = ?"], 15, 64),
    "Nhân hai vế với x − 2 (khác 0), giải ra x rồi kiểm tra nghiệm có khác 2 không.");
  put("g9-v1-b4:quiz",
    title("Biểu thức có x ở mẫu") +
    text(150, 132, "1/(x + 3)", 40) +
    rect(98, 126, 104, 42, "none", O, 10, "5 4") + arrow(250, 147, 208, 147) +
    card(256, 120, 150, 76, ["Mẫu thức", { t: "x + 3 phải ... ?", c: O }], { gap: 26, top: 30, size: 14 }),
    "Phân thức chỉ có nghĩa khi mẫu khác 0. Hãy xét mẫu x + 3.");

  put("g9-v1-b5:example:0",
    title("Từ a < 4 đến 3a + 2") +
    numberLine(30, 390, 78, -1, 6, { ray: { v: 4, dir: -1 }, marks: [{ v: 4, fill: false, label: "a < 4" }] }) +
    chain(170, ["a < 4", { op: "× 3 (dương)" }, "3a < 12", { op: "+ 2" }, "3a + 2 < ?"], 15, 82) +
    note("Nhân với số dương hoặc cộng thêm: giữ nguyên chiều"),
    "Nhân hai vế với 3 > 0 rồi cộng 2 vào hai vế, chiều bất đẳng thức không đổi.");
  put("g9-v1-b5:example:1",
    title("Từ x ≥ 5 đến −2x") +
    numberLine(30, 390, 78, 2, 9, { ray: { v: 5, dir: 1 }, marks: [{ v: 5, fill: true, label: "x ≥ 5" }] }) +
    chain(160, ["x ≥ 5", { op: "× (−2)", c: O }, "−2x ? −10"], 16, 90) +
    card(80, 196, 260, 38, [{ t: "Nhân với số âm: phải đảo chiều!", c: O, size: 14 }], { top: 25, fill: "#fbeedd", stroke: O }),
    "Số −2 âm nên khi nhân hai vế với −2 phải đổi dấu ≥ thành dấu ngược lại.");
  put("g9-v1-b5:quiz",
    title("Cho a < b, nhân hai vế với −1") +
    numberLine(30, 390, 96, -5, 5, { labels: [0], marks: [{ v: 1, label: "a" }, { v: 3, label: "b" }] }) +
    chain(170, ["a < b", { op: "× (−1)", c: O }, "−a ? −b"], 16, 90) +
    note("Nhân với số âm thì chiều bất đẳng thức thế nào?"),
    "Điểm a nằm bên trái b. Nghĩ xem nhân với −1 ảnh hưởng thế nào đến chiều của bất đẳng thức.");

  put("g9-v1-c2-review36:example:0",
    title("Tích bằng 0: tách hai trường hợp") +
    tree("(x − 5)(3x + 6) = 0", "x − 5 = 0", "3x + 6 = 0", "x = ?", "x = ?") +
    note("Mỗi thừa số cho một phương trình bậc nhất"),
    "Cho từng thừa số bằng 0, giải hai phương trình bậc nhất rồi kết luận.");
  put("g9-v1-c2-review36:example:1",
    title("Biết t < −1, so sánh 4 − 3t với 7") +
    numberLine(30, 390, 78, -5, 2, { ray: { v: -1, dir: -1 }, marks: [{ v: -1, fill: false, label: "t < −1" }] }) +
    chain(165, ["t < −1", { op: "× (−3)", c: O }, "−3t ? 3", { op: "+ 4" }, "4 − 3t ? 7"], 15, 70) +
    note("Nhân với −3 phải đảo chiều; cộng 4 giữ nguyên chiều"),
    "Nhân hai vế với −3 (âm) thì đổi chiều, sau đó cộng 4 vào hai vế.");
  put("g9-v1-c2-review36:quiz",
    title("Từ m ≥ 2 suy ra về −4m") +
    numberLine(30, 390, 90, -1, 6, { ray: { v: 2, dir: 1 }, marks: [{ v: 2, fill: true, label: "m ≥ 2" }] }) +
    chain(180, ["m ≥ 2", { op: "× (−4)", c: O }, "−4m ? −8"], 16, 90) +
    note("−4 là số âm"),
    "Nhân hai vế của m ≥ 2 với −4 rồi xác định dấu bất đẳng thức mới.");

  put("g9-v1-b6:example:0",
    title("Giải −3x + 9 ≤ 0") +
    chain(76, ["−3x + 9 ≤ 0", { op: "− 9" }, "−3x ≤ −9", { op: ": (−3)", c: O }, "x ? 3"], 15, 64) +
    card(110, 108, 200, 34, [{ t: "Chia cho số âm: đảo chiều", c: O, size: 13 }], { top: 22, fill: "#fbeedd", stroke: O }) +
    numberLine(30, 390, 190, -1, 7, { marks: [{ v: 3, fill: true }] }) +
    note("Tập nghiệm nằm về phía nào của 3?"),
    "Chuyển 9 sang vế phải, chia cho −3 và đổi chiều, rồi biểu diễn trên trục số.");
  put("g9-v1-b6:example:1",
    title("100 nghìn đồng: 1 bút 16 nghìn và n quyển vở 12 nghìn") +
    rect(30, 70, 360, 40, "#ffffff", G, 4) +
    rect(30, 70, 57.6, 40, A, O, 4) + text(58.8, 95, "bút 16", 12) +
    (() => {
      let out = "";
      for (let i = 0; i < 7; i++) {
        const x = 87.6 + i * 43.2;
        out += rect(x, 70, 43.2, 40, M, G, 3) + text(x + 21.6, 95, "12", 12);
      }
      return out;
    })() +
    hbrace(30, 390, 116, "100 nghìn đồng", true, G) +
    card(60, 170, 300, 60, ["12n + 16 ≤ 100", { t: "12n ≤ 84 → n ≤ ?", c: O }], { top: 24, gap: 26 }),
    "Phần tiền còn lại sau khi mua bút là 84 nghìn đồng; xem chia được nhiều nhất mấy phần 12 nghìn.");
  put("g9-v1-b6:quiz",
    title("Giải 2x − 5 > 1") +
    chain(84, ["2x − 5 > 1", { op: "+ 5" }, "2x > ?", { op: ": 2" }, "x ... ?"], 16, 62) +
    numberLine(30, 390, 180, -1, 6) +
    note("Chia cho 2 > 0 thì giữ nguyên chiều"),
    "Chuyển −5 sang vế phải, chia hai vế cho 2 rồi biểu diễn tập nghiệm trên trục số.");

  put("g9-v1-c2-review42:example:0",
    title("Giải 2/(x − 1) = 1") +
    card(30, 44, 160, 70, ["2/(x − 1) = 1"], { top: 44, size: 18 }) +
    card(230, 44, 160, 70, ["Điều kiện:", { t: "x ≠ 1", c: O }], { top: 28, gap: 26 }) +
    numberLine(40, 380, 150, -1, 5, { marks: [{ v: 1, fill: false, label: "loại x = 1" }] }) +
    chain(210, ["2 = x − 1", { op: "giải" }, "x = ?"], 16, 64),
    "Nhân hai vế với x − 1 ≠ 0, giải ra x rồi đối chiếu với điều kiện x ≠ 1.");
  put("g9-v1-c2-review42:example:1",
    title("Giải 5 − 2x > 11") +
    chain(76, ["5 − 2x > 11", { op: "− 5" }, "−2x > 6", { op: ": (−2)", c: O }, "x ? −3"], 15, 64) +
    card(110, 108, 200, 34, [{ t: "Chia cho số âm: đảo chiều", c: O, size: 13 }], { top: 22, fill: "#fbeedd", stroke: O }) +
    numberLine(30, 390, 190, -6, 2, { marks: [{ v: -3, fill: false, label: "−3", dy: -14 }] }) +
    note("Dấu > là dấu ngặt nên −3 không thuộc tập nghiệm"),
    "Chuyển 5 sang vế phải, chia cho −2 và đổi chiều; −3 được vẽ bằng chấm rỗng vì không lấy dấu bằng.");
  put("g9-v1-c2-review42:quiz",
    title("Biểu diễn x ≤ 4 trên trục số") +
    numberLine(30, 390, 110, -1, 7, { ray: { v: 4, dir: -1 }, marks: [{ v: 4, fill: "?", label: "đầu mút 4", dy: -18 }] }) +
    card(40, 160, 160, 60, ["Dấu ≤", { t: "có lấy x = 4?", c: O, size: 13 }], { top: 24, gap: 24 }) +
    `<circle cx="250" cy="190" r="6" fill="#ffffff" stroke="${O}" stroke-width="2.5"/>` + text(266, 195, "chấm rỗng", 13, I, "start") +
    `<circle cx="250" cy="214" r="6" fill="${O}" stroke="${O}" stroke-width="2.5"/>` + text(266, 219, "chấm đặc", 13, I, "start"),
    "Miền x ≤ 4 là tia hướng sang trái. Hãy nghĩ xem điểm 4 có thuộc miền nghiệm không.");

  // ---------- Chương III: Căn bậc hai và căn bậc ba ----------
  put("g9-v1-b7:example:0",
    title("Căn bậc hai: cạnh của hình vuông") +
    grid(40, 50, 9, 9, 17) + text(116.5, 223, "cạnh ?", 14, O) + text(116.5, 44, "diện tích 81", 13, G) +
    grid(250, 72, 6, 6, 17, 0, 0, A) + text(301, 196, "cạnh ?", 14, O) + text(301, 64, "(−6)² = 36", 13, G) +
    card(236, 204, 130, 34, [{ t: "√((−6)²) = √36", size: 13 }], { top: 22 }),
    "√81 là độ dài cạnh hình vuông diện tích 81; với √((−6)²) hãy tính (−6)² = 36 trước. Căn bậc hai số học luôn không âm.");
  put("g9-v1-b7:example:1",
    title("√(2x − 8) xác định khi nào?") +
    text(210, 90, "√(2x − 8)", 30) +
    rect(160, 58, 118, 44, "none", O, 8, "5 4") +
    tag(220, 126, "biểu thức dưới căn phải ≥ 0", O, 14) +
    chain(170, ["2x − 8 ≥ 0", { op: "+ 8" }, "2x ≥ 8", { op: ": 2" }, "x ≥ ?"], 15, 56) +
    numberLine(30, 390, 222, 0, 8),
    "Biểu thức dưới dấu căn bậc hai phải không âm; giải bất phương trình 2x − 8 ≥ 0.");
  put("g9-v1-b7:quiz",
    title("Thử √(x²) với vài giá trị của x") +
    (() => {
      let out = rect(40, 50, 340, 150, "#ffffff", G, 8) + line(40, 80, 380, 80, G, 1.5) + line(110, 50, 110, 200, G, 1) + line(200, 50, 200, 200, G, 1) + line(290, 50, 290, 200, G, 1) +
        text(75, 71, "x", 14, G) + text(155, 71, "x²", 14, G) + text(245, 71, "√(x²)", 14, G) + text(335, 71, "so với x", 13, G);
      [["3", "9"], ["−3", "9"], ["−5", "25"], ["0", "0"]].forEach((r, i) => {
        const yy = 106 + i * 28;
        out += text(75, yy, r[0], 15) + text(155, yy, r[1], 15) + text(245, yy, "?", 15, O) + text(335, yy, "?", 15, O);
      });
      return out;
    })() +
    note("Nhớ: căn bậc hai số học không bao giờ âm"),
    "Điền cột √(x²) cho từng giá trị x, cả x dương và x âm, rồi tìm quy luật chung.");

  put("g9-v1-b8:example:0",
    title("72 = 36 × 2") +
    grid(40, 50, 6, 6, 22) + text(106, 200, "36 = 6²", 15, G) +
    text(195, 125, "× 2", 24, O) +
    card(240, 60, 160, 130, ["√72", "= √36 × √2", { t: "= ? × √2", c: O }], { top: 34, gap: 34, size: 17 }) +
    note("Tách 72 thành tích có một thừa số là số chính phương"),
    "Viết 72 = 36 × 2 với 36 là số chính phương rồi khai căn từng thừa số.");
  put("g9-v1-b8:example:1",
    title("√(49/100): so sánh hai hình vuông") +
    grid(30, 44, 10, 10, 17, 7, 7) +
    text(89.5, 228, "7 ô", 13, O) +
    text(115, 244, "cạnh hình lớn: 10 ô", 12, G) +
    card(236, 60, 168, 140, ["√(49/100)", "= √49/√100", { t: "= ?", c: O }], { top: 36, gap: 42, size: 17 }),
    "Hình vuông cam có diện tích 49 ô, hình lớn có 100 ô; căn của thương bằng thương các căn.");
  put("g9-v1-b8:quiz",
    title("√12 × √3 = √(12 × 3)") +
    grid(30, 70, 12, 3, 22) +
    text(162, 62, "12 ô", 13, G) + text(304, 106, "3 ô", 13, G, "start") +
    card(90, 160, 240, 64, ["12 × 3 = ? ô vuông", { t: "Xếp thành hình vuông cạnh ?", c: O, size: 13 }], { top: 26, gap: 24, size: 15 }),
    "Gộp hai căn thành căn của tích 12 × 3, rồi tìm số không âm có bình phương bằng tích đó.");

  put("g9-v1-c3-review52:example:0",
    title("98 = 49 × 2") +
    grid(28, 46, 7, 7, 22) + text(105, 216, "49 = 7²", 15, G) +
    text(210, 125, "× 2", 24, O) +
    card(250, 60, 150, 130, ["√98", "= √49 × √2", { t: "= ? × √2", c: O }], { top: 34, gap: 34, size: 17 }),
    "Tách 98 thành 49 × 2, đưa thừa số 49 = 7² ra ngoài dấu căn.");
  put("g9-v1-c3-review52:example:1",
    title("√75/√3 = √(75 : 3)") +
    [0, 1, 2].map(k => grid(18 + k * 88, 66, 5, 5, 15, k === 0 ? 5 : 0, k === 0 ? 5 : 0)).join("") +
        text(140, 166, "75 ô chia thành 3 phần, mỗi phần 25 ô", 13) +
    card(292, 54, 116, 92, ["√(75/3)", { t: "= √25 = ?", c: O }], { top: 34, gap: 34, size: 15 }) +
    note("Mỗi phần là hình vuông 5 × 5 ô"),
    "Chia 75 cho 3 trước: mỗi phần 25 ô ghép thành một hình vuông, rồi khai căn.");
  put("g9-v1-c3-review52:quiz",
    title("Tách √(9x²) thành tích hai căn") +
    text(210, 80, "√(9x²) = √9 × √(x²)", 22) +
    card(50, 110, 140, 70, ["√9 = ?"], { top: 42, size: 18 }) +
    card(230, 110, 140, 70, ["√(x²) = ?"], { top: 42, size: 18, fill: B, stroke: L }) +
    note("x có thể âm"),
    "Khai căn từng thừa số; nhớ rằng x có thể là số âm.");

  put("g9-v1-b9:example:0",
    title("Đưa thừa số ra ngoài dấu căn") +
    card(20, 42, 180, 62, ["√18 = √(9 × 2) = 3√2"], { top: 37, size: 14 }) +
    card(220, 42, 180, 62, ["√8 = √(4 × 2) = 2√2"], { top: 37, size: 14, fill: B, stroke: L }) +
    text(26, 145, "2√18:", 14, G, "start") + blocks(80, 124, 6, "√2") +
    text(26, 195, "− √8:", 14, O, "start") + blocks(80, 174, 2, "√2", 2, B) +
    note("Còn lại bao nhiêu khối √2?"),
    "2√18 gồm 6 khối √2, √8 gồm 2 khối √2; bỏ đi 2 khối để rút gọn.");
  put("g9-v1-b9:example:1",
    title("Nhân tử và mẫu với biểu thức liên hợp") +
    text(210, 98, "1/(√3 − 1) × (√3 + 1)/(√3 + 1)", 22) +
    card(60, 134, 300, 92, ["Mẫu: (√3 − 1)(√3 + 1)", "= (√3)² − 1² = 3 − 1", { t: "Kết quả: (√3 + 1)/?", c: O }], { top: 26, gap: 28, size: 15 }),
    "Nhân cả tử và mẫu với √3 + 1 để dùng hằng đẳng thức (a − b)(a + b) = a² − b², làm mất căn ở mẫu.");
  put("g9-v1-b9:quiz",
    title("Tính √50 + √8") +
    card(30, 50, 170, 74, ["√50 = √(25 × 2)", { t: "= ? √2", c: O }], { top: 30, gap: 28 }) +
    card(220, 50, 170, 74, ["√8 = √(4 × 2)", { t: "= ? √2", c: O }], { top: 30, gap: 28, fill: B, stroke: L }) +
    text(210, 168, "? √2 + ? √2", 22, O) +
    note("Chỉ cộng được các căn thức đồng dạng"),
    "Tách 50 và 8 thành tích có số chính phương, đưa ra ngoài căn rồi cộng các hạng tử chứa √2.");

  put("g9-v1-b10:example:0",
    title("Căn bậc ba: cạnh của hình lập phương") +
    cube(50, 92, 120, 6) + text(110, 232, "cạnh 6", 14, G) +
        text(130, 50, "6³ = 216 khối nhỏ", 13, G) +
    card(250, 70, 150, 120, ["6³ = 216", { t: "(?)³ = −216", c: O }, { t: "Lũy thừa bậc ba của", size: 12 }, { t: "số âm là số âm", size: 12 }], { top: 30, gap: 26 }),
    "Hình lập phương cạnh 6 có 216 khối nhỏ; tìm số có lập phương bằng −216.");
  put("g9-v1-b10:example:1",
    title("Tách 54x³ = 27 × 2 × x³") +
    card(20, 50, 110, 70, ["∛27", { t: "= ?", c: O }], { top: 28, gap: 28 }) +
    card(155, 50, 110, 70, ["∛2", { t: "giữ nguyên", size: 13 }], { top: 28, gap: 28, fill: B, stroke: L }) +
    card(290, 50, 110, 70, ["∛(x³)", { t: "= ?", c: O }], { top: 28, gap: 28 }) +
    text(142.5, 91, "×", 18, O) + text(277.5, 91, "×", 18, O) +
    text(210, 168, "∛(54x³) = ∛27 × ∛2 × ∛(x³)", 18) +
    note("Căn bậc ba khai được với mọi số thực, kể cả số âm"),
    "Tách 54x³ thành tích, khai căn bậc ba từng thừa số: 27 = 3³ và x³ là lập phương của x.");
  put("g9-v1-b10:quiz",
    title("∛(−8/27): căn bậc ba của tử và mẫu") +
    cube(40, 90, 70, 2) + text(75, 186, "8 khối, cạnh ?", 13, G) +
    cube(160, 86, 90, 3) + text(205, 200, "27 khối, cạnh ?", 13, G) +
    card(306, 76, 104, 100, ["Dấu âm:", { t: "(?)³ < 0", c: O }, { t: "cơ số ?", size: 13 }], { top: 28, gap: 28, size: 14 }),
    "Tìm căn bậc ba của 8 và của 27, rồi xét dấu: lập phương của số âm là số âm.");

  put("g9-v1-c3-review63:example:0",
    title("Đưa về cùng √3") +
    card(20, 42, 180, 62, ["√48 = √(16 × 3)"], { top: 37, size: 15 }) +
    card(220, 42, 180, 62, ["√27 = √(9 × 3)"], { top: 37, size: 15, fill: B, stroke: L }) +
    text(26, 145, "√48:", 14, G, "start") + blocks(70, 124, 4, "√3") +
    text(26, 195, "√27:", 14, L, "start") + blocks(70, 174, 3, "√3", 0, B) +
    note("Tổng cộng có bao nhiêu khối √3?"),
    "√48 = 4√3 là 4 khối √3, √27 = 3√3 là 3 khối √3; đếm tổng số khối.");
  put("g9-v1-c3-review63:example:1",
    title("Tính ∛(−64) + √16") +
    card(30, 48, 165, 70, ["(?)³ = −64", { t: "∛(−64) = ?", c: O }], { top: 28, gap: 28 }) +
    card(225, 48, 165, 70, ["?² = 16, ? ≥ 0", { t: "√16 = ?", c: O }], { top: 28, gap: 28, fill: B, stroke: L }) +
    numberLine(30, 390, 180, -5, 5, { marks: [{ v: 0, label: "bắt đầu từ 0", color: G }] }) +
    note("Đi sang trái rồi đi sang phải trên trục số"),
    "Căn bậc ba của số âm là số âm; căn bậc hai số học là số không âm. Cộng hai kết quả trên trục số.");
  put("g9-v1-c3-review63:quiz",
    title("Xét từng biểu thức") +
    (() => {
      let out = rect(40, 46, 340, 160, "#ffffff", G, 8) + line(40, 76, 380, 76, G, 1.5) + line(150, 46, 150, 206, G, 1) + line(240, 46, 240, 206, G, 1) +
        text(95, 67, "Biểu thức", 13, G) + text(195, 67, "Loại căn", 13, G) + text(310, 67, "Số dưới căn", 13, G);
      [["∛(−1)", "bậc ba", "−1"], ["√0", "bậc hai", "0"], ["√(−1)", "bậc hai", "−1"], ["∛0", "bậc ba", "0"]].forEach((r, i) => {
        const yy = 104 + i * 30;
        out += text(95, yy, r[0], 16) + text(195, yy, r[1], 14) + text(310, yy, r[2], 15);
      });
      return out;
    })() +
    note("Căn nào cần số dưới căn không âm?"),
    "So sánh điều kiện xác định của căn bậc hai và căn bậc ba với số dưới dấu căn.");

  put("g9-v1-c3-review65:example:0",
    title("Tính √((−9)²) − ∛(−27)") +
    card(20, 46, 180, 82, ["√((−9)²) = √81", { t: "= ?", c: O }], { top: 32, gap: 30 }) +
    card(220, 46, 180, 82, ["(?)³ = −27", { t: "∛(−27) = ?", c: O }], { top: 32, gap: 30, fill: B, stroke: L }) +
    text(210, 172, "? − (?)", 24, O) +
    note("Trừ một số âm bằng cộng với số đối của nó"),
    "Bình phương trước rồi khai căn bậc hai (kết quả không âm); căn bậc ba của −27 là số âm.");
  put("g9-v1-c3-review65:example:1",
    title("Đưa về cùng √5") +
    card(20, 42, 180, 62, ["√125 = √(25 × 5)"], { top: 37, size: 15 }) +
    card(220, 42, 180, 62, ["√20 = √(4 × 5)"], { top: 37, size: 15, fill: B, stroke: L }) +
    text(22, 145, "√125:", 14, G, "start") + blocks(72, 124, 5, "√5") +
    text(22, 195, "− 2√20:", 14, O, "start") + blocks(82, 174, 4, "√5", 4, B) +
    note("5√5 bỏ đi 4√5 còn lại bao nhiêu?"),
    "√125 = 5√5 và 2√20 = 2 × 2√5 = 4√5; trừ các khối √5 cho nhau.");
  put("g9-v1-c3-review65:quiz",
    title("√(x − 7) xác định khi nào?") +
    text(210, 86, "√(x − 7)", 32) +
    rect(165, 52, 104, 46, "none", O, 8, "5 4") +
    tag(210, 128, "x − 7 cần thỏa điều kiện gì?", O, 14) +
    numberLine(30, 390, 190, 3, 11, { marks: [{ v: 7, fill: "?", label: "7", dy: -18 }] }),
    "Biểu thức dưới căn bậc hai phải không âm; xét x − 7 và vị trí của x so với 7.");

  // ---------- Hoạt động: pha chế dung dịch ----------
  put("g9-v1-cactivities-activity114:example:0",
    title("Trộn hai dung dịch muối") +
    beaker(30, 64, 80, 110, 0.4) + salt(32, 130, 76, 40, 8) + text(70, 196, "200 g, 8%", 13) + text(70, 214, "muối: 16 g", 12, O) +
    text(132, 130, "+", 24, O) +
    beaker(150, 64, 90, 110, 0.6) + salt(152, 110, 86, 60, 5) + text(195, 196, "300 g, 3%", 13) + text(195, 214, "muối: 9 g", 12, O) +
    arrow(256, 122, 290, 122) +
    beaker(300, 54, 100, 120, 0.85) + salt(302, 74, 96, 96, 12) + text(350, 196, "500 g, ?%", 13) + text(350, 214, "muối: ? g", 12, O) +
    note("Nồng độ = khối lượng muối : khối lượng dung dịch × 100%"),
    "Lượng muối trong hỗn hợp bằng tổng lượng muối của hai cốc; khối lượng dung dịch là 200 + 300.");
  put("g9-v1-cactivities-activity114:example:1",
    title("Thêm nước: lượng muối không đổi") +
    beaker(40, 70, 90, 110, 0.5) + salt(42, 128, 86, 48, 8) + text(85, 200, "100 g, 12%", 13) + text(85, 218, "muối 12 g", 12, O) +
    `<path d="M178 70 Q186 84 178 92 Q170 84 178 70 Z" fill="${L}"/>` + text(178, 112, "+ ? g nước", 13, L) + arrow(150, 128, 206, 128, L) +
    beaker(220, 50, 130, 130, 0.78) + salt(222, 82, 126, 94, 8) + text(285, 200, "? g, 8%", 13) + text(285, 218, "muối vẫn 12 g", 12, O) +
    note("8% của khối lượng mới phải bằng 12 g"),
    "Khi thêm nước, khối lượng muối giữ nguyên 12 g; tìm khối lượng dung dịch mới để muối chiếm 8%.");
  put("g9-v1-cactivities-activity114:quiz",
    title("100 g dung dịch nồng độ 5%") +
    beaker(30, 70, 110, 130, 0.75) + text(85, 222, "100 g dung dịch", 13) +
    grid(190, 52, 10, 10, 15) + text(265, 216, "100 ô, mỗi ô = 1 g", 13, G) +
    tag(265, 240, "5% là bao nhiêu ô?", O, 13),
    "5% nghĩa là 5 phần trong 100 phần khối lượng dung dịch.");

  window.GeometryExercises.register(9, registry);
})();
