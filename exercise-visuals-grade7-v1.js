(() => {
  "use strict";
  const G = "#16766a", O = "#94520f", I = "#213c44", M = "#dceee3", B = "#e3edf7", A = "#e4ac62", L = "#829ebe";
  const RED = "#c8553d", YEL = "#e9c95a";
  const registry = {};
  const n = v => Math.round(v * 100) / 100;
  const t = (x, y, v, s = 14, c = I, a = "middle") => window.MathFormat.svgText(n(x), n(y), v, s, c, a);
  const rect = (x, y, w, h, fill = M, stroke = G, sw = 2, rx = 0, dash = "") =>
    `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const ln = (x1, y1, x2, y2, c = I, w = 2, dash = "") =>
    `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const dot = (x, y, r = 5, fill = I) => `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="${fill}" stroke="#fff" stroke-width="1.5"/>`;
  function arrow(x1, y1, x2, y2, c = O, w = 2) {
    const a = Math.atan2(y2 - y1, x2 - x1), h = 9;
    const p = s => `${n(x2 - h * Math.cos(a + s))},${n(y2 - h * Math.sin(a + s))}`;
    return ln(x1, y1, x2, y2, c, w) + `<polygon points="${n(x2)},${n(y2)} ${p(0.45)} ${p(-0.45)}" fill="${c}"/>`;
  }
  const title = v => t(210, 30, v, 15, G);
  const note = v => t(210, 246, v, 15, I);
  const card = (x, y, w, h, v, fill = B, stroke = L, size = 16, c = I) =>
    rect(x, y, w, h, fill, stroke, 2, 8) + t(x + w / 2, y + h / 2 + size * 0.35, v, size, c);
  const cross = (x, y, w, h, c = RED) => ln(x + 4, y + 4, x + w - 4, y + h - 4, c, 2.5) + ln(x + w - 4, y + 4, x + 4, y + h - 4, c, 2.5);
  function put(key, body, caption) {
    if (registry[key]) throw new Error(`Trùng hình Toán 7 tập 1: ${key}`);
    registry[key] = { body, caption };
  }

  // Number line: o = {x0, x1, y, min, max, step, labels:[[v,label]], pts:[[v,label,color,above]]}
  function numberLine(o) {
    const X = v => o.x0 + (v - o.min) / (o.max - o.min) * (o.x1 - o.x0);
    let s = arrow(o.x0 - 12, o.y, o.x1 + 20, o.y, I, 2);
    if (o.step) for (let v = o.min, k = 0; v <= o.max + 1e-9; k++, v = o.min + k * o.step) s += ln(X(v), o.y - 6, X(v), o.y + 6, I, 1.5);
    (o.labels || []).forEach(([v, l]) => { s += ln(X(v), o.y - 9, X(v), o.y + 9, I, 2) + t(X(v), o.y + 30, l, 14); });
    (o.pts || []).forEach(([v, l, c, up]) => { s += dot(X(v), o.y, 6, c) + (l ? t(X(v), up ? o.y - 20 : o.y + 32, l, 15, c) : ""); });
    return { s, X };
  }
  // Fraction bar split into cells; fills: array of colors (or null) per cell
  function bar(x, y, w, h, cells, fills, group = 0) {
    const cw = w / cells;
    let s = rect(x, y, w, h, "#fff", G, 2);
    for (let i = 0; i < cells; i++) if (fills[i]) s += rect(x + i * cw, y, cw, h, fills[i], "none", 0);
    for (let i = 1; i < cells; i++) {
      const strong = group && i % group === 0;
      s += ln(x + i * cw, y, x + i * cw, y + h, strong ? G : L, strong ? 2 : 1);
    }
    return s + rect(x, y, w, h, "none", G, 2);
  }
  const fills = (spec) => spec.flatMap(([k, c]) => Array(k).fill(c));
  // Balance scale with two pans
  function balance(left, right, y0 = 52) {
    const beam = y0 + 44;
    return rect(60, y0, 120, 40, B, L, 2, 8) + t(120, y0 + 26, left, 17) +
      rect(240, y0, 120, 40, B, L, 2, 8) + t(300, y0 + 26, right, 17) +
      ln(60, beam, 360, beam, I, 4) + `<polygon points="210,${beam} 188,${beam + 46} 232,${beam + 46}" fill="${A}" stroke="${O}" stroke-width="2"/>` +
      ln(160, beam + 46, 260, beam + 46, I, 3) + t(210, beam - 8, "=", 18, O);
  }
  // Vertical list of step boxes joined by arrows
  function ladder(items, x = 70, w = 280, y0 = 46, gap = 60) {
    let s = "";
    items.forEach(([tag, expr], i) => {
      const y = y0 + i * gap;
      s += rect(x, y, w, 42, i === items.length - 1 ? "#fbefdc" : M, i === items.length - 1 ? A : G, 2, 10) +
        `<circle cx="${x + 24}" cy="${y + 21}" r="13" fill="${G}"/>` + t(x + 24, y + 26, String(i + 1), 14, "#fff") +
        t(x + 46, y + 26, tag, 14, I, "start") + t(x + w - 16, y + 27, expr, 16, O, "end");
      if (i < items.length - 1) s += arrow(x + w / 2, y + 42, x + w / 2, y + gap - 2, L, 2);
    });
    return s;
  }
  // Line or bar chart
  function chart(o) {
    const { x, y, w, h, min, max, step, cats, vals } = o;
    const Y = v => y + h - (v - min) / (max - min) * h, cw = w / cats.length, X = i => x + cw * (i + 0.5);
    let s = "";
    for (let v = min; v <= max + 1e-9; v += step) s += ln(x, Y(v), x + w, Y(v), "#e1e7ea", 1) + t(x - 8, Y(v) + 5, String(v).replace(".", ","), 12, I, "end");
    s += arrow(x, y + h, x, y - 14, I, 1.5) + arrow(x, y + h, x + w + 12, y + h, I, 1.5);
    if (o.ylabel) s += t(x + 6, y - 18, o.ylabel, 12, I, "start");
    if (o.xlabel) s += t(x + w + 8, y + h + 32, o.xlabel, 12, I, "end");
    cats.forEach((c, i) => { s += t(X(i), y + h + 18, c, 13); });
    if (o.type === "bar") vals.forEach((v, i) => { if (v > min) s += rect(X(i) - cw * 0.25, Y(v), cw * 0.5, Y(min) - Y(v), o.colors ? o.colors[i] : M, G, 2); });
    else {
      s += `<polyline points="${vals.map((v, i) => `${n(X(i))},${n(Y(v))}`).join(" ")}" fill="none" stroke="${G}" stroke-width="3"/>`;
      if (o.dashFrom != null) s += "";
      vals.forEach((v, i) => { s += dot(X(i), Y(v), 6, O); });
    }
    if (o.show !== false) vals.forEach((v, i) => { s += t(X(i), Y(v) - 12, (o.valLabels || [])[i] || String(v), 14, O); });
    return { s, X, Y };
  }
  function sector(cx, cy, r, f0, f1, fill) {
    const P = f => [cx + r * Math.sin(2 * Math.PI * f), cy - r * Math.cos(2 * Math.PI * f)];
    const [x0, y0] = P(f0), [x1, y1] = P(f1);
    return `<path d="M${cx},${cy} L${n(x0)},${n(y0)} A${r},${r} 0 ${f1 - f0 > 0.5 ? 1 : 0} 1 ${n(x1)},${n(y1)} Z" fill="${fill}" stroke="#fff" stroke-width="2"/>`;
  }
  function digits(list, x0, y, w = 40, gap = 6, marks = {}) {
    let s = "";
    list.forEach((d, i) => {
      const x = x0 + i * (w + gap);
      if (d === "," || d === "…") s += t(x + w / 2, y + 34, d, 26, I);
      else s += rect(x, y, w, 48, marks[i] || "#fff", marks[i] ? O : L, 2, 6) + t(x + w / 2, y + 33, d, 24, I);
    });
    return s;
  }
  const digitX = (i, x0, w = 40, gap = 6) => x0 + i * (w + gap) + w / 2;

  /* ---------- g7-v1-b1 ---------- */
  {
    const nl = numberLine({ x0: 45, x1: 375, y: 112, min: -1, max: 0, step: 1 / 12, labels: [[-1, "−1"], [0, "0"]],
      pts: [[-10 / 12, "−5/6", G, true], [-9 / 12, "−3/4", O, true]] });
    put("g7-v1-b1:example:0", title("Đặt −5/6 và −3/4 lên trục số (mỗi vạch là 1/12)") + nl.s +
      t(210, 195, "−5/6 = −10/12   và   −3/4 = −9/12", 16) + note("Điểm nằm bên trái biểu diễn số nhỏ hơn: −5/6 ? −3/4"),
    "Đoạn từ −1 đến 0 chia thành 12 phần bằng nhau; quy đồng −5/6 = −10/12 và −3/4 = −9/12 rồi so sánh vị trí hai điểm.");
  }
  {
    let grid = "";
    for (let i = 0; i < 100; i++) {
      const c = Math.floor(i / 10), r = i % 10;
      grid += rect(30 + c * 15, 52 + r * 15, 15, 15, i < 35 ? A : "#fff", L, 1);
    }
    grid += rect(30, 52, 150, 150, "none", G, 2);
    const nl = numberLine({ x0: 225, x1: 385, y: 170, min: -0.5, max: 0.5, step: 0.1, labels: [[0, "0"]],
      pts: [[0.35, "0,35", O, true], [-0.35, "?", G, true]] });
    put("g7-v1-b1:example:1", grid + t(105, 222, "35 ô trong 100 ô", 13) +
      t(305, 70, "0,35 = 35/100 = ?", 17) + t(305, 104, "(rút gọn phân số)", 13) + nl.s +
      t(305, 224, "hai điểm cách 0 bằng nhau", 12, G) +
      note("Số đối của 0,35 nằm đối xứng qua 0; tổng hai số bằng 0"),
    "0,35 là 35 phần trăm (35 ô trong 100 ô). Rút gọn 35/100, rồi tìm điểm đối xứng với 0,35 qua điểm 0.");
  }
  {
    const nl = numberLine({ x0: 50, x1: 370, y: 170, min: -1, max: 1, step: 0.5, labels: [[-1, "−1"], [0, "0"], [1, "1"]] });
    put("g7-v1-b1:quiz", title("Bốn số cần so sánh") +
      card(35, 50, 74, 52, "−2/3") + card(129, 50, 74, 52, "−1/6") + card(223, 50, 74, 52, "0") + card(317, 50, 74, 52, "1/4") +
      rect(nl.X(-1) - 10, 140, nl.X(0) - nl.X(-1) + 10, 24, "#fbefdc", "none", 0) + rect(nl.X(0), 140, nl.X(1) - nl.X(0) + 10, 24, M, "none", 0) +
      t(nl.X(-0.5), 156, "số âm", 13, O) + t(nl.X(0.5), 156, "số dương", 13, G) + nl.s +
      note("Trên trục số, số nằm càng về bên phải càng lớn"),
    "Bốn số −2/3; −1/6; 0; 1/4 và trục số với phần số âm, số dương để học sinh tự đặt các điểm.");
  }

  /* ---------- g7-v1-b2 ---------- */
  put("g7-v1-b2:example:0", title("Đổi về mẫu chung 24") +
    t(62, 82, "5/8 = 15/24", 14) + bar(115, 58, 288, 34, 24, fills([[15, A]]), 3) +
    t(62, 137, "1/6 = 4/24", 14) + bar(115, 113, 288, 34, 24, fills([[4, L]]), 4) +
    t(62, 192, "15/24 − 4/24", 13) + bar(115, 168, 288, 34, 24, fills([[11, A], [4, "#f3d9cf"]]), 0) +
    (() => { let s = ""; for (let i = 11; i < 15; i++) s += cross(115 + i * 12, 168, 12, 34); return s; })() +
    note("Phần còn lại: ?/24"),
  "Thanh 5/8 chia mỗi phần tám thành 3 ô (15 ô trong 24), thanh 1/6 chia mỗi phần sáu thành 4 ô (4 ô trong 24); bỏ đi 4 ô rồi đếm phần còn lại.");
  put("g7-v1-b2:example:1", title("Chia cho một phân số = nhân với số nghịch đảo") +
    card(110, 50, 200, 52, "(−9/10) : (3/5)", B, L, 18) + arrow(210, 104, 210, 128, O) +
    t(220, 121, "đảo ngược 3/5 thành 5/3", 13, O, "start") +
    card(110, 130, 200, 52, "(−9/10) × (5/3)", M, G, 18) +
    t(105, 210, "9 và 3: cùng chia cho 3", 14) + t(315, 210, "5 và 10: cùng chia cho 5", 14) +
    note("Rút gọn chéo rồi nhân: kết quả = ?"),
  "Đổi phép chia cho 3/5 thành phép nhân với 5/3, rồi rút gọn chéo 9 với 3 và 5 với 10 trước khi nhân.");
  put("g7-v1-b2:quiz", title("Cộng 2/3 và 1/6") +
    t(62, 82, "2/3", 16) + bar(115, 58, 288, 34, 3, fills([[2, A]])) +
    (() => { let s = ""; for (const i of [1, 3, 5]) s += ln(115 + i * 48, 58, 115 + i * 48, 92, L, 1, "4 3"); return s; })() +
    t(62, 137, "1/6", 16) + bar(115, 113, 288, 34, 6, fills([[1, L]])) +
    t(62, 192, "tổng", 15) + bar(115, 168, 288, 34, 6, []) + t(259, 191, "?", 18, O) +
    note("Gợi ý: chia mỗi phần ba thành 2 phần sáu"),
  "Thanh 2/3 (đường nét đứt chia thành phần sáu) và thanh 1/6 có cùng độ dài đơn vị; thanh tổng chưa được tô.");

  /* ---------- g7-v1-c1-review-14 ---------- */
  {
    const nl = numberLine({ x0: 45, x1: 375, y: 110, min: -1, max: 0, step: 1 / 6, labels: [[-1, "−1"], [0, "0"]],
      pts: [[-1 / 2, "−1/2", G, true], [-2 / 3, "−2/3", O, true]] });
    put("g7-v1-c1-review-14:example:0", title("Mỗi vạch là 1/6") + nl.s +
      t(210, 168, "−1/2 = −3/6        −2/3 = −4/6", 16) +
      t(210, 210, "Tổng: (−3/6) + (−4/6) = ?", 16, O) + note("Số bên trái nhỏ hơn; sắp xếp từ nhỏ đến lớn"),
    "Trục số từ −1 đến 0 chia thành 6 phần; đặt −1/2 = −3/6 và −2/3 = −4/6, rồi cộng hai phân số cùng mẫu 6.");
  }
  {
    let jug = "";
    for (let i = 0; i < 8; i++) {
      const y = 46 + i * 18, c = i === 0 ? "#fff" : i <= 2 ? A : L;
      jug += rect(60, y, 80, 18, c, "#b7c7d3", 1);
    }
    jug += rect(60, 46, 80, 144, "none", G, 2.5) + t(100, 212, "bình có 7/8 lít", 13);
    jug += t(150, 80, "rót 1/4 = 2/8 lít", 13, O, "start") + arrow(152, 92, 142, 95, O);
    const cup = x => `<path d="M${x},140 L${x + 8},200 L${x + 42},200 L${x + 50},140 Z" fill="${B}" stroke="${G}" stroke-width="2"/>` + t(x + 25, 178, "?", 18, O);
    put("g7-v1-c1-review-14:example:1", jug + arrow(150, 150, 222, 150, G) + t(185, 140, "còn lại", 12, G) +
      cup(232) + cup(292) + cup(352) + t(318, 124, "chia đều 3 cốc", 14) + note("Mỗi cốc: (phần còn lại) : 3 = ? lít"),
    "Bình chia thành 8 vạch, có 7/8 lít; 2 vạch màu cam (1/4 = 2/8 lít) được rót ra, phần còn lại chia đều vào 3 cốc.");
  }
  put("g7-v1-c1-review-14:quiz", title("(−3/4) × (−2/3)") +
    ladder([["Dấu: (−) × (−)", "→ ?"], ["Nhân các tử", "3 × 2"], ["Nhân các mẫu", "4 × 3"]], 70, 280, 50, 58) +
    note("Ghép dấu với phân số rồi rút gọn"),
  "Tách phép nhân hai phân số âm thành ba việc: xác định dấu, nhân tử với tử, nhân mẫu với mẫu.");

  /* ---------- g7-v1-b3 ---------- */
  put("g7-v1-b3:example:0", title("(−2/3)^3 là tích của 3 thừa số bằng nhau") +
    card(40, 56, 80, 56, "(−2/3)", B, L, 18) + t(140, 90, "×", 20) + card(160, 56, 80, 56, "(−2/3)", B, L, 18) +
    t(260, 90, "×", 20) + card(280, 56, 80, 56, "(−2/3)", B, L, 18) +
    t(210, 150, "Tử: (−2) × (−2) × (−2)", 16, O) + t(210, 180, "Mẫu: 3 × 3 × 3", 16, G) +
    t(210, 210, "3 thừa số âm (số lẻ) → tích mang dấu ?", 14) + note("(−2/3)^3 = ?"),
  "Viết (−2/3)^3 thành tích ba thừa số −2/3; nhân các tử, nhân các mẫu và đếm số dấu trừ.");
  {
    let s = "";
    const cx = i => 34 + i * 60 + (i >> 1) * 6;
    for (let i = 0; i < 6; i++) s += card(cx(i), 70, 50, 44, "5/7", B, L, 16);
    for (let k = 0; k < 3; k++) {
      const a = cx(2 * k), b = cx(2 * k + 1) + 50;
      s += `<path d="M${a},66 Q${a},56 ${a + 8},56 L${b - 8},56 Q${b},56 ${b},66" fill="none" stroke="${G}" stroke-width="2"/>` + t((a + b) / 2, 50, "(5/7)^2", 13, G);
    }
    s += t(210, 140, "6 thừa số 5/7 (số mũ 2 × 3)", 14);
    for (let i = 0; i < 6; i++) s += card(cx(i), 156, 50, 44, "5/7", i < 4 ? "#f6e3dc" : M, i < 4 ? RED : G, 16) + (i < 4 ? cross(cx(i), 156, 50, 44) : "");
    s += t(150, 220, "chia cho (5/7)^4: bỏ 4 thừa số", 13, RED);
    put("g7-v1-b3:example:1", s + note("((5/7)^2)^3 : (5/7)^4: còn lại mấy thừa số 5/7? Kết quả = ?"),
      "Lũy thừa của lũy thừa tạo ra 6 thừa số 5/7; phép chia cho (5/7)^4 bỏ đi 4 thừa số, phần còn lại cần tính.");
  }
  {
    let s = title("Viết lũy thừa thành tích (x ≠ 0)");
    for (let i = 0; i < 5; i++) s += card(80 + i * 54, 58, 44, 44, "x", B, L, 18);
    s += ln(70, 122, 350, 122, I, 2.5);
    for (let i = 0; i < 2; i++) s += card(156 + i * 54, 140, 44, 44, "x", B, L, 18);
    s += t(375, 86, "x^5", 16, O, "start") + t(375, 168, "x^2", 16, O, "start");
    put("g7-v1-b3:quiz", s + note("x^5 : x^2 = ?"), "Tử có 5 thừa số x, mẫu có 2 thừa số x; nhớ quy tắc chia hai lũy thừa cùng cơ số khác 0.");
  }

  /* ---------- g7-v1-b4 ---------- */
  put("g7-v1-b4:example:0", title("3/4 − (1/2)^2 : 2") +
    ladder([["Lũy thừa trước", "(1/2)^2"], ["Rồi đến phép chia", "… : 2"], ["Trừ sau cùng", "3/4 − …"]], 70, 280, 50, 58) +
    note("Kết quả cuối cùng: ?"),
  "Thứ tự thực hiện: lũy thừa, rồi nhân chia, cuối cùng cộng trừ.");
  put("g7-v1-b4:example:1", title("Giữ thăng bằng hai vế") + balance("x − 5/6", "−1/3") +
    t(210, 180, "Chuyển vế: −5/6 sang vế phải thành +5/6", 14, O) +
    t(210, 214, "x = −1/3 + 5/6", 17) + note("x = ?  (thay lại vào đề để kiểm tra)"),
  "Phương trình x − 5/6 = −1/3 như cân thăng bằng; chuyển −5/6 sang vế phải phải đổi dấu thành +5/6.");
  put("g7-v1-b4:quiz", title("Tìm x để hai vế bằng nhau") + balance("x + 2/5", "1/10") +
    t(210, 196, "Chuyển một số hạng sang vế kia thì đổi dấu", 14, O) + note("x = ?"),
  "Cân thăng bằng: vế trái x + 2/5, vế phải 1/10.");

  /* ---------- g7-v1-c1-review-23 ---------- */
  put("g7-v1-c1-review-23:example:0", title("2 − 3 × (−1/2)^2") +
    ladder([["Lũy thừa", "(−1/2)^2"], ["Nhân với 3", "3 × …"], ["Lấy 2 trừ", "2 − …"]], 70, 280, 50, 58) +
    note("Kết quả: ?"),
  "Tính lũy thừa trước, rồi phép nhân, cuối cùng phép trừ; chú ý bình phương của số âm.");
  put("g7-v1-c1-review-23:example:1", balance("x + (2/3)^2", "7/9", 46) +
    bar(75, 172, 270, 32, 9, fills([[3, M], [4, A]])) +
    t(120, 194, "x", 16, G) + t(255, 194, "(2/3)^2", 14, O) + t(375, 194, "7/9", 15) +
    note("(2/3)^2 = 4/9, nên x = 7/9 − 4/9 = ?"),
  "Thanh 7/9 gồm phần x và phần (2/3)^2 = 4/9; muốn tìm x, lấy 7/9 bớt đi 4/9.");
  {
    let g = "";
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) g += rect(40 + c * 40, 56 + r * 40, 40, 40, r === 0 && c === 0 ? A : "#fff", L, 1);
    g += rect(40, 56, 120, 120, "none", G, 2) + t(100, 198, "(1/3)^2: 1 ô trong 9 ô", 13);
    put("g7-v1-c1-review-23:quiz", title("((1/3)^2)^2") + g +
      rect(196, 66, 196, 80, B, L, 2, 10) + rect(232, 84, 110, 44, M, G, 2, 8) + t(287, 113, "(1/3)^2", 16) +
      t(214, 113, "(", 26, O) + t(358, 113, ")", 26, O) + t(374, 98, "2", 16, O) +
      t(294, 178, "Lũy thừa của lũy thừa:", 14) + t(294, 200, "nhân hai số mũ", 14) + note("((1/3)^2)^2 = ?"),
    "Hình vuông đơn vị chia 9 ô minh họa (1/3)^2; biểu thức còn được bình phương thêm một lần nữa.");
  }

  /* ---------- g7-v1-c1-review-25 ---------- */
  put("g7-v1-c1-review-25:example:0", title("(5/6 − 1/3)^2 : (−1/4)") +
    ladder([["Trong ngoặc", "5/6 − 1/3"], ["Bình phương", "(…)^2"], ["Chia (−1/4) = nhân (−4)", "… × (−4)"]], 60, 300, 50, 58) +
    note("Kết quả: ?"),
  "Làm phép trừ trong ngoặc, bình phương kết quả, rồi chia cho −1/4 bằng cách nhân với −4.");
  put("g7-v1-c1-review-25:example:1", balance("(3x)/4 − 1/2", "1/4", 46) +
    t(210, 176, "Bước 1: chuyển −1/2 sang phải thành +1/2", 14, O) +
    t(210, 204, "Bước 2: nhân hai vế với 4/3", 14, G) + note("x = ?  (thay lại để kiểm tra)"),
  "Hai vế của đẳng thức như cân thăng bằng; chuyển vế −1/2 rồi nhân hai vế với 4/3 để tìm x.");
  put("g7-v1-c1-review-25:quiz", title("(−2)^3 + 10") +
    card(50, 56, 70, 50, "(−2)", B, L, 18) + t(140, 88, "×", 20) + card(160, 56, 70, 50, "(−2)", B, L, 18) +
    t(250, 88, "×", 20) + card(270, 56, 70, 50, "(−2)", B, L, 18) + t(372, 88, "+ 10", 18, O) +
    t(210, 150, "3 thừa số âm → tích mang dấu ?", 15) + t(210, 180, "Tính lũy thừa trước, cộng 10 sau", 15, G) +
    note("Giá trị biểu thức = ?"),
  "(−2)^3 là tích ba thừa số −2; tính lũy thừa trước rồi mới cộng 10.");

  /* ---------- g7-v1-b5 ---------- */
  {
    const rows = [["50 : 11 = 4", "dư 6"], ["60 : 11 = 5", "dư 5"], ["50 : 11 = 4", "dư 6"], ["60 : 11 = 5", "dư 5"]];
    let s = title("Chia 5 cho 11, theo dõi số dư");
    rows.forEach(([a, b], i) => {
      const y = 44 + i * 34;
      s += rect(30, y, 190, 28, i < 2 ? M : B, i < 2 ? G : L, 1.5, 6) + t(42, y + 19, a, 15, I, "start") + t(208, y + 19, b, 15, O, "end");
    });
    s += `<path d="M222,${44 + 34 + 14} C262,${100} 262,${118} 222,${44 + 68 + 14}" fill="none" stroke="${RED}" stroke-width="2"/>` +
      t(310, 104, "số dư 5 quay lại", 13, RED) + t(310, 122, "→ lặp lại", 13, RED);
    s += digits(["0", ",", "4", "5", "4", "5", "…"], 245, 156, 22, 3).replace(/font-size="24"/g, 'font-size="18"');
    put("g7-v1-b5:example:0", s + t(125, 206, "5/11 = 0,4545…", 15) + note("Nhóm chữ số lặp lại (chu kì) là ?"),
      "Thực hiện phép chia 5 : 11 và ghi số dư; khi số dư lặp lại thì các chữ số thương cũng lặp lại.");
  }
  {
    const x0 = 40, w = 44, gap = 8;
    let s = title("2,1(6) = 2,1666…") + digits(["2", ",", "1", "6", "6", "6", "…"], x0, 92, w, gap, { 3: M, 4: "#fbefdc" });
    s += t(digitX(2, x0, w, gap), 76, "1/10", 13) + t(digitX(3, x0, w, gap), 76, "1/100", 13, G) + t(digitX(4, x0, w, gap), 76, "1/1000", 13, O);
    s += t(digitX(3, x0, w, gap), 168, "hàng cần làm tròn", 13, G) + arrow(digitX(4, x0, w, gap) + 30, 186, digitX(4, x0, w, gap) + 4, 144, O) +
      t(250, 204, "6 ≥ 5 → tăng hàng phần trăm thêm 1", 13, O);
    put("g7-v1-b5:example:1", s + note("2,1(6) ≈ ?  (làm tròn đến hàng phần trăm)"),
      "Viết 2,1(6) thành 2,1666…; nhìn chữ số hàng phần nghìn để quyết định làm tròn hàng phần trăm.");
  }
  put("g7-v1-b5:quiz", title("Đọc số thập phân vô hạn tuần hoàn") + t(210, 92, "0,12(34)", 30, G) +
    t(210, 140, "= 0,1234343434…", 22) +
    t(210, 186, "Dấu ngoặc ( ) chỉ nhóm chữ số lặp lại mãi", 14, O) + note("Chu kì của 0,12(34) là ?"),
  "Số 0,12(34) viết đầy đủ là 0,1234343434…; tìm nhóm chữ số được lặp lại.");

  /* ---------- g7-v1-b6 ---------- */
  {
    const nl = numberLine({ x0: 50, x1: 370, y: 120, min: 2.6, max: 2.7, step: 0.01, labels: [[2.6, "2,6"], [2.65, "2,65"], [2.7, "2,7"]],
      pts: [[Math.sqrt(7), "√7", O, true]] });
    put("g7-v1-b6:example:1", title("Kẹp √7 giữa các số thập phân") + nl.s +
      t(nl.X(2.6) + 6, 172, "2,6² = 6,76", 13, G) + t(nl.X(2.65), 172, "2,65² = 7,0225", 13, G) + t(nl.X(2.7) - 8, 172, "2,7² = 7,29", 13, G) +
      t(210, 206, "2,64² = 6,9696 < 7 < 7,0225 = 2,65²", 15) + note("√7 nằm trước mốc 2,65, nên √7 ≈ ? (hàng phần mười)"),
    "Trục số từ 2,6 đến 2,7 chia 10 vạch; dưới mỗi mốc ghi bình phương của nó để thấy √7 nằm giữa 2,64 và 2,65.");
  }
  put("g7-v1-b6:quiz", title("Hình vuông có diện tích 0,64") +
    rect(140, 52, 140, 140, M, G, 2.5) + t(210, 128, "S = 0,64", 18, G) + t(210, 214, "cạnh = ?", 15, O) + t(300, 128, "?", 18, O, "start") +
    note("Căn bậc hai số học: số không âm x với x² = 0,64"),
  "Hình vuông diện tích 0,64; độ dài cạnh (một số không âm) chính là căn bậc hai số học cần tìm.");

  /* ---------- g7-v1-b7 ---------- */
  {
    const nl = numberLine({ x0: 50, x1: 370, y: 116, min: -2, max: -1, step: 0.1, labels: [[-2, "−2"], [-1, "−1"]],
      pts: [[-1.5, "−1,5", G, true], [-Math.sqrt(3), "−√3", O, true]] });
    put("g7-v1-b7:example:0", title("So sánh −√3 và −1,5") + nl.s +
      t(210, 184, "1,5² = 2,25 < 3  nên  √3 > 1,5", 16) +
      t(210, 212, "Lấy số đối hai vế thì chiều so sánh đổi ngược", 14, O) + note("−√3 ? −1,5"),
    "So sánh bình phương 1,5² = 2,25 với 3 để biết √3 > 1,5, rồi đổi chiều khi lấy số đối; trục số giúp kiểm tra vị trí.");
  }
  {
    const nl = numberLine({ x0: 40, x1: 380, y: 150, min: -2, max: 1, step: 0.25, labels: [[-2, "−2"], [-1, "−1"], [0, "0"], [1, "1"]],
      pts: [[-7 / 4, "", O], [1 / 4, "", G]] });
    put("g7-v1-b7:example:1", title("Giá trị tuyệt đối = khoảng cách đến 0") + nl.s +
      t(nl.X(-7 / 4), 136, "−7/4", 14, O) + t(nl.X(1 / 4) + 8, 136, "1/4", 14, G) +
      arrow(nl.X(0), 82, nl.X(-7 / 4), 82, O) + t((nl.X(0) + nl.X(-7 / 4)) / 2, 70, "|−7/4| = 7/4", 14, O) +
      arrow(nl.X(0), 104, nl.X(1 / 4), 104, G) + t(nl.X(1 / 4) + 8, 108, "|1/4| = 1/4", 14, G, "start") +
      ln(nl.X(0), 74, nl.X(0), 150, L, 1, "3 3") + note("|−7/4| + |1/4| = 7/4 + 1/4 = ?"),
    "Trên trục số, độ dài từ 0 đến −7/4 là 7/4 và từ 0 đến 1/4 là 1/4; cộng hai khoảng cách.");
  }
  {
    const nl = numberLine({ x0: 50, x1: 370, y: 150, min: -3, max: 3, step: 1, labels: [[-3, "−3"], [-2, "−2"], [-1, "−1"], [0, "0"], [1, "1"], [2, "2"], [3, "3"]],
      pts: [[-Math.sqrt(5), "", O]] });
    const a = nl.X(-Math.sqrt(5)), b = nl.X(0);
    put("g7-v1-b7:quiz", title("|−√5| là khoảng cách từ −√5 đến 0") + nl.s +
      `<path d="M${n(a)},${n(140)} Q${n((a + b) / 2)},60 ${n(b)},140" fill="none" stroke="${G}" stroke-width="2" stroke-dasharray="6 4"/>` +
      t(a - 8, 130, "−√5", 15, O, "end") + t((a + b) / 2, 88, "khoảng cách = ?", 14, G) + note("Khoảng cách luôn không âm"),
    "Điểm −√5 trên trục số và cung nối đến 0 biểu diễn |−√5|.");
  }

  /* ---------- g7-v1-c2-review-37 ---------- */
  {
    const nl = numberLine({ x0: 225, x1: 385, y: 150, min: -3, max: 0, step: 0.5, labels: [[-3, "−3"], [-2, "−2"], [-1, "−1"], [0, "0"]],
      pts: [[-2.5, "−5/2", O, true]] });
    put("g7-v1-c2-review-37:example:0", title("√36 − |−5/2|") +
      rect(45, 60, 120, 120, M, G, 2.5) + t(105, 126, "S = 36", 17, G) + t(105, 200, "cạnh √36 = ?", 14, O) +
      nl.s + arrow(nl.X(0), 104, nl.X(-2.5), 104, G) + t(nl.X(-1.25), 94, "|−5/2| = ?", 14, G) +
      note("Tính từng số rồi trừ: √36 − |−5/2| = ?"),
    "√36 là cạnh hình vuông diện tích 36; |−5/2| là khoảng cách từ −5/2 đến 0 trên trục số.");
  }
  put("g7-v1-c2-review-37:example:1", title("So sánh hai hình vuông") +
    rect(50, 66, 128, 128, B, L, 2.5) + t(114, 134, "S = 3,1² = 9,61", 13) + t(114, 214, "cạnh 3,1", 14, O) +
    rect(240, 63, 131, 131, M, G, 2.5) + t(305, 134, "S = 10", 15, G) + t(305, 214, "cạnh √10", 14, O) +
    t(209, 134, "<", 20, I) + note("Diện tích lớn hơn thì cạnh lớn hơn: √10 ? 3,1"),
  "Hình vuông cạnh 3,1 có diện tích 9,61; hình vuông cạnh √10 có diện tích 10. So sánh diện tích để so sánh cạnh.");
  put("g7-v1-c2-review-37:quiz", title("Phân loại bốn số") +
    card(30, 50, 80, 46, "0,(3)") + card(122, 50, 80, 46, "−2/7") + card(214, 50, 80, 46, "√9") + card(306, 50, 80, 46, "√3") +
    rect(30, 122, 172, 92, M, G, 2, 10, "6 4") + t(116, 146, "Hữu tỉ", 15, G) + t(116, 170, "viết được dạng a/b", 12, G) +
    rect(218, 122, 172, 92, "#fbefdc", O, 2, 10, "6 4") + t(304, 146, "Vô tỉ", 15, O) + t(304, 170, "thập phân vô hạn", 12, O) + t(304, 188, "không tuần hoàn", 12, O) +
    note("Gợi ý: tính √9 và đổi 0,(3) về phân số trước"),
  "Bốn số 0,(3); −2/7; √9; √3 và hai ô phân loại hữu tỉ, vô tỉ còn trống.");

  /* ---------- g7-v1-c2-review-39 ---------- */
  {
    let s = title("Chia 4 cho 9");
    [["40 : 9 = 4", "dư 4"], ["40 : 9 = 4", "dư 4"], ["40 : 9 = 4", "dư 4"]].forEach(([a, b], i) => {
      const y = 50 + i * 40;
      s += rect(30, y, 170, 32, M, G, 1.5, 6) + t(42, y + 22, a, 15, I, "start") + t(190, y + 22, b, 15, O, "end");
    });
    s += t(115, 192, "số dư 4 lặp lại mãi", 13, RED);
    const x0 = 222, w = 26, gap = 4;
    s += digits(["0", ",", "4", "4", "4", "…"], x0, 74, w, gap, { 3: M, 4: "#fbefdc" }).replace(/font-size="24"/g, 'font-size="18"');
    s += t(digitX(3, x0, w, gap), 64, "1/100", 11, G) + t(digitX(4, x0, w, gap) + 6, 140, "1/1000", 11, O) +
      t(300, 172, "chữ số phần nghìn: 4 < 5", 13, O) + t(300, 192, "→ giữ nguyên hàng phần trăm", 13, O);
    put("g7-v1-c2-review-39:example:0", s + note("4/9 = 0,(4) ≈ ?"),
      "Phép chia 4 : 9 luôn dư 4 nên chữ số 4 lặp lại; xét chữ số hàng phần nghìn để làm tròn đến hàng phần trăm.");
  }
  {
    const nl = numberLine({ x0: 50, x1: 370, y: 150, min: -5, max: 5, step: 1, labels: [[-4, "?"], [0, "0"], [4, "?"]],
      pts: [[-4, "", O], [4, "", O]] });
    put("g7-v1-c2-review-39:example:1", title("|x| = √16 = 4: x cách 0 đúng 4 đơn vị") + nl.s +
      arrow(nl.X(0), 112, nl.X(4), 112, G) + arrow(nl.X(0), 112, nl.X(-4), 112, G) +
      t(nl.X(2), 100, "4", 15, G) + t(nl.X(-2), 100, "4", 15, G) + ln(nl.X(0), 104, nl.X(0), 150, L, 1, "3 3") +
      note("Có mấy điểm cách 0 một khoảng 4? x = ?"),
    "Từ điểm 0 đi sang phải và sang trái cùng một khoảng 4 đơn vị; các điểm đến là các giá trị của x.");
  }
  {
    const x0 = 22, w = 38, gap = 5;
    put("g7-v1-c2-review-39:quiz", title("√2 ≈ 1,414213…") +
      digits(["1", ",", "4", "1", "4", "2", "1", "3", "…"], x0, 92, w, gap, { 3: M }) +
      t(digitX(2, x0, w, gap), 78, "1/10", 12) + t(digitX(3, x0, w, gap), 78, "1/100", 12, G) + t(digitX(4, x0, w, gap) + 4, 78, "1/1000", 12, O) +
      t(digitX(3, x0, w, gap), 170, "hàng cần làm tròn", 13, G) +
      t(210, 204, "Nhìn chữ số ngay sau hàng phần trăm: < 5 giữ, ≥ 5 tăng 1", 14, O) + note("√2 làm tròn đến hàng phần trăm ≈ ?"),
    "Các chữ số của √2 ≈ 1,414213… với hàng phần mười, phần trăm, phần nghìn được ghi rõ.");
  }

  /* ---------- g7-v1-b17 ---------- */
  {
    const ans = [["xanh", L], ["đỏ", RED], ["xanh", L], ["vàng", YEL], ["đỏ", RED], ["xanh", L]];
    let s = title("6 câu trả lời → bảng đếm");
    ans.forEach(([l, c], i) => { s += `<circle cx="${42 + i * 30}" cy="80" r="12" fill="${c}" stroke="${I}" stroke-width="1"/>` + t(42 + i * 30, 112, l, 11); });
    s += rect(200, 50, 200, 30, G, G, 1) + t(245, 70, "Màu", 14, "#fff") + t(310, 70, "Vạch", 14, "#fff") + t(370, 70, "Số", 14, "#fff");
    [["Xanh", 3, L], ["Đỏ", 2, RED], ["Vàng", 1, YEL]].forEach(([name, k, c], i) => {
      const y = 80 + i * 36;
      s += rect(200, y, 200, 36, i % 2 ? "#fff" : M, G, 1) + `<circle cx="${218}" cy="${y + 18}" r="7" fill="${c}"/>` + t(250, y + 23, name, 14);
      for (let j = 0; j < k; j++) s += ln(290 + j * 9, y + 8, 290 + j * 9, y + 28, I, 2.5);
      s += t(370, y + 23, "?", 15, O);
    });
    s += ln(280, 50, 280, 188, G, 1) + ln(340, 50, 340, 188, G, 1);
    s += t(100, 160, "mỗi câu trả lời", 13, G) + t(100, 178, "= 1 vạch", 13, G);
    put("g7-v1-b17:example:0", s + note("Kiểm tra: tổng các số đếm phải bằng 6"),
      "Sáu câu trả lời về màu yêu thích được ghi thành vạch đếm theo ba nhóm xanh, đỏ, vàng.");
  }
  {
    let s = title("Chiều cao ghi trong phiếu (cm)") + ln(30, 200, 390, 200, I, 2);
    [[148, "Bạn 1"], [153, "Bạn 2"], [-150, "Bạn 3"], [151, "Bạn 4"]].forEach(([v, name], i) => {
      const x = 55 + i * 85;
      if (v > 0) {
        const h = (v - 100) * 2.4;
        s += rect(x, 200 - h, 50, h, M, G, 2, 4) + t(x + 25, 200 - h - 8, `${v} cm`, 13, G);
      } else s += rect(x, 80, 50, 120, "#fbefdc", RED, 2, 4, "6 4") + t(x + 25, 72, "−150 cm", 13, RED) + t(x + 25, 148, "?", 24, RED);
      s += t(x + 25, 218, name, 12);
    });
    put("g7-v1-b17:example:1", s + note("Chiều cao có thể là số âm không?"),
      "Bốn chiều cao trong phiếu: 148 cm, 153 cm, −150 cm, 151 cm; giá trị nghi ngờ được để khung nét đứt (cột chỉ minh họa, không theo tỉ lệ từ 0).");
  }
  put("g7-v1-b17:quiz", title("Xếp từng loại dữ liệu vào đúng nhóm") +
    card(28, 50, 84, 44, "Cân nặng", B, L, 14) + card(122, 50, 84, 44, "Số sách", B, L, 14) +
    card(216, 50, 84, 44, "Màu áo", B, L, 14) + card(310, 50, 84, 44, "Nhiệt độ", B, L, 14) +
    rect(30, 120, 172, 90, M, G, 2, 10, "6 4") + t(116, 146, "Số liệu", 15, G) + t(116, 170, "(ghi bằng số)", 12, G) +
    rect(218, 120, 172, 90, "#fbefdc", O, 2, 10, "6 4") + t(304, 146, "Không phải số liệu", 14, O) + t(304, 170, "(ghi bằng chữ, tính chất)", 12, O) +
    note("Dữ liệu nào không đo hay đếm được bằng số?"),
  "Bốn loại dữ liệu và hai ô phân loại số liệu / không phải số liệu còn trống.");

  /* ---------- g7-v1-b19 ---------- */
  {
    const c = chart({ x: 70, y: 52, w: 300, h: 150, min: 0, max: 14, step: 2, cats: ["Tháng 1", "Tháng 2", "Tháng 3"], vals: [8, 12, 10], ylabel: "Số sách (quyển)" });
    put("g7-v1-b19:example:0", c.s + ln(c.X(0), c.Y(8), c.X(1), c.Y(8), L, 1.5, "4 3") +
      t(c.X(1) + 10, (c.Y(8) + c.Y(12)) / 2 + 5, "tăng ?", 13, RED, "start") + ln(c.X(1), c.Y(8), c.X(1), c.Y(12), RED, 2, "4 3") +
      note("Tháng nào cao nhất? Từ tháng 1 đến tháng 2 tăng 12 − 8 = ?"),
    "Biểu đồ đoạn thẳng số sách đọc: tháng 1 là 8, tháng 2 là 12, tháng 3 là 10 quyển.");
  }
  {
    const c = chart({ x: 70, y: 52, w: 300, h: 150, min: 16, max: 32, step: 4, cats: ["6 giờ", "9 giờ", "12 giờ"], vals: [20, 24, 29],
      valLabels: ["20°C", "24°C", "29°C"], ylabel: "Nhiệt độ (°C)" });
    put("g7-v1-b19:example:1", c.s + t((c.X(0) + c.X(1)) / 2 + 4, (c.Y(20) + c.Y(24)) / 2 + 20, "+4", 14, G) +
      t((c.X(1) + c.X(2)) / 2 + 6, (c.Y(24) + c.Y(29)) / 2 + 20, "+5", 14, G) +
      note("Mỗi khoảng đều 3 giờ: đoạn nào dốc hơn?"),
    "Đặt các điểm (6; 20), (9; 24), (12; 29) rồi nối liên tiếp; so sánh độ dốc hai đoạn.");
  }
  {
    const c = chart({ x: 70, y: 52, w: 300, h: 150, min: 10, max: 20, step: 2, cats: ["Lần 1", "Lần 2", "Lần 3"], vals: [15, 18, 16], ylabel: "Giá trị" });
    put("g7-v1-b19:quiz", c.s + t((c.X(1) + c.X(2)) / 2, (c.Y(18) + c.Y(16)) / 2 - 18, "?", 18, RED) +
      note("Từ thời điểm 2 đến 3: tăng hay giảm, bao nhiêu?"),
    "Biểu đồ đoạn thẳng của dãy 15, 18, 16; đoạn từ thời điểm 2 đến 3 cần nhận xét.");
  }

  /* ---------- g7-v1-c5-review-106 ---------- */
  {
    const c = chart({ x: 70, y: 52, w: 300, h: 150, min: 0, max: 18, step: 3, cats: ["Tuần 1", "Tuần 2", "Tuần 3"], vals: [10, 16, 13], ylabel: "Số cây" });
    put("g7-v1-c5-review-106:example:1", c.s + t((c.X(0) + c.X(1)) / 2 - 12, (c.Y(10) + c.Y(16)) / 2 - 4, "+6", 14, G) +
      t((c.X(1) + c.X(2)) / 2 + 12, (c.Y(16) + c.Y(13)) / 2 - 6, "−3", 14, RED) +
      note("Xu hướng? Tổng: 10 + 16 + 13 = ?"),
    "Số cây trồng ba tuần 10, 16, 13 biểu diễn bằng biểu đồ đoạn thẳng; đọc xu hướng và tính tổng.");
  }
  {
    const box = (x, label, inner) => rect(x, 64, 88, 104, "#fff", L, 2, 10) + inner + t(x + 44, 190, label[0], 12) + t(x + 44, 206, label[1], 12);
    const lineIcon = `<polyline points="30,140 48,110 66,124 86,92" fill="none" stroke="${G}" stroke-width="3"/>` + ln(26, 146, 92, 146, I, 1.5) + ln(26, 146, 26, 84, I, 1.5);
    const pieIcon = sector(164, 116, 34, 0, 0.45, G) + sector(164, 116, 34, 0.45, 0.75, A) + sector(164, 116, 34, 0.75, 1, L);
    const nlIcon = arrow(230, 116, 304, 116, I, 2) + [240, 258, 276, 294].map(x => ln(x, 110, x, 122, I, 1.5)).join("");
    const triIcon = `<polygon points="368,88 338,146 398,146" fill="${M}" stroke="${G}" stroke-width="2"/>`;
    put("g7-v1-c5-review-106:quiz", title("Cơ cấu: mỗi loại cây chiếm bao nhiêu phần cả vườn") +
      box(18, ["Đoạn thẳng", "theo giờ"], lineIcon) + box(120, ["Quạt tròn", ""], pieIcon) +
      box(222, ["Trục số", ""], nlIcon) + box(324, ["Sơ đồ", "tam giác"], triIcon) +
      note("Biểu đồ nào cho thấy các phần của một tổng thể?"),
    "Bốn kiểu hình vẽ được nêu trong đáp án; học sinh chọn kiểu thể hiện cơ cấu (phần của một tổng thể).");
  }

  /* ---------- g7-v1-c5-review-108 ---------- */
  {
    const segs = [[12, G, "Đọc: 12"], [9, A, "Vẽ: 9"], [9, L, "Thể thao: 9"]];
    let s = title("30 bạn, mỗi ô là 1 bạn"), x = 30;
    s += bar(30, 92, 360, 44, 30, fills(segs.map(([k, c]) => [k, c])));
    segs.forEach(([k, c, l]) => {
      const w = k * 12;
      s += t(x + w / 2, 80, l, 14, I) + t(x + w / 2, 166, `${k}/30 = ?%`, 15, O);
      x += w;
    });
    s += t(210, 204, "Kiểm tra: 12 + 9 + 9 = 30", 15, G);
    put("g7-v1-c5-review-108:example:0", s + note("Tỉ lệ = số bạn : 30 × 100%; tổng các tỉ lệ là 100%"),
      "Thanh 30 ô chia ba nhóm đọc 12, vẽ 9, thể thao 9; mỗi nhóm cần đổi ra tỉ lệ phần trăm.");
  }
  {
    const c = chart({ x: 70, y: 56, w: 300, h: 140, min: 0, max: 7, step: 1, cats: ["Ngày 1", "Ngày 2", "Ngày 3"], vals: [4, 0, 6],
      type: "bar", colors: [B, B, B], valLabels: ["4 mm", "0 mm", "6 mm"], ylabel: "Lượng mưa (mm)" });
    put("g7-v1-c5-review-108:example:1", c.s + ln(c.X(1) - 25, c.Y(0), c.X(1) + 25, c.Y(0), O, 4) +
      note("Cột cao nhất ở ngày nào? 0 mm có phải ô trống không?"),
    "Biểu đồ cột lượng mưa 4 mm, 0 mm, 6 mm; ngày 2 có số đo 0 mm (cột cao bằng 0).");
  }
  put("g7-v1-c5-review-108:quiz", title("Đối chiếu tổng số người") +
    card(40, 56, 150, 56, "Bảng ghi: 20 người", "#fbefdc", O, 15) +
    card(230, 56, 46, 56, "8", M, G, 18) + card(286, 56, 46, 56, "7", M, G, 18) + card(342, 56, 46, 56, "6", M, G, 18) +
    t(309, 132, "số người đếm theo nhóm", 13, G) +
    t(210, 176, "8 + 7 + 6 = ?", 18) + t(210, 206, "Hai con số có khớp nhau không?", 14, O) +
    note("Dữ liệu không khớp thì xử lí thế nào cho đúng?"),
  "Tổng ghi trên bảng là 20 người, còn các nhóm đếm được 8, 7, 6; cần đối chiếu hai con số.");

  /* ---------- g7-v1-activities-activity-115 ---------- */
  {
    const c = chart({ x: 70, y: 56, w: 300, h: 140, min: 0, max: 30, step: 5, cats: ["Năm 1", "Năm 2", "Năm 3"], vals: [20, 22, 25],
      type: "bar", colors: [M, M, M], ylabel: "Dân số (nghìn người)" });
    put("g7-v1-activities-activity-115:example:0", c.s +
      arrow(c.X(0) + 30, c.Y(20) + 4, c.X(1) - 30, c.Y(22) + 4, O) + t((c.X(0) + c.X(1)) / 2, c.Y(21) - 8, "+?", 14, O) +
      arrow(c.X(1) + 30, c.Y(22) + 4, c.X(2) - 30, c.Y(25) + 4, O) + t((c.X(1) + c.X(2)) / 2, c.Y(23.5) - 8, "+?", 14, O) +
      note("Mức tăng = năm sau − năm trước"),
    "Dân số giả định 20, 22, 25 nghìn người qua ba năm; tính mức tăng của từng khoảng.");
  }
  put("g7-v1-activities-activity-115:example:1", title("Tổng dân số giả định: 40 nghìn người") +
    `<circle cx="120" cy="140" r="80" fill="${B}" stroke="${L}" stroke-width="2"/>` + sector(120, 140, 80, 0, 0.25, A) +
    t(150, 118, "25%", 15, I) + t(100, 170, "75%", 15, I) +
    t(220, 92, "Dưới 15 tuổi: 25% = 1/4", 15, O, "start") +
    t(220, 134, "Số người: 40 × 1/4 = ?", 15, I, "start") +
    t(220, 176, "Góc quạt: 360° × 1/4 = ?", 15, I, "start") +
    note("25% của cả hình tròn là một phần tư"),
  "Biểu đồ quạt với phần dưới 15 tuổi chiếm 25% của 40 nghìn người; cần tính số người và số đo góc.");
  {
    let s = title("Bảng cơ cấu ba nhóm") + rect(90, 52, 240, 32, G, G, 1) + t(160, 73, "Nhóm", 14, "#fff") + t(270, 73, "Tỉ lệ", 14, "#fff");
    [["Nhóm 1", "25%"], ["Nhóm 2", "60%"], ["Nhóm 3", "20%"], ["Tổng", "?"]].forEach(([a, b], i) => {
      const y = 84 + i * 32, last = i === 3;
      s += rect(90, y, 240, 32, last ? "#fbefdc" : i % 2 ? "#fff" : M, G, 1) + t(160, y + 21, a, 14) + t(270, y + 21, b, 15, last ? RED : I);
    });
    s += ln(230, 52, 230, 212, G, 1);
    put("g7-v1-activities-activity-115:quiz", s + note("Các phần của một tổng thể phải cộng lại bằng 100%"),
      "Bảng ghi ba nhóm 25%, 60%, 20%; hàng tổng để trống cho học sinh tự cộng và kiểm tra.");
  }

  window.GeometryExercises.register(7, registry);
})();
