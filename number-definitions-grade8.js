(() => {
  "use strict";

  // Animated definitions for grade 8 volume 1 algebra and statistics lessons.
  const G = "#16766a", O = "#94520f", I = "#213c44", M = "#dceee3", LB = "#e3edf7";
  const A = "#e4ac62", BL = "#829ebe", PE = "#fbe9d2", W = "#ffffff", PALE = "#fff7e8";
  const lerp = (a, b, t) => a + (b - a) * t;
  const phase = (t, start, end) => Math.max(0, Math.min(1, (t - start) / (end - start)));
  const ease = t => t * t * (3 - 2 * t);
  const P = (t, a, b) => ease(phase(t, a, b));
  const n2 = v => Number(v.toFixed(2));
  const text = (x, y, value, size = 14, color = I) => window.MathFormat.svgText(n2(x), n2(y), value, size, color, "middle");
  const textL = (x, y, value, size = 14, color = I) => window.MathFormat.svgText(n2(x), n2(y), value, size, color, "start");
  const textR = (x, y, value, size = 14, color = I) => window.MathFormat.svgText(n2(x), n2(y), value, size, color, "end");
  const rect = (x, y, w, h, fill = M, stroke = G, rx = 8, dash = "") =>
    `<rect x="${n2(x)}" y="${n2(y)}" width="${n2(w)}" height="${n2(h)}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="2"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const line = (x1, y1, x2, y2, color = I, width = 2, dash = "") =>
    `<line x1="${n2(x1)}" y1="${n2(y1)}" x2="${n2(x2)}" y2="${n2(y2)}" stroke="${color}" stroke-width="${width}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const circle = (x, y, r, fill = G, stroke = I, width = 1) =>
    `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
  const arrow = (x1, y1, x2, y2, color = O) => {
    const a = Math.atan2(y2 - y1, x2 - x1), s = 8;
    const p1 = [x2 - s * Math.cos(a - 0.45), y2 - s * Math.sin(a - 0.45)];
    const p2 = [x2 - s * Math.cos(a + 0.45), y2 - s * Math.sin(a + 0.45)];
    return line(x1, y1, x2, y2, color, 2) +
      `<polygon points="${n2(x2)},${n2(y2)} ${n2(p1[0])},${n2(p1[1])} ${n2(p2[0])},${n2(p2[1])}" fill="${color}"/>`;
  };
  const fade = (a, content) => a <= 0 ? "" : a >= 1 ? content : `<g opacity="${n2(a)}">${content}</g>`;
  const card = (cx, cy, label, o = {}) => {
    const { w = 56, h = 30, fill = M, stroke = G, color = I, size = 14, op = 1, sx = 1 } = o;
    if (op <= 0) return "";
    return `<g transform="translate(${n2(cx)},${n2(cy)}) scale(${n2(Math.max(0.02, sx))},1)" opacity="${n2(op)}">` +
      rect(-w / 2, -h / 2, w, h, fill, stroke, 7) + text(0, size * 0.36, label, size, color) + "</g>";
  };
  const fly = (from, to, p, arc = 24) => [lerp(from[0], to[0], p), lerp(from[1], to[1], p) - Math.sin(Math.PI * p) * arc];
  const stage = (t, list) => (list.find(([end]) => t < end) || list[list.length - 1])[1];
  const typed = (value, p) => {
    const chars = Array.from(value);
    return chars.slice(0, Math.round(chars.length * p)).join("");
  };
  const conclusion = (y, value, size = 14, color = I, w = 380) =>
    rect(210 - w / 2, y - 20, w, 30, PALE, O, 9) + text(210, y, value, size, color);
  const sector = (cx, cy, r, from, to, fill) => {
    if (to - from <= 0.001) return "";
    const rad = d => d * Math.PI / 180;
    const x1 = cx + r * Math.cos(rad(from)), y1 = cy + r * Math.sin(rad(from));
    const x2 = cx + r * Math.cos(rad(to)), y2 = cy + r * Math.sin(rad(to));
    return `<path d="M ${n2(cx)} ${n2(cy)} L ${n2(x1)} ${n2(y1)} A ${r} ${r} 0 ${to - from > 180 ? 1 : 0} 1 ${n2(x2)} ${n2(y2)} Z" fill="${fill}" stroke="${I}" stroke-width="1.5"/>`;
  };
  const minus = v => String(v).replace("-", "−");
  const paren = v => v < 0 ? `(${minus(v)})` : String(v);

  // ---------- Chương I: đơn thức, đa thức ----------

  const monomialProduct = (() => {
    const items = [["−3", 0], ["x", 1], ["x", 1], ["y", 2], ["2", 0], ["x", 1], ["y", 2], ["y", 2], ["y", 2]];
    const slots = [[50, 84], [160, 192, 224], [290, 322, 354, 386]];
    const fills = [PE, M, LB], strokes = [O, G, BL];
    const used = [0, 0, 0];
    const targets = items.map(([, g]) => slots[g][used[g]++]);
    return {
      title: "Thu gọn đơn thức (−3x²y)(2xy³)",
      duration: 14000,
      printProgress: 1,
      frame(t) {
        let body = text(210, 32, "(−3x²y)·(2xy³)", 18, I);
        body += fade(phase(t, 0.02, 0.1), text(210, 58, "Viết rõ từng thừa số", 12, O));
        const g = P(t, 0.5, 0.6);
        body += fade(g, rect(28, 128, 78, 44, W, O, 9, "5 4") + rect(140, 128, 104, 44, W, G, 9, "5 4") + rect(270, 128, 134, 44, W, BL, 9, "5 4"));
        items.forEach(([label, group], k) => {
          const p = P(t, 0.14 + k * 0.035, 0.26 + k * 0.035);
          const [x, y] = fly([34 + k * 44, 88], [targets[k], 150], p, 26);
          body += card(x, y, label, { w: 28, h: 28, fill: fills[group], stroke: strokes[group], size: 15 });
        });
        const r = P(t, 0.6, 0.72);
        body += fade(r, text(67, 198, "(−3)·2 = −6", 13, O) + text(192, 198, "x·x·x = x³", 13, G) + text(337, 198, "y·y·y·y = y⁴", 13, I));
        body += fade(P(t, 0.8, 0.9), conclusion(238, "(−3x²y)(2xy³) = −6x³y⁴ ; bậc = 3 + 4 = 7", 14, G));
        const caption = stage(t, [
          [0.12, "Đơn thức là tích của một số với các biến. Ta viết rõ từng thừa số của (−3x²y)(2xy³)."],
          [0.58, "Gom các thừa số cùng loại: số đi với số, x đi với x, y đi với y."],
          [0.8, "Nhân các hệ số: (−3)·2 = −6. Mỗi biến chỉ viết một lần, số mũ cộng lại: x²·x = x³, y·y³ = y⁴."],
          [1.01, "Đơn thức thu gọn −6x³y⁴ có hệ số −6, bậc 3 + 4 = 7. Đơn thức đồng dạng chỉ cộng hệ số: 7a²b − 4a²b + a²b = 4a²b."]
        ]);
        return { body, caption };
      }
    };
  })();

  const polynomial = (() => {
    const terms = [["3x²", 0], ["+2xy", 1], ["−x²", 0], ["+5xy", 1], ["−4", 2]];
    const bins = [80, 210, 340];
    const seen = [0, 0, 0], counts = [2, 2, 1];
    const targets = terms.map(([, b]) => {
      const i = seen[b]++;
      return [counts[b] === 1 ? bins[b] : bins[b] - 30 + i * 60, 160];
    });
    const sums = ["3x² − x² = 2x²", "2xy + 5xy = 7xy", "−4"];
    const degrees = ["bậc 2", "bậc 2", "bậc 0"];
    return {
      title: "Thu gọn đa thức và tìm bậc",
      duration: 14000,
      printProgress: 1,
      frame(t) {
        let body = text(210, 30, "P = 3x² + 2xy − x² + 5xy − 4", 17, I);
        const titles = ["Nhóm x²", "Nhóm xy", "Hằng số"];
        bins.forEach((cx, b) => {
          body += rect(cx - 62, 112, 124, 78, W, b === 2 ? O : G, 10, "5 4") + text(cx, 129, titles[b], 12, b === 2 ? O : G);
        });
        const combine = P(t, 0.6, 0.7);
        terms.forEach(([label, b], k) => {
          const p = P(t, 0.12 + k * 0.08, 0.26 + k * 0.08);
          const [x, y] = fly([60 + k * 75, 72], targets[k], p, 22);
          body += card(x, y, label, { w: 56, fill: b === 2 ? PE : M, stroke: b === 2 ? O : G, op: 1 - (b === 2 ? 0 : combine) });
        });
        body += fade(combine, bins.map((cx, b) => b === 2 ? "" : text(cx, 165, sums[b], 13, G)).join(""));
        const d = P(t, 0.72, 0.8);
        body += fade(d, bins.map((cx, b) => text(cx, 208, degrees[b], 12, b < 2 ? O : I)).join(""));
        body += fade(P(t, 0.84, 0.92), conclusion(240, "P = 2x² + 7xy − 4 ; bậc của P là 2", 15, G));
        const caption = stage(t, [
          [0.12, "Đa thức là tổng những đơn thức; mỗi đơn thức là một hạng tử. P có 5 hạng tử."],
          [0.6, "Xếp các hạng tử đồng dạng (cùng phần biến) vào cùng một nhóm."],
          [0.72, "Cộng hệ số trong từng nhóm: 3x² − x² = 2x², 2xy + 5xy = 7xy."],
          [0.84, "Tìm bậc từng hạng tử sau khi thu gọn: 2x² bậc 2, 7xy bậc 1 + 1 = 2, −4 bậc 0."],
          [1.01, "Bậc của đa thức là bậc lớn nhất của các hạng tử khác 0 sau khi thu gọn: P = 2x² + 7xy − 4 có bậc 2."]
        ]);
        return { body, caption };
      }
    };
  })();

  const addSubtract = (() => {
    const cols = [100, 210, 320];
    const pCards = [["5a²", 0], ["−2ab", 1]];
    const qCards = [["3a²", "−3a²", 0], ["−7ab", "+7ab", 1], ["+1", "−1", 2]];
    const sums = ["5a² − 3a² = 2a²", "−2ab + 7ab = 5ab", "−1"];
    return {
      title: "Trừ đa thức: cộng với đa thức đối",
      duration: 14000,
      printProgress: 1,
      frame(t) {
        const done = P(t, 0.84, 0.92);
        let body = text(210, 26, "(5a² − 2ab) − (3a² − 7ab + 1)", 17, I);
        body += fade(done, text(210, 50, "= 2a² + 5ab − 1", 17, G));
        const move = P(t, 0.46, 0.68);
        body += fade(move, cols.map(cx => rect(cx - 52, 140, 104, 76, W, BL, 10, "5 4")).join(""));
        body += fade(1 - move, textR(70, 86, "P:", 15, G) + textR(70, 128, phase(t, 0.14, 0.2) > 0 ? "−Q:" : "Q:", 15, O));
        pCards.forEach(([label, c], k) => {
          const [x, y] = fly([110 + k * 75, 81], [cols[c], 160], move, 16);
          body += card(x, y, label, { w: 64 });
        });
        qCards.forEach(([before, after, c], k) => {
          const f = phase(t, 0.16 + k * 0.08, 0.3 + k * 0.08);
          const sx = Math.abs(Math.cos(Math.PI * f));
          const [x, y] = fly([110 + k * 75, 123], [cols[c], 196], move, 16);
          body += card(x, y, f < 0.5 ? before : after, { w: 64, sx, fill: f < 0.5 ? LB : PE, stroke: f < 0.5 ? BL : O });
        });
        body += fade(P(t, 0.7, 0.8), cols.map((cx, c) => text(cx, 236, sums[c], 12, G)).join(""));
        const caption = stage(t, [
          [0.14, "Muốn trừ P − Q, ta không trừ từng số một cách tùy tiện mà cộng P với đa thức đối của Q."],
          [0.46, "Đa thức đối −Q: đổi dấu MỌI hạng tử của Q: 3a² → −3a², −7ab → +7ab, +1 → −1."],
          [0.7, "Xếp các hạng tử đồng dạng thẳng cột: cột a², cột ab, cột hằng số."],
          [1.01, "Cộng hệ số từng cột: (5a² − 2ab) − (3a² − 7ab + 1) = 2a² + 5ab − 1. Phép cộng làm tương tự, chỉ không đổi dấu."]
        ]);
        return { body, caption };
      }
    };
  })();

  const chapter1Review = {
    title: "Ôn tập: thu gọn đơn thức, cộng trừ đa thức",
    duration: 14000,
    printProgress: 1,
    frame(t) {
      let body = text(210, 28, "(−3x²y)(2xy³)", 17, I);
      body += fade(P(t, 0.06, 0.14), text(210, 56, "= (−3·2)·(x²·x)·(y·y³)", 14, I));
      const big = P(t, 0.18, 0.3);
      body += fade(big, text(175, 102, "−6", 30, O) + text(240, 102, "x³y⁴", 30, G));
      const an = P(t, 0.32, 0.44);
      body += fade(an, line(155, 114, 195, 114, O, 2) + text(175, 131, "hệ số", 12, O) +
        line(210, 114, 272, 114, G, 2) + text(241, 131, "phần biến", 12, G) +
        text(340, 102, "bậc = 3 + 4 = 7", 13, I));
      body += fade(P(t, 0.52, 0.6), text(210, 168, "(5a² − 2ab) − (3a² − 7ab + 1)", 14, I));
      body += fade(P(t, 0.62, 0.7), text(210, 194, "= 5a² − 2ab − 3a² + 7ab − 1", 14, O));
      body += fade(P(t, 0.76, 0.86), conclusion(232, "= 2a² + 5ab − 1 (đa thức bậc 2)", 15, G, 320));
      const caption = stage(t, [
        [0.18, "Thu gọn tích hai đơn thức: nhân các hệ số với nhau, nhân các lũy thừa cùng biến."],
        [0.32, "Kết quả −6x³y⁴ là đơn thức thu gọn: một hệ số, mỗi biến xuất hiện một lần."],
        [0.5, "Hệ số là −6, phần biến là x³y⁴, bậc là tổng các số mũ: 3 + 4 = 7."],
        [0.76, "Trừ đa thức: bỏ ngoặc có dấu trừ phía trước thì đổi dấu mọi hạng tử trong ngoặc."],
        [1.01, "Gom hạng tử đồng dạng: 5a² − 3a² = 2a², −2ab + 7ab = 5ab. Kết quả 2a² + 5ab − 1 có bậc 2."]
      ]);
      return { body, caption };
    }
  };

  const polyMultiply = (() => {
    const xs = [100, 250, 310], ys = [60, 170, 215];
    const cells = [[0, 0, "x²", M, "x·x = x²"], [0, 1, "−3x", PE, "x·(−3) = −3x"], [1, 0, "2x", LB, "2·x = 2x"], [1, 1, "−6", PE, "2·(−3) = −6"]];
    return {
      title: "Nhân đa thức bằng mô hình diện tích",
      duration: 14000,
      printProgress: 1,
      frame(t) {
        let body = text(210, 24, "(x + 2)(x − 3)", 17, I);
        const active = cells.findIndex((c, k) => { const p = phase(t, 0.12 + k * 0.12, 0.24 + k * 0.12); return p > 0 && p < 1; });
        const hc = (r, c) => active >= 0 && cells[active][r === null ? 1 : 0] === (r === null ? c : r) ? O : I;
        body += text(175, 50, "x", 15, hc(null, 0)) + text(280, 50, "−3", 15, hc(null, 1));
        body += textR(90, 121, "x", 15, hc(0)) + textR(90, 198, "+2", 15, hc(1));
        const merge = P(t, 0.64, 0.74);
        cells.forEach(([r, c, label, fill, note], k) => {
          const p = P(t, 0.12 + k * 0.12, 0.24 + k * 0.12);
          const x = xs[c], y = ys[r], w = xs[c + 1] - x, h = ys[r + 1] - y;
          const like = label === "−3x" || label === "2x";
          body += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${W}" stroke="${I}" stroke-width="1.5"/>`;
          body += fade(p, `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${like && merge > 0 ? O : I}" stroke-width="${like && merge > 0 ? 3 : 1.5}"/>` +
            text(x + w / 2, y + h / 2 + 5, label, 15, I));
          body += fade(p, text(366, 84 + k * 26, note, 12, G));
        });
        body += fade(merge, text(210, 242, "x² − 3x + 2x − 6 = x² − x − 6", 16, G));
        const caption = stage(t, [
          [0.12, "Hình chữ nhật có hai cạnh là x + 2 và x − 3; chia mỗi cạnh theo từng hạng tử."],
          [0.62, "Nhân từng hạng tử của đa thức thứ nhất với từng hạng tử của đa thức thứ hai: 2 × 2 = 4 tích."],
          [0.76, "Cộng tất cả các tích rồi gom hạng tử đồng dạng: −3x + 2x = −x."],
          [1.01, "(x + 2)(x − 3) = x² − 3x + 2x − 6 = x² − x − 6. Quy tắc: (A + B)(C + D) = AC + AD + BC + BD."]
        ]);
        return { body, caption };
      }
    };
  })();

  const polyDivide = {
    title: "Chia đa thức cho đơn thức: chia từng hạng tử",
    duration: 14000,
    printProgress: 1,
    frame(t) {
      let body = text(210, 26, "(12x³y − 8x²y²) : 4x²y", 17, I);
      body += rect(165, 62, 90, 116, LB, BL, 12) + text(210, 126, ": 4x²y", 16, I);
      const rows = [["12x³y", "3x", "12x³y : 4x²y = (12 : 4)·(x³ : x²)·(y : y) = 3x"],
        ["−8x²y²", "−2y", "−8x²y² : 4x²y = (−8 : 4)·(x² : x²)·(y² : y) = −2y"]];
      rows.forEach(([input, output, detail], k) => {
        const y = 92 + k * 58;
        const p = P(t, 0.1 + k * 0.32, 0.26 + k * 0.32);
        const q = P(t, 0.28 + k * 0.32, 0.38 + k * 0.32);
        body += card(lerp(75, 205, p), y, input, { w: 82, op: 1 - phase(p, 0.7, 1) });
        body += card(lerp(255, 345, q), y, output, { w: 70, fill: PE, stroke: O, op: q });
        body += fade(q, text(210, y - 22 + 22, "✓", 14, G));
        body += fade(q, text(210, 198 + k * 19, detail, 12, k ? O : G));
      });
      body += fade(P(t, 0.82, 0.9), conclusion(246, "Thương: 3x − 2y", 15, G, 220));
      const caption = stage(t, [
        [0.1, "Đa thức chia hết cho đơn thức khi MỖI hạng tử đều chia hết cho đơn thức đó."],
        [0.42, "Hạng tử 12x³y: chia hệ số 12 : 4 = 3, trừ số mũ cùng biến: x³ : x² = x, y : y = 1. Được 3x."],
        [0.74, "Hạng tử −8x²y²: (−8) : 4 = −2, x² : x² = 1, y² : y = y. Được −2y."],
        [1.01, "Thương là tổng các thương hạng tử: (12x³y − 8x²y²) : 4x²y = 3x − 2y."]
      ]);
      return { body, caption };
    }
  };

  const chapter1Practice = {
    title: "Nhân và chia đa thức là hai phép ngược nhau",
    duration: 14000,
    printProgress: 1,
    frame(t) {
      let body = text(210, 22, "3x(2x − y + 4)", 16, I);
      const xs = [80, 200, 280, 370];
      const top = [["2x", "6x²", M], ["−y", "−3xy", PE], ["4", "12x", LB]];
      body += textR(70, 90, "3x", 15, O);
      top.forEach(([head, prod, fill], k) => {
        const p = P(t, 0.08 + k * 0.1, 0.18 + k * 0.1);
        const x = xs[k], w = xs[k + 1] - x;
        body += text(x + w / 2, 48, head, 14, G);
        body += `<rect x="${x}" y="56" width="${w}" height="56" fill="${W}" stroke="${I}" stroke-width="1.5"/>`;
        body += fade(p, `<rect x="${x}" y="56" width="${w}" height="56" fill="${fill}" stroke="${I}" stroke-width="1.5"/>` + text(x + w / 2, 90, prod, 15));
      });
      body += fade(P(t, 0.4, 0.48), text(210, 136, "= 6x² − 3xy + 12x", 15, G));
      const s2 = P(t, 0.52, 0.6);
      const xs2 = [80, 230, 370];
      body += fade(s2, textR(70, 196, "3a", 15, O) +
        `<rect x="80" y="168" width="150" height="46" fill="${M}" stroke="${I}" stroke-width="1.5"/>` +
        `<rect x="230" y="168" width="140" height="46" fill="${PE}" stroke="${I}" stroke-width="1.5"/>` +
        text(155, 197, "9a³", 15) + text(300, 197, "−6a²b", 15));
      const found = P(t, 0.66, 0.76);
      ["3a²", "−2ab"].forEach((v, k) => {
        const cx = (xs2[k] + xs2[k + 1]) / 2;
        body += fade(s2, text(cx, 160, found > 0.5 ? v : "?", 14, found > 0.5 ? G : O));
      });
      body += fade(P(t, 0.8, 0.9), conclusion(242, "3a·M = 9a³ − 6a²b  ⇒  M = 3a² − 2ab", 14, G, 340));
      const caption = stage(t, [
        [0.4, "Nhân đơn thức 3x với từng hạng tử 2x, −y, 4: mỗi ô là một tích."],
        [0.52, "Cộng các tích: 3x(2x − y + 4) = 6x² − 3xy + 12x."],
        [0.66, "Ngược lại: biết diện tích 9a³ − 6a²b và một cạnh 3a, cạnh còn lại M là bao nhiêu?"],
        [0.8, "Chia từng hạng tử cho 3a: 9a³ : 3a = 3a², −6a²b : 3a = −2ab."],
        [1.01, "Vậy M = 3a² − 2ab. Kiểm tra lại bằng phép nhân: 3a(3a² − 2ab) = 9a³ − 6a²b."]
      ]);
      return { body, caption };
    }
  };

  const chapter1Final = (() => {
    const items = [["−3x²y", true, [60, 150]], ["5", true, [148, 150]], ["x + 1", false, [262, 150]],
      ["2/x", false, [354, 150]], ["2xy³", true, [60, 194]], ["x²·x·y", true, [148, 194]]];
    return {
      title: "Đâu là đơn thức?",
      duration: 14000,
      printProgress: 1,
      frame(t) {
        let body = text(210, 22, "Phân loại các biểu thức", 14, I);
        const bins = P(t, 0.06, 0.14);
        body += fade(bins, rect(14, 96, 190, 124, M, G, 10) + text(109, 114, "Đơn thức", 13, G) +
          rect(216, 96, 190, 124, PE, O, 10) + text(311, 114, "Không phải đơn thức", 13, O));
        const collapse = P(t, 0.66, 0.74);
        items.forEach(([label, ok, to], k) => {
          const p = P(t, 0.14 + k * 0.07, 0.26 + k * 0.07);
          const [x, y] = fly([45 + k * 66, 58], to, p, 18);
          const shown = label === "x²·x·y" && collapse > 0.5 ? "x³y" : label;
          body += card(x, y, shown, { w: 66, h: 34, fill: W, stroke: p >= 1 ? (ok ? G : O) : BL, size: 13 });
        });
        body += fade(P(t, 0.58, 0.64), text(262, 184, "là tổng", 11, O) + text(354, 184, "x có mũ âm", 11, O));
          body += fade(P(t, 0.82, 0.9), conclusion(246, "(−3x²y)(2xy³) = −6x³y⁴ ; bậc 7", 14, G, 300));
        const caption = stage(t, [
          [0.14, "Đơn thức là tích của một số với các biến có số mũ nguyên không âm."],
          [0.58, "Xét từng biểu thức: −3x²y, 5, 2xy³, x²·x·y là tích; x + 1 là tổng; 2/x có x mũ −1."],
          [0.66, "x + 1 là tổng nên là đa thức; 2/x = 2·x⁻¹ có số mũ âm nên không phải đơn thức."],
          [0.82, "x²·x·y chưa thu gọn vì x xuất hiện hai lần; thu gọn thành x³y."],
          [1.01, "Đơn thức thu gọn có một hệ số và mỗi biến một lần: (−3x²y)(2xy³) = −6x³y⁴, bậc 3 + 4 = 7."]
        ]);
        return { body, caption };
      }
    };
  })();

  // ---------- Chương II: hằng đẳng thức, phân tích nhân tử ----------

  const differenceOfSquares = {
    title: "Hiệu hai bình phương bằng cắt ghép hình",
    duration: 15000,
    printProgress: 1,
    frame(t) {
      let body = "";
      const cut = P(t, 0.1, 0.24);
      body += rect(30, 60, 120, 70, M, G, 0);
      body += fade(1 - cut, rect(100, 130, 50, 50, LB, BL, 0));
      body += fade(cut * (1 - P(t, 0.3, 0.45)), rect(100, 130, 50, 50, "none", BL, 0, "4 4"));
      body += fade(1 - P(t, 0.3, 0.4), text(90, 50, "A", 14, G) + text(125, 160, "B", 14, BL));
      const m = P(t, 0.3, 0.6);
      const cx = lerp(65, 175, m), cy = lerp(155, 95, m), ang = 90 * m;
      body += `<g transform="translate(${n2(cx)},${n2(cy)}) rotate(${n2(ang)})"><rect x="-35" y="-25" width="70" height="50" fill="${PE}" stroke="${O}" stroke-width="2"/></g>`;
      body += fade(cut * (1 - m), text(70, 100, "A² − B²", 14, I));
      const lab = P(t, 0.6, 0.7);
      body += fade(lab, text(115, 50, "A + B", 14, G) + text(115, 154, "rộng A − B", 12, O) + text(115, 178, "S = (A − B)(A + B)", 13, I));
      body += text(310, 66, "A² − B² = (A − B)(A + B)", 13, G);
      body += fade(P(t, 0.66, 0.74), text(310, 98, "9x² − 16 = (3x)² − 4²", 13, I) + text(310, 120, "= (3x − 4)(3x + 4)", 13, I));
      body += fade(P(t, 0.8, 0.88), text(310, 160, "(A + B)² = A² + 2AB + B²", 12, I) +
        text(310, 182, "(A − B)² = A² − 2AB + B²", 12, I) + text(310, 212, "(2x − 3)² = 4x² − 12x + 9", 13, O));
      const caption = stage(t, [
        [0.1, "Hình vuông cạnh A có diện tích A². Ở góc là hình vuông nhỏ cạnh B."],
        [0.3, "Cắt bỏ hình vuông cạnh B: phần còn lại có diện tích A² − B²."],
        [0.6, "Cắt mảnh dưới (rộng A − B, cao B), xoay rồi ghép sang bên phải."],
        [0.8, "Được hình chữ nhật dài A + B, rộng A − B: A² − B² = (A − B)(A + B). Ví dụ 9x² − 16 = (3x − 4)(3x + 4)."],
        [1.01, "Hằng đẳng thức đúng với mọi giá trị của biến. Bình phương tổng/hiệu có hai bình phương và hai lần tích: (2x − 3)² = 4x² − 12x + 9."]
      ]);
      return { body, caption };
    }
  };

  const cubeOfSum = (() => {
    const cx = [130, 210, 290, 370];
    const bubble = (x, y, v, fill, color) => circle(x, y, 14, fill, color === W ? G : BL, 1.5) + text(x, y + 5, String(v), 14, color);
    return {
      title: "Hệ số 1, 3, 3, 1 của lập phương một tổng",
      duration: 15000,
      printProgress: 1,
      frame(t) {
        let body = text(210, 24, "(A + B)³ = (A + B)²·(A + B)", 15, I);
        const s = P(t, 0.12, 0.34);
        body += fade(1 - s, textR(105, 61, "(A + B)²", 13, I));
        body += fade(s, textR(100, 87, "× A", 14, G) + textR(100, 121, "× B", 14, O) + line(110, 136, 395, 136, I, 1.5));
        [1, 2, 1].forEach((v, k) => {
          body += bubble(cx[k], lerp(56, 82, s), v, M, I);
          body += bubble(lerp(cx[k], cx[k + 1], s), lerp(56, 116, s), v, PE, I);
        });
        const terms = ["A³", "3A²B", "3AB²", "B³"];
        [1, 3, 3, 1].forEach((v, k) => {
          const p = P(t, 0.4 + k * 0.05, 0.48 + k * 0.05);
          body += fade(p, bubble(cx[k], 158, v, G, W) + text(cx[k], 188, terms[k], 14, G));
        });
        body += fade(P(t, 0.4, 0.46), textR(100, 163, "Cộng", 13, I));
        body += fade(P(t, 0.68, 0.76), text(210, 216, "(x + 2)³ = x³ + 3·x²·2 + 3·x·2² + 2³ = x³ + 6x² + 12x + 8", 12, G));
        body += fade(P(t, 0.82, 0.9), text(210, 244, "(2a − 1)³ = 8a³ − 12a² + 6a − 1  (dấu + − + −)", 13, O));
        const caption = stage(t, [
          [0.12, "(A + B)² = A² + 2AB + B² có hệ số 1, 2, 1. Nhân thêm một lần (A + B)."],
          [0.38, "Nhân với A thì số mũ của A tăng; nhân với B thì các hạng tử dịch sang cột có thêm B."],
          [0.66, "Cộng theo cột: 1, 2 + 1 = 3, 1 + 2 = 3, 1. Vậy (A + B)³ = A³ + 3A²B + 3AB² + B³."],
          [0.82, "Áp dụng với A = x, B = 2: (x + 2)³ = x³ + 6x² + 12x + 8."],
          [1.01, "Lập phương một hiệu có dấu luân phiên: (A − B)³ = A³ − 3A²B + 3AB² − B³, ví dụ (2a − 1)³ = 8a³ − 12a² + 6a − 1."]
        ]);
        return { body, caption };
      }
    };
  })();

  const sumDiffCubes = (() => {
    const colX = [125, 215, 305, 395], rowY = [60, 105, 150];
    const heads = ["x²", "+3x", "+9"], rows = ["x", "−3"];
    const prods = [["x³", "3x²", "9x"], ["−3x²", "−9x", "−27"]];
    const cancel = { "3x²": 0, "−3x²": 0, "9x": 1, "−9x": 1 };
    return {
      title: "Hiệu hai lập phương: nhân lại để kiểm tra",
      duration: 14000,
      printProgress: 1,
      frame(t) {
        let body = text(210, 22, "x³ − 27 = x³ − 3³ = (x − 3)(x² + 3x + 9)", 14, I);
        heads.forEach((h, c) => { body += text((colX[c] + colX[c + 1]) / 2, 52, h, 14, G); });
        rows.forEach((r, i) => { body += textR(112, (rowY[i] + rowY[i + 1]) / 2 + 5, r, 14, O); });
        const strike = P(t, 0.54, 0.66);
        prods.forEach((row, i) => row.forEach((v, c) => {
          const k = i * 3 + c, p = P(t, 0.08 + k * 0.07, 0.15 + k * 0.07);
          const x = colX[c], y = rowY[i], w = 90, h = 45, mx = x + w / 2, my = y + h / 2;
          const off = v in cancel;
          body += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${W}" stroke="${I}" stroke-width="1.5"/>`;
          body += fade(p, `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${off && strike > 0 ? (cancel[v] ? LB : PE) : M}" stroke="${I}" stroke-width="1.5"/>` +
            fade(off ? 1 - 0.6 * strike : 1, text(mx, my + 5, v, 15)));
          if (off) body += fade(strike, line(mx - 22, my + 8, mx + 22, my - 8, O, 2));
        }));
        body += fade(P(t, 0.66, 0.74), text(210, 178, "x³ + 3x² + 9x − 3x² − 9x − 27 = x³ − 27 ✓", 13, G));
        body += fade(P(t, 0.78, 0.86), text(210, 204, "A³ − B³ = (A − B)(A² + AB + B²)", 13, I) +
          text(210, 226, "A³ + B³ = (A + B)(A² − AB + B²)", 13, I) +
          text(210, 249, "8y³ + 1 = (2y)³ + 1³ = (2y + 1)(4y² − 2y + 1)", 13, O));
        const caption = stage(t, [
          [0.08, "x³ − 27 là hiệu hai lập phương: x³ − 3³. Nó tách thành nhân tử bậc nhất (x − 3) nhân nhân tử bậc hai."],
          [0.52, "Nhân lại từng cặp hạng tử để kiểm tra: x với x², 3x, 9 rồi −3 với x², 3x, 9."],
          [0.68, "Các cặp đối nhau triệt tiêu: 3x² với −3x², 9x với −9x. Chỉ còn x³ − 27."],
          [1.01, "Tổng/hiệu hai lập phương = (nhân tử bậc nhất)·(nhân tử bậc hai). Ví dụ 8y³ + 1 = (2y + 1)(4y² − 2y + 1)."]
        ]);
        return { body, caption };
      }
    };
  })();

  const squareOfSumReview = {
    title: "Ôn tập: bình phương của một tổng bằng diện tích",
    duration: 14000,
    printProgress: 1,
    frame(t) {
      const x0 = 25, y0 = 40, a = 115, b = 55;
      const pieces = [[x0, y0, a, a, M, "A²", "9"], [x0 + a, y0, b, a, PE, "AB", "6"], [x0, y0 + a, a, b, PE, "AB", "6"], [x0 + a, y0 + a, b, b, LB, "B²", "4"]];
      let body = rect(x0, y0, a + b, a + b, W, I, 0, "5 4");
      body += text(x0 + a / 2, y0 - 8, "A", 13, G) + text(x0 + a + b / 2, y0 - 8, "B", 13, O);
      pieces.forEach(([x, y, w, h, fill, lab, num], k) => {
        const p = P(t, 0.1 + k * 0.1, 0.2 + k * 0.1);
        body += fade(p, `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${I}" stroke-width="1.5"/>` +
          text(x + w / 2, y + h / 2 + 5, lab, 14) + text(x + w / 2, y + h / 2 + 22, `= ${num}`, 11, O));
      });
      body += text(310, 58, "Lấy A = 3, B = 2:", 13, I);
      body += fade(P(t, 0.06, 0.12), text(310, 82, "(A + B)² = 5² = 25", 13, I));
      body += fade(P(t, 0.5, 0.58), text(310, 106, "9 + 6 + 6 + 4 = 25 ✓", 13, G));
      body += fade(P(t, 0.6, 0.68), text(310, 140, "(A + B)² = A² + 2AB + B²", 13, G));
      body += fade(P(t, 0.76, 0.84), text(310, 176, "9x² − 16 = (3x − 4)(3x + 4)", 12, O) +
        text(310, 204, "8y³ + 1 =", 12, O) + text(310, 224, "(2y + 1)(4y² − 2y + 1)", 12, O));
      const caption = stage(t, [
        [0.1, "Hình vuông cạnh A + B. Thử với A = 3, B = 2: diện tích (3 + 2)² = 25."],
        [0.5, "Chia hình vuông: một ô A², hai ô AB, một ô B². Diện tích: 9 + 6 + 6 + 4."],
        [0.76, "Tổng diện tích không đổi nên (A + B)² = A² + 2AB + B² đúng với mọi A, B."],
        [1.01, "Nhận ra hằng đẳng thức để phân tích: 9x² − 16 = (3x − 4)(3x + 4); 8y³ + 1 = (2y + 1)(4y² − 2y + 1)."]
      ]);
      return { body, caption };
    }
  };

  const squareOfDifferenceReview = {
    title: "Ôn tập: bình phương của một hiệu trên lưới ô vuông",
    duration: 15000,
    printProgress: 1,
    frame(t) {
      const x0 = 30, y0 = 50, s = 28;
      const right = P(t, 0.12, 0.26), bottom = P(t, 0.3, 0.44), back = P(t, 0.5, 0.6), keep = P(t, 0.64, 0.72);
      let body = text(100, 30, "A = 5", 13, G) + text(x0 + 4 * s, 44, "B = 2", 11, O);
      for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) {
        const r = j >= 3, d = i >= 3;
        let fill = W;
        if (keep > 0.5 && !r && !d) fill = M;
        if (r && right > 0.5) fill = PE;
        if (d && bottom > 0.5) fill = r ? A : PE;
        if (r && d && back > 0.5) fill = LB;
        body += `<rect x="${x0 + j * s}" y="${y0 + i * s}" width="${s}" height="${s}" fill="${fill}" stroke="${I}" stroke-width="1"/>`;
      }
      body += fade(back, text(x0 + 4 * s, y0 + 4 * s + 5, "+", 18, BL));
      body += fade(keep, rect(x0, y0, 3 * s, 3 * s, "none", G, 0) + rect(x0 + 1.5 * s - 30, y0 + 1.5 * s - 11, 60, 22, W, G, 5) + text(x0 + 1.5 * s, y0 + 1.5 * s + 5, "(A − B)²", 12, G));
      body += text(300, 58, "A² = 25", 13, I);
      body += fade(right, text(300, 82, "− AB = −10", 13, O));
      body += fade(bottom, text(300, 106, "− AB = −10", 13, O));
      body += fade(back, text(300, 130, "+ B² = +4", 13, BL));
      body += fade(keep, text(300, 156, "25 − 20 + 4 = 9 = 3² ✓", 13, G));
      body += fade(P(t, 0.78, 0.86), text(300, 190, "(A − B)² = A² − 2AB + B²", 12, G) +
        text(300, 222, "(2x − 3)² = 4x² − 12x + 9", 13, O));
      const caption = stage(t, [
        [0.12, "Hình vuông 5 × 5 có A² = 25 ô. Ta muốn giữ lại hình vuông cạnh A − B = 3."],
        [0.3, "Bỏ dải bên phải gồm A·B = 10 ô."],
        [0.5, "Bỏ tiếp dải bên dưới gồm A·B = 10 ô. Bốn ô ở góc bị bỏ hai lần!"],
        [0.64, "Vì bỏ góc hai lần nên phải cộng trả lại B² = 4 ô."],
        [0.78, "Còn lại 25 − 20 + 4 = 9 ô, đúng bằng (5 − 2)² = 9."],
        [1.01, "Vậy (A − B)² = A² − 2AB + B², đúng với mọi giá trị. Ví dụ (2x − 3)² = 4x² − 12x + 9."]
      ]);
      return { body, caption };
    }
  };

  const identityTable = (() => {
    const xs = [-1, 0, 1, 2, 3];
    const rows = xs.map(x => {
      const a = 3 * x - 4, b = 3 * x + 4;
      return [minus(x), minus(9 * x * x - 16), `${paren(a)}·${paren(b)} = ${minus(a * b)}`];
    });
    return {
      title: "Hằng đẳng thức đúng với mọi giá trị của biến",
      duration: 14000,
      printProgress: 1,
      frame(t) {
        let body = rect(30, 34, 380, 26, LB, BL, 4) +
          text(60, 52, "x", 13, I) + text(160, 52, "9x² − 16", 13, I) + text(300, 52, "(3x − 4)(3x + 4)", 13, I) + text(390, 52, "=?", 12, I);
        rows.forEach(([x, v1, v2], k) => {
          const p = P(t, 0.08 + k * 0.1, 0.16 + k * 0.1);
          const y = 78 + k * 24;
          body += line(30, y + 8, 410, y + 8, BL, 1);
          body += fade(p, text(60, y + 2, x, 13, O) + text(160, y + 2, v1, 13, G) + text(300, y + 2, v2, 13, G) + text(390, y + 2, "✓", 14, G));
        });
        body += fade(P(t, 0.62, 0.7), text(210, 212, "(3x − 4)(3x + 4) = 9x² + 12x − 12x − 16 = 9x² − 16", 12, I));
        body += fade(P(t, 0.78, 0.86), conclusion(242, "x² − 4 + xy − 2y = (x − 2)(x + 2) + y(x − 2) = (x − 2)(x + y + 2)", 11, O, 404));
        const caption = stage(t, [
          [0.08, "So sánh hai biểu thức 9x² − 16 và (3x − 4)(3x + 4) tại nhiều giá trị của x."],
          [0.6, "Thay từng giá trị x: hai cột luôn bằng nhau."],
          [0.78, "Thử số chỉ để kiểm tra; khai triển mới chứng minh được hai vế bằng nhau với MỌI x."],
          [1.01, "Hằng đẳng thức giúp phân tích nhanh: nhóm x² − 4 = (x − 2)(x + 2) với xy − 2y = y(x − 2) rồi đặt nhân tử chung."]
        ]);
        return { body, caption };
      }
    };
  })();

  const factoring = (() => {
    const t1 = [["2", false], ["3", true], ["x", true], ["x", false]];
    const t2 = [["−3", false], ["3", true], ["x", true], ["y", false]];
    const targetsCommon = [[90, 140], [122, 140]];
    const rest1 = [[182, 140], [214, 140]], rest2 = [[262, 140], [294, 140]];
    return {
      title: "Đặt nhân tử chung ra ngoài",
      duration: 14000,
      printProgress: 1,
      frame(t) {
        let body = text(210, 24, "6x² − 9xy", 17, I);
        body += text(98, 56, "6x² = 2·3·x·x", 12, G) + text(298, 56, "−9xy = (−3)·3·x·y", 12, O);
        const hl = P(t, 0.14, 0.24), m = P(t, 0.34, 0.58);
        const draw = (list, x0, restT) => {
          let ri = 0, ci = 0;
          return list.map(([v, common]) => {
            const from = [x0 + (ri + ci) * 32, 86];
            let to;
            if (common) to = targetsCommon[ci++]; else to = restT[ri++];
            const [x, y] = fly(from, to, m, 20);
            return card(x, y, v, { w: 28, h: 28, size: 14, fill: common && hl > 0.5 ? PE : W, stroke: common && hl > 0.5 ? O : BL });
          }).join("");
        };
        body += draw(t1, 50, rest1) + draw(t2, 250, rest2);
        body += fade(m, text(160, 146, "(", 26, I) + text(318, 146, ")", 26, I));
        body += fade(P(t, 0.62, 0.7), text(210, 186, "6x² − 9xy = 3x(2x − 3y)", 16, G));
        body += fade(P(t, 0.76, 0.84), text(210, 214, "x² − 4 + xy − 2y = (x − 2)(x + 2) + y(x − 2)", 12, I));
        body += fade(P(t, 0.86, 0.92), text(210, 240, "= (x − 2)(x + 2 + y)", 14, O));
        const caption = stage(t, [
          [0.14, "Phân tích thành nhân tử là viết đa thức thành tích. Trước hết viết từng hạng tử dưới dạng tích."],
          [0.34, "Tìm phần chung của hệ số và biến: cả hai hạng tử đều có thừa số 3 và x."],
          [0.62, "Đưa nhân tử chung 3x ra ngoài ngoặc; trong ngoặc là phần còn lại 2x và −3y."],
          [0.76, "6x² − 9xy = 3x(2x − 3y). Nhân lại để kiểm tra: 3x·2x − 3x·3y = 6x² − 9xy."],
          [1.01, "Khi không có nhân tử chung ngay, nhóm hạng tử và dùng hằng đẳng thức: x² − 4 + xy − 2y = (x − 2)(x + y + 2)."]
        ]);
        return { body, caption };
      }
    };
  })();

  // ---------- Chương V: dữ liệu và biểu đồ ----------

  const dataClassify = (() => {
    const cards = [["Số sách mượn", "3 quyển", 0, [75, 170]], ["Thời gian đọc", "1,5 giờ", 1, [210, 170]],
      ["Môn yêu thích", "Toán", 2, [345, 155]], ["Xếp loại", "Tốt", 2, [345, 196]]];
    const temps = [24, 26, 250, 25];
    const sx = v => 40 + v * 340 / 260;
    return {
      title: "Phân loại dữ liệu và kiểm tra tính hợp lí",
      duration: 16000,
      printProgress: 1,
      frame(t) {
        let body = "";
        const s1 = 1 - P(t, 0.52, 0.58);
        if (s1 > 0) {
          let g = "";
          const titles = [["Số rời rạc (đếm)", G], ["Số liên tục (đo)", BL], ["Không là số", O]];
          titles.forEach(([lab, col], b) => { g += rect(10 + b * 135, 114, 130, 106, W, col, 10, "5 4") + text(75 + b * 135, 132, lab, 12, col); });
          cards.forEach(([l1, l2, b, to], k) => {
            const p = P(t, 0.08 + k * 0.1, 0.2 + k * 0.1);
            const [x, y] = fly([54 + k * 104, 52], to, p, 20);
            const col = p >= 1 ? titles[b][1] : I;
            g += `<g transform="translate(${n2(x)},${n2(y)})">` + rect(-48, -17, 96, 36, p >= 1 ? PALE : LB, col, 7) +
              text(0, -3, l1, 11, I) + text(0, 13, l2, 12, col) + "</g>";
          });
          body += fade(s1, g);
        }
        const s2 = P(t, 0.56, 0.62);
        if (s2 > 0) {
          let g = text(210, 28, "Phiếu đo nhiệt độ phòng (°C)", 14, I);
          g += line(40, 160, 380, 160, I, 2);
          [0, 50, 100, 150, 200, 250].forEach(v => { g += line(sx(v), 155, sx(v), 165, I, 1.5) + text(sx(v), 182, String(v), 11, I); });
          g += rect(sx(15), 150, sx(40) - sx(15), 20, M, G, 3) + text(sx(28), 140, "hợp lí", 11, G);
          temps.forEach((v, k) => {
            const p = P(t, 0.64 + k * 0.04, 0.72 + k * 0.04);
            const bad = v > 100;
            g += card(90 + k * 80, 66, `${v}`, { w: 50, h: 28, fill: bad ? PE : W, stroke: bad ? O : BL });
            const [x, y] = fly([90 + k * 80, 82], [sx(v), 160 - (k === 3 ? 0 : 0)], p, 0);
            if (p > 0) g += circle(x, y, 6, bad ? O : G, I, 1);
          });
          g += fade(P(t, 0.82, 0.88), text(sx(250), 136, "?", 18, O) + conclusion(226, "250 °C bất thường → xác minh trước khi phân tích", 13, O, 360));
          body += fade(s2, g);
        }
        const caption = stage(t, [
          [0.08, "Dữ liệu thu được bằng quan sát, hỏi, đo đạc... có thể là số hoặc không phải số."],
          [0.3, "Số sách là kết quả ĐẾM: số rời rạc. Thời gian đọc là kết quả ĐO: số liên tục."],
          [0.56, "Môn yêu thích, xếp loại không phải số (xếp loại Tốt/Khá có thứ tự)."],
          [0.82, "Đánh dấu các số đo 24, 26, 250, 25 °C lên trục: ba giá trị nằm trong khoảng hợp lí."],
          [1.01, "250 °C nằm quá xa khoảng hợp lí của nhiệt độ phòng: cần kiểm tra lại trước khi phân tích."]
        ]);
        return { body, caption };
      }
    };
  })();

  const chooseChart = {
    title: "Chọn biểu đồ theo mục đích",
    duration: 16000,
    printProgress: 1,
    frame(t) {
      const vals = [12, 18, 15], bx = [75, 125, 175], base = 190, k = 7;
      let body = line(40, base, 212, base, I, 2) + line(40, base, 40, 48, I, 2);
      [0, 5, 10, 15, 20].forEach(v => { body += textR(34, base - v * k + 4, String(v), 11, I); });
      const lineMode = P(t, 0.34, 0.42);
      body += text(126, 32, lineMode > 0.5 ? "Đoạn thẳng: theo dõi thay đổi" : "Cột: so sánh các tháng", 12, lineMode > 0.5 ? O : G);
      vals.forEach((v, i) => {
        const p = P(t, 0.05 + i * 0.07, 0.15 + i * 0.07);
        const h = v * k * p;
        body += `<rect x="${bx[i] - 15}" y="${n2(base - h)}" width="30" height="${n2(h)}" fill="${M}" stroke="${G}" stroke-width="1.5" opacity="${n2(1 - 0.7 * lineMode)}"/>`;
        body += fade(p, text(bx[i], base - h - 6, String(v), 12, G)) + text(bx[i], 206, `T${i + 1}`, 11, I);
      });
      const pts = vals.map((v, i) => [bx[i], base - v * k]);
      [0, 1].forEach(s => {
        const p = P(t, 0.42 + s * 0.08, 0.5 + s * 0.08);
        if (p > 0) body += line(pts[s][0], pts[s][1], lerp(pts[s][0], pts[s + 1][0], p), lerp(pts[s][1], pts[s + 1][1], p), O, 3);
      });
      body += fade(lineMode, pts.map(([x, y]) => circle(x, y, 5, O, I, 1)).join(""));
      body += fade(P(t, 0.58, 0.64), text(90, 76, "+6", 13, O) + text(152, 62, "−3", 13, O));
      const pie = P(t, 0.64, 0.8);
      body += fade(P(t, 0.6, 0.66), text(325, 32, "40 bạn, 10 bạn đọc truyện", 12, I) + circle(325, 115, 62, LB, BL, 1.5));
      body += sector(325, 115, 62, -90, -90 + 90 * pie, A);
      body += fade(phase(t, 0.78, 0.82), text(348, 98, "90°", 13, I));
      body += fade(P(t, 0.82, 0.9), text(325, 210, "10/40 = 25% ; 25%·360° = 90°", 12, G));
      const caption = stage(t, [
        [0.3, "Số sách đọc trong ba tháng là 12, 18, 15. Biểu đồ cột giúp so sánh nhanh các tháng."],
        [0.62, "Muốn theo dõi sự thay đổi theo thời gian, dùng biểu đồ đoạn thẳng: tăng 6 rồi giảm 3."],
        [0.82, "Muốn thể hiện một phần trong tổng, dùng biểu đồ quạt tròn: 10 trong 40 bạn."],
        [1.01, "10/40 = 25% nên góc quạt là 25%·360° = 90°. Chọn bảng, biểu đồ theo mục đích biểu diễn."]
      ]);
      return { body, caption };
    }
  };

  const analyseChart = {
    title: "Phân tích số liệu: trung bình và phần trăm tăng",
    duration: 15000,
    printProgress: 1,
    frame(t) {
      const base = 200, bh = 8, bw = 34, xs = [60, 120, 180];
      let body = text(120, 30, "Vé bán 3 ngày: 8, 12, 16", 13, I) + line(30, base, 212, base, I, 2);
      const counts = [8, 12, 16];
      const moves = [0, 1, 2, 3].map(k => P(t, 0.24 + k * 0.07, 0.34 + k * 0.07));
      const done = moves.filter(p => p >= 1).length;
      for (let d = 0; d < 3; d++) {
        for (let l = 0; l < counts[d]; l++) {
          if (d === 2 && l >= 12) continue;
          body += `<rect x="${xs[d] - bw / 2}" y="${base - (l + 1) * bh}" width="${bw}" height="${bh}" fill="${M}" stroke="${G}" stroke-width="1"/>`;
        }
        body += text(xs[d], 214, `Ngày ${d + 1}`, 11, I);
      }
      moves.forEach((p, k) => {
        const from = [xs[2], base - (15 - k + 0.5) * bh], to = [xs[0], base - (8 + k + 0.5) * bh];
        const [x, y] = fly(from, to, p, 30);
        body += `<rect x="${n2(x - bw / 2)}" y="${n2(y - bh / 2)}" width="${bw}" height="${bh}" fill="${PE}" stroke="${O}" stroke-width="1"/>`;
      });
      const shown = [8 + done, 12, 16 - done];
      shown.forEach((v, d) => { body += text(xs[d], base - v * bh - 6, String(v), 12, d === 1 ? I : O); });
      body += fade(P(t, 0.56, 0.62), line(36, base - 12 * bh, 208, base - 12 * bh, O, 2, "6 4"));
      body += fade(P(t, 0.58, 0.64), text(120, 240, "(8 + 12 + 16) : 3 = 12", 13, G));
      const r = P(t, 0.64, 0.7);
      if (r > 0) {
        let g = text(330, 30, "Người tham gia: 20 → 25", 13, I) + line(250, base, 410, base, I, 2);
        g += rect(270, base - 80, 40, 80, M, G, 0) + text(290, base - 86, "20", 12, G) + text(290, 214, "Lần 1", 11, I);
        const grow = P(t, 0.7, 0.8);
        g += rect(350, base - 80, 40, 80, M, G, 0) + text(370, 214, "Lần 2", 11, I);
        if (grow > 0) g += rect(350, base - 80 - 20 * grow, 40, 20 * grow, PE, O, 0);
        g += fade(grow, text(370, base - 106, "25", 12, O) + text(405, base - 86, "+5", 12, O));
        g += fade(P(t, 0.82, 0.9), text(330, 240, "5/20 = 25%", 14, G));
        body += fade(r, g);
      }
      const caption = stage(t, [
        [0.24, "Ba ngày bán được 8, 12, 16 vé. Phân tích là tính các đại lượng phù hợp, ví dụ số trung bình."],
        [0.56, "San đều: chuyển 4 vé từ ngày 3 sang ngày 1, mọi cột đều cao 12."],
        [0.64, "Trung bình (8 + 12 + 16) : 3 = 12 vé mỗi ngày."],
        [0.82, "So sánh hai lần: số người tăng từ 20 lên 25, tức tăng 5 người."],
        [1.01, "Phần trăm tăng = 5 : 20 = 25%. Kết luận chỉ đúng với dữ liệu đã có, không suy rộng tùy tiện."]
      ]);
      return { body, caption };
    }
  };

  const dataReview = {
    title: "Ôn tập: thu thập dữ liệu bằng phiếu hỏi",
    duration: 15000,
    printProgress: 1,
    frame(t) {
      const methods = ["Quan sát", "Hỏi (phiếu)", "Đo đạc", "Nguồn sẵn có"];
      const hl = P(t, 0.04, 0.1);
      let body = "";
      methods.forEach((m, k) => {
        const on = k === 1 && hl > 0.5;
        body += card(58 + k * 101, 28, m, { w: 94, h: 26, size: 12, fill: on ? PE : W, stroke: on ? O : BL });
      });
      const panels = [[30, 20, "Đợt 1", 0.12, 0.38], [225, 25, "Đợt 2", 0.4, 0.62]];
      panels.forEach(([x0, n, lab, a, b]) => {
        body += rect(x0, 52, 165, 140, W, BL, 10, "5 4") + text(x0 + 82, 70, lab, 12, I);
        for (let k = 0; k < n; k++) {
          const p = phase(t, a + (b - a) * k / n, a + (b - a) * (k + 1) / n);
          if (p <= 0) continue;
          const extra = k >= 20;
          body += circle(x0 + 38 + (k % 5) * 22, 84 + Math.floor(k / 5) * 20, 7 * Math.min(1, p * 1.5), extra ? A : G, I, 1);
        }
        body += fade(phase(t, b - 0.02, b), text(x0 + 82, 186, `${n} người`, 12, n > 20 ? O : G));
      });
      body += fade(P(t, 0.66, 0.74), text(210, 216, "Tăng 5 người: 5/20 = 25%", 14, G));
      body += fade(P(t, 0.8, 0.88), text(210, 248, "Số người là dữ liệu số rời rạc (đếm được)", 13, O));
      const caption = stage(t, [
        [0.12, "Có nhiều cách thu thập dữ liệu: quan sát, hỏi, đo đạc, dùng nguồn sẵn có. Ở đây ta dùng phiếu hỏi."],
        [0.64, "Đếm số người tham gia câu lạc bộ: đợt 1 có 20 người, đợt 2 có 25 người."],
        [0.8, "So sánh: tăng 5 người, phần trăm tăng là 5 : 20 = 25%."],
        [1.01, "Số người là kết quả đếm nên là số rời rạc. Kết luận chỉ áp dụng cho câu lạc bộ đã khảo sát."]
      ]);
      return { body, caption };
    }
  };

  const dataFinal = {
    title: "Quy trình thống kê: thu thập, biểu diễn, phân tích",
    duration: 15000,
    printProgress: 1,
    frame(t) {
      const xs = [10, 145, 280], titles = ["1. Thu thập", "2. Biểu diễn", "3. Phân tích"];
      const on = [P(t, 0.02, 0.08), P(t, 0.3, 0.36), P(t, 0.56, 0.62)];
      let body = "";
      xs.forEach((x, k) => {
        body += rect(x, 44, 130, 160, on[k] > 0.5 ? PALE : W, on[k] > 0.5 ? O : BL, 10) + text(x + 65, 64, titles[k], 13, on[k] > 0.5 ? O : I);
      });
      body += fade(on[1], arrow(140, 124, 147, 124)) + fade(on[2], arrow(275, 124, 282, 124));
      const data = [["An", 2], ["Bình", 4], ["Chi", 3]];
      data.forEach(([n, v], k) => {
        body += fade(P(t, 0.08 + k * 0.06, 0.14 + k * 0.06), text(75, 96 + k * 24, `${n}: ${v} quyển`, 12, I));
      });
      body += fade(P(t, 0.26, 0.3), text(75, 180, "số rời rạc", 12, G));
      data.forEach(([n, v], k) => {
        const p = P(t, 0.36 + k * 0.05, 0.46 + k * 0.05), x = 180 + k * 30, h = v * 22 * p;
        body += `<rect x="${x - 11}" y="${n2(180 - h)}" width="22" height="${n2(h)}" fill="${M}" stroke="${G}" stroke-width="1.5"/>`;
        body += fade(p, text(x, 175 - h, String(v), 11, G)) + text(x, 195, n, 11, I);
      });
      body += line(162, 180, 263, 180, I, 1.5);
      const lines = ["TB: 9 : 3 = 3 quyển", "Bình mượn nhiều nhất", "Chỉ kết luận", "cho 3 bạn này"];
      lines.forEach((l, k) => { body += fade(P(t, 0.62 + k * 0.05, 0.68 + k * 0.05), text(345, 100 + k * 24, l, 11, k < 2 ? G : O)); });
      body += fade(P(t, 0.86, 0.92), conclusion(236, "Thu thập → Biểu diễn → Phân tích", 14, G, 300));
      const caption = stage(t, [
        [0.3, "Thu thập: hỏi số sách mỗi bạn mượn (An 2, Bình 4, Chi 3) — đây là dữ liệu số rời rạc."],
        [0.56, "Biểu diễn: biểu đồ cột phù hợp để so sánh số sách của các bạn."],
        [0.86, "Phân tích: tính trung bình 9 : 3 = 3 quyển, Bình mượn nhiều nhất; kết luận trong phạm vi dữ liệu."],
        [1.01, "Thống kê gồm thu thập và phân loại dữ liệu, chọn bảng/biểu đồ phù hợp, rồi so sánh và kết luận hợp lí."]
      ]);
      return { body, caption };
    }
  };

  // ---------- Hoạt động thực hành ----------

  const compoundInterest = {
    title: "Lãi kép: lãi nhập vào vốn sau mỗi kì",
    duration: 15000,
    printProgress: 1,
    frame(t) {
      const xs = [70, 210, 350], amounts = ["2 000 000", "2 100 000", "2 205 000"];
      const show = [1, P(t, 0.26, 0.32), P(t, 0.52, 0.58)];
      let body = text(210, 24, "Vốn 2 000 000 đồng, lãi 5% mỗi năm", 14, I);
      xs.forEach((x, k) => {
        body += fade(show[k], rect(x - 52, 50, 104, 52, k === 2 ? PALE : M, k === 2 ? O : G, 9) +
          text(x, 70, `Năm ${k}`, 11, I) + text(x, 92, amounts[k], 14, k === 2 ? O : G));
      });
      [0, 1].forEach(k => {
        const p = P(t, 0.1 + k * 0.26, 0.24 + k * 0.26);
        if (p > 0) body += arrow(xs[k] + 54, 76, lerp(xs[k] + 54, xs[k + 1] - 54, p), 76);
        body += fade(p, text((xs[k] + xs[k + 1]) / 2, 120, "× 1,05", 12, O));
      });
      body += fade(P(t, 0.3, 0.36), text(210, 142, "+100 000", 13, O));
      body += fade(P(t, 0.56, 0.62), text(350, 142, "+105 000", 13, O) + text(350, 160, "(có 5 000 lãi của lãi)", 11, O));
      body += fade(P(t, 0.66, 0.74), text(210, 194, "A = P(1 + r)^n = 2 000 000·1,05² = 2 205 000", 13, G));
      body += fade(P(t, 0.8, 0.88), conclusion(234, "1 000 000·1,1³ = 1 331 000 → tổng lãi 331 000 đồng", 13, I, 390));
      const caption = stage(t, [
        [0.1, "Năm 0: vốn P = 2 000 000 đồng, lãi suất r = 5% = 0,05 mỗi năm, không rút tiền."],
        [0.32, "Cuối năm 1: lãi 5% là 100 000 đồng được cộng vào vốn: 2 000 000·1,05 = 2 100 000."],
        [0.64, "Cuối năm 2: tính lãi trên số tiền mới nên lãi là 105 000 đồng (thêm 5 000 lãi của lãi)."],
        [0.8, "Mỗi kì nhân thêm (1 + r), sau n kì: A = P(1 + r)^n."],
        [1.01, "Vốn 1 000 000 đồng, lãi 10% mỗi kì, 3 kì: 1 000 000·1,1³ = 1 331 000, tổng lãi 331 000 đồng."]
      ]);
      return { body, caption };
    }
  };

  const casPractice = {
    title: "Tính toán đa thức bằng công cụ và tự kiểm tra",
    duration: 15000,
    printProgress: 1,
    frame(t) {
      let body = rect(28, 30, 364, 186, W, BL, 10) + `<rect x="29" y="31" width="362" height="22" rx="9" fill="${LB}"/>` +
        textL(42, 47, "Cửa sổ đại số (mô phỏng)", 12, I);
      const l1 = "Khai triển((t + 3)(t − 2))", l2 = "Phân tích(t² − 6t + 9)";
      body += textL(44, 80, typed(l1, P(t, 0.04, 0.18)), 14, I);
      body += fade(P(t, 0.2, 0.26), textL(44, 104, "→ t² + t − 6", 15, G));
      body += fade(P(t, 0.3, 0.38), textL(44, 130, "Thử t = 1: (1 + 3)(1 − 2) = −4 ; 1 + 1 − 6 = −4 ✓", 12, O));
      body += textL(44, 164, typed(l2, P(t, 0.46, 0.58)), 14, I);
      body += fade(P(t, 0.6, 0.66), textL(44, 190, "→ (t − 3)²", 15, G));
      body += fade(P(t, 0.74, 0.82), conclusion(240, "Kiểm tra: (t − 3)² = t² − 6t + 9 ✓ (khai triển ngược)", 13, G, 380));
      const caption = stage(t, [
        [0.2, "Công cụ đại số có thể khai triển đa thức. Gõ lệnh khai triển (t + 3)(t − 2)."],
        [0.3, "Máy cho kết quả t² + t − 6, giống như nhân từng hạng tử trên giấy."],
        [0.46, "Thay thử t = 1 vào hai vế: đều bằng −4. Thử số chỉ phát hiện sai, không chứng minh đúng với mọi t."],
        [0.74, "Lệnh phân tích cho t² − 6t + 9 = (t − 3)²."],
        [1.01, "Tự kiểm tra bằng phép biến đổi: (t − 3)² = t² − 6t + 9. Không chỉ tin vào màn hình."]
      ]);
      return { body, caption };
    }
  };

  const climate = {
    title: "Đọc biểu đồ khí hậu: lượng mưa và nhiệt độ",
    duration: 15000,
    printProgress: 1,
    frame(t) {
      const base = 186, top = 46, H = base - top;
      const rain = [40, 80, 120], temp = [18, 24, 27], xs = [130, 200, 270];
      const ry = v => base - v * H / 140, ty = v => base - v * H / 30;
      let body = line(80, base, 320, base, I, 2) + line(80, base, 80, top, BL, 2) + line(320, base, 320, top, O, 2);
      body += textL(60, 36, "Mưa (mm)", 11, BL) + textR(360, 36, "Nhiệt độ (°C)", 11, O);
      [0, 40, 80, 120].forEach(v => { body += textR(74, ry(v) + 4, String(v), 11, BL); });
      [0, 10, 20, 30].forEach(v => { body += textL(326, ty(v) + 4, String(v), 11, O); });
      rain.forEach((v, k) => {
        const p = P(t, 0.06 + k * 0.07, 0.16 + k * 0.07), h = (base - ry(v)) * p;
        body += `<rect x="${xs[k] - 20}" y="${n2(base - h)}" width="40" height="${n2(h)}" fill="${LB}" stroke="${BL}" stroke-width="1.5"/>`;
        body += fade(p, text(xs[k], base - 8, String(v), 12, I)) + text(xs[k], 202, `Tháng ${k + 1}`, 11, I);
      });
      [0, 1].forEach(s => {
        const p = P(t, 0.36 + s * 0.08, 0.44 + s * 0.08);
        if (p > 0) body += line(xs[s], ty(temp[s]), lerp(xs[s], xs[s + 1], p), lerp(ty(temp[s]), ty(temp[s + 1]), p), O, 3);
      });
      temp.forEach((v, k) => {
        const p = P(t, 0.34 + k * 0.08, 0.38 + k * 0.08);
        body += fade(p, circle(xs[k], ty(v), 5, O, I, 1) + text(xs[k] - 22, ty(v) - 8, `${v}°`, 12, O));
      });
      body += fade(P(t, 0.6, 0.68), text(210, 226, "Nhiệt độ TB: 69 : 3 = 23 °C ; biên độ: 27 − 18 = 9 °C", 12, O));
      body += fade(P(t, 0.76, 0.84), text(210, 250, "Mưa: 120 : (40 + 80 + 120) = 120 : 240 = 50%", 12, BL));
      const caption = stage(t, [
        [0.32, "Dữ liệu giả lập 3 tháng. Lượng mưa (mm) vẽ bằng cột, đọc theo trục bên trái."],
        [0.6, "Nhiệt độ (°C) vẽ bằng đoạn thẳng, đọc theo trục bên phải: 18, 24, 27 °C."],
        [0.76, "Nhiệt độ trung bình (18 + 24 + 27) : 3 = 23 °C; biên độ nhiệt 27 − 18 = 9 °C."],
        [1.01, "Tổng lượng mưa 240 mm, tháng cuối chiếm 50%. Đọc đúng đơn vị: không lẫn lượng mưa với nhiệt độ."]
      ]);
      return { body, caption };
    }
  };

  window.GeometryDefinitions.register(8, {
    "g8-v1-b1": monomialProduct,
    "g8-v1-b2": polynomial,
    "g8-v1-b3": addSubtract,
    "g8-v1-c1-review-4": chapter1Review,
    "g8-v1-b4": polyMultiply,
    "g8-v1-b5": polyDivide,
    "g8-v1-c1-review-7": chapter1Practice,
    "g8-v1-c1-review-8": chapter1Final,
    "g8-v1-b6": differenceOfSquares,
    "g8-v1-b7": cubeOfSum,
    "g8-v1-b8": sumDiffCubes,
    "g8-v1-c2-review-4": squareOfSumReview,
    "g8-v1-b9": factoring,
    "g8-v1-c2-review-6": squareOfDifferenceReview,
    "g8-v1-c2-review-7": identityTable,
    "g8-v1-b18": dataClassify,
    "g8-v1-b19": chooseChart,
    "g8-v1-b20": analyseChart,
    "g8-v1-c5-review-4": dataReview,
    "g8-v1-c5-review-5": dataFinal,
    "g8-v1-c6-activity-1": compoundInterest,
    "g8-v1-c6-activity-2": casPractice,
    "g8-v1-c6-activity-4": climate
  });
})();
