(() => {
  "use strict";

  // Animated definitions for grade 7, volume 1 number/statistics lessons (GeometryDefinitions player).
  const G = "#16766a", O = "#94520f", I = "#213c44", M = "#dceee3", B = "#e3edf7";
  const A = "#e4ac62", BL = "#829ebe", W = "#ffffff", SOFT = "#fff7e8";
  const lerp = (a, b, t) => a + (b - a) * t;
  const phase = (t, start, end) => Math.max(0, Math.min(1, (t - start) / (end - start)));
  const ease = t => t * t * (3 - 2 * t);
  const r2 = v => Math.round(v * 100) / 100;
  const T = (x, y, value, size = 14, color = I, anchor = "middle") =>
    window.MathFormat.svgText(r2(x), r2(y), value, size, color, anchor);
  const TB = (x, y, value, size = 14, color = I, anchor = "middle") =>
    `<g font-weight="bold">${T(x, y, value, size, color, anchor)}</g>`;
  const rect = (x, y, w, h, fill = W, stroke = I, extra = "") =>
    `<rect x="${r2(x)}" y="${r2(y)}" width="${r2(Math.max(0, w))}" height="${r2(Math.max(0, h))}" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="1.5"${extra}/>`;
  const line = (x1, y1, x2, y2, color = I, w = 2, extra = "") =>
    `<line x1="${r2(x1)}" y1="${r2(y1)}" x2="${r2(x2)}" y2="${r2(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${extra}/>`;
  const dot = (x, y, r = 5, fill = G, stroke = W) =>
    `<circle cx="${r2(x)}" cy="${r2(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`;
  const fade = (o, s) => o <= 0 ? "" : o >= 1 ? s : `<g opacity="${r2(o)}">${s}</g>`;
  const arrow = (x1, y1, x2, y2, color = I, w = 2) => {
    const a = Math.atan2(y2 - y1, x2 - x1), h = 8;
    const p = d => `${r2(x2 - h * Math.cos(a - d))},${r2(y2 - h * Math.sin(a - d))}`;
    return line(x1, y1, x2, y2, color, w) + `<polygon points="${r2(x2)},${r2(y2)} ${p(0.45)} ${p(-0.45)}" fill="${color}"/>`;
  };
  const pick = (t, stages) => {
    for (const [end, caption] of stages) if (t < end) return caption;
    return stages[stages.length - 1][1];
  };
  const polar = (cx, cy, r, deg) => [cx + r * Math.sin(deg * Math.PI / 180), cy - r * Math.cos(deg * Math.PI / 180)];
  const sector = (cx, cy, r, a0, a1, fill, stroke = W) => {
    if (a1 - a0 < 0.2) return "";
    if (a1 - a0 >= 359.9) return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
    const [x0, y0] = polar(cx, cy, r, a0), [x1, y1] = polar(cx, cy, r, a1);
    return `<path d="M${cx} ${cy} L${r2(x0)} ${r2(y0)} A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${r2(x1)} ${r2(y1)} Z" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
  };
  // Partial quadratic curve drawn with pathLength so p in [0,1] reveals it progressively.
  const curve = (d, p, color = O, w = 2.5) => p <= 0 ? "" :
    `<path d="${d}" pathLength="1" stroke-dasharray="${r2(p)} 1" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`;
  const qpoint = (x0, y0, cx, cy, x1, y1, s) => [
    (1 - s) * (1 - s) * x0 + 2 * (1 - s) * s * cx + s * s * x1,
    (1 - s) * (1 - s) * y0 + 2 * (1 - s) * s * cy + s * s * y1
  ];
  const card = (x, y, w, h, value, size = 14, fill = W, stroke = I, color = I) =>
    rect(x - w / 2, y - h / 2, w, h, fill, stroke) + T(x, y + size * 0.35, value, size, color);
  const flip = (cx, cy, sx, content) =>
    `<g transform="translate(${r2(cx)} ${r2(cy)}) scale(${r2(Math.max(0.03, sx))} 1) translate(${r2(-cx)} ${r2(-cy)})">${content}</g>`;

  // ---------- g7-v1-b1: Tập hợp các số hữu tỉ ----------
  const b1Items = [
    { v: "2", x: 80, y: 136, card: "2 = 2/1", color: O },
    { v: "−3", x: 165, y: 134, card: "−3 = −3/1", color: G },
    { v: "0,35", x: 236, y: 72, card: "0,35 = 7/20", color: BL },
    { v: "−3/4", x: 248, y: 132, card: "−3/4 = −0,75", color: BL }
  ];
  const rationalSet = {
    title: "Số hữu tỉ: số viết được dạng a/b (b ≠ 0)",
    duration: 15000,
    frame(t) {
      let body = `<ellipse cx="150" cy="102" rx="135" ry="74" fill="${B}" stroke="${BL}" stroke-width="2"/>` +
        `<ellipse cx="115" cy="112" rx="92" ry="52" fill="${M}" stroke="${G}" stroke-width="2"/>` +
        `<ellipse cx="80" cy="115" rx="45" ry="32" fill="${SOFT}" stroke="${O}" stroke-width="2"/>` +
        TB(150, 46, "ℚ", 16, BL) + TB(160, 84, "ℤ", 15, G) + TB(80, 104, "ℕ", 14, O) +
        rect(292, 30, 120, 156, W, BL) + TB(352, 52, "Dạng a/b", 13, I);
      b1Items.forEach((it, i) => {
        const p = ease(phase(t, 0.06 + i * 0.12, 0.15 + i * 0.12));
        if (p <= 0) return;
        body += fade(Math.min(1, p * 3), TB(it.x, lerp(14, it.y, p), it.v, 14, I));
        body += fade(phase(t, 0.12 + i * 0.12, 0.16 + i * 0.12), T(352, 84 + i * 28, it.card, 12, it.color === BL ? I : it.color));
      });
      const X = v => 380 + 340 * v;
      body += line(30, 228, 392, 228, I, 2) + arrow(380, 228, 400, 228, I, 2);
      for (let k = 0; k <= 12; k++) body += line(X(-k / 12), 224 - (k % 12 ? 0 : 3), X(-k / 12), 232 + (k % 12 ? 0 : 3), I, k % 12 ? 1 : 2);
      body += T(X(-1), 250, "−1", 12) + T(X(0), 250, "0", 12);
      const pm = ease(phase(t, 0.58, 0.72));
      if (pm > 0) {
        const xa = lerp(X(0), X(-10 / 12), pm), xb = lerp(X(0), X(-9 / 12), pm);
        body += dot(xa, 228, 6, O) + dot(xb, 228, 6, G);
        body += fade(phase(t, 0.68, 0.74), T(xa - 6, 208, "−5/6", 13, O) + T(xb + 8, 208, "−3/4", 13, G));
      }
      body += fade(phase(t, 0.76, 0.84), TB(270, 206, "−10/12 < −9/12 ⇒ −5/6 < −3/4", 13, G));
      const caption = pick(t, [
        [0.06, "Tập hợp số hữu tỉ ℚ gồm mọi số viết được dạng a/b với a, b nguyên và b ≠ 0."],
        [0.18, "Số tự nhiên 2 = 2/1 nên 2 là số hữu tỉ: nó nằm trong ℕ, trong ℤ và trong ℚ."],
        [0.30, "Số nguyên −3 = −3/1 cũng là số hữu tỉ."],
        [0.42, "Số thập phân 0,35 = 35/100 = 7/20 là số hữu tỉ nhưng không phải số nguyên."],
        [0.56, "Phân số âm −3/4 = −0,75 cũng là số hữu tỉ. Vậy ℕ ⊂ ℤ ⊂ ℚ."],
        [0.76, "Mỗi số hữu tỉ ứng với một điểm trên trục số: đặt −5/6 và −3/4 lên đoạn từ −1 đến 0 chia 12 phần."],
        [1.01, "Quy đồng: −5/6 = −10/12 < −9/12 = −3/4. Điểm −5/6 nằm bên trái nên −5/6 < −3/4."]
      ]);
      return { body, caption };
    }
  };

  // ---------- g7-v1-b2: Cộng, trừ, nhân, chia số hữu tỉ ----------
  const operations = {
    title: "Quy đồng để trừ, lật số chia để chia",
    duration: 16000,
    frame(t) {
      let body = TB(210, 26, "Cộng, trừ: quy đồng mẫu rồi cộng, trừ tử", 14, G);
      const p1 = phase(t, 0.04, 0.14), p2 = phase(t, 0.16, 0.28), p3 = phase(t, 0.32, 0.46);
      const shadedEighths = Math.min(5, Math.floor(p1 * 5 + 0.0001));
      for (let c = 0; c < 24; c++) {
        let fill = W, extra = "";
        if (Math.floor(c / 3) < shadedEighths) fill = M;
        if (c >= 11 && c < 15 && p3 > 0) {
          fill = p3 < 0.6 ? A : W;
          if (p3 >= 0.6) extra = ` stroke-dasharray="3 3"`;
        }
        body += `<rect x="${30 + c * 15}" y="48" width="15" height="36" fill="${fill}" stroke="${extra ? O : "none"}" stroke-width="1"${extra}/>`;
      }
      for (let c = 1; c < 24; c++) if (c % 3) body += fade(p2, line(30 + c * 15, 50, 30 + c * 15, 82, BL, 1));
      for (let e = 0; e <= 8; e++) body += line(30 + e * 45, 48, 30 + e * 45, 84, G, 2);
      body += `<rect x="30" y="48" width="360" height="36" fill="none" stroke="${G}" stroke-width="2"/>`;
      const label = t < 0.16 ? "Tô 5 trong 8 phần: 5/8" : t < 0.32 ? "5/8 = 15/24 ; 1/6 = 4/24" : "15/24 − 4/24 = 11/24";
      body += T(210, 114, label, 15, t < 0.32 ? I : G);
      body += line(20, 134, 400, 134, BL, 1, ` stroke-dasharray="5 5"`);
      body += fade(phase(t, 0.5, 0.56), TB(210, 154, "Chia: nhân với số nghịch đảo", 14, O));
      const p4 = phase(t, 0.58, 0.74);
      if (t >= 0.5) {
        const o = phase(t, 0.5, 0.56);
        body += fade(o, T(190, 194, p4 < 0.5 ? "(−9/10) :" : "(−9/10) ·", 18, I, "end"));
        body += fade(o, flip(222, 187, Math.abs(Math.cos(Math.PI * p4)),
          rect(198, 162, 48, 50, p4 < 0.5 ? B : SOFT, p4 < 0.5 ? BL : O) + T(222, 196, p4 < 0.5 ? "3/5" : "5/3", 16, p4 < 0.5 ? I : O)));
        body += fade(phase(t, 0.8, 0.88), TB(254, 194, "= −45/30 = −3/2", 17, G, "start"));
        body += fade(phase(t, 0.72, 0.8), T(210, 240, "Số nghịch đảo của 3/5 là 5/3 vì 3/5 · 5/3 = 1", 13));
      }
      const caption = pick(t, [
        [0.16, "Biểu diễn 5/8 bằng thanh chia 8 phần bằng nhau và tô 5 phần."],
        [0.32, "Quy đồng mẫu 24: mỗi phần tám chia thành 3 ô, nên 5/8 = 15/24 và 1/6 = 4/24."],
        [0.5, "Bớt đi 4 ô (tức 1/6): còn 11 ô, vậy 5/8 − 1/6 = 11/24."],
        [0.58, "Phép chia: (−9/10) : (3/5). Số chia 3/5 khác 0 nên chia được."],
        [0.78, "Lật số chia 3/5 thành số nghịch đảo 5/3 và đổi phép chia thành phép nhân."],
        [1.01, "(−9/10) : (3/5) = (−9/10) · (5/3) = −45/30 = −3/2. Phép nhân: tử nhân tử, mẫu nhân mẫu."]
      ]);
      return { body, caption };
    }
  };

  // ---------- g7-v1-c1-review-14: Luyện tập chung ----------
  const review14 = {
    title: "Quy đồng để so sánh và cộng số hữu tỉ",
    duration: 15000,
    frame(t) {
      const X = v => 380 + 170 * v;
      let body = TB(210, 26, "So sánh và cộng: đưa về cùng mẫu 6", 14, G);
      const q = phase(t, 0.04, 0.14), cmp = phase(t, 0.38, 0.46);
      body += fade(q * (1 - cmp), T(210, 66, "−1/2 = −3/6   ;   −2/3 = −4/6", 15));
      body += fade(cmp, TB(210, 66, "−4/6 < −3/6 ⇒ −2/3 < −1/2", 15, O));
      body += line(28, 150, 392, 150, I, 2) + arrow(380, 150, 402, 150, I, 2);
      for (let k = 0; k <= 12; k++) {
        const major = k % 6 === 0;
        body += fade(major ? 1 : phase(t, 0.1, 0.2), line(X(-k / 6), major ? 142 : 145, X(-k / 6), major ? 158 : 155, I, major ? 2 : 1));
      }
      body += T(X(-2), 136, "−2", 12) + T(X(-1), 136, "−1", 12) + T(X(0), 136, "0", 12);
      const pp = phase(t, 0.2, 0.32);
      if (pp > 0) {
        body += fade(pp, dot(X(-1 / 2), 150, 6, O) + dot(X(-2 / 3), 150, 6, G) +
          T(X(-1 / 2) + 9, 124, "−1/2", 13, O) + T(X(-2 / 3) - 9, 124, "−2/3", 13, G));
      }
      const j1 = phase(t, 0.5, 0.6), j2 = phase(t, 0.62, 0.74);
      body += curve(`M${X(0)} 150 Q${(X(0) + X(-0.5)) / 2} 190 ${X(-0.5)} 150`, j1);
      body += fade(j1, T((X(0) + X(-0.5)) / 2, 198, "−3/6", 13, O));
      body += curve(`M${X(-0.5)} 150 Q${(X(-0.5) + X(-7 / 6)) / 2} 200 ${X(-7 / 6)} 150`, j2, G);
      body += fade(j2, T((X(-0.5) + X(-7 / 6)) / 2, 202, "−4/6", 13, G));
      if (j2 >= 1) body += dot(X(-7 / 6), 150, 7, A, I) + TB(X(-7 / 6), 124, "−7/6", 13, I);
      body += fade(phase(t, 0.76, 0.82), TB(210, 230, "−1/2 + (−2/3) = −3/6 + (−4/6) = −7/6", 14, G));
      body += fade(phase(t, 0.84, 0.9), T(210, 252, "Nhân, chia: xét dấu trước; số chia phải khác 0.", 12, O));
      const caption = pick(t, [
        [0.2, "Quy đồng mẫu 6: −1/2 = −3/6 và −2/3 = −4/6. Chia đoạn từ −2 đến 0 thành các phần sáu."],
        [0.38, "Biểu diễn hai số trên trục số: −2/3 nằm bên trái −1/2."],
        [0.5, "Cùng mẫu thì so sánh tử: −4 < −3, nên −2/3 < −1/2."],
        [0.76, "Cộng là nhảy trên trục số: từ 0 nhảy sang trái 3/6, rồi nhảy tiếp sang trái 4/6, tới −7/6."],
        [1.01, "−1/2 + (−2/3) = −7/6. Với nhân, chia: hai số cùng dấu cho kết quả dương, khác dấu cho kết quả âm, và không chia cho 0."]
      ]);
      return { body, caption };
    }
  };

  // ---------- g7-v1-b3: Lũy thừa ----------
  const powerVals = [1, -2 / 3, 4 / 9, -8 / 27];
  const powerLabels = ["(−2/3)^0 = 1", "(−2/3)^1 = −2/3", "(−2/3)^2 = 4/9", "(−2/3)^3 = −8/27"];
  const powers = {
    title: "Lũy thừa: nhân lặp lại cùng một thừa số",
    duration: 15000,
    frame(t) {
      let body = TB(210, 26, "(−2/3)^3 = (−2/3) · (−2/3) · (−2/3)", 14, G);
      let k = 0;
      [110, 210, 310].forEach((x, i) => {
        const s = 0.08 + i * 0.18, p = ease(phase(t, s, s + 0.07));
        if (p >= 1) k = i + 1;
        if (p > 0) body += fade(p, card(x, lerp(40, 68, p), 72, 48, "−2/3", 16, B, BL));
        if (i > 0) body += fade(p, TB(x - 50, 74, "·", 22, I));
      });
      const X = v => 210 + 150 * v;
      body += line(50, 158, 372, 158, I, 2) + arrow(360, 158, 380, 158, I, 2);
      for (const v of [-1, 0, 1]) body += line(X(v), 151, X(v), 165, I, 2) + T(X(v), 182, String(v).replace("-", "−"), 12);
      let pos = X(1), shown = 0;
      for (let i = 0; i < 3; i++) {
        const s = 0.08 + i * 0.18 + 0.08, p = ease(phase(t, s, s + 0.07));
        if (p > 0) { pos = lerp(X(powerVals[i]), X(powerVals[i + 1]), p); if (p >= 0.5) shown = i + 1; }
      }
      body += dot(pos, 158, 8, shown % 2 ? O : G, I);
      body += TB(Math.min(360, Math.max(62, pos)), 134, powerLabels[shown], 13, shown % 2 ? O : G);
      const nums = ["1", "2", "4", "8"].slice(0, shown + 1).join(" → "), dens = ["1", "3", "9", "27"].slice(0, shown + 1).join(" → ");
      const signs = ["+", "−", "+", "−"].slice(0, shown + 1).join(" → ");
      body += T(210, 212, `Tử: ${nums} ; mẫu: ${dens} ; dấu: ${signs}`, 12);
      body += fade(phase(t, 0.84, 0.9), TB(210, 244, "(−2/3)^3 = −8/27 ; quy ước x^0 = 1 (x ≠ 0)", 14, G));
      const caption = pick(t, [
        [0.08, "Bắt đầu từ quy ước (−2/3)^0 = 1: điểm ở số 1 trên trục số."],
        [0.3, "Nhân với thừa số thứ nhất −2/3: kết quả −2/3."],
        [0.48, "Nhân thêm một thừa số −2/3: âm nhân âm thành dương, (−2/3)^2 = 4/9."],
        [0.84, "Nhân thêm lần nữa: tử 2 · 2 · 2 = 8, mẫu 3 · 3 · 3 = 27, dấu lại âm: (−2/3)^3 = −8/27."],
        [1.01, "x^n là tích của n thừa số x. Số mũ lẻ của số âm cho kết quả âm, số mũ chẵn cho kết quả dương; x^0 = 1 khi x ≠ 0."]
      ]);
      return { body, caption };
    }
  };

  // ---------- g7-v1-b4: Quy tắc chuyển vế ----------
  const transpose = {
    title: "Chuyển vế đổi dấu: cân vẫn thăng bằng",
    duration: 15000,
    frame(t) {
      const eq = t < 0.6 ? "x − 5/6 = −1/3" : t < 0.8 ? "x = −1/3 + 5/6" : "x = −2/6 + 5/6 = 3/6 = 1/2";
      let body = TB(210, 38, eq, 17, t < 0.8 ? I : G);
      body += `<polygon points="210,110 188,215 232,215" fill="${M}" stroke="${G}" stroke-width="2"/>` + rect(160, 215, 100, 10, G, G);
      body += line(60, 110, 360, 110, I, 4) + dot(210, 110, 5, I, I);
      for (const cx of [95, 325]) {
        body += line(cx, 110, cx - 50, 170, BL, 1.5) + line(cx, 110, cx + 50, 170, BL, 1.5) +
          `<path d="M${cx - 52} 170 Q${cx} 196 ${cx + 52} 170 Z" fill="${B}" stroke="${BL}" stroke-width="2"/>`;
      }
      body += card(72, 150, 44, 36, "x", 16, SOFT, O, O);
      const pm = phase(t, 0.26, 0.56), merge = phase(t, 0.64, 0.8);
      if (merge < 1) {
        const s = ease(pm), [mx, my] = qpoint(122, 150, 238, 40, 353, 150, s);
        const neg = s < 0.5;
        body += flip(mx, my, Math.abs(Math.cos(Math.PI * s)),
          card(mx, my, 46, 36, neg ? "−5/6" : "+5/6", 13, neg ? W : M, neg ? O : G, neg ? O : G));
        const left = lerp(297, 325, merge), right = lerp(353, 325, merge);
        body += fade(1 - merge * 0.6, card(left, 150, 46, 36, "−1/3", 13, W, I));
        if (pm >= 1) body += fade(1 - merge * 0.6, card(right, 150, 46, 36, "+5/6", 13, M, G, G));
      } else {
        body += card(325, 150, 50, 38, "1/2", 15, M, G, G);
      }
      body += T(210, 248, "Chuyển một số hạng sang vế kia thì đổi dấu; hai vế vẫn bằng nhau", 12);
      const caption = pick(t, [
        [0.26, "Đẳng thức x − 5/6 = −1/3 giống chiếc cân thăng bằng: hai vế có giá trị bằng nhau."],
        [0.6, "Chuyển số hạng −5/6 từ vế trái sang vế phải: khi qua dấu bằng nó đổi dấu thành +5/6."],
        [0.8, "Vế phải gồm −1/3 + 5/6; quy đồng: −2/6 + 5/6 = 3/6."],
        [1.01, "Cân vẫn thăng bằng: x = −1/3 + 5/6 = 1/2. Quy tắc chuyển vế: đổi dấu số hạng khi chuyển vế."]
      ]);
      return { body, caption };
    }
  };

  // ---------- g7-v1-c1-review-23: Luyện tập chung ----------
  const review23Steps = [
    { y: 76, text: "= 2 − 3 · 1/4", badge: "① Lũy thừa" },
    { y: 116, text: "= 2 − 3/4", badge: "② Nhân" },
    { y: 156, text: "= 5/4", badge: "③ Trừ" }
  ];
  const review23 = {
    title: "Lũy thừa trước, rồi nhân chia, rồi cộng trừ",
    duration: 15000,
    frame(t) {
      let body = TB(250, 36, "2 − 3 · (−1/2)^2", 16, I) + rect(15, 20, 90, 24, B, BL) + T(60, 37, "Biểu thức", 12);
      review23Steps.forEach((st, i) => {
        const s = 0.08 + i * 0.16, p = ease(phase(t, s, s + 0.08));
        if (p <= 0) return;
        body += fade(p, rect(15, st.y - 16, 90, 24, i === 2 ? M : SOFT, i === 2 ? G : O) + T(60, st.y + 1, st.badge, 12, i === 2 ? G : O));
        body += fade(p, TB(250 + 40 * (1 - p), st.y, st.text, 16, i === 2 ? G : I));
      });
      body += line(20, 180, 400, 180, BL, 1, ` stroke-dasharray="5 5"`);
      const e1 = phase(t, 0.6, 0.68), e2 = phase(t, 0.76, 0.84);
      body += fade(e1, T(210, 210, "x + (2/3)^2 = 7/9  ⇒  x + 4/9 = 7/9", 14));
      body += fade(e2, TB(210, 246, "Chuyển vế: x = 7/9 − 4/9 = 3/9 = 1/3", 14, G));
      const caption = pick(t, [
        [0.08, "Tính 2 − 3 · (−1/2)^2: phải làm đúng thứ tự phép tính."],
        [0.24, "Bước 1 – lũy thừa trước: (−1/2)^2 = 1/4 (số mũ chẵn nên dương)."],
        [0.4, "Bước 2 – nhân: 3 · 1/4 = 3/4."],
        [0.6, "Bước 3 – trừ: 2 − 3/4 = 8/4 − 3/4 = 5/4."],
        [0.76, "Tìm x: trước hết tính lũy thừa (2/3)^2 = 4/9."],
        [1.01, "Chuyển 4/9 sang vế phải và đổi dấu: x = 7/9 − 4/9 = 1/3. Đẳng thức mới tương đương đẳng thức cũ."]
      ]);
      return { body, caption };
    }
  };

  // ---------- g7-v1-c1-review-25: Bài tập cuối chương I ----------
  const review25Expr = ["(5/6 − 1/3)^2 : (−1/4)", "(1/2)^2 : (−1/4)", "1/4 : (−1/4)", "1/4 · (−4) = −1"];
  const review25 = {
    title: "Thứ tự phép tính và tìm x bằng cách làm ngược",
    duration: 17000,
    frame(t) {
      let body = "";
      const boxes = ["Ngoặc", "Lũy thừa", "Nhân, chia", "Cộng, trừ"];
      const stage = t < 0.08 ? -1 : t < 0.2 ? 0 : t < 0.32 ? 1 : t < 0.46 ? 2 : 3;
      boxes.forEach((name, i) => {
        const cx = 62 + i * 100, active = i === stage && stage < 3;
        body += rect(cx - 43, 22, 86, 32, active ? A : i < stage ? M : W, active ? O : G) + T(cx, 43, name, 12, I);
        if (i < 3) body += arrow(cx + 44, 38, cx + 56, 38, G, 1.5);
      });
      const shownExpr = review25Expr[Math.max(0, Math.min(3, stage + 1))];
      body += TB(210, 96, (stage >= 2 ? "= " : "") + shownExpr, 16, stage >= 2 ? G : I);
      body += line(20, 122, 400, 122, BL, 1, ` stroke-dasharray="5 5"`);
      body += fade(phase(t, 0.48, 0.52), TB(210, 142, "Tìm x: 3/4 · x − 1/2 = 1/4", 13, O));
      const r1 = phase(t, 0.52, 0.6);
      body += fade(r1, card(45, 183, 40, 34, "x", 15, SOFT, O, O) + card(190, 183, 74, 34, "3/4 · x", 13) + card(345, 183, 52, 34, "1/4", 13) +
        arrow(66, 183, 151, 183, I) + T(108, 170, "· 3/4", 12) + arrow(228, 183, 317, 183, I) + T(272, 170, "− 1/2", 12));
      const a1 = phase(t, 0.64, 0.72), a2 = phase(t, 0.76, 0.84);
      body += fade(phase(t, 0.6, 0.64), card(345, 237, 52, 34, "1/4", 13, M, G));
      body += fade(a1, arrow(317, 237, 230, 237, G) + T(272, 224, "+ 1/2", 12, G) + card(190, 237, 60, 34, "3/4", 13, M, G));
      body += fade(a2, arrow(158, 237, 68, 237, G) + T(108, 224, ": 3/4", 12, G) + card(45, 237, 44, 34, "1", 15, t > 0.88 ? A : M, G));
      const caption = pick(t, [
        [0.08, "Tính (5/6 − 1/3)^2 : (−1/4) theo thứ tự: ngoặc → lũy thừa → nhân, chia → cộng, trừ."],
        [0.2, "Trong ngoặc trước: 5/6 − 1/3 = 5/6 − 2/6 = 1/2."],
        [0.32, "Lũy thừa: (1/2)^2 = 1/4."],
        [0.48, "Chia là nhân với số nghịch đảo: 1/4 : (−1/4) = 1/4 · (−4) = −1."],
        [0.62, "Tìm x: x được nhân 3/4 rồi trừ 1/2 thì được 1/4."],
        [0.88, "Làm ngược lại từ 1/4: cộng 1/2 được 3/4 (chuyển vế đổi dấu), rồi chia cho 3/4."],
        [1.01, "Vậy x = 1. Kiểm tra: 3/4 · 1 − 1/2 = 1/4 đúng."]
      ]);
      return { body, caption };
    }
  };

  // ---------- g7-v1-b5: Số thập phân vô hạn tuần hoàn ----------
  const repeating = {
    title: "5 : 11 – số dư lặp lại, chữ số lặp lại",
    duration: 16000,
    frame(t) {
      const digits = [4, 5, 4, 5, 4, 5], remBefore = [5, 6, 5, 6, 5, 6];
      let k = 0, active = -1, sp = 0;
      for (let i = 0; i < 6; i++) {
        const s = 0.08 + i * 0.11, p = phase(t, s, s + 0.11);
        if (p > 0 && p < 1) { active = i; sp = p; }
        if (p >= 0.5) k = i + 1;
      }
      const final = phase(t, 0.8, 0.86);
      let body = final > 0 ? T(40, 46, "5 : 11 = 0,454545... = 0,(45)", 20, I, "start") :
        T(40, 46, "5 : 11 = 0," + digits.slice(0, k).join("") + (k === 6 ? "..." : ""), 20, I, "start");
      body += fade(final, TB(210, 80, "Chu kì: 45", 16, G));
      if (active >= 0 && final <= 0) {
        const r = remBefore[active];
        body += T(210, 104, `${r}0 : 11 = ${digits[active]} (dư ${r === 5 ? 6 : 5}) → viết chữ số ${digits[active]}`, 14, O);
      }
      const n5 = [140, 180], n6 = [280, 180];
      const top = [166, 172, 210, 128, 254, 172], bottom = [254, 188, 210, 232, 166, 188];
      const hotTop = active >= 0 && remBefore[active] === 5, hotBottom = active >= 0 && remBefore[active] === 6;
      body += `<path d="M${top[0]} ${top[1]} Q${top[2]} ${top[3]} ${top[4]} ${top[5]}" fill="none" stroke="${hotTop ? O : BL}" stroke-width="${hotTop ? 3 : 2}"/>` +
        arrow(244, 164, top[4], top[5], hotTop ? O : BL) +
        `<path d="M${bottom[0]} ${bottom[1]} Q${bottom[2]} ${bottom[3]} ${bottom[4]} ${bottom[5]}" fill="none" stroke="${hotBottom ? O : BL}" stroke-width="${hotBottom ? 3 : 2}"/>` +
        arrow(176, 196, bottom[4], bottom[5], hotBottom ? O : BL);
      body += T(210, 140, "viết 4", 12, hotTop ? O : I) + T(210, 230, "viết 5", 12, hotBottom ? O : I);
      body += dot(n5[0], n5[1], 26, active >= 0 && remBefore[active] === 5 && sp < 0.3 ? A : M, G) + TB(n5[0], n5[1] + 5, "dư 5", 13, I);
      body += dot(n6[0], n6[1], 26, active >= 0 && remBefore[active] === 6 && sp < 0.3 ? A : M, G) + TB(n6[0], n6[1] + 5, "dư 6", 13, I);
      if (active >= 0) {
        const c = remBefore[active] === 5 ? top : bottom;
        const [mx, my] = qpoint(c[0], c[1], c[2], c[3], c[4], c[5], ease(sp));
        body += dot(mx, my, 6, O, I);
      }
      body += fade(final, T(210, 252, "Số dư lặp lại 5, 6, 5, 6... nên nhóm chữ số 45 lặp lại mãi", 12, G));
      const caption = pick(t, [
        [0.08, "Chia 5 cho 11: thêm chữ số 0 vào số dư rồi chia tiếp, ghi lại từng số dư."],
        [0.3, "50 : 11 được 4 dư 6; 60 : 11 được 5 dư 5 – số dư quay lại 5!"],
        [0.8, "Vì số dư lặp lại 5 → 6 → 5 → 6, các chữ số thương cũng lặp lại 4, 5, 4, 5... mãi mãi."],
        [1.01, "5/11 = 0,454545... = 0,(45): số thập phân vô hạn tuần hoàn, chu kì là nhóm lặp nhỏ nhất 45."]
      ]);
      return { body, caption };
    }
  };

  // ---------- g7-v1-b6: Số vô tỉ. Căn bậc hai số học ----------
  const sqrtLesson = {
    title: "Căn bậc hai: từ diện tích tìm cạnh",
    duration: 16000,
    frame(t) {
      const k = 1 + Math.floor(8 * ease(phase(t, 0.05, 0.4)) + 0.0001), u = 15, x0 = 30, y0 = 40;
      let body = rect(x0, y0, k * u, k * u, M, G);
      for (let i = 1; i < k; i++) body += line(x0 + i * u, y0, x0 + i * u, y0 + k * u, G, 0.7) + line(x0, y0 + i * u, x0 + k * u, y0 + i * u, G, 0.7);
      body += T(100, 200, `cạnh ${k} → diện tích ${k} · ${k} = ${k * k}`, 12);
      body += fade(phase(t, 0.4, 0.46), TB(100, 228, "81 = 9² ⇒ √81 = 9", 14, G));
      body += line(198, 30, 198, 228, BL, 1, ` stroke-dasharray="4 4"`);
      const sq = phase(t, 0.46, 0.54);
      body += fade(sq, rect(230, 45, 90, 90, W, BL) + line(275, 45, 275, 135, BL, 1) + line(230, 90, 320, 90, BL, 1) +
        `<polygon points="275,45 320,90 275,135 230,90" fill="${A}" fill-opacity="0.55" stroke="${O}" stroke-width="2"/>` +
        T(275, 94, "S = 2", 12) + T(368, 84, "cạnh √2", 13, O));
      const digits = "1,41421356237";
      const n = Math.floor(digits.length * phase(t, 0.56, 0.82));
      if (t >= 0.56) body += T(208, 170, "√2 = " + digits.slice(0, Math.max(1, n)) + (n >= digits.length ? "..." : ""), 14, I, "start");
      body += fade(phase(t, 0.82, 0.88), T(305, 196, "vô hạn, không tuần hoàn", 12, O) + TB(305, 216, "⇒ √2 là số vô tỉ", 13, O));
      body += fade(phase(t, 0.86, 0.92), T(210, 250, "√a là số x ≥ 0 sao cho x² = a ; (−9)² = 81 nhưng √81 = 9", 12, G));
      const caption = pick(t, [
        [0.4, "Hình vuông lớn dần: cạnh 1, 2, 3, ... thì diện tích 1, 4, 9, ... Diện tích là bình phương của cạnh."],
        [0.46, "Hình vuông diện tích 81 cm² có cạnh 9 cm vì 9² = 81. Ta viết √81 = 9."],
        [0.56, "Hình vuông tô màu có diện tích 2 (bằng nửa hình vuông 2 × 2). Cạnh của nó là √2."],
        [0.82, "Viết √2 dưới dạng thập phân: 1,41421356... các chữ số kéo dài mãi mà không có nhóm lặp lại."],
        [1.01, "Số thập phân vô hạn không tuần hoàn là số vô tỉ, như √2. Căn bậc hai số học của a ≥ 0 là số không âm x với x² = a."]
      ]);
      return { body, caption };
    }
  };

  // ---------- g7-v1-b7: Tập hợp các số thực ----------
  const realNumbers = {
    title: "Số thực lấp đầy trục số",
    duration: 16000,
    frame(t) {
      const X = v => 210 + 80 * v, R = 80 * Math.SQRT2;
      let body = TB(210, 28, "ℝ gồm số hữu tỉ và số vô tỉ", 14, G);
      body += line(36, 150, 392, 150, I, 2) + arrow(380, 150, 402, 150, I, 2);
      for (let v = -2; v <= 2; v++) body += line(X(v), 143, X(v), 157, I, 2) + T(X(v), 172, String(v).replace("-", "−"), 12);
      const rp = phase(t, 0.04, 0.16);
      body += fade(rp, dot(X(-0.5), 150, 5, G) + dot(X(0.5), 150, 5, G) + T(X(-0.5), 180, "−1/2", 12, G) + T(X(0.5), 180, "1/2", 12, G));
      const sq = phase(t, 0.2, 0.28);
      body += fade(sq, rect(X(0), 70, 80, 80, B, BL).replace('rx="6"', 'rx="0"') + line(X(0), 150, X(1), 70, O, 2) +
        rect(X(-1), 70, 80, 80, "none", BL, ` stroke-dasharray="4 4"`).replace('rx="6"', 'rx="0"') + line(X(0), 150, X(-1), 70, O, 1.5, ` stroke-dasharray="4 4"`));
      const rot = ease(phase(t, 0.3, 0.5));
      if (rot > 0) {
        const ang = lerp(-45, 0, rot) * Math.PI / 180;
        const px = 210 + R * Math.cos(ang), py = 150 + R * Math.sin(ang);
        body += `<path d="M${r2(210 + R * Math.cos(-Math.PI / 4))} ${r2(150 + R * Math.sin(-Math.PI / 4))} A${r2(R)} ${r2(R)} 0 0 1 ${r2(px)} ${r2(py)}" fill="none" stroke="${O}" stroke-width="2"/>`;
        body += `<path d="M${r2(210 - R * Math.cos(-Math.PI / 4))} ${r2(150 + R * Math.sin(-Math.PI / 4))} A${r2(R)} ${r2(R)} 0 0 0 ${r2(420 - px)} ${r2(py)}" fill="none" stroke="${O}" stroke-width="1.5" stroke-dasharray="4 4"/>`;
        if (rot >= 1) body += dot(X(Math.SQRT2), 150, 6, O, I) + dot(X(-Math.SQRT2), 150, 6, O, I) +
          TB(X(Math.SQRT2) + 6, 130, "√2", 13, O) + TB(X(-Math.SQRT2) - 8, 130, "−√2", 13, O);
      }
      const ab = ease(phase(t, 0.6, 0.76));
      if (ab > 0) {
        body += dot(X(-1.75), 150, 6, A, I);
        const xl = lerp(X(0), X(-1.75), ab);
        body += line(xl, 202, X(0), 202, G, 3) + line(xl, 195, xl, 209, G, 2) + line(X(0), 195, X(0), 209, G, 2);
        body += fade(phase(t, 0.72, 0.8), TB(140, 228, "|−7/4| = 7/4", 14, G) + T(300, 224, "khoảng cách từ −7/4 đến 0", 12, I));
      }
      body += fade(phase(t, 0.84, 0.9), T(210, 252, "Mỗi số thực ứng với đúng một điểm trên trục số; |x| ≥ 0", 12, I));
      const caption = pick(t, [
        [0.2, "Các số hữu tỉ như −1/2, 1/2 có điểm biểu diễn trên trục số, nhưng trục số còn nhiều điểm khác."],
        [0.3, "Vẽ hình vuông cạnh 1: đường chéo dài √2 (vì diện tích hình vuông dựng trên đường chéo bằng 2)."],
        [0.56, "Quay đường chéo quanh 0 xuống trục số: được điểm √2 (vô tỉ); đối xứng qua 0 là −√2."],
        [0.84, "Giá trị tuyệt đối |x| là khoảng cách từ x đến 0: |−7/4| = 7/4."],
        [1.01, "Số hữu tỉ và số vô tỉ hợp thành tập số thực ℝ, lấp đầy trục số. Khoảng cách không âm nên |x| ≥ 0."]
      ]);
      return { body, caption };
    }
  };

  // ---------- g7-v1-c2-review-37: Luyện tập chung ----------
  const review37 = {
    title: "Căn bậc hai, giá trị tuyệt đối và làm tròn",
    duration: 16000,
    frame(t) {
      let body = "";
      [["Căn bậc hai", 8], ["Giá trị tuyệt đối", 144], ["Làm tròn", 280]].forEach(([name, x]) => {
        body += rect(x, 10, 132, 182, W, BL) + TB(x + 66, 30, name, 13, G);
      });
      const p1 = phase(t, 0.04, 0.26), cells = Math.floor(36 * p1 + 0.0001);
      for (let c = 0; c < cells; c++) body += `<rect x="${32 + (c % 6) * 14}" y="${44 + Math.floor(c / 6) * 14}" width="14" height="14" fill="${M}" stroke="${G}" stroke-width="0.8"/>`;
      body += fade(phase(t, 0.24, 0.3), T(74, 150, "6 · 6 = 36", 12) + TB(74, 178, "√36 = 6", 14, G));
      const X2 = v => 210 + 18 * v;
      body += fade(phase(t, 0.28, 0.32), line(152, 100, 268, 100, I, 2) + [-3, 0, 3].map(v => line(X2(v), 94, X2(v), 106, I, 1.5) + T(X2(v), 120, String(v).replace("-", "−"), 11)).join(""));
      const p2 = ease(phase(t, 0.34, 0.5));
      if (p2 > 0) {
        const xl = lerp(X2(0), X2(-2.5), p2);
        body += dot(X2(-2.5), 100, 5, O, I) + line(xl, 78, X2(0), 78, G, 3) + line(xl, 72, xl, 84, G, 2) + line(X2(0), 72, X2(0), 84, G, 2);
        body += fade(phase(t, 0.46, 0.52), T(X2(-1.25), 64, "5/2", 12, G) + TB(210, 154, "|−5/2| = 5/2", 13, G) + T(210, 178, "khoảng cách ≥ 0", 11));
      }
      const X3 = v => 292 + (v - 3.1) * 1080;
      body += fade(phase(t, 0.52, 0.56), line(288, 100, 404, 100, I, 2) +
        [[3.1, "3,1"], [3.15, "3,15"], [3.2, "3,2"]].map(([v, s]) => line(X3(v), 94, X3(v), 106, I, 1.5) + T(X3(v), 120, s, 11)).join(""));
      const p3 = ease(phase(t, 0.58, 0.72));
      if (p3 > 0) {
        const xs = lerp(X3(3.2), X3(3.1623), p3);
        body += dot(xs, 100, 6, O, I) + T(xs, 84, "√10", 12, O);
        body += fade(phase(t, 0.7, 0.76), T(346, 150, "√10 = 3,1622...", 12) + TB(346, 176, "≈ 3,16 > 3,1", 13, G));
      }
      body += fade(phase(t, 0.8, 0.86), TB(210, 224, "√36 − |−5/2| = 6 − 5/2 = 7/2", 15, G));
      body += fade(phase(t, 0.86, 0.92), T(210, 252, "Căn số học và giá trị tuyệt đối luôn không âm", 12, O));
      const caption = pick(t, [
        [0.3, "Xếp 36 ô vuông thành hình vuông: cạnh 6 ô, nên √36 = 6 (lấy số không âm)."],
        [0.54, "|−5/2| là khoảng cách từ −5/2 đến 0 trên trục số, bằng 5/2."],
        [0.78, "Phóng to đoạn từ 3,1 đến 3,2: √10 = 3,1622... làm tròn đến hàng phần trăm là 3,16. Vì 3,1² = 9,61 < 10 nên √10 > 3,1."],
        [1.01, "Ghép lại: √36 − |−5/2| = 6 − 5/2 = 7/2. Số thực gồm hữu tỉ và vô tỉ; làm tròn cho giá trị gần đúng."]
      ]);
      return { body, caption };
    }
  };

  // ---------- g7-v1-c2-review-39: Bài tập cuối chương II ----------
  const review39Cards = [
    { s: "0,25", bin: 0, x: 50, w: 54 },
    { s: "1,41421...", bin: 1, x: 263, w: 86 },
    { s: "0,(4)", bin: 0, x: 110, w: 54 },
    { s: "3,14159...", bin: 1, x: 357, w: 86 },
    { s: "2,1(6)", bin: 0, x: 170, w: 54 }
  ];
  const review39 = {
    title: "Phân loại số thập phân: hữu tỉ hay vô tỉ",
    duration: 16000,
    frame(t) {
      let body = rect(15, 108, 190, 72, M, G) + TB(110, 126, "Số hữu tỉ", 13, G) +
        rect(215, 108, 190, 72, SOFT, O) + TB(310, 126, "Số vô tỉ", 13, O) +
        T(110, 198, "hữu hạn hoặc vô hạn tuần hoàn", 11, G) + T(310, 198, "vô hạn không tuần hoàn", 11, O);
      review39Cards.forEach((c, i) => {
        const s = 0.04 + i * 0.12, a = phase(t, s, s + 0.04), m = ease(phase(t, s + 0.05, s + 0.11));
        if (a <= 0) return;
        const x = lerp(210, c.x, m), y = lerp(62, 156, m);
        body += fade(a, card(x, y, c.w, 30, c.s, 13, W, c.bin ? O : G));
      });
      const f = phase(t, 0.68, 0.74);
      body += fade(f, T(210, 34, "4/9 = 0,444... = 0,(4) ≈ 0,44", 14));
      body += fade(phase(t, 0.76, 0.82), TB(210, 76, "|x| = √16 = 4 ⇒ x = 4 hoặc x = −4", 14, G));
      const nl = phase(t, 0.76, 0.82), ar = ease(phase(t, 0.82, 0.92));
      if (nl > 0) {
        const X = v => 210 + 30 * v;
        let s = line(56, 234, 364, 234, I, 2);
        for (let v = -5; v <= 5; v++) s += line(X(v), 230, X(v), 238, I, 1);
        s += T(X(-4), 252, "−4", 11) + T(X(0), 252, "0", 11) + T(X(4), 252, "4", 11);
        if (ar > 0) {
          s += arrow(X(0), 224, lerp(X(0), X(4), ar), 224, G) + arrow(X(0), 224, lerp(X(0), X(-4), ar), 224, G);
          if (ar >= 1) s += dot(X(4), 234, 6, A, I) + dot(X(-4), 234, 6, A, I) + T(X(2), 216, "4", 11, G) + T(X(-2), 216, "4", 11, G);
        }
        body += fade(nl, s);
      }
      const caption = pick(t, [
        [0.16, "0,25 là số thập phân hữu hạn: 0,25 = 1/4 nên là số hữu tỉ."],
        [0.28, "1,41421... (√2) vô hạn và không có chu kì nên là số vô tỉ."],
        [0.4, "0,(4) = 0,444... vô hạn tuần hoàn, bằng 4/9, nên là số hữu tỉ."],
        [0.52, "3,14159... (số π) vô hạn không tuần hoàn: số vô tỉ."],
        [0.68, "2,1(6) vô hạn tuần hoàn chu kì 6: số hữu tỉ."],
        [0.76, "4/9 = 0,(4); làm tròn đến hàng phần trăm được 0,44."],
        [1.01, "|x| = √16 = 4: hai điểm cách 0 đúng 4 đơn vị là 4 và −4, nên x = 4 hoặc x = −4."]
      ]);
      return { body, caption };
    }
  };

  // ---------- g7-v1-b17: Thu thập và phân loại dữ liệu ----------
  const colorFill = { xanh: "#a9c8e8", "đỏ": "#f0a493", "vàng": "#f6d775" };
  const colorBins = { xanh: 0, "đỏ": 1, "vàng": 2 };
  const survey = ["xanh", "đỏ", "xanh", "vàng", "đỏ", "xanh"];
  const heights = ["148", "153", "−150", "151"];
  const dataLesson = {
    title: "Thu thập, kiểm tra và phân loại dữ liệu",
    duration: 16000,
    frame(t) {
      let body = TB(130, 24, "Dữ liệu không phải số (màu)", 13, G) + TB(338, 24, "Số liệu", 13, O) + T(338, 40, "chiều cao (cm)", 12);
      body += line(258, 12, 258, 232, BL, 1, ` stroke-dasharray="4 4"`);
      const binX = [55, 130, 205], counts = [0, 0, 0];
      binX.forEach(x => { body += rect(x - 32, 98, 64, 112, B, BL); });
      survey.forEach((w, i) => {
        const s = 0.05 + i * 0.07, p = ease(phase(t, s, s + 0.06)), b = colorBins[w];
        const slot = counts[b];
        if (p >= 1) counts[b]++;
        const x = lerp(30 + i * 40, binX[b], p), y = lerp(56, 192 - slot * 26, p);
        body += rect(x - 18, y - 11, 36, 22, colorFill[w], I) + T(x, y + 4, w, 12);
      });
      ["Xanh", "Đỏ", "Vàng"].forEach((n, i) => { body += TB(binX[i], 228, `${n}: ${counts[i]}`, 12, G); });
      heights.forEach((h, i) => {
        const y = 78 + i * 30, bad = h.startsWith("−"), c = phase(t, 0.5 + i * 0.07, 0.55 + i * 0.07);
        body += rect(292, y - 12, 66, 24, c > 0 && bad ? "#fbe0d2" : W, c > 0 && bad ? O : I) + T(325, y + 5, h + " cm", 12);
        body += fade(c, TB(380, y + 5, bad ? "✗" : "✓", 15, bad ? O : G));
      });
      body += fade(phase(t, 0.8, 0.86), T(338, 202, "−150 cm vô lí:", 12, O) + T(338, 220, "chiều cao không âm", 12, O));
      body += fade(phase(t, 0.86, 0.92), T(210, 252, "Thu thập theo mục đích → kiểm tra → phân loại theo tiêu chí", 12, I));
      const caption = pick(t, [
        [0.05, "Mục đích: biết màu yêu thích của các bạn. Ta thu được dữ liệu: xanh, đỏ, xanh, vàng, đỏ, xanh."],
        [0.48, "Phân loại theo tiêu chí màu sắc: mỗi câu trả lời vào đúng một nhóm. Xanh 3, đỏ 2, vàng 1."],
        [0.8, "Dữ liệu chiều cao là số liệu. Kiểm tra từng giá trị: 148, 153, 151 hợp lí."],
        [1.01, "−150 cm không hợp lí vì chiều cao không thể âm, cần kiểm tra lại. Dữ liệu gồm số liệu và dữ liệu không phải số."]
      ]);
      return { body, caption };
    }
  };

  // ---------- g7-v1-b18: Biểu đồ hình quạt tròn ----------
  const sports = [["Bóng đá", 40, G, W], ["Bơi", 30, A, I], ["Cầu lông", 20, BL, I], ["Khác", 10, "#cfe3d6", I]];
  const pieLesson = {
    title: "Biểu đồ hình quạt: các phần cộng lại 100%",
    duration: 15000,
    frame(t) {
      const cx = 120, cy = 135, r = 90;
      const sweep = 360 * ease(phase(t, 0.05, 0.6)), pull = ease(phase(t, 0.7, 0.78));
      let body = T(120, 24, "40 bạn chọn môn thể thao", 13) + `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#f4f6f8" stroke="${BL}" stroke-width="1"/>`;
      let cum = 0, sum = 0;
      sports.forEach(([name, pct, fill, ink], i) => {
        const deg = pct * 3.6, a0 = cum, a1 = Math.min(cum + deg, sweep);
        const isSwim = i === 1;
        const [ox, oy] = isSwim ? polar(0, 0, 10 * pull, cum + deg / 2) : [0, 0];
        if (a1 > a0) body += `<g transform="translate(${r2(ox)} ${r2(oy)})">${sector(cx, cy, r, a0, a1, fill)}</g>`;
        if (sweep >= cum + deg - 0.01) {
          sum += pct;
          const [lx, ly] = polar(cx + ox, cy + oy, r * 0.62, cum + deg / 2);
          body += TB(lx, ly + 5, pct + "%", 12, ink);
        }
        if (sweep > a0) {
          const y = 62 + i * 32;
          body += rect(238, y - 11, 14, 14, fill, I) + T(260, y, `${name}: ${pct}% ↔ góc ${r2(deg)}°`, 12, I, "start");
        }
        cum += deg;
      });
      body += TB(322, 192, sum === 100 ? "Tổng = 100% ✓" : `Tổng = ${sum}%`, 14, sum === 100 ? G : I);
      body += fade(phase(t, 0.78, 0.86), TB(210, 250, "Bơi: 30% · 40 = 12 bạn ; góc quạt 30% · 360° = 108°", 13, O));
      const caption = pick(t, [
        [0.05, "Hình tròn là cả 40 bạn (100%). Mỗi môn thể thao là một phần quạt."],
        [0.6, "Vẽ lần lượt các phần quạt: góc quạt = tỉ lệ × 360°, ví dụ 40% ứng với 144°."],
        [0.7, "Các tỉ lệ 40% + 30% + 20% + 10% cộng lại đúng 100%: các phần quạt lấp kín hình tròn."],
        [1.01, "Nhóm bơi chiếm 30% của 40 bạn, tức 12 bạn; phần quạt của nhóm bơi có góc 108°."]
      ]);
      return { body, caption };
    }
  };

  // ---------- line chart helper ----------
  const lineChart = (t, o) => {
    const { x0, y0, x1, yTop, max, step, xs, vals, labels, start, segStart } = o;
    const Y = v => y0 - (y0 - yTop) * v / max;
    let s = "";
    for (let v = 0; v <= max; v += step) s += line(x0, Y(v), x1, Y(v), "#e6ecef", 1) + T(x0 - 6, Y(v) + 4, String(v), 11, I, "end");
    s += arrow(x0, y0, x0, yTop - 16, I, 1.5) + arrow(x0, y0, x1 + 12, y0, I, 1.5);
    xs.forEach((x, i) => { s += T(x, y0 + 17, labels[i], 11); });
    const pts = vals.map((v, i) => {
      const p = ease(phase(t, start + i * 0.08, start + i * 0.08 + 0.08));
      return [xs[i], lerp(y0, Y(v), p), p];
    });
    for (let i = 0; i < pts.length - 1; i++) {
      const p = phase(t, segStart + i * 0.12, segStart + i * 0.12 + 0.11);
      if (p > 0) s += line(pts[i][0], pts[i][1], lerp(pts[i][0], pts[i + 1][0], p), lerp(pts[i][1], pts[i + 1][1], p), O, 3);
    }
    pts.forEach(([x, y, p], i) => {
      if (p <= 0) return;
      s += line(x, y0, x, y, BL, 1, ` stroke-dasharray="3 3"`) + dot(x, y, 6, G, W);
      if (p >= 1) s += TB(x, y - 11, String(vals[i]), 12, G);
    });
    return { s, Y };
  };

  // ---------- g7-v1-b19: Biểu đồ đoạn thẳng ----------
  const lineLesson = {
    title: "Biểu đồ đoạn thẳng: theo dõi thay đổi theo thời gian",
    duration: 15000,
    frame(t) {
      const { s, Y } = lineChart(t, { x0: 70, y0: 205, x1: 370, yTop: 50, max: 14, step: 2, xs: [140, 230, 320], vals: [8, 12, 10],
        labels: ["Tháng 1", "Tháng 2", "Tháng 3"], start: 0.06, segStart: 0.4 });
      let body = T(70, 22, "Số sách đọc (quyển)", 12, I, "start") + s;
      body += fade(phase(t, 0.68, 0.74), TB(172, (Y(8) + Y(12)) / 2 - 10, "+4", 13, G) + TB(290, (Y(12) + Y(10)) / 2 - 12, "−2", 13, O));
      const f = phase(t, 0.8, 0.86);
      body += fade(f, `<circle cx="230" cy="${r2(Y(12))}" r="11" fill="none" stroke="${O}" stroke-width="2"/>` + TB(405, 22, "Nhiều nhất: tháng 2", 13, O, "end"));
      body += fade(phase(t, 0.86, 0.92), T(210, 250, "Mỗi điểm = (thời gian; giá trị), nối các điểm liên tiếp theo thứ tự", 12, I));
      const caption = pick(t, [
        [0.36, "Mỗi tháng là một điểm: hoành độ là tháng, độ cao là số sách (8, 12, 10 quyển)."],
        [0.66, "Nối các điểm liên tiếp theo thứ tự thời gian bằng đoạn thẳng."],
        [0.8, "Đoạn đi lên là tăng (+4 quyển từ tháng 1 đến tháng 2), đoạn đi xuống là giảm (−2 quyển)."],
        [1.01, "Điểm cao nhất ở tháng 2 (12 quyển). Biểu đồ đoạn thẳng cho thấy số liệu thay đổi theo thời gian."]
      ]);
      return { body, caption };
    }
  };

  // ---------- g7-v1-c5-review-106: Luyện tập chung ----------
  const review106 = {
    title: "Biểu đồ quạt và biểu đồ đoạn thẳng",
    duration: 16000,
    frame(t) {
      const cx = 100, cy = 115, r = 68, sw = 144 * ease(phase(t, 0.08, 0.36));
      let body = TB(100, 24, "Cơ cấu: 50 bạn", 13, G) + TB(320, 24, "Cây trồng theo tuần", 13, O);
      body += line(200, 12, 200, 248, BL, 1, ` stroke-dasharray="4 4"`);
      body += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#e8eef3" stroke="${BL}" stroke-width="1.5"/>` + sector(cx, cy, r, 0, sw, G);
      if (sw >= 144) {
        const [lx, ly] = polar(cx, cy, r * 0.6, 72), [kx, ky] = polar(cx, cy, r * 0.55, 252);
        body += TB(lx, ly + 5, "40%", 12, W) + T(kx, ky + 5, "khác 60%", 11);
      }
      body += fade(phase(t, 0.36, 0.42), T(100, 208, "Bóng đá: 20/50 = 40%", 13) + TB(100, 238, "40% · 360° = 144°", 13, O));
      const { s } = lineChart(t, { x0: 240, y0: 185, x1: 390, yTop: 60, max: 20, step: 5, xs: [272, 324, 376], vals: [10, 16, 13],
        labels: ["Tuần 1", "Tuần 2", "Tuần 3"], start: 0.44, segStart: 0.66 });
      body += s;
      body += fade(phase(t, 0.88, 0.94), T(320, 46, "tăng rồi giảm", 12, O) + TB(320, 238, "Tổng: 10 + 16 + 13 = 39 cây", 12, G));
      const caption = pick(t, [
        [0.42, "Biểu đồ quạt thể hiện cơ cấu: 20 trong 50 bạn thích bóng đá, chiếm 40% hình tròn, góc 144°."],
        [0.66, "Biểu đồ đoạn thẳng thể hiện thay đổi theo thời gian: số cây tuần 1, 2, 3 là 10, 16, 13."],
        [0.88, "Nối các điểm theo thứ tự tuần: tăng từ 10 lên 16 rồi giảm còn 13."],
        [1.01, "Quạt cho biết phần trong tổng thể, đoạn thẳng cho biết xu hướng. Tổng số cây: 39; hai biểu đồ dùng cùng đơn vị nhất quán."]
      ]);
      return { body, caption };
    }
  };

  // ---------- g7-v1-c5-review-108: Bài tập cuối chương V ----------
  const activities = [["Đọc", 12, 40, G], ["Vẽ", 9, 30, A], ["Thể thao", 9, 30, BL]];
  const review108 = {
    title: "Kiểm tra dữ liệu → bảng → biểu đồ",
    duration: 17000,
    frame(t) {
      let body = "";
      const cols = [15, 95, 150, 215];
      const header = ["Hoạt động", "Số bạn", "Tỉ lệ"];
      header.forEach((h, i) => { body += rect(cols[i], 30, cols[i + 1] - cols[i], 24, B, BL).replace('rx="6"', 'rx="0"') + TB((cols[i] + cols[i + 1]) / 2, 47, h, 12); });
      const rows = [...activities, ["Tổng", 30, 100, I]];
      rows.forEach((row, j) => {
        const y = 54 + j * 24;
        for (let i = 0; i < 3; i++) body += rect(cols[i], y, cols[i + 1] - cols[i], 24, j === 3 ? SOFT : W, BL).replace('rx="6"', 'rx="0"');
        body += T(55, y + 17, row[0], 12, I);
        body += fade(phase(t, 0.04 + j * 0.06, 0.08 + j * 0.06), T(122, y + 17, String(row[1]), 12, j === 3 ? G : I));
        body += fade(phase(t, 0.32 + j * 0.06, 0.36 + j * 0.06), T(182, y + 17, row[2] + "%", 12, j === 3 ? G : I));
      });
      body += fade(phase(t, 0.24, 0.3), TB(115, 172, "12 + 9 + 9 = 30 ✓", 13, G));
      const cx = 320, cy = 96, r = 64, sweep = 360 * ease(phase(t, 0.56, 0.76));
      body += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#f4f6f8" stroke="${BL}" stroke-width="1"/>`;
      let cum = 0;
      activities.forEach(([name, , pct, fill]) => {
        const deg = pct * 3.6;
        body += sector(cx, cy, r, cum, Math.min(cum + deg, sweep), fill);
        if (sweep >= cum + deg - 0.01) {
          const [lx, ly] = polar(cx, cy, r * 0.6, cum + deg / 2);
          body += T(lx, ly - 2, name, 11, fill === G ? W : I) + TB(lx, ly + 12, pct + "%", 11, fill === G ? W : I);
        }
        cum += deg;
      });
      body += fade(phase(t, 0.76, 0.8), TB(320, 182, "40% + 30% + 30% = 100%", 12, G));
      const lc = phase(t, 0.82, 0.86);
      if (lc > 0) {
        const xs = [190, 270, 350], vals = [4, 0, 6], Y = v => 236 - v * 5;
        let s = T(20, 222, "Lượng mưa (mm):", 12, I, "start") + line(160, 236, 380, 236, I, 1.5);
        xs.forEach((x, i) => { s += T(x, 252, `ngày ${i + 1}`, 11); });
        for (let i = 0; i < 2; i++) {
          const p = phase(t, 0.86 + i * 0.05, 0.9 + i * 0.05);
          if (p > 0) s += line(xs[i], Y(vals[i]), lerp(xs[i], xs[i + 1], p), lerp(Y(vals[i]), Y(vals[i + 1]), p), O, 2.5);
        }
        xs.forEach((x, i) => { s += dot(x, Y(vals[i]), 5, G, W) + T(x, Y(vals[i]) - 9, String(vals[i]), 11, G); });
        body += fade(lc, s);
      }
      const caption = pick(t, [
        [0.3, "Kiểm tra dữ liệu trước: 30 bạn, mỗi bạn chọn một hoạt động; 12 + 9 + 9 = 30 khớp với tổng."],
        [0.56, "Lập tỉ lệ: 12/30 = 40%, 9/30 = 30%, 9/30 = 30%."],
        [0.82, "Vẽ biểu đồ quạt: các tỉ lệ cộng lại đúng 100%, góc quạt 144°, 108°, 108°."],
        [1.01, "Với dữ liệu theo thời gian (mưa ngày 1, 2, 3: 4; 0; 6 mm), nối các điểm theo đúng thứ tự ngày. 0 mm vẫn là dữ liệu, không phải thiếu."]
      ]);
      return { body, caption };
    }
  };

  // ---------- g7-v1-activities-activity-115: Dân số và cơ cấu dân số ----------
  const groups = [["Dưới 15 tuổi", 10, 25, A], ["15 – 64 tuổi", 26, 65, G], ["Từ 65 tuổi", 4, 10, BL]];
  const person = (x, y, fill) =>
    `<circle cx="${x}" cy="${y}" r="4.5" fill="${fill}"/><path d="M${x - 6} ${y + 20} L${x - 6} ${y + 11} Q${x} ${y + 4} ${x + 6} ${y + 11} L${x + 6} ${y + 20} Z" fill="${fill}"/>`;
  const population = {
    title: "Cơ cấu dân số theo nhóm tuổi",
    duration: 16000,
    frame(t) {
      let body = T(210, 22, "Dân số giả định 40 nghìn người – mỗi hình = 1 nghìn người", 12);
      const colored = Math.floor(40 * phase(t, 0.08, 0.6) + 0.0001);
      const groupOf = k => k < 10 ? 0 : k < 36 ? 1 : 2;
      for (let k = 0; k < 40; k++) {
        const x = 30 + (k % 10) * 24, y = 42 + Math.floor(k / 10) * 34;
        body += person(x, y, k < colored ? groups[groupOf(k)][3] : "#d5dde2");
      }
      let start = 0;
      groups.forEach(([name, count, pct, fill], i) => {
        const s = i === 0 ? 0 : i === 1 ? 10 : 36;
        const prog = Math.max(0, Math.min(count, colored - s)), y = 60 + i * 40;
        if (prog > 0) {
          body += rect(268, y - 11, 14, 14, fill, I) + TB(290, y, name, 12, I, "start") +
            T(290, y + 17, `${prog} nghìn · ${Math.round(prog / 40 * 100)}%`, 12, i === 1 ? G : O, "start");
        }
        const w = 360 * prog / 40;
        body += rect(30 + 360 * start / 100, 182, w, 26, fill, W).replace('rx="6"', 'rx="0"');
        if (prog === count) body += TB(30 + 360 * (start + pct / 2) / 100, 200, pct + "%", 12, i === 1 ? W : I);
        start += pct;
      });
      body += `<rect x="30" y="182" width="360" height="26" fill="none" stroke="${I}" stroke-width="1.5"/>`;
      body += fade(phase(t, 0.68, 0.76), TB(210, 234, "25% + 65% + 10% = 100%", 14, G));
      body += fade(phase(t, 0.8, 0.88), T(210, 254, "Nhóm dưới 15 tuổi: 25% · 40 = 10 nghìn người", 13, O));
      const caption = pick(t, [
        [0.08, "40 hình người tượng trưng cho 40 nghìn dân. Ta chia họ theo tiêu chí độ tuổi."],
        [0.6, "Tô màu từng nhóm tuổi: mỗi người thuộc đúng một nhóm, không nhóm nào trùng nhau."],
        [0.8, "Thanh 100% cho thấy cơ cấu: 25% + 65% + 10% = 100%, các nhóm cộng đủ tổng thể."],
        [1.01, "Cơ cấu dân số là tỉ lệ các nhóm trong tổng dân số. Nhóm dưới 15 tuổi: 25% · 40 nghìn = 10 nghìn người."]
      ]);
      return { body, caption };
    }
  };

  window.GeometryDefinitions.register(7, {
    "g7-v1-b1": rationalSet,
    "g7-v1-b2": operations,
    "g7-v1-c1-review-14": review14,
    "g7-v1-b3": powers,
    "g7-v1-b4": transpose,
    "g7-v1-c1-review-23": review23,
    "g7-v1-c1-review-25": review25,
    "g7-v1-b5": repeating,
    "g7-v1-b6": sqrtLesson,
    "g7-v1-b7": realNumbers,
    "g7-v1-c2-review-37": review37,
    "g7-v1-c2-review-39": review39,
    "g7-v1-b17": dataLesson,
    "g7-v1-b18": pieLesson,
    "g7-v1-b19": lineLesson,
    "g7-v1-c5-review-106": review106,
    "g7-v1-c5-review-108": review108,
    "g7-v1-activities-activity-115": population
  });
})();
