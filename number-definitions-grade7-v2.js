(() => {
  "use strict";

  // Animated definitions for grade 7, volume 2 (chapters VI–VIII and activities).
  const G = "#16766a", O = "#94520f", I = "#213c44", M = "#dceee3", B = "#e3edf7";
  const Y = "#e4ac62", BL = "#829ebe", W = "#ffffff", R = "#d0583f", CREAM = "#fff7e8", PEACH = "#fbe9d2";
  const PI = Math.PI;
  const lerp = (a, b, t) => a + (b - a) * t;
  const phase = (t, start, end) => Math.max(0, Math.min(1, (t - start) / (end - start)));
  const ease = t => t * t * (3 - 2 * t);
  const r2 = n => Math.round(n * 100) / 100;
  const esc = v => String(v).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  const tx = (x, y, v, size = 14, color = I, anchor = "middle") => window.MathFormat.svgText(r2(x), r2(y), String(v), size, color, anchor);
  const bold = (x, y, v, size = 14, color = I, anchor = "middle") =>
    `<text x="${r2(x)}" y="${r2(y)}" text-anchor="${anchor}" font-size="${size}" font-weight="bold" fill="${color}" font-family="Arial, sans-serif">${esc(v)}</text>`;
  const rect = (x, y, w, h, fill = M, stroke = G, rx = 6, sw = 2) =>
    `<rect x="${r2(x)}" y="${r2(y)}" width="${r2(Math.max(0, w))}" height="${r2(Math.max(0, h))}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
  const ln = (x1, y1, x2, y2, c = I, w = 2, dash = "") =>
    `<line x1="${r2(x1)}" y1="${r2(y1)}" x2="${r2(x2)}" y2="${r2(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const dot = (x, y, r, fill = Y, stroke = I) =>
    `<circle cx="${r2(x)}" cy="${r2(y)}" r="${r2(r)}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`;
  const fade = (o, s) => o <= 0 ? "" : o >= 1 ? s : `<g opacity="${r2(o)}">${s}</g>`;
  const pick = (t, list) => { let c = list[0][1]; for (const [s, v] of list) if (t >= s) c = v; return c; };
  const conclude = (o, v, y = 214, size = 13, w = 390) =>
    fade(o, rect(210 - w / 2, y, w, 36, CREAM, O, 10) + tx(210, y + 23, v, size, I));
  const partial = (x1, y1, x2, y2, p, c = O, w = 2) => p > 0 ? ln(x1, y1, lerp(x1, x2, p), lerp(y1, y2, p), c, w) : "";

  // Value moving through a list, holding at each value.
  function stepper(t, vals, start, hold, move) {
    let v = vals[0], idx = 0, time = start + hold;
    for (let i = 1; i < vals.length; i++) {
      const p = ease(phase(t, time, time + move));
      if (p > 0) { v = lerp(vals[i - 1], vals[i], p); if (p >= 1) idx = i; }
      time += move + hold;
    }
    return { v, idx, settled: Math.abs(v - vals[idx]) < 1e-9 };
  }

  // Hand-drawn fraction (for cross multiplication arrows with known positions).
  const frac = (x, y, n, d, size = 18, c = I) =>
    tx(x, y, n, size, c) + ln(x - 17, y + 7, x + 17, y + 7, c, 2) + tx(x, y + 27, d, size, c);
  function crossPart(y, pA, pB, [n1, d1, n2, d2], [t1, t2], show = 1) {
    return fade(show, frac(150, y, n1, d1) + tx(190, y + 14, "=", 20) + frac(230, y, n2, d2)) +
      partial(162, y - 4, 216, y + 22, pA, O) + partial(162, y + 22, 216, y - 4, pB, G) +
      fade(phase(pA, .6, 1), tx(320, y + 2, t1, 15, O, "start")) +
      fade(phase(pB, .6, 1), tx(320, y + 26, t2, 15, G, "start"));
  }

  // Bar split into equal parts with a shaded length.
  function bar(x, y, w, h, parts, fillW, color) {
    let s = rect(x, y, w, h, W, I, 3, 1.5);
    if (fillW > 0) s += `<rect x="${x}" y="${y}" width="${r2(fillW)}" height="${h}" fill="${color}" opacity="0.85"/>`;
    for (let i = 1; i < parts; i++) s += ln(x + w * i / parts, y, x + w * i / parts, y + h, I, 1);
    return s + rect(x, y, w, h, "none", I, 3, 1.5);
  }

  // ---------- Chương VI ----------
  const b20 = {
    title: "Tỉ lệ thức 6/9 = 10/15",
    duration: 14000,
    printProgress: 1,
    frame(t) {
      const pa = ease(phase(t, .05, .28)), pb = ease(phase(t, .18, .42)), align = phase(t, .44, .52);
      let body = tx(210, 24, "Hai tỉ số 6/9 và 10/15 có bằng nhau không?", 14, I);
      body += tx(38, 72, "6/9", 15, G) + bar(70, 48, 270, 28, 9, pa * 180, G);
      body += tx(38, 122, "10/15", 15, O) + bar(70, 98, 270, 28, 15, pb * 180, Y);
      body += fade(pa, tx(70 + pa * 180 / 2, 44, `${Math.round(pa * 6)} phần`, 11, G));
      body += fade(pb, tx(70 + pb * 180 / 2, 142, `${Math.round(pb * 10)} phần`, 11, O));
      body += fade(align, ln(250, 40, 250, 134, R, 2, "5 4") + tx(377, 98, "= 2/3", 15, R));
      const ca = ease(phase(t, .55, .66)), cb = ease(phase(t, .66, .77));
      body += crossPart(166, ca, cb, ["6", "9", "10", "15"], ["6 · 15 = 90", "9 · 10 = 90"], phase(t, .52, .56));
      body += conclude(phase(t, .82, .9), "6/9 = 10/15 là tỉ lệ thức vì 6 · 15 = 9 · 10 = 90");
      const caption = pick(t, [
        [0, "Tỉ số 6/9: tô 6 trong 9 phần bằng nhau của một thanh."],
        [.18, "Tỉ số 10/15: tô 10 trong 15 phần bằng nhau của thanh cùng độ dài."],
        [.44, "Hai phần tô dài bằng nhau: cả hai tỉ số đều bằng 2/3."],
        [.52, "Kiểm tra bằng nhân chéo: 6 · 15 = 90 và 9 · 10 = 90, hai tích chéo bằng nhau."],
        [.82, "Đẳng thức của hai tỉ số a/b = c/d (b, d ≠ 0) gọi là tỉ lệ thức; khi đó ad = bc."]
      ]);
      return { body, caption };
    }
  };

  // Blocks: each block is one share k.
  const PITCH = 32, BW = 30, BH = 26;
  const block = (x, y, label, fill, stroke, o = 1, hl = false) =>
    fade(o, rect(x, y, BW, BH, fill, hl ? R : stroke, 5, hl ? 3 : 1.5) + tx(x + BW / 2, y + 18, label, 13, I));

  function sumScene(s, c) {
    const appear = phase(s, .02, .18);
    const m = ease(phase(s, .28, .46)) - ease(phase(s, .74, .88));
    const showK = s >= .6, n = c.na + c.nb, mx = 210 - n * PITCH / 2 + 1;
    const lbl = showK ? String(c.k) : "k";
    let body = tx(210, 24, c.head, 14, I);
    body += fade(appear, tx(c.x0 - 16, 62, c.a, 15, G) + tx(c.x0 - 16, 102, c.b, 15, O));
    for (let i = 0; i < c.na; i++)
      body += block(lerp(c.x0 + i * PITCH, mx + i * PITCH, m), lerp(44, 140, m), lbl, M, G, appear);
    for (let j = 0; j < c.nb; j++)
      body += block(lerp(c.x0 + j * PITCH, mx + (c.na + j) * PITCH, m), lerp(84, 140, m), lbl, PEACH, O, appear);
    const merged = phase(s, .44, .52);
    body += fade(merged, ln(mx, 174, mx + n * PITCH - 2, 174, I, 1.5) + ln(mx, 169, mx, 179, I, 1.5) +
      ln(mx + n * PITCH - 2, 169, mx + n * PITCH - 2, 179, I, 1.5) +
      tx(210, 194, `${c.a} + ${c.b} = ${c.total} ứng với ${c.na} + ${c.nb} = ${n} phần`, 13, I));
    body += fade(phase(s, .58, .64), bold(210, 214, `k = ${c.total} : ${n} = ${c.k}`, 14, R));
    const fin = phase(s, .88, .95), endX = c.x0 + Math.max(c.na, c.nb) * PITCH + 8;
    body += fade(appear * (1 - fin), tx(endX, 62, `${c.a} = ${c.na}k`, 13, G, "start") + tx(endX, 102, `${c.b} = ${c.nb}k`, 13, O, "start"));
    body += fade(fin, tx(endX, 62, `${c.a} = ${c.na} · ${c.k} = ${c.na * c.k}`, 13, G, "start") +
      tx(endX, 102, `${c.b} = ${c.nb} · ${c.k} = ${c.nb * c.k}`, 13, O, "start"));
    return body;
  }

  function diffScene(s, c) {
    const appear = phase(s, .02, .18);
    const m = ease(phase(s, .24, .4)) - ease(phase(s, .74, .86));
    const cancel = phase(s, .4, .5) * (1 - phase(s, .72, .8));
    const showK = s >= .6, lbl = showK ? String(c.k) : "k", nd = c.na - c.nb;
    let body = tx(210, 24, c.head, 14, I);
    body += fade(appear, tx(c.x0 - 16, 70, c.a, 15, G) + tx(c.x0 - 16, 122, c.b, 15, O));
    for (let i = 0; i < c.na; i++)
      body += block(c.x0 + i * PITCH, 52, lbl, M, G, appear * (i < c.nb ? 1 - .75 * cancel : 1), i >= c.nb && cancel > 0);
    for (let j = 0; j < c.nb; j++)
      body += block(c.x0 + j * PITCH, lerp(104, 52, m), lbl, PEACH, O, appear * (1 - .75 * cancel));
    const bx1 = c.x0 + c.nb * PITCH, bx2 = c.x0 + c.na * PITCH - 2;
    body += fade(cancel, ln(bx1, 88, bx2, 88, R, 1.5) + ln(bx1, 83, bx1, 93, R, 1.5) + ln(bx2, 83, bx2, 93, R, 1.5) +
      tx((bx1 + bx2) / 2, 106, `${nd} phần = ${c.diff}`, 13, R));
    body += fade(phase(s, .46, .52), tx(210, 156, `${c.a} − ${c.b} = ${c.diff} ứng với ${c.na} − ${c.nb} = ${nd} phần`, 13, I));
    body += fade(phase(s, .58, .64), bold(210, 178, `k = ${c.diff} : ${nd} = ${c.k}`, 14, R));
    const fin = phase(s, .86, .93), endX = c.x0 + c.na * PITCH + 8;
    body += fade(appear * (1 - fin), tx(endX, 70, `${c.a} = ${c.na}k`, 13, G, "start") + tx(endX - (c.na - c.nb) * PITCH, 122, `${c.b} = ${c.nb}k`, 13, O, "start"));
    body += fade(fin, tx(endX, 70, `${c.a} = ${c.na} · ${c.k} = ${c.na * c.k}`, 13, G, "start") +
      tx(endX - (c.na - c.nb) * PITCH, 122, `${c.b} = ${c.nb} · ${c.k} = ${c.nb * c.k}`, 13, O, "start"));
    return body;
  }

  const b21 = {
    title: "Dãy tỉ số bằng nhau: dùng tổng hoặc hiệu",
    duration: 20000,
    printProgress: 1,
    frame(t) {
      let body, caption;
      if (t < .5) {
        const s = t / .5;
        body = sumScene(s, { head: "a/3 = b/5 = k và a + b = 64", a: "a", b: "b", na: 3, nb: 5, total: 64, k: 8, x0: 90 });
        caption = pick(s, [
          [0, "a/3 = b/5 = k nghĩa là a gồm 3 phần k, b gồm 5 phần k bằng nhau."],
          [.28, "Ghép a và b lại: a + b gồm 3 + 5 = 8 phần bằng nhau."],
          [.58, "Tổng 64 chia đều cho 8 phần nên k = (a + b)/(3 + 5) = 64/8 = 8."],
          [.86, "Nhân k với từng mẫu: a = 3 · 8 = 24, b = 5 · 8 = 40."]
        ]);
      } else {
        const s = (t - .5) / .5;
        body = diffScene(s, { head: "x/7 = y/4 = k và x − y = 18", a: "x", b: "y", na: 7, nb: 4, diff: 18, k: 6, x0: 70 });
        body += conclude(phase(s, .9, .97), "(a + b)/(3 + 5) = 64/8 = 8 ; (x − y)/(7 − 4) = 18/3 = 6", 196, 13);
        caption = pick(s, [
          [0, "Với hiệu: x gồm 7 phần k, y gồm 4 phần k."],
          [.24, "Đặt y lên x: 4 phần của y triệt tiêu 4 phần của x."],
          [.46, "Còn lại 7 − 4 = 3 phần, ứng với x − y = 18, nên k = 18 : 3 = 6."],
          [.86, "x = 7 · 6 = 42, y = 4 · 6 = 24. Tổng hay hiệu các tử chia tổng hay hiệu các mẫu (khác 0) đều bằng k."]
        ]);
      }
      return { body, caption };
    }
  };

  const c6r10 = {
    title: "Tìm số từ dãy tỉ số và tích chéo",
    duration: 18000,
    printProgress: 1,
    frame(t) {
      let body, caption;
      if (t < .55) {
        const s = t / .55;
        body = sumScene(s, { head: "x/4 = y/7 = k và x + y = 55", a: "x", b: "y", na: 4, nb: 7, total: 55, k: 5, x0: 60 });
        caption = pick(s, [
          [0, "x gồm 4 phần k, y gồm 7 phần k bằng nhau."],
          [.28, "Ghép lại: x + y = 55 ứng với 4 + 7 = 11 phần."],
          [.58, "Mỗi phần k = 55 : 11 = 5."],
          [.86, "x = 4 · 5 = 20, y = 7 · 5 = 35."]
        ]);
      } else {
        const s = (t - .55) / .45;
        body = tx(210, 26, "Tìm t biết 3/8 = t/24", 15, I);
        body += crossPart(70, ease(phase(s, .1, .3)), ease(phase(s, .3, .5)), ["3", "8", "t", "24"], ["3 · 24 = 72", "8 · t = 72"]);
        body += fade(phase(s, .55, .65), bold(210, 140, "t = 72 : 8 = 9", 15, R));
        body += fade(phase(s, .66, .76), tx(210, 166, "Kiểm tra: 3 · 24 = 72 và 8 · 9 = 72, tích chéo bằng nhau", 13, G));
        body += conclude(phase(s, .82, .92), "x = 20 ; y = 35 ; t = 9 (3 · 24 = 8 · 9)", 196, 14);
        caption = pick(s, [
          [0, "Tỉ lệ thức 3/8 = t/24 cho tích chéo bằng nhau."],
          [.1, "Nhân chéo: 3 · 24 = 72 và 8 · t."],
          [.55, "Từ 8 · t = 72 suy ra t = 9."],
          [.66, "Thay lại để kiểm tra: 3 · 24 = 8 · 9 = 72."],
          [.82, "Tỉ lệ thức: tích chéo bằng nhau; dãy tỉ số bằng nhau: dùng tổng (hoặc hiệu) có mẫu khác 0 để tìm k."]
        ]);
      }
      return { body, caption };
    }
  };

  const b22 = {
    title: "Đại lượng tỉ lệ thuận: giá gạo y = 18x",
    duration: 14000,
    printProgress: 1,
    frame(t) {
      const ox = 60, oy = 190, X = x => ox + x * 50, Yp = y => oy - y * 130 / 90;
      let body = ln(ox, oy, 322, oy, I, 1.5) + ln(ox, oy, ox, 50, I, 1.5);
      body += tx(ox + 6, 44, "y (nghìn đồng)", 12, I, "start") + tx(326, 194, "x (kg)", 12, I, "start");
      for (let x = 1; x <= 5; x++) body += ln(X(x), oy, X(x), oy + 5, I, 1.5) + tx(X(x), oy + 18, x, 12);
      const lineP = ease(phase(t, .58, .72));
      body += partial(ox, oy, X(5), Yp(90), lineP, G, 2.5);
      let cur = 0;
      for (let x = 1; x <= 5; x++) {
        const p = phase(t, .06 + (x - 1) * .1, .12 + (x - 1) * .1);
        if (p <= 0) continue;
        cur = x;
        const y = 18 * x, hl = t > .76 && (x === 3 || x === 5);
        body += fade(p, ln(X(x), oy, X(x), Yp(y), BL, 1.2, "4 3") + ln(ox, Yp(y), X(x), Yp(y), BL, 1.2, "4 3") +
          tx(ox - 6, Yp(y) + 4, y, 11, I, "end") + dot(X(x), Yp(y), hl ? 7 : 5, hl ? Y : G));
      }
      if (cur) {
        body += tx(370, 66, "Tỉ số y/x", 13, I);
        body += bold(370, 92, `${18 * cur} : ${cur} = 18`, 14, G);
        body += tx(370, 116, `${cur} kg → ${18 * cur}`, 12, I);
      }
      body += fade(lineP, bold(370, 150, "k = 18", 15, R));
      body += conclude(phase(t, .8, .88), "y = 18x : 3 kg giá 54, 5 kg giá 90 nghìn đồng ; y/x = 18", 214, 12);
      const caption = pick(t, [
        [0, "Gạo cùng đơn giá: 3 kg giá 54 nghìn đồng nên 1 kg giá 18 nghìn đồng."],
        [.06, "Mỗi khi x tăng 1 kg, giá y tăng thêm 18 nghìn đồng; tỉ số y/x luôn bằng 18."],
        [.58, "Các điểm (x; y) nằm trên một đường thẳng đi qua gốc O: y = 18x."],
        [.8, "y tỉ lệ thuận với x theo hệ số k = 18 ≠ 0: y = kx. Vậy 5 kg giá 18 · 5 = 90 nghìn đồng."]
      ]);
      return { body, caption };
    }
  };

  const b23 = {
    title: "Đại lượng tỉ lệ nghịch: x máy · y giờ = 36",
    duration: 15000,
    printProgress: 1,
    frame(t) {
      const vals = [4, 9, 12, 6], st = stepper(t, vals, .02, .13, .1), x = st.v, y = 36 / x, u = 13;
      const left = 40, bottom = 200, w = x * u, h = y * u;
      let body = tx(210, 24, "4 máy làm xong việc trong 9 giờ: cả việc là 36 máy·giờ", 13, I);
      body += rect(left, bottom - h, w, h, M, G, 2, 2);
      if (st.settled) {
        for (let i = 1; i < x; i++) body += ln(left + i * u, bottom - h, left + i * u, bottom, G, .6);
        for (let j = 1; j < y; j++) body += ln(left, bottom - j * u, left + w, bottom - j * u, G, .6);
        body += tx(left + w / 2, bottom - h - 8, `${x} máy × ${y} giờ`, 12, O);
      }
      const hx = [262, 318, 376];
      body += tx(hx[0], 56, "x (máy)", 12, G) + tx(hx[1], 56, "y (giờ)", 12, G) + tx(hx[2], 56, "x · y", 12, G) + ln(236, 64, 404, 64, I, 1);
      vals.forEach((v, i) => {
        if (i > st.idx) return;
        const yy = 86 + i * 24, hl = v === 6 && t > .8;
        if (hl) body += rect(238, yy - 16, 166, 22, PEACH, O, 4, 1.5);
        body += tx(hx[0], yy, v, 13) + tx(hx[1], yy, 36 / v, 13) + tx(hx[2], yy, 36, 13, R);
      });
      body += conclude(phase(t, .82, .9), "x · y = 36 không đổi ⇒ 6 máy cần 36 : 6 = 6 giờ", 214, 13);
      const caption = pick(t, [
        [0, "Hình chữ nhật 4 × 9 ô: mỗi ô là 1 máy làm trong 1 giờ, tổng 36 ô là khối lượng công việc."],
        [.15, "Tăng số máy thì hình rộng ra nhưng thấp xuống: diện tích (công việc) vẫn là 36 ô."],
        [.6, "Số máy tăng bao nhiêu lần thì số giờ giảm bấy nhiêu lần; tích x · y luôn bằng 36."],
        [.82, "y tỉ lệ nghịch với x theo hệ số a = 36: y = 36/x. Với 6 máy: y = 36 : 6 = 6 giờ."]
      ]);
      return { body, caption };
    }
  };

  const c6r19 = {
    title: "Tỉ lệ thuận giữ tỉ số, tỉ lệ nghịch giữ tích",
    duration: 15000,
    printProgress: 1,
    frame(t) {
      let body = ln(210, 14, 210, 196, BL, 1.5, "4 4");
      body += tx(105, 30, "Tỉ lệ thuận: vé cùng giá", 12, G) + tx(315, 30, "Tỉ lệ nghịch: cùng một việc", 12, O);
      const c = Math.min(7, Math.floor(phase(t, .04, .42) * 7.999));
      for (let i = 0; i < c; i++) {
        const hl = (i === 3 && c >= 4) || (i === 6 && c === 7);
        body += rect(14 + i * 27, 50, 24, 36, hl ? Y : M, G, 4, 1.5) + tx(26 + i * 27, 73, "25", 11);
      }
      if (c) body += tx(105, 110, `${c} vé: ${c} · 25 = ${25 * c} nghìn`, 13, I);
      body += fade(phase(t, .42, .48), tx(105, 136, "4 vé → 100 ; 7 vé → 175", 13, G));
      body += fade(phase(t, .44, .5), tx(105, 172, "100/4 = 175/7 = 25", 14, R));
      const p = ease(phase(t, .52, .72)), x = lerp(5, 10, p), y = 60 / x, u = 10, L = 255, Bt = 180;
      body += fade(phase(t, .44, .5), rect(L, Bt - y * u, x * u, y * u, PEACH, O, 2, 2));
      if (t >= .44 && (p === 0 || p === 1)) {
        for (let i = 1; i < x; i++) body += ln(L + i * u, Bt - y * u, L + i * u, Bt, O, .5);
        for (let j = 1; j < y; j++) body += ln(L, Bt - j * u, L + x * u, Bt - j * u, O, .5);
        body += fade(phase(t, .46, .5), tx(L + x * u / 2, Bt - y * u - 6, `${x} người × ${y} ngày`, 12, O));
        body += fade(phase(t, .46, .5), tx(315, 200, `${x} · ${y} = 60 ngày công`, 13, R));
      }
      body += conclude(phase(t, .8, .88), "Thuận: tỉ số không đổi (25) ; nghịch: tích không đổi (60)", 216, 12);
      const caption = pick(t, [
        [0, "Vé cùng giá 25 nghìn: thêm một vé thì thêm 25 nghìn, số tiền tỉ lệ thuận với số vé."],
        [.42, "4 vé hết 100 nghìn, 7 vé hết 175 nghìn: tỉ số tiền/số vé luôn bằng 25."],
        [.52, "Cùng một công việc, năng suất như nhau: số người gấp đôi thì số ngày giảm một nửa."],
        [.72, "5 · 12 = 10 · 6 = 60: tích không đổi nên số ngày tỉ lệ nghịch với số người."],
        [.8, "Chọn mô hình theo điều kiện thực tế: đơn giá cố định → tỉ lệ thuận; công việc cố định → tỉ lệ nghịch."]
      ]);
      return { body, caption };
    }
  };

  const c6r21 = {
    title: "Chia 84 cây theo tỉ lệ 2 : 3 : 7",
    duration: 15000,
    printProgress: 1,
    frame(t) {
      const split = phase(t, .12, .3), colorP = phase(t, .32, .42), mv = ease(phase(t, .46, .62));
      const groupOf = i => i < 2 ? 0 : i < 5 ? 1 : 2;
      const gx = [30, 98, 194], gs = [0, 2, 5], gc = [[M, G], [PEACH, O], [B, BL]], gn = [2, 3, 7];
      let body = tx(210, 24, "84 cây chia cho ba tổ theo tỉ lệ 2 : 3 : 7", 14, I);
      body += fade(split, tx(210, 48, "2 + 3 + 7 = 12 phần ; mỗi phần 84 : 12 = 7 cây", 12, R));
      if (split === 0) body += rect(42, 62, 336, 30, M, G, 4, 2) + bold(210, 82, "84 cây", 14, G);
      else for (let i = 0; i < 12; i++) {
        const g = groupOf(i), [fill, stroke] = colorP > 0 ? gc[g] : [M, G];
        const x = lerp(42 + 28 * i, gx[g] + 28 * (i - gs[g]), mv), y = lerp(62, 100, mv);
        body += fade(i < split * 12 ? 1 : 0.35, rect(x, y, 28, 30, fill, stroke, 2, 1.5) + (t > .36 ? tx(x + 14, y + 20, "7", 12) : ""));
      }
      [0, 1, 2].forEach(g => {
        const cx = gx[g] + 14 * gn[g];
        body += fade(phase(t, .62 + g * .03, .66 + g * .03),
          bold(cx, 152, `Tổ ${g + 1}`, 12, gc[g][1]) + tx(cx, 170, `${gn[g]} · 7 = ${gn[g] * 7}`, 13, I));
      });
      body += fade(phase(t, .74, .8), tx(210, 196, "Cùng quãng đường: 40 · 3 = 60 · t = 120 ⇒ t = 2 giờ", 12, O));
      body += conclude(phase(t, .84, .92), "k = 84 : 12 = 7 ⇒ ba tổ nhận 14, 21, 49 cây", 210, 13);
      const caption = pick(t, [
        [0, "Có 84 cây cần chia cho ba tổ theo tỉ lệ 2 : 3 : 7, tức x/2 = y/3 = z/7 = k."],
        [.12, "Chia thanh 84 thành 2 + 3 + 7 = 12 phần bằng nhau, mỗi phần là k = 84/12 = 7 cây."],
        [.46, "Tổ 1 lấy 2 phần, tổ 2 lấy 3 phần, tổ 3 lấy 7 phần: 14, 21 và 49 cây (tổng 84)."],
        [.74, "Với quãng đường cố định, vận tốc và thời gian tỉ lệ nghịch: 40 · 3 = 60 · t nên t = 2 giờ."],
        [.84, "Dãy tỉ số bằng nhau giúp chia một tổng theo tỉ lệ; mô hình y = kx hay xy = a cần giả thiết cố định."]
      ]);
      return { body, caption };
    }
  };

  // ---------- Chương VII ----------
  const b24 = {
    title: "Biểu thức đại số S = x(x + 3)",
    duration: 14000,
    printProgress: 1,
    frame(t) {
      const st = stepper(t, [1, 2, 3, 4], .02, .1, .08), x = st.v, u = 20, L = 70, T = 50;
      const w = (x + 3) * u, h = x * u;
      let body = tx(210, 26, "Hình chữ nhật rộng x cm, dài x + 3 cm", 14, I);
      body += rect(L, T, w, h, M, G, 2, 2);
      if (st.settled) {
        for (let i = 1; i < x + 3; i++) body += ln(L + i * u, T, L + i * u, T + h, G, .6);
        for (let j = 1; j < x; j++) body += ln(L, T + j * u, L + w, T + j * u, G, .6);
      }
      body += tx(L - 8, T + h / 2 + 5, "x", 14, O, "end") + tx(L + w / 2, T + h + 18, "x + 3", 14, O);
      if (st.settled) body += rect(L + w / 2 - 20, T + h / 2 - 9, 40, 18, W, G, 4, 1) + bold(L + w / 2, T + h / 2 + 5, `${x * (x + 3)} ô`, 12, G);
      body += tx(290, 56, "x", 13, G) + tx(360, 56, "S = x(x + 3)", 13, G) + ln(260, 64, 410, 64, I, 1);
      for (let i = 0; i <= st.idx; i++) {
        const v = i + 1, yy = 86 + i * 24;
        if (v === 4 && t > .62) body += rect(262, yy - 16, 148, 22, PEACH, O, 4, 1.5);
        body += tx(290, yy, v, 13) + tx(360, yy, `${v} · ${v + 3} = ${v * (v + 3)}`, 13);
      }
      body += fade(phase(t, .62, .7), tx(210, 186, "x = 4: S = 4 · (4 + 3) = 4 · 7 = 28 (cm²)", 14, R));
      body += conclude(phase(t, .8, .88), "Thay chữ x bằng số 4 vào S = x(x + 3) được giá trị 28", 206, 13);
      const caption = pick(t, [
        [0, "Chữ x đại diện cho chiều rộng; chiều dài là x + 3, diện tích là biểu thức đại số S = x(x + 3)."],
        [.12, "Khi x thay đổi, hình thay đổi và giá trị của S thay đổi theo: x = 1, 2, 3, 4 cho S = 4, 10, 18, 28."],
        [.62, "Tính giá trị: thay x = 4 vào biểu thức rồi tính: 4 · 7 = 28 cm²."],
        [.8, "Biểu thức đại số gồm số, chữ và phép toán. Thay số âm cần ngoặc: 2(−2)² − 3(−2) + 1 = 15."]
      ]);
      return { body, caption };
    }
  };

  const card = (x, y, v, fill = W, stroke = G, o = 1) =>
    fade(o, rect(x - 32, y, 64, 34, fill, stroke, 8, 2) + tx(x, y + 23, v, 16, I));

  const b25 = {
    title: "Thu gọn đa thức và tìm nghiệm",
    duration: 15000,
    printProgress: 1,
    frame(t) {
      const hl = phase(t, .1, .18), mv = ease(phase(t, .26, .44)), merge = phase(t, .42, .48);
      let body = tx(210, 24, "P(x) = 2x² − x + 3x² + 4", 15, I);
      const xs = [60, 150, 240, 330], to = [120, 210, 120, 300];
      const terms = ["2x²", "− x", "+ 3x²", "+ 4"];
      terms.forEach((v, i) => {
        const sq = i === 0 || i === 2, x = lerp(xs[i], to[i], mv), y = lerp(40, 100, mv);
        const fill = sq && hl > 0 ? PEACH : W, stroke = sq && hl > 0 ? O : G;
        body += card(x, y, i === 3 && mv > .5 ? "+ 4" : v, fill, stroke, sq ? 1 - merge : 1);
      });
      body += fade(merge, card(120, 100, "5x²", Y, O));
      body += fade(phase(t, .5, .56), tx(120, 154, "bậc 2", 13, R) + tx(300, 154, "hệ số tự do 4", 13, R) +
        tx(210, 90, "P(x) = 5x² − x + 4", 13, G));
      body += fade(phase(t, .6, .66), tx(210, 182, "Q(x) = 2x − 6 ; thay x = 3:", 14, I));
      body += fade(phase(t, .68, .74), bold(210, 204, "Q(3) = 2 · 3 − 6 = 0", 15, R));
      body += conclude(phase(t, .82, .9), "P(x) = 5x² − x + 4 có bậc 2 ; Q(3) = 0 nên 3 là nghiệm của Q", 214, 12);
      const caption = pick(t, [
        [0, "Đa thức một biến là tổng các đơn thức của biến x với số mũ nguyên không âm."],
        [.1, "2x² và 3x² có cùng số mũ 2: đó là các hạng tử đồng dạng."],
        [.26, "Cộng hệ số: 2x² + 3x² = 5x². Sắp xếp theo số mũ giảm dần: P(x) = 5x² − x + 4."],
        [.5, "Số mũ lớn nhất có hệ số khác 0 là 2 nên P có bậc 2; hạng tử không chứa x là hệ số tự do 4."],
        [.6, "Kiểm tra nghiệm: thay x = 3 vào Q(x) = 2x − 6 được 0."],
        [.82, "Số a là nghiệm của đa thức P nếu P(a) = 0. Ở đây Q(3) = 0 nên 3 là nghiệm của Q."]
      ]);
      return { body, caption };
    }
  };

  // Column layout for adding/subtracting polynomials.
  function columns(s, c) {
    let body = "";
    c.heads.forEach((h, j) => body += tx(c.xs[j], 46, h, 12, G));
    const rowY = i => 80 + 32 * i, lineY = rowY(c.rows.length - 1) + 14, resY = lineY + 28;
    c.result.terms.forEach((_, j) => {
      const p = phase(s, c.result.at + j * .1, c.result.at + j * .1 + .06), out = phase(s, c.result.at + j * .1 + .1, c.result.at + j * .1 + .14);
      if (p > 0 && out < 1) body += fade(p * (1 - out), rect(c.xs[j] - 40, 54, 80, resY - 44, B, BL, 6, 1));
    });
    c.rows.forEach((r, i) => {
      const flip = c.flip && c.flip.row === i ? phase(s, c.flip.at, c.flip.at + .08) : 0;
      body += fade(1 - flip, tx(60, rowY(i), r.label, 14, r.color)) + fade(flip, tx(60, rowY(i), c.flip ? c.flip.label : "", 14, O));
      r.terms.forEach((v, j) => {
        body += fade(1 - flip, tx(c.xs[j], rowY(i), v, 16, I));
        if (flip > 0) body += fade(flip, tx(c.xs[j], rowY(i), c.flip.terms[j], 16, O));
      });
    });
    body += fade(phase(s, c.lineAt, c.lineAt + .05), ln(30, lineY, 400, lineY, I, 1.5) + tx(60, resY, c.result.label, 14, R));
    c.result.terms.forEach((v, j) => body += fade(phase(s, c.result.at + j * .1 + .03, c.result.at + j * .1 + .08), tx(c.xs[j], resY, v, 17, R)));
    return body;
  }

  const b26 = {
    title: "Cộng, trừ đa thức theo từng cột số mũ",
    duration: 18000,
    printProgress: 1,
    frame(t) {
      let body, caption;
      const heads = ["x²", "x", "hằng số"], xs = [170, 260, 350];
      if (t < .5) {
        const s = t / .5;
        body = tx(210, 22, "P = 3x² + 2x − 1 ; Q = x² − 5x + 4", 14, I);
        body += columns(s, {
          heads, xs, lineAt: .15,
          rows: [{ label: "P", color: G, terms: ["3x²", "+ 2x", "− 1"] }, { label: "Q", color: G, terms: ["x²", "− 5x", "+ 4"] }],
          result: { label: "P + Q", terms: ["4x²", "− 3x", "+ 3"], at: .22 }
        });
        body += fade(phase(s, .55, .62), tx(210, 186, "3 + 1 = 4 ; 2 + (−5) = −3 ; −1 + 4 = 3", 13, O));
        body += conclude(phase(s, .72, .8), "P + Q = 4x² − 3x + 3", 204, 15, 260);
        caption = pick(s, [
          [0, "Viết P và Q thẳng cột theo số mũ: cột x², cột x, cột hằng số."],
          [.22, "Cộng hệ số trong từng cột: 3 + 1 = 4, 2 + (−5) = −3, −1 + 4 = 3."],
          [.72, "P + Q = 4x² − 3x + 3."]
        ]);
      } else {
        const s = (t - .5) / .5;
        body = tx(210, 22, "A = 2x² − x + 5 ; B = −x² + 3x − 2", 14, I);
        body += columns(s, {
          heads, xs, lineAt: .35,
          rows: [{ label: "A", color: G, terms: ["2x²", "− x", "+ 5"] }, { label: "B", color: G, terms: ["−x²", "+ 3x", "− 2"] }],
          flip: { row: 1, at: .14, label: "−B", terms: ["+ x²", "− 3x", "+ 2"] },
          result: { label: "A − B", terms: ["3x²", "− 4x", "+ 7"], at: .42 }
        });
        body += fade(phase(s, .14, .22), tx(210, 186, "A − B = A + (−B): đổi dấu mọi hạng tử của B", 13, O));
        body += conclude(phase(s, .78, .86), "A − B = 3x² − 4x + 7", 204, 15, 260);
        caption = pick(s, [
          [0, "Trừ đa thức: A − B. Trước hết viết thẳng cột theo số mũ."],
          [.14, "Đổi dấu mọi hạng tử của đa thức bị trừ B: −x² thành +x², +3x thành −3x, −2 thành +2."],
          [.42, "Cộng từng cột: 2 + 1 = 3, −1 + (−3) = −4, 5 + 2 = 7."],
          [.78, "A − B = 3x² − 4x + 7. Cộng hoặc trừ đa thức: cộng hoặc trừ hệ số các hạng tử cùng số mũ."]
        ]);
      }
      return { body, caption };
    }
  };

  const c7r34 = {
    title: "Cộng, trừ đa thức rồi thay số",
    duration: 18000,
    printProgress: 1,
    frame(t) {
      let body, caption;
      if (t < .52) {
        const s = t / .52;
        body = tx(210, 22, "P = 2x² + x − 3 ; Q = −x² + 4x + 1", 14, I);
        body += columns(s, {
          heads: ["x²", "x", "hằng số"], xs: [170, 260, 350], lineAt: .12,
          rows: [{ label: "P", color: G, terms: ["2x²", "+ x", "− 3"] }, { label: "Q", color: G, terms: ["−x²", "+ 4x", "+ 1"] }],
          result: { label: "P + Q", terms: ["x²", "+ 5x", "− 2"], at: .18 }
        });
        body += fade(phase(s, .58, .66), tx(210, 186, "x = 2: 2² + 5 · 2 − 2 = 4 + 10 − 2", 14, O));
        body += conclude(phase(s, .74, .82), "P + Q tại x = 2 bằng 12", 204, 15, 260);
        caption = pick(s, [
          [0, "Thu gọn trước: cộng P và Q theo từng cột số mũ."],
          [.18, "Cột x²: 2 − 1 = 1; cột x: 1 + 4 = 5; hằng số: −3 + 1 = −2. P + Q = x² + 5x − 2."],
          [.58, "Thay x = 2 vào đa thức đã thu gọn: 4 + 10 − 2 = 12."]
        ]);
      } else {
        const s = (t - .52) / .48;
        body = tx(210, 22, "A = 3x − 5 ; B = x − 1", 14, I);
        body += columns(s, {
          heads: ["x", "hằng số"], xs: [200, 310], lineAt: .3,
          rows: [{ label: "A", color: G, terms: ["3x", "− 5"] }, { label: "B", color: G, terms: ["x", "− 1"] }],
          flip: { row: 1, at: .1, label: "−B", terms: ["− x", "+ 1"] },
          result: { label: "A − B", terms: ["2x", "− 4"], at: .36 }
        });
        body += fade(phase(s, .62, .7), tx(210, 186, "2x − 4 = 0 khi x = 2 (vì 2 · 2 − 4 = 0)", 14, O));
        body += conclude(phase(s, .78, .86), "P + Q = 12 tại x = 2 ; A − B = 2x − 4 có nghiệm x = 2", 204, 12);
        caption = pick(s, [
          [0, "Tính A − B: viết thẳng cột rồi đổi dấu mọi hạng tử của B."],
          [.36, "Cộng từng cột: 3x − x = 2x; −5 + 1 = −4. A − B = 2x − 4."],
          [.62, "Nghiệm là giá trị làm đa thức bằng 0: thay x = 2 được 2 · 2 − 4 = 0."],
          [.78, "Đa thức thu gọn theo số mũ, rồi cộng trừ hoặc thay số để tính giá trị và kiểm tra nghiệm."]
        ]);
      }
      return { body, caption };
    }
  };

  // Multiplication table: every term times every term.
  function mulTable(s, c) {
    const L = 110, T = 50, cw = 90, ch = 40;
    let body = tx(210, 30, c.title, 16, I);
    const k = Math.min(4, Math.floor(phase(s, .1, .5) * 4.999));
    const cur = s >= .1 && s < .54 ? Math.min(3, Math.floor(phase(s, .1, .5) * 4)) : -1;
    for (let j = 0; j < 2; j++) {
      const on = cur >= 0 && cur % 2 === j;
      body += rect(L + j * cw, T, cw, 30, on ? Y : B, BL, 2, 1.5) + tx(L + j * cw + cw / 2, T + 21, c.cols[j], 15);
    }
    for (let i = 0; i < 2; i++) {
      const on = cur >= 0 && Math.floor(cur / 2) === i;
      body += rect(L - 56, T + 30 + i * ch, 56, ch, on ? Y : PEACH, O, 2, 1.5) + tx(L - 28, T + 56 + i * ch, c.rows[i], 15);
    }
    const like = phase(s, .56, .64);
    for (let n = 0; n < 4; n++) {
      const i = Math.floor(n / 2), j = n % 2, off = i !== j;
      body += rect(L + j * cw, T + 30 + i * ch, cw, ch, off && like > 0 ? CREAM : W, off && like > 0 ? R : G, 2, off && like > 0 ? 2.5 : 1.5);
      if (n < k) body += tx(L + j * cw + cw / 2, T + 56 + i * ch, c.cells[n], 16, G);
    }
    if (cur >= 0) body += tx(355, 110, c.prods[cur], 14, O);
    body += fade(phase(s, .66, .74), tx(210, 182, c.result, 15, R));
    return body;
  }

  const b27 = {
    title: "Nhân đa thức: mỗi hạng tử nhân với từng hạng tử",
    duration: 14000,
    printProgress: 1,
    frame(t) {
      let body = mulTable(t, {
        title: "(x + 2)(x − 3)", cols: ["x", "− 3"], rows: ["x", "+ 2"],
        cells: ["x²", "−3x", "2x", "−6"],
        prods: ["x · x = x²", "x · (−3) = −3x", "2 · x = 2x", "2 · (−3) = −6"],
        result: "x² − 3x + 2x − 6 = x² − x − 6"
      });
      body += conclude(phase(t, .8, .88), "Đủ 2 · 2 = 4 tích, thu gọn: (x + 2)(x − 3) = x² − x − 6", 206, 13);
      const caption = pick(t, [
        [0, "Kẻ bảng: hạng tử của đa thức thứ nhất ở hàng, của đa thức thứ hai ở cột."],
        [.1, "Nhân mỗi hạng tử của (x + 2) với từng hạng tử của (x − 3): nhân hệ số, cộng số mũ."],
        [.56, "Hai ô −3x và 2x cùng số mũ: cộng lại được −x."],
        [.8, "Tương tự 3x(2x² − x + 4) = 6x³ − 3x² + 12x. Nhân đủ mọi cặp rồi cộng và thu gọn."]
      ]);
      return { body, caption };
    }
  };

  // Items appear one by one: [time, x, y, text, color, size, bold?] or ["L", time, x1, y1, x2, y2].
  function steps(s, items) {
    let body = "";
    for (const it of items) {
      if (it[0] === "L") { body += partial(it[2], it[3], it[4], it[5], ease(phase(s, it[1], it[1] + .05)), I, 1.5); continue; }
      const [at, x, y, v, c = I, size = 16, b = false] = it;
      const o = phase(s, at, at + .04);
      if (o > 0) body += fade(o, b ? bold(x, y, v, size, c) : tx(x, y, v, size, c));
    }
    return body;
  }
  function divFrame(divisor) {
    return ln(240, 34, 240, 172, I, 2) + ln(240, 58, 350, 58, I, 2) + tx(295, 50, divisor, 16, I);
  }

  const b28 = {
    title: "Chia (x² + 3x + 5) cho (x + 1)",
    duration: 16000,
    printProgress: 1,
    frame(t) {
      let body = divFrame("x + 1") + steps(t, [
        [0, 70, 50, "x²"], [0, 135, 50, "+ 3x"], [0, 195, 50, "+ 5"],
        [.08, 268, 84, "x", O, 16, true],
        [.16, 70, 78, "x²", G], [.16, 135, 78, "+ x", G], [.16, 38, 66, "−", R, 18], ["L", .22, 48, 88, 220, 88],
        [.28, 135, 108, "2x"], [.28, 195, 108, "+ 5"],
        [.38, 300, 84, "+ 2", O, 16, true],
        [.46, 135, 136, "2x", G], [.46, 195, 136, "+ 2", G], [.46, 100, 124, "−", R, 18], ["L", .52, 110, 146, 220, 146],
        [.58, 195, 166, "3", R, 16, true], [.6, 150, 166, "dư", R, 13]
      ]);
      body += fade(phase(t, .66, .72), tx(325, 116, "Kiểm tra P = DQ + R:", 12, I) +
        tx(325, 138, "(x + 1)(x + 2) + 3", 13, G) + tx(325, 158, "= x² + 3x + 5", 13, G));
      body += conclude(phase(t, .8, .88), "Thương x + 2, dư 3 ; bậc dư 0 nhỏ hơn bậc 1 của x + 1", 206, 13);
      const caption = pick(t, [
        [0, "Sắp xếp số bị chia theo số mũ giảm dần; số chia là x + 1."],
        [.08, "Chia hạng tử đầu: x² : x = x, viết x vào thương."],
        [.16, "Nhân ngược x · (x + 1) = x² + x rồi trừ: còn 2x + 5."],
        [.38, "Lặp lại: 2x : x = 2; nhân 2 · (x + 1) = 2x + 2 rồi trừ: còn 3."],
        [.58, "Dư 3 có bậc 0 nhỏ hơn bậc của số chia nên dừng."],
        [.66, "Kiểm tra: (x + 1)(x + 2) + 3 = x² + 3x + 5 = P."],
        [.8, "P = DQ + R với R = 0 hoặc bậc R nhỏ hơn bậc D. Ví dụ (12x³ − 6x²) : 3x = 4x² − 2x, dư 0: chia hết."]
      ]);
      return { body, caption };
    }
  };

  const c7r44 = {
    title: "Nhân rồi chia lại để kiểm tra",
    duration: 18000,
    printProgress: 1,
    frame(t) {
      let body, caption;
      if (t < .45) {
        const s = t / .45;
        body = mulTable(s, {
          title: "(x − 4)(x + 2)", cols: ["x", "+ 2"], rows: ["x", "− 4"],
          cells: ["x²", "2x", "−4x", "−8"],
          prods: ["x · x = x²", "x · 2 = 2x", "−4 · x = −4x", "−4 · 2 = −8"],
          result: "x² + 2x − 4x − 8 = x² − 2x − 8"
        });
        caption = pick(s, [
          [0, "Nhân (x − 4)(x + 2): phân phối cho đủ 4 tích."],
          [.56, "Thu gọn 2x − 4x = −2x: tích là x² − 2x − 8."]
        ]);
      } else {
        const s = (t - .45) / .55;
        body = divFrame("x + 2") + steps(s, [
          [0, 70, 50, "x²"], [0, 135, 50, "− 2x"], [0, 195, 50, "− 8"],
          [.06, 268, 84, "x", O, 16, true],
          [.12, 70, 78, "x²", G], [.12, 135, 78, "+ 2x", G], [.12, 38, 66, "−", R, 18], ["L", .18, 48, 88, 220, 88],
          [.24, 135, 108, "−4x"], [.24, 195, 108, "− 8"],
          [.32, 300, 84, "− 4", O, 16, true],
          [.38, 135, 136, "−4x", G], [.38, 195, 136, "− 8", G], [.38, 100, 124, "−", R, 18], ["L", .44, 110, 146, 220, 146],
          [.5, 195, 166, "0", R, 16, true], [.52, 150, 166, "dư", R, 13]
        ]);
        body += fade(phase(s, .58, .64), tx(325, 116, "P = DQ + R:", 12, I) +
          tx(325, 138, "(x + 2)(x − 4) + 0", 13, G) + tx(325, 158, "= x² − 2x − 8", 13, G));
        body += conclude(phase(s, .74, .82), "Thương x − 4, dư 0. Tương tự x² + 5x + 8 = (x + 2)(x + 3) + 2", 206, 12);
        caption = pick(s, [
          [0, "Chia lại x² − 2x − 8 cho x + 2: x² : x = x."],
          [.12, "Nhân ngược x(x + 2) = x² + 2x, trừ được −4x − 8."],
          [.32, "−4x : x = −4; nhân −4(x + 2) = −4x − 8, trừ được 0."],
          [.58, "Dư 0 nên chia hết: kiểm tra đúng P = DQ + R."],
          [.74, "Khi chia x² + 5x + 8 cho x + 2 được thương x + 3, dư 2 (bậc 0 thấp hơn bậc 1 của số chia)."]
        ]);
      }
      return { body, caption };
    }
  };

  const c7r46 = {
    title: "Thu gọn đa thức và kiểm tra nghiệm",
    duration: 18000,
    printProgress: 1,
    frame(t) {
      let body, caption;
      if (t < .48) {
        const s = t / .48;
        body = tx(210, 34, "P = (x + 3)(x − 1) − (x² + 2x)", 16, I);
        const xs = [90, 150, 210, 270, 330], tok = ["x²", "+ 2x", "− 3", "− x²", "− 2x"];
        const a = phase(s, .08, .2);
        tok.forEach((v, i) => body += fade(a, tx(xs[i], 92, v, 18, i === 2 ? R : I)));
        body += fade(a, tx(210, 64, "Nhân, rồi bỏ ngoặc (đổi dấu vì có dấu trừ):", 12, O));
        const s1 = ease(phase(s, .3, .4)), s2 = ease(phase(s, .44, .54));
        body += partial(70, 86, 110, 86, s1, G, 3) + partial(250, 86, 292, 86, s1, G, 3);
        body += partial(126, 86, 174, 86, s2, O, 3) + partial(246 + 60, 86, 354, 86, s2, O, 3);
        body += fade(phase(s, .6, .68), bold(210, 140, "P = −3", 18, R));
        body += fade(phase(s, .7, .78), tx(210, 168, "Hằng số khác 0 nên P có bậc 0", 14, G));
        caption = pick(s, [
          [0, "Thu gọn P: nhân hai ngoặc trước, rồi bỏ ngoặc có dấu trừ phía trước."],
          [.08, "(x + 3)(x − 1) = x² + 2x − 3; bỏ ngoặc −(x² + 2x) đổi dấu được −x² − 2x."],
          [.3, "x² và −x² triệt tiêu; 2x và −2x triệt tiêu."],
          [.6, "Còn lại P = −3, là đa thức bậc 0."]
        ]);
      } else {
        const s = (t - .48) / .52;
        body = tx(210, 30, "Q(x) = (x − 2)(x + 5)", 16, I);
        const X = v => 60 + (v + 6) * 34;
        body += ln(40, 96, 380, 96, I, 1.5);
        for (let v = -6; v <= 3; v++) body += ln(X(v), 91, X(v), 101, I, 1.2) + tx(X(v), 118, v < 0 ? `−${-v}` : v, 12);
        const p1 = ease(phase(s, .06, .2)), p2 = ease(phase(s, .32, .48));
        const mx = p2 > 0 ? lerp(X(2), X(-5), p2) : lerp(X(0), X(2), p1);
        if (s >= .2) body += dot(X(2), 96, 6, G);
        if (s >= .48) body += dot(X(-5), 96, 6, G);
        body += `<polygon points="${r2(mx - 7)},70 ${r2(mx + 7)},70 ${r2(mx)},84" fill="${O}"/>`;
        body += fade(phase(s, .2, .26), tx(210, 146, "Q(2) = (2 − 2)(2 + 5) = 0 · 7 = 0", 14, G));
        body += fade(phase(s, .48, .54), tx(210, 168, "Q(−5) = (−5 − 2)(−5 + 5) = (−7) · 0 = 0", 14, G));
        body += fade(phase(s, .6, .66), tx(210, 192, "Q : (x − 2) = x + 5, dư 0", 14, O));
        body += conclude(phase(s, .76, .84), "P = −3 có bậc 0 ; Q có hai nghiệm 2 và −5", 206, 13);
        caption = pick(s, [
          [0, "Nghiệm của Q là giá trị của x làm Q(x) = 0."],
          [.06, "Thay x = 2: thừa số x − 2 bằng 0 nên cả tích bằng 0."],
          [.32, "Thay x = −5: thừa số x + 5 bằng 0 nên Q(−5) = 0."],
          [.6, "Vì 2 là nghiệm, Q chia hết cho x − 2, thương là x + 5."],
          [.76, "Thu gọn, sắp xếp, cộng trừ, nhân chia là các thao tác trên đa thức; nghiệm là giá trị làm đa thức bằng 0."]
        ]);
      }
      return { body, caption };
    }
  };

  // ---------- Chương VIII ----------
  const PIPS = {
    1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]],
    5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]]
  };
  const die = (cx, cy, s, n, fill = W, stroke = I) =>
    rect(cx - s / 2, cy - s / 2, s, s, fill, stroke, Math.round(s * .18), 1.5) +
    PIPS[n].map(([a, b]) => `<circle cx="${r2(cx + a * s * .27)}" cy="${r2(cy + b * s * .27)}" r="${r2(s * .08)}" fill="${I}"/>`).join("");

  // Probability scale from 0 (không thể) to 1 (chắc chắn).
  function probScale(y, markers) {
    const X = v => 50 + v * 320;
    let s = ln(50, y, 370, y, I, 2);
    [[0, "0"], [.5, "0,5"], [1, "1"]].forEach(([v, l]) => s += ln(X(v), y - 5, X(v), y + 5, I, 1.5) + tx(X(v), y + 18, l, 12));
    s += tx(50, y + 33, "không thể", 11, I) + tx(370, y + 33, "chắc chắn", 11, I);
    markers.forEach(m => {
      if (m.o <= 0) return;
      const x = X(m.v);
      s += fade(m.o, `<polygon points="${r2(x - 7)},${y - 16} ${r2(x + 7)},${y - 16} ${r2(x)},${y - 3}" fill="${m.c}"/>` + tx(x + (m.dx || 0), y - 22, m.label, 13, m.c));
    });
    return s;
  }

  const b29 = {
    title: "Biến cố chắc chắn, không thể, ngẫu nhiên",
    duration: 16000,
    printProgress: 1,
    frame(t) {
      const cols = [170, 265, 360], heads = ["Nhỏ hơn 7", "Bằng 8", "Số chẵn"];
      const tests = [n => n < 7, n => n === 8, n => n % 2 === 0];
      let body = tx(70, 30, "Gieo xúc xắc", 12, I);
      heads.forEach((h, j) => body += bold(cols[j], 30, h, 12, G));
      body += ln(20, 38, 405, 38, I, 1);
      const scan = phase(t, .05, .62) * 6, cur = Math.min(5, Math.floor(scan));
      for (let n = 1; n <= 6; n++) {
        const y = 56 + (n - 1) * 24, shown = scan >= n - .5;
        if (t < .62 && n - 1 === cur) body += rect(22, y - 11, 382, 22, CREAM, Y, 4, 1);
        body += die(70, y, 18, n, n - 1 <= cur || t >= .62 ? W : B);
        if (!shown) continue;
        tests.forEach((f, j) => {
          const ok = f(n);
          body += tx(cols[j], y + 5, ok ? "✓" : "✗", 15, ok ? G : R);
        });
      }
      const sum = phase(t, .66, .74);
      const kinds = ["chắc chắn", "không thể", "ngẫu nhiên"], cnt = [6, 0, 3];
      cols.forEach((x, j) => body += fade(sum, tx(x, 214, `${cnt[j]}/6 kết quả`, 12, I) + bold(x, 238, kinds[j], 13, [G, R, O][j])));
      const caption = pick(t, [
        [0, "Phép thử: gieo một con xúc xắc, kết quả có thể là 1, 2, 3, 4, 5, 6."],
        [.05, `Xét từng kết quả: biến cố nào xảy ra (✓), biến cố nào không xảy ra (✗).`],
        [.66, "“Nhỏ hơn 7” xảy ra với mọi kết quả: chắc chắn. “Bằng 8” không xảy ra với kết quả nào: không thể."],
        [.82, "“Số chẵn” xảy ra với 2, 4, 6 nhưng không xảy ra với 1, 3, 5: biến cố ngẫu nhiên."]
      ]);
      return { body, caption };
    }
  };

  const ball = (x, y, c) => dot(x, y, 10, c, I);
  const bag = (x, y, w, h) => `<path d="M${x},${y} Q${x - 8},${y + h} ${x + w / 2},${y + h} Q${x + w + 8},${y + h} ${x + w},${y} Z" fill="${CREAM}" stroke="${O}" stroke-width="2"/>`;

  const b30 = {
    title: "Xác suất = kết quả thuận lợi / tổng kết quả",
    duration: 16000,
    printProgress: 1,
    frame(t) {
      let body = tx(115, 24, "Xúc xắc: lớn hơn 4", 13, G) + tx(320, 24, "Túi: 3 xanh, 2 đỏ", 13, O);
      const hl = phase(t, .12, .22);
      for (let n = 1; n <= 6; n++) body += die(28 + (n - 1) * 35, 56, 28, n, n > 4 && hl > 0 ? Y : W, n > 4 && hl > 0 ? O : I);
      body += fade(phase(t, .24, .3), tx(115, 112, "P = 2/6 = 1/3", 15, G));
      body += bag(270, 40, 100, 60);
      const cols = [G, G, G, R, R];
      cols.forEach((c, i) => body += ball(292 + (i % 3) * 28, 58 + Math.floor(i / 3) * 24, c));
      const h2 = phase(t, .5, .58);
      if (h2 > 0) body += fade(h2, `<circle cx="306" cy="82" r="14" fill="none" stroke="${R}" stroke-width="2"/><circle cx="334" cy="82" r="14" fill="none" stroke="${R}" stroke-width="2"/>`);
      body += fade(phase(t, .6, .66), tx(320, 128, "P(đỏ) = 2/5", 15, R));
      body += probScale(186, [
        { v: ease(phase(t, .32, .46)) / 3, label: "1/3", c: G, o: phase(t, .3, .34), dx: -10 },
        { v: ease(phase(t, .68, .8)) * .4, label: "2/5", c: R, o: phase(t, .66, .7), dx: 12 }
      ]);
      body += ln(210, 14, 210, 140, BL, 1.5, "4 4");
      const caption = pick(t, [
        [0, "Xúc xắc cân đối: 6 kết quả 1, 2, 3, 4, 5, 6 đồng khả năng."],
        [.12, "Kết quả thuận lợi cho “lớn hơn 4” là 5 và 6: 2 trong 6 kết quả."],
        [.24, "Xác suất = 2/6 = 1/3, là một số nằm giữa 0 và 1."],
        [.5, "Túi 5 viên trộn đều, cùng kích thước: 2 viên đỏ là kết quả thuận lợi, P(đỏ) = 2/5."],
        [.82, "Xác suất đo khả năng xảy ra, từ 0 (không thể) đến 1 (chắc chắn); chỉ đếm để chia khi các kết quả đồng khả năng."]
      ]);
      return { body, caption };
    }
  };

  const c8r56 = {
    title: "Tính xác suất bằng đếm kết quả",
    duration: 15000,
    printProgress: 1,
    frame(t) {
      let body = tx(210, 22, "Rút một thẻ trong 8 thẻ: số chia hết cho 3", 13, G);
      const scan = phase(t, .06, .4) * 8;
      for (let n = 1; n <= 8; n++) {
        const x = 34 + (n - 1) * 46, on = scan >= n - .5 && n % 3 === 0, seen = scan >= n - .5;
        body += rect(x, 34, 38, 46, on ? Y : seen ? M : W, on ? O : G, 6, 2) + bold(x + 19, 64, n, 17, I);
      }
      body += fade(phase(t, .42, .48), tx(210, 108, "Thuận lợi: 3 và 6 ⇒ P = 2/8 = 1/4", 14, O));
      const d = phase(t, .52, .58);
      body += fade(d, tx(120, 142, "Xúc xắc: ra số 0?", 13, R));
      for (let n = 1; n <= 6; n++) body += fade(d, die(205 + (n - 1) * 32, 138, 24, n, phase(t, .58, .68) * 6 >= n - .5 ? B : W));
      body += probScale(200, [
        { v: ease(phase(t, .48, .56)) / 4, label: "1/4", c: O, o: phase(t, .46, .5) },
        { v: 0, label: "0", c: R, o: phase(t, .7, .76) }
      ]);
      const caption = pick(t, [
        [0, "Các thẻ giống nhau, rút ngẫu nhiên nên 8 kết quả đồng khả năng."],
        [.06, "Duyệt từng thẻ: chỉ 3 và 6 chia hết cho 3."],
        [.42, "Xác suất = số kết quả thuận lợi / tổng số kết quả = 2/8 = 1/4."],
        [.52, "Gieo xúc xắc: không mặt nào có số 0, “ra số 0” là biến cố không thể."],
        [.72, "Biến cố không thể có xác suất 0. Nếu đồng khả năng, xác suất là phần thuận lợi trong toàn bộ kết quả."]
      ]);
      return { body, caption };
    }
  };

  function spinner(cx, cy, r, colors, rot) {
    const n = colors.length, pt = a => `${r2(cx + r * Math.cos(a))},${r2(cy + r * Math.sin(a))}`;
    let s = "";
    colors.forEach((c, j) => {
      const a0 = (j * 360 / n + rot - 90) * PI / 180, a1 = ((j + 1) * 360 / n + rot - 90) * PI / 180;
      s += `<path d="M${cx},${cy} L${pt(a0)} A${r},${r} 0 0 1 ${pt(a1)} Z" fill="${c}" stroke="${W}" stroke-width="2"/>`;
    });
    s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${I}" stroke-width="2"/>` + dot(cx, cy, 6, I, I);
    return s + `<polygon points="${cx - 9},${cy - r - 14} ${cx + 9},${cy - r - 14} ${cx},${cy - r + 6}" fill="${R}" stroke="${I}" stroke-width="1"/>`;
  }

  const c8r58 = {
    title: "Vòng quay 3 vàng, 5 xanh và túi bi đỏ",
    duration: 16000,
    printProgress: 1,
    frame(t) {
      const colors = [Y, Y, Y, G, G, G, G, G];
      const rot = ease(phase(t, .04, .3)) * (1080 - 67.5);
      let body = spinner(105, 120, 78, colors, rot);
      body += tx(105, 222, "8 phần bằng nhau", 12, I);
      body += fade(phase(t, .32, .38), tx(218, 52, "Vàng: 3 phần", 14, O, "start") + tx(380, 52, "P = 3/8", 15, O));
      body += fade(phase(t, .4, .46), tx(218, 90, "Xanh: 5 phần", 14, G, "start") + tx(380, 90, "P = 5/8", 15, G));
      body += fade(phase(t, .48, .54), tx(300, 128, "3/8 + 5/8 = 1 ; 3/8 ≠ 5/8", 14, I));
      const b = phase(t, .6, .66);
      body += fade(b, bag(222, 156, 96, 52));
      for (let i = 0; i < 6; i++) body += fade(b, ball(244 + (i % 3) * 26, 170 + Math.floor(i / 3) * 22, R));
      body += fade(phase(t, .68, .74), tx(370, 176, "P(đỏ) = 1", 14, R) + tx(370, 202, "P(xanh) = 0", 14, I));
      body += fade(phase(t, .8, .88), tx(300, 240, "Xác suất luôn từ 0 đến 1", 13, G));
      const caption = pick(t, [
        [0, "Quay vòng quay 8 phần bằng nhau: mỗi phần có cùng khả năng dừng ở mũi tên."],
        [.32, "Vàng chiếm 3 trong 8 phần nên P(vàng) = 3/8."],
        [.4, "Xanh chiếm 5 phần nên P(xanh) = 5/8. Hai màu là hai nhóm nhưng không có xác suất bằng nhau."],
        [.6, "Túi chỉ có 6 viên đỏ: lấy được đỏ là chắc chắn (xác suất 1), lấy được xanh là không thể (xác suất 0)."],
        [.8, "Xác suất nằm trong đoạn [0; 1]. Chỉ tính bằng đếm khi các kết quả đồng khả năng."]
      ]);
      return { body, caption };
    }
  };

  // ---------- Hoạt động ----------
  const act103 = {
    title: "Đổi inch, giảm giá và quy tắc 72",
    duration: 18000,
    printProgress: 1,
    frame(t) {
      const L = 40, len = 300;
      const p1 = ease(phase(t, .04, .26));
      let body = ln(L, 32, L + len, 32, I, 1.5);
      [0, 6, 12, 18].forEach(v => body += ln(L + v / 18 * len, 27, L + v / 18 * len, 32, I, 1.5) + tx(L + v / 18 * len, 22, v, 11));
      body += tx(L + len + 8, 24, "inch", 11, I, "start");
      body += rect(L, 35, len, 14, W, BL, 2, 1) + (p1 > 0 ? rect(L, 35, p1 * len, 14, G, G, 2, 1) : "");
      body += ln(L, 52, L + len, 52, I, 1.5);
      [0, 10, 20, 30, 40].forEach(v => body += ln(L + v / 45.72 * len, 52, L + v / 45.72 * len, 57, I, 1.5) + tx(L + v / 45.72 * len, 68, v, 11));
      body += tx(L + len + 8, 68, "cm", 11, I, "start");
      body += fade(phase(t, .2, .26), tx(210, 86, "18 inch = 18 · 2,54 cm = 45,72 cm", 13, G));
      const p2 = ease(phase(t, .34, .48));
      body += rect(L, 98, 250, 22, M, G, 2, 1.5) + tx(L + 110, 114, "250 nghìn", 12, I);
      if (p2 > 0) body += rect(L + 220 + p2 * 20, 98, 30, 22, Y, O, 2, 1.5) + tx(L + 235 + p2 * 20, 114, "30", 11, I);
      body += fade(phase(t, .44, .5), tx(325, 114, "12% · 250 = 30", 12, O, "start"));
      body += fade(phase(t, .5, .56), tx(210, 140, "Phải trả: 250 − 30 = 220 nghìn đồng", 13, O));
      const base = 236, n = Math.floor(phase(t, .6, .82) * 12.999);
      body += tx(L, 162, "Lãi kép 6% mỗi năm (gốc = 1):", 12, I, "start");
      body += fade(phase(t, .6, .64), ln(L - 4, base - 56, 280, base - 56, R, 1.5, "5 4") + tx(L - 6, base - 52, "2", 11, R, "end") + tx(L - 6, base - 24, "1", 11, I, "end"));
      for (let k = 0; k <= n; k++) {
        const h = Math.pow(1.06, k) * 28;
        body += rect(L + k * 18, base - h, 14, h, k === 12 ? Y : B, k === 12 ? O : BL, 1, 1);
      }
      body += ln(L - 4, base, 280, base, I, 1.5) + tx(L + 7, base + 14, "0", 11) + fade(n >= 12 ? 1 : 0, tx(L + 12 * 18 + 7, base + 14, "12 năm", 11, O));
      body += fade(phase(t, .8, .86), tx(296, 196, "72 : 6 = 12 năm", 13, R, "start") + tx(296, 220, "1,06¹² ≈ 2,01", 13, I, "start"));
      const caption = pick(t, [
        [0, "1 inch = 2,54 cm: độ dài theo cm tỉ lệ thuận với độ dài theo inch, hệ số 2,54."],
        [.2, "18 inch = 18 · 2,54 = 45,72 cm."],
        [.34, "Giảm 12% nghĩa là giảm 12 phần trên 100 phần của giá: 250 · 12/100 = 30 nghìn đồng."],
        [.5, "Số tiền phải trả: 250 − 30 = 220 nghìn đồng."],
        [.6, "Lãi kép 6%: mỗi năm tiền nhân thêm 1,06; các cột cao dần."],
        [.8, "Quy tắc 72: thời gian gấp đôi khoảng 72 : 6 = 12 năm (ước lượng gần đúng, 1,06¹² ≈ 2,01)."]
      ]);
      return { body, caption };
    }
  };

  // 40 spins with exactly 13 yellow results.
  const YELLOW = new Set([2, 5, 8, 11, 13, 16, 19, 22, 25, 28, 31, 34, 37]);
  const LAND = [], CUM = [];
  (() => {
    let prev = 0, yc = 0;
    for (let i = 0; i < 40; i++) {
      const j = YELLOW.has(i) ? i % 2 : 2 + (i * 5) % 6, target = (360 - (j * 45 + 22.5)) % 360;
      const delta = ((target - (prev % 360)) + 720) % 360;
      prev = prev + 360 + delta;
      LAND.push(prev);
      if (YELLOW.has(i)) yc++;
      CUM.push(yc);
    }
  })();

  const act106 = {
    title: "Vòng quay may mắn: xác suất và tần suất",
    duration: 18000,
    printProgress: 1,
    frame(t) {
      const colors = [Y, Y, G, G, G, G, G, G];
      const u = phase(t, .06, .8) * 40, i = Math.min(39, Math.floor(u)), f = u >= 40 ? 1 : u - i;
      const done = Math.min(40, Math.floor(u));
      const rot = lerp(i ? LAND[i - 1] : 0, LAND[i], ease(f));
      let body = spinner(100, 128, 74, colors, u <= 0 ? 0 : rot);
      body += tx(100, 226, "2 vàng, 6 xanh (8 phần)", 12, I);
      body += tx(100, 246, "P(vàng) = 2/8 = 1/4", 13, O);
      const yc = done ? CUM[done - 1] : 0;
      body += tx(214, 30, `Số lần quay: ${done}`, 13, I, "start") + tx(214, 52, `Vàng: ${yc} lần`, 13, O, "start");
      body += tx(214, 78, done ? `Tần suất: ${yc}/${done} ≈ ${(yc / done).toFixed(3).replace(".", ",")}` : "Tần suất: chưa có", 13, G, "start");
      const cx = v => 222 + (v - 1) * 4.6, cy = f2 => 205 - f2 * 180;
      body += ln(222, 205, 404, 205, I, 1.5) + ln(222, 205, 222, 110, I, 1.5);
      body += tx(216, 209, "0", 11, I, "end") + tx(216, cy(.5) + 4, "0,5", 11, I, "end");
      body += ln(222, cy(.25), 404, cy(.25), O, 1.5, "5 4") + tx(404, cy(.25) + 20, "P = 1/4", 12, O, "end");
      body += tx(404, 222, "40", 11) + tx(313, 222, "số lần quay", 11, I);
      if (done > 0) {
        const pts = [];
        for (let k = 1; k <= done; k++) pts.push(`${r2(cx(k))},${r2(cy(CUM[k - 1] / k))}`);
        body += `<polyline points="${pts.join(" ")}" fill="none" stroke="${G}" stroke-width="2"/>` + dot(cx(done), cy(yc / done), 4, G);
      }
      body += fade(phase(t, .84, .9), tx(313, 248, "13/40 = 0,325 > 0,25", 13, R));
      const caption = pick(t, [
        [0, "Vòng quay 8 phần bằng nhau, 2 phần vàng: nếu quay công bằng thì xác suất vàng là 2/8 = 1/4."],
        [.06, "Quay nhiều lần và ghi lại mọi kết quả. Tần suất = số lần ra vàng / số lần quay."],
        [.45, "Đường tần suất dao động quanh đường xác suất 1/4."],
        [.84, "40 lần được 13 lần vàng: tần suất 0,325 khác 0,25 một chút; điều đó không chứng minh vòng quay sai."]
      ]);
      return { body, caption };
    }
  };

  window.GeometryDefinitions.register(7, {
    "g7-v2-b20": b20,
    "g7-v2-b21": b21,
    "g7-v2-c6-review-10": c6r10,
    "g7-v2-b22": b22,
    "g7-v2-b23": b23,
    "g7-v2-c6-review-19": c6r19,
    "g7-v2-c6-review-21": c6r21,
    "g7-v2-b24": b24,
    "g7-v2-b25": b25,
    "g7-v2-b26": b26,
    "g7-v2-c7-review-34": c7r34,
    "g7-v2-b27": b27,
    "g7-v2-b28": b28,
    "g7-v2-c7-review-44": c7r44,
    "g7-v2-c7-review-46": c7r46,
    "g7-v2-b29": b29,
    "g7-v2-b30": b30,
    "g7-v2-c8-review-56": c8r56,
    "g7-v2-c8-review-58": c8r58,
    "g7-v2-activities-activity-103": act103,
    "g7-v2-activities-activity-106": act106
  });
})();
