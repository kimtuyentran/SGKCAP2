(() => {
  "use strict";

  // Animated definitions for grade 9, volume 1 (algebra lessons); reuses the GeometryDefinitions player.
  const G = "#16766a", O = "#94520f", I = "#213c44", M = "#dceee3", B = "#e3edf7", A = "#e4ac62", U = "#829ebe";
  const W = "#ffffff", P = "#fff7e8", R = "#b4472f";
  const lerp = (a, b, t) => a + (b - a) * t;
  const phase = (t, start, end) => Math.max(0, Math.min(1, (t - start) / (end - start)));
  const ease = t => t * t * (3 - 2 * t);
  const text = (x, y, value, size = 14, color = I) => window.MathFormat.svgText(x, y, value, size, color, "middle");
  const textL = (x, y, value, size = 14, color = I) => window.MathFormat.svgText(x, y, value, size, color, "start");
  const rect = (x, y, w, h, fill = M, stroke = G, rx = 8, dash = "") =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="2"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const line = (x1, y1, x2, y2, color = G, width = 2, dash = "") =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const dot = (x, y, r = 5, fill = G, stroke = I) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`;
  const fade = (op, inner) => op <= 0 ? "" : op >= 1 ? inner : `<g opacity="${op.toFixed(3)}">${inner}</g>`;
  const arrow = (x1, y1, x2, y2, color = G, width = 2) => {
    const a = Math.atan2(y2 - y1, x2 - x1), s = 8;
    const p1 = [x2 - s * Math.cos(a - 0.45), y2 - s * Math.sin(a - 0.45)];
    const p2 = [x2 - s * Math.cos(a + 0.45), y2 - s * Math.sin(a + 0.45)];
    return line(x1, y1, x2, y2, color, width) +
      `<polygon points="${x2},${y2} ${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}" fill="${color}"/>`;
  };
  const pick = (t, stages) => stages.reduce((cap, [start, value]) => t >= start ? value : cap, stages[0][1]);
  const num = v => {
    const r = Math.round(v * 10) / 10;
    const s = Number.isInteger(r) ? String(Math.abs(r)) : Math.abs(r).toFixed(1).replace(".", ",");
    return (r < 0 ? "−" : "") + s;
  };
  const conclusion = (y, lines, op = 1, x = 22, w = 376) => fade(op,
    rect(x, y, w, 10 + lines.length * 20, P, O) + lines.map((s, i) => text(x + w / 2, y + 20 + i * 20, s, 13, I)).join(""));
  // Stepping through integer positions: returns {pos, value} where value is the integer currently reached.
  const stepper = (p, from, to) => {
    const k = p * (to - from), i = Math.min(to - from, Math.floor(k));
    const pos = from + i + ease(Math.min(1, k - i));
    return { pos, value: Math.round(pos) };
  };

  function numberLine(x0, x1, y, min, max, every = 1, color = I) {
    const X = v => x0 + (v - min) / (max - min) * (x1 - x0);
    let svg = arrow(x0 - 8, y, x1 + 12, y, color, 1.6);
    for (let v = min; v <= max; v++) {
      const big = v % every === 0;
      svg += line(X(v), y - (big ? 5 : 3), X(v), y + (big ? 5 : 3), color, 1.2);
      if (big) svg += text(X(v), y + 19, num(v), 11, color);
    }
    return { X, svg };
  }

  function plane(px, py, pw, ph, xmin, xmax, ymin, ymax, xstep = 1, ystep = 1) {
    const X = x => px + (x - xmin) / (xmax - xmin) * pw;
    const Y = y => py + ph - (y - ymin) / (ymax - ymin) * ph;
    let svg = `<rect x="${px}" y="${py}" width="${pw}" height="${ph}" fill="#f7fbf9" stroke="#cfe0d8"/>`;
    for (let x = Math.ceil(xmin / xstep) * xstep; x <= xmax; x += xstep) {
      svg += line(X(x), py, X(x), py + ph, "#dbe7e2", 1);
      if (x !== 0) svg += text(X(x), Y(0) + 14, num(x), 11, "#52666c");
    }
    for (let y = Math.ceil(ymin / ystep) * ystep; y <= ymax; y += ystep) {
      svg += line(px, Y(y), px + pw, Y(y), "#dbe7e2", 1);
      if (y !== 0) svg += text(X(0) - 10, Y(y) + 4, num(y), 11, "#52666c");
    }
    svg += arrow(px, Y(0), px + pw + 6, Y(0), I, 1.4) + arrow(X(0), py + ph, X(0), py - 6, I, 1.4) +
      text(px + pw + 4, Y(0) - 8, "x", 12) + text(X(0) + 10, py - 2, "y", 12) + text(X(0) - 8, Y(0) + 14, "O", 11);
    // Clip the line through point p with direction d to the visible window.
    const clip = (p, d) => {
      let lo = -Infinity, hi = Infinity;
      [[p[0], d[0], xmin, xmax], [p[1], d[1], ymin, ymax]].forEach(([q, dq, a, b]) => {
        if (Math.abs(dq) < 1e-9) return;
        const t1 = (a - q) / dq, t2 = (b - q) / dq;
        lo = Math.max(lo, Math.min(t1, t2));
        hi = Math.min(hi, Math.max(t1, t2));
      });
      return [[p[0] + lo * d[0], p[1] + lo * d[1]], [p[0] + hi * d[0], p[1] + hi * d[1]]];
    };
    // ax + by = c drawn progressively (prog in 0..1).
    const draw = (seg, prog, color, width = 2.5) => prog <= 0 ? "" : line(
      X(seg[0][0]), Y(seg[0][1]),
      X(lerp(seg[0][0], seg[1][0], prog)), Y(lerp(seg[0][1], seg[1][1], prog)), color, width);
    const abc = (a, b, c) => clip(Math.abs(b) > 1e-9 ? [0, c / b] : [c / a, 0], [b, -a]);
    return { X, Y, svg, clip, draw, abc };
  }

  // ---------- Bài 1: phương trình bậc nhất hai ẩn, nghiệm của hệ ----------
  const b1 = {
    title: "Nghiệm của hệ là điểm chung của hai đường thẳng",
    duration: 15000,
    printProgress: 1,
    frame(t) {
      const pl = plane(25, 30, 210, 210, -1, 6, -1, 6);
      const l1 = pl.abc(1, 1, 5), l2 = pl.abc(1, -1, 1);
      let body = pl.svg + pl.draw(l1, ease(phase(t, 0.03, 0.12)), G) + pl.draw(l2, ease(phase(t, 0.45, 0.55)), O);
      body += textL(252, 40, "Phương trình ax + by = c", 13, I);
      body += textL(252, 60, "(a, b không đồng thời bằng 0)", 11, "#52666c");
      const s1 = stepper(phase(t, 0.12, 0.42), 0, 5);
      if (t >= 0.12) {
        body += textL(252, 88, "x + y = 5", 14, G);
        for (let k = 0; k <= s1.value; k++) {
          body += dot(pl.X(k), pl.Y(5 - k), 3.5, G);
          body += textL(252 + (k % 3) * 52, 110 + Math.floor(k / 3) * 20, `(${k}; ${5 - k})`, 12, G);
        }
        if (t < 0.45) body += dot(pl.X(s1.pos), pl.Y(5 - s1.pos), 7, A);
      }
      const s2 = stepper(phase(t, 0.55, 0.72), 1, 4);
      if (t >= 0.55) {
        body += textL(252, 160, "x − y = 1", 14, O);
        for (let k = 1; k <= s2.value; k++) {
          body += dot(pl.X(k), pl.Y(k - 1), 3.5, O);
          body += textL(252 + ((k - 1) % 2) * 52, 178 + Math.floor((k - 1) / 2) * 18, `(${k}; ${k - 1})`, 12, O);
        }
        if (t < 0.75) body += dot(pl.X(s2.pos), pl.Y(s2.pos - 1), 7, A);
      }
      const fin = phase(t, 0.76, 0.86);
      if (fin > 0) {
        const r = 7 + 4 * Math.sin(t * 60);
        body += `<circle cx="${pl.X(3)}" cy="${pl.Y(2)}" r="${r.toFixed(1)}" fill="none" stroke="${R}" stroke-width="2.5" opacity="${fin}"/>` +
          fade(fin, line(pl.X(3), pl.Y(2), pl.X(3), pl.Y(0), R, 1.2, "4 3") + line(pl.X(3), pl.Y(2), pl.X(0), pl.Y(2), R, 1.2, "4 3") +
            text(pl.X(3) + 26, pl.Y(2) - 8, "(3; 2)", 13, R)) +
          fade(fin, rect(248, 204, 164, 46, P, O) + text(330, 222, "3 + 2 = 5 ✓ ; 3 − 2 = 1 ✓", 12) + text(330, 242, "Nghiệm của hệ: (3; 2)", 13, R));
      }
      const caption = pick(t, [
        [0, "Mỗi phương trình ax + by = c có vô số nghiệm; các nghiệm vẽ thành một đường thẳng."],
        [0.12, "Thử các cặp số thỏa x + y = 5: (0; 5), (1; 4), (2; 3)… Mọi điểm này nằm trên đường thẳng màu xanh."],
        [0.45, "Thêm phương trình x − y = 1: các nghiệm của nó nằm trên đường thẳng màu cam."],
        [0.76, "Cặp (3; 2) thỏa đồng thời cả hai phương trình, đó là nghiệm của hệ: điểm chung của hai đường thẳng."]
      ]);
      return { body, caption };
    }
  };

  // ---------- Bài 2: giải hệ bằng cộng đại số và thế ----------
  const b2 = {
    title: "Cộng đại số: khử ẩn y để tìm x",
    duration: 15000,
    printProgress: 1,
    frame(t) {
      const cx = 150, cy = 210, cc = 275, r1 = 62, r2 = 98, r3 = 142, r4 = 178;
      let body = text(210, 24, "Giải hệ: x + y = 7 và 2x − y = 5", 14, I);
      body += `<path d="M 112 48 Q 102 80 112 110" fill="none" stroke="${I}" stroke-width="2"/>`;
      body += text(cx, r1, "x", 16) + text(cy, r1, "+ y", 16, G) + text(cc, r1, "= 7", 16);
      body += text(cx, r2, "2x", 16) + text(cy, r2, "− y", 16, O) + text(cc, r2, "= 5", 16);
      const plus = phase(t, 0.08, 0.14);
      body += fade(plus, text(92, 116, "+", 20, R) + line(120, 114, 310, 114, I, 1.5));
      const m = ease(phase(t, 0.16, 0.4));
      if (m > 0 && m < 1) {
        body += text(cx - 18 * m, lerp(r1, r3, m), "x", 16, U) + text(cx + 10 * m, lerp(r2, r3, m), "2x", 16, U);
        body += text(lerp(cy, 210, m), lerp(r1, r3, m), "+ y", 16, G) + text(cy, lerp(r2, r3, m), "− y", 16, O);
        body += text(cc - 10 * m, lerp(r1, r3, m), "7", 16, U) + text(cc + 10 * m, lerp(r2, r3, m), "5", 16, U);
      }
      const merged = phase(t, 0.38, 0.46);
      if (merged > 0) {
        const pop = Math.sin(Math.PI * phase(t, 0.38, 0.5));
        body += fade(merged, text(cx, r3, "3x", 16, I) + text(cc, r3, "= 12", 16, I));
        body += fade(pop, text(cy, r3, "y − y = 0", 12, R));
      }
      body += fade(phase(t, 0.5, 0.58), arrow(300, r3 - 5, 330, r3 - 5, G) + text(370, r3, "x = 4", 16, G));
      body += fade(phase(t, 0.6, 0.7), text(210, r4, "Thế x = 4 vào x + y = 7: y = 7 − 4 = 3", 14, I));
      body += conclusion(196, ["Nghiệm của hệ: (x; y) = (4; 3)", "Cách thế: y = 2x ⇒ x + 2x = 9 ⇒ x = 3, y = 6"], phase(t, 0.78, 0.88));
      const caption = pick(t, [
        [0, "Hai phương trình có hệ số của y đối nhau: +y và −y."],
        [0.08, "Cộng từng vế hai phương trình: vế trái cộng vế trái, vế phải cộng vế phải."],
        [0.38, "Các hạng tử chứa y triệt tiêu, còn lại phương trình một ẩn 3x = 12."],
        [0.5, "Giải phương trình một ẩn: x = 4."],
        [0.6, "Thế x = 4 vào một phương trình của hệ để tìm y = 3."],
        [0.78, "Hệ có nghiệm (4; 3). Phương pháp thế làm tương tự: thay y = 2x vào phương trình còn lại để được phương trình một ẩn."]
      ]);
      return { body, caption };
    }
  };

  // ---------- Luyện tập chung (chương I): hệ tương đương ----------
  const review19 = {
    title: "Biến đổi hệ mà không đổi nghiệm",
    duration: 14000,
    printProgress: 1,
    frame(t) {
      const pl = plane(25, 28, 210, 216, -1, 7, -1, 11, 1, 2);
      const fixed = pl.abc(1, -1, 1);
      const turn = ease(phase(t, 0.4, 0.7));
      const a0 = Math.atan2(-2, 1), a1 = -Math.PI / 2;
      const ang = lerp(a0, a1, turn);
      const moving = pl.clip([4, 3], [Math.cos(ang), Math.sin(ang)]);
      let body = pl.svg + pl.draw(fixed, ease(phase(t, 0.03, 0.15)), O) + pl.draw(moving, ease(phase(t, 0.12, 0.25)), G);
      const showPt = phase(t, 0.25, 0.32);
      body += fade(showPt, dot(pl.X(4), pl.Y(3), 6, R) + text(pl.X(4) + 26, pl.Y(3) + 4, "(4; 3)", 13, R));
      body += textL(250, 44, "Hệ ban đầu", 13, I);
      body += textL(250, 66, "2x + y = 11", 14, turn < 0.5 ? G : "#8aa59e") + textL(250, 88, "x − y = 1", 14, O);
      body += fade(phase(t, 0.32, 0.4), arrow(300, 100, 300, 128, I) + textL(308, 120, "cộng vế", 11, I));
      body += fade(phase(t, 0.38, 0.46), textL(250, 150, "Hệ mới", 13, I) + textL(250, 172, "3x = 12 (x = 4)", 14, G) + textL(250, 194, "x − y = 1", 14, O));
      if (turn >= 1) body += text(pl.X(4) + 16, pl.Y(10), "x = 4", 12, G);
      body += fade(phase(t, 0.75, 0.85), rect(244, 206, 170, 46, P, O) + text(329, 225, "Cùng một giao điểm (4; 3)", 12) + text(329, 243, "⇒ hai hệ tương đương", 12, R));
      const caption = pick(t, [
        [0, "Hệ 2x + y = 11; x − y = 1: mỗi phương trình là một đường thẳng."],
        [0.25, "Hai đường thẳng cắt nhau tại (4; 3): đó là nghiệm của hệ."],
        [0.32, "Cộng từng vế hai phương trình được 3x = 12. Thay phương trình thứ nhất bằng phương trình mới."],
        [0.4, "Đường thẳng xanh quay quanh điểm (4; 3) thành đường x = 4, nhưng vẫn đi qua giao điểm cũ."],
        [0.75, "Hệ mới có cùng tập nghiệm {(4; 3)}: phép cộng đại số (và phép thế) cho hệ tương đương."]
      ]);
      return { body, caption };
    }
  };

  // ---------- Bài 3: lập hệ phương trình (bài vé xem phim) ----------
  const b3 = {
    title: "Lập hệ: 14 vé, thu 580 nghìn đồng",
    duration: 15000,
    printProgress: 1,
    frame(t) {
      let body = text(210, 22, "x vé người lớn (50 nghìn), y vé trẻ em (30 nghìn)", 13, I);
      const appear = phase(t, 0.02, 0.18), colorP = phase(t, 0.3, 0.68);
      let total = 0, adults = 0, kids = 0;
      for (let k = 0; k < 14; k++) {
        const x = 34 + (k % 7) * 52, y = 36 + Math.floor(k / 7) * 34;
        const shown = appear * 14 > k;
        if (!shown) continue;
        const done = colorP * 14 > k + 0.999;
        const adult = k < 8;
        if (done) { total += adult ? 50 : 30; if (adult) adults++; else kids++; }
        const fill = done ? (adult ? A : U) : "#eef2f1";
        body += rect(x, y, 44, 26, fill, done ? I : "#9fb3ad", 5) + text(x + 22, y + 18, done ? (adult ? "50" : "30") : "vé", 12, I);
      }
      body += fade(phase(t, 0.16, 0.24), text(210, 124, "Số vé: x + y = 14", 14, G));
      body += fade(phase(t, 0.22, 0.3), text(210, 146, "Số tiền: 50x + 30y = 580", 14, O));
      if (t >= 0.3) {
        const bx = 34, bw = 352;
        body += rect(bx, 160, bw, 20, W, I, 4);
        const w1 = adults * 50 / 580 * bw, w2 = kids * 30 / 580 * bw;
        if (w1 > 0) body += `<rect x="${bx}" y="160" width="${w1.toFixed(1)}" height="20" fill="${A}"/>`;
        if (w2 > 0) body += `<rect x="${(bx + w1).toFixed(1)}" y="160" width="${w2.toFixed(1)}" height="20" fill="${U}"/>`;
        body += text(210, 196, `Đã thu: 50 · ${adults} + 30 · ${kids} = ${total} nghìn đồng`, 13, total === 580 ? G : I);
      }
      body += conclusion(206, ["Nghiệm x = 8, y = 6: là số tự nhiên và x + y = 14 ✓", "Kết luận: 8 vé người lớn, 6 vé trẻ em"], phase(t, 0.76, 0.86));
      const caption = pick(t, [
        [0, "Chọn ẩn: x là số vé người lớn, y là số vé trẻ em (x, y là số tự nhiên)."],
        [0.16, "Quan hệ 1 (tổng số vé) cho phương trình x + y = 14; quan hệ 2 (tổng tiền) cho 50x + 30y = 580."],
        [0.3, "Giải hệ được x = 8, y = 6. Kiểm tra lại: tô 8 vé 50 nghìn và 6 vé 30 nghìn, cộng dần số tiền."],
        [0.68, "Tổng đúng 580 nghìn đồng với đủ 14 vé."],
        [0.76, "Nghiệm thỏa điều kiện của ẩn (số tự nhiên, không vượt quá 14) nên nhận: 8 vé người lớn, 6 vé trẻ em."]
      ]);
      return { body, caption };
    }
  };

  // ---------- Bài tập cuối chương I: giao điểm + điều kiện thực tế ----------
  const review24 = {
    title: "Giao điểm hai đường thẳng và điều kiện của ẩn",
    duration: 15000,
    printProgress: 1,
    frame(t) {
      const pl = plane(40, 28, 200, 200, 0, 80, 0, 80, 20, 20);
      const l1 = pl.abc(1, 1, 72), l2 = pl.abc(1, -1, 6);
      let body = pl.svg + pl.draw(l1, ease(phase(t, 0.03, 0.14)), G) + pl.draw(l2, ease(phase(t, 0.14, 0.25)), O);
      body += textL(252, 40, "x: số HS lớp A", 12) + textL(252, 58, "y: số HS lớp B", 12);
      body += textL(252, 84, "x + y = 72", 14, G) + fade(phase(t, 0.14, 0.2), textL(252, 104, "x − y = 6", 14, O));
      const s = ease(phase(t, 0.3, 0.68));
      if (t >= 0.3) {
        const x = lerp(56, 39, s), y = 72 - x;
        body += line(pl.X(x), pl.Y(y), pl.X(x), pl.Y(0), U, 1.2, "4 3") + line(pl.X(x), pl.Y(y), pl.X(0), pl.Y(y), U, 1.2, "4 3");
        body += dot(pl.X(x), pl.Y(y), 6, s >= 1 ? R : A);
        body += textL(252, 132, `x = ${num(x)} ; y = ${num(y)}`, 13, I);
        body += textL(252, 152, `x − y = ${num(x - y)}`, 13, s >= 1 ? G : O);
      }
      body += fade(phase(t, 0.72, 0.8), text(pl.X(39) - 34, pl.Y(33) + 5, "(39; 33)", 13, R));
      body += fade(phase(t, 0.78, 0.88), rect(246, 170, 168, 76, P, O) + text(330, 190, "Giao điểm (39; 33)", 12) +
        text(330, 210, "39, 33 là số tự nhiên ✓", 12, G) + text(330, 232, "A: 39 HS, B: 33 HS", 13, R));
      const caption = pick(t, [
        [0, "Hai lớp có 72 học sinh: x + y = 72 (đường xanh). Lớp A nhiều hơn lớp B 6 em: x − y = 6 (đường cam)."],
        [0.3, "Điểm chạy trên đường x + y = 72; hiệu x − y giảm dần cho tới khi bằng 6."],
        [0.68, "Điểm dừng ở giao điểm (39; 33): thỏa cả hai phương trình."],
        [0.78, "Trong bài toán thực tế, nghiệm còn phải là số tự nhiên: 39 và 33 thỏa, nên lớp A có 39, lớp B có 33 học sinh."]
      ]);
      return { body, caption };
    }
  };

  // ---------- Bài 4: phương trình tích, phương trình chứa ẩn ở mẫu ----------
  const b4 = {
    title: "Tích bằng 0 khi một thừa số bằng 0",
    duration: 16000,
    printProgress: 1,
    frame(t) {
      const nl = numberLine(36, 384, 150, -6, 6, 1);
      let body = text(210, 24, "(2x − 6)(x + 4) = 0", 16, I) + nl.svg;
      const s = stepper(phase(t, 0.06, 0.7), -6, 6);
      const x = s.value, A1 = 2 * x - 6, B1 = x + 4, prod = A1 * B1;
      const zeros = [-4, 3].filter(z => t >= 0.06 && x >= z);
      zeros.forEach(z => { body += dot(nl.X(z), 150, 7, G) + text(nl.X(z), 128, `x = ${num(z)}`, 12, G); });
      if (t < 0.74) {
        const px = nl.X(s.pos);
        body += `<polygon points="${px},140 ${px - 7},128 ${px + 7},128" fill="${A}"/>`;
        body += rect(60, 46, 300, 62, W, U) +
          text(135, 68, `2x − 6 = ${num(A1)}`, 13, A1 === 0 ? G : I) + text(285, 68, `x + 4 = ${num(B1)}`, 13, B1 === 0 ? G : I) +
          text(210, 96, `x = ${num(x)}: tích = ${num(A1)} · ${num(B1)} = ${num(prod)}`, 13, prod === 0 ? R : I);
      }
      if (t >= 0.74) {
        body += fade(phase(t, 0.74, 0.8), dot(nl.X(2), 150, 6, W, R) + line(nl.X(2) - 6, 144, nl.X(2) + 6, 156, R, 2) +
          text(nl.X(2), 186, "x ≠ 2", 12, R) + text(210, 60, "Với (x + 1)/(x − 2) = 3: mẫu x − 2 ≠ 0", 13, R));
      }
      body += conclusion(198, ["2x − 6 = 0 hoặc x + 4 = 0 ⇔ x = 3 hoặc x = −4", "Ẩn ở mẫu: điều kiện x ≠ 2; nghiệm x = 7/2 thỏa ✓"], phase(t, 0.8, 0.9));
      const caption = pick(t, [
        [0, "Cho x chạy trên trục số và tính từng thừa số 2x − 6 và x + 4."],
        [0.06, "Tích chỉ bằng 0 khi có một thừa số bằng 0: tại x = −4 (x + 4 = 0) và x = 3 (2x − 6 = 0)."],
        [0.74, "Với phương trình chứa ẩn ở mẫu như (x + 1)/(x − 2) = 3, phải loại giá trị làm mẫu bằng 0: x ≠ 2."],
        [0.8, "A(x)B(x) = 0 ⇔ A(x) = 0 hoặc B(x) = 0. Nghiệm của phương trình chứa ẩn ở mẫu phải thỏa điều kiện xác định."]
      ]);
      return { body, caption };
    }
  };

  // ---------- Bài 5: bất đẳng thức và tính chất ----------
  const b5 = {
    title: "Cộng giữ chiều, nhân số âm đảo chiều",
    duration: 16000,
    printProgress: 1,
    frame(t) {
      const nl = numberLine(30, 386, 130, -8, 8, 2);
      let body = nl.svg;
      const add = ease(phase(t, 0.15, 0.35)), reset = ease(phase(t, 0.42, 0.5)), mul = ease(phase(t, 0.55, 0.78));
      let a = 1, b = 4, label = "1 < 4", sub = "Ban đầu: a = 1, b = 4";
      if (t < 0.42) {
        a = 1 + 2 * add; b = 4 + 2 * add;
        if (add > 0) { label = add >= 1 ? "1 + 2 = 3 < 6 = 4 + 2" : `${num(a)} < ${num(b)}`; sub = "Cộng 2 vào hai vế: hai điểm cùng dời sang phải 2 đơn vị"; }
      } else {
        const sa = lerp(3, 1, reset), sb = lerp(6, 4, reset);
        a = lerp(sa, -2 * 1, mul); b = lerp(sb, -2 * 4, mul);
        if (mul > 0) {
          label = mul >= 1 ? "1 · (−2) = −2 > −8 = 4 · (−2)" : (a < b ? `${num(a)} < ${num(b)}` : `${num(a)} > ${num(b)}`);
          sub = "Nhân hai vế với −2: các điểm lật qua 0 và giãn ra";
        } else { label = "1 < 4"; sub = "Quay lại 1 < 4"; }
      }
      const rel = a < b ? "a nằm bên trái b" : "a nằm bên phải b";
      body += text(210, 26, sub, 13, I) + text(210, 56, label, 16, a < b ? G : R);
      body += text(210, 82, rel, 12, a < b ? G : R);
      body += dot(nl.X(a), 130, 8, G) + text(nl.X(a), 112, "a", 13, G);
      body += dot(nl.X(b), 130, 8, A) + text(nl.X(b), 112, "b", 13, O);
      if (Math.abs(b - a) > 0.5) body += arrow(nl.X(Math.min(a, b)) + 10, 162, nl.X(Math.max(a, b)) - 10, 162, U, 1.5);
      body += conclusion(176, ["a < b ⇒ a + c < b + c (giữ chiều)", "a < b, c < 0 ⇒ ac > bc (đảo chiều)", "Ví dụ: a < 4 ⇒ 3a < 12 ⇒ 3a + 2 < 14"], phase(t, 0.82, 0.9));
      const caption = pick(t, [
        [0, "Bất đẳng thức so sánh hai số bằng <, >, ≤, ≥. Trên trục số, số nhỏ hơn nằm bên trái: 1 < 4."],
        [0.15, "Cộng cùng một số vào hai vế: cả hai điểm dời cùng một đoạn, thứ tự không đổi."],
        [0.42, "Bây giờ nhân hai vế với số âm −2."],
        [0.55, "Nhân với số âm làm các điểm đổi phía qua 0: điểm từng ở bên trái chuyển sang bên phải, nên phải đảo chiều bất đẳng thức."],
        [0.82, "Cộng (trừ) cùng một số: giữ chiều. Nhân (chia) với số dương: giữ chiều; với số âm: đảo chiều."]
      ]);
      return { body, caption };
    }
  };

  // Ray x > v (dir = 1) or x < v (dir = -1) on a number line; len in 0..1 controls drawing.
  const ray = (nl, v, dir, len, x0, x1, y, color, closed = false) => {
    const end = dir > 0 ? x1 + 8 : x0 - 6, start = nl.X(v);
    const e = lerp(start, end, len);
    let s = "";
    if (len > 0.02) s += `<line x1="${start}" y1="${y}" x2="${e.toFixed(1)}" y2="${y}" stroke="${color}" stroke-width="6" stroke-linecap="round" opacity="0.75"/>`;
    return s + dot(start, y, 6.5, closed ? color : W, color);
  };

  // ---------- Luyện tập chung (chương II) ----------
  const review36 = {
    title: "Biến đổi bất đẳng thức theo dấu của số nhân",
    duration: 16000,
    printProgress: 1,
    frame(t) {
      const x0 = 30, x1 = 380, nl = numberLine(x0, x1, 130, -4, 10, 1);
      let body = text(210, 24, "Biết t < −1. So sánh 4 − 3t với 7", 14, I) + nl.svg;
      const flip = phase(t, 0.28, 0.5), shift = ease(phase(t, 0.6, 0.76));
      let v = -1, dir = -1, len = ease(phase(t, 0.04, 0.16)), lab = "t < −1", col = G;
      if (flip > 0) {
        v = lerp(-1, 3, ease(flip));
        dir = flip < 0.5 ? -1 : 1;
        len = flip < 0.5 ? 1 - flip * 2 : (flip - 0.5) * 2;
        lab = flip >= 1 ? "−3t > 3" : "nhân hai vế với −3 …"; col = O;
      }
      if (shift > 0) { v = lerp(3, 7, shift); dir = 1; len = 1; lab = shift >= 1 ? "4 − 3t > 7" : "cộng 4 vào hai vế …"; col = R; }
      body += ray(nl, v, dir, len, x0, x1, 130, col);
      body += text(210, 70, lab, 18, col);
      const steps = [["t < −1", 0.16, G], ["⇒ −3t > 3 (đổi chiều)", 0.5, O], ["⇒ 4 − 3t > 7 (giữ chiều)", 0.76, R]];
      steps.forEach(([s, at, c], i) => { body += fade(phase(t, at, at + 0.05), text([55, 185, 330][i], 176, s, 11, c)); });
      body += conclusion(196, ["Nhân, chia với số âm: đổi chiều; cộng, trừ: giữ chiều", "Phương trình: (x − 5)(3x + 6) = 0 ⇔ x = 5 hoặc x = −2"], phase(t, 0.82, 0.9));
      const caption = pick(t, [
        [0, "Tập các số t < −1 là tia bên trái điểm −1 (không lấy điểm −1)."],
        [0.28, "Nhân hai vế với −3 (số âm): tia lật sang phía bên kia, bất đẳng thức đổi chiều thành −3t > 3."],
        [0.6, "Cộng 4 vào hai vế: tia chỉ dời sang phải 4 đơn vị, giữ nguyên chiều: 4 − 3t > 7."],
        [0.82, "Biến đổi phương trình phải giữ tập nghiệm; biến đổi bất đẳng thức phải xét dấu của số nhân hoặc số chia."]
      ]);
      return { body, caption };
    }
  };

  // ---------- Bài 6: bất phương trình bậc nhất một ẩn ----------
  const b6 = {
    title: "Nghiệm của −3x + 9 ≤ 0 là một tia",
    duration: 15000,
    printProgress: 1,
    frame(t) {
      const x0 = 40, x1 = 376, nl = numberLine(x0, x1, 140, -2, 7, 1);
      let body = text(210, 24, "Bất phương trình: −3x + 9 ≤ 0", 15, I) + nl.svg;
      const s = stepper(phase(t, 0.05, 0.62), -2, 7);
      if (t >= 0.05) {
        for (let k = -2; k <= s.value; k++) {
          const ok = -3 * k + 9 <= 0;
          body += dot(nl.X(k), 140, 5, ok ? G : "#f1c9bd", ok ? G : R);
        }
      }
      if (t >= 0.05 && t < 0.66) {
        const v = -3 * s.value + 9, ok = v <= 0, px = nl.X(s.pos);
        body += `<polygon points="${px},128 ${px - 7},116 ${px + 7},116" fill="${A}"/>`;
        body += rect(70, 44, 280, 52, W, U) + text(210, 64, `x = ${num(s.value)}: −3 · ${s.value < 0 ? `(${num(s.value)})` : num(s.value)} + 9 = ${num(v)}`, 13) +
          text(210, 86, ok ? `${num(v)} ≤ 0: đúng ✓` : `${num(v)} ≤ 0: sai ✗`, 13, ok ? G : R);
      }
      const r = ease(phase(t, 0.66, 0.78));
      if (r > 0) {
        body += ray(nl, 3, 1, r, x0, x1, 140, G, true) + text(nl.X(3), 120, "x ≥ 3", 14, G);
        body += fade(r, text(210, 70, "Các giá trị làm phép so sánh đúng: x ≥ 3", 13, G));
      }
      body += conclusion(180, ["−3x + 9 ≤ 0 ⇔ −3x ≤ −9 ⇔ x ≥ 3", "(chia hai vế cho −3 < 0 nên đổi chiều)", "Dạng ax + b ≤ 0 với a = −3 ≠ 0"], phase(t, 0.8, 0.9));
      const caption = pick(t, [
        [0, "Bất phương trình bậc nhất một ẩn có dạng ax + b < 0 (hoặc >, ≤, ≥) với a ≠ 0."],
        [0.05, "Thử lần lượt từng giá trị x: điểm xanh làm −3x + 9 ≤ 0 đúng, điểm đỏ làm nó sai."],
        [0.66, "Mọi x ≥ 3 đều thỏa: tập nghiệm là tia từ 3 sang phải (lấy cả điểm 3)."],
        [0.8, "Giải: chuyển vế −3x ≤ −9, chia cho −3 và đổi chiều: x ≥ 3."]
      ]);
      return { body, caption };
    }
  };

  // ---------- Bài tập cuối chương II: phương trình vs bất phương trình ----------
  const review42 = {
    title: "Phương trình: một điểm. Bất phương trình: một miền",
    duration: 16000,
    printProgress: 1,
    frame(t) {
      const x0 = 40, x1 = 376;
      const top = numberLine(x0, x1, 82, -6, 6, 1), bot = numberLine(x0, x1, 166, -6, 6, 1);
      let body = top.svg + bot.svg;
      body += textL(16, 36, "2/(x − 1) = 1", 14, O) + textL(16, 128, "5 − 2x > 11", 14, G);
      const s = stepper(phase(t, 0.06, 0.66), -6, 6), x = s.value, running = t >= 0.06 && t < 0.7;
      body += dot(top.X(1), 82, 6, W, R) + line(top.X(1) - 5, 77, top.X(1) + 5, 87, R, 2) + text(top.X(1), 64, "x ≠ 1", 11, R);
      if (t >= 0.06 && x >= 3) body += dot(top.X(3), 82, 7, O) + text(top.X(3), 64, "x = 3", 12, O);
      if (t >= 0.06) {
        const end = Math.min(s.pos, -3);
        if (end > -6) body += `<line x1="${bot.X(-6) - 6}" y1="166" x2="${bot.X(end)}" y2="166" stroke="${G}" stroke-width="6" stroke-linecap="round" opacity="0.75"/>`;
        if (x >= -3) body += dot(bot.X(-3), 166, 6.5, W, G);
      }
      if (running) {
        const px = top.X(s.pos);
        body += line(px, 50, px, 186, A, 2, "5 4");
        const ev = x === 1 ? "mẫu bằng 0, không xác định" : `2/(${num(x)} − 1) = ${num(2 / (x - 1))}`;
        const ok2 = 5 - 2 * x > 11;
        body += textL(170, 36, `x = ${num(x)}: ${ev}`, 12, x === 3 ? O : I);
        body += textL(170, 128, `5 − 2 · ${x < 0 ? `(${num(x)})` : num(x)} = ${num(5 - 2 * x)} ${ok2 ? "> 11 ✓" : "> 11 ✗"}`, 12, ok2 ? G : I);
      } else if (t >= 0.7) {
        body += textL(170, 36, "chỉ có x = 3", 13, O) + textL(170, 128, "cả miền x < −3", 13, G);
      }
      body += conclusion(200, ["Phương trình: giá trị làm hai vế bằng nhau (x = 3)", "Bất phương trình: miền giá trị làm so sánh đúng (x < −3)"], phase(t, 0.78, 0.88));
      const caption = pick(t, [
        [0, "Cho x chạy trên hai trục số. Trên trục trên, x = 1 bị loại vì làm mẫu bằng 0."],
        [0.06, "Trục trên: chỉ khi x = 3 thì 2/(x − 1) mới bằng 1. Trục dưới: mọi x nhỏ hơn −3 đều làm 5 − 2x > 11."],
        [0.7, "Phương trình cho một điểm nghiệm; bất phương trình cho cả một miền nghiệm (tia)."],
        [0.78, "Phương trình tìm giá trị làm hai vế bằng nhau; bất phương trình tìm miền giá trị làm quan hệ so sánh đúng."]
      ]);
      return { body, caption };
    }
  };

  // ---------- Bài 7: căn bậc hai ----------
  const b7 = {
    title: "Căn bậc hai: từ diện tích hình vuông về cạnh",
    duration: 16000,
    printProgress: 1,
    frame(t) {
      const u = 17, ox = 30, oy = 34;
      const s = stepper(phase(t, 0.04, 0.42), 0, 9);
      const side = s.pos, n = s.value;
      let body = "";
      if (side > 0) {
        body += `<rect x="${ox}" y="${oy}" width="${(side * u).toFixed(1)}" height="${(side * u).toFixed(1)}" fill="${M}" stroke="${G}" stroke-width="2"/>`;
        for (let k = 1; k < side; k++) {
          body += line(ox + k * u, oy, ox + k * u, oy + side * u, "#9fc9bb", 1) + line(ox, oy + k * u, ox + side * u, oy + k * u, "#9fc9bb", 1);
        }
        body += text(ox + side * u / 2, oy + side * u + 16, `cạnh ${n}`, 12, G);
      }
      body += text(110, 222, `cạnh ${n}: diện tích ${n}² = ${n * n}`, 13, n === 9 ? G : I);
      body += fade(phase(t, 0.42, 0.48), text(110, 244, "√81 = 9 (9 ≥ 0 và 9² = 81)", 13, R));
      body += textL(222, 34, "√a ≥ 0 và (√a)² = a (a ≥ 0)", 12, I);
      body += textL(222, 54, "√A xác định khi A ≥ 0", 12, I);
      body += textL(222, 74, "Ví dụ: √(2x − 8) cần x ≥ 4", 12, O);
      const p2 = phase(t, 0.5, 0.85);
      if (p2 > 0) {
        const L = [260, 128], Rr = [380, 128], C = [320, 182], F = [320, 236];
        body += rect(L[0] - 22, L[1] - 16, 44, 26, B, U) + text(L[0], L[1] + 2, "−6", 14) +
          rect(Rr[0] - 22, Rr[1] - 16, 44, 26, B, U) + text(Rr[0], Rr[1] + 2, "6", 14);
        const a1 = ease(phase(p2, 0, 0.4));
        if (a1 > 0) {
          body += arrow(L[0], L[1] + 12, lerp(L[0], C[0] - 10, a1), lerp(L[1] + 12, C[1] - 18, a1), O, 1.6) +
            arrow(Rr[0], Rr[1] + 12, lerp(Rr[0], C[0] + 10, a1), lerp(Rr[1] + 12, C[1] - 18, a1), O, 1.6);
          body += text(320, 150, "bình phương", 11, O);
        }
        body += fade(phase(p2, 0.35, 0.45), rect(C[0] - 22, C[1] - 16, 44, 26, M, G) + text(C[0], C[1] + 2, "36", 14));
        const a2 = ease(phase(p2, 0.5, 0.8));
        if (a2 > 0) body += arrow(C[0], C[1] + 12, C[0], lerp(C[1] + 12, F[1] - 18, a2), G, 1.6) + textL(C[0] + 8, 212, "√", 13, G);
        body += fade(phase(p2, 0.8, 0.95), text(F[0], F[1] + 4, "√((−6)²) = |−6| = 6", 13, R));
      }
      const caption = pick(t, [
        [0, "Hình vuông lớn dần: cạnh 1, 2, 3… thì diện tích là 1, 4, 9…"],
        [0.42, "Hình vuông diện tích 81 có cạnh 9. Vậy √81 = 9: số không âm có bình phương bằng 81."],
        [0.5, "Cả −6 và 6 bình phương đều bằng 36, nhưng căn bậc hai số học chỉ lấy giá trị không âm."],
        [0.85, "Với mọi số thực a: √(a²) = |a|. Căn thức √A chỉ xác định khi A ≥ 0."]
      ]);
      return { body, caption };
    }
  };

  // ---------- Bài 8: khai căn với phép nhân, phép chia ----------
  const b8 = {
    title: "√(a·b) = √a · √b và căn của một thương",
    duration: 16000,
    printProgress: 1,
    frame(t) {
      const u = 15, ox = 28, oy = 40;
      let body = text(103, 26, "Hình vuông cạnh 1, chia 10 × 10 ô", 12, I);
      body += rect(ox, oy, 10 * u, 10 * u, W, I, 0);
      const filled = Math.floor(phase(t, 0.05, 0.4) * 49 + 0.001);
      for (let k = 0; k < filled; k++) {
        body += `<rect x="${ox + (k % 7) * u}" y="${oy + Math.floor(k / 7) * u}" width="${u}" height="${u}" fill="${A}" opacity="0.85"/>`;
      }
      for (let k = 1; k < 10; k++) body += line(ox + k * u, oy, ox + k * u, oy + 10 * u, "#c8d6d1", 1) + line(ox, oy + k * u, ox + 10 * u, oy + k * u, "#c8d6d1", 1);
      body += text(103, 210, `Đã tô ${filled}/100 diện tích`, 13, filled === 49 ? O : I);
      const side = phase(t, 0.42, 0.5);
      body += fade(side, line(ox, oy + 7 * u + 6, ox + 7 * u, oy + 7 * u + 6, R, 3) + text(ox + 3.5 * u, oy + 7 * u + 22, "7/10", 12, R) +
        text(103, 240, "√(49/100) = 7/10", 14, R));
      const lines = [["√72", 0.55], ["= √(36 · 2)", 0.62], ["= √36 · √2", 0.69], ["= 6√2", 0.76]];
      body += textL(214, 46, "Tách thừa số chính phương:", 12, I);
      lines.forEach(([s, at], i) => { body += fade(phase(t, at, at + 0.05), textL(240, 80 + i * 30, s, 16, i === 3 ? G : I)); });
      body += fade(phase(t, 0.84, 0.92), rect(206, 196, 206, 52, P, O) + text(309, 216, "a, b ≥ 0: √(ab) = √a · √b", 12) + text(309, 238, "a ≥ 0, b > 0: √(a/b) = √a/√b", 12));
      const caption = pick(t, [
        [0, "Hình vuông cạnh 1 gồm 100 ô. Tô một hình vuông 7 × 7 ô: diện tích 49/100."],
        [0.42, "Cạnh của hình vuông được tô là 7/10, nên √(49/100) = 7/10 = √49 : √100."],
        [0.55, "Với phép nhân: tách 72 = 36 · 2 rồi khai căn từng thừa số: √72 = 6√2."],
        [0.84, "Các điều kiện a, b ≥ 0 (và b > 0 khi chia) bảo đảm các căn và phép chia có nghĩa."]
      ]);
      return { body, caption };
    }
  };

  // ---------- Luyện tập chung (chương III, bài 52) ----------
  const review52 = {
    title: "Máy khai căn bậc hai: kết quả luôn không âm",
    duration: 16000,
    printProgress: 1,
    frame(t) {
      const fx = 210, fy = 100;
      let body = `<path d="M ${fx - 46} ${fy - 44} L ${fx + 46} ${fy - 44} L ${fx + 16} ${fy + 4} L ${fx - 16} ${fy + 4} Z" fill="${M}" stroke="${G}" stroke-width="2"/>` +
        text(fx, fy - 18, "√", 22, G);
      const nl = numberLine(60, 370, 206, 0, 10, 1);
      body += nl.svg + text(215, 238, "Trục kết quả: chỉ gồm số ≥ 0", 11, "#52666c");
      const items = [
        { input: "√75 : √3", inner: "√(75 : 3) = √25", out: "5", val: 5, start: 0.04 },
        { input: "√98", inner: "√(49 · 2) = 7√2", out: "7√2", val: 7 * Math.SQRT2, start: 0.3 },
        { input: "√(−4)", inner: "−4 < 0: không xác định", out: "", val: null, start: 0.56 }
      ];
      let note = "";
      items.forEach((it, i) => {
        const p = phase(t, it.start, it.start + 0.24);
        const listY = 40 + i * 30;
        if (p <= 0) return;
        const go = ease(phase(p, 0, 0.4));
        if (p < 0.45) body += rect(lerp(24, fx - 38, go), lerp(listY - 16, fy - 70, go), 76, 24, B, U, 6) + text(lerp(62, fx, go), lerp(listY, fy - 54, go), it.input, 12);
        if (p >= 0.4 && p < 1) note = it.inner;
        if (it.val === null) {
          const back = ease(phase(p, 0.45, 0.85));
          if (p >= 0.45) body += rect(lerp(fx - 38, 300, back), lerp(fy - 70, 34, back), 76, 24, "#f7dcd3", R, 6) + text(lerp(fx, 338, back), lerp(fy - 54, 50, back), it.input, 12, R);
          if (p >= 0.85) body += text(338, 76, "loại", 12, R);
        } else {
          const drop = ease(phase(p, 0.45, 0.9));
          if (p >= 0.45) {
            const x = lerp(fx, nl.X(it.val), drop), y = lerp(fy + 8, 206, drop);
            body += dot(x, y, 7, i === 0 ? A : G);
            if (drop >= 1) body += text(nl.X(it.val), 186, it.out, 13, i === 0 ? O : G);
          }
          body += textL(24, listY, it.input, 12, "#8aa59e");
        }
      });
      if (note) body += text(fx, fy + 30, note, 13, note.includes("không") ? R : I);
      body += fade(phase(t, 0.84, 0.92), rect(262, 106, 150, 50, P, O) + text(337, 126, "√ chỉ nhận số ≥ 0,", 12) + text(337, 146, "mẫu phải khác 0", 12));
      const caption = pick(t, [
        [0, "Thả √75 : √3 vào máy: được √(75 : 3) = √25 = 5, nằm bên phải số 0."],
        [0.3, "Thả √98: tách 98 = 49 · 2 nên √98 = 7√2 ≈ 9,9 — cũng là số không âm."],
        [0.56, "Thả √(−4): số dưới căn âm nên căn không xác định, máy trả lại."],
        [0.84, "Căn bậc hai số học luôn không âm; quy tắc nhân, chia căn chỉ dùng khi các căn xác định và mẫu khác 0."]
      ]);
      return { body, caption };
    }
  };

  // ---------- Bài 9: rút gọn biểu thức chứa căn ----------
  const b9 = {
    title: "Đưa thừa số ra ngoài dấu căn, gộp căn đồng dạng",
    duration: 16000,
    printProgress: 1,
    frame(t) {
      let body = text(210, 26, "Rút gọn 2√18 − √8", 16, I);
      body += fade(phase(t, 0.06, 0.12), textL(30, 60, "2√18 = 2√(3² · 2) = 2 · 3√2 = 6√2", 14, G));
      body += fade(phase(t, 0.2, 0.26), textL(30, 88, "√8 = √(2² · 2) = 2√2", 14, O));
      const tiles = phase(t, 0.34, 0.46), out = ease(phase(t, 0.52, 0.7));
      for (let k = 0; k < 6; k++) {
        if (tiles * 6 <= k) continue;
        const removed = k >= 4;
        const x = 45 + k * 56, y = 110 + (removed ? out * 30 : 0);
        const op = removed ? 1 - out : 1;
        body += fade(op, rect(x, y, 46, 32, removed && out > 0 ? "#f7dcd3" : M, removed && out > 0 ? R : G, 6) + text(x + 23, y + 21, "√2", 14));
      }
      body += fade(phase(t, 0.46, 0.52), text(315, 104, "bớt 2√2", 13, R));
      body += fade(phase(t, 0.7, 0.76), text(210, 186, "6√2 − 2√2 = (6 − 2)√2 = 4√2", 15, G));
      body += conclusion(200, ["√(a²b) = |a|√b ; khử căn ở mẫu:", "1/(√3 − 1) = (√3 + 1)/((√3 − 1)(√3 + 1)) = (√3 + 1)/2"], phase(t, 0.8, 0.88));
      const caption = pick(t, [
        [0, "Muốn gộp được, phải đưa các căn về cùng một căn √2."],
        [0.06, "18 = 3² · 2 nên √18 = 3√2; vậy 2√18 = 6√2."],
        [0.2, "8 = 2² · 2 nên √8 = 2√2."],
        [0.34, "6√2 giống 6 viên √2; bớt đi 2 viên √2 thì còn 4 viên."],
        [0.7, "Gộp các căn đồng dạng như gộp các hạng tử đồng dạng: 2√18 − √8 = 4√2."],
        [0.8, "Khử căn ở mẫu: nhân cả tử và mẫu với biểu thức liên hợp (√3 + 1), giá trị phân thức không đổi."]
      ]);
      return { body, caption };
    }
  };

  // Isometric n×n×n cube of unit cubes (front-bottom corner at ox, oy).
  const cube = (n, u, ox, oy) => {
    if (n <= 0) return "";
    const P3 = (a, b, c) => [ox + 0.866 * u * (a - b), oy - 0.5 * u * (a + b) - u * c];
    const poly = (pts, fill) => `<polygon points="${pts.map(p => p.map(v => v.toFixed(1)).join(",")).join(" ")}" fill="${fill}" stroke="${G}" stroke-width="1.6"/>`;
    const L = (p, q) => line(p[0].toFixed(1), p[1].toFixed(1), q[0].toFixed(1), q[1].toFixed(1), G, 0.9);
    let s = poly([P3(0, 0, 0), P3(n, 0, 0), P3(n, 0, n), P3(0, 0, n)], "#bfe0d2") +
      poly([P3(0, 0, 0), P3(0, n, 0), P3(0, n, n), P3(0, 0, n)], M) +
      poly([P3(0, 0, n), P3(n, 0, n), P3(n, n, n), P3(0, n, n)], "#eef7f2");
    for (let k = 1; k < n; k++) {
      s += L(P3(k, 0, 0), P3(k, 0, n)) + L(P3(0, 0, k), P3(n, 0, k)) +
        L(P3(0, k, 0), P3(0, k, n)) + L(P3(0, 0, k), P3(0, n, k)) +
        L(P3(k, 0, n), P3(k, n, n)) + L(P3(0, k, n), P3(n, k, n));
    }
    return s;
  };

  // ---------- Bài 10: căn bậc ba ----------
  const b10 = {
    title: "Căn bậc ba: từ thể tích khối lập phương về cạnh",
    duration: 16000,
    printProgress: 1,
    frame(t) {
      const n = Math.min(3, 1 + Math.floor(phase(t, 0.04, 0.46) * 3));
      let body = cube(t >= 0.04 ? n : 0, 22, 118, 238);
      const vols = [[1, 0.04], [2, 0.18], [3, 0.32]];
      vols.forEach(([k, at]) => { body += fade(phase(t, at, at + 0.04), textL(16, 32 + (k - 1) * 20, `cạnh ${k} → thể tích ${k}³ = ${k * k * k}`, 12, k === 3 ? G : I)); });
      body += fade(phase(t, 0.42, 0.48), textL(16, 98, "∛27 = 3", 15, R));
      const p2 = phase(t, 0.52, 0.84);
      body += textL(232, 30, "Căn bậc ba giữ nguyên dấu", 12, I);
      const rows = [["6", "216", G, 62], ["−6", "−216", O, 122]];
      rows.forEach(([a, c, col, y], i) => {
        const q = phase(p2, i * 0.45, i * 0.45 + 0.5);
        if (q <= 0) return;
        body += rect(234, y - 16, 50, 26, B, U) + text(259, y + 2, a, 14);
        const g = ease(phase(q, 0, 0.4));
        body += arrow(288, y - 8, lerp(288, 330, g), y - 8, col, 1.6) + fade(g, text(310, y - 14, "lập phương", 10, col));
        body += fade(phase(q, 0.35, 0.5), rect(338, y - 16, 62, 26, M, G) + text(369, y + 2, c, 14));
        const b = ease(phase(q, 0.5, 0.9));
        if (b > 0) body += arrow(338, y + 16, lerp(338, 288, b), y + 16, R, 1.6) + fade(b, text(313, y + 30, "∛", 12, R));
      });
      body += conclusion(178, ["∛a: số duy nhất có", "lập phương bằng a", "∛(−216) = −6 ; ∛(a³) = a"], phase(t, 0.86, 0.93), 214, 198);
      const caption = pick(t, [
        [0, "Ghép khối lập phương cạnh 1, 2, 3: thể tích lần lượt 1, 8, 27."],
        [0.42, "Khối có thể tích 27 có cạnh 3: ∛27 = 3 vì 3³ = 27."],
        [0.52, "6³ = 216 và (−6)³ = −216: lập phương giữ dấu, nên mỗi số chỉ có một căn bậc ba."],
        [0.86, "∛a xác định với mọi số thực a (kể cả số âm) và ∛(a³) = a."]
      ]);
      return { body, caption };
    }
  };

  // ---------- Luyện tập chung (chương III, bài 63): so sánh √ và ∛ ----------
  const review63 = {
    title: "So sánh căn bậc hai và căn bậc ba",
    duration: 16000,
    printProgress: 1,
    frame(t) {
      const vals = [-27, -8, 0, 1, 64];
      const sq = ["không có", "không có", "0", "1", "8"], cb = ["−3", "−2", "0", "1", "4"];
      const x0 = 120, cw = 58, y0 = 38, rh = 40;
      let body = "";
      const heads = ["a", "√a", "∛a"];
      heads.forEach((h, r) => { body += rect(16, y0 + r * rh, 100, rh - 6, r === 0 ? B : M, r === 0 ? U : G, 6) + text(66, y0 + r * rh + 23, h, 15); });
      const s = phase(t, 0.05, 0.6) * 5;
      vals.forEach((v, c) => {
        const x = x0 + c * cw;
        body += rect(x, y0, cw - 6, rh - 6, W, U, 6) + text(x + (cw - 6) / 2, y0 + 23, num(v), 14);
        const q = ease(Math.max(0, Math.min(1, s - c)));
        if (q > 0) {
          const neg = v < 0;
          body += fade(q, rect(x, y0 + rh, cw - 6, rh - 6, neg ? "#f7dcd3" : W, neg ? R : G, 6) +
            text(x + (cw - 6) / 2, y0 + rh + 23, sq[c], neg ? 11 : 14, neg ? R : G) +
            rect(x, y0 + 2 * rh, cw - 6, rh - 6, W, G, 6) + text(x + (cw - 6) / 2, y0 + 2 * rh + 23, cb[c], 14, G));
        }
      });
      if (s > 0 && s < 5) body += rect(x0 + Math.floor(s) * cw - 3, y0 - 4, cw, 3 * rh + 2, "none", A, 8);
      body += fade(phase(t, 0.62, 0.7), text(210, 176, "√(a²) = |a| ; ∛(a³) = a", 15, R));
      body += conclusion(192, ["∛(−64) + √16 = −4 + 4 = 0", "√48 + √27 = 4√3 + 3√3 = 7√3"], phase(t, 0.76, 0.86), 60, 300);
      const caption = pick(t, [
        [0, "Lần lượt tính √a và ∛a với a = −27, −8, 0, 1, 64."],
        [0.05, "Với a âm, √a không xác định (không có số nào bình phương ra số âm); còn ∛a vẫn có và mang dấu âm."],
        [0.62, "Căn bậc hai cần số dưới căn không âm; căn bậc ba nhận mọi số thực. √(a²) = |a| còn ∛(a³) = a."],
        [0.76, "Áp dụng: ∛(−64) = −4 và √16 = 4 nên tổng bằng 0."]
      ]);
      return { body, caption };
    }
  };

  // ---------- Bài tập cuối chương III ----------
  const review65 = {
    title: "√ cho kết quả không âm, ∛ giữ dấu",
    duration: 16000,
    printProgress: 1,
    frame(t) {
      let body = text(210, 24, "Tính √((−9)²) − ∛(−27)", 15, I);
      const node = (x, y, v, fill, stroke, col = I) => rect(x - 28, y - 16, 56, 26, fill, stroke, 6) + text(x, y + 2, v, 14, col);
      const r1 = 64, r2 = 122;
      body += node(50, r1, "−9", B, U) + node(50, r2, "−27", B, U);
      const a = ease(phase(t, 0.06, 0.2)), b = ease(phase(t, 0.22, 0.36)), c = ease(phase(t, 0.42, 0.58));
      if (a > 0) body += arrow(80, r1 - 3, lerp(80, 160, a), r1 - 3, O, 1.6) + fade(a, text(120, r1 - 10, "bình phương", 10, O));
      body += fade(phase(t, 0.18, 0.22), node(190, r1, "81", M, G));
      if (b > 0) body += arrow(220, r1 - 3, lerp(220, 300, b), r1 - 3, G, 1.6) + fade(b, text(260, r1 - 10, "√", 12, G));
      body += fade(phase(t, 0.34, 0.38), node(330, r1, "9", M, G, G) + text(385, r1 + 2, "≥ 0", 12, G));
      if (c > 0) body += arrow(80, r2 - 3, lerp(80, 300, c), r2 - 3, R, 1.6) + fade(c, text(190, r2 - 10, "∛ (giữ dấu)", 11, R));
      body += fade(phase(t, 0.56, 0.6), node(330, r2, "−3", "#f7dcd3", R, R));
      const nl = numberLine(40, 380, 176, -4, 10, 1);
      const d = ease(phase(t, 0.64, 0.8));
      if (t >= 0.6) {
        body += nl.svg + dot(nl.X(-3), 176, 6, R) + dot(nl.X(9), 176, 6, G);
        if (d > 0) {
          body += `<line x1="${nl.X(-3)}" y1="168" x2="${lerp(nl.X(-3), nl.X(9), d).toFixed(1)}" y2="168" stroke="${A}" stroke-width="4"/>`;
          body += fade(d, text(nl.X(3), 158, "khoảng cách 12", 12, O));
        }
      }
      body += conclusion(210, ["9 − (−3) = 9 + 3 = 12"], phase(t, 0.82, 0.9), 110, 200);
      const caption = pick(t, [
        [0, "Hai phép khai căn khác nhau về dấu của kết quả."],
        [0.06, "(−9)² = 81 rồi √81 = 9: căn bậc hai số học luôn không âm, đúng là |−9| = 9."],
        [0.42, "∛(−27) = −3 vì (−3)³ = −27: căn bậc ba giữ dấu của số dưới căn."],
        [0.6, "Hiệu 9 − (−3) là khoảng cách từ −3 đến 9 trên trục số."],
        [0.82, "Kết quả: √((−9)²) − ∛(−27) = 12. Mọi phép biến đổi căn đều phải giữ điều kiện xác định."]
      ]);
      return { body, caption };
    }
  };

  // ---------- Hoạt động: pha chế dung dịch ----------
  const activity114 = {
    title: "Pha trộn dung dịch: khối lượng muối được bảo toàn",
    duration: 16000,
    printProgress: 1,
    frame(t) {
      const k = 0.26, bottom = 182;
      const pour = ease(phase(t, 0.3, 0.66));
      const beaker = (x, w, hmax, mass, fill, label1, label2) => {
        const h = mass * k;
        return `<rect x="${x}" y="${bottom - h}" width="${w}" height="${h.toFixed(1)}" fill="${fill}" opacity="0.55"/>` +
          `<path d="M ${x} ${bottom - hmax} L ${x} ${bottom} L ${x + w} ${bottom} L ${x + w} ${bottom - hmax}" fill="none" stroke="${I}" stroke-width="2"/>` +
          text(x + w / 2, bottom + 18, label1, 12) + text(x + w / 2, bottom + 34, label2, 12, O);
      };
      const mA = 200 * (1 - pour), mB = 300 * (1 - pour), mC = 500 * pour;
      let body = text(210, 22, "200 g dung dịch 8% + 300 g dung dịch 3%", 13, I);
      body += beaker(24, 84, 84, mA, U, `A: ${Math.round(mA)} g`, "8%") + beaker(132, 84, 84, mB, U, `B: ${Math.round(mB)} g`, "3%");
      body += beaker(260, 140, 136, mC, U, `C: ${Math.round(mC)} g`, pour >= 1 ? "? %" : "");
      if (pour > 0 && pour < 1) {
        body += `<path d="M 108 ${bottom - 84} Q 180 40 270 ${bottom - 120}" fill="none" stroke="${U}" stroke-width="4" opacity="0.6"/>`;
        body += `<path d="M 216 ${bottom - 84} Q 240 60 300 ${bottom - 120}" fill="none" stroke="${U}" stroke-width="4" opacity="0.6"/>`;
      }
      const salt = (i, n, x, w) => [x + 10 + (i % 5) * ((w - 20) / 4), bottom - 8 - Math.floor(i / 5) * 9];
      for (let i = 0; i < 25; i++) {
        const fromA = i < 16, j = fromA ? i : i - 16;
        const src = fromA ? salt(j, 16, 24, 84) : salt(j, 9, 132, 84);
        const dst = [272 + (i % 9) * 14.5, bottom - 8 - Math.floor(i / 9) * 9];
        const q = ease(phase(pour, i / 25 * 0.6, i / 25 * 0.6 + 0.4));
        const x = lerp(src[0], dst[0], q), y = lerp(src[1], dst[1], q) - Math.sin(Math.PI * q) * 70;
        if (t >= 0.04) body += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.4" fill="${fromA ? A : O}" stroke="${I}" stroke-width="0.6"/>`;
      }
      body += fade(phase(t, 0.08, 0.14), text(66, 50, "8% · 200 = 16 g muối", 11, I));
      body += fade(phase(t, 0.16, 0.22), text(174, 72, "3% · 300 = 9 g muối", 11, I));
      body += fade(phase(t, 0.68, 0.74), text(330, 40, "muối: 16 + 9 = 25 g", 12, G));
      body += conclusion(224, ["C% = 25/500 · 100% = 5%"], phase(t, 0.78, 0.86), 230, 182);
      const caption = pick(t, [
        [0, "Nồng độ phần trăm = khối lượng chất tan : khối lượng dung dịch · 100%."],
        [0.08, "Bình A có 200 · 8% = 16 g muối; bình B có 300 · 3% = 9 g muối."],
        [0.3, "Đổ cả hai bình vào bình C: dung dịch cộng lại 200 + 300 = 500 g, các hạt muối chuyển sang mà không mất đi."],
        [0.68, "Không có phản ứng nên khối lượng muối được bảo toàn: 16 + 9 = 25 g."],
        [0.78, "Nồng độ mới: 25 : 500 · 100% = 5%."]
      ]);
      return { body, caption };
    }
  };

  window.GeometryDefinitions.register(9, {
    "g9-v1-b1": b1,
    "g9-v1-b2": b2,
    "g9-v1-c1-review19": review19,
    "g9-v1-b3": b3,
    "g9-v1-c1-review24": review24,
    "g9-v1-b4": b4,
    "g9-v1-b5": b5,
    "g9-v1-c2-review36": review36,
    "g9-v1-b6": b6,
    "g9-v1-c2-review42": review42,
    "g9-v1-b7": b7,
    "g9-v1-b8": b8,
    "g9-v1-c3-review52": review52,
    "g9-v1-b9": b9,
    "g9-v1-b10": b10,
    "g9-v1-c3-review63": review63,
    "g9-v1-c3-review65": review65,
    "g9-v1-cactivities-activity114": activity114
  });
})();
