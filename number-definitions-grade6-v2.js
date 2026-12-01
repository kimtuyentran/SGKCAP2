(() => {
  "use strict";

  // Animated definitions for grade 6, volume 2 (fractions, decimals, midpoint, statistics, probability).
  const G = "#16766a", O = "#94520f", I = "#213c44", M = "#dceee3", B = "#e3edf7", A = "#e4ac62", BL = "#829ebe", W = "#ffffff", R = "#c8553d";
  const lerp = (a, b, t) => a + (b - a) * t;
  const phase = (t, start, end) => Math.max(0, Math.min(1, (t - start) / (end - start)));
  const ease = t => t * t * (3 - 2 * t);
  const ph = (t, a, b) => ease(phase(t, a, b));
  const n2 = v => Math.round(v * 100) / 100;
  const T = (x, y, value, size = 14, color = I, anchor = "middle") => window.MathFormat.svgText(n2(x), n2(y), value, size, color, anchor);
  const TB = (...args) => `<g font-weight="bold">${T(...args)}</g>`;
  const rect = (x, y, w, h, fill = "none", stroke = I, rx = 0, sw = 1.5, extra = "") =>
    `<rect x="${n2(x)}" y="${n2(y)}" width="${n2(Math.max(0, w))}" height="${n2(Math.max(0, h))}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${extra}/>`;
  const line = (x1, y1, x2, y2, color = I, w = 2, dash = "") =>
    `<line x1="${n2(x1)}" y1="${n2(y1)}" x2="${n2(x2)}" y2="${n2(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const circ = (x, y, r, fill = W, stroke = I, sw = 1.5) =>
    `<circle cx="${n2(x)}" cy="${n2(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
  const fade = (op, s) => op <= 0 ? "" : op >= 1 ? s : `<g opacity="${n2(op)}">${s}</g>`;
  const dec = (v, d = 1) => v.toFixed(d).replace(".", ",");
  const money = v => String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  const pick = (t, list) => {
    const hit = list.find(([until]) => t < until) || list[list.length - 1];
    return typeof hit[1] === "function" ? hit[1]() : hit[1];
  };
  const box = (op, lines, y = 212, h = 40, size = 13) => fade(op, rect(24, y, 372, h, "#fff7e8", O, 10) +
    (lines.length === 1 ? T(210, y + h / 2 + 5, lines[0], size) :
      lines.map((s, i) => T(210, y + h / 2 + 4 + (i - (lines.length - 1) / 2) * (size + (lines.some(l => l.includes("/")) ? 11 : 6)), s, size)).join("")));
  const bar = (x, y, w, h, n, filled, fill = G, base = W) => {
    const cw = w / n;
    let s = rect(x, y, w, h, base, "none");
    if (filled > 0) s += rect(x, y, cw * Math.min(n, filled), h, fill, "none");
    for (let i = 1; i < n; i++) s += line(x + i * cw, y, x + i * cw, y + h, I, 1);
    return s + rect(x, y, w, h, "none", I);
  };
  const pol = (cx, cy, r, deg) => [cx + r * Math.sin(deg * Math.PI / 180), cy - r * Math.cos(deg * Math.PI / 180)];
  const wedge = (cx, cy, r, a0, a1, fill) => {
    const [x0, y0] = pol(cx, cy, r, a0), [x1, y1] = pol(cx, cy, r, a1);
    return `<path d="M${cx} ${cy} L${n2(x0)} ${n2(y0)} A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${n2(x1)} ${n2(y1)} Z" fill="${fill}" stroke="${I}" stroke-width="1"/>`;
  };
  const brace = (x1, x2, y, up = true, color = I) => {
    const d = up ? 6 : -6;
    return line(x1, y + d, x1, y, color, 1.5) + line(x1, y, x2, y, color, 1.5) + line(x2, y, x2, y + d, color, 1.5);
  };
  const mk = (title, duration, frame) => ({ title, duration, printProgress: 1, frame });

  // ---------- Chương VI: Phân số ----------
  const b23 = mk("Phân số âm và hai phân số bằng nhau", 15000, t => {
    const x0 = 50, x1 = 370, y = 120, X = v => x1 + v * (x1 - x0);
    let s = T(210, 30, "Phân số a/b là thương a : b, với b ≠ 0", 14);
    s += line(x0 - 15, y, x1 + 15, y, I, 2);
    for (let i = 0; i <= 9; i++) s += line(X(-i / 9), y - 6, X(-i / 9), y + 6, BL, 2);
    s += T(x0, y + 28, "−1", 13) + T(x1, y + 28, "0", 13);
    const steps = 6 * ph(t, 0.08, 0.42), done = Math.floor(steps + 1e-9);
    for (let i = 0; i < done; i++) {
      const a = X(-i / 9), b = X(-(i + 1) / 9);
      s += `<path d="M${n2(a)} ${y - 3} Q${n2((a + b) / 2)} ${y - 24} ${n2(b)} ${y - 3}" fill="none" stroke="${O}" stroke-width="2"/>`;
    }
    const third = ph(t, 0.45, 0.55);
    s += fade(third, [1, 2].map(k => line(X(-k / 3), y - 14, X(-k / 3), y + 14, G, 3) + T(X(-k / 3), y + 36, `−${k}/3`, 13, G)).join(""));
    const pos = X(-steps / 9);
    if (third > 0.5) s += circ(pos, y, 11, "none", G, 3);
    s += circ(pos, y, 6, O, I);
    s += fade(phase(t, 0.4, 0.44), T(X(-6 / 9), y - 42, "(−6)/9", 14, O));
    s += fade(ph(t, 0.58, 0.66), TB(210, 186, "(−6)/9 = (−2)/3", 16, G));
    s += box(ph(t, 0.7, 0.8), ["(−6) × 3 = −18   và   9 × (−2) = −18", "Tích chéo bằng nhau: a × d = b × c"], 206, 48);
    const caption = pick(t, [
      [0.08, "Phân số (−6)/9 là thương (−6) : 9. Chia đoạn từ −1 đến 0 thành 9 phần bằng nhau, mỗi phần là 1/9."],
      [0.44, () => `Từ 0 đi sang trái từng bước 1/9 (số âm nằm bên trái 0). Đã đi ${done} bước: điểm ${done ? `(−${done})/9` : "0"}.`],
      [0.68, "Chia đoạn đó thành 3 phần bằng nhau: điểm (−2)/3 trùng đúng điểm (−6)/9, nên hai phân số bằng nhau."],
      [1, "Kiểm tra bằng tích chéo: (−6) × 3 = 9 × (−2) = −18, các mẫu 9 và 3 khác 0. Vậy (−6)/9 = (−2)/3."]
    ]);
    return { body: s, caption };
  });

  const b24 = mk("So sánh phân số cùng mẫu và hỗn số dương", 16000, t => {
    let s = "";
    const a = 1 - ph(t, 0.38, 0.42);
    if (a > 0) {
      let p = T(210, 30, "Hai phân số cùng mẫu dương 7", 14);
      p += T(85, 77, "2/7", 17, G) + bar(130, 55, 240, 30, 7, 2 * ph(t, 0.04, 0.14), G);
      p += T(85, 127, "5/7", 17, O) + bar(130, 105, 240, 30, 7, 5 * ph(t, 0.14, 0.26), A);
      p += fade(ph(t, 0.27, 0.31), TB(210, 178, "Cùng mẫu 7: 2 < 5 nên 2/7 < 5/7", 15, G));
      p += fade(ph(t, 0.31, 0.35), T(210, 214, "Tương tự: −5 < −2 nên −5/7 < −2/7", 14));
      s += fade(a, p);
    }
    const b = ph(t, 0.42, 0.46);
    if (b > 0) {
      const k = Math.floor(19 * ph(t, 0.46, 0.74) + 1e-9);
      let p = T(210, 34, "19/6: lấy 19 phần, mỗi phần là 1/6 cái bánh", 14);
      [65, 160, 255, 350].forEach((cx, i) => {
        const f = Math.max(0, Math.min(6, k - 6 * i));
        for (let j = 0; j < 6; j++) p += wedge(cx, 105, 34, j * 60, (j + 1) * 60, j < f ? (i < 3 ? G : A) : W);
        p += T(cx, 165, `${f}/6`, 14, f === 6 ? G : f ? O : I);
      });
      p += fade(ph(t, 0.76, 0.82), TB(210, 200, "19/6 = 3 + 1/6 = 3 1/6", 16, G));
      p += box(ph(t, 0.84, 0.9), ["Hỗn số dương n a/b = n + a/b, với n > 0 và 0 < a < b"], 216, 36);
      s += fade(b, p);
    }
    const caption = pick(t, [
      [0.27, "Hai phân số có cùng mẫu dương 7: mỗi thanh chia 7 phần bằng nhau. Tô 2 phần và 5 phần."],
      [0.4, "Cùng mẫu dương thì phân số nào có tử lớn hơn sẽ lớn hơn: 2/7 < 5/7 và −5/7 < −2/7."],
      [0.75, () => `Hỗn số: tô lần lượt 19 phần sáu. Đã tô ${Math.floor(19 * ph(t, 0.46, 0.74) + 1e-9)} phần; mỗi 6 phần tạo thành 1 cái bánh nguyên.`],
      [1, "19/6 gồm 3 cái bánh nguyên và 1/6 cái bánh: 19/6 = 3 + 1/6, viết gọn là hỗn số 3 1/6 (phần phân số 1/6 có 0 < 1 < 6)."]
    ]);
    return { body: s, caption };
  });

  const c6r1 = mk("Quy đồng để so sánh và sắp xếp phân số", 15000, t => {
    const data = [["2/3", "8/12", 2 / 3], ["−3/4", "−9/12", -3 / 4], ["−1/2", "−6/12", -1 / 2]];
    const X = v => 210 + v * 160, y = 172;
    let s = "";
    data.forEach(([f, g], i) => {
      const cx = 90 + i * 120;
      s += rect(cx - 42, 28, 84, 58, W, G, 10) + T(cx, 63, f, 20);
      s += fade(ph(t, 0.18 + i * 0.07, 0.25 + i * 0.07), T(cx, 118, `= ${g}`, 16, O));
    });
    s += line(35, y, 385, y, I, 2);
    for (let k = -12; k <= 12; k++) s += line(X(k / 12), y - (k % 6 ? 3 : 7), X(k / 12), y + (k % 6 ? 3 : 7), k % 6 ? BL : I, k % 6 ? 1 : 2);
    s += T(X(-1), y + 22, "−1", 12) + T(X(0), y + 22, "0", 12) + T(X(1), y + 22, "1", 12);
    [1, 2, 0].forEach((i, order) => {
      const p = ph(t, 0.48 + order * 0.07, 0.58 + order * 0.07);
      if (p <= 0) return;
      const [f, , v] = data[i];
      const x = lerp(90 + i * 120, X(v), p), yy = lerp(96, y, p);
      s += circ(x, yy, 6, p >= 1 ? G : O, I) + T(x, yy - 18, f, 13, p >= 1 ? G : O);
    });
    s += box(ph(t, 0.8, 0.88), ["−3/4 < −1/2 < 2/3   vì   −9 < −6 < 8 (cùng mẫu 12)"], 210, 42, 14);
    const caption = pick(t, [
      [0.18, "Ba phân số có mẫu khác nhau nên chưa so sánh trực tiếp được. Mẫu chung nhỏ nhất của 3, 4, 2 là 12."],
      [0.45, "Quy đồng: nhân cả tử và mẫu với cùng một số khác 0 để được phân số bằng nó có mẫu 12."],
      [0.8, "Đặt các phân số lên trục số: phân số càng nhỏ càng nằm bên trái."],
      [1, "Cùng mẫu dương 12, tử nhỏ hơn thì phân số nhỏ hơn: −9 < −6 < 8, nên −3/4 < −1/2 < 2/3."]
    ]);
    return { body: s, caption };
  });

  const b25 = mk("Cộng, trừ phân số bằng mẫu chung", 15000, t => {
    let s = "";
    const split = ph(t, 0.22, 0.4), move = ph(t, 0.48, 0.66), sub = ph(t, 0.76, 0.86);
    s += fade(1 - split, T(70, 62, "1/4", 17, G)) + fade(split, T(70, 62, "3/12", 17, G));
    s += fade(1 - split, T(70, 107, "1/6", 17, O)) + fade(split, T(70, 107, "2/12", 17, O));
    s += bar(110, 40, 240, 28, 4, 1, move > 0 ? M : G) + fade(split, Array.from({ length: 11 }, (_, i) => line(110 + (i + 1) * 20, 40, 110 + (i + 1) * 20, 68, BL, 1)).join(""));
    s += bar(110, 85, 240, 28, 6, 1, move > 0 ? "#f3dcc0" : A) + fade(split, Array.from({ length: 11 }, (_, i) => line(110 + (i + 1) * 20, 85, 110 + (i + 1) * 20, 113, BL, 1)).join(""));
    s += bar(110, 140, 240, 28, 12, 0);
    if (move > 0) {
      s += rect(110, lerp(40, 140, move), 60, 28, G, I);
      s += rect(lerp(110, 170, move), lerp(85, 140, move), 40, 28, A, I, 0, 1.5, sub > 0 ? ` opacity="${n2(1 - 0.8 * sub)}"` : "");
      s += fade(ph(t, 0.64, 0.68), fade(1 - sub, T(70, 162, "5/12", 17, I)) + fade(sub, T(70, 162, "3/12", 17, G)));
    }
    s += fade(ph(t, 0.66, 0.72), T(210, 196, "1/4 + 1/6 = 3/12 + 2/12 = 5/12", 15, G));
    s += box(sub, ["5/12 − 1/6 = 5/12 + (−2/12) = 3/12 = 1/4"], 214, 38, 14);
    const caption = pick(t, [
      [0.22, "Muốn gộp 1/4 và 1/6 thì các phần phải cùng kích thước, nhưng hai thanh đang được chia khác nhau."],
      [0.45, "Quy đồng về mẫu chung 12: 1/4 = 3/12 và 1/6 = 2/12. Bây giờ mọi phần đều là 1/12."],
      [0.74, "Cùng mẫu thì cộng các tử và giữ nguyên mẫu: 3/12 + 2/12 = 5/12."],
      [1, "Trừ một phân số là cộng với số đối của nó: bớt 2/12 nghĩa là cộng (−2/12), còn 3/12 = 1/4."]
    ]);
    return { body: s, caption };
  });

  const b26 = mk("Nhân và chia phân số", 16000, t => {
    let s = "";
    const pa = 1 - ph(t, 0.48, 0.52), pb = ph(t, 0.52, 0.56);
    if (pa > 0) {
      const pc = ph(t, 0.04, 0.16), pr = ph(t, 0.18, 0.3), hi = ph(t, 0.32, 0.38);
      let p = rect(130, 40, 160, 120, W, "none");
      p += rect(130, 40, 120 * pc, 120, BL, "none", 0, 0, ' opacity="0.55"');
      p += rect(130, 40, 160, 80 * pr, G, "none", 0, 0, ' opacity="0.4"');
      for (let i = 1; i < 4; i++) p += line(130 + i * 40, 40, 130 + i * 40, 160, I, 1);
      for (let j = 1; j < 3; j++) p += line(130, 40 + j * 40, 290, 40 + j * 40, I, 1);
      p += rect(130, 40, 160, 120, "none", I);
      p += fade(pc, T(190, 30, "3/4", 14, BL));
      p += fade(pr, T(108, 86, "2/3", 14, G));
      p += fade(hi, rect(130, 40, 120, 80, "none", O, 0, 3) + T(352, 96, "6 ô", 15, O) + T(352, 116, "trong 12 ô", 12));
      p += fade(ph(t, 0.38, 0.44), TB(210, 198, "2/3 × 3/4 = (2 × 3)/(3 × 4) = 6/12 = 1/2", 15, G));
      s += fade(pa, p);
    }
    if (pb > 0) {
      let p = T(210, 28, "3/4 chứa bao nhiêu phần 1/8?", 15);
      p += bar(50, 94, 320, 40, 8, 6, M);
      p += brace(50, 290, 82) + T(170, 72, "3/4", 14, G);
      for (let i = 0; i < 6; i++) {
        const q = ph(t, 0.58 + i * 0.035, 0.6 + i * 0.035);
        p += fade(q, rect(50 + i * 40 + 3, 97, 34, 34, "none", O, 4, 2) + TB(70 + i * 40, 120, String(i + 1), 15, O));
      }
      p += fade(ph(t, 0.8, 0.84), T(210, 166, "Có 6 phần 1/8 trong 3/4", 14));
      p += box(ph(t, 0.84, 0.9), ["3/4 ÷ 1/8 = 3/4 × 8/1 = 24/4 = 6"], 196, 48, 15);
      s += fade(pb, p);
    }
    const caption = pick(t, [
      [0.18, "Nhân 2/3 × 3/4: trước hết tô 3/4 hình chữ nhật (3 trong 4 cột)."],
      [0.32, "Lấy 2/3 của phần đó: tô 2 trong 3 hàng. Phần chồng lên nhau là 2/3 của 3/4."],
      [0.5, "Phần chung có 2 × 3 = 6 ô trong 3 × 4 = 12 ô: nhân tử với tử, mẫu với mẫu (các mẫu khác 0)."],
      [0.82, "Chia 3/4 cho 1/8 là hỏi: trong 3/4 thanh có bao nhiêu phần 1/8? Đếm từng phần một."],
      [1, "Có 6 phần. Chia cho phân số khác 0 là nhân với nghịch đảo của nó (đổi chỗ tử và mẫu): 1/8 → 8/1."]
    ]);
    return { body: s, caption };
  });

  const b27 = mk("Tìm phân số của một số và tìm một số", 16000, t => {
    let s = "";
    const pa = 1 - ph(t, 0.46, 0.5), pb = ph(t, 0.5, 0.54);
    if (pa > 0) {
      let p = T(210, 24, "Bài toán 1: tìm 3/5 của 40 cây", 14);
      p += brace(60, 360, 58) + T(210, 52, "40 cây", 13);
      p += bar(60, 70, 300, 36, 5, 3 * ph(t, 0.2, 0.3), M);
      for (let i = 0; i < 5; i++) p += fade(ph(t, 0.08 + i * 0.02, 0.1 + i * 0.02), T(90 + i * 60, 93, "8", 14, O));
      p += fade(ph(t, 0.3, 0.34), brace(60, 240, 116, false, G) + T(150, 134, "3 phần = 24 cây", 13, G));
      p += fade(ph(t, 0.34, 0.4), TB(210, 172, "3/5 của 40 = 40 × 3/5 = 24", 16, G));
      s += fade(pa, p);
    }
    if (pb > 0) {
      let p = T(210, 24, "Bài toán 2: 2/3 của một số là 18. Tìm số đó.", 14);
      p += fade(ph(t, 0.72, 0.78), brace(60, 360, 58) + T(210, 52, "Số cần tìm = 27", 13, G));
      p += bar(60, 70, 300, 36, 3, 2, M);
      p += brace(60, 260, 116, false, O) + T(160, 134, "2 phần = 18", 13, O);
      for (let i = 0; i < 3; i++) p += fade(ph(t, 0.6 + i * 0.03, 0.62 + i * 0.03), T(110 + i * 100, 93, "9", 14, O));
      p += fade(ph(t, 0.62, 0.68), T(320, 134, "1 phần = 18 : 2 = 9", 12));
      p += fade(ph(t, 0.74, 0.8), TB(210, 170, "Số đó = 18 ÷ 2/3 = 18 × 3/2 = 27", 15, G));
      p += box(ph(t, 0.82, 0.9), ["m/n của A là A × m/n;  nếu m/n của A là B thì A = B ÷ m/n"], 200, 48, 13);
      s += fade(pb, p);
    }
    const caption = pick(t, [
      [0.2, "Biết cả lượng 40 cây. Chia 40 thành 5 phần bằng nhau, mỗi phần 40 : 5 = 8 cây."],
      [0.46, "Lấy 3 phần: 3 × 8 = 24 cây. Tìm m/n của A ta tính A × m/n."],
      [0.72, "Bây giờ chỉ biết một phần: 2/3 của số đó là 18. Hai phần ứng với 18 nên một phần là 9."],
      [1, "Cả số gồm 3 phần: 3 × 9 = 27. Biết m/n của A bằng B (m/n ≠ 0) thì A = B ÷ m/n."]
    ]);
    return { body: s, caption };
  });

  const c6r2 = mk("Thứ tự phép tính và phần còn lại", 15000, t => {
    let s = T(210, 40, "1/2 + 1/3 × 3/4", 19);
    s += fade(ph(t, 0.08, 0.18), T(210, 84, "Nhân trước: 1/3 × 3/4 = 3/12 = 1/4", 15, O));
    s += fade(ph(t, 0.26, 0.36), TB(210, 126, "Cộng sau: 1/2 + 1/4 = 2/4 + 1/4 = 3/4", 15, G));
    s += bar(60, 148, 300, 32, 4, 3 * ph(t, 0.46, 0.58), M);
    const rest = ph(t, 0.62, 0.72);
    s += fade(rest, rect(285, 148, 75, 32, A, I));
    s += fade(ph(t, 0.56, 0.6), T(172, 204, "đã dùng r = 3/4", 13, G));
    s += fade(rest, T(322, 204, "còn 1 − r = 1/4", 13, O));
    s += box(ph(t, 0.78, 0.86), ["Thứ tự: ngoặc → nhân, chia → cộng, trừ.  Phần còn lại: 1 − r"], 218, 34, 13);
    const caption = pick(t, [
      [0.08, "Biểu thức có cả cộng và nhân, không có ngoặc. Phải làm phép nào trước?"],
      [0.26, "Nhân, chia làm trước cộng, trừ: 1/3 × 3/4 = 1/4."],
      [0.44, "Sau đó cộng: 1/2 + 1/4 = 3/4."],
      [0.62, "Coi 3/4 là tỉ lệ r của cả thanh đã dùng (0 ≤ r ≤ 1): tô 3 trong 4 phần."],
      [1, "Phần còn lại chiếm 1 − r = 1 − 3/4 = 1/4 của toàn bộ thanh."]
    ]);
    return { body: s, caption };
  });

  const c6end = mk("Cộng tỉ lệ trên cùng một toàn bộ", 15000, t => {
    let s = rect(52, 22, 14, 14, G, I) + T(72, 34, "Bóng đá: 1/3 lớp", 13, I, "start");
    s += rect(242, 22, 14, 14, A, I) + T(262, 34, "Cầu lông: 1/4 lớp", 13, I, "start");
    for (let i = 0; i < 24; i++) {
      const x = 70 + (i % 8) * 40, y = 70 + Math.floor(i / 8) * 35;
      let fill = W;
      if (i < 8 && ph(t, 0.08 + i * 0.025, 0.1 + i * 0.025) >= 1) fill = G;
      if (i >= 8 && i < 14 && ph(t, 0.32 + (i - 8) * 0.025, 0.34 + (i - 8) * 0.025) >= 1) fill = A;
      s += circ(x, y, 11, fill, I);
    }
    s += fade(ph(t, 0.5, 0.56), T(210, 180, "1/3 của 24 = 8 bạn;   1/4 của 24 = 6 bạn", 14));
    s += fade(ph(t, 0.6, 0.68), TB(210, 210, "1/3 + 1/4 = 4/12 + 3/12 = 7/12 → 14 bạn", 15, G));
    s += box(ph(t, 0.78, 0.86), ["Chỉ cộng các tỉ lệ cùng tính trên một toàn bộ (lớp 24 bạn)"], 224, 30, 12);
    const caption = pick(t, [
      [0.08, "Lớp có 24 bạn, mỗi bạn chọn đúng một môn. Hai tỉ lệ 1/3 và 1/4 đều tính trên cùng lớp này."],
      [0.32, "1/3 lớp chọn bóng đá: 24 × 1/3 = 8 bạn."],
      [0.5, "1/4 lớp chọn cầu lông: 24 × 1/4 = 6 bạn."],
      [0.76, "Cộng hai phân số khác mẫu cần quy đồng: 1/3 + 1/4 = 7/12, đúng bằng 14 trên 24 bạn."],
      [1, "Hai tỉ lệ cùng một toàn bộ mới được cộng trực tiếp. 1/3 lớp A và 1/4 lớp B thì không cộng như vậy."]
    ]);
    return { body: s, caption };
  });

  // ---------- Chương VII: Số thập phân ----------
  const b28 = mk("Số thập phân và các hàng", 15000, t => {
    const cols = [80, 170, 260, 350], heads = ["Đơn vị", "Phần mười", "Phần trăm", "Phần nghìn"], vals = ["1", "1/10", "1/100", "1/1000"];
    let s = "";
    cols.forEach((x, i) => {
      s += rect(x - 45, 30, 90, 26, M, G) + T(x, 48, heads[i], 12, G);
      s += rect(x - 45, 56, 90, 54, W, G) + rect(x - 45, 110, 90, 34, B, G) + T(x, 133, vals[i], 12, BL);
    });
    ["2", "3", "5"].forEach((d, i) => {
      const p = ph(t, 0.05 + i * 0.1, 0.13 + i * 0.1);
      if (p > 0) s += TB(cols[i], lerp(10, 95, p), d, 28, [I, G, O][i]);
    });
    s += fade(ph(t, 0.05, 0.12), circ(127, 96, 4, R, R, 1) + line(129, 97, 124, 106, R, 2.5));
    s += fade(ph(t, 0.38, 0.48), T(210, 176, "2,35 = 2 + 3/10 + 5/100 = 235/100", 16));
    const z = ph(t, 0.56, 0.66);
    if (z > 0) s += TB(cols[3], lerp(10, 95, z), "0", 28, A);
    s += box(ph(t, 0.7, 0.8), ["2,350 = 2350/1000 = 235/100 = 2,35", "Thêm chữ số 0 ở cuối phần thập phân, giá trị không đổi"], 202, 52, 13);
    const caption = pick(t, [
      [0.36, "Viết 2,35 vào bảng hàng: phần nguyên đứng trước dấu phẩy, sau dấu phẩy lần lượt là hàng phần mười, phần trăm, phần nghìn."],
      [0.56, "Mỗi chữ số mang giá trị theo hàng: 2,35 = 2 + 3/10 + 5/100 = 235/100, phân số có mẫu là lũy thừa của 10."],
      [0.7, "Thả thêm chữ số 0 vào hàng phần nghìn: 0 phần nghìn không làm thay đổi giá trị."],
      [1, "2,350 = 2350/1000 = 235/100 = 2,35. Thêm hay bỏ chữ số 0 ở cuối phần thập phân, giá trị vẫn như cũ."]
    ]);
    return { body: s, caption };
  });

  const b29 = mk("Cộng theo hàng và chia số thập phân", 16000, t => {
    let s = T(115, 26, "Cộng: thẳng cột dấu phẩy", 13, G) + T(315, 26, "Chia: nhân cả hai số với 10", 13, G);
    s += line(210, 40, 210, 190, BL, 1.5, "4 4");
    const cx = { t: 75, o: 95, c: 104, d1: 117, d2: 137 };
    s += TB(cx.t, 75, "1", 20) + TB(cx.o, 75, "2", 20) + TB(cx.c, 75, ",", 20, R) + TB(cx.d1, 75, "5", 20);
    s += fade(ph(t, 0.2, 0.26), TB(cx.d2, 75, "0", 20, A));
    const dx = lerp(-20, 0, ph(t, 0.06, 0.18)), c2 = dx < -1 ? R : I;
    s += TB(cx.o + dx, 105, "3", 20, c2) + TB(cx.c + dx, 105, ",", 20, R) + TB(cx.d1 + dx, 105, "7", 20, c2) + TB(cx.d2 + dx, 105, "5", 20, c2);
    s += T(48, 105, "+", 20) + line(58, 116, 152, 116, I, 2);
    const res = [[cx.d2, "5", 0.28], [cx.d1, "2", 0.32], [cx.o, "6", 0.37], [cx.c, ",", 0.4], [cx.t, "1", 0.42]];
    res.forEach(([x, d, a]) => { s += fade(ph(t, a, a + 0.03), TB(x, 142, d, 20, d === "," ? R : G)); });
    s += fade(ph(t, 0.32, 0.35), T(cx.o, 56, "1", 11, O));
    s += fade(ph(t, 0.45, 0.5), T(105, 176, "12,50 + 3,75 = 16,25", 14, G));
    s += fade(ph(t, 0.52, 0.56), TB(315, 75, "2,4 : 0,6", 20));
    s += fade(ph(t, 0.58, 0.64), T(282, 103, "↓ × 10", 12, O) + T(348, 103, "↓ × 10", 12, O));
    s += fade(ph(t, 0.64, 0.7), TB(315, 135, "24 : 6", 20, G));
    s += fade(ph(t, 0.72, 0.76), TB(315, 170, "= 4", 20, G));
    s += box(ph(t, 0.8, 0.88), ["Cộng, trừ: chữ số cùng hàng đặt thẳng cột với nhau", "Chia: a : b = (a × 10) : (b × 10), với b ≠ 0"], 200, 52, 13);
    const caption = pick(t, [
      [0.06, "Cộng 12,5 + 3,75. Viết lệch như vậy là sai: chữ số 3 (hàng đơn vị) đang nằm dưới hàng chục."],
      [0.2, "Đặt thẳng cột dấu phẩy để các chữ số cùng hàng nằm cùng một cột."],
      [0.28, "Thêm chữ số 0 vào cuối 12,5 thành 12,50 cho đủ hàng, giá trị không đổi."],
      [0.52, "Cộng từ phải sang trái như số tự nhiên (nhớ 1 sang hàng đơn vị), rồi đặt dấu phẩy thẳng cột: 16,25."],
      [0.78, "Chia 2,4 : 0,6: nhân cả số bị chia và số chia với 10 thì thương không đổi, được 24 : 6 = 4."],
      [1, "Cộng trừ theo từng hàng; khi chia có thể nhân cả hai số với cùng một lũy thừa của 10 (số chia khác 0)."]
    ]);
    return { body: s, caption };
  });

  const b30 = mk("Làm tròn và ước lượng", 15000, t => {
    const X = v => 50 + (v - 4.3) / 0.1 * 320, y = 110;
    let s = T(210, 26, "Làm tròn 4,37 đến hàng phần mười", 15);
    s += line(35, y, 385, y, I, 2);
    for (let k = 0; k <= 10; k++) s += line(X(4.3 + k / 100), y - (k % 5 ? 5 : 10), X(4.3 + k / 100), y + (k % 5 ? 5 : 10), k % 5 ? BL : I, k === 5 ? 1.5 : 2, k === 5 ? "3 3" : "");
    s += T(X(4.3), y + 28, "4,3", 14) + T(X(4.4), y + 28, "4,4", 14) + T(X(4.35), y + 28, "4,35", 11, BL);
    const dist = ph(t, 0.28, 0.4);
    s += fade(dist, line(X(4.3), y + 42, X(4.37), y + 42, BL, 3) + T((X(4.3) + X(4.37)) / 2, y + 60, "cách 4,3: 0,07", 12, BL) +
      line(X(4.37), y + 42, X(4.4), y + 42, O, 3) + T((X(4.37) + X(4.4)) / 2, y + 60, "cách 4,4: 0,03", 12, O));
    const go = ph(t, 0.44, 0.54), px = lerp(X(4.3), X(4.37), ph(t, 0.05, 0.22));
    if (go > 0) s += circ(X(4.37), y, 6, W, BL);
    const x = lerp(px, X(4.4), go);
    s += circ(x, y, 7, go >= 1 ? G : O, I) + T(x, y - 18, go >= 1 ? "≈ 4,4" : dec(lerp(4.3, 4.37, ph(t, 0.05, 0.22)), 2), 14, go >= 1 ? G : O);
    s += fade(ph(t, 0.5, 0.56), T(210, 196, "Chữ số kế tiếp (hàng phần trăm) là 7 ≥ 5 → 4,37 ≈ 4,4", 13, G));
    s += box(ph(t, 0.64, 0.72), ["Ước lượng: 4,9 × 6,1 ≈ 5 × 6 = 30", "Chính xác: 4,9 × 6,1 = 29,89, rất gần 30"], 206, 48, 13);
    const caption = pick(t, [
      [0.24, "Đặt 4,37 trên trục số giữa hai số có một chữ số thập phân: 4,3 và 4,4."],
      [0.42, "4,37 cách 4,4 chỉ 0,03 nhưng cách 4,3 tới 0,07; nó nằm sau điểm giữa 4,35."],
      [0.64, "Chữ số kế tiếp hàng làm tròn là 7 ≥ 5 nên làm tròn lên: 4,37 ≈ 4,4 (giá trị gần đúng)."],
      [1, "Ước lượng: thay bằng số gần, dễ tính để dự đoán. 5 × 6 = 30 cho biết kết quả khoảng 30, kết quả chính xác là 29,89."]
    ]);
    return { body: s, caption };
  });

  const b31 = mk("Tỉ số và tỉ số phần trăm", 15000, t => {
    let s = T(210, 22, "18 trong 25 bạn của lớp biết bơi", 14);
    const k1 = Math.floor(18 * ph(t, 0.05, 0.3) + 1e-9), k2 = Math.floor(72 * ph(t, 0.42, 0.7) + 1e-9);
    for (let i = 0; i < 25; i++) s += rect(40 + (i % 5) * 22, 40 + Math.floor(i / 5) * 22, 22, 22, i < k1 ? G : W, I, 0, 1);
    for (let i = 0; i < 100; i++) s += rect(250 + (i % 10) * 12, 38 + Math.floor(i / 10) * 12, 12, 12, i < k2 ? G : W, BL, 0, 0.8);
    s += T(95, 172, `${k1}/25`, 16, k1 === 18 ? G : I);
    const arr = ph(t, 0.32, 0.4);
    s += fade(arr, line(168, 95, 228, 95, O, 2.5) + `<path d="M228 95 l-8 -5 v10 z" fill="${O}"/>` + T(198, 86, "× 4", 13, O) + T(198, 116, "(cả tử và mẫu)", 10, O));
    s += fade(arr, T(310, 172, `${k2}/100 = ${k2}%`, 16, k2 === 72 ? G : I));
    s += box(ph(t, 0.74, 0.82), ["Tỉ số phần trăm: p = 18/25 × 100 = 72, viết 72%", "Hai số đo cùng loại phải cùng đơn vị: 1 m : 25 cm = 100 : 25"], 196, 56, 13);
    const caption = pick(t, [
      [0.32, "Tỉ số của số bạn biết bơi và số bạn cả lớp là 18 : 25 = 18/25 (số sau khác 0)."],
      [0.72, "Đưa về thang 100: nhân cả tử và mẫu với 4, được 72/100, tức là 72 ô trong 100 ô."],
      [1, "Tỉ số phần trăm p% với p = (a/b) × 100 = 72. Nếu hai số đo khác đơn vị, cần đổi về cùng đơn vị trước."]
    ]);
    return { body: s, caption };
  });

  const c7r1 = mk("Tỉ lệ phần trăm của một nhóm và làm tròn", 15000, t => {
    let s = T(210, 24, "Câu lạc bộ 12 bạn, 7 bạn chọn bóng rổ", 14);
    for (let i = 0; i < 12; i++) s += circ(45 + i * 30, 58, 11, ph(t, 0.05 + i * 0.02, 0.07 + i * 0.02) >= 1 && i < 7 ? G : W, I);
    s += fade(ph(t, 0.28, 0.32), T(210, 100, "7/12 số bạn", 15, G));
    const fill = ph(t, 0.36, 0.56), pct = 700 / 12;
    s += rect(60, 122, 300, 28, W, I) + rect(60, 122, 3 * pct * fill, 28, M, "none") + rect(60, 122, 300, 28, "none", I);
    s += T(60, 166, "0%", 11) + T(210, 166, "50%", 11) + T(360, 166, "100%", 11) + line(210, 150, 210, 156, I, 1.5);
    if (fill > 0) s += T(210, 190, `7 : 12 × 100% = ${fill >= 1 ? "58,333...%" : dec(pct * fill, 1) + "%"}`, 14, O);
    s += box(ph(t, 0.64, 0.74), ["Làm tròn đến hàng phần mười: 58,333...% ≈ 58,3%", "(chữ số kế tiếp là 3 < 5 nên giữ nguyên)"], 204, 50, 13);
    const caption = pick(t, [
      [0.32, "Đếm số bạn trong nhóm: 7 trên tổng 12 bạn (tổng khác 0)."],
      [0.6, "Tỉ lệ phần trăm = số trong nhóm : tổng × 100%. Ta làm phép chia và phép nhân trước."],
      [1, "7 : 12 × 100% = 58,333...% là số thập phân vô hạn; làm tròn đến hàng phần mười được khoảng 58,3%."]
    ]);
    return { body: s, caption };
  });

  const c7end = mk("Tiền hàng và tăng, giảm phần trăm liên tiếp", 16000, t => {
    let s = T(210, 22, "Mua 2 kg táo, đơn giá 25 000 đồng/kg", 13);
    s += fade(ph(t, 0.06, 0.14), TB(210, 44, "Tiền hàng = 25 000 × 2 = 50 000 đồng", 14, G));
    const base = 196, items = [[100, 50000, "Ban đầu", 0.18, BL], [210, 60000, "Tăng 20%", 0.38, G], [320, 48000, "Giảm 20%", 0.6, A]];
    items.forEach(([x, v, label, a, col]) => {
      const p = ph(t, a, a + 0.12);
      if (p <= 0) return;
      const h = v / 500 * p;
      s += rect(x - 28, base - h, 56, h, col, I) + T(x, base + 18, label, 12);
      s += fade(phase(t, a + 0.1, a + 0.13), T(x, base - h - 8, money(v), 13, I));
    });
    s += line(50, base, 370, base, I, 2);
    s += fade(ph(t, 0.32, 0.38), T(155, 168, "× 1,2", 13, G) + T(155, 184, "= 1 + 0,2", 11, G));
    s += fade(ph(t, 0.54, 0.6), T(265, 168, "× 0,8", 13, O) + T(265, 184, "= 1 − 0,2", 11, O));
    s += fade(ph(t, 0.76, 0.84), TB(210, 244, "Giảm 20% tính trên 60 000: 48 000 ≠ 50 000", 13, R));
    const caption = pick(t, [
      [0.18, "Tiền hàng = đơn giá × số lượng (đúng đơn vị kg): 25 000 × 2 = 50 000 đồng."],
      [0.38, "Giá trị ban đầu là 50 000 đồng."],
      [0.6, "Tăng 20% tức là nhân với 1 + 20/100 = 1,2: 50 000 × 1,2 = 60 000 đồng."],
      [0.76, "Giảm 20% tính trên giá trị trước lần đó (60 000): nhân với 1 − 20/100 = 0,8, được 48 000 đồng."],
      [1, "Tăng 20% rồi giảm 20% không quay về 50 000, vì mỗi lần phần trăm được tính trên một giá trị khác nhau."]
    ]);
    return { body: s, caption };
  });

  // ---------- Chương VIII: Trung điểm ----------
  const b35 = mk("Trung điểm của đoạn thẳng AB = 6 cm", 18000, t => {
    const ax = 60, bx = 360, y = 120, cm = 50;
    let m;
    if (t < 0.06) m = 0;
    else if (t < 0.24) m = 3 * ph(t, 0.06, 0.24);
    else if (t < 0.42) m = 3;
    else if (t < 0.56) m = 3 + 3 * ph(t, 0.42, 0.56);
    else if (t < 0.7) m = 6 - 3 * ph(t, 0.56, 0.7);
    else m = 3;
    const mx = ax + m * cm, mid = Math.abs(m - 3) < 1e-6 && (t >= 0.24 && t < 0.42 || t >= 0.7);
    let s = "";
    // ruler
    s += rect(ax - 10, y + 26, 320, 26, B, BL, 4);
    for (let k = 0; k <= 6; k++) s += line(ax + k * cm, y + 26, ax + k * cm, y + 36, BL, 1.5) + T(ax + k * cm, y + 48, String(k), 11, BL);
    for (let k = 0; k < 12; k++) s += line(ax + k * 25 + 25, y + 26, ax + k * 25 + 25, y + 31, BL, 1);
    s += line(ax, y, bx, y, I, 3);
    if (m > 0.01) s += line(ax, y, mx, y, G, 4);
    if (m < 5.99) s += line(mx, y, bx, y, O, 4);
    if (mid) {
      s += line(135 - 3, y - 8, 135 + 3, y + 8, I, 2) + line(285 - 3, y - 8, 285 + 3, y + 8, I, 2);
      s += TB(135, y - 16, "3 cm", 13, G) + TB(285, y - 16, "3 cm", 13, O);
    }
    s += circ(ax, y, 5, I, I) + circ(bx, y, 5, I, I) + TB(ax, y - 14, "A", 15) + TB(bx, y - 14, "B", 15);
    s += circ(mx, y, 7, mid ? G : A, I) + TB(mx, y + (mid ? -40 : -24), "M", 15, mid ? G : O);
    const am = dec(m, 1), mb = dec(6 - m, 1);
    s += mid ? TB(210, 200, "AM = MB = 3 cm = AB/2", 16, G) : T(210, 200, `AM = ${am} cm;  MB = ${mb} cm  →  AM ≠ MB`, 15, R);
    const n = ph(t, 0.8, 0.88);
    if (n > 0) {
      const nx = 210, ny = 30;
      s += fade(n, line(nx, ny, ax, y, BL, 2, "6 4") + line(nx, ny, bx, y, BL, 2, "6 4") + circ(nx, ny, 6, R, I) + TB(nx, ny - 10, "N", 15, R) +
        T(330, 34, "NA = NB ≈ 3,5 cm", 12, R) + T(330, 50, "nhưng N không nằm giữa A, B", 11, R));
    }
    s += box(ph(t, 0.9, 0.96), ["Trung điểm: M nằm giữa A, B  và  AM = MB"], 218, 32, 14);
    const caption = pick(t, [
      [0.06, "Đoạn thẳng AB dài 6 cm. Điểm M bắt đầu ở A và trượt dọc theo đoạn AB."],
      [0.24, () => `M nằm giữa A và B nhưng AM = ${am} cm, MB = ${mb} cm, chưa bằng nhau nên M chưa là trung điểm.`],
      [0.42, "M ở chính giữa: M nằm giữa A, B và AM = MB = 3 cm (hai vạch nhỏ đánh dấu hai đoạn bằng nhau). M là trung điểm của AB."],
      [0.56, () => `M đi tiếp về phía B: M vẫn nằm giữa A, B nhưng AM = ${am} cm ≠ MB = ${mb} cm, nên M không còn là trung điểm.`],
      [0.7, () => `M trượt trở lại: AM = ${am} cm, MB = ${mb} cm. Chỉ có một vị trí làm hai đoạn bằng nhau.`],
      [0.8, "M lại ở chính giữa: AM = MB = AB/2 = 6 : 2 = 3 cm. Đây là trung điểm duy nhất của AB."],
      [1, "Điểm N có NA = NB nhưng N không nằm giữa A và B nên N không phải trung điểm. Trung điểm cần đủ cả hai điều kiện: M nằm giữa A, B và AM = MB."]
    ]);
    return { body: s, caption };
  });

  // ---------- Chương IX: Dữ liệu và xác suất thực nghiệm ----------
  const b38 = mk("Dữ liệu là số và dữ liệu không là số", 16000, t => {
    const cards = [["145 cm", 0], ["Xe đạp", 1], ["8 phút", 0], ["Màu xanh", 1], ["36,5 °C", 0], ["Số áo 10", 1]];
    let s = rect(18, 112, 184, 112, M, G, 10) + TB(110, 132, "Dữ liệu là số", 13, G) + T(110, 148, "(đo, đếm được)", 11, G);
    s += rect(218, 112, 184, 112, "#fbe9d2", O, 10) + TB(310, 132, "Dữ liệu không là số", 13, O) + T(310, 148, "(loại, nhãn)", 11, O);
    const slot = [0, 0];
    cards.forEach(([label, kind], i) => {
      const sx = 80 + (i % 3) * 130, sy = 30 + Math.floor(i / 3) * 36;
      const j = slot[kind]++;
      const tx = kind ? 310 : 110, ty = 164 + j * 23;
      const p = ph(t, 0.08 + i * 0.1, 0.16 + i * 0.1);
      const x = lerp(sx, tx, p), yy = lerp(sy, ty, p);
      s += rect(x - 50, yy - 11, 100, 22, W, kind ? O : G, 6) + T(x, yy + 4, label, 12, kind ? O : G);
    });
    s += fade(ph(t, 0.74, 0.8), T(210, 246, "Thu thập dữ liệu: quan sát, đo, phỏng vấn, khảo sát", 13, I));
    const caption = pick(t, [
      [0.08, "Sáu thông tin ghi lại được qua đo, quan sát hoặc hỏi các bạn trong lớp."],
      [0.38, "Số đo như 145 cm hay 8 phút là dữ liệu số: biểu thị một đại lượng, có thể so sánh, tính toán."],
      [0.58, "Xe đạp, màu xanh là dữ liệu không là số: chỉ cho biết loại."],
      [0.74, "Số áo 10 viết bằng chữ số nhưng chỉ là nhãn (cộng các số áo không có nghĩa), nên vẫn là dữ liệu không là số."],
      [1, "Dữ liệu là thông tin ghi lại qua quan sát, đo, phỏng vấn hoặc khảo sát; cần xem nó biểu thị đại lượng hay chỉ là loại, nhãn."]
    ]);
    return { body: s, caption };
  });

  const b39 = mk("Từ bảng thống kê đến biểu đồ tranh", 16000, t => {
    const votes = "TCLTCTTLCTCTLTCTLC", names = ["Táo", "Cam", "Lê"], keys = "TCL", cols = [O, A, G];
    const k = Math.floor(18 * ph(t, 0.05, 0.4) + 1e-9);
    const counts = [0, 0, 0];
    for (let i = 0; i < k; i++) counts[keys.indexOf(votes[i])]++;
    let s = T(105, 24, `Đã đếm ${k} trên 18 phiếu`, 12, BL);
    s += rect(20, 36, 95, 26, M, G) + rect(115, 36, 75, 26, M, G) + T(67, 54, "Loại quả", 12, G) + T(152, 54, "Số bạn", 12, G);
    names.forEach((nm, r) => {
      const y = 62 + r * 35;
      s += rect(20, y, 95, 35, W, G) + rect(115, y, 75, 35, W, G) + T(67, y + 23, nm, 13) + TB(152, y + 23, String(counts[r]), 15, cols[r]);
    });
    s += TB(305, 24, "Biểu đồ tranh", 13, G);
    const shown = Math.floor(9 * ph(t, 0.46, 0.76) + 1e-9), per = [4, 3, 2];
    let c = 0;
    per.forEach((n, r) => {
      for (let j = 0; j < n; j++, c++) if (c < shown) {
        const x = 232 + j * 40, y = 79 + r * 35;
        s += circ(x, y, 13, cols[r], I) + line(x, y - 13, x + 3, y - 19, G, 2);
      }
    });
    s += line(210, 36, 210, 167, BL, 1.5, "4 4");
    s += fade(ph(t, 0.42, 0.46), rect(150, 180, 120, 28, W, BL, 8) + circ(172, 194, 9, O, I) + T(220, 199, "= 2 bạn", 13));
    s += box(ph(t, 0.8, 0.88), ["Táo: 4 biểu tượng × 2 = 8 bạn;  Cam: 3 × 2 = 6;  Lê: 2 × 2 = 4"], 218, 32, 12);
    const caption = pick(t, [
      [0.42, () => `Đếm từng phiếu chọn quả và ghi vào bảng thống kê theo loại. Đã đếm ${k} trên 18 phiếu.`],
      [0.78, "Biểu đồ tranh: chú giải quy định mỗi biểu tượng biểu diễn 2 bạn, nên 8 bạn ứng với 8 : 2 = 4 biểu tượng."],
      [1, "Đọc biểu đồ tranh: số biểu tượng × giá trị mỗi biểu tượng trong chú giải. Táo được chọn nhiều nhất."]
    ]);
    return { body: s, caption };
  });

  const axes = (ox, oy, w, max, step, labelStep, ppu, ylabel) => {
    let s = "";
    for (let v = step; v <= max; v += step) s += line(ox, oy - v * ppu, ox + w, oy - v * ppu, "#d3dde6", 1);
    for (let v = 0; v <= max; v += labelStep) s += T(ox - 8, oy - v * ppu + 4, String(v), 11, I, "end");
    return s + line(ox, oy, ox + w, oy, I, 2) + line(ox, oy, ox, oy - max * ppu - 10, I, 2) + T(ox, oy - max * ppu - 16, ylabel, 11, I, "start");
  };

  const b40 = mk("Biểu đồ cột", 15000, t => {
    const ox = 70, oy = 190, ppu = 7, data = [["Tổ 1", 8], ["Tổ 2", 14], ["Tổ 3", 10], ["Tổ 4", 16]];
    let s = TB(250, 22, "Số cây mỗi tổ trồng được", 13, G) + axes(ox, oy, 320, 20, 2, 4, ppu, "Số cây");
    data.forEach(([nm, v], i) => {
      const x = 130 + i * 75, p = ph(t, 0.05 + i * 0.12, 0.15 + i * 0.12), h = v * ppu * p;
      s += rect(x - 20, oy - h, 40, h, i === 3 && t > 0.78 ? G : BL, I) + T(x, oy + 18, nm, 12);
      s += fade(phase(t, 0.13 + i * 0.12, 0.16 + i * 0.12), TB(x, oy - v * ppu - 6, String(v), 12));
    });
    const rd = ph(t, 0.58, 0.68);
    s += fade(rd, line(ox, oy - 14 * ppu, 205 - 20, oy - 14 * ppu, O, 2, "5 4") + T(ox + 28, oy - 14 * ppu - 6, "14", 12, O));
    s += box(ph(t, 0.8, 0.88), ["Tổ 4 cao nhất: 16 cây;  Tổ 4 hơn Tổ 1: 16 − 8 = 8 cây"], 218, 32, 13);
    const caption = pick(t, [
      [0.55, "Mỗi cột mọc lên đến độ cao ứng với số cây trên trục dọc (mỗi vạch là 2 cây)."],
      [0.78, "Đọc giá trị: kẻ ngang từ đỉnh cột Tổ 2 sang trục số lượng, được 14 cây."],
      [1, "Chỉ độ cao cột theo thang đo biểu thị số lượng; độ rộng các cột như nhau và không mang ý nghĩa. So sánh các cột trên cùng thang đo."]
    ]);
    return { body: s, caption };
  });

  const b41 = mk("Biểu đồ cột kép", 15000, t => {
    const ox = 70, oy = 190, ppu = 7, groups = ["Tuần 1", "Tuần 2", "Tuần 3"], a = [12, 15, 10], b = [9, 14, 16];
    let s = axes(ox, oy, 320, 20, 2, 4, ppu, "Số sách mượn");
    s += rect(250, 14, 12, 12, G, I) + T(266, 24, "Lớp 6A", 12, I, "start") + rect(320, 14, 12, 12, A, I) + T(336, 24, "Lớp 6B", 12, I, "start");
    groups.forEach((g, i) => {
      const cx = 140 + i * 100;
      const pa = ph(t, 0.05 + i * 0.08, 0.13 + i * 0.08), pb = ph(t, 0.32 + i * 0.08, 0.4 + i * 0.08);
      s += rect(cx - 30, oy - a[i] * ppu * pa, 28, a[i] * ppu * pa, G, I) + rect(cx + 2, oy - b[i] * ppu * pb, 28, b[i] * ppu * pb, A, I);
      s += fade(phase(t, 0.12 + i * 0.08, 0.14 + i * 0.08), T(cx - 16, oy - a[i] * ppu - 5, String(a[i]), 11));
      s += fade(phase(t, 0.39 + i * 0.08, 0.41 + i * 0.08), T(cx + 16, oy - b[i] * ppu - 5, String(b[i]), 11));
      s += T(cx, oy + 18, g, 12);
    });
    s += fade(ph(t, 0.64, 0.72), rect(304, oy - 16 * ppu - 22, 72, 16 * ppu + 22, "none", O, 6, 2.5));
    s += box(ph(t, 0.76, 0.84), ["Tuần 3: lớp 6B mượn hơn lớp 6A: 16 − 10 = 6 quyển"], 218, 32, 13);
    const caption = pick(t, [
      [0.3, "Dãy thứ nhất (màu xanh, lớp 6A): mỗi tuần một cột."],
      [0.6, "Dãy thứ hai (màu cam, lớp 6B) đặt sát bên cạnh trong cùng nhóm. Chú giải cho biết màu nào là lớp nào."],
      [1, "Hai dãy cùng đơn vị (quyển) và cùng thang đo nên so sánh trực tiếp: tuần 3 lớp 6B hơn lớp 6A 6 quyển."]
    ]);
    return { body: s, caption };
  });

  const c9r1 = mk("Tổng số đếm và tỉ lệ của một nhóm", 15000, t => {
    const order = "DTVDTDVDTDVDTDTVDVDT", cats = "DTV", cols = [G, A, BL], names = ["Đọc sách", "Thể thao", "Vẽ"], cx = [100, 210, 320];
    const seen = [0, 0, 0];
    let s = "", landed = [0, 0, 0];
    for (let i = 0; i < 20; i++) {
      const c = cats.indexOf(order[i]), j = seen[c]++;
      const sx = 75 + (i % 10) * 30, sy = 40 + Math.floor(i / 10) * 22;
      const tx = cx[c] + ((j % 3) - 1) * 18, ty = 160 - Math.floor(j / 3) * 18;
      const p = ph(t, 0.05 + i * 0.022, 0.08 + i * 0.022);
      if (p >= 1) landed[c]++;
      s += circ(lerp(sx, tx, p), lerp(sy, ty, p), 7, p > 0 ? cols[c] : W, I, 1.2);
    }
    names.forEach((nm, c) => { s += T(cx[c], 186, `${nm}: ${landed[c]}`, 13, c === 0 ? G : I); });
    s += fade(ph(t, 0.56, 0.62), T(210, 212, "9 + 6 + 5 = 20 = số bạn trả lời", 14));
    s += fade(ph(t, 0.68, 0.76), TB(210, 242, "Đọc sách: 9/20 = 45% số bạn được hỏi", 15, G));
    const caption = pick(t, [
      [0.05, "20 bạn được hỏi, mỗi bạn chọn đúng một hoạt động yêu thích."],
      [0.56, "Xếp từng câu trả lời vào nhóm của nó và đếm."],
      [0.68, "Mỗi bạn chỉ thuộc một nhóm nên tổng các số đếm bằng số bạn trả lời: 9 + 6 + 5 = 20."],
      [1, "Tỉ lệ nhóm = số bạn trong nhóm : tổng số bạn trả lời = 9/20 = 45%. Kết luận này chỉ mô tả 20 bạn được khảo sát."]
    ]);
    return { body: s, caption };
  });

  const b42 = mk("Kết quả có thể và sự kiện", 16000, t => {
    const cx = 115, cy = 122, r = 75;
    let s = wedge(cx, cy, r, 0, 180, R) + wedge(cx, cy, r, 180, 270, BL) + wedge(cx, cy, r, 270, 360, A);
    const lab = (deg, txt) => { const [x, y] = pol(cx, cy, 44, deg); return TB(x, y + 5, txt, 13, W); };
    s += lab(90, "Đỏ") + lab(225, "Xanh") + lab(315, "Vàng");
    const res = [["Đỏ", 100], ["Xanh", 228], ["Đỏ", 55], ["Vàng", 312]];
    let ang = 0, prev = 0;
    res.forEach(([, target], k) => {
      const end = prev + 720 + ((target - prev % 360) + 360) % 360;
      const p = ph(t, 0.08 + k * 0.17, 0.2 + k * 0.17);
      if (p > 0) ang = lerp(prev, end, p);
      prev = end;
    });
    const [nx, ny] = pol(cx, cy, r - 12, ang);
    s += line(cx, cy, nx, ny, I, 4) + circ(cx, cy, 7, I, I);
    s += T(215, 34, "Kết quả có thể: Đỏ; Xanh; Vàng", 12, I, "start") + TB(215, 56, "Sự kiện E: kim không chỉ vào Đỏ", 12, G, "start");
    let happened = 0;
    res.forEach(([c], k) => {
      if (phase(t, 0.2 + k * 0.17, 0.22 + k * 0.17) <= 0) return;
      const ok = c !== "Đỏ";
      if (ok) happened++;
      s += fade(phase(t, 0.2 + k * 0.17, 0.23 + k * 0.17), T(215, 88 + k * 24, `Lần ${k + 1}: ${c} → E ${ok ? "xảy ra" : "không xảy ra"}`, 12, ok ? G : R, "start"));
    });
    s += fade(ph(t, 0.74, 0.8), T(215, 190, `E xảy ra ${happened} lần trong 4 lần quay`, 12, I, "start"));
    s += box(ph(t, 0.82, 0.9), ["E xảy ra khi kết quả là Xanh hoặc Vàng.", "Đỏ chiếm nửa vòng nên ba kết quả không đồng khả năng."], 206, 48, 12);
    const caption = pick(t, [
      [0.08, "Quay kim một lần và ghi màu kim chỉ vào: có 3 kết quả có thể là Đỏ, Xanh, Vàng."],
      [0.76, "Sự kiện E là “kim không chỉ vào Đỏ”. Sau mỗi lần quay, xem kết quả có thỏa điều kiện của E không."],
      [1, "E xảy ra khi kết quả là Xanh hoặc Vàng. Phần Đỏ rộng gấp đôi mỗi phần còn lại nên các kết quả không nhất thiết đồng khả năng."]
    ]);
    return { body: s, caption };
  });

  const b43 = mk("Xác suất thực nghiệm khi tung đồng xu", 16000, t => {
    const seq = "NSNNSSNSNNSNSNNSSNSN";
    const n = Math.floor(20 * ph(t, 0.05, 0.72) + 1e-9);
    let k = 0, pts = [];
    for (let i = 0; i < n; i++) { if (seq[i] === "N") k++; pts.push([66.5 + i * 16.5, 200 - 90 * k / (i + 1)]); }
    let s = "";
    for (let i = 0; i < 20; i++) {
      const on = i < n, hd = seq[i] === "N";
      s += circ(30 + i * 19, 36, 8, on ? (hd ? G : BL) : W, on ? I : "#c3ccd3", 1.2);
      if (on) s += T(30 + i * 19, 40, hd ? "N" : "S", 10, W);
    }
    s += T(30, 64, "N: ngửa   S: sấp", 11, BL, "start");
    s += T(150, 86, `n = ${n} lần thử,  k = ${k} lần ngửa`, 13);
    s += T(330, 86, n ? `k/n = ${k}/${n}` : "k/n = ?", 14, O);
    s += line(50, 200, 385, 200, I, 1.5) + line(50, 200, 50, 104, I, 1.5) + line(50, 155, 385, 155, BL, 1, "4 4");
    s += T(44, 204, "0", 10, I, "end") + T(44, 159, "0,5", 10, I, "end") + T(44, 114, "1", 10, I, "end");
    if (pts.length > 1) s += `<polyline points="${pts.map(p => p.map(n2).join(",")).join(" ")}" fill="none" stroke="${O}" stroke-width="2"/>`;
    pts.forEach(([x, y]) => { s += circ(x, y, 2.5, O, O, 1); });
    s += box(ph(t, 0.76, 0.84), ["Xác suất thực nghiệm ngửa = 11/20 = 0,55 (trong 20 lần này)", "Không cho biết chắc lần tung thứ 21 ra mặt nào"], 210, 46, 12);
    const caption = pick(t, [
      [0.05, "Tung một đồng xu nhiều lần và ghi lại mỗi lần ra mặt ngửa (N) hay sấp (S)."],
      [0.74, () => `Sau mỗi lần tung, tính tỉ số k/n (k lần ngửa trong n lần thử). Hiện tại: ${k} lần ngửa trong ${n} lần.`],
      [1, "Xác suất thực nghiệm của sự kiện ngửa là k/n = 11/20 = 0,55, luôn nằm từ 0 đến 1. Nó chỉ mô tả đợt thử này, không dự đoán chắc lần tiếp theo."]
    ]);
    return { body: s, caption };
  });

  const c9r2 = mk("Gộp hai đợt thử của cùng một thí nghiệm", 16000, t => {
    const f1 = [0, 2, 5, 7];
    let s = T(30, 30, "Đợt 1: 4 lần trong 10 lần thử → 4/10 = 0,4", 13, I, "start");
    s += T(30, 80, "Đợt 2: 15 lần trong 30 lần thử → 15/30 = 0,5", 13, I, "start");
    const mv = ph(t, 0.4, 0.6);
    for (let m = 0; m < 40; m++) {
      const first = m < 10, j = first ? m : m - 10;
      const on = first ? f1.includes(j) : j % 2 === 0;
      const sx = 30 + j * 12, sy = first ? 42 : 92;
      const tx = 30 + (m % 20) * 18, ty = 128 + Math.floor(m / 20) * 20;
      const show = first ? ph(t, 0.04, 0.14) : ph(t, 0.16, 0.3);
      s += fade(show, rect(lerp(sx, tx, mv), lerp(sy, ty, mv), 10, 10, on ? G : W, I, 1, 1));
    }
    s += fade(ph(t, 0.58, 0.62), T(400, 122, "40 lần", 11, BL, "end"));
    s += fade(ph(t, 0.64, 0.72), TB(210, 190, "Gộp: (4 + 15)/(10 + 30) = 19/40 = 0,475", 15, G));
    const no = ph(t, 0.76, 0.84);
    s += fade(no, T(210, 232, "Không lấy trung bình (0,4 + 0,5) : 2 = 0,45 ✗", 14, R));
    const caption = pick(t, [
      [0.32, "Cùng một thí nghiệm và cùng một sự kiện, làm hai đợt: đợt 1 xảy ra 4 trong 10 lần, đợt 2 xảy ra 15 trong 30 lần."],
      [0.64, "Gộp hai đợt thành một đợt chung có 10 + 30 = 40 lần thử."],
      [0.78, "Xác suất thực nghiệm khi gộp = tổng số lần xảy ra : tổng số lần thử = 19/40 = 0,475."],
      [1, "Không lấy trung bình hai tỉ lệ (0,45), vì đợt 2 có nhiều lần thử hơn đợt 1."]
    ]);
    return { body: s, caption };
  });

  const c9end = mk("Tỉ lệ quan sát và xác suất thực nghiệm", 16000, t => {
    let s = TB(110, 24, "Khảo sát 20 bạn", 13) + TB(315, 24, "Quay vòng quay 40 lần", 13) + line(210, 34, 210, 200, BL, 1.5, "4 4");
    const cols = [BL, G, A];
    for (let i = 0; i < 20; i++) {
      const c = i < 6 ? 0 : i < 15 ? 1 : 2;
      s += circ(50 + (i % 5) * 30, 52 + Math.floor(i / 5) * 28, 10, ph(t, 0.04 + i * 0.012, 0.05 + i * 0.012) > 0 ? cols[c] : W, I, 1.2);
    }
    s += T(110, 172, "Đi bộ 6 · Xe đạp 9 · Xe buýt 5", 11);
    s += fade(ph(t, 0.3, 0.38), TB(110, 198, "Xe đạp: 9/20 = 45%", 14, G));
    const p = ph(t, 0.4, 0.72), n = Math.round(40 * p), k = Math.round(12 * p);
    s += T(225, 56, `Số lần thử: n = ${n}`, 12, I, "start") + rect(225, 62, 170, 14, W, I) + rect(225, 62, 170 * n / 40, 14, BL, "none");
    s += T(225, 100, `Số lần vào đỏ: k = ${k}`, 12, I, "start") + rect(225, 106, 170, 14, W, I) + rect(225, 106, 170 * k / 40, 14, R, "none");
    s += fade(ph(t, 0.72, 0.78), TB(310, 158, "k/n = 12/40 = 0,3", 15, O) + T(310, 186, "= 30% trong 40 lần thử", 12, O));
    s += box(ph(t, 0.82, 0.9), ["Tỉ lệ = số đếm : tổng phù hợp (20 bạn; 40 lần quay)", "Không khẳng định các màu có cùng khả năng xảy ra"], 208, 46, 12);
    const caption = pick(t, [
      [0.4, "Tỉ lệ quan sát: số bạn đi xe đạp chia tổng số bạn được khảo sát, 9 : 20 = 45%."],
      [0.74, () => `Thí nghiệm quay kim: ghi lại số lần thử n và số lần vào đỏ k. Hiện tại n = ${n}, k = ${k}.`],
      [1, "Xác suất thực nghiệm vào đỏ là 12/40 = 0,3, tính từ số lần thử đã ghi. Không suy ra được các màu đồng khả năng hay chắc chắn lần sau."]
    ]);
    return { body: s, caption };
  });

  // ---------- Hoạt động thực hành ----------
  const budget = mk("Phân bổ ngân sách tuần", 16000, t => {
    const total = 400000, items = [["Ăn sáng", 160000, G], ["Học tập", 100000, BL], ["Đi lại", 60000, A], ["Tiết kiệm", 80000, M]];
    let s = TB(210, 26, "Ngân sách tuần (giả định): 400 000 đồng", 14);
    s += rect(30, 44, 360, 40, W, I);
    let x = 30;
    items.forEach(([nm, v, col], i) => {
      const w = v / total * 360, p = ph(t, 0.06 + i * 0.16, 0.16 + i * 0.16);
      if (p > 0) {
        s += rect(x, 44, w * p, 40, col, I) + fade(phase(t, 0.15 + i * 0.16, 0.18 + i * 0.16), T(x + w / 2, 69, `${v / total * 100}%`, 12, i === 3 ? G : W));
        s += fade(phase(t, 0.15 + i * 0.16, 0.2 + i * 0.16), rect(40, 101 + i * 24, 12, 12, col, I) +
          T(60, 112 + i * 24, `${nm}: ${money(v)} đ → ${money(v)} : ${money(total)} = ${v / total * 100}%`, 12, I, "start"));
      }
      x += w;
    });
    s += box(ph(t, 0.74, 0.82), ["160 000 + 100 000 + 60 000 + 80 000 = 400 000 ≤ ngân sách", "Mỗi khoản không âm; tổng các tỉ lệ là 100%"], 202, 48, 12);
    const caption = pick(t, [
      [0.06, "Có ngân sách 400 000 đồng cho một tuần. Ta chia thành các khoản không âm."],
      [0.7, "Xếp lần lượt từng khoản vào thanh ngân sách. Tỉ lệ mỗi khoản = số tiền khoản đó : ngân sách."],
      [1, "Tổng chi và tiết kiệm bằng 400 000 đồng, không vượt số tiền có. Tiết kiệm 80 000 đồng chiếm 20% ngân sách."]
    ]);
    return { body: s, caption };
  });

  const sports = mk("So sánh hai nhóm khác quy mô bằng tỉ lệ", 16000, t => {
    let s = TB(20, 30, "Lớp A: 20 bạn trả lời", 12, I, "start") + TB(20, 104, "Lớp B: 40 bạn trả lời", 12, I, "start");
    for (let i = 0; i < 20; i++) s += circ(28 + (i % 10) * 16, 46 + Math.floor(i / 10) * 16, 6, i < 8 && ph(t, 0.04 + i * 0.02, 0.05 + i * 0.02) > 0 ? G : W, I, 1);
    for (let i = 0; i < 40; i++) s += circ(28 + (i % 10) * 16, 120 + Math.floor(i / 10) * 16, 6, i < 12 && ph(t, 0.22 + i * 0.016, 0.23 + i * 0.016) > 0 ? G : W, I, 1);
    s += line(200, 20, 200, 186, BL, 1.5, "4 4");
    const p1 = ph(t, 0.46, 0.56), p2 = ph(t, 0.62, 0.72);
    s += fade(p1, TB(212, 30, "Số người chọn bơi", 12, G, "start") +
      T(212, 52, "A", 12, I, "start") + rect(228, 42, 64 * p1, 14, G, I) + T(300, 54, "8", 12, I, "start") +
      T(212, 76, "B", 12, I, "start") + rect(228, 66, 96 * p1, 14, G, I) + T(332, 78, "12", 12, I, "start"));
    s += fade(p2, TB(212, 110, "Tỉ lệ chọn bơi", 12, O, "start") +
      T(212, 136, "A", 12, I, "start") + rect(228, 126, 60 * p2, 14, A, I) + T(296, 139, "8/20 = 40%", 13, I, "start") +
      T(212, 170, "B", 12, I, "start") + rect(228, 160, 45 * p2, 14, A, I) + T(281, 173, "12/40 = 30%", 13, I, "start"));
    s += box(ph(t, 0.78, 0.86), ["Lớp B nhiều người chọn bơi hơn, nhưng tỉ lệ của lớp A cao hơn.", "Nhóm khác quy mô: so sánh bằng tỉ lệ, không chỉ số người."], 200, 50, 12);
    const caption = pick(t, [
      [0.46, "Mỗi bạn chọn đúng một môn. Tô các bạn chọn bơi: lớp A 8 trong 20 bạn, lớp B 12 trong 40 bạn."],
      [0.62, "Nếu chỉ đếm số người: 12 > 8, lớp B có vẻ thích bơi hơn."],
      [0.78, "Tỉ lệ = số người chọn môn đó : số câu trả lời hợp lệ. Lớp A: 8/20 = 40%; lớp B: 12/40 = 30%."],
      [1, "Hai nhóm có quy mô khác nhau nên phải so sánh tỉ lệ: lớp A có tỉ lệ yêu thích bơi cao hơn."]
    ]);
    return { body: s, caption };
  });

  window.GeometryDefinitions.register(6, {
    "v2-b23": b23,
    "v2-b24": b24,
    "v2-c6-review1": c6r1,
    "v2-b25": b25,
    "v2-b26": b26,
    "v2-b27": b27,
    "v2-c6-review2": c6r2,
    "v2-c6-end": c6end,
    "v2-b28": b28,
    "v2-b29": b29,
    "v2-b30": b30,
    "v2-b31": b31,
    "v2-c7-review1": c7r1,
    "v2-c7-end": c7end,
    "v2-b35": b35,
    "v2-b38": b38,
    "v2-b39": b39,
    "v2-b40": b40,
    "v2-b41": b41,
    "v2-c9-review1": c9r1,
    "v2-b42": b42,
    "v2-b43": b43,
    "v2-c9-review2": c9r2,
    "v2-c9-end": c9end,
    "v2-activity-budget": budget,
    "v2-activity-sports": sports
  });
})();
