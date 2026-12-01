(() => {
  "use strict";

  const I = "#213c44", G = "#16766a", O = "#94520f", B = "#e3edf7", M = "#dceee3";
  const A = "#e4ac62", P = "#fff7e8", U = "#829ebe", L = "#cad9d7";
  const progress = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));
  const mix = (a, b, p) => a + (b - a) * p;
  const text = (x, y, s, size = 14, color = I) => window.MathFormat.svgText(x, y, s, size, color, "middle");
  const box = (x, y, w, h, fill = M, stroke = L, r = 6) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
  const line = (x, y, u, v, color = I, width = 1.5, dash = "") =>
    `<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${color}" stroke-width="${width}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const dot = (x, y, r = 4, fill = G, stroke = "none") =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}"/>`;
  const fade = (p, svg) => p > 0 ? `<g opacity="${p}">${svg}</g>` : "";
  const reveal = (t, a, svg) => fade(progress(t, a, a + .1), svg);
  const label = (x, y, w, s, fill = P, size = 14) =>
    box(x, y, w, 28, fill) + text(x + w / 2, y + 19, s, size);
  const note = (s, fill = P) => label(22, 222, 376, s, fill);
  const pick = (t, a, b, ...stages) => stages[t < a ? 0 : t < b ? 1 : 2];
  const spec = (title, frame) => ({ title, duration: 11000, printProgress: 1, frame });
  const range = n => Array.from({ length: n }, (_, i) => i);

  function plane(cx, cy, sx, sy, xmin, xmax, ymin, ymax) {
    const X = x => cx + sx * x, Y = y => cy - sy * y;
    const axes = line(X(xmin), cy, X(xmax), cy) + line(cx, Y(ymin), cx, Y(ymax)) +
      line(X(xmax), cy, X(xmax) - 5, cy - 3) + line(X(xmax), cy, X(xmax) - 5, cy + 3) +
      line(cx, Y(ymax), cx - 3, Y(ymax) + 5) + line(cx, Y(ymax), cx + 3, Y(ymax) + 5) +
      text(X(xmax) - 3, cy - 7, "x", 11) + text(cx + 10, Y(ymax) + 4, "y", 11);
    return { X, Y, axes };
  }

  // The midpoint gives the exact quadratic Bézier control height.
  function curve({ X, Y }, f, from, to, p, color = G) {
    if (!p) return "";
    const end = mix(from, to, p), mid = (from + end) / 2;
    const control = 2 * f(mid) - (f(from) + f(end)) / 2;
    return `<path d="M${X(from)},${Y(f(from))} Q${X(mid)},${Y(control)} ${X(end)},${Y(f(end))}" fill="none" stroke="${color}" stroke-width="2.6"/>`;
  }

  const parabola = spec("Hai hướng mở của parabol", t => {
    const p = progress(t, .05, .55), u = progress(t, .54, .82) * 2;
    const body = [1, -1].map((sign, i) => {
      const cx = 112 + i * 196, cy = i ? 78 : 168;
      const g = plane(cx, cy, 27, 8, -3, 3, i ? -11 : -3, i ? 3 : 12);
      const { X, Y } = g, y = sign * 2 * u * u, color = i ? O : G;
      return text(cx, 28, i ? "y = −2x²" : "y = 2x²", 16, color) + g.axes +
        text(cx - 10, cy + (i ? -7 : 15), "O", 11) + dot(cx, cy, 3.5, color) +
        curve(g, x => sign * 2 * x * x, 0, -2.25, p, color) +
        curve(g, x => sign * 2 * x * x, 0, 2.25, p, color) +
        reveal(t, .55, line(X(-u), Y(y), X(u), Y(y), color, 1, "4 3") +
          dot(X(-u), Y(y), 4, color) + dot(X(u), Y(y), 4, color)) +
        reveal(t, .82, text(cx, 205, i ? "x = ±2 → y = −8" : "x = ±2 → y = 8", 13));
    }).join("") + reveal(t, .75, note("x ∈ ℝ • đỉnh O • trục đối xứng Oy"));
    return { body, caption: pick(t, .55, .82, "Dấu của a quyết định hướng mở: a dương mở lên, a âm mở xuống.",
      "Hai điểm có hoành độ đối nhau luôn có cùng tung độ.", "Cả hai hàm số xác định với mọi x thực, có đỉnh O và trục đối xứng Oy.") };
  });

  const discriminant = spec("Ba trường hợp của biệt thức Δ", t => {
    const cases = [
      [6, "Δ = 1 > 0", "Hai nghiệm: 2 và 3"],
      [6.25, "Δ = 0", "Nghiệm kép: 2,5"],
      [7, "Δ = −3 < 0", "Không có nghiệm thực"]
    ];
    let body = text(210, 26, "x² − 5x + c = 0", 17) + text(210, 49, "Thay c, quan sát giao điểm với Ox", 13);
    cases.forEach(([c, delta, result], i) => {
      const x = 14 + i * 132, mid = x + 64, y = 153, start = .06 + i * .24;
      const g = { X: v => mid + (v - 2.5) * 30, Y: v => y - v * 20 };
      body += box(x, 64, 128, 142, i === 1 ? B : M) +
        text(mid, 87, `c = ${String(c).replace(".", ",")}`, 13) +
        line(x + 10, y, x + 117, y) + text(x + 116, y - 6, "x", 11) +
        curve(g, v => (v - 2.5) ** 2 + c - 6.25, .92, 4.08, progress(t, start, start + .19)) +
        reveal(t, start + .17, (i === 0 ? dot(g.X(2), y) + dot(g.X(3), y) : i === 1 ? dot(mid, y) : "") +
          text(mid, 178, delta, 13, O) + text(mid, 195, result, 11));
    });
    body += reveal(t, .76, note("ax² + bx + c = 0 (a ≠ 0)  •  Δ = b² − 4ac"));
    return { body, caption: pick(t, .30, .54, "Với c = 6, parabol cắt Ox tại hai điểm: phương trình có hai nghiệm phân biệt.",
      "Với c = 6,25, parabol chỉ tiếp xúc Ox: phương trình có nghiệm kép.",
      "Với c = 7, parabol không gặp Ox: phương trình không có nghiệm thực.") };
  });

  function intersections(title, { equation, curves, points, steps, result, captions, ymin = -1 }) {
    return spec(title, t => {
      const g = plane(109, 179, 28, 17, -3, 3.3, ymin, 8);
      const { X, Y } = g;
      let body = g.axes + text(99, 194, "O", 11) + text(307, 50, equation, 16);
      curves.forEach(([f, a, b, color], i) => {
        body += curve(g, f, a, b, progress(t, .04 + i * .22, .30 + i * .22), color);
      });
      points.forEach(([x, y, dx, dy], i) => {
        body += reveal(t, .5 + i * .07, line(X(x), Y(y), X(x), Y(0), O, 1, "4 3") +
          dot(X(x), Y(y), 4, O) + text(X(x) + dx, Y(y) + dy, `(${x}; ${y})`.replaceAll("-", "−"), 12));
      });
      body += steps.map((s, i) => reveal(t, .31 + i * .17, label(210, 68 + i * 41, 194, s, i ? M : B))).join("") +
        reveal(t, .82, note(result));
      return { body, caption: pick(t, .43, .75, ...captions) };
    });
  }

  const horizontal = intersections("Từ giao điểm đến nghiệm", {
    equation: "y = x² và y = 4",
    curves: [[x => x * x, -2.65, 2.65, G], [() => 4, -2.85, 2.85, O]],
    points: [[-2, 4, 2, -13], [2, 4, -1, -13]],
    steps: ["Cùng tung độ y", "x² = 4", "x = −2 hoặc x = 2"],
    result: "Hoành độ giao điểm là nghiệm của x² = 4.",
    captions: ["Vẽ parabol y = x² và đường thẳng ngang y = 4.",
      "Tại mỗi giao điểm, hai tung độ bằng nhau, nên x² = 4.",
      "Chiếu giao điểm xuống Ox để đọc hai nghiệm: −2 và 2."]
  });

  const viete = spec("Đọc tổng và tích từ hệ số", t => {
    let body = text(210, 26, "Có nghiệm thực (kể cả nghiệm kép)", 14) + text(210, 55, "2x² − 7x + 3 = 0", 18);
    [["a = 2", B], ["b = −7", M], ["c = 3", P]].forEach(([s, fill], i) => {
      body += reveal(t, .12 + i * .06, label(36 + i * 120, 74, 108, s, fill));
    });
    body += reveal(t, .35, line(90, 102, 116, 128, U) + line(210, 102, 116, 128, G) +
      line(90, 102, 304, 128, U) + line(330, 102, 304, 128, O) +
      label(27, 128, 178, "x₁ + x₂ = −b/a = 7/2", M) +
      label(215, 128, 178, "x₁x₂ = c/a = 3/2", P)) +
      reveal(t, .68, text(210, 185, "Ngược lại: biết tổng S và tích P", 14) +
        text(210, 207, "Giải t² − St + P = 0 nếu S² − 4P ≥ 0", 14)) +
      reveal(t, .82, note("S = 9, P = 20  →  t² − 9t + 20 = 0  →  4 và 5"));
    return { body, caption: pick(t, .35, .68, "Ở ví dụ này Δ = 25 nên phương trình có hai nghiệm thực. Hãy xác định a, b, c.",
      "Đổi dấu b rồi chia cho a để có tổng; chia c cho a để có tích.",
      "Khi biết tổng và tích, lập phương trình bậc hai rồi kiểm tra điều kiện có nghiệm thực.") };
  });

  function rectangleProblem({ title, extra, area, root, other, first, solve, review = false }) {
    return spec(title, t => {
      const p = progress(t, .66, .90), w = mix(90, (root + extra) * 15, p), h = mix(52, root * 15, p);
      const left = 110 - w / 2, top = 127 - h / 2;
      let body = text(210, 30, `Hình chữ nhật có diện tích ${area} m²`, 16) +
        box(left, top, w, h, M, G, 1) + text(110, 132, `${area} m²`, 15, G) +
        text(110, top - 8, `x + ${extra}`, 13) + text(left - 13, 132, "x", 13) +
        label(209, 54, 194, "x (m) là chiều rộng, x > 0", B, 13) +
        reveal(t, .21, label(209, 89, 194, `x(x + ${extra}) = ${area}`, M)) +
        reveal(t, .40, label(209, 124, 194, first, M, 13)) +
        reveal(t, .55, label(209, 159, 194, solve, P, 13)) +
        reveal(t, .71, text(210, 209, `Loại x = ${other} vì x phải dương.`, 14, O)) +
        reveal(t, .81, note(`Nhận x = ${root}: rộng ${root} m, dài ${root + extra} m.`));
      return { body, caption: pick(t, .35, .71, `Chọn chiều rộng x > 0; chiều dài là x + ${extra} (m). Dùng diện tích để lập phương trình.`,
        review ? "Theo Viète, hai nghiệm có tổng −2 và tích −48. Hai số 6 và −8 thỏa mãn." :
          "Giải phương trình bậc hai bằng cách phân tích thành nhân tử.", "Chỉ nghiệm dương mới là chiều rộng của hình chữ nhật.") };
    });
  }

  const algebraReview = spec("Từ parabol đến Δ và Viète", t => {
    const g = plane(112, 137, 27, 7, -3.4, 3.4, -9, 14), { X, Y } = g;
    const b = progress(t, .07, .4);
    const body = text(110, 24, "y = 3x² và y = 12", 15) + g.axes + text(101, 152, "O", 11) +
      curve(g, x => 3 * x * x, 0, -2.13, b) + curve(g, x => 3 * x * x, 0, 2.13, b) +
      reveal(t, .33, line(X(-3), Y(12), X(3), Y(12), O, 2)) +
      reveal(t, .46, [-2, 2].map(x => dot(X(x), Y(12), 4, O) +
        line(X(x), Y(12), X(x), Y(0), O, 1, "4 3") + text(X(x), Y(0) + 16, x < 0 ? "−2" : "2", 12)).join("")) +
      text(307, 35, "3x² − 12 = 0", 16) +
      reveal(t, .35, label(210, 52, 194, "Δ = 144 > 0", B)) +
      reveal(t, .49, label(210, 88, 194, "Hai nghiệm: −2 và 2", M)) +
      reveal(t, .67, label(210, 124, 194, "Tổng: −b/a = 0", P)) +
      reveal(t, .75, label(210, 160, 194, "Tích: c/a = −4", P)) +
      reveal(t, .84, note("Parabol đối xứng qua Oy; hai nghiệm đối nhau."));
    return { body, caption: pick(t, .35, .67, "Parabol y = 3x² có trục đối xứng Oy.",
      "Δ dương nên 3x² − 12 = 0 có hai nghiệm phân biệt, đọc được từ hai giao điểm với y = 12.",
      "Theo Viète, tổng nghiệm bằng 0 và tích bằng −4, đúng với cặp nghiệm −2, 2.") };
  });

  function frequencyBars({ excel = false } = {}) {
    const tags = excel ? ["Xanh", "Vàng", "Đỏ"] : ["1", "2", "3"];
    const data = excel ? [0, 1, 2].flatMap((i) => Array(i === 0 ? 8 : 6).fill(i)) : [0, 1, 0, 2, 1, 0, 1, 2];
    const total = data.length, max = excel ? 8 : 3, tick = excel ? 2 : 1;
    return spec(excel ? "Từ ô dữ liệu đến biểu đồ" : "Đếm và dựng biểu đồ tần số", t => {
      const n = Math.floor(total * progress(t, .08, .58)), count = tags.map((_, i) => data.slice(0, n).filter(v => v === i).length);
      const x = 51, width = 116, rowW = width / tags.length, base = 182, h = 91 / max;
      let body = text(210, 23, excel ? "Khảo sát màu yêu thích" : "Dữ liệu quan sát", 15);
      data.forEach((v, i) => {
        const w = excel ? 18 : 34, start = (420 - total * w) / 2;
        const cell = start + i * w;
        body += box(cell, 32, w - 2, 23, i < n ? [M, P, B][v] : "#fff") +
          text(cell + (w - 2) / 2, 48, excel ? ["X", "V", "Đ"][v] : tags[v], 12);
      });
      body += text(x + width / 2, 83, excel ? "Bảng tính" : "Bảng tần số") +
        text(317, 83, "Biểu đồ tần số") + line(240, base, 391, base) + line(240, base, 240, 91);
      for (let k = 0; k <= max; k += tick) {
        body += line(240, base - k * h, 391, base - k * h, L, 1) + text(229, base - k * h + 4, k, 11);
      }
      tags.forEach((tag, i) => {
        const cx = 266 + i * 51, bx = x + i * rowW;
        [tag, count[i], excel ? `${count[i] * 5}%` : ""].slice(0, excel ? 3 : 2).forEach((value, j) => {
          body += box(bx, 98 + 28 * j, rowW, 28, j ? M : B, L, 0) +
            text(bx + rowW / 2, 117 + 28 * j, value, 12);
        });
        const height = count[i] * h;
        body += (height ? box(cx - 14, base - height, 28, height, [M, A, B][i], G, 0) : "") + text(cx, 201, tag, 12);
      });
      body += text(29, 117, excel ? "Màu" : "Giá trị", 11) +
        text(29, 145, "Số đếm", 11) + (excel ? text(29, 173, "Tỉ lệ", 11) : "") +
        reveal(t, .73, note(excel ? "8 + 6 + 6 = 20  •  40% + 30% + 30% = 100%" : "3 + 3 + 2 = 8 quan sát. Mỗi cột cao bằng số đếm."));
      return { body, caption: pick(t, .24, .69,
        excel ? "Nhập 20 phiếu màu vào bảng tính: X là xanh, V là vàng, Đ là đỏ." : "Đọc từng giá trị trong dãy số liệu.",
        excel ? "Dùng COUNTIF đếm từng màu rồi chia số đếm cho 20. Biểu đồ lấy chiều cao từ hàng số đếm." :
          "Mỗi lần gặp một giá trị, tăng tần số tương ứng lên 1 và nâng cột đó thêm một đơn vị.",
        excel ? "Kiểm tra tổng số đếm là 20, tổng tỉ lệ là 100% và trục đứng của biểu đồ bắt đầu từ 0." :
          "Tổng tần số của ba giá trị bằng 8, đúng bằng số quan sát N.") };
    });
  }

  function sector(cx, cy, r, start, span, fill) {
    if (span <= 0) return "";
    const xy = a => `${cx + r * Math.sin(a)},${cy - r * Math.cos(a)}`;
    return `<path d="M${cx},${cy} L${xy(start)} A${r},${r} 0 ${span > Math.PI ? 1 : 0} 1 ${xy(start + span)} Z" fill="${fill}" stroke="#fff" stroke-width="1.5"/>`;
  }

  function relative(title, counts, captions) {
    const N = counts.reduce((a, b) => a + b), colors = [G, A, U], tags = counts.length === 2 ? ["A", "Còn lại"] : ["A", "B", "C"];
    const percent = n => `${n * 100 / N}%`;
    return spec(title, t => {
      let body = text(210, 24, `Tổng số phiếu: N = ${N}`, 16) + dot(104, 127, 65, "#f5f8f7", L) +
        text(299, 51, "Nhóm      Tần số      Tỉ lệ      Góc", 13);
      let start = 0;
      counts.forEach((n, i) => {
        const y = 79 + i * 42, p = progress(t, .34 + i * .14, .56 + i * .14), degrees = n * 360 / N;
        const span = degrees * Math.PI / 180;
        body += sector(104, 127, 65, start, span * p, colors[i]) +
          box(197, y - 20, 202, 32, i % 2 ? B : M) +
          dot(210, y - 4, 4, colors[i]) + text(242, y, tags[i], 12) + text(284, y, n, 13) +
          reveal(t, .19 + i * .08, text(328, y, percent(n), 13)) +
          reveal(t, .38 + i * .14, text(374, y, `${degrees}°`, 13));
        start += span;
      });
      body += reveal(t, .21, text(104, 210, `${counts[0]}/${N} = ${percent(counts[0])}`, 14)) +
        reveal(t, .82, note("Tổng tần số tương đối: 1 = 100%  •  Cả hình tròn: 360°"));
      return { body, caption: pick(t, .22, .59, ...captions) };
    });
  }

  function grouped(title, data, bounds, review = false) {
    const bins = bounds.slice(0, -1), n = data.length, left = 38, right = 382;
    const X = x => mix(left, right, (x - bounds[0]) / (bounds[bounds.length - 1] - bounds[0]));
    const groups = data.map(x => bins.findIndex((a, i) => x >= a && x < bounds[i + 1]));
    const totals = bins.map((_, i) => groups.filter(v => v === i).length);
    return spec(title, t => {
      let body = text(210, 24, "Đưa mỗi quan sát vào đúng khoảng", 16);
      bins.forEach((a, i) => {
        const b = bounds[i + 1], x = X(a), w = X(b) - x, color = [G, O, "#41678c"][i];
        const fill = [M, P, B][i], bottom = 181, track = 69 + (i % 2) * 10;
        body += box(x + 3, 100, w - 6, 82, "#fff", L, 3) + text(x + w / 2, 121, `[${a}; ${b})`, 13) +
          line(x, track, X(b), track, color, 3) + dot(X(b), track, 4, "#fff", color) + dot(x, track, 4, color);
        const count = data.filter((_, j) => groups[j] === i && t >= .30 + j * .08).length;
        body += text(x + w / 2, bottom + 21, review ? `n = ${count}  •  ${count / n * 100}%` : `Tần số: ${count}`, 13);
        if (i === bins.length - 1) body += text(X(b), 94, b, 11);
        body += text(x, 94, a, 11);
        data.forEach((v, j) => {
          if (groups[j] !== i) return;
          const pos = groups.slice(0, j).filter(k => k === i).length;
          const p = progress(t, .17 + j * .08, .30 + j * .08);
          const cx = mix(X(v), x + w / 2 + 30 * (pos - (totals[i] - 1) / 2), p);
          const cy = mix(51, 153, p);
          // Tokens start above the number line, leaving the endpoint markers visible.
          body += reveal(t, .02 + j * .035, dot(cx, cy, 11, fill, color) + text(cx, cy + 4, v, 11));
        });
      });
      body += reveal(t, .79, note(review ? "2 nhóm × 40% + 1 nhóm × 20% = 100%" : "2 + 4 = 6 quan sát  •  [a; b): nhận a, không nhận b"));
      const border = bounds[1];
      return { body, caption: pick(t, .33, .77, "Các khoảng liền nhau nhưng không chồng lấn: chấm kín là nhận, chấm rỗng là không nhận.",
        `Quan sát bằng ${border} nằm ở đầu khoảng bên phải nên chỉ được đếm vào khoảng đó.`,
        review ? "Cộng tần số được 5 quan sát; chia từng tần số cho 5 rồi cộng các tỉ lệ được 100%." :
          "Nhóm [0; 5) có 2 quan sát; nhóm [5; 10) có 4 quan sát.") };
    });
  }

  const pips = [[-7, -7], [7, 7], [7, -7], [-7, 7], [-7, 0], [7, 0]];
  const die = n => range(n).map(i => n % 2 && i === n - 1 ? [0, 0] : pips[i]);

  function outcomes(title, { tags, match, event, result, captions, dice = false }) {
    return spec(title, t => {
      const N = tags.length, m = tags.filter(match).length, w = N === 6 ? 48 : 67, pitch = w + 9;
      let body = box(24, 42, 372, 112, "#f6faf9", L) + text(210, 64, `Không gian mẫu Ω: ${N} kết quả`, 15);
      tags.forEach((tag, i) => {
        const x = 210 + (i - (N - 1) / 2) * pitch, selected = match(tag);
        const fill = selected ? M : "#fff", stroke = selected ? G : L;
        body += reveal(t, .04 + i * .045, box(x - w / 2, 79, w, 60, "#fff", L) +
          reveal(t, .40 + i * .045, box(x - w / 2, 79, w, 60, fill, stroke)) +
          (dice ? die(tag).map(([dx, dy]) => dot(x + dx, 100 + dy, 2.3, I)).join("") : "") +
          text(x, dice ? 128 : 115, tag, dice ? 12 : 17));
      });
      body += reveal(t, .39, text(210, 179, event, 15, G)) +
        reveal(t, .71, text(210, 203, `${m} kết quả thuộc A trong ${N} kết quả của Ω`, 13)) +
        reveal(t, .80, note(result));
      return { body, caption: pick(t, .39, .75, ...captions) };
    });
  }

  const geogebra = intersections("Kiểm tra nghiệm bằng giao điểm", {
    equation: "y = x² và y = 2x",
    ymin: -2,
    curves: [[x => x * x, -2.65, 2.65, G], [x => 2 * x, -.9, 2.85, O]],
    points: [[0, 0, -26, -11], [2, 4, -1, -13]],
    steps: ["Vẽ hai đồ thị", "Tìm giao điểm", "x² = 2x  →  x = 0; 2"],
    result: "Nghiệm hệ: (0; 0), (2; 4) • Nghiệm phương trình: 0, 2",
    captions: ["Nhập y = x² và y = 2x để vẽ hai đồ thị trong GeoGebra.",
      "Dùng công cụ Giao điểm. Mỗi cặp tọa độ phải thỏa cả hai phương trình của hệ.",
      "Hai hoành độ 0 và 2 làm hai vế của x² = 2x bằng nhau."]
  });

  const inheritance = spec("Bảng lai Aa × Aa", t => {
    let body = text(210, 25, "Aa × Aa: mỗi bên cho A hoặc a", 16);
    ["A", "a"].forEach((allele, i) => {
      body += label(109 + i * 75, 43, 69, allele, B) + label(61, 81 + i * 54, 40, allele, B);
    });
    ["AA", "Aa", "Aa", "aa"].forEach((pair, i) => {
      const x = 109 + i % 2 * 75, y = 78 + Math.floor(i / 2) * 54, dominant = i !== 3;
      body += box(x, y, 69, 48, "#fff", L) +
        reveal(t, .12 + i * .14, box(x, y, 69, 48, dominant ? M : P, dominant ? G : O) +
          text(x + 34.5, y + 21, pair, 15) + text(x + 34.5, y + 39, dominant ? "Trội" : "Lặn", 11));
    });
    body += text(325, 81, "Mỗi ô có xác suất 1/4", 13) +
      reveal(t, .36, text(325, 112, "AA, Aa: biểu hiện trội", 13, G)) +
      reveal(t, .57, text(325, 143, "aa: biểu hiện lặn", 13, O)) +
      reveal(t, .74, text(210, 205, "Tỉ lệ kiểu gen: 1 AA : 2 Aa : 1 aa", 15)) +
      reveal(t, .82, note("Trội hoàn toàn  →  tỉ lệ biểu hiện: 3 trội : 1 lặn"));
    return { body, caption: pick(t, .26, .72, "Hàng và cột là giao tử của hai bên. Mỗi bên cho A hoặc a với xác suất bằng nhau.",
      "Ghép một giao tử từ mỗi bên. Vì hai lần chọn độc lập, bốn ô đồng khả năng.",
      "Hai ô khác nhau đều cho kiểu gen Aa. Đếm theo kiểu gen được 1 : 2 : 1, còn theo biểu hiện được 3 : 1.") };
  });

  const dice = [1, 2, 3, 4, 5, 6];
  window.GeometryDefinitions.register(9, {
    "g9-v2-b18": parabola,
    "g9-v2-b19": discriminant,
    "g9-v2-c6-review18": horizontal,
    "g9-v2-b20": viete,
    "g9-v2-b21": rectangleProblem({
      title: "Lập phương trình từ diện tích", extra: 3, area: 40, root: 5, other: "−8",
      first: "x² + 3x − 40 = 0", solve: "(x − 5)(x + 8) = 0"
    }),
    "g9-v2-c6-review28": rectangleProblem({
      title: "Dùng Viète rồi lọc nghiệm", extra: 2, area: 48, root: 6, other: "−8",
      first: "x² + 2x − 48 = 0", solve: "Tổng −2, tích −48: 6 và −8", review: true
    }),
    "g9-v2-c6-review30": algebraReview,
    "g9-v2-b22": frequencyBars(),
    "g9-v2-b23": relative("Từ tần số đến phần trăm", [9, 21], [
      "Trong 30 phiếu, nhóm A có 9 phiếu, các lựa chọn còn lại có 21 phiếu.",
      "Chia mỗi tần số cho 30. Nhóm A chiếm 30%, ứng với 30% của một vòng tròn.",
      "Hai phần quạt ghép thành cả hình tròn: 30% + 70% = 100%."
    ]),
    "g9-v2-c7-review43": relative("Đổi số phiếu thành góc quạt", [6, 9, 15], [
      "Ba lựa chọn A, B, C có lần lượt 6, 9 và 15 phiếu; cộng lại được 30 phiếu.",
      "Tính từng tần số tương đối rồi nhân với 360° để vẽ phần quạt tương ứng.",
      "C có 15 trong 30 phiếu, chiếm 50%, nên phần quạt là nửa hình tròn: 180°."
    ]),
    "g9-v2-b24": grouped("Đếm theo khoảng nửa kín", [2, 4, 5, 7, 8, 9], [0, 5, 10]),
    "g9-v2-c7-review54": grouped("Kiểm tra đủ cả mẫu", [4, 10, 18, 20, 25], [0, 10, 20, 30], true),
    "g9-v2-b25": outcomes("Từ phép thử đến biến cố", {
      tags: dice, dice: true, match: n => n % 2 === 0, event: "A: gieo được mặt có số chấm chẵn",
      result: "Ω = {1; 2; 3; 4; 5; 6}  •  A = {2; 4; 6} ⊂ Ω",
      captions: ["Gieo một xúc xắc: chưa biết mặt nào xuất hiện nhưng có thể liệt kê sáu khả năng.",
        "Tô xanh các kết quả có số chấm chẵn: 2, 4 và 6.", "Biến cố A chỉ gồm các kết quả thỏa điều kiện, nên A là tập con của Ω."]
    }),
    "g9-v2-b26": outcomes("Đếm kết quả thuận lợi", {
      tags: dice, dice: true, match: n => n > 4, event: "A: số chấm lớn hơn 4",
      result: "P(A) = m/N = 2/6 = 1/3  •  0 ≤ P(A) ≤ 1",
      captions: ["Xúc xắc cân đối có 6 kết quả đồng khả năng.",
        "Chỉ hai mặt 5 và 6 có số chấm lớn hơn 4.", "Chia 2 kết quả thuận lợi cho 6 kết quả đồng khả năng để được xác suất 1/3."]
    }),
    "g9-v2-c8-review64": outcomes("Đúng một mặt ngửa", {
      tags: ["NN", "NS", "SN", "SS"], match: s => s === "NS" || s === "SN", event: "A: đúng một ngửa (N), một sấp (S)",
      result: "P(A) = 2/4 = 1/2",
      captions: ["Hai đồng xu cân đối, tung độc lập: bốn cặp kết quả có cùng khả năng.",
        "NS và SN đều có đúng một mặt ngửa; NN và SS không thỏa.", "Đếm được 2 trong 4 cặp đồng khả năng nên xác suất là 1/2."]
    }),
    "g9-v2-c8-review66": outcomes("Không gieo được mặt 6", {
      tags: dice, dice: true, match: n => n !== 6, event: "A: không xuất hiện mặt 6",
      result: "A = {1; 2; 3; 4; 5}  •  P(A) = 5/6",
      captions: ["Liệt kê cả sáu kết quả đồng khả năng của xúc xắc cân đối.",
        "Biến cố A gồm mọi mặt trừ mặt 6, nên chỉ mặt 6 không được tô.", "Mặt 6 vẫn thuộc Ω. Vì vậy mẫu số là 6, còn tử số là 5."]
    }),
    "g9-v2-cactivities-activity111": geogebra,
    "g9-v2-cactivities-activity120": frequencyBars({ excel: true }),
    "g9-v2-cactivities-activity125": inheritance
  });
})();
