(() => {
  "use strict";
  const G = "#16766a", O = "#94520f", I = "#213c44", M = "#dceee3", B = "#e3edf7", A = "#e4ac62", L = "#829ebe";
  const text = (x, y, value, size = 14, color = I, anchor = "middle") =>
    window.MathFormat.svgText(x, y, value, size, color, anchor);
  const line = (x1, y1, x2, y2, color = G, width = 2, dash = "") =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const rect = (x, y, w, h, fill = M, stroke = G, r = 0, width = 2) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
  const circle = (x, y, r, fill = "none", stroke = G, width = 2) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
  const arrowHead = (x, y, angle, color = I) => {
    const p = d => `${x - 8 * Math.cos(angle + d)},${y - 8 * Math.sin(angle + d)}`;
    return `<polygon points="${x},${y} ${p(0.4)} ${p(-0.4)}" fill="${color}"/>`;
  };
  const arrow = (x1, y1, x2, y2, color = I) =>
    line(x1, y1, x2, y2, color, 2) + arrowHead(x2, y2, Math.atan2(y2 - y1, x2 - x1), color);

  // Rounded box with left-aligned lines of text.
  function panel(x, y, w, lines, opts = {}) {
    const gap = opts.gap || 24, size = opts.size || 13;
    const h = opts.h || lines.length * gap + 14;
    let s = rect(x, y, w, h, opts.fill || "#fbfaf4", opts.stroke || A, 10);
    lines.forEach((value, i) => {
      if (!value) return;
      const item = typeof value === "string" ? { v: value } : value;
      s += text(opts.center ? x + w / 2 : x + 12, y + 26 + i * gap, item.v, item.size || size,
        item.c || I, opts.center ? "middle" : "start");
    });
    return s;
  }

  // Coordinate plane: returns markup plus coordinate maps.
  function plane(o) {
    const [x0, y0, w, h] = o.box || [24, 14, 236, 216];
    const [xa, xb] = o.x, [ya, yb] = o.y;
    const X = v => x0 + (v - xa) / (xb - xa) * w;
    const Y = v => y0 + (yb - v) / (yb - ya) * h;
    let s = rect(x0, y0, w, h, "#f7fbf9", "#c9ddd6", 6, 1);
    const sx = o.sx || 1, sy = o.sy || 1;
    for (let v = Math.ceil(xa / sx) * sx; v <= xb; v += sx) {
      if (Math.abs(v) < 1e-9) continue;
      s += line(X(v), y0 + 2, X(v), y0 + h - 2, "#e2ece8", 1);
    }
    for (let v = Math.ceil(ya / sy) * sy; v <= yb; v += sy) {
      if (Math.abs(v) < 1e-9) continue;
      s += line(x0 + 2, Y(v), x0 + w - 2, Y(v), "#e2ece8", 1);
    }
    s += arrow(x0 + 4, Y(0), x0 + w - 2, Y(0)) + arrow(X(0), y0 + h - 4, X(0), y0 + 2);
    s += text(x0 + w - 8, Y(0) - 8, "x", 13) + text(X(0) + 11, y0 + 14, "y", 13) + text(X(0) - 9, Y(0) + 15, "O", 12);
    (o.xl || []).forEach(v => { s += line(X(v), Y(0) - 3, X(v), Y(0) + 3, I, 1.5) + text(X(v), Y(0) + 16, String(v).replace("-", "−"), 11); });
    (o.yl || []).forEach(v => { s += line(X(0) - 3, Y(v), X(0) + 3, Y(v), I, 1.5) + text(X(0) - 7, Y(v) + 4, String(v).replace("-", "−"), 11, I, "end"); });
    (o.fns || []).forEach(fn => {
      let segs = [], cur = [];
      for (let i = 0; i <= 160; i++) {
        const xv = xa + (xb - xa) * i / 160, yv = fn.f(xv);
        if (yv >= ya && yv <= yb) cur.push(`${X(xv).toFixed(1)},${Y(yv).toFixed(1)}`);
        else if (cur.length) { segs.push(cur); cur = []; }
      }
      if (cur.length) segs.push(cur);
      segs.forEach(c => { if (c.length > 1) s += `<polyline points="${c.join(" ")}" fill="none" stroke="${fn.c || G}" stroke-width="2.5"${fn.dash ? ` stroke-dasharray="${fn.dash}"` : ""}/>`; });
      if (fn.label) s += text(X(fn.label[0]), Y(fn.label[1]), fn.name, 13, fn.c || G);
    });
    (o.pts || []).forEach(p => {
      s += circle(X(p.x), Y(p.y), 4.5, p.c || O, "#ffffff", 1.5);
      if (p.l) s += text(X(p.x) + (p.dx || 0), Y(p.y) + (p.dy === undefined ? -10 : p.dy), p.l, 13, p.lc || O);
    });
    return { s, X, Y };
  }
  const guide = (P, x, y) => line(P.X(x), P.Y(0), P.X(x), P.Y(y), O, 1.5, "4 4") + line(P.X(0), P.Y(y), P.X(x), P.Y(y), O, 1.5, "4 4");

  function die(x, y, n, size = 40, fill = "#ffffff", stroke = G) {
    const pip = { 1: [[1, 1]], 2: [[0, 0], [2, 2]], 3: [[0, 0], [1, 1], [2, 2]], 4: [[0, 0], [2, 0], [0, 2], [2, 2]],
      5: [[0, 0], [2, 0], [1, 1], [0, 2], [2, 2]], 6: [[0, 0], [2, 0], [0, 1], [2, 1], [0, 2], [2, 2]] }[n];
    const step = size / 4;
    return rect(x, y, size, size, fill, stroke, 7) +
      pip.map(([c, r]) => `<circle cx="${x + step * (c + 1)}" cy="${y + step * (r + 1)}" r="${size / 14}" fill="${I}"/>`).join("");
  }
  const diceRow = (y, hi = [], cross = [], size = 42) => {
    let s = "";
    for (let n = 1; n <= 6; n++) {
      const x = 210 - 3 * (size + 14) + 7 + (n - 1) * (size + 14);
      s += die(x, y, n, size, hi.includes(n) ? "#f8e3c4" : "#ffffff", hi.includes(n) ? O : G);
      if (cross.includes(n)) s += line(x - 3, y - 3, x + size + 3, y + size + 3, "#c0392b", 3) + line(x + size + 3, y - 3, x - 3, y + size + 3, "#c0392b", 3);
      s += text(x + size / 2, y + size + 16, String(n), 12);
    }
    return s;
  };
  function cards(n, y, hi = [], perRow = 10) {
    const w = 32, h = 42, gap = 7;
    let s = "";
    for (let k = 1; k <= n; k++) {
      const row = Math.floor((k - 1) / perRow), col = (k - 1) % perRow;
      const count = Math.min(perRow, n - row * perRow);
      const x = 210 - (count * w + (count - 1) * gap) / 2 + col * (w + gap);
      const yy = y + row * (h + 10);
      const on = hi.includes(k);
      s += rect(x, yy, w, h, on ? "#f8e3c4" : B, on ? O : L, 5) + text(x + w / 2, yy + 27, String(k), 15);
    }
    return s;
  }
  const coin = (x, y, ch, r = 15) => circle(x, y, r, ch === "N" ? "#f8e3c4" : B, ch === "N" ? O : L) + text(x, y + 5, ch, 13);

  // Two-toss tree; leaves: array of 4 labels (or null to hide second level for S).
  function coinTree(leaves, opts = {}) {
    const root = [40, 128], l1 = [[140, 70], [140, 186]];
    const l2 = [[250, 40], [250, 100], [250, 156], [250, 216]];
    let s = text(40, 30, "Bắt đầu", 12) + circle(root[0], root[1], 6, I, I);
    s += text(140, 22, "Lần 1", 12, G) + text(250, 22, "Lần 2", 12, G);
    l1.forEach((p, i) => {
      s += line(root[0], root[1], p[0] - 16, p[1], opts.path && opts.path[0] === i ? O : G, opts.path && opts.path[0] === i ? 3 : 2);
      if (opts.prob) s += text((root[0] + p[0]) / 2 - 4, (root[1] + p[1]) / 2 + (i ? 22 : -10), "1/2", 15, O);
      s += coin(p[0], p[1], i ? "S" : "N");
    });
    l2.forEach((p, j) => {
      const parent = l1[j >> 1];
      if (opts.only !== undefined && (j >> 1) !== opts.only) {
        s += line(parent[0] + 16, parent[1], p[0] - 30, p[1], L, 1.5, "4 4") + text(p[0] - 14, p[1] + 5, "?", 14, L);
        return;
      }
      const onPath = opts.path && opts.path[0] === j >> 1 && opts.path[1] === (j & 1);
      s += line(parent[0] + 16, parent[1], p[0] - 16, p[1], onPath ? O : G, onPath ? 3 : 2);
      if (opts.prob) s += text((parent[0] + p[0]) / 2, (parent[1] + p[1]) / 2 + (j & 1 ? 16 : -6), "1/2", 14, O);
      s += coin(p[0], p[1], j & 1 ? "S" : "N");
      if (leaves) s += text(p[0] + 26, p[1] + 5, leaves[j], 14, onPath ? O : I, "start");
    });
    return s;
  }

  // Vertical bar chart.
  function bars(o) {
    const { x0, base, values, labels } = o;
    const bw = o.bw || 40, gap = o.gap || 24, scale = o.scale || 10;
    let s = line(x0 - 8, base, x0 + values.length * (bw + gap) + 4, base, I, 1.5);
    values.forEach((v, i) => {
      const x = x0 + i * (bw + gap), h = v * scale;
      const fill = (o.fills && o.fills[i]) || M, stroke = (o.strokes && o.strokes[i]) || G;
      if (h > 0) s += rect(x, base - h, bw, h, fill, stroke, 3);
      s += text(x + bw / 2, base - h - 7, o.top ? o.top[i] : String(v), 13, h > 0 ? I : O);
      s += text(x + bw / 2, base + 17, labels[i], 12);
    });
    return s;
  }

  // Simple table with header column.
  function table(x, y, cw, rows, opts = {}) {
    const rh = opts.rh || 30;
    let s = "";
    rows.forEach((row, r) => row.forEach((cell, c) => {
      const w = c === 0 ? (opts.hw || cw) : cw;
      const cx = c === 0 ? x : x + (opts.hw || cw) + (c - 1) * cw;
      const head = c === 0 || (opts.headRow && r === 0);
      s += rect(cx, y + r * rh, w, rh, head ? M : "#ffffff", G, 0, 1.5);
      s += text(cx + w / 2, y + r * rh + rh / 2 + 5, cell, 13, String(cell).includes("?") ? O : I);
    }));
    return s;
  }

  function numberLine(o) {
    const { x0, x1, y, a, b } = o;
    const X = v => x0 + (v - a) / (b - a) * (x1 - x0);
    let s = arrow(x0 - 10, y, x1 + 14, y);
    (o.ticks || []).forEach(v => { s += line(X(v), y - 5, X(v), y + 5, I, 1.5) + text(X(v), y + 20, String(v).replace("-", "−"), 12); });
    return { s, X };
  }
  const band = (X, a, b, y, h, fill, label, color) =>
    rect(X(a), y - h, X(b) - X(a), h, fill, color, 4, 1.5) + (label ? text((X(a) + X(b)) / 2, y - h - 7, label, 13, color) : "");

  function punnett(hiCells = [], opts = {}) {
    const x = 120, y = 40, c = 66;
    const cells = [["AA", "Aa"], ["aA", "aa"]];
    let s = text(x + c * 1.5 + 30, y - 14, "Bố/mẹ 1: Aa", 13, G) + text(x - 10, y + c * 1.5 + 8, "Bố/mẹ 2: Aa", 13, G, "end");
    s += rect(x, y, c * 0.6, c * 0.6, "#ffffff", "#c9ddd6", 0, 1);
    ["A", "a"].forEach((g, i) => {
      s += rect(x + c * 0.6 + i * c, y, c, c * 0.6, M, G, 0, 1.5) + text(x + c * 1.1 + i * c, y + 26, g, 16, G);
      s += rect(x, y + c * 0.6 + i * c, c * 0.6, c, M, G, 0, 1.5) + text(x + c * 0.3, y + c * 1.1 + i * c + 6, g, 16, G);
    });
    cells.forEach((row, r) => row.forEach((v, k) => {
      const on = hiCells.includes(v);
      s += rect(x + c * 0.6 + k * c, y + c * 0.6 + r * c, c, c, on ? "#f8e3c4" : "#ffffff", on ? O : G, 0, on ? 2.5 : 1.5);
      s += text(x + c * 1.1 + k * c, y + c * 1.1 + r * c + 6, v, 17, on ? O : I);
    }));
    if (opts.note) s += text(x + c * 1.6, y + c * 2.6 + 26, opts.note, 12);
    return s;
  }

  const sq = x => x * x;
  const S = (body, caption) => ({ body, caption });
  const items = {};

  // ===== Bài 18: hàm số y = ax² =====
  {
    const P = plane({ box: [20, 12, 240, 222], x: [-4.2, 4.2], y: [-2, 21], sy: 2, xl: [-3, 3], yl: [], fns: [{ f: v => 2 * sq(v), name: "y = 2x²", label: [1.9, 15] }] ,
      pts: [{ x: -3, y: 18, l: "y = ?", dx: -26, dy: 4 }, { x: 3, y: 18, l: "y = ?", dx: 26, dy: 4 }] });
    items["g9-v2-b18:example:0"] = S(P.s + guide(P, -3, 18) + guide(P, 3, 18) +
      panel(272, 40, 138, ["y = 2x²", "x = −3 → y = 2·(−3)²", "x = 3 → y = 2·3²", { v: "Hai điểm đối xứng", c: G }, { v: "qua trục Oy", c: G }], { size: 12 }),
    "Thay x = −3 và x = 3 vào y = 2x²: hai điểm của parabol nằm đối xứng nhau qua trục Oy.");
  }
  {
    const P = plane({ box: [20, 12, 240, 222], x: [-3.5, 3.5], y: [-10, 2], sy: 2, xl: [2], yl: [-8],
      fns: [{ f: v => -2 * sq(v), c: L, dash: "6 5", name: "y = ax²", label: [-2.2, -4] }], pts: [{ x: 2, y: -8, l: "(2; −8)", dx: 30, dy: 20 }] });
    items["g9-v2-b18:example:1"] = S(P.s + guide(P, 2, -8) +
      panel(272, 50, 138, ["Parabol y = ax²", "đi qua (2; −8):", "−8 = a · 2²", "−8 = 4a", { v: "a = ?", c: O, size: 15 }]),
    "Điểm (2; −8) thuộc parabol nên tọa độ của nó thỏa mãn y = ax²; thay x = 2, y = −8 để tìm a.");
  }
  {
    const P = plane({ box: [20, 12, 220, 222], x: [-3.2, 3.2], y: [-5, 6], xl: [-2, -1, 1, 2], yl: [-4, 1, 4],
      fns: [{ f: sq, name: "y = x²", label: [2.4, 1.6] }], pts: [{ x: 0, y: 0, l: "" }, { x: 1, y: 1, l: "(1; 1)", dx: 22, dy: 6 }, { x: -1, y: 1, l: "(−1; 1)", dx: -26, dy: 6 }] });
    items["g9-v2-b18:quiz"] = S(P.s +
      panel(252, 30, 160, ["Điểm M(m; n) thuộc", "parabol y = x²", { v: "⇔ n = m²", c: G, size: 15 }, "", "Với mỗi đáp án:", "tính m² rồi so với n."], { gap: 26 }),
    "Muốn biết điểm có thuộc y = x² không, bình phương hoành độ rồi so sánh với tung độ.");
  }

  // ===== Bài 19: phương trình bậc hai =====
  {
    const f = v => sq(v) - 5 * v + 6;
    const P = plane({ box: [20, 12, 240, 222], x: [-1, 6], y: [-1.5, 7], xl: [1, 4, 5], yl: [2, 4, 6],
      fns: [{ f, name: "y = x² − 5x + 6", label: [3.3, 5.6] }], pts: [{ x: 2, y: 0, l: "?", dy: 20, dx: -2 }, { x: 3, y: 0, l: "?", dy: 20, dx: 2 }] });
    items["g9-v2-b19:example:0"] = S(P.s +
      panel(272, 34, 138, ["a = 1, b = −5, c = 6", "Δ = b² − 4ac", "Δ = 25 − 24 = 1", "x = (5 ± 1) : 2", { v: "x = ? hoặc x = ?", c: O }], { size: 12, gap: 28 }),
    "Nghiệm của x² − 5x + 6 = 0 là hoành độ giao điểm của parabol với trục Ox; tính Δ rồi dùng công thức nghiệm.");
  }
  {
    const f = v => sq(v) + 2 * v + 5;
    const P = plane({ box: [20, 12, 240, 222], x: [-4, 2.4], y: [-2, 12], sy: 2, xl: [-3, -1, 1], yl: [4, 8],
      fns: [{ f, name: "y = x² + 2x + 5", label: [-2.2, 10.6] }], pts: [{ x: -1, y: 4, l: "(−1; 4)", dy: 22 }] });
    items["g9-v2-b19:example:1"] = S(P.s +
      panel(272, 40, 138, ["a = 1, b = 2, c = 5", "Δ = b² − 4ac", "Δ = 2² − 4·1·5", { v: "Δ = ?", c: O, size: 15 }, "Parabol có cắt Ox?"], { size: 12, gap: 28 }),
    "Tính Δ của x² + 2x + 5 = 0; quan sát đồ thị y = x² + 2x + 5 so với trục Ox.");
  }
  items["g9-v2-b19:quiz"] = S(
    text(210, 38, "x² − 4x + 4 = 0", 20, G) +
    table(60, 56, 100, [["a", "b", "c"], ["1", "−4", "4"]], { hw: 100, headRow: true, rh: 28 }) +
    text(210, 140, "Δ = b² − 4ac = ?", 16, O) +
    panel(40, 156, 340, ["Δ > 0: hai nghiệm phân biệt", "Δ = 0: nghiệm kép x = −b : (2a)", "Δ < 0: vô nghiệm thực"], { size: 13, gap: 26, h: 92 }),
  "Xác định a, b, c rồi tính Δ; dấu của Δ cho biết số nghiệm của phương trình.");

  // ===== Luyện tập chung chương 6 (trang 18) =====
  {
    const P = plane({ box: [20, 12, 250, 222], x: [-3.2, 3.2], y: [-1, 9], xl: [-1, 1], yl: [4, 8],
      fns: [{ f: sq, name: "y = x²", label: [1.5, 8] }, { f: () => 4, c: L, name: "y = 4", label: [0.9, 4.5] }],
      pts: [{ x: -2, y: 4, l: "(?; 4)", dx: -24, dy: -8 }, { x: 2, y: 4, l: "(?; 4)", dx: 26, dy: -8 }] });
    items["g9-v2-c6-review18:example:0"] = S(P.s +
      panel(282, 60, 128, ["Hoành độ giao điểm:", { v: "x² = 4", c: G, size: 15 }, "x = ?", "Tung độ đều bằng 4"], { size: 12, gap: 28 }),
    "Giao điểm của y = x² và đường thẳng y = 4 có hoành độ thỏa x² = 4.");
  }
  items["g9-v2-c6-review18:example:1"] = S(
    rect(95, 18, 230, 38, M, G, 8) + text(210, 43, "2x² − 8x + 6 = 0", 17) +
    arrow(210, 58, 210, 84) + text(222, 76, "chia hai vế cho 2", 12, O, "start") +
    rect(95, 88, 230, 38, M, G, 8) + text(210, 113, "x² − 4x + 3 = 0", 17) +
    arrow(210, 128, 210, 154) + text(222, 146, "hai số có tổng 4, tích 3", 12, O, "start") +
    rect(95, 158, 230, 38, "#f8e3c4", O, 8) + text(210, 183, "(x − ?)(x − ?) = 0", 17, O) +
    text(210, 228, "Mỗi thừa số bằng 0 cho một nghiệm.", 13),
  "Rút gọn hệ số rồi phân tích thành nhân tử: tìm hai số có tổng 4 và tích 3.");
  items["g9-v2-c6-review18:quiz"] = S(
    text(210, 34, "Hoành độ điểm chung thỏa: x² = −1", 17, G) +
    table(55, 56, 50, [["x", "−2", "−1", "0", "1", "2"], ["x²", "4", "1", "0", "1", "4"]], { hw: 60, rh: 32 }) +
    panel(60, 140, 300, ["Các giá trị x² trong bảng có âm không?", "Bình phương của số thực có thể bằng −1?"], { size: 13, gap: 28, h: 76 }),
  "Điểm chung của y = x² và y = −1 phải có x² = −1; hãy xét dấu của x².");

  // ===== Bài 20: định lí Viète =====
  items["g9-v2-b20:example:0"] = S(
    text(210, 38, "2x² − 7x + 3 = 0", 20, G) +
    table(60, 54, 100, [["a", "b", "c"], ["2", "−7", "3"]], { hw: 100, headRow: true, rh: 28 }) +
    text(210, 136, "Δ = 49 − 24 = 25 > 0 → có hai nghiệm", 14) +
    panel(50, 152, 150, ["Tổng hai nghiệm", { v: "S = −b : a = ?", c: O }], { size: 14, gap: 28, h: 76 }) +
    panel(220, 152, 150, ["Tích hai nghiệm", { v: "P = c : a = ?", c: O }], { size: 14, gap: 28, h: 76 }),
  "Kiểm tra Δ > 0 rồi dùng Viète: tổng nghiệm bằng −b/a, tích nghiệm bằng c/a.");
  const productRect = (w, h, area, side1, side2, extra) =>
    rect(40, 50, w, h, M, G, 4) + text(40 + w / 2, 55 + h / 2, area, 18, G) +
    text(40 + w / 2, 40, side1, 15, O) + text(28, 50 + h / 2 + 5, side2, 15, O, "end") + extra;
  items["g9-v2-b20:example:1"] = S(
    productRect(200, 150, "u · v = 20", "u", "v",
      line(40, 220, 240, 220, I, 1.5) + text(140, 240, "u + v = 9", 15, G)) +
    panel(262, 50, 150, ["u, v là hai nghiệm", "của phương trình", { v: "t² − 9t + 20 = 0", c: G, size: 14 }, { v: "u = ?, v = ?", c: O }], { size: 12, gap: 28 }),
  "Hai số có tổng 9, tích 20 là hai nghiệm của t² − 9t + 20 = 0.");
  items["g9-v2-b20:quiz"] = S(
    text(210, 40, "x² − 6x + 8 = 0", 20, G) +
    table(60, 58, 100, [["a", "b", "c"], ["1", "−6", "8"]], { hw: 100, headRow: true, rh: 30 }) +
    panel(80, 140, 260, ["Theo định lí Viète:", { v: "x1 + x2 = −b : a = ?", c: O, size: 16 }], { size: 14, gap: 32, h: 90 }),
  "Xác định a, b rồi áp dụng công thức tổng hai nghiệm của định lí Viète.");

  // ===== Bài 21: giải bài toán bằng cách lập phương trình =====
  items["g9-v2-b21:example:1"] = S(
    productRect(190, 170, "Diện tích 72", "n + 1", "n", "") +
    panel(262, 50, 150, ["Gọi số cần tìm là n", "(n nguyên dương)", { v: "n(n + 1) = 72", c: G, size: 15 }, { v: "n = ?", c: O, size: 15 }], { size: 12, gap: 30 }),
  "Tích n(n + 1) = 72 xem như diện tích hình chữ nhật có hai cạnh n và n + 1.");

  // ===== Luyện tập chung chương 6 (trang 28) =====
  items["g9-v2-c6-review28:example:0"] = S(
    productRect(200, 150, "u · v = 24", "u", "v",
      line(40, 220, 240, 220, I, 1.5) + text(140, 240, "u + v = 11", 15, G)) +
    panel(262, 50, 150, ["u, v là hai nghiệm", "của phương trình", { v: "t² − 11t + 24 = 0", c: G, size: 14 }, { v: "u = ?, v = ?", c: O }], { size: 12, gap: 28 }),
  "Hai số có tổng 11, tích 24 là nghiệm của t² − 11t + 24 = 0.");
  items["g9-v2-c6-review28:quiz"] = S(
    text(210, 36, "Cần hai số u, v:  u + v = 2,  u · v = 3", 15, G) +
    arrow(210, 50, 210, 76) +
    rect(110, 80, 200, 40, M, G, 8) + text(210, 106, "t² − 2t + 3 = 0", 17) +
    panel(70, 136, 280, ["Hai số tồn tại khi phương trình có nghiệm,", "tức là khi Δ ≥ 0.", { v: "Δ = (−2)² − 4·1·3 = ?", c: O, size: 15 }], { size: 13, gap: 28, h: 100 }),
  "Lập phương trình t² − 2t + 3 = 0 và xét dấu Δ để biết hai số có tồn tại không.");

  // ===== Luyện tập chung chương 6 (trang 30) =====
  {
    const N = numberLine({ x0: 60, x1: 360, y: 200, a: -4, b: 4, ticks: [-4, -3, -1, 0, 1, 3, 4] });
    items["g9-v2-c6-review30:example:0"] = S(
      rect(130, 14, 160, 32, M, G, 8) + text(210, 36, "3x² − 12 = 0", 16) +
      arrow(210, 48, 210, 64) + rect(130, 66, 160, 32, M, G, 8) + text(210, 88, "3x² = 12", 16) +
      arrow(210, 100, 210, 116) + rect(130, 118, 160, 32, "#f8e3c4", O, 8) + text(210, 140, "x² = ?", 16, O) +
      N.s + circle(N.X(-2), 200, 5, O, "#fff", 1.5) + circle(N.X(2), 200, 5, O, "#fff", 1.5) +
      text(N.X(-2), 182, "?", 15, O) + text(N.X(2), 182, "?", 15, O) +
      line(N.X(-2), 172, N.X(0), 172, L, 1.5, "4 3") + line(N.X(0), 172, N.X(2), 172, L, 1.5, "4 3") +
      text(210, 248, "Hai nghiệm đối nhau, cách đều O", 12, G),
    "Chuyển vế, chia cho 3 để được x² = số dương; khi đó có hai nghiệm đối nhau.");
  }
  {
    const P = plane({ box: [20, 12, 240, 222], x: [-4, 4], y: [-1, 11], sy: 1, xl: [-3, 3], yl: [9],
      fns: [{ f: v => sq(v), c: L, dash: "6 5", name: "y = ax²", label: [2.9, 4.5] }], pts: [{ x: -3, y: 9, l: "(−3; 9)", dx: 34, dy: 20 }] });
    items["g9-v2-c6-review30:example:1"] = S(P.s + guide(P, -3, 9) +
      panel(272, 50, 138, ["Parabol y = ax²", "đi qua (−3; 9):", "9 = a · (−3)²", "9 = 9a", { v: "a = ?", c: O, size: 15 }]),
    "Thay tọa độ (−3; 9) vào y = ax² để tìm a; chú ý (−3)² là số dương.");
  }
  items["g9-v2-c6-review30:quiz"] = S(
    text(210, 40, "Công thức nghiệm khi Δ ≥ 0:", 15, G) +
    rect(70, 54, 280, 44, M, G, 8) + text(210, 82, "x = (−b ± √Δ) : (2a)", 18) +
    arrow(210, 102, 210, 126) +
    rect(70, 130, 280, 40, "#f8e3c4", O, 8) + text(210, 156, "Δ = 0  ⇒  √Δ = 0", 17, O) +
    text(210, 200, "−b + 0 và −b − 0 cho mấy giá trị khác nhau?", 14) +
    text(210, 226, "Số nghiệm phân biệt = ?", 15, O),
  "Thay Δ = 0 vào công thức nghiệm và so sánh hai giá trị nhận được.");

  // ===== Bài 22: bảng tần số =====
  {
    const data = [1, 2, 1, 3, 2, 1, 2, 3];
    const fill = { 1: M, 2: "#f8e3c4", 3: B }, st = { 1: G, 2: O, 3: L };
    let s = text(210, 26, "Dữ liệu (8 quan sát)", 14, G);
    data.forEach((v, i) => { const x = 50 + i * 42; s += rect(x, 38, 34, 34, fill[v], st[v], 6) + text(x + 17, 61, String(v), 16); });
    s += table(70, 110, 80, [["Giá trị", "1", "2", "3"], ["Tần số", "?", "?", "?"]], { hw: 100, rh: 36 });
    s += text(210, 210, "Đếm số ô cùng màu cho mỗi giá trị.", 13) + text(210, 234, "Kiểm tra: tổng các tần số = 8", 13, G);
    items["g9-v2-b22:example:0"] = S(s, "Gom các quan sát cùng giá trị (cùng màu) rồi đếm để điền bảng tần số.");
  }
  items["g9-v2-b22:example:1"] = S(
    bars({ x0: 50, base: 210, values: [4, 7, 5], labels: ["Nhóm 1", "Nhóm 2", "Nhóm 3"], scale: 22, bw: 46, gap: 22 }) +
    panel(270, 50, 140, ["N = 4 + 7 + 5", { v: "N = ?", c: O, size: 15 }, "", "Nhóm nào có", "cột cao nhất?"], { size: 13 }),
  "Cộng các tần số để có số quan sát N; nhóm có tần số lớn nhất là nhóm nhiều nhất.");
  {
    let s = text(150, 26, "20 quan sát", 14, G);
    const marked = [1, 6, 9, 12, 15, 18];
    for (let k = 0; k < 20; k++) {
      const x = 40 + (k % 5) * 50, y = 50 + Math.floor(k / 5) * 46;
      const on = marked.includes(k);
      s += circle(x + 20, y + 16, 17, on ? "#f8e3c4" : B, on ? O : L) + (on ? text(x + 20, y + 21, "5", 14, O) : "");
    }
    s += panel(300, 60, 112, ["Ô cam:", "giá trị 5", "", { v: "Tần số = ?", c: O }], { size: 13 });
    items["g9-v2-b22:quiz"] = S(s, "Tần số của một giá trị là số lần giá trị đó xuất hiện trong mẫu dữ liệu.");
  }

  // ===== Bài 23: bảng tần số tương đối =====
  {
    let s = bars({ x0: 40, base: 150, values: [5, 10, 5], labels: ["Nhóm 1", "Nhóm 2", "Nhóm 3"], scale: 11, bw: 44, gap: 20 });
    s += text(300, 40, "N = 5 + 10 + 5", 14, G) + text(300, 66, "f = n : N · 100%", 14);
    const W = 340, x0 = 40, y = 190;
    [[5, M, G], [10, "#f8e3c4", O], [5, B, L]].reduce((acc, [v, f, c]) => {
      const w = W * v / 20;
      s += rect(x0 + acc, y, w, 30, f, c, 3) + text(x0 + acc + w / 2, y + 20, "?%", 14, O);
      return acc + w;
    }, 0);
    s += text(210, 248, "Cả thanh là 100%", 12, G);
    items["g9-v2-b23:example:1"] = S(s, "Chia tần số mỗi nhóm cho N = 20 để được phần trăm; ba phần ghép lại thành 100%.");
  }
  {
    let s = text(210, 26, "40 quan sát, 8 ô được tô", 14, G);
    for (let k = 0; k < 40; k++) {
      const x = 60 + (k % 10) * 30, y = 40 + Math.floor(k / 10) * 30;
      s += rect(x, y, 26, 26, k < 8 ? "#f8e3c4" : B, k < 8 ? O : L, 3);
    }
    s += rect(130, 172, 160, 50, M, G, 8) + text(210, 204, "8/40 = ?%", 18, O);
    items["g9-v2-b23:quiz"] = S(s, "Tần số tương đối = số ô được tô chia cho tổng số ô, đổi ra phần trăm.");
  }

  // ===== Luyện tập chung chương 7 (trang 43) =====
  items["g9-v2-c7-review43:example:0"] = S(
    bars({ x0: 40, base: 210, values: [6, 9, 15], labels: ["Lựa chọn 1", "Lựa chọn 2", "Lựa chọn 3"], scale: 10, bw: 52, gap: 22, fills: [M, M, "#f8e3c4"], strokes: [G, G, O] }) +
    panel(275, 50, 136, ["N = 6 + 9 + 15", "Lựa chọn 3:", { v: "15/N = ?%", c: O, size: 16 }], { size: 13, gap: 30 }),
  "Tính tổng số phiếu N rồi chia số phiếu của lựa chọn thứ ba cho N.");
  {
    const parts = [[0.2, M, G], [0.35, "#f8e3c4", O], [0.15, B, L], [0.3, M, G]];
    let s = text(210, 40, "Mỗi nhóm: f = n : N", 16, G), acc = 0;
    parts.forEach(([p, f, c], i) => {
      const w = 340 * p;
      s += rect(40 + acc, 80, w, 44, f, c, 3) + text(40 + acc + w / 2, 108, `f${i + 1}`, 15);
      acc += w;
    });
    s += line(40, 140, 380, 140, I, 1.5) + line(40, 134, 40, 146, I, 1.5) + line(380, 134, 380, 146, I, 1.5);
    s += text(210, 168, "n1 + n2 + n3 + n4 = N", 15) + text(210, 210, "f1 + f2 + f3 + f4 = ?", 18, O);
    items["g9-v2-c7-review43:quiz"] = S(s, "Các tần số cộng lại bằng N; hãy xem tổng các thương n : N bằng bao nhiêu.");
  }

  // ===== Bài 24: ghép nhóm =====
  {
    const N = numberLine({ x0: 40, x1: 380, y: 140, a: 0, b: 10, ticks: [0, 2, 4, 5, 7, 8, 9, 10] });
    let s = band(N.X, 0, 5, 140, 50, "rgba(220,238,227,0.7)", "[0; 5)", G) + band(N.X, 5, 10, 140, 50, "rgba(248,227,196,0.6)", "[5; 10)", O) + N.s;
    [2, 4, 5, 7, 8, 9].forEach(v => { s += circle(N.X(v), 118, 7, v === 5 ? "#ffffff" : I, I); });
    s += text(N.X(5), 104, "5?", 12, O);
    s += table(90, 176, 80, [["Nhóm", "[0; 5)", "[5; 10)"], ["Tần số", "?", "?"]], { hw: 80, rh: 28 });
    s += text(372, 210, "N = 6", 14, G, "start");
    items["g9-v2-b24:example:0"] = S(s, "Đặt 6 số lên trục: số 5 là đầu mút trái của [5; 10) nên thuộc nhóm sau. Đếm rồi chia cho 6.");
  }
  items["g9-v2-b24:example:1"] = S(
    (() => {
      let s = line(40, 200, 270, 200, I, 1.5);
      [3, 6, 3].forEach((v, i) => {
        const x = 50 + i * 70, h = v * 24;
        s += rect(x, 200 - h, 70, h, i === 1 ? "#f8e3c4" : M, i === 1 ? O : G, 0) + text(x + 35, 192 - h, String(v), 14) + text(x + 35, 218, `Nhóm ${i + 1}`, 12);
      });
      s += text(155, 244, "Ba nhóm cùng độ rộng 10", 12, G);
      return s;
    })() +
    panel(282, 50, 130, ["N = 3 + 6 + 3", "Phần trăm:", { v: "3 : N = ?%", c: O }, { v: "6 : N = ?%", c: O }], { size: 13, gap: 30 }),
  "Cộng tần số được N, sau đó chia tần số từng nhóm cho N để đổi ra phần trăm.");
  {
    const N = numberLine({ x0: 50, x1: 370, y: 140, a: 8, b: 22, ticks: [10, 12, 19, 20] });
    let s = rect(N.X(10), 104, N.X(20) - N.X(10), 22, "rgba(220,238,227,0.8)", G, 0, 1) + N.s;
    s += text(N.X(10) + 2, 122, "[", 26, G) + text(N.X(20) - 2, 122, ")", 26, G);
    s += text(210, 40, "Nhóm [10; 20)", 18, G);
    s += panel(60, 180, 300, ["Dấu [ : nhận đầu mút; dấu ) : không nhận đầu mút", "Xét lần lượt 10, 12, 19, 20."], { size: 12, gap: 24, h: 62 });
    items["g9-v2-b24:quiz"] = S(s, "Nhóm [10; 20) gồm các giá trị x với 10 ≤ x < 20; hãy đọc kỹ hai dấu ngoặc.");
  }

  // ===== Luyện tập chung chương 7 (trang 54) =====
  {
    const N = numberLine({ x0: 40, x1: 380, y: 130, a: 0, b: 30, ticks: [0, 4, 10, 18, 20, 25, 30] });
    let s = band(N.X, 0, 10, 130, 46, "rgba(220,238,227,0.7)", "[0; 10)", G) + band(N.X, 10, 20, 130, 46, "rgba(248,227,196,0.6)", "[10; 20)", O) +
      band(N.X, 20, 30, 130, 46, "rgba(227,237,247,0.8)", "[20; 30)", L) + N.s;
    [4, 10, 18, 20, 25].forEach(v => { s += circle(N.X(v), 108, 7, I, I); });
    s += table(70, 172, 85, [["Nhóm", "[0; 10)", "[10; 20)", "[20; 30)"], ["Tần số", "?", "?", "?"]], { hw: 70, rh: 28 });
    items["g9-v2-c7-review54:example:0"] = S(s, "Đặt năm số lên trục; các số 10 và 20 nằm ở đầu mút trái nên thuộc nhóm bắt đầu bằng chúng.");
  }
  items["g9-v2-c7-review54:quiz"] = S(
    bars({ x0: 50, base: 200, values: [5, 0, 3], labels: ["Nhóm 1", "Nhóm 2", "Nhóm 3"], scale: 26, bw: 46, gap: 24, top: ["5", "n = 0", "3"] }) +
    panel(268, 50, 142, ["Tần số tương đối:", { v: "f = n : N · 100%", c: G }, "Nhóm 2: n = 0", "N > 0", { v: "f = ?", c: O, size: 15 }], { size: 13, gap: 26 }),
  "Nhóm không có quan sát nào có n = 0; thay vào công thức n : N với N > 0.");

  // ===== Bài 25: phép thử và biến cố =====
  items["g9-v2-b25:example:0"] = S(
    text(210, 32, "Gieo một xúc xắc sáu mặt", 15, G) + diceRow(58) +
    text(210, 156, "Ω = {1, 2, 3, 4, 5, 6}", 16) +
    rect(90, 178, 240, 44, "#f8e3c4", O, 8) + text(210, 206, "A: \"được số chẵn\" = {?}", 15, O),
  "Ω gồm tất cả số chấm có thể xuất hiện; biến cố A gồm các kết quả là số chẵn.");
  items["g9-v2-b25:example:1"] = S(
    coinTree(["?", "?", "?", "?"]) + panel(310, 90, 104, ["N: ngửa", "S: sấp", "Ω = {?}"], { size: 13 }),
  "Sơ đồ cây: mỗi lần tung có N hoặc S; đi theo từng nhánh để ghi kết quả theo thứ tự.");
  items["g9-v2-b25:quiz"] = S(
    coinTree(["NN", "NS", null, null], { only: 0 }) + panel(320, 80, 94, ["Nhánh S", "tách tiếp", "thế nào?", { v: "Số kết", c: O }, { v: "quả = ?", c: O }], { size: 12, gap: 22 }),
  "Lần một có hai khả năng, mỗi khả năng lại tách ra theo lần hai; hãy hoàn thành sơ đồ cây.");

  // ===== Bài 26: xác suất =====
  items["g9-v2-b26:example:0"] = S(
    text(210, 32, "Biến cố: được số lớn hơn 4", 15, G) + diceRow(58, [5, 6]) +
    panel(100, 150, 220, ["n = 6 kết quả đồng khả năng", "m = số ô cam", { v: "P = m/6 = ?", c: O, size: 15 }], { size: 13, gap: 26, h: 96 }),
  "Đếm các mặt lớn hơn 4 (tô cam) rồi chia cho 6 kết quả đồng khả năng.");
  items["g9-v2-b26:example:1"] = S(
    text(210, 30, "10 thẻ đánh số từ 1 đến 10", 15, G) + cards(10, 48) +
    panel(70, 112, 280, ["Số nguyên tố: chỉ có 2 ước là 1 và chính nó", "m = số thẻ ghi số nguyên tố = ?", { v: "P = m/10 = ?", c: O, size: 15 }], { size: 12, gap: 30, h: 120 }),
  "Tìm các thẻ ghi số nguyên tố trong 10 thẻ đồng khả năng rồi tính m/10.");
  items["g9-v2-b26:quiz"] = S(
    coinTree(["NN", "", "", ""], { prob: true, path: [0, 0] }) + panel(316, 90, 98, ["Hai lần", "độc lập", { v: "P(NN) = ?", c: O }], { size: 13 }),
  "Đường tô cam là kết quả ngửa ở cả hai lần; mỗi nhánh có xác suất 1/2.");

  // ===== Luyện tập chung chương 8 (trang 64) =====
  items["g9-v2-c8-review64:example:0"] = S(
    coinTree(["NN", "NS", "SN", "SS"]) + panel(318, 70, 96, ["Đúng một", "ngửa:", "m = ?", { v: "P = m/4", c: O }], { size: 13, gap: 26 }),
  "Bốn kết quả NN, NS, SN, SS đồng khả năng; đếm kết quả có đúng một chữ N.");
  items["g9-v2-c8-review64:example:1"] = S(
    text(210, 32, "8 thẻ đánh số từ 1 đến 8", 15, G) + cards(8, 52) +
    panel(80, 120, 260, ["Biến cố: số chia hết cho 3", "m = ?", { v: "P = m/8 = ?", c: O, size: 15 }], { size: 13, gap: 30, h: 110 }),
  "Tìm các thẻ chia hết cho 3 trong 8 thẻ đồng khả năng.");
  {
    const N = numberLine({ x0: 60, x1: 360, y: 210, a: 0, b: 1, ticks: [] });
    items["g9-v2-c8-review64:quiz"] = S(
      text(210, 30, "Ví dụ: gieo xúc xắc, biến cố \"được 7 chấm\"", 14, G) + diceRow(46) +
      text(210, 140, "Số kết quả thuận lợi m = ?   →   P = m/6 = ?", 14, O) +
      N.s + text(N.X(0), 234, "0", 13) + text(N.X(0.5), 236, "1/2", 15) + text(N.X(1), 234, "1", 13) +
      line(N.X(0.5), 205, N.X(0.5), 215, I, 1.5) + line(N.X(0), 205, N.X(0), 215, I, 1.5) + line(N.X(1), 205, N.X(1), 215, I, 1.5) +
      text(210, 186, "Xác suất nằm ở đâu trên thang 0 → 1?", 12),
    "Biến cố không thể không có kết quả thuận lợi nào; hãy đếm m trong ví dụ xúc xắc.");
  }

  // ===== Luyện tập chung chương 8 (trang 66) =====
  items["g9-v2-c8-review66:example:0"] = S(
    text(210, 32, "Biến cố: không được số 6", 15, G) + diceRow(58, [], [6]) +
    panel(100, 150, 220, ["n = 6 kết quả đồng khả năng", "m = số mặt không bị gạch", { v: "P = m/6 = ?", c: O, size: 15 }], { size: 13, gap: 26, h: 96 }),
  "Gạch mặt 6, đếm các mặt còn lại; cũng có thể dùng 1 − P(được 6).");
  items["g9-v2-c8-review66:example:1"] = S(
    text(210, 26, "12 thẻ đánh số từ 1 đến 12", 15, G) + cards(12, 40, [], 6) +
    panel(80, 150, 260, ["Biến cố: số chia hết cho 4", "m = ?", { v: "P = m/12 = ?", c: O, size: 15 }], { size: 13, gap: 28, h: 96 }),
  "Đếm các thẻ chia hết cho 4 trong 12 thẻ đồng khả năng rồi tính m/12.");
  items["g9-v2-c8-review66:quiz"] = S(
    text(210, 30, "Ví dụ: gieo xúc xắc, biến cố \"được số chấm ≤ 6\"", 14, G) + diceRow(46) +
    panel(90, 140, 240, ["n = 6", "m = số mặt có số chấm ≤ 6 = ?", { v: "P = m/n = ?", c: O, size: 15 }], { size: 13, gap: 28, h: 100 }),
  "Biến cố chắc chắn luôn xảy ra: mọi kết quả đều thuận lợi. Hãy đếm m trong ví dụ.");

  // ===== Hoạt động thực hành =====
  {
    const P = plane({ box: [20, 12, 250, 222], x: [-2, 4], y: [-2, 10], sy: 2, xl: [-1, 1, 3], yl: [2, 6, 8],
      fns: [{ f: sq, name: "y = x²", label: [2.6, 9] }, { f: v => 2 * v, c: L, name: "y = 2x", label: [3.3, 5] }],
      pts: [{ x: 0, y: 0, l: "?", dx: -12, dy: -8 }, { x: 2, y: 4, l: "(?; ?)", dx: 34, dy: 16 }] });
    items["g9-v2-cactivities-activity111:example:0"] = S(P.s +
      panel(282, 50, 128, ["Hoành độ giao điểm:", { v: "x² = 2x", c: G, size: 15 }, "x(x − 2) = 0", "Thay x vào y = 2x"], { size: 12, gap: 28 }),
    "Đồ thị gợi ý hai giao điểm; kiểm chứng bằng cách giải x² = 2x rồi tính y.");
  }
  {
    const P = plane({ box: [20, 12, 250, 222], x: [-1, 7], y: [-1, 8], xl: [1, 3, 6], yl: [2, 6],
      fns: [{ f: v => 6 - v, name: "x + y = 6", label: [5.3, 2.2] }, { f: v => v + 2, c: L, name: "y = x + 2", label: [5.9, 5.9] }],
      pts: [{ x: 2, y: 4, l: "(?; ?)", dy: 24 }] });
    items["g9-v2-cactivities-activity111:example:1"] = S(P.s +
      panel(282, 50, 128, ["Thế y = x + 2", "vào x + y = 6:", { v: "x + x + 2 = 6", c: G }, "x = ?, y = ?"], { size: 12, gap: 28 }),
    "Giao điểm của hai đường thẳng là nghiệm của hệ; thế y = x + 2 vào phương trình còn lại.");
  }
  {
    const P = plane({ box: [44, 30, 220, 160], x: [1.4, 2.6], y: [2.4, 5.6], sx: 0.2, sy: 0.4,
      fns: [{ f: sq }, { f: v => 2 * v, c: L }] });
    const cx = P.X(1.99), cy = P.Y(3.98);
    let s = rect(30, 16, 248, 210, "#2f3e46", "#2f3e46", 12) + P.s +
      line(cx, 34, cx, 186, O, 1.5, "3 3") + line(48, cy, 260, cy, O, 1.5, "3 3") + circle(cx, cy, 6, "none", O, 2) +
      rect(70, 196, 170, 24, "#ffffff", A, 4) + text(155, 213, "x ≈ 1,99;  y ≈ 3,98", 12) + rect(140, 226, 30, 10, "#2f3e46", "#2f3e46");
    s += panel(290, 40, 124, ["Màn hình chỉ cho", "giá trị gần đúng.", "", { v: "Nên làm gì", c: O }, { v: "với x ≈ 1,99?", c: O }], { size: 12, gap: 24 });
    items["g9-v2-cactivities-activity111:quiz"] = S(s, "Phần mềm đọc tọa độ giao điểm theo điểm ảnh nên chỉ được giá trị xấp xỉ.");
  }
  items["g9-v2-cactivities-activity120:example:0"] = S(
    bars({ x0: 40, base: 200, values: [8, 6, 6], labels: ["Xanh", "Vàng", "Đỏ"], scale: 18, bw: 46, gap: 22,
      fills: ["#cfe0f0", "#f6e6a8", "#f3c9bd"], strokes: [L, "#c9a227", "#c0583c"] }) +
    table(250, 46, 70, [["Màu", "%"], ["Xanh", "?"], ["Vàng", "?"], ["Đỏ", "?"]], { hw: 70, rh: 30, headRow: true }) +
    text(320, 186, "N = 8 + 6 + 6", 13, G) + text(320, 210, "% = n : N · 100%", 13),
  "Cộng số phiếu được N rồi chia số phiếu từng màu cho N để lập bảng tần số tương đối.");
  items["g9-v2-cactivities-activity120:quiz"] = S(
    table(60, 40, 100, [["Màu", "Tần số n", "Phần trăm"], ["Xanh", "8", "8 : ? · 100%"], ["Vàng", "6", "…"], ["Đỏ", "6", "…"], ["Tổng", "N", "100%"]], { hw: 90, rh: 32, headRow: true }) +
    text(210, 222, "Ô \"?\" phải là đại lượng nào để các phần trăm cộng lại 100%?", 12, O),
  "Một ô tần số được đổi ra phần trăm bằng cách chia cho một số chung rồi nhân 100%.");
  items["g9-v2-cactivities-activity125:example:0"] = S(
    punnett(["Aa", "aA"]) + panel(300, 70, 112, ["4 ô đồng", "khả năng", { v: "P(Aa) = ?/4", c: O }], { size: 13 }),
  "Bảng lai Aa × Aa cho bốn kết quả đồng khả năng; hai ô tô cam đều là kiểu gen Aa.");
  items["g9-v2-cactivities-activity125:example:1"] = S(
    punnett(["aa"]) + panel(300, 60, 112, ["Biểu hiện lặn:", "ô tô cam", "P = ?", { v: "80 × P = ?", c: O }], { size: 13 }),
  "Tìm xác suất con có kiểu gen aa trong bảng, rồi nhân với 80 để được số con dự kiến.");
  items["g9-v2-cactivities-activity125:quiz"] = S(
    punnett([]) + panel(296, 60, 118, ["A trội hoàn", "toàn so với a.", "Kiểu gen nào", "chỉ có alen a?"], { size: 12 }),
  "Biểu hiện lặn chỉ xuất hiện khi không có alen trội A nào trong kiểu gen.");

  // ===== Ôn tập cuối năm =====
  {
    const f = v => sq(v) - 7 * v + 10;
    const P = plane({ box: [20, 12, 240, 222], x: [-1, 7.5], y: [-3, 11], sy: 2, xl: [1, 3, 4, 6, 7], yl: [4, 8],
      fns: [{ f, name: "y = x² − 7x + 10", label: [3.6, 8.6] }], pts: [{ x: 2, y: 0, l: "?", dy: 20 }, { x: 5, y: 0, l: "?", dy: 20 }] });
    items["g9-v2-cyear-review127:example:0"] = S(P.s +
      panel(272, 40, 138, ["a = 1, b = −7, c = 10", "Δ = 49 − 40 = 9", "x = (7 ± 3) : 2", "Tổng hai nghiệm = ?", { v: "So với −b : a", c: G }], { size: 12, gap: 28 }),
    "Giải bằng công thức nghiệm, cộng hai nghiệm rồi đối chiếu với định lí Viète.");
  }
  items["g9-v2-cyear-review127:quiz"] = S(
    text(210, 34, "Thử với vài giá trị của x", 15, G) +
    table(60, 52, 80, [["x", "−3", "0", "3"], ["x²", "9", "0", "9"], ["√(x²)", "?", "?", "?"]], { hw: 60, rh: 34 }) +
    text(210, 190, "So sánh dòng √(x²) với x khi x âm.", 14) +
    text(210, 218, "Căn bậc hai số học luôn không âm.", 13, O),
  "Thử x = −3 để thấy √(x²) khác x khi x âm; căn bậc hai số học luôn không âm.");

  window.GeometryExercises.register(9, items);
})();
