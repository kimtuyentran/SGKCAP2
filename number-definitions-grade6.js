(() => {
  "use strict";

  // Animated definitions for number (arithmetic) lessons; reuses the GeometryDefinitions player.
  const G = "#16766a", O = "#94520f", I = "#213c44", M = "#dceee3", B = "#829ebe", W = "#ffffff";
  const text = (x, y, value, size = 13, color = I, weight = "normal") =>
    `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="${weight}" fill="${color}">${value}</text>`;
  const box = (x, y, w, h, fill = M, stroke = G, dash = "") =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="2"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const bead = (x, y, fill, opacity = 1) =>
    `<circle cx="${x}" cy="${y}" r="9" fill="${fill}" stroke="${I}" stroke-width="1" opacity="${opacity}"/>`;
  const lerp = (a, b, t) => a + (b - a) * t;
  const phase = (t, start, end) => Math.max(0, Math.min(1, (t - start) / (end - start)));
  const ease = t => t * t * (3 - 2 * t);

  // 14 hạt chia vào túi, mỗi túi 4 hạt: 14 = 4 × 3 + 2.
  const total = 14, size = 4, quotient = Math.floor(total / size), remainder = total % size;
  const bagX = i => 18 + i * 98, bagY = 92, bagW = 84, bagH = 74;
  const restX = 312, restW = 92;
  const startPoint = k => [37 + k * 26.5, 44];
  const targetPoint = k => {
    if (k < quotient * size) {
      const bag = Math.floor(k / size), slot = k % size;
      return [bagX(bag) + 24 + (slot % 2) * 36, bagY + 22 + Math.floor(slot / 2) * 30];
    }
    const slot = k - quotient * size;
    return [restX + 28 + slot * 36, bagY + 37];
  };
  const moveStart = 0.08, moveEnd = 0.78, step = (moveEnd - moveStart) / total;

  const division = {
    title: "Chia 14 hạt vào các túi, mỗi túi 4 hạt",
    duration: 16000,
    printProgress: 1,
    frame(t) {
      let body = text(210, 20, "a = 14 hạt ; b = 4 hạt mỗi túi", 13, I, "bold");
      const counts = Array(quotient).fill(0);
      let rest = 0, placed = 0;
      for (let k = 0; k < total; k++) {
        const p = ease(phase(t, moveStart + k * step, moveStart + (k + 1) * step));
        if (p >= 1) {
          placed++;
          if (k < quotient * size) counts[Math.floor(k / size)]++;
          else rest++;
        }
      }
      for (let i = 0; i < quotient; i++) {
        const full = counts[i] === size;
        body += box(bagX(i), bagY, bagW, bagH, full ? M : W, G) +
          text(bagX(i) + bagW / 2, bagY + bagH + 18, `Túi ${i + 1}: ${counts[i]}`, 12, full ? G : I, full ? "bold" : "normal");
      }
      const restShown = phase(t, moveStart + quotient * size * step, moveEnd) > 0;
      body += box(restX, bagY, restW, bagH, restShown ? "#fbe9d2" : W, O, "5 4") +
        text(restX + restW / 2, bagY + bagH + 18, `Còn dư: ${rest}`, 12, O, rest ? "bold" : "normal");
      for (let k = 0; k < total; k++) {
        const p = ease(phase(t, moveStart + k * step, moveStart + (k + 1) * step));
        const [sx, sy] = startPoint(k), [tx, ty] = targetPoint(k);
        const x = lerp(sx, tx, p), y = lerp(sy, ty, p) - Math.sin(Math.PI * p) * 22;
        const landed = p >= 1, toRest = k >= quotient * size;
        body += bead(x, y, landed ? (toRest ? "#e4ac62" : G) : B);
      }
      const sums = counts.filter(c => c === size).map(() => "4");
      if (sums.length) {
        body += text(210, 210, `${sums.join(" + ")} = 4 × ${sums.length} = ${4 * sums.length} hạt đã vào túi`, 13, G);
      }
      const final = phase(t, 0.84, 0.95);
      if (final > 0) {
        body += `<g opacity="${final}">` +
          box(60, 222, 300, 32, "#fff7e8", O) +
          text(210, 243, "14 = 4 × 3 + 2 ; số dư 2 &lt; số chia 4", 14, I, "bold") + "</g>";
      }
      let caption;
      if (placed === 0) caption = "Có 14 hạt cườm. Mỗi túi đựng đúng 4 hạt. Hỏi được mấy túi đầy và còn dư mấy hạt?";
      else if (placed < quotient * size) caption = `Xếp lần lượt mỗi túi 4 hạt. Đã xếp ${placed} hạt. Mỗi túi đầy thêm 4 hạt: phép nhân là cộng nhiều lần cùng một số.`;
      else if (t < 0.84) caption = `Đã đầy 3 túi (4 × 3 = 12 hạt). Còn ${rest} hạt nhưng chưa đủ 4 hạt để làm thêm một túi nên đó là số dư.`;
      else caption = "14 : 4 được thương q = 3 và số dư r = 2, nên 14 = 4 × 3 + 2. Số dư luôn nhỏ hơn số chia (2 < 4); nếu r = 0 thì là phép chia hết.";
      return { body, caption };
    }
  };

  const A = "#e4ac62", S = "#e3edf7", F = "#fff1df";
  const label = (x, y, value, font = 16, color = I) =>
    window.MathFormat.svgText(x, y, value, font, color);
  const signed = n => String(n).replace("-", "−");
  const group = (p, body) => p > 0 ? `<g opacity="${p}">${body}</g>` : "";
  const line = (x1, y1, x2, y2, color = I, width = 2) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`;
  const dot = (x, y, color = G, r = 5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
  const card = (x, y, w, h, value, active = false, font = 16) =>
    box(x, y, w, h, active ? M : W, active ? G : B) +
    label(x + w / 2, y + h / 2 + font * 0.32, value, font, active ? G : I);
  const row = (y, values, active = () => false, width = 360, font = 16) => {
    const w = width / values.length;
    return values.map((value, i) => card((420 - width) / 2 + i * w + 3, y, w - 6, 32, value, active(i), font)).join("");
  };
  const result = (p, value) => group(p, card(18, 211, 384, 35, value, true, 15));
  const reveal = (t, i) => ease(phase(t, 0.14 + i * 0.12, 0.24 + i * 0.12));
  const spec = (title, captions, draw, duration = 12000) => ({
    title, duration, printProgress: 1,
    frame(t) {
      const stage = Math.min(captions.length - 1, Math.floor(t * captions.length));
      return { body: label(210, 24, title, 17) + draw(t, stage), caption: captions[stage] };
    }
  });
  const axis = (values, y, map = signed) => {
    const x = i => 42 + i * 336 / (values.length - 1);
    return {
      x,
      body: line(22, y, 400, y) + line(400, y, 393, y - 5) + line(400, y, 393, y + 5) +
        values.map((v, i) => line(x(i), y - 6, x(i), y + 6) + label(x(i), y + 24, map(v, i), 13)).join("")
    };
  };
  const jump = (x0, x1, y, p, color = G) => {
    if (p <= 0) return "";
    const x = lerp(x0, x1, p), top = y - 42;
    return `<path d="M${x0},${y} Q${(x0 + x) / 2},${lerp(y, top, p)} ${x},${y}" fill="none" stroke="${color}" stroke-width="2.5"/>` +
      dot(x, y, color, 5);
  };
  const dots = (x, y, cols, rows, color, p, dx = 17, dy = 17) =>
    Array.from({ length: cols * rows }, (_, i) =>
      group(phase(p * cols * rows - i, 0, 1), dot(x + i % cols * dx, y + Math.floor(i / cols) * dy, color))
    ).join("");
  const steps = (t, entries) => entries.map(([note, value], i) => {
    const p = i ? ease(phase(t, 0.10 + i * 0.15, 0.21 + i * 0.15)) : 1;
    const y = 41 + i * 33;
    return group(p, card(17, y, 128, 28, note, i > 0, 12) + card(152, y, 251, 28, value, false, 15));
  }).join("");

  const chapter1 = {
    "v1-b1": spec("Số nào thuộc tập hợp A?", [
      "A gồm các số tự nhiên nhỏ hơn 6. Ta lần lượt thử các số từ 0 đến 6.",
      "Các số từ 0 đến 5 đi vào vùng A. Số 6 đứng ngoài vì không nhỏ hơn 6.",
      "Ta có thể liệt kê A = {0; 1; 2; 3; 4; 5} hoặc nêu tính chất: các số tự nhiên nhỏ hơn 6."
    ], t => {
      let body = box(28, 91, 278, 100, M, G) + label(48, 113, "A", 16, G);
      for (let n = 0; n <= 6; n++) {
        const p = reveal(t, n - 1), x = lerp(46 + 53 * n, n < 6 ? 91 + n % 3 * 73 : 355, p);
        const y = lerp(58, n < 6 ? 125 + Math.floor(n / 3) * 40 : 146, p);
        body += card(x - 16, y - 15, 32, 30, n, p === 1 && n < 6, 15);
      }
      return body + result(phase(t, 0.85, 0.96), "A = {0; 1; 2; 3; 4; 5}   •   4 ∈ A, 6 ∉ A");
    }),
    "v1-b2": spec("Giá trị theo hàng và số La Mã", [
      "Đọc 58 306 theo các hàng từ trái sang phải. Chữ số 8 đứng ở hàng nghìn.",
      "Mỗi chữ số đóng góp giá trị theo vị trí; 8 ở hàng nghìn đóng góp 8 000.",
      "Số La Mã ghép các kí hiệu. XX là 20, còn IV là 4 vì I đứng ngay trước V."
    ], t => {
      const places = ["Chục nghìn", "Nghìn", "Trăm", "Chục", "Đơn vị"];
      const body = row(60, [5, 8, 3, 0, 6], i => i === 1) + places.map((name, i) =>
        label(66 + i * 72, 53, name, 12) +
        group(reveal(t, i), line(66 + i * 72, 95, 66 + i * 72, 105, i === 1 ? G : B) +
          label(66 + i * 72, 124, ["50 000", "8 000", "300", "0", "6"][i], 15, i === 1 ? G : I))
      ).join("");
      const p = phase(t, 0.65, 0.76);
      return body + group(p, row(154, ["XX → 20", "IV → 4"], i => i === 1, 268)) +
        result(phase(t, 0.80, 0.92), "58 306 = 50 000 + 8 000 + 300 + 6   •   XXIV = 24");
    }),
    "v1-b3": spec("Liền trước và liền sau trên tia số", [
      "Các số trên tia số tăng dần về bên phải. Bắt đầu ở 14.",
      "Bước sang trái một đơn vị đến 13: đó là số liền trước của 14.",
      "Bước sang phải một đơn vị từ 14 đến 15: đó là số liền sau của 14."
    ], t => {
      const a = axis([12, 13, 14, 15, 16], 127);
      return a.body + dot(a.x(2), 127, I) +
        jump(a.x(2), a.x(1), 127, reveal(t, 0), O) +
        jump(a.x(2), a.x(3), 127, ease(phase(t, 0.60, 0.75))) +
        group(reveal(t, 0), label(a.x(1), 174, "Liền trước", 13, O)) +
        group(phase(t, 0.69, 0.80), label(a.x(3), 174, "Liền sau", 13, G)) +
        result(phase(t, 0.83, 0.93), "13 < 14 < 15   •   0 không có số liền trước trong ℕ");
    }),
    "v1-b4": spec("Gộp lại rồi tìm phần còn lại", [
      "Có 5 hạt xanh và 3 hạt vàng. Gộp hai phần để tìm tổng.",
      "Cả dãy có 8 hạt. Tách 3 hạt vàng để nhìn số hạt xanh còn lại.",
      "8 − 3 = 5 vì 3 + 5 = 8. Hiệu a − b là số tự nhiên khi a ≥ b."
    ], t => {
      const merge = ease(phase(t, 0.13, 0.44)), split = ease(phase(t, 0.55, 0.78));
      const p = merge * (1 - split);
      return box(65, 94, 290, 48, S, B) + dots(99, 118, 5, 1, G, 1, 28) +
        dots(lerp(252, 239, p), lerp(65 + split * 103, 118, p), 3, 1, A, 1, 28) +
        label(161, 85, "5 hạt xanh", 14, G) +
        group(merge * (1 - split), label(210, 163, "5 + 3 = 8", 17)) +
        group(split, label(198, 173, "Tách 3 hạt", 14, O)) +
        result(phase(t, 0.80, 0.92), "8 − 3 = 5 vì 3 + 5 = 8");
    }),
    "v1-c1-practice1": spec("Lọc số lẻ rồi luyện bốn phép tính", [
      "Trong các số từ 8 đến 15, chọn số lẻ. Các thẻ được tô là phần tử của A.",
      "Gộp từng cặp để tìm tổng. Hai cặp đều có tổng 24, nên ta dùng phép nhân.",
      "Bớt một nhóm là phép trừ; chia đều tổng cho 2 nhóm là phép chia. Số chia phải khác 0."
    ], t => row(49, [8, 9, 10, 11, 12, 13, 14, 15], i => i % 2 === 1 && reveal(t, (i - 1) / 2) > 0.5) +
      group(phase(t, 0.41, 0.53), row(103, ["9 + 15 = 24", "11 + 13 = 24"], () => true)) +
      group(phase(t, 0.55, 0.67), label(210, 163, "2 × 24 = 48", 19, G)) +
      result(phase(t, 0.76, 0.88), "48 − 24 = 24   •   48 : 2 = 24")),
    "v1-b6": spec("Lũy thừa của 3", [
      "Mỗi thẻ mang một thừa số 3. Khi nhân thêm một thừa số 3, số mũ tăng một.",
      "Hai thẻ đầu tạo 3²; hai thẻ sau cũng tạo 3². Ghép hai nhóm thì có bốn thừa số 3.",
      "Nhân hai lũy thừa cùng cơ số thì cộng số mũ: 3² × 3² = 3⁴ = 81. Với a ≠ 0, a⁰ = 1."
    ], t => [0, 1].map(g => box(53 + g * 162, 63, 152, 74, S, B) +
      [0, 1].map(j => group(reveal(t, 2 * g + j), card(67 + g * 162 + 69 * j, 80, 55, 39, "3", true, 20))).join("") +
      group(reveal(t, 2 * g + 1), label(129 + g * 162, 160, "3²", 20, G))).join("") +
      result(phase(t, 0.68, 0.82), "3² × 3² = 3²⁺² = 3⁴ = 81   •   3⁰ = 1")),
    "v1-b7": spec("Tính theo đúng thứ tự", [
      "Tính biểu thức trong ngoặc trước: 4 − 1 = 3.",
      "Tính lũy thừa 3², rồi thực hiện phép chia và nhân từ trái sang phải.",
      "Cuối cùng thực hiện phép cộng. Kết quả là 20."
    ], t => steps(t, [
      ["Biểu thức", "8 + 3² : (4 − 1) × 4"], ["Ngoặc", "8 + 3² : 3 × 4"],
      ["Lũy thừa", "8 + 9 : 3 × 4"], ["Nhân, chia", "8 + 3 × 4 = 8 + 12"], ["Cộng", "20"]
    ])),
    "v1-c1-practice2": spec("Rút gọn lũy thừa rồi tính", [
      "Trong ngoặc, nhân 2⁵ với 2³ bằng cách gộp năm và ba thừa số 2.",
      "Chia 2⁸ cho 2⁶ bằng cách bỏ sáu thừa số 2 ở mỗi bên. Còn lại hai thừa số 2.",
      "Tính 2² trước phép nhân với 3, rồi cộng 1. Kết quả là 13."
    ], t => {
      const p = phase(t, 0.34, 0.58);
      return label(210, 51, "1 + (2⁵ × 2³ : 2⁶) × 3", 19) +
        Array.from({ length: 8 }, (_, i) => group(reveal(t, i < 5 ? 0 : 1),
          card(34 + 45 * i, 72, 37, 32, "2", i >= 5) +
          (i < 6 ? group(p, line(37 + 45 * i, 100, 68 + 45 * i, 77, O, 2.5)) : ""))).join("") +
        group(p, label(210, 129, "2⁵ × 2³ = 2⁸   •   2⁸ : 2⁶ = 2²", 17)) +
        group(phase(t, 0.58, 0.69), label(210, 170, "1 + 2² × 3 = 1 + 4 × 3", 18, G)) +
        result(phase(t, 0.74, 0.86), "1 + 12 = 13");
    }),
    "v1-c1-review": spec("Từ 0 trên tia số tự nhiên", [
      "Các số tự nhiên bắt đầu từ 0 rồi tăng dần về bên phải.",
      "Từ 4, lùi 4 bước vừa đến 0. Lùi thêm một bước sẽ ra ngoài tập số tự nhiên.",
      "Trong ℕ, a − b cần a ≥ b. Không được dùng 0 làm số chia."
    ], t => {
      const a = axis([0, 1, 2, 3, 4, 5], 118);
      return a.body + dot(a.x(4), 118, I) +
        jump(a.x(4), a.x(0), 118, ease(phase(t, 0.22, 0.53))) +
        group(phase(t, 0.54, 0.65), label(210, 170, "4 − 4 = 0   •   4 − 5 không cho kết quả trong ℕ", 15)) +
        result(phase(t, 0.74, 0.87), "4 : 2 = 2   •   Không có phép chia cho 0");
    })
  };

  const factorRow = (y, name, factors, t, highlighted = []) =>
    label(67, y + 22, name, 13) + factors.map((n, i) => group(reveal(t, i),
      card(120 + i * 57, y, 48, 32, n, highlighted.includes(i), 16))).join("");

  const chapter2 = {
    "v1-b8": spec("Ghép các nhóm đủ 4 hạt", [
      "12 hạt xếp thành 3 nhóm đủ 4 hạt. Vì 12 = 4 × 3, 4 là ước của 12 và 12 là bội của 4.",
      "8 hạt xếp thêm được 2 nhóm đủ 4 hạt. Không có hạt nào dư.",
      "Ghép lại được 5 nhóm đủ 4 hạt. Tổng hai bội của 4 vẫn là một bội của 4."
    ], t => {
      const p = ease(phase(t, 0.63, 0.81));
      return label(133, 66, "12 = 4 × 3", 17, G) +
        group(reveal(t, 2), label(326, 66, "8 = 4 × 2", 17, O)) +
        Array.from({ length: 5 }, (_, i) => {
          const x = 33 + i * 65 + (i >= 3 ? 36 * (1 - p) : 0), color = i < 3 ? G : O;
          return group(reveal(t, i - 1), box(x, 83, 54, 74, i < 3 ? M : F, color) +
            dots(x + 17, 108, 2, 2, color, 1, 20, 22));
        }).join("") + result(phase(t, 0.81, 0.94), "12 + 8 = 4 × (3 + 2) = 4 × 5");
    }),
    "v1-b9": spec("Hai cách xét dấu hiệu chia hết", [
      "Tách số 4 230 thành các chữ số. Trước hết, nhìn chữ số tận cùng.",
      "Tận cùng là 0 nên 4 230 chia hết cho 2 và 5. Để xét 3 và 9, ta cộng các chữ số.",
      "Tổng chữ số bằng 9, chia hết cho cả 3 và 9. Vậy 4 230 chia hết cho cả bốn số."
    ], t => row(58, [4, 2, 3, 0], i => i === 3 && t > 0.12, 268, 20) +
      group(reveal(t, 0), row(103, ["Tận cùng 0 → chia hết cho 2, 5"], () => true)) +
      group(phase(t, 0.47, 0.58), row(153, ["4 + 2 + 3 + 0 = 9"], () => true)) +
      result(phase(t, 0.76, 0.86), "4 230 chia hết cho 2, 5, 3 và 9")),
    "v1-b10": spec("Xếp 7 và 8 hạt thành hình chữ nhật", [
      "Tìm các cách xếp mỗi số hạt thành các hàng bằng nhau; chiều dài và chiều rộng là một cặp ước.",
      "7 chỉ có cách xếp một hàng 7 hạt, hoặc xoay lại. 8 còn xếp được hai hàng 4 hạt.",
      "7 có đúng hai ước nên là số nguyên tố; 8 có nhiều hơn hai ước nên là hợp số. Số 1 không thuộc hai loại này."
    ], t => {
      const p = ease(phase(t, 0.42, 0.61));
      return box(36, 44, 348, 71, S, B) + box(36, 125, 348, 71, F, O) +
        label(68, 84, "7", 20, G) + label(68, 165, "8", 20, O) +
        dots(108, 79, 7, 1, G, ease(phase(t, 0.03, 0.26)), 21) +
        group(reveal(t, 2), label(307, 84, "1 × 7", 17, G)) +
        Array.from({ length: 8 }, (_, i) => group(phase(t, 0.06 + i * 0.03, 0.15 + i * 0.03),
          dot(lerp(108 + 21 * i, 108 + 21 * (i % 4), p), lerp(160, 149 + 22 * Math.floor(i / 4), p), O))).join("") +
        label(307, 165, p > 0.9 ? "1 × 8; 2 × 4" : "1 × 8", 16, O) +
        result(phase(t, 0.76, 0.86), "Ư(7) = {1; 7}   •   Ư(8) = {1; 2; 4; 8}");
    }),
    "v1-c2-practice1": spec("Từ dấu hiệu chia hết đến thừa số", [
      "Số 252 tận cùng bằng 2 nên chia hết cho 2. Ta tách 252 = 2 × 126.",
      "126 cũng chẵn; tách tiếp 126 = 2 × 63. Tổng chữ số của 63 là 9 nên 63 chia hết cho 9.",
      "Tách 9 thành 3 × 3. Tất cả các thừa số 2, 3, 7 đều là số nguyên tố."
    ], t => steps(t, [
      ["Số ban đầu", "252"], ["252 chẵn", "252 = 2 × 126"], ["126 chẵn", "= 2 × 2 × 63"],
      ["6 + 3 = 9", "= 2 × 2 × 9 × 7"], ["9 = 3 × 3", "= 2² × 3² × 7"]
    ])),
    "v1-b11": spec("Tìm phần chung của hai tập ước", [
      "Tìm các ước của 12 và 18 bằng các cặp thừa số.",
      "Các thẻ được tô xuất hiện ở cả hai hàng: đó là các ước chung của 12 và 18.",
      "Trong 1, 2, 3, 6, số lớn nhất là 6. Vậy ƯCLN(12, 18) = 6."
    ], t => {
      const common = [1, 2, 3, 6], m = n => common.includes(n) && reveal(t, common.indexOf(n) + 1) > 0.5;
      const d = (y, name, arr) => label(210, y - 9, name, 15) + row(y, arr, i => m(arr[i]));
      return d(58, "Ước của 12", [1, 2, 3, 4, 6, 12]) +
        d(127, "Ước của 18", [1, 2, 3, 6, 9, 18]) +
        group(phase(t, 0.60, 0.73), label(210, 187, "Ước chung: 1; 2; 3; 6", 16, G)) +
        result(phase(t, 0.76, 0.86), "ƯCLN(12, 18) = 6");
    }),
    "v1-b12": spec("Khi nào hai đèn lại cùng nháy?", [
      "Hai đèn cùng nháy ở giây 0. Đèn xanh nháy mỗi 12 giây, đèn vàng mỗi 18 giây.",
      "Theo dõi đồng hồ: dấu chấm hiện lên tại những giây là bội của từng chu kì.",
      "Sau giây 0, mốc đầu tiên có cả hai dấu chấm là 36 giây. BCNN là bội chung dương nhỏ nhất."
    ], t => {
      const a = axis([0, 6, 12, 18, 24, 30, 36], 161);
      const p = phase(t, 0.12, 0.75) * 6;
      let body = a.body + line(a.x(0), 72, a.x(6), 72, B) + line(a.x(0), 124, a.x(6), 124, B) +
        label(94, 58, "Đèn xanh: 12 giây", 13, G) + label(98, 110, "Đèn vàng: 18 giây", 13, O);
      body += line(a.x(p), 74, a.x(p), 156, B);
      for (let i = 0; i <= 6; i++) {
        if (i <= p && i % 2 === 0) body += dot(a.x(i), 72, G, 7);
        if (i <= p && i % 3 === 0) body += dot(a.x(i), 124, O, 7);
      }
      return body + result(phase(t, 0.76, 0.86), "Gặp lại sau 36 giây   •   BCNN(12, 18) = 36");
    }),
    "v1-c2-practice2": spec("Cùng hai số, hai câu hỏi", [
      "Chia 8 hạt xanh và 12 hạt vàng thành các nhóm giống nhau, không thừa. Số nhóm nhiều nhất là 4.",
      "Tìm lượng dương nhỏ nhất đóng được cả gói 8 lẫn gói 12: 3 gói 8 hay 2 gói 12 đều được 24.",
      "Với hai số dương, tích ƯCLN và BCNN bằng tích hai số: 4 × 24 = 8 × 12."
    ], t => {
      let body = label(210, 50, "Nhiều nhóm giống nhau nhất", 15);
      for (let i = 0; i < 4; i++) {
        const x = 58 + i * 77;
        body += box(x, 60, 66, 65, S, B) + dots(x + 23, 80, 2, 1, G, reveal(t, i - 1), 20) +
          dots(x + 15, 105, 3, 1, O, reveal(t, i - 1), 18);
      }
      return body + group(phase(t, 0.43, 0.56), label(210, 153, "Lượng dương chung nhỏ nhất", 15) +
        row(163, ["8 + 8 + 8 = 24", "12 + 12 = 24"], () => true)) +
        result(phase(t, 0.76, 0.86), "ƯCLN = 4   •   BCNN = 24   •   4 × 24 = 8 × 12");
    }),
    "v1-c2-review": spec("Dùng thừa số để tìm ƯCLN và BCNN", [
      "Phân tích 12 và 18 thành thừa số nguyên tố. Hai thẻ tô đậm ở mỗi hàng là phần chung: 2 × 3.",
      "ƯCLN lấy số mũ nhỏ nhất của từng thừa số chung. BCNN lấy số mũ lớn nhất của mỗi thừa số xuất hiện.",
      "Ước chung của 12 và 18 là các ước của 6; bội chung của 12 và 18 là các bội của 36."
    ], t => factorRow(49, "12 =", [2, 2, 3], t, [0, 2]) +
      factorRow(91, "18 =", [2, 3, 3], t, [0, 1]) +
      group(phase(t, 0.43, 0.53), row(139, ["2 × 3 = 6", "2² × 3² = 36"], () => true)) +
      group(phase(t, 0.60, 0.70), label(116, 192, "ƯCLN: số mũ nhỏ nhất", 13, G) +
        label(304, 192, "BCNN: số mũ lớn nhất", 13, G)) +
      result(phase(t, 0.78, 0.88), "ƯC: 1, 2, 3, 6   •   BC: 0, 36, 72, 108, …"))
  };

  const signedGroups = (y, name, counts, t) =>
    label(64, y + 23, name, 14) + counts.map((n, i) => {
      const x = 113 + 64 * i, color = n < 0 ? O : G;
      return group(reveal(t, i - 1), box(x, y, 56, 34, n < 0 ? F : M, color) +
        dots(x + 28 - (Math.abs(n) - 1) * 7, y + 17, Math.abs(n), 1, color, 1, 14));
    }).join("");

  const chapter3 = {
    "v1-b13": spec("Hai số đối xứng qua 0", [
      "Trên trục số, phía trái 0 là số nguyên âm, còn phía phải 0 là số nguyên dương.",
      "Đi từ 0 ba đơn vị sang trái được −3; đi ba đơn vị sang phải được 3.",
      "−3 và 3 là hai số đối nhau, có tổng bằng 0. Số 0 không âm cũng không dương."
    ], t => {
      const a = axis([-4, -3, -2, -1, 0, 1, 2, 3, 4], 125);
      const p = ease(phase(t, 0.29, 0.57));
      return label(114, 59, "Số nguyên âm", 15, O) + label(306, 59, "Số nguyên dương", 15, G) +
        a.body + dot(a.x(4), 125, I) + jump(a.x(4), a.x(1), 125, p, O) +
        jump(a.x(4), a.x(7), 125, p, G) +
        group(p, label(147, 177, "3 đơn vị", 14, O) + label(273, 177, "3 đơn vị", 14, G)) +
        result(phase(t, 0.72, 0.84), "ℤ = {…; −2; −1; 0; 1; 2; …}   •   (−3) + 3 = 0");
    }),
    "v1-b14": spec("Cộng và trừ bằng bước trên trục số", [
      "Bắt đầu ở −2. Cộng (−3) là lùi 3 bước đến −5: cùng dấu âm thì cộng độ lớn và giữ dấu âm.",
      "Từ −5, cộng 2 là tiến 2 bước đến −3: hai dấu khác nhau, còn 3 bước về phía âm.",
      "Trừ (−2) cũng là tiến 2 bước vì số đối của −2 là 2."
    ], t => {
      const a = axis([-5, -4, -3, -2, -1, 0, 1], 127);
      const p = ease(phase(t, 0.12, 0.34)), q = ease(phase(t, 0.42, 0.66));
      return a.body + dot(a.x(3), 127, I) +
        jump(a.x(3), a.x(0), 127, p, O) + jump(a.x(0), a.x(2), 127, q, G) +
        group(p, label(126, 85, "Lùi 3: cộng (−3)", 14, O)) +
        group(q, label(104, 173, "Tiến 2: cộng 2", 14, G)) +
        result(phase(t, 0.75, 0.85), "(−5) − (−2) = (−5) + 2 = −3");
    }),
    "v1-b15": spec("Dấu trước ngoặc quyết định", [
      "Bên trong hai cặp ngoặc đều có +9 và −16.",
      "Nếu phía trước là dấu cộng, +9 và −16 giữ nguyên dấu.",
      "Nếu phía trước là dấu trừ, +9 đổi thành −9 và −16 đổi thành +16."
    ], t => {
      const strip = (y, sign, p) => {
        const minus = sign === "−";
        return card(24, y, 252, 37, `24 ${sign} (9 − 16)`, false, 18) +
          group(p, label(338, y + 25, minus ? "Đổi cả hai dấu" : "Giữ nguyên dấu", 13, minus ? O : G) +
            card(24, y + 46, 252, 37, minus ? "24 − 9 + 16 = 31" : "24 + 9 − 16 = 17", true, 17));
      };
      return strip(47, "+", phase(t, 0.30, 0.43)) + strip(146, "−", phase(t, 0.62, 0.77));
    }),
    "v1-c3-practice1": spec("Đổi dấu rồi ghép các số đối", [
      "Một dấu trừ đứng trước cả nhóm 8 − 25: lấy số đối của từng số hạng trong nhóm.",
      "Sau khi bỏ ngoặc, hai số −25 và +25 bù nhau. Ta ghép chúng thành 0.",
      "Còn lại 17 − 8 = 9. Hai số đối nhau luôn có tổng bằng 0."
    ], t => {
      const p = ease(phase(t, 0.45, 0.66));
      return label(210, 57, "(−25) + 17 − (8 − 25)", 19) +
        group(phase(t, 0.22, 0.34), row(76, ["−25", "+17", "−8", "+25"], i => i === 0 || i === 3)) +
        jump(75, 345, 126, p) +
        group(p, label(210, 151, "(−25) + 25 = 0", 17, G)) +
        result(phase(t, 0.73, 0.86), "0 + 17 + (−8) = 9");
    }),
    "v1-b16": spec("Nhân theo dấu, rồi tách nhóm", [
      "Hai thừa số khác dấu cho tích âm; hai thừa số cùng dấu cho tích dương. Nhân với 0 được 0.",
      "Mỗi nhóm có ba hạt âm. Có thể tách 4 nhóm thành 2 nhóm rồi thêm 2 nhóm.",
      "Cộng hai tích riêng vẫn được −12. Đó là phép nhân phân phối với phép cộng."
    ], t => row(54, ["(−3) × 4 < 0", "(−3) × (−4) > 0", "(−3) × 0 = 0"], () => false, 378, 14) +
      signedGroups(112, "4 nhóm", [-3, -3, -3, -3], t) +
      group(phase(t, 0.48, 0.62), line(237, 106, 237, 151, O, 2) +
        label(175, 177, "(−3) × 2", 16, O) + label(303, 177, "(−3) × 2", 16, O)) +
      result(phase(t, 0.76, 0.88), "(−3) × (2 + 2) = (−6) + (−6) = −12")),
    "v1-b17": spec("Các bội nguyên của 4", [
      "Nhân 4 với các số nguyên âm, 0 và các số nguyên dương để tìm các bội của 4.",
      "−8 = 4 × (−2), nên 4 là một ước của −8 và thương −8 : 4 là số nguyên.",
      "Bội của 4 có dạng 4 × k với k nguyên. Khi xét phép chia hết, số chia phải khác 0."
    ], t => {
      const a = axis([-8, -4, 0, 4, 8], 129);
      return a.body + [-2, -1, 0, 1, 2].map((k, i) => group(reveal(t, i - 1),
        dot(a.x(i), 129, i < 2 ? O : G) + label(a.x(i), 94, `4 × (${signed(k)})`, 14) +
        line(a.x(i), 102, a.x(i), 117, B))).join("") +
        group(phase(t, 0.63, 0.73), label(210, 176, "Bội có thể âm, bằng 0 hoặc dương", 15)) +
        result(phase(t, 0.76, 0.86), "−8 : 4 = −2   vì   −8 = 4 × (−2)");
    }),
    "v1-c3-practice2": spec("Phân phối phép nhân và tìm x", [
      "Thử tách hiệu 7 − 14. Nhân −8 với 7 và với 14, rồi lấy hiệu hai tích.",
      "Cả hai cách đều cho 56. Như vậy x = −7 là nghiệm của (−8) × x = 56.",
      "Vì 56 chia hết cho −8, thương x = −7 là số nguyên. Nếu b không chia hết cho a thì a × x = b không có nghiệm nguyên."
    ], t => steps(t, [
      ["Phương trình", "(−8) × x = 56"], ["Thử x = 7 − 14", "(−8) × (7 − 14)"],
      ["Phân phối", "(−8) × 7 − (−8) × 14"], ["Tính hiệu", "(−56) − (−112) = 56"],
      ["Chia ngược", "x = 56 : (−8) = −7"]
    ])),
    "v1-c3-review": spec("Theo dõi số dư của quỹ", [
      "Mỗi vạch là 10 000 đồng. Quỹ thiếu 120 000 đồng nên bắt đầu ở −12.",
      "Nhận ba khoản 50 000 đồng: mỗi lần đi sang phải 5 vạch. Số dư đạt 3.",
      "Chi 40 000 đồng là trừ 4, tức cộng −4, nên còn −1. Khoản 15 đơn vị là bội của 5 vì 15 : 5 = 3."
    ], t => {
      const a = axis(Array.from({ length: 16 }, (_, i) => i - 12), 123, (n, i) => i % 5 === 0 ? signed(n) : "");
      const y = 123, p = ease(phase(t, 0.62, 0.78));
      return a.body + label(210, 52, "Đơn vị: 10 000 đồng", 14) +
        dot(a.x(0), y, O) + Array.from({ length: 3 }, (_, i) =>
          jump(a.x(i * 5), a.x((i + 1) * 5), y, reveal(t, i), G)).join("") +
        jump(a.x(15), a.x(11), y, p, O) +
        group(p, label(a.x(11), 93, "−1", 15, O)) +
        group(phase(t, 0.52, 0.61), label(210, 176, "−12 + 5 + 5 + 5 = 3", 15, G)) +
        group(p, label(210, 198, "3 − 4 = 3 + (−4) = −1", 15, O)) +
        result(phase(t, 0.80, 0.90), "Còn thiếu 10 000 đồng   •   15 = 5 × 3, 15 : 5 = 3");
    })
  };

  const calculator = spec("Kiểm tra phép chia bằng máy tính", [
    "Bấm 238 ÷ 9. Nếu máy hiển thị thập phân, lấy phần nguyên 26 làm thương, không lấy các chữ số sau dấu phẩy làm số dư.",
    "Bấm 9 × 26 để được 234, rồi tính 238 − 234 để được số dư 4.",
    "Kiểm tra 238 = 9 × 26 + 4 và 0 ≤ 4 < 9. Không thực hiện phép chia cho 0."
  ], t => {
    const screens = ["238 : 9 ≈ 26,444…", "9 × 26 = 234", "238 − 234 = 4"];
    const keys = [["2", "3", "8", "÷", "9", "="], ["9", "×", "2", "6", "="], ["2", "3", "8", "−", "2", "3", "4", "="]];
    const bounds = [0, 0.33, 0.51, 0.71, 1];
    const index = t < bounds[1] ? 0 : t < bounds[2] ? 1 : t < bounds[3] ? 2 : 3;
    const sequence = keys[Math.min(index, 2)];
    const keyIndex = Math.min(sequence.length - 1, Math.floor(phase(t, bounds[index], bounds[index + 1]) * (sequence.length + 2)));
    const screen = index === 3 ? "238 = 9 × 26 + 4" :
      keyIndex === sequence.length - 1 ? screens[index] : sequence.slice(0, keyIndex + 1).join("");
    return box(32, 46, 356, 141, S, B) +
      card(50, 59, 320, 49, screen, true, 21) +
      row(129, sequence, i => index < 3 && i === keyIndex, 310, 16) +
      result(phase(t, 0.76, 0.86), "Thương 26   •   Dư 4   •   0 ≤ 4 < 9");
  }, 14000);

  window.GeometryDefinitions.register(6, {
    "v1-b5": division,
    ...chapter1,
    ...chapter2,
    ...chapter3,
    "v1-activity3": calculator
  });
})();
