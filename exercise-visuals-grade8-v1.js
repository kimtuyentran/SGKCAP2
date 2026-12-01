(() => {
  "use strict";
  const G = "#16766a", O = "#94520f", I = "#213c44", M = "#dceee3", B = "#e3edf7", A = "#e4ac62", L = "#829ebe", W = "#fff8ec";
  const T = (x, y, v, s = 15, c = I, a = "middle") => window.MathFormat.svgText(x, y, v, s, c, a);
  const R = (x, y, w, h, f = M, s = G, rx = 8) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" stroke="${s}" stroke-width="2"/>`;
  const card = (x, y, w, h, v, f = M, s = G, size = 15, c = I) => R(x, y, w, h, f, s) + T(x + w / 2, y + h / 2 + size * 0.35, v, size, c);
  const ln = (x1, y1, x2, y2, c = I, w = 2, d = "") =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ""}/>`;
  const arrow = (x1, y1, x2, y2, c = O) => {
    const a = Math.atan2(y2 - y1, x2 - x1), h = 9;
    const p = k => `${(x2 - h * Math.cos(a + k)).toFixed(1)},${(y2 - h * Math.sin(a + k)).toFixed(1)}`;
    return ln(x1, y1, x2, y2, c, 2) + `<polygon points="${x2},${y2} ${p(0.45)} ${p(-0.45)}" fill="${c}"/>`;
  };
  const head = v => T(210, 28, v, 17, G);
  const note = (v, y = 244) => T(210, y, v, 13, O);
  const dot = (x, y, c = I, r = 4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;

  // Like-term columns: rows = [[op, cell, cell, ...], ...]; last row is the result row.
  function columns(title, headers, rows, foot) {
    const n = headers.length, left = 105, w = (390 - left) / n, xs = headers.map((_, i) => left + w * i + w / 2);
    let out = head(title);
    headers.forEach((h, i) => { out += card(xs[i] - w / 2 + 6, 42, w - 12, 30, h, B, L, 14); });
    const top = 82, step = Math.min(38, 128 / rows.length);
    rows.forEach((r, k) => {
      const y = top + step * k + 24, last = k === rows.length - 1;
      if (last) out += ln(left, y - 24, 390, y - 24, I, 2);
      out += T(left - 10, y, r[0], 13, last ? G : O, "end");
      r.slice(1).forEach((v, i) => {
        if (last) out += card(xs[i] - 28, y - 20, 56, 28, v, W, A, 15);
        else out += T(xs[i], y, v, 16);
      });
    });
    return out + note(foot);
  }

  // Area model: rectangle whose sides are split into the terms of each factor.
  function area(title, cols, rows, cells, foot) {
    const x0 = 120, y0 = 66, W0 = 250, H0 = 140, cw = W0 / cols.length, rh = H0 / rows.length;
    let out = head(title);
    rows.forEach((r, j) => cols.forEach((c, i) => {
      const fill = (i + j) % 2 ? B : M;
      out += `<rect x="${x0 + cw * i}" y="${y0 + rh * j}" width="${cw}" height="${rh}" fill="${fill}" stroke="${G}" stroke-width="2"/>`;
      out += T(x0 + cw * i + cw / 2, y0 + rh * j + rh / 2 + 5, cells[j][i], 14);
    }));
    cols.forEach((c, i) => { out += T(x0 + cw * i + cw / 2, y0 - 10, c, 15, O); });
    rows.forEach((r, j) => { out += T(x0 - 12, y0 + rh * j + rh / 2 + 5, r, 15, O, "end"); });

    return out + note(foot, 236);
  }

  // Identity substitution: general formula, matching of A and B, then the plugged-in form.
  function identity(title, formula, match, plugged, foot, size = 15) {
    return head(title) +
      card(40, 46, 340, 40, formula, B, L, 16) +
      T(210, 104, "↓", 18, O) +
      card(70, 114, 280, 36, match, W, A, 15) +
      T(210, 168, "↓", 18, O) +
      card(20, 178, 380, 40, plugged, M, G, size) +
      note(foot, 244);
  }

  function bars(values, labels, max, unit, opt = {}) {
    const x0 = opt.x0 || 70, x1 = opt.x1 || 350, base = opt.base || 200, H = opt.h || 130;
    const gap = (x1 - x0) / values.length, bw = Math.min(56, gap * 0.55);
    let out = ln(x0 - 10, base, x1 + 10, base, I, 2) + ln(x0 - 10, base, x0 - 10, base - H - 12, I, 2);
    values.forEach((v, i) => {
      const cx = x0 + gap * i + gap / 2, h = v / max * H;
      out += `<rect x="${cx - bw / 2}" y="${base - h}" width="${bw}" height="${h}" fill="${(opt.fills || [])[i] || M}" stroke="${G}" stroke-width="2"/>`;
      out += T(cx, base - h - 7, `${v}${unit}`, 13);
      out += T(cx, base + 18, labels[i], 13);
    });
    return out;
  }
  const barX = (values, i, opt = {}) => {
    const x0 = opt.x0 || 70, x1 = opt.x1 || 350;
    return x0 + (x1 - x0) / values.length * (i + 0.5);
  };
  const barY = (v, max, opt = {}) => (opt.base || 200) - v / max * (opt.h || 130);

  function chips(x, y, label, items, hi = []) {
    let out = T(x, y + 23, label, 16, I, "end");
    items.forEach((v, i) => {
      const cx = x + 12 + i * 52;
      out += card(cx, y, 40, 34, v, hi.includes(i) ? A : M, hi.includes(i) ? O : G, 16);
      if (i < items.length - 1) out += T(cx + 46, y + 23, "·", 16);
    });
    return out;
  }

  function cube(x, y, s, label, fill = M) {
    const d = s * 0.45;
    return `<polygon points="${x},${y} ${x + s},${y} ${x + s},${y + s} ${x},${y + s}" fill="${fill}" stroke="${G}" stroke-width="2"/>` +
      `<polygon points="${x},${y} ${x + d},${y - d} ${x + s + d},${y - d} ${x + s},${y}" fill="${B}" stroke="${G}" stroke-width="2"/>` +
      `<polygon points="${x + s},${y} ${x + s + d},${y - d} ${x + s + d},${y + s - d} ${x + s},${y + s}" fill="${L}" fill-opacity="0.45" stroke="${G}" stroke-width="2"/>` +
      T(x + s / 2, y + s / 2 + 6, label, 16);
  }

  // ---------- Chapter 1: monomials and polynomials ----------
  const monoProduct = {
    body: head("(−3x²y) · (2xy³)") +
      [["Hệ số", "(−3) · 2", 90], ["Biến x", "x² · x", 210], ["Biến y", "y · y³", 330]].map(([h, v, x]) =>
        T(x, 64, h, 14, O) + card(x - 55, 74, 110, 40, v, B, L, 16) + arrow(x, 118, x, 146) + card(x - 30, 150, 60, 36, "?", W, A, 17)).join("") +
      note("Cùng một biến: cộng số mũ, ví dụ x^m · x^n = x^(m+n).", 214) +
      note("Bậc của đơn thức = tổng số mũ của x và y = ?", 240),
    caption: "Nhân hệ số với hệ số, nhân lũy thừa cùng biến với nhau; kết quả và bậc để em tự tìm."
  };

  const likeTiles = (() => {
    let out = head("7a²b − 4a²b + a²b");
    const tile = (i, y, f = M, s = G) => card(28 + i * 44, y, 38, 34, "a²b", f, s, 11);
    for (let i = 0; i < 7; i++) out += tile(i, 50);
    out += T(345, 72, "7a²b", 15, G, "start");
    for (let i = 0; i < 7; i++) {
      out += tile(i, 110, i < 3 ? M : "#f3f3f3", i < 3 ? G : L);
      if (i >= 3) out += ln(32 + i * 44, 114, 62 + i * 44, 140, O, 2) + ln(62 + i * 44, 114, 32 + i * 44, 140, O, 2);
    }
    out += T(345, 132, "− 4a²b", 15, O, "start");
    for (let i = 0; i < 3; i++) out += tile(i, 170);
    out += tile(3, 170, W, A);
    out += T(345, 192, "+ a²b", 15, O, "start");
    return { body: out + note("Còn lại bao nhiêu ô a²b? Kết quả: ? · a²b"), caption: "Mỗi ô là một đơn thức a²b: có 7 ô, bỏ đi 4 ô rồi thêm 1 ô; phần biến giữ nguyên." };
  })();

  const degreeQuiz = {
    body: head("Tìm bậc của −5x²y³") +
      card(70, 52, 80, 46, "−5", W, A, 20) + card(170, 52, 80, 46, "x²", M, G, 20) + card(270, 52, 80, 46, "y³", M, G, 20) +
      arrow(110, 102, 110, 130) + arrow(210, 102, 210, 130) + arrow(310, 102, 310, 130) +
      T(110, 150, "hệ số", 14) + T(110, 168, "(không tính bậc)", 12, O) +
      T(210, 150, "số mũ của x", 14) + T(210, 170, "2", 16, G) +
      T(310, 150, "số mũ của y", 14) + T(310, 170, "3", 16, G) +
      card(95, 190, 230, 34, "Bậc = tổng số mũ các biến = ?", B, L, 14),
    caption: "Tách đơn thức thành hệ số và phần biến; bậc chỉ tính từ số mũ của các biến."
  };

  const collectP = (() => {
    let out = head("P = 3x² + 2xy − x² + 5xy − 4");
    const terms = [["3x²", M, G], ["2xy", W, A], ["−x²", M, G], ["5xy", W, A], ["−4", B, L]];
    terms.forEach(([v, f, s], i) => { out += card(30 + i * 74, 46, 62, 34, v, f, s, 15); });
    const bins = [["Nhóm x²", "3x² − x² = ?", 85, M, G, [0, 2]], ["Nhóm xy", "2xy + 5xy = ?", 210, W, A, [1, 3]], ["Hằng số", "−4", 335, B, L, [4]]];
    bins.forEach(([h, v, x, f, s, from]) => {
      from.forEach(i => { out += ln(61 + i * 74, 82, x, 130, s, 1.5, "4 4"); });
      out += card(x - 58, 134, 116, 40, v, f, s, 14) + T(x, 192, h, 13, O);
    });
    return { body: out + note("P = ?   ;   bậc của P = ?", 228), caption: "Gom các hạng tử đồng dạng cùng màu: x² với x², xy với xy, rồi giữ hằng số." };
  })();

  const substitute = {
    body: head("Tính x² − 2xy tại x = 3, y = −1") +
      card(110, 46, 200, 40, "x² − 2 · x · y", B, L, 18) +
      card(60, 106, 90, 34, "x = 3", M, G, 16) + card(270, 106, 90, 34, "y = −1", W, A, 16) +
      arrow(150, 123, 190, 166, G) + arrow(270, 123, 230, 166, O) +
      card(55, 168, 310, 40, "(3)² − 2 · (3) · (−1) = ?", M, G, 17) +
      note("Thay số âm thì giữ trong dấu ngoặc để không nhầm dấu."),
    caption: "Thay x = 3 và y = −1 vào đúng chỗ của từng biến, rồi tính lũy thừa trước, nhân sau, cộng trừ cuối."
  };

  const degreeReduce = {
    body: head("x³ − x³ + 2x² + 1") +
      [["x³", "số mũ 3"], ["−x³", "số mũ 3"], ["2x²", "số mũ 2"], ["1", "số mũ 0"]].map(([v, d], i) =>
        card(34 + i * 92, 54, 76, 42, v, i < 2 ? W : M, i < 2 ? A : G, 18) + T(72 + i * 92, 118, d, 13)).join("") +
      `<path d="M72 140 Q118 172 164 140" fill="none" stroke="${O}" stroke-width="2"/>` + T(118, 182, "hai hạng tử đồng dạng", 12, O) +
      card(95, 196, 230, 32, "Thu gọn trước, rồi tìm bậc = ?", B, L, 14),
    caption: "Đừng vội lấy số mũ lớn nhất: hãy thu gọn đa thức trước rồi mới xác định bậc."
  };

  const addCols = columns("(2x² − y + 1) + (x² + 3y − 4)", ["x²", "y", "hằng số"],
    [["", "2x²", "−y", "+1"], ["+", "x²", "+3y", "−4"], ["=", "?", "?", "?"]],
    "Đặt các hạng tử đồng dạng thẳng cột rồi cộng theo từng cột.");
  const subCols = columns("(5a² − 2ab) − (3a² − 7ab + 1)", ["a²", "ab", "hằng số"],
    [["", "5a²", "−2ab", "0"], ["− (…)", "3a²", "−7ab", "+1"], ["đổi dấu", "−3a²", "+7ab", "−1"], ["=", "?", "?", "?"]],
    "Bỏ ngoặc có dấu trừ phía trước: đổi dấu mọi hạng tử trong ngoặc.");
  const subQuiz = columns("(x + y) − (x − y)", ["x", "y"],
    [["", "x", "+y"], ["− (…)", "x", "−y"], ["=", "?", "?"]],
    "Nhớ: dấu trừ trước ngoặc làm đổi dấu cả hai hạng tử bên trong.");

  // ---------- Multiplication and division ----------
  const distribute = area("3x(2x − y + 4)", ["2x", "−y", "4"], ["3x"],
    [["3x · 2x", "3x · (−y)", "3x · 4"]], "Nhân 3x với từng hạng tử rồi cộng ba ô: ?");
  const binomial = area("(x + 2)(x − 3)", ["x", "−3"], ["x", "2"],
    [["x · x", "x · (−3)"], ["2 · x", "2 · (−3)"]], "Cộng bốn ô, thu gọn hai ô chứa x: kết quả ?");
  const binomialQuiz = area("(x + 1)(x + 4)", ["x", "4"], ["x", "1"],
    [["?", "?"], ["?", "?"]], "Diện tích cả hình chữ nhật = tổng bốn ô.");

  function divTerm(x, num, den) {
    return T(x, 100, num, 18) + ln(x - 52, 110, x + 52, 110, I, 2) + T(x, 134, den, 18) + T(x, 172, "= ?", 17, G);
  }
  const polyDivide = {
    body: head("(12x³y − 8x²y²) : 4x²y") +
      R(30, 66, 160, 120, M, G) + R(230, 66, 160, 120, W, A) +
      divTerm(110, "12x³y", "4x²y") + divTerm(310, "−8x²y²", "4x²y") + T(210, 128, "+", 20, O) +
      note("Chia từng hạng tử: hệ số chia hệ số, cùng biến thì trừ số mũ.", 214) +
      note("Kết quả = ? + ?", 240),
    caption: "Chia lần lượt từng hạng tử của đa thức cho đơn thức 4x²y, rồi cộng các thương."
  };

  const findM = {
    body: head("3a · M = 9a³ − 6a²b") +
      `<rect x="120" y="60" width="150" height="110" fill="${M}" stroke="${G}" stroke-width="2"/>` +
      `<rect x="270" y="60" width="110" height="110" fill="${W}" stroke="${A}" stroke-width="2"/>` +
      T(195, 120, "9a³", 18) + T(325, 120, "−6a²b", 18) +
      T(105, 120, "3a", 17, O, "end") +
      T(195, 52, "?", 17, O) + T(325, 52, "?", 17, O) +
      `<path d="M120 182 L120 190 L380 190 L380 182" fill="none" stroke="${O}" stroke-width="2"/>` + T(250, 210, "M", 17, O) +
      note("Chiều dài M = diện tích : chiều rộng; chia từng phần cho 3a."),
    caption: "Coi 3a · M là diện tích hình chữ nhật có chiều rộng 3a; mỗi phần diện tích chia cho 3a cho một phần của M."
  };

  const divQuiz = {
    body: head("10x²y : 5xy") +
      [["10", "5", 90], ["x²", "x", 210], ["y", "y", 330]].map(([n, d, x]) =>
        R(x - 50, 52, 100, 116, (x === 210) ? B : M, G) + T(x, 92, n, 20) + ln(x - 30, 104, x + 30, 104, I, 2) + T(x, 132, d, 20) + T(x, 158, "= ?", 15, G)).join("") +
      T(150, 116, "·", 22) + T(270, 116, "·", 22) +
      note("Chia hệ số cho hệ số, mỗi biến: trừ số mũ (y : y = 1).", 200) +
      note("Thương = ? · ? · ?", 232),
    caption: "Tách phép chia đơn thức thành ba phép chia nhỏ: hệ số, biến x, biến y."
  };

  // ---------- Chapter 2: identities and factorisation ----------
  const diffSquares = {
    body: head("9x² − 16") +
      R(40, 50, 140, 140, M, G, 0) + T(110, 126, "(3x)²", 18) + T(110, 208, "cạnh 3x", 14, O) +
      T(205, 126, "−", 24, O) +
      R(230, 90, 64, 64, W, A, 0) + T(262, 128, "4²", 17) + T(262, 172, "cạnh 4", 14, O) +
      card(305, 100, 105, 44, "A² − B²", B, L, 16) +
      note("A² − B² = (A − B)(A + B) với A = ?, B = ?  ⇒  (? − ?)(? + ?)", 238),
    caption: "Nhận ra 9x² = (3x)² và 16 = 4² rồi áp dụng hằng đẳng thức hiệu hai bình phương."
  };
  const squareDiff = identity("(2x − 3)²", "(A − B)² = A² − 2AB + B²", "A = 2x ,  B = 3",
    "(2x)² − 2 · 2x · 3 + 3² = ?", "Hạng tử giữa mang dấu trừ; bình phương cuối luôn dương.");
  const squareQuiz = area("(x + 3)²", ["x", "3"], ["x", "3"], [["?", "?"], ["?", "?"]],
    "Hình vuông cạnh x + 3: cộng diện tích bốn ô.");

  const cubeSum = {
    body: head("(x + 2)³") + cube(30, 70, 70, "x³") + T(146, 110, "+ …", 16, O) + cube(166, 95, 40, "2³", W) +
      card(232, 52, 180, 36, "(A + B)³ = A³ + 3A²B", B, L, 14) + card(232, 92, 180, 36, "+ 3AB² + B³", B, L, 14) +
      T(322, 150, "A = x ,  B = 2", 15, O) +
      card(20, 168, 380, 40, "x³ + 3 · x² · 2 + 3 · x · 2² + 2³ = ?", M, G, 15) +
      note("Tính từng tích rồi cộng bốn hạng tử."),
    caption: "Khối lập phương cạnh x + 2 gồm khối x³, khối 2³ và các khối hộp ở giữa; dùng công thức lập phương một tổng."
  };
  const cubeDiff = identity("(2a − 1)³", "(A − B)³ = A³ − 3A²B + 3AB² − B³", "A = 2a ,  B = 1",
    "(2a)³ − 3 · (2a)² · 1 + 3 · 2a · 1² − 1³ = ?", "Dấu xen kẽ: +, −, +, −.", 14);
  const cubeQuiz = identity("Hệ số của x trong (x − 2)³", "(A − B)³ = A³ − 3A²B + 3AB² − B³", "A = x ,  B = 2",
    "Hạng tử nào chứa x mũ 1? Hệ số = ?", "Chỉ cần tính đúng một hạng tử, chú ý dấu.", 15);

  const cubeMinus = identity("x³ − 27", "A³ − B³ = (A − B)(A² + AB + B²)", "27 = 3³  ⇒  A = x ,  B = 3",
    "x³ − 3³ = (? − ?)(? + ? + ?)", "Hiệu hai lập phương: nhân tử bậc hai có ba dấu cộng.", 16);
  const cubePlus = identity("8y³ + 1", "A³ + B³ = (A + B)(A² − AB + B²)", "8y³ = (2y)³ ,  1 = 1³",
    "(2y)³ + 1³ = (? + ?)(? − ? + ?)", "Tổng hai lập phương: dấu giữa của nhân tử bậc hai là trừ.", 16);
  const cubeFactorQuiz = {
    body: head("x³ + 8") + cube(50, 95, 100, "x³") + T(205, 150, "+", 26, O) + cube(240, 130, 56, "8", W) +
      T(100, 214, "cạnh x", 14, O) + T(268, 214, "cạnh ?", 14, O) +
      note("8 là lập phương của số nào? Rồi dùng công thức tổng hai lập phương."),
    caption: "Hai khối lập phương có thể tích x³ và 8; tìm cạnh của khối thứ hai để nhận ra dạng A³ + B³."
  };

  const commonFactor = {
    body: head("6x² − 9xy") +
      chips(110, 56, "6x² =", ["3", "2", "x", "x"], [0, 2]) +
      chips(110, 116, "9xy =", ["3", "3", "x", "y"], [0, 2]) +
      R(330, 56, 4, 94, A, A, 2) +
      card(70, 172, 280, 36, "6x² − 9xy = ? · (? − ?)", B, L, 16) +
      note("Ô màu cam xuất hiện ở cả hai hạng tử: đó là nhân tử chung."),
    caption: "Viết mỗi hạng tử thành tích các thừa số; thừa số có mặt ở cả hai hạng tử là nhân tử chung."
  };
  const grouping = {
    body: head("x² − 4 + xy − 2y") +
      card(30, 50, 160, 40, "(x² − 4)", M, G, 17) + T(210, 76, "+", 20, O) + card(230, 50, 160, 40, "(xy − 2y)", W, A, 17) +
      arrow(110, 94, 110, 124, G) + arrow(310, 94, 310, 124, O) +
      card(30, 128, 160, 38, "(x − 2)(x + 2)", M, G, 15) + card(230, 128, 160, 38, "y(x − 2)", W, A, 15) +
      T(110, 186, "hiệu hai bình phương", 12, O) + T(310, 186, "đặt y ra ngoài", 12, O) +
      card(70, 198, 280, 32, "nhân tử chung (x − 2) ⇒ ?", B, L, 14),
    caption: "Nhóm hai hạng tử đầu và hai hạng tử sau; mỗi nhóm đều xuất hiện nhân tử x − 2."
  };
  const factorQuiz = {
    body: head("Phân tích x² + 5x") +
      chips(140, 66, "x² =", ["x", "x"]) + chips(140, 126, "5x =", ["5", "x"]) +
      card(95, 184, 230, 34, "x² + 5x = ? · (? + ?)", B, L, 15) +
      note("Tìm thừa số có mặt ở cả hai hạng tử."),
    caption: "Viết mỗi hạng tử thành tích để tìm nhân tử chung."
  };

  // ---------- Chapter 5: data ----------
  const dataKinds = (() => {
    let out = head("Số sách mượn và thời gian đọc");
    out += R(14, 46, 190, 170, M, G) + R(216, 46, 190, 170, B, L);
    out += T(109, 70, "Số sách mỗi bạn mượn", 14, G) + T(311, 70, "Thời gian đọc (phút)", 14, G);
    out += ln(30, 160, 190, 160);
    [[0, 1], [1, 3], [2, 2], [3, 1]].forEach(([k, n], i) => {
      const x = 45 + i * 45;
      out += ln(x, 156, x, 164) + T(x, 180, String(k), 13);
      for (let j = 0; j < n; j++) out += dot(x, 145 - j * 14, G, 5);
    });
    out += T(109, 202, "đếm: 0, 1, 2, 3, …", 13, O);
    out += ln(230, 160, 392, 160);
    [0, 10, 20, 30].forEach((m, i) => { const x = 236 + i * 50; out += ln(x, 154, x, 166) + T(x, 182, String(m), 12); });
    out += `<rect x="236" y="128" width="62.5" height="14" fill="${A}" stroke="${O}" stroke-width="1.5"/>` + T(268, 120, "12,5 phút", 13, O);
    out += T(311, 202, "đo: giá trị bất kì trên trục", 13, O);
    return { body: out + note("Mỗi loại là số rời rạc hay số liên tục? ?", 240), caption: "So sánh dữ liệu có được do đếm (từng điểm riêng) với dữ liệu có được do đo (lấp đầy cả khoảng)." };
  })();

  const outlier = (() => {
    let out = head("Nhiệt độ phòng ghi trên 4 phiếu (°C)");
    [24, 26, 250, 25].forEach((v, i) => {
      out += T(75 + i * 90, 58, `Phiếu ${i + 1}`, 13, O) + card(40 + i * 90, 66, 70, 38, `${v}`, v === 250 ? W : M, v === 250 ? A : G, 18);
    });
    out += ln(40, 170, 390, 170);
    [0, 50, 100, 150, 200, 250].forEach(t => { const x = 50 + t * 1.3; out += ln(x, 165, x, 175) + T(x, 192, String(t), 12); });
    [24, 26, 25].forEach((v, i) => { out += dot(50 + v * 1.3, 156 - i * 11, G, 5); });
    out += dot(50 + 250 * 1.3, 156, O, 6) + T(375, 140, "?", 16, O);
    out += T(98, 150, "nhóm giá trị gần nhau", 12, G, "start");
    return { body: out + note("Giá trị nào bất thường? Cần xử lí thế nào trước khi phân tích?", 228), caption: "Đặt bốn số đo lên cùng một trục để thấy giá trị nào nằm xa hẳn bối cảnh phòng học." };
  })();

  const dataQuiz = {
    body: head("Dữ liệu nào không phải số?") +
      [["Chiều cao", "152 cm"], ["Số bút", "4 chiếc"], ["Màu cặp", "xanh, đỏ, tím…"], ["Thời gian", "12,5 phút"]].map(([h, v], i) => {
        const x = 30 + (i % 2) * 190, y = 50 + Math.floor(i / 2) * 84;
        return card(x, y, 170, 70, "", i % 2 ? B : M, i % 2 ? L : G) + T(x + 85, y + 28, h, 15, G) + T(x + 85, y + 52, v, 14);
      }).join("") +
      note("Dữ liệu nào là kết quả đo, đếm? Dữ liệu nào chỉ là tên nhóm?", 236),
    caption: "Bốn ví dụ dữ liệu thu được về một bạn học sinh; em tự phân loại từng loại."
  };

  const lineBooks = (() => {
    const xs = [100, 210, 320], ys = [12, 18, 15].map(v => 200 - v * 7);
    let out = head("Số sách đọc trong ba tháng") + ln(60, 200, 370, 200) + ln(60, 200, 60, 50);
    out += `<polyline points="${xs.map((x, i) => `${x},${ys[i]}`).join(" ")}" fill="none" stroke="${G}" stroke-width="3"/>`;
    [12, 18, 15].forEach((v, i) => { out += dot(xs[i], ys[i], G, 5) + T(xs[i], ys[i] - 12, String(v), 14) + T(xs[i], 218, `Tháng ${i + 1}`, 13); });
    out += T(178, 120, "tăng ?", 13, O) + T(265, 68, "giảm ?", 13, O);
    return { body: out + note("Đọc độ dốc từng đoạn: tăng hay giảm, bao nhiêu sách?"), caption: "Biểu đồ đoạn thẳng nối số sách 12, 18, 15 theo thứ tự thời gian để thấy sự thay đổi." };
  })();

  const chartQuiz = (() => {
    let out = head("Nhiệt độ theo từng giờ trong ngày");
    out += R(20, 46, 380, 64, B, L);
    ["Giờ", "7 giờ", "8 giờ", "9 giờ", "10 giờ", "11 giờ"].forEach((h, i) => {
      const x = 50 + i * 64;
      out += T(x, 70, h, 13, G) + T(x, 98, i ? "… °C" : "°C", 13);
    });
    out += ln(20, 78, 400, 78, L, 1.5);
    out += ln(80, 210, 360, 210) + ln(80, 210, 80, 125) + T(220, 228, "thời gian (giờ)", 12, O) + T(84, 136, "°C", 12, O, "start");
    out += T(220, 172, "Biểu đồ loại nào?", 16, G);
    return { body: out + note("Dữ liệu sắp theo thứ tự thời gian; cần thấy rõ xu hướng.", 248), caption: "Bảng nhiệt độ theo giờ cần được biểu diễn; em chọn loại biểu đồ phù hợp." };
  })();

  const avgTickets = {
    body: head("Số vé bán được trong ba ngày") +
      bars([8, 12, 16], ["Ngày 1", "Ngày 2", "Ngày 3"], 16, " vé", { h: 120 }) +
      card(120, 226, 180, 26, "Trung bình = tổng : 3 = ?", B, L, 13),
    caption: "Ba cột 8, 12, 16 vé; tính tổng rồi chia đều cho 3 ngày."
  };
  function change(title, from, to, labels, foot, caption) {
    const max = Math.max(from, to), opt = { x0: 90, x1: 310, h: 130, base: 196 };
    const y1 = barY(from, max, opt), y2 = barY(to, max, opt), x = barX([from, to], 1, opt);
    const body = head(title) + bars([from, to], labels, max, "", { ...opt, fills: [M, W] }) +
      ln(barX([from, to], 0, opt) + 28, y1, x + 40, y1, O, 1.5, "5 4") +
      `<path d="M${x + 44} ${y1} L${x + 52} ${y1} L${x + 52} ${y2} L${x + 44} ${y2}" fill="none" stroke="${O}" stroke-width="2"/>` +
      T(x + 58, (y1 + y2) / 2 + 5, to > from ? "tăng ?" : "giảm ?", 13, O, "start") +
      note(foot, 240);
    return { body, caption };
  }
  const pctUp = change("Số người tham gia: 20 → 25", 20, 25, ["Ban đầu", "Sau đó"],
    "Phần trăm tăng = phần tăng : giá trị ban đầu × 100% = ?", "So phần tăng với giá trị ban đầu 20 người, không so với 25.");
  const pctDown = change("Giảm từ 50 xuống 40", 50, 40, ["Ban đầu", "Sau đó"],
    "Phần trăm giảm = phần giảm : giá trị ban đầu × 100%", "Phần giảm được so với giá trị ban đầu 50.");

  // ---------- Activities ----------
  function chain(title, start, rate, n, unit, foot, caption) {
    const w = n === 2 ? 104 : 80, gap = (400 - w * (n + 1)) / n;
    let out = head(title);
    for (let i = 0; i <= n; i++) {
      const x = 10 + i * (w + gap);
      out += T(x + w / 2, 72, i ? `${unit} ${i}` : "Ban đầu", 13, O);
      out += card(x, 82, w, 44, i ? "?" : start, i ? W : M, i ? A : G, n === 2 ? 14 : 12);
      if (i < n) out += arrow(x + w + 3, 104, x + w + gap - 3, 104, G) + T(x + w + gap / 2, 150, `× ${rate}`, 13, G);
    }
    return { body: out + note(foot, 196), caption };
  }
  const interest1 = chain("2 000 000 đồng, lãi 5% mỗi năm", "2 000 000", "1,05", 2, "Năm",
    "Mỗi năm: 100% + 5% = 105% ⇒ nhân với 1,05. Sau 2 năm = ?",
    "Lãi nhập vốn cuối mỗi năm nên số tiền năm sau bằng số tiền năm trước nhân 1,05.");
  const interest2 = chain("1 000 000 đồng, lãi kép 10% mỗi kì", "1 000 000", "1,1", 3, "Kì",
    "Tổng lãi = tiền cuối kì 3 − vốn 1 000 000 = ?",
    "Mỗi kì nhân thêm 1,1; sau 3 kì lấy số tiền cuối trừ vốn để được tổng lãi.");
  const rateQuiz = {
    body: head("Lãi 6% mỗi kì") +
      `<rect x="40" y="70" width="300" height="50" fill="${M}" stroke="${G}" stroke-width="2"/>` + T(190, 101, "Vốn: 100%", 16) +
      `<rect x="340" y="70" width="40" height="50" fill="${A}" stroke="${O}" stroke-width="2"/>` + T(360, 101, "6%", 13) +
      `<path d="M40 132 L40 140 L380 140 L380 132" fill="none" stroke="${O}" stroke-width="2"/>` +
      T(210, 162, "Tiền cuối kì = vốn × hệ số nhân", 15, O) +
      card(125, 178, 170, 36, "Hệ số nhân = ?", B, L, 15),
    caption: "Cuối kì có cả 100% vốn và phần lãi 6% cộng thêm."
  };

  const tExpand = area("(t + 3)(t − 2)", ["t", "−2"], ["t", "3"],
    [["t · t", "t · (−2)"], ["3 · t", "3 · (−2)"]], "Bảng tích thay cho lệnh khai triển: cộng bốn ô = ?");
  const tCheck = area("Kiểm tra (t − 3)² = t² − 6t + 9", ["t", "−3"], ["t", "−3"],
    [["t · t", "t · (−3)"], ["(−3) · t", "(−3) · (−3)"]], "Cộng bốn ô rồi so với t² − 6t + 9: có khớp không?");
  const checkQuiz = {
    body: head("Kiểm tra một kết quả phân tích") +
      card(30, 80, 140, 50, "Đa thức", M, G, 17) + card(250, 80, 140, 50, "Tích", W, A, 17) +
      arrow(175, 95, 245, 95, G) + T(210, 84, "phân tích", 13, G) +
      arrow(245, 118, 175, 118, O) + T(210, 140, "?", 18, O) +
      note("Làm phép biến đổi nào để đưa tích về lại đa thức ban đầu?", 196) +
      note("Thử một vài giá trị chỉ phát hiện sai, chưa chứng minh đúng.", 222),
    caption: "Phân tích đi từ đa thức sang tích; em hãy nghĩ chiều ngược lại để kiểm tra."
  };

  const climateAvg = (() => {
    const v = [18, 24, 27], opt = { h: 120, base: 196 };
    const out = head("Nhiệt độ ba tháng (°C)") + bars(v, ["Tháng 1", "Tháng 2", "Tháng 3"], 27, "°C", opt) +
      `<path d="M372 ${barY(18, 27, opt)} L380 ${barY(18, 27, opt)} L380 ${barY(27, 27, opt)} L372 ${barY(27, 27, opt)}" fill="none" stroke="${O}" stroke-width="2"/>` +
      ln(barX(v, 0, opt) + 28, barY(18, 27, opt), 372, barY(18, 27, opt), O, 1.5, "4 4") +
      ln(barX(v, 2, opt) + 28, barY(27, 27, opt), 372, barY(27, 27, opt), O, 1.5, "4 4") +
      T(384, (barY(18, 27, opt) + barY(27, 27, opt)) / 2 + 5, "?", 15, O, "start") +
      note("Trung bình = tổng : 3 = ?   ;   biên độ = lớn nhất − nhỏ nhất = ?", 242);
    return { body: out, caption: "Ba cột nhiệt độ 18, 24, 27 °C; khoảng cách giữa cột thấp nhất và cao nhất là biên độ." };
  })();
  const rainShare = (() => {
    const out = head("Lượng mưa ba tháng (mm)") + bars([40, 80, 120], ["Tháng 1", "Tháng 2", "Tháng 3"], 120, " mm", { x0: 40, x1: 270, h: 120, base: 196 }) +
      T(345, 44, "Tổng", 13, O) +
      `<rect x="320" y="${196 - 146 * 40 / 240}" width="50" height="${146 * 40 / 240}" fill="${M}" stroke="${G}" stroke-width="2"/>` +
      `<rect x="320" y="${50 + 146 * 120 / 240}" width="50" height="${146 * 80 / 240}" fill="${B}" stroke="${L}" stroke-width="2"/>` +
      `<rect x="320" y="50" width="50" height="${146 * 120 / 240}" fill="${W}" stroke="${A}" stroke-width="2"/>` +
      T(345, 92, "?%", 15, O) + T(345, 214, "40+80+120", 11) +
      note("Phần của tháng 3 = 120 : tổng × 100% = ?", 242);
    return { body: out, caption: "Ghép ba lượng mưa thành một cột tổng; phần trên cùng là tháng 3, em tính xem chiếm bao nhiêu phần trăm." };
  })();
  const rangeQuiz = (() => {
    let out = head("Nhiệt độ 20, 23, 28 °C") + ln(40, 140, 390, 140);
    for (let t = 18; t <= 30; t++) {
      const x = 40 + (t - 18) * 28;
      out += ln(x, t % 2 ? 136 : 132, x, t % 2 ? 144 : 148) + (t % 2 ? "" : T(x, 168, String(t), 12));
    }
    [20, 23, 28].forEach(t => { out += dot(40 + (t - 18) * 28, 140, G, 7) + T(40 + (t - 18) * 28, 120, `${t}°C`, 13, G); });
    out += `<path d="M96 196 L96 204 L320 204 L320 196" fill="none" stroke="${O}" stroke-width="2"/>` + T(208, 226, "biên độ = ?", 15, O);
    return { body: out, caption: "Đặt ba nhiệt độ lên trục số; biên độ là khoảng cách từ giá trị nhỏ nhất đến lớn nhất." };
  })();

  window.GeometryExercises.register(8, {
    "g8-v1-b1:example:0": monoProduct,
    "g8-v1-b1:example:1": likeTiles,
    "g8-v1-b1:quiz": degreeQuiz,
    "g8-v1-b2:example:0": collectP,
    "g8-v1-b2:example:1": substitute,
    "g8-v1-b2:quiz": degreeReduce,
    "g8-v1-b3:example:0": { body: addCols, caption: "Xếp hai đa thức theo cột hạng tử đồng dạng x², y, hằng số rồi cộng từng cột." },
    "g8-v1-b3:example:1": { body: subCols, caption: "Đổi dấu đa thức thứ hai rồi cộng theo cột a², ab, hằng số." },
    "g8-v1-b3:quiz": { body: subQuiz, caption: "Xếp theo cột x và y; chú ý dấu trừ đứng trước ngoặc thứ hai." },
    "g8-v1-c1-review-4:example:0": monoProduct,
    "g8-v1-c1-review-4:example:1": { body: subCols, caption: "Ôn tập: đổi dấu đa thức bị trừ rồi cộng theo cột hạng tử đồng dạng." },
    "g8-v1-c1-review-4:quiz": degreeReduce,
    "g8-v1-b4:example:0": { body: distribute, caption: "Mô hình diện tích: chiều rộng 3x, chiều dài chia thành 2x, −y và 4." },
    "g8-v1-b4:example:1": { body: binomial, caption: "Mô hình diện tích cho (x + 2)(x − 3): mỗi ô là tích một hạng tử của hàng với một hạng tử của cột." },
    "g8-v1-b4:quiz": { body: binomialQuiz, caption: "Hình chữ nhật cạnh x + 1 và x + 4 chia thành bốn ô; em tính diện tích từng ô." },
    "g8-v1-b5:example:0": polyDivide,
    "g8-v1-b5:example:1": findM,
    "g8-v1-b5:quiz": divQuiz,
    "g8-v1-c1-review-7:example:0": { body: distribute, caption: "Ôn tập: nhân 3x với từng phần 2x, −y, 4 của chiều dài." },
    "g8-v1-c1-review-7:example:1": findM,
    "g8-v1-c1-review-7:quiz": divQuiz,
    "g8-v1-c1-review-8:example:0": monoProduct,
    "g8-v1-c1-review-8:example:1": findM,
    "g8-v1-c1-review-8:quiz": { body: subQuiz, caption: "Ôn tập: xếp theo cột x và y, đổi dấu ngoặc sau dấu trừ." },
    "g8-v1-b6:example:0": diffSquares,
    "g8-v1-b6:example:1": { body: squareDiff, caption: "Khớp (2x − 3)² với dạng (A − B)² để biết A = 2x, B = 3." },
    "g8-v1-b6:quiz": { body: squareQuiz, caption: "Hình vuông cạnh x + 3 chia thành bốn ô; diện tích cả hình là (x + 3)²." },
    "g8-v1-b7:example:0": cubeSum,
    "g8-v1-b7:example:1": { body: cubeDiff, caption: "Khớp với lập phương một hiệu: A = 2a, B = 1; tính từng hạng tử và giữ dấu xen kẽ." },
    "g8-v1-b7:quiz": { body: cubeQuiz, caption: "Viết (x − 2)³ theo công thức lập phương một hiệu rồi tìm hạng tử bậc nhất." },
    "g8-v1-b8:example:0": { body: cubeMinus, caption: "Nhận ra 27 = 3³ để đưa về hiệu hai lập phương." },
    "g8-v1-b8:example:1": { body: cubePlus, caption: "Viết 8y³ = (2y)³ và 1 = 1³ để đưa về tổng hai lập phương." },
    "g8-v1-b8:quiz": cubeFactorQuiz,
    "g8-v1-c2-review-4:example:0": diffSquares,
    "g8-v1-c2-review-4:example:1": { body: cubePlus, caption: "Ôn tập: đưa 8y³ + 1 về dạng A³ + B³ với A = 2y, B = 1." },
    "g8-v1-c2-review-4:quiz": { body: cubeQuiz, caption: "Ôn tập: dùng công thức lập phương một hiệu với A = x, B = 2." },
    "g8-v1-b9:example:0": commonFactor,
    "g8-v1-b9:example:1": grouping,
    "g8-v1-b9:quiz": factorQuiz,
    "g8-v1-c2-review-6:example:0": diffSquares,
    "g8-v1-c2-review-6:example:1": grouping,
    "g8-v1-c2-review-6:quiz": factorQuiz,
    "g8-v1-c2-review-7:example:0": diffSquares,
    "g8-v1-c2-review-7:example:1": grouping,
    "g8-v1-c2-review-7:quiz": cubeFactorQuiz,
    "g8-v1-b18:example:0": dataKinds,
    "g8-v1-b18:example:1": outlier,
    "g8-v1-b18:quiz": dataQuiz,
    "g8-v1-b19:example:1": lineBooks,
    "g8-v1-b19:quiz": chartQuiz,
    "g8-v1-b20:example:0": avgTickets,
    "g8-v1-b20:example:1": pctUp,
    "g8-v1-b20:quiz": pctDown,
    "g8-v1-c5-review-4:example:0": dataKinds,
    "g8-v1-c5-review-4:example:1": pctUp,
    "g8-v1-c5-review-4:quiz": chartQuiz,
    "g8-v1-c5-review-5:example:0": dataKinds,
    "g8-v1-c5-review-5:example:1": pctUp,
    "g8-v1-c5-review-5:quiz": chartQuiz,
    "g8-v1-c6-activity-1:example:0": interest1,
    "g8-v1-c6-activity-1:example:1": interest2,
    "g8-v1-c6-activity-1:quiz": rateQuiz,
    "g8-v1-c6-activity-2:example:0": { body: tExpand, caption: "Lập bảng bốn tích của (t + 3)(t − 2) như cách phần mềm khai triển." },
    "g8-v1-c6-activity-2:example:1": { body: tCheck, caption: "Khai triển ngược (t − 3)² bằng bảng tích để kiểm tra kết quả phân tích." },
    "g8-v1-c6-activity-2:quiz": checkQuiz,
    "g8-v1-c6-activity-4:example:0": climateAvg,
    "g8-v1-c6-activity-4:example:1": rainShare,
    "g8-v1-c6-activity-4:quiz": rangeQuiz
  });
})();
