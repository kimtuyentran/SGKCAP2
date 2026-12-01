(() => {
  "use strict";
  const G = "#16766a", O = "#94520f", I = "#213c44", M = "#dceee3", B = "#e3edf7", A = "#e4ac62", BL = "#829ebe";
  const W = "#ffffff";
  const text = (x, y, value, size = 14, color = I, anchor = "middle") =>
    window.MathFormat.svgText(x, y, value, size, color, anchor);
  const r = v => Math.round(v * 10) / 10;
  const line = (x1, y1, x2, y2, color = G, width = 2, dash = "") =>
    `<line x1="${r(x1)}" y1="${r(y1)}" x2="${r(x2)}" y2="${r(y2)}" stroke="${color}" stroke-width="${width}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const rect = (x, y, w, h, fill = M, stroke = G, rx = 6, dash = "") =>
    `<rect x="${r(x)}" y="${r(y)}" width="${r(w)}" height="${r(h)}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="2"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const circle = (x, y, rad, fill = W, stroke = G, width = 2) =>
    `<circle cx="${r(x)}" cy="${r(y)}" r="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
  const arrow = (x1, y1, x2, y2, color = O, dash = "") => {
    const a = Math.atan2(y2 - y1, x2 - x1), h = 9;
    const p1 = [x2 - h * Math.cos(a - 0.45), y2 - h * Math.sin(a - 0.45)];
    const p2 = [x2 - h * Math.cos(a + 0.45), y2 - h * Math.sin(a + 0.45)];
    return line(x1, y1, x2, y2, color, 2, dash) +
      `<polygon points="${r(x2)},${r(y2)} ${r(p1[0])},${r(p1[1])} ${r(p2[0])},${r(p2[1])}" fill="${color}"/>`;
  };
  const curve = (x1, y1, cx, cy, x2, y2, color = O) => {
    const a = Math.atan2(y2 - cy, x2 - cx), h = 9;
    return `<path d="M${r(x1)} ${r(y1)} Q${r(cx)} ${r(cy)} ${r(x2)} ${r(y2)}" fill="none" stroke="${color}" stroke-width="2"/>` +
      `<polygon points="${r(x2)},${r(y2)} ${r(x2 - h * Math.cos(a - 0.45))},${r(y2 - h * Math.sin(a - 0.45))} ${r(x2 - h * Math.cos(a + 0.45))},${r(y2 - h * Math.sin(a + 0.45))}" fill="${color}"/>`;
  };
  const brace = (x1, x2, y, label, down = true, color = O) => {
    const d = down ? 8 : -8, m = (x1 + x2) / 2;
    return `<path d="M${x1} ${y} q0 ${d} 8 ${d} L${m - 6} ${y + d} q6 0 6 ${d} q0 ${-d} 6 ${-d} L${x2 - 8} ${y + d} q8 0 8 ${-d}" fill="none" stroke="${color}" stroke-width="2"/>` +
      text(m, y + (down ? 34 : -22), label, 14, color);
  };
  const title = value => text(210, 28, value, 16, I);
  const note = (value, y = 246) => text(210, y, value, 14, O);

  // Advance widths mirror math-format.js so hand-built fractions line up.
  function width(value, size) {
    let units = 0;
    for (const ch of String(value).normalize("NFD")) {
      if (/\p{M}/u.test(ch)) continue;
      if (/\s/.test(ch) || /[ilI.,:;!'|]/.test(ch)) units += 0.28;
      else if (/[mwMW@]/.test(ch)) units += 0.85;
      else if (/[()₀-₉]/.test(ch)) units += 0.38;
      else if (/[A-Z+−=×÷<>]/.test(ch)) units += 0.67;
      else units += 0.56;
    }
    return units * size;
  }
  const plain = (x, y, value, size, color, anchor = "middle") =>
    `<text x="${r(x)}" y="${r(y)}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-family="Arial, sans-serif" textLength="${r(width(value, size))}" lengthAdjust="spacingAndGlyphs">${String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</text>`;
  const part = p => typeof p === "string" ? { t: p } : p;
  function partsLine(cx, base, parts, size) {
    const list = parts.map(part), gap = 4;
    const ws = list.map(p => width(p.t, size));
    let x = cx - (ws.reduce((a, b) => a + b, 0) + gap * (list.length - 1)) / 2, out = "";
    list.forEach((p, i) => {
      out += plain(x + ws[i] / 2, base, p.t, size, p.c || I);
      if (p.s) out += line(x - 1, base + 3, x + ws[i] + 1, base - size * 0.8, O, 2);
      x += ws[i] + gap;
    });
    return out;
  }
  const partsWidth = (parts, size) => parts.map(part).reduce((a, p) => a + width(p.t, size), 0) + 4 * (parts.length - 1);
  // Fraction item: {n: [...parts], d: [...parts]} with bar on the row's middle line.
  function row(cx, y, items, size = 18, gap = 10) {
    const list = items.map(it => typeof it === "string" ? { s: it } : it);
    const ws = list.map(it => it.s !== undefined ? width(it.s, size) :
      Math.max(partsWidth(it.n, size), partsWidth(it.d, size)) + 12);
    let x = cx - (ws.reduce((a, b) => a + b, 0) + gap * (list.length - 1)) / 2, out = "";
    list.forEach((it, i) => {
      const m = x + ws[i] / 2;
      if (it.s !== undefined) out += plain(m, y + size * 0.35, it.s, size, it.c || I);
      else {
        if (it.box) out += rect(x - 4, y - size * 1.25, ws[i] + 8, size * 2.6, it.box, it.boxStroke || A, 8);
        out += partsLine(m, y - 6, it.n, size) + line(x, y, x + ws[i], y, I, 1.5) + partsLine(m, y + size * 0.95, it.d, size);
      }
      x += ws[i] + gap;
    });
    return out;
  }
  const F = (n, d, extra = {}) => ({ n: Array.isArray(n) ? n : [n], d: Array.isArray(d) ? d : [d], ...extra });

  function plane(bx, by, bw, bh, x0, x1, y0, y1, sx, sy, names = ["x", "y"]) {
    const P = (x, y) => [bx + (x - x0) / (x1 - x0) * bw, by + bh - (y - y0) / (y1 - y0) * bh];
    let out = `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" fill="${W}" stroke="none"/>`;
    for (let x = Math.ceil(x0 / sx) * sx; x <= x1 + 1e-9; x += sx) out += line(P(x, 0)[0], by, P(x, 0)[0], by + bh, B, 1);
    for (let y = Math.ceil(y0 / sy) * sy; y <= y1 + 1e-9; y += sy) out += line(bx, P(0, y)[1], bx + bw, P(0, y)[1], B, 1);
    const ax = P(0, Math.max(y0, 0))[1], ay = P(Math.max(x0, 0), 0)[0];
    out += arrow(bx, ax, bx + bw + 10, ax, I) + arrow(ay, by + bh, ay, by - 10, I);
    out += text(bx + bw + 8, ax - 8, names[0], 13) + text(ay + 12, by - 4, names[1], 13, I, "start");
    for (let x = Math.ceil(x0 / sx) * sx; x <= x1 + 1e-9; x += sx) {
      if (Math.abs(x) < 1e-9) continue;
      out += line(P(x, 0)[0], ax - 3, P(x, 0)[0], ax + 3, I, 1.5) + text(P(x, 0)[0], ax + 15, String(x).replace("-", "−"), 11);
    }
    for (let y = Math.ceil(y0 / sy) * sy; y <= y1 + 1e-9; y += sy) {
      if (Math.abs(y) < 1e-9) continue;
      out += line(ay - 3, P(0, y)[1], ay + 3, P(0, y)[1], I, 1.5) + text(ay - 6, P(0, y)[1] + 4, String(y).replace("-", "−"), 11, I, "end");
    }
    out += text(ay - 7, ax + 14, "O", 11, I, "end");
    return { svg: out, P };
  }
  const poly = (pts, color = G, width = 2.5) =>
    `<polyline points="${pts.map(p => `${r(p[0])},${r(p[1])}`).join(" ")}" fill="none" stroke="${color}" stroke-width="${width}"/>`;

  function die(cx, cy, n, s = 44, fill = W, stroke = G) {
    const q = s / 4, pos = {
      1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]],
      4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]],
      6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]]
    }[n];
    return rect(cx - s / 2, cy - s / 2, s, s, fill, stroke, 8) + pos.map(([a, b]) => circle(cx + a * q, cy + b * q, 4, I, I, 0)).join("");
  }
  const card = (cx, cy, value, fill = W, stroke = G, w = 46, h = 60) =>
    rect(cx - w / 2, cy - h / 2, w, h, fill, stroke, 7) + text(cx, cy + 8, value, 22);
  const coin = (cx, cy, label, fill = M) => circle(cx, cy, 17, fill, G) + text(cx, cy + 6, label, 16);
  const ball = (cx, cy, fill) => circle(cx, cy, 13, fill, I, 1.5) + circle(cx - 4, cy - 4, 3, "rgba(255,255,255,0.7)", "none", 0);
  const bag = (cx, cy) => `<path d="M${cx - 55} ${cy - 40} Q${cx - 85} ${cy + 55} ${cx - 30} ${cy + 62} L${cx + 30} ${cy + 62} Q${cx + 85} ${cy + 55} ${cx + 55} ${cy - 40} Z" fill="${B}" stroke="${BL}" stroke-width="2"/>` +
    `<path d="M${cx - 55} ${cy - 40} Q${cx} ${cy - 55} ${cx + 55} ${cy - 40}" fill="none" stroke="${BL}" stroke-width="2"/>`;
  const xTile = (x, y, s = 26, label = "x") => rect(x, y, s, s, M, G, 4) + text(x + s / 2, y + s / 2 + 5, label, 14);
  const unit = (x, y, s = 12, fill = A) => rect(x, y, s, s, fill, O, 2);
  function table(x, y, colW, rowH, rows, firstW = colW, fills = {}) {
    let out = "";
    rows.forEach((cells, i) => cells.forEach((c, j) => {
      const cx = j === 0 ? x : x + firstW + (j - 1) * colW, w = j === 0 ? firstW : colW;
      const fill = fills[`${i},${j}`] || (i === 0 || j === 0 ? M : W);
      out += `<rect x="${cx}" y="${y + i * rowH}" width="${w}" height="${rowH}" fill="${fill}" stroke="${G}" stroke-width="1.5"/>`;
      out += text(cx + w / 2, y + i * rowH + rowH / 2 + 5, c, 14);
    }));
    return out;
  }
  function bar(x, y, segs, h = 30) {
    let out = "", cx = x;
    segs.forEach(s => {
      out += rect(cx, y, s.w, h, s.fill || M, s.stroke || G, 3, s.dash || "") + (s.label ? text(cx + s.w / 2, y + h / 2 + 5, s.label, 14, s.color || I) : "");
      cx += s.w;
    });
    return out;
  }

  const reg = {};
  const put = (keys, body, caption) => [].concat(keys).forEach(k => {
    if (reg[k]) throw new Error("Trùng hình Toán 8 tập 2: " + k);
    reg[k] = { body, caption };
  });

  // ---------- Chương VI: Phân thức đại số ----------
  {
    const x0 = 50, x1 = 370, val = v => x0 + (v + 1) / 8 * (x1 - x0);
    let nl = arrow(30, 150, 392, 150, I);
    for (let v = -1; v <= 7; v++) nl += line(val(v), 144, val(v), 156, I, 1.5) + text(val(v), 174, String(v).replace("-", "−"), 12);
    nl += circle(val(3), 150, 7, W, O, 2.5) + text(val(3), 125, "x = 3: mẫu bằng 0", 13, O);
    nl += circle(val(5), 150, 6, G, G, 0) + text(val(5) + 20, 125, "thử x = 5", 13, G);
    const body = row(150, 62, ["A =", F("x + 1", "x − 3", { box: B, boxStroke: BL })], 20) +
      text(335, 56, "Điều kiện:", 14) + text(335, 76, "x − 3 ≠ 0", 15, O) + nl +
      row(210, 212, [F("5 + 1", "5 − 3"), "=", F("6", "2"), "=", "?"], 17);
    put(["g8-v2-b21:example:0", "g8-v2-c1-review-3:example:0", "g8-v2-c1-review-7:example:0"], body,
      "Mẫu x − 3 phải khác 0 nên loại điểm x = 3 trên trục số; x = 5 hợp lệ nên thay vào tử và mẫu để tính giá trị.");
  }
  put("g8-v2-b21:example:1",
    title("So sánh hai biểu thức tại vài giá trị của x") +
    table(30, 50, 48, 42, [["x", "−1", "0", "1", "2", "3"], ["", "0", "1", "", "3", "4"], ["x + 1", "0", "1", "2", "3", "4"]], 120, { "1,3": "#f6e6cf" }) +
    row(90, 113, [F("x² − 1", "x − 1")], 15) + text(270, 112, "0 : 0", 13, O) + text(270, 128, "loại", 11, O) +
    text(210, 200, "Phân tích tử: x² − 1 = (x − 1)(x + 1)", 15) +
    note("Tại x = 1 mẫu x − 1 bằng 0 nên phân thức không xác định", 232),
    "Bảng giá trị cho thấy hai hàng trùng nhau ở mọi cột trừ x = 1, nơi mẫu bằng 0; phân tích x² − 1 giải thích vì sao.");
  put("g8-v2-b21:quiz",
    row(210, 58, ["B =", F("1", "x + 2", { box: B, boxStroke: BL })], 22) +
    text(210, 118, "Phân thức chỉ xác định khi mẫu khác 0.", 15) +
    table(55, 140, 62, 36, [["x", "−3", "−2", "−1", "0"], ["x + 2", "?", "?", "?", "?"]], 62) +
    note("Tính mẫu x + 2 với từng x: giá trị nào làm mẫu bằng 0?", 238),
    "Phân thức có tử 1 và mẫu x + 2; hãy tìm giá trị x làm mẫu bằng 0 để loại ra.");
  put("g8-v2-b22:example:0",
    title("Rút gọn bằng cách chia tử và mẫu cho nhân tử chung") +
    row(210, 92, [F("x² − 4", "x − 2"), "=", F([{ t: "(x − 2)", s: true }, "(x + 2)"], [{ t: "(x − 2)", s: true }]), "=", "?"], 20) +
    text(210, 168, "Hằng đẳng thức: x² − 4 = x² − 2² = (x − 2)(x + 2)", 15) +
    rect(130, 200, 160, 32, "#f6e6cf", A, 8) + text(210, 222, "Điều kiện: x ≠ 2", 15, O),
    "Tử x² − 4 là hiệu hai bình phương, có nhân tử x − 2 giống mẫu; gạch nhân tử chung, nhớ điều kiện x ≠ 2.");
  put(["g8-v2-b22:example:1", "g8-v2-c1-review-3:example:1"],
    title("Mẫu chung: x(x + 1)") +
    row(210, 82, [F("1", "x"), "×", F("x + 1", "x + 1", { box: "#f6e6cf" }), "=", F("?", "x(x + 1)")], 18, 14) +
    row(210, 170, [F("2", "x + 1"), "×", F("x", "x", { box: "#f6e6cf" }), "=", F("?", "x(x + 1)")], 18, 14) +
    note("Điều kiện: x ≠ 0 và x ≠ −1", 240),
    "Mỗi phân thức được nhân cả tử và mẫu với nhân tử còn thiếu để có cùng mẫu x(x + 1).");
  put(["g8-v2-b22:quiz", "g8-v2-c1-review-3:quiz"],
    row(210, 52, [F("3x", "6x²", { box: B, boxStroke: BL })], 22) +
    text(80, 140, "Tử: 3x =", 15, I, "end") + [["3", 92], ["x", 132]].map(([v, x]) => rect(x, 118, 32, 32, M, G, 5) + text(x + 16, 140, v, 16)).join("") +
    text(80, 196, "Mẫu: 6x² =", 15, I, "end") + [["2", 92], ["3", 132], ["x", 172], ["x", 212]].map(([v, x]) => rect(x, 174, 32, 32, B, BL, 5) + text(x + 16, 196, v, 16)).join("") +
    text(330, 140, "(dấu · là nhân)", 13) + text(330, 196, "6 = 2 · 3; x² = x · x", 13) +
    note("Tìm các nhân tử có mặt ở cả tử và mẫu rồi chia", 245),
    "Viết tử và mẫu thành tích các nhân tử nhỏ để nhìn ra nhân tử chung trước khi rút gọn.");
  put(["g8-v2-b23:example:0", "g8-v2-c1-review-6:example:0"],
    title("Quy đồng về mẫu chung 2x rồi cộng các tử") +
    row(210, 78, [F("2", "x", { box: "#f6e6cf" }), "+", F("3", "2x")], 20, 16) +
    arrow(170, 105, 110, 150) + text(24, 128, "nhân tử, mẫu với 2", 12, O, "start") +
    row(210, 178, [F("4", "2x"), "+", F("3", "2x"), "=", F("4 + 3", "2x"), "=", F("?", "2x")], 18, 10) +
    note("Điều kiện: x ≠ 0", 244),
    "Đổi 2/x thành 4/(2x) để hai phân thức cùng mẫu 2x, sau đó cộng hai tử và giữ nguyên mẫu.");
  put("g8-v2-b23:example:1",
    title("Hai phân thức đã cùng mẫu x − 1") +
    row(210, 76, [F("x + 2", [{ t: "x − 1", c: O }]), "−", F("3", [{ t: "x − 1", c: O }])], 20, 16) +
    row(210, 166, ["=", F("(x + 2) − 3", "x − 1"), "=", F("?", "x − 1"), "=", "?"], 18, 12) +
    note("Chỉ trừ các tử, giữ nguyên mẫu; điều kiện x ≠ 1", 244),
    "Cùng mẫu x − 1 nên lấy tử (x + 2) trừ 3, rồi rút gọn phân thức nhận được với điều kiện x ≠ 1.");
  put(["g8-v2-b23:quiz", "g8-v2-c1-review-7:quiz"],
    row(210, 60, [F("1", "x", { box: B, boxStroke: BL }), "−", F("1", "2x", { box: B, boxStroke: BL })], 22, 18) +
    text(210, 132, "Hai mẫu x và 2x có mẫu chung là 2x", 15) +
    row(210, 186, [F("1", "x"), "=", F("?", "2x"), "      ", F("1", "2x"), "giữ nguyên"], 17, 10) +
    note("Quy đồng xong thì trừ các tử", 246),
    "Đưa hai phân thức về cùng mẫu 2x rồi mới trừ tử.");
  put("g8-v2-b24:example:0",
    title("Nhân tử với tử, mẫu với mẫu rồi rút gọn") +
    row(210, 76, [F("x² − 1", "x"), "×", F("x", "x + 1")], 20, 14) +
    row(210, 166, ["=", F(["(x − 1)", { t: "(x + 1)", s: true }, "·", { t: "x", s: true }], [{ t: "x", s: true }, "·", { t: "(x + 1)", s: true }]), "=", "?"], 18, 12) +
    note("x² − 1 = (x − 1)(x + 1); điều kiện x ≠ 0, x ≠ −1", 244),
    "Phân tích x² − 1 thành nhân tử rồi gạch các nhân tử chung x và x + 1 ở tử và mẫu.");
  put(["g8-v2-b24:example:1", "g8-v2-c1-review-6:example:1", "g8-v2-c1-review-7:example:1"],
    title("Chia cho một phân thức = nhân với phân thức nghịch đảo") +
    row(210, 76, [F("2", "x"), ":", F("x − 1", "x", { box: "#f6e6cf" })], 20, 14) +
    curve(262, 104, 300, 140, 262, 150) + text(318, 134, "đảo ngược", 13, O, "start") +
    row(210, 178, ["=", F("2", "x"), "×", F("x", "x − 1", { box: "#f6e6cf" }), "=", F(["2", "·", { t: "x", s: true }], [{ t: "x", s: true }, "·", "(x − 1)"]), "=", "?"], 17, 9) +
    note("Điều kiện: x ≠ 0 và x − 1 ≠ 0", 246),
    "Lật phân thức chia (x − 1)/x thành x/(x − 1) rồi nhân; gạch nhân tử chung x, nhớ điều kiện x ≠ 0, x ≠ 1.");
  put(["g8-v2-b24:quiz", "g8-v2-c1-review-6:quiz"],
    row(210, 60, [F("1", "x", { box: B, boxStroke: BL }), ":", F("2", "x", { box: B, boxStroke: BL })], 22, 18) +
    text(210, 128, "Chia cho phân thức = nhân với phân thức nghịch đảo", 15) +
    row(210, 186, [F("1", "x"), "×", F("?", "?", { box: "#f6e6cf" })], 18, 14) +
    text(282, 190, "nghịch đảo của 2/x", 13, O, "start") +
    note("Viết phép nhân rồi rút gọn", 246),
    "Đổi phép chia thành phép nhân với phân thức nghịch đảo của 2/x, sau đó rút gọn.");

  // ---------- Chương VII: Phương trình bậc nhất và hàm số bậc nhất ----------
  {
    let s = title("4x − 12 = 0  →  cộng 12 vào hai vế  →  4x = 12");
    s += line(85, 92, 335, 92, I, 4) + line(210, 92, 210, 214, I, 3) + `<polygon points="210,206 186,228 234,228" fill="${BL}"/>`;
    [100, 320].forEach(c => {
      s += line(c, 92, c - 66, 200, BL, 1.5) + line(c, 92, c + 66, 200, BL, 1.5) +
        `<path d="M${c - 70} 200 Q${c} 226 ${c + 70} 200 Z" fill="${M}" stroke="${G}" stroke-width="2"/>`;
    });
    [[72, 142], [102, 142], [72, 172], [102, 172]].forEach(([x, y]) => { s += xTile(x, y); });
    for (let c = 0; c < 4; c++) {
      s += rect(285 + c * 18 - 3, 152, 18, 46, "none", O, 3, "3 3");
      for (let k = 0; k < 3; k++) s += unit(285 + c * 18, 156 + k * 14);
    }
    s += text(100, 76, "4 hộp x", 14) + text(320, 76, "12 đơn vị", 14) + note("Chia 12 đơn vị thành 4 phần bằng nhau: mỗi hộp x = ?", 250);
    put(["g8-v2-b25:example:0", "g8-v2-c2-review-3:example:0", "g8-v2-c2-review-8:example:0"], s,
      "Cộng 12 vào hai vế được 4x = 12; cân thăng bằng: 4 hộp x nặng bằng 12 đơn vị, chia đều để tìm một hộp.");
  }
  {
    let s = title("3(x − 2) = x + 8");
    for (let g = 0; g < 3; g++) {
      const x = 22 + g * 62;
      s += rect(x, 48, 56, 44, "none", BL, 6, "4 3") + xTile(x + 4, 57) + rect(x + 32, 59, 20, 22, "#f6e6cf", O, 4) + text(x + 42, 75, "−2", 11, O);
    }
    s += text(225, 76, "=", 20) + xTile(245, 57);
    for (let k = 0; k < 8; k++) s += unit(278 + (k % 4) * 15, 58 + Math.floor(k / 4) * 15);
    s += text(110, 112, "3 nhóm (x − 2)", 13) + text(300, 112, "x + 8", 13);
    s += rect(14, 150, 128, 40, W, G, 8) + text(78, 176, "3x − 6 = x + 8", 15) +
      arrow(146, 170, 196, 170) + text(171, 146, "chuyển vế", 12, O) +
      rect(200, 150, 92, 40, W, G, 8) + text(246, 176, "2x = 14", 15) +
      arrow(296, 170, 336, 170) + text(316, 146, "chia 2", 12, O) +
      rect(340, 150, 66, 40, "#f6e6cf", A, 8) + text(373, 176, "x = ?", 15);
    s += note("Khai triển 3(x − 2) = 3x − 6, rồi thử lại nghiệm ở hai vế", 232);
    put("g8-v2-b25:example:1", s,
      "Mỗi nhóm x − 2 lặp lại 3 lần nên vế trái là 3x − 6; đưa các hạng tử chứa x về một vế rồi chia cho hệ số.");
  }
  {
    let s = title("2x + 6 = 0");
    s += rect(40, 60, 210, 110, W, G, 10) + xTile(62, 100, 30) + xTile(100, 100, 30);
    for (let k = 0; k < 6; k++) s += unit(150 + (k % 3) * 18, 100 + Math.floor(k / 3) * 18, 14);
    s += text(145, 155, "vế trái: 2x + 6", 13) + text(275, 122, "=", 24) + rect(300, 60, 80, 110, W, G, 10) + text(340, 124, "0", 26);
    s += text(340, 155, "vế phải", 13) + text(210, 206, "Bớt 6 ở hai vế, rồi chia hai vế cho 2.", 15) + note("x = ?", 240);
    put("g8-v2-b25:quiz", s, "Mô hình hai vế của phương trình: hai ẩn x cùng 6 đơn vị ở vế trái, vế phải bằng 0.");
  }
  put("g8-v2-b26:example:0",
    title("Gọi x là số bút hộp thứ nhất") +
    text(70, 79, "Hộp 1", 14, I, "end") + bar(80, 58, [{ w: 150, label: "x" }]) +
    text(70, 139, "Hộp 2", 14, I, "end") + bar(80, 118, [{ w: 150, label: "x" }, { w: 70, label: "8", fill: "#f6e6cf", stroke: O }]) +
    `<path d="M318 58 q10 0 10 10 L328 80 q0 9 9 9 q-9 0 -9 9 L328 138 q0 10 -10 10" fill="none" stroke="${O}" stroke-width="2"/>` +
    text(372, 94, "Tổng 38", 14, O) +
    text(210, 196, "x + (x + 8) = 38", 17) + note("Hộp 1 = ? bút, hộp 2 = ? bút", 236),
    "Sơ đồ đoạn thẳng: hộp thứ hai bằng hộp thứ nhất thêm 8 bút; hai hộp cộng lại là 38 bút.");
  {
    const s = title("Tổng thời gian 2,5 giờ") +
      bar(50, 80, [{ w: 240, label: "chạy x giờ" }, { w: 60, label: "nghỉ", fill: "#f6e6cf", stroke: O }], 36) +
      text(170, 70, "45 km/h", 13, G) + text(320, 70, "0,5 giờ", 13, O) +
      text(44, 103, "0", 12, I, "end") + text(356, 103, "2,5 h", 12, I, "start") + brace(50, 350, 126, "x + 0,5 = 2,5") +
      text(210, 210, "Quãng đường = vận tốc × thời gian chạy = 45 · x", 15) + note("Tìm x trước, rồi tính quãng đường = ? km", 242);
    put(["g8-v2-b26:example:1", "g8-v2-c2-review-3:example:1"], s,
      "Trục thời gian gồm phần xe chạy x giờ và phần nghỉ 0,5 giờ; cả hai cộng lại là 2,5 giờ. Chỉ phần chạy tạo ra quãng đường.");
  }
  put(["g8-v2-b26:quiz", "g8-v2-c2-review-3:quiz"],
    title("Hai số có tổng 30") +
    text(100, 79, "Số thứ nhất", 14, I, "end") + bar(110, 58, [{ w: 90, label: "x" }]) +
    text(100, 139, "Số thứ hai", 14, I, "end") + bar(110, 118, [{ w: 90, label: "x" }, { w: 90, label: "x" }]) +
    text(200, 172, "số thứ hai gấp đôi số thứ nhất", 13, O) +
    `<path d="M300 58 q10 0 10 10 L310 80 q0 9 9 9 q-9 0 -9 9 L310 138 q0 10 -10 10" fill="none" stroke="${O}" stroke-width="2"/>` +
    text(352, 94, "30", 15, O) +
    note("Viết tổng hai số theo x rồi cho bằng 30", 220),
    "Sơ đồ đoạn thẳng: số thứ hai dài gấp đôi số thứ nhất x; tổng độ dài hai đoạn là 30.");
  {
    const p = plane(40, 30, 240, 200, -3, 4, -0.5, 10, 1, 1);
    const pts = [];
    for (let x = -3; x <= 3.16; x += 0.1) pts.push(p.P(x, x * x));
    let s = p.svg + poly(pts) + text(p.P(0.9, 8)[0], p.P(0.9, 8)[1], "y = x²", 13, G, "start");
    [-2, 3].forEach(x => {
      const q = p.P(x, x * x), b = p.P(x, 0);
      s += line(b[0], b[1], q[0], q[1], O, 1.5, "4 3") + circle(q[0], q[1], 5, A, O) + text(q[0] + (x < 0 ? -12 : 12), q[1] + 4, "?", 14, O, x < 0 ? "end" : "start");
    });
    s += table(300, 70, 52, 36, [["x", "y = x²"], ["−2", "?"], ["3", "?"]], 52);
    s += text(352, 200, "Thay x vào", 13) + text(352, 218, "công thức", 13);
    put(["g8-v2-b27:example:0", "g8-v2-c2-review-7:example:0"], s,
      "Từ x = −2 và x = 3 trên trục hoành, đi lên tới đồ thị y = x² để đọc tung độ tương ứng.");
  }
  put(["g8-v2-b28:quiz", "g8-v2-c2-review-7:quiz", "g8-v2-c7-review-1:quiz"],
    title("Dạng của hàm số bậc nhất") +
    rect(110, 62, 200, 52, B, BL, 10) + text(210, 96, "y = a · x + b", 24) +
    arrow(176, 120, 90, 160) + rect(20, 162, 132, 30, M, G, 8) + text(86, 182, "a là số, a ≠ 0", 13) +
    arrow(222, 120, 210, 160) + rect(152, 162, 116, 30, M, G, 8) + text(210, 182, "x có số mũ 1", 13) +
    arrow(270, 120, 334, 160) + rect(272, 162, 130, 30, M, G, 8) + text(337, 182, "b là số bất kì", 13) +
    note("x không nằm ở mẫu, không bình phương", 230),
    "Đối chiếu từng công thức với dạng y = ax + b (a ≠ 0).");

  // ---------- Chương VIII: Xác suất ----------
  {
    let s = text(150, 28, "Đồng xu 1", 13, G) + text(265, 28, "Đồng xu 2", 13, G) + text(360, 28, "Kết quả", 13, G);
    s += rect(20, 120, 60, 30, B, BL, 8) + text(50, 140, "Tung", 13);
    const first = [["N", 80], ["S", 190]], leaves = [];
    first.forEach(([a, y1]) => {
      s += line(80, 135, 133, y1, BL, 2);
      [["N", y1 - 30], ["S", y1 + 30]].forEach(([b, y2]) => {
        s += line(167, y1, 248, y2, BL, 2) + coin(265, y2, b);
        leaves.push([a + b, y2]);
      });
      s += coin(150, y1, a);
    });
    leaves.forEach(([v, y]) => { s += line(282, y, 330, y, BL, 1.5, "3 3") + rect(334, y - 14, 52, 28, W, G, 6) + text(360, y + 5, v, 15); });
    s += note("N: ngửa, S: sấp. Kết quả nào có đúng một chữ N?", 248);
    put(["g8-v2-b30:example:0", "g8-v2-c3-review-4:example:0", "g8-v2-c3-review-5:example:0"], s,
      "Sơ đồ cây liệt kê đủ các kết quả khi tung hai đồng xu theo thứ tự; đếm số chữ N trong từng kết quả.");
  }
  {
    const div = ["1", "1, 2", "1, 3", "1, 2, 4", "1, 5", "1, 2, 3, 6"];
    let s = title("Rút một thẻ từ 1 đến 6");
    for (let n = 1; n <= 6; n++) {
      const cx = 30 + (n - 0.5) * 60;
      s += card(cx, 82, String(n)) + text(cx, 138, div[n - 1], 12) + text(cx, 172, String(div[n - 1].split(",").length), 15, O);
    }
    s += text(14, 138, "ước", 11, G, "start");
    s += text(210, 206, "Hàng cam: số ước dương của mỗi số", 14) + note("Số nguyên tố có đúng 2 ước dương: 1 và chính nó", 238);
    put("g8-v2-b30:example:1", s, "Liệt kê ước dương của từng thẻ; thẻ có đúng hai ước dương là số nguyên tố.");
  }
  {
    let s = title("Gieo một con xúc xắc: 6 kết quả có thể");
    for (let n = 1; n <= 6; n++) s += die(30 + (n - 0.5) * 60, 100, n) + text(30 + (n - 0.5) * 60, 146, String(n), 15);
    s += text(210, 196, "Biến cố: “số chấm nhỏ hơn 3”", 16, O) + note("Kết quả nào làm biến cố xảy ra?", 236);
    put("g8-v2-b30:quiz", s, "Sáu mặt xúc xắc từ 1 đến 6 chấm; so sánh từng số chấm với 3.");
  }
  {
    let s = title("6 kết quả đồng khả năng");
    for (let n = 1; n <= 6; n++) {
      const even = n % 2 === 0, cx = 30 + (n - 0.5) * 60;
      s += die(cx, 96, n, 44, even ? "#f6e6cf" : W, even ? O : G) + text(cx, 142, String(n), 15, even ? O : I);
    }
    s += text(210, 176, "Mặt tô cam: số chẵn (thuận lợi)", 14, O) + row(210, 214, ["P(số chẵn) =", F("?", "6")], 17);
    put("g8-v2-b31:example:0", s, "Tô các mặt có số chấm chẵn; xác suất bằng số kết quả thuận lợi chia cho 6 kết quả có thể.");
  }
  {
    let s = title("Rút đều một thẻ trong 5 thẻ");
    for (let n = 1; n <= 5; n++) {
      const big = n > 3, cx = 60 + (n - 1) * 75;
      s += card(cx, 90, String(n), big ? "#f6e6cf" : W, big ? O : G);
    }
    s += line(247, 55, 247, 135, O, 2, "5 4") + text(320, 150, "lớn hơn 3", 14, O);
    s += row(210, 205, ["P(số > 3) =", F("?", "5")], 17);
    put("g8-v2-b31:example:1", s, "Năm thẻ đồng khả năng; các thẻ bên phải vạch đứt là thẻ lớn hơn 3, cũng là kết quả thuận lợi.");
  }
  {
    let s = title("Các mặt của xúc xắc");
    for (let n = 1; n <= 6; n++) s += die(22 + (n - 0.5) * 54, 96, n, 40) + text(22 + (n - 0.5) * 54, 138, String(n), 14);
    s += rect(354, 72, 46, 48, "none", O, 8, "5 4") + text(377, 104, "7?", 18, O);
    s += text(210, 190, "Có mặt nào 7 chấm không?", 15) + note("Biến cố: “ra 7 chấm”", 236);
    put(["g8-v2-b31:quiz", "g8-v2-c3-review-4:quiz", "g8-v2-c3-review-5:quiz"], s,
      "Xúc xắc chỉ có các mặt từ 1 đến 6 chấm; đặt ô 7 chấm bên cạnh để đối chiếu.");
  }
  put("g8-v2-b32:example:0",
    title("Tung đồng xu 80 lần") +
    bar(50, 70, [{ w: 184, label: "Ngửa: 46 lần" }, { w: 136, label: "Sấp: 34 lần", fill: B, stroke: BL }], 36) +
    brace(50, 370, 112, "n = 80 lần tung") +
    row(210, 206, ["Xác suất thực nghiệm =", F("m", "n"), "=", F("46", "80"), "=", "?"], 17),
    "Thanh dài là 80 lần tung, phần xanh là 46 lần ngửa; lấy số lần ngửa chia cho tổng số lần tung.");
  put(["g8-v2-b32:example:1", "g8-v2-c3-review-4:example:1", "g8-v2-c3-review-5:example:1"],
    title("120 lần gieo xúc xắc") +
    text(48, 76, "Thực nghiệm", 13, I, "start") + bar(48, 84, [{ w: 45, fill: A, stroke: O }, { w: 315, fill: W }], 26) + text(70, 128, "18 lần ra 6", 12, O) +
    text(48, 160, "Lí thuyết", 13, I, "start") + bar(48, 168, [{ w: 60, fill: M }, { w: 300, fill: W }], 26) + text(78, 212, "1/6 số lần = 20", 12, G) +
    line(108, 78, 108, 200, G, 1.5, "4 3") +
    row(310, 236, [F("18", "120"), "=", "?", "so với", F("1", "6"), "≈ 0,167"], 14, 10),
    "Phần cam là 18 lần ra mặt 6 trong 120 lần; vạch đứt đánh dấu 1/6 của 120 lần theo lí thuyết để so sánh.");
  {
    let s = title("30 lần thử");
    for (let k = 0; k < 30; k++) {
      const x = 70 + (k % 10) * 31, y = 62 + Math.floor(k / 10) * 34;
      s += circle(x, y, 11, k < 9 ? G : W, G, 2);
    }
    s += circle(80, 190, 9, G, G) + text(95, 195, "thành công: 9", 13, I, "start") + circle(250, 190, 9, W, G) + text(265, 195, "không thành công", 13, I, "start");
    s += row(210, 232, ["Tần suất =", F("số lần thành công", "số lần thử")], 13);
    put("g8-v2-b32:quiz", s, "Mỗi chấm tròn là một lần thử; 9 chấm tô xanh là các lần thành công trong 30 lần.");
  }

  // ---------- Hoạt động thực hành và ôn tập ----------
  function printing(mode) {
    const p = plane(60, 34, 250, 190, 0, 35, 0, 80, 5, 10, ["x", "T"]);
    let s = p.svg + line(...p.P(0, 10), ...p.P(35, 80), G, 2.5);
    s += circle(...p.P(0, 10), 5, A, O) + text(p.P(0, 10)[0] + 10, p.P(0, 10)[1] + 18, "phí mở đơn 10", 12, O, "start");
    if (mode === 0) {
      const q = p.P(15, 40);
      s += line(p.P(15, 0)[0], p.P(15, 0)[1], q[0], q[1], O, 1.5, "4 3") + line(q[0], q[1], p.P(0, 40)[0], q[1], O, 1.5, "4 3") +
        circle(q[0], q[1], 5, A, O) + text(p.P(0, 40)[0] + 8, q[1] - 6, "?", 14, O, "start");
    } else {
      const q = p.P(30, 70);
      s += line(p.P(0, 70)[0], q[1], q[0], q[1], O, 1.5, "4 3") + line(q[0], q[1], q[0], p.P(30, 0)[1], O, 1.5, "4 3") +
        circle(q[0], q[1], 5, A, O) + text(q[0] + 6, p.P(0, 0)[1] - 6, "?", 14, O, "start");
    }
    s += rect(318, 60, 96, 56, B, BL, 8) + text(366, 84, "T = 2x + 10", 13) + text(366, 104, "(nghìn đồng)", 11);
    s += text(366, 150, "x: số trang", 12) + text(366, 168, "mỗi trang 2", 12);
    s += text(366, 214, mode === 0 ? "x = 15, T = ?" : "T = 70, x = ?", 13, O);
    return s;
  }
  put("g8-v2-c6-activity-1:example:0", printing(0),
    "Đồ thị T = 2x + 10 bắt đầu từ phí mở đơn 10; từ x = 15 đi lên đồ thị rồi sang trục T để đọc chi phí.");
  put("g8-v2-c6-activity-1:example:1", printing(1),
    "Từ mức T = 70 nghìn đồng đi ngang tới đồ thị rồi xuống trục x để tìm số trang; kiểm lại bằng 2x + 10 = 70.");
  put("g8-v2-c6-activity-1:quiz",
    title("T = 5x + 20") +
    table(70, 60, 70, 40, [["x", "1", "2", "3"], ["T", "25", "30", "35"]], 70) +
    curve(185, 145, 210, 165, 245, 145) + curve(255, 145, 280, 165, 315, 145) +
    text(250, 186, "mỗi đơn vị x thêm 5", 13, O) +
    note("Khoản cố định là phần không phụ thuộc vào x", 232),
    "Bảng giá trị cho thấy phần thay đổi theo x và phần giữ nguyên; tìm phần không phụ thuộc x.");
  put("g8-v2-c6-activity-3:example:0",
    title("Rút gọn, rồi tính tại x = 4") +
    row(210, 82, [F("x² − 9", "x − 3"), "=", F([{ t: "(x − 3)", s: true }, "(x + 3)"], [{ t: "(x − 3)", s: true }]), "=", "?"], 20) +
    text(210, 150, "x² − 9 = x² − 3² = (x − 3)(x + 3)", 15) +
    rect(40, 180, 150, 34, "#f6e6cf", A, 8) + text(115, 203, "Điều kiện: x ≠ 3", 14, O) +
    rect(220, 180, 160, 34, M, G, 8) + text(300, 203, "x = 4 ≠ 3: giá trị = ?", 14),
    "Phân tích tử thành (x − 3)(x + 3), gạch nhân tử chung với mẫu; x = 4 thỏa điều kiện nên thay vào biểu thức rút gọn.");
  put("g8-v2-c6-activity-3:quiz",
    row(110, 70, [F("x² − 1", [{ t: "x − 1", c: O }], { box: "#f6e6cf" })], 20) +
    text(110, 125, "mẫu ban đầu", 13, O) +
    arrow(170, 70, 250, 70, G) + text(210, 58, "rút gọn", 13, G) + text(300, 78, "x + 1", 20) +
    text(210, 176, "Thay x = 1 vào mẫu ban đầu: 1 − 1 = ?", 15) +
    note("Điều kiện xác định lấy theo phân thức ban đầu", 230),
    "Phân thức ban đầu có mẫu x − 1; dù rút gọn thành x + 1, cần xét x = 1 với mẫu ban đầu.");
  {
    const balls = s => [[-28, 20, G], [0, 26, G], [28, 20, G], [-14, -4, A], [14, -4, A]].map(([dx, dy, c]) => ball(120 + dx, 120 + dy, c)).join("") + s;
    put("g8-v2-c6-activity-4:example:0",
      title("Túi có 5 bóng cùng kích thước") + bag(120, 120) + balls("") +
      ball(270, 80, G) + text(292, 85, "3 bóng xanh", 14, I, "start") +
      ball(270, 118, A) + text(292, 123, "2 bóng vàng", 14, I, "start") +
      row(300, 196, ["P(xanh) =", F("?", "5")], 17),
      "Năm bóng đồng khả năng, trong đó 3 bóng xanh là kết quả thuận lợi.");
    put("g8-v2-c6-activity-4:quiz",
      title("Thí nghiệm lặp lại nhiều lần") + bag(120, 120) + balls("") +
      ball(300, 90, G) + arrow(170, 92, 282, 90, G) + text(230, 80, "lấy ra", 13, G) +
      curve(300, 110, 260, 190, 172, 160, O) + text(296, 172, "trả lại?", 13, O, "start") +
      note("Để mỗi lần thử túi vẫn có 3 xanh, 2 vàng thì làm gì?", 246),
      "Túi có 3 bóng xanh và 2 bóng vàng; mũi tên cam hỏi có cần trả bóng lại trước lần thử sau hay không.");
  }
  put("g8-v2-c6-activity-4:example:1",
    title("50 lần mô phỏng") +
    text(48, 74, "Thực nghiệm", 13, I, "start") + bar(48, 82, [{ w: 168, fill: M, label: "28 lần xanh" }, { w: 132, fill: W }], 28) +
    text(48, 148, "Lí thuyết 0,6", 13, I, "start") + bar(48, 156, [{ w: 180, fill: "#f6e6cf", stroke: O, label: "0,6 · 50 = 30" }, { w: 120, fill: W }], 28) +
    line(228, 70, 228, 196, O, 1.5, "4 3") +
    row(210, 228, ["Tần suất =", F("28", "50"), "= ?", "; chênh lệch với 0,6 = ?"], 14, 6),
    "Thanh trên là kết quả 50 lần mô phỏng, thanh dưới là mức lí thuyết 0,6; vạch đứt giúp thấy khoảng chênh lệch.");
  {
    const tile = (x, y, v, hl) => rect(x, y, 30, 30, hl ? "#f6e6cf" : M, hl ? O : G, 5) + text(x + 15, y + 21, v, 15, hl ? O : I);
    let s = title("Tìm nhân tử chung của 6x² và 9xy");
    s += text(96, 92, "6x² =", 16, I, "end");
    [["2", 0], ["3", 1], ["x", 1], ["x", 0]].forEach(([v, h], i) => { s += tile(106 + i * 40, 70, v, h); });
    s += text(96, 152, "9xy =", 16, I, "end");
    [["3", 0], ["3", 1], ["x", 1], ["y", 0]].forEach(([v, h], i) => { s += tile(106 + i * 40, 130, v, h); });
    s += text(340, 100, "Ô cam: nhân tử", 13, O) + text(340, 118, "có ở cả hai hạng tử", 13, O);
    s += text(210, 206, "6x² − 9xy = 3x · ( ? − ? )", 17) + note("Chia từng hạng tử cho nhân tử chung 3x", 240);
    put("g8-v2-c7-review-1:example:0", s, "Viết mỗi hạng tử thành tích; các ô cam 3 và x xuất hiện ở cả hai nên nhân tử chung là 3x.");
  }

  window.GeometryExercises.register(8, reg);
})();
