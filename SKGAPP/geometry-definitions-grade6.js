(() => {
  "use strict";

  const G = "#16766a", O = "#94520f", I = "#213c44", M = "#dceee3", B = "#e3edf7";
  const text = (x, y, value, size = 13, color = I) =>
    `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" fill="${color}">${value}</text>`;
  const line = (x1, y1, x2, y2, color = G, dash = "") =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="2"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const poly = (points, fill = M, stroke = G) =>
    `<polygon points="${points.map(p => p.join(",")).join(" ")}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
  const dot = (x, y, label, color = G, dy = -12) =>
    `<circle cx="${x}" cy="${y}" r="4" fill="${color}"/>${text(x, y + dy, label, 14, color)}`;
  const right = (x, y, size = 9, horizontal = 1, vertical = -1) =>
    `<path d="M${x} ${y + vertical * size}h${horizontal * size}v${-vertical * size}" fill="none" stroke="${O}" stroke-width="1.5"/>`;
  const arrow = (x1, y1, x2, y2, color = G) => {
    const a = Math.atan2(y2 - y1, x2 - x1);
    return line(x1, y1, x2, y2, color) + poly([
      [x2, y2], [x2 - 9 * Math.cos(a - 0.45), y2 - 9 * Math.sin(a - 0.45)],
      [x2 - 9 * Math.cos(a + 0.45), y2 - 9 * Math.sin(a + 0.45)]
    ], color, color);
  };
  const tick = (a, b) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy);
    const x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2;
    return line(x - dy / len * 4, y + dx / len * 4, x + dy / len * 4, y - dx / len * 4, O);
  };
  const marks = points => points.map((p, i) => tick(p, points[(i + 1) % points.length])).join("");
  const regularPoints = (n, cx, cy, radius, offset = -Math.PI / 2) =>
    Array.from({ length: n }, (_, i) => [cx + radius * Math.cos(offset + i * 2 * Math.PI / n), cy + radius * Math.sin(offset + i * 2 * Math.PI / n)]);
  const lerp = (a, b, t) => a + (b - a) * t;
  const phase = (t, start, end) => Math.max(0, Math.min(1, (t - start) / (end - start)));
  const fmt = n => Number(n.toFixed(1)).toString().replace(".", ",");

  const regular = {
    title: "Thay kích thước, giữ cạnh và góc bằng nhau",
    interactive: "Kích thước các đa giác đều",
    printProgress: 1,
    frame(t) {
      const r = lerp(30, 48, t);
      const triangle = regularPoints(3, 70, 100, r);
      const square = regularPoints(4, 210, 100, r, Math.PI / 4);
      const hexagon = regularPoints(6, 350, 100, r, 0);
      return {
        body: poly(triangle) + marks(triangle) + poly(square) + marks(square) +
          right(square[1][0], square[1][1]) + poly(hexagon) + marks(hexagon) +
          hexagon.map(p => line(350, 100, p[0], p[1], G, "3 3")).join("") +
          text(70, 174, "3 cạnh bằng nhau") + text(70, 196, "3 góc 60°") +
          text(210, 174, "4 cạnh bằng nhau") + text(210, 196, "4 góc 90°") +
          text(350, 174, "6 cạnh bằng nhau") + text(350, 196, "6 góc 120°") +
          text(210, 233, "Dấu gạch: cạnh bằng nhau trong từng hình", 12),
        caption: "Tam giác đều, hình vuông và lục giác đều thay kích thước nhưng vẫn giữ các cạnh bằng nhau và các góc bằng nhau trong từng hình."
      };
    }
  };

  const quadrilaterals = {
    title: "Biến đổi tứ giác đúng theo ràng buộc",
    interactive: "Thay hình, giữ tính chất",
    printProgress: 0.8,
    frame(t) {
      const w = lerp(85, 115, t), rx = lerp(38, 52, t), ry = Math.sqrt(62 * 62 - rx * rx);
      const shift = lerp(12, 38, t), inset = lerp(12, 28, t);
      const rectangle = [[30, 42], [30 + w, 42], [30 + w, 94], [30, 94]];
      const rhombus = [[305 - rx, 68], [305, 68 - ry], [305 + rx, 68], [305, 68 + ry]];
      const parallelogram = [[25, 207], [130, 207], [130 + shift, 155], [25 + shift, 155]];
      const trapezoid = [[245, 207], [365, 207], [365 - inset, 155], [245 + inset, 155]];
      return {
        body: poly(rectangle) + right(30, 42, 9, 1, 1) + right(30 + w, 42, 9, -1, 1) +
          right(30 + w, 94, 9, -1) + right(30, 94) +
          text(95, 122, "Chữ nhật: 4 góc vuông") +
          poly(rhombus, B) + marks(rhombus) + text(305, 132, "Thoi: 4 cạnh bằng nhau") +
          poly(parallelogram) + line(45, 181, 155, 181, G, "3 3") +
          text(96, 234, "Bình hành: 2 cặp cạnh ∥") +
          poly(trapezoid, B) + tick(trapezoid[1], trapezoid[2]) + tick(trapezoid[3], trapezoid[0]) +
          line(305, 147, 305, 214, O, "4 4") + text(305, 234, "Thang cân: 2 đáy ∥", 12),
        caption: "Chữ nhật giữ bốn góc vuông. Hình thoi giữ bốn cạnh bằng nhau. Bình hành giữ hai cặp cạnh đối song song. Thang cân giữ hai đáy song song và hai góc kề mỗi đáy bằng nhau (hai cạnh bên bằng nhau)."
      };
    }
  };

  function areaPieces(t) {
    const cut = phase(t, 0.05, 0.85);
    const left = [[25, 125], [45, 65], [45, 125]];
    const moving = left.map(([x, y]) => [x + 80 * cut, y]);
    const rhombus = [[165, 95], [205, 65], [245, 95], [205, 125]];
    const lowerLeft = [[165, 95], [205, 95], [205, 125]].map(([x, y]) => [x + 40 * cut, y - 30 * cut]);
    const lowerRight = [[205, 95], [245, 95], [205, 125]].map(([x, y]) => [x - 40 * cut, y - 30 * cut]);
    const trapezoid = [[300, 112], [360, 112], [348, 76], [312, 76]];
    return text(75, 28, "Bình hành") + text(205, 28, "Hình thoi") + text(350, 28, "Hình thang") +
      poly([[25, 125], [105, 125], [125, 65], [45, 65]], "none", "#9aaeb2") +
      poly([[45, 125], [105, 125], [125, 65], [45, 65]]) + poly(moving, "#f7d8ad", O) +
      line(45, 65, 45, 125, O, "4 3") + right(45, 125) + text(34, 100, "h") + text(80, 148, "a") +
      poly(rhombus, "none", "#9aaeb2") +
      poly([[165, 95], [205, 65], [205, 95]]) + poly([[205, 65], [245, 95], [205, 95]]) +
      poly(lowerLeft, "#f7d8ad", O) + poly(lowerRight, B, O) +
      text(205, 148, "d₁ ; d₂") +
      poly(trapezoid) +
      `<g transform="rotate(${180 * cut} 354 94)" opacity=".65">${poly(trapezoid, "#f7d8ad", O)}</g>` +
      text(330, 66, "b") + text(330, 132, "a") +
      line(312, 76, 312, 112, O, "3 3") + right(312, 112) + text(299, 97, "h", 11) +
      text(75, 180, "S = a × h") + text(205, 180, "S = d₁ × d₂ ÷ 2") +
      text(350, 180, "S = (a + b) × h ÷ 2", 11) +
      text(210, 222, "Chu vi P: cộng các cạnh ngoài (đơn vị cm)", 12) +
      text(210, 244, "Diện tích S: phần mặt phẳng (đơn vị cm²)", 12);
  }
  const areas = {
    title: "Cắt ghép để hiểu diện tích",
    interactive: "Cắt ghép các mảnh bằng nhau",
    printProgress: 1,
    frame(t) {
      return {
        body: areaPieces(t),
        caption: t < 0.85
          ? "Chuyển các mảnh: bình hành thành chữ nhật; bốn tam giác của hình thoi thành chữ nhật; quay bản sao hình thang để ghép đôi. Chiều cao h vuông góc với đáy, không phải cạnh nghiêng."
          : "Cắt ghép không đổi diện tích: bình hành a × h; hình thoi d₁ × (d₂/2); hai hình thang tạo bình hành đáy a + b nên mỗi hình có diện tích (a + b) × h/2."
      };
    }
  };

  const compositeArea = {
    title: "Diện tích cộng được; cạnh chung không thuộc chu vi",
    interactive: "Ghép hai phần không chồng nhau",
    printProgress: 1,
    frame(t) {
      const x = lerp(265, 230, t);
      return {
        body: poly([[50, 70], [230, 70], [230, 190], [50, 190]]) +
          poly([[x, 100], [x + 120, 100], [x + 120, 190], [x, 190]], B) +
          line(230, 100, 230, 190, O, "5 4") +
          right(50, 190) + line(70, 70, 70, 190, O, "3 3") +
          text(140, 132, "S₁ = 6 × 4 = 24") + text(x + 60, 150, "S₂ = 4 × 3 = 12", 12) +
          text(140, 56, "6 cm") + text(39, 137, "4", 12) +
          text(x + 60, 212, "4 cm") + text(x + 132, 151, "3 cm", 11) +
          text(210, 240, "S = S₁ + S₂ ; P chỉ tính đường bao ngoài", 13),
        caption: t < 1
          ? "Hai phần không chồng nhau có thể cộng diện tích; kéo phần xanh lam tới sát phần xanh lục. Chiều cao được đo vuông góc với đáy."
          : "S = 24 + 12 = 36 cm². Đoạn nét đứt là cạnh chung bên trong: không tính vào chu vi đường bao của hình ghép."
      };
    }
  };

  const chapter4Review = {
    title: "Hình đều và diện tích không phụ thuộc độ nghiêng",
    interactive: "Nghiêng cạnh bên, giữ đáy và chiều cao",
    printProgress: 1,
    frame(t) {
      const shift = lerp(0, 50, t);
      const hex = regularPoints(6, 70, 95, 40, 0);
      return {
        body: poly(hex) + marks(hex) + text(70, 156, "6 cạnh, 6 góc bằng nhau", 11) +
          poly([[180, 155], [310, 155], [310 + shift, 65], [180 + shift, 65]]) +
          line(180, 65, 365, 65, I, "4 4") + line(180, 65, 180, 155, O, "4 4") +
          right(180, 155) + text(165, 116, "h") + text(245, 178, "a") +
          text(275, 211, "S = a × h (không đổi)") + text(210, 244, "P: chỉ cộng các cạnh ngoài", 12),
        caption: "Lục giác đều có cả cạnh và góc bằng nhau. Hình chữ nhật biến thành bình hành khi nghiêng cạnh bên: hai cặp cạnh đối vẫn song song, đáy a và chiều cao h không đổi nên diện tích không đổi; chu vi có thể thay đổi."
      };
    }
  };

  function reflectionBody(t, card = false) {
    const factor = Math.cos(Math.PI * t);
    const shape = [[210, 55], [150, 55], [105, 105], [145, 170], [210, 170]];
    const ghost = shape.map(([x, y]) => [420 - x, y]);
    return (card ? poly([[65, 35], [355, 35], [355, 190], [65, 190]], "#fff9ed", O) : "") +
      poly(shape, M) + poly(ghost, B) +
      poly(shape.map(([x, y]) => [210 + (x - 210) * factor, y]), "#f7d8ad", O) +
      line(210, 25, 210, 201, I, "5 4") +
      line(150, 105, 270, 105, I, "3 3") + right(210, 105) +
      tick([150, 105], [210, 105]) + tick([210, 105], [270, 105]) +
      dot(150, 105, "A") + dot(270, 105, "A′") +
      dot(210 + (150 - 210) * factor, 105, "A đang gấp", O, 27) +
      text(210, 220, "Trục vuông góc và chia đôi AA′", 14) +
      text(210, 246, card ? "Gấp tấm thiệp: hai họa tiết trùng khít" : "Gấp qua trục: nửa trái trùng nửa phải", 13);
  }
  const reflection = {
    title: "Gấp qua trục đối xứng",
    interactive: "Mức gấp hình qua trục",
    printProgress: 1,
    frame: t => ({
      body: reflectionBody(t),
      caption: t < 1 ? "Gấp hình quanh đường nét đứt. A và A′ cách trục bằng nhau; AA′ vuông góc với trục. Hình màu cam là hình chiếu của phần giấy đang gấp."
        : "Sau khi gấp, toàn bộ nửa trái trùng nửa phải. Phản chiếu toàn bộ hình qua trục giữ nguyên hình: đường nét đứt là trục đối xứng."
    })
  };

  function centerBody(t) {
    const shape = [[110, 75], [250, 75], [310, 165], [170, 165]];
    const a = Math.PI * t;
    const x = 210 - 100 * Math.cos(a) + 45 * Math.sin(a);
    const y = 120 - 100 * Math.sin(a) - 45 * Math.cos(a);
    return poly(shape, B) +
      `<g transform="rotate(${180 * t} 210 120)">${poly(shape, "none", O)}</g>` +
      line(110, 75, 310, 165, I, "4 4") + tick([110, 75], [210, 120]) + tick([210, 120], [310, 165]) +
      dot(110, 75, "A") + dot(310, 165, "A′", G, 22) + dot(210, 120, "O", I, 23) +
      dot(x, y, "A đang quay", O, y < 45 ? 26 : -14) + text(210, 219, `Góc quay: ${Math.round(180 * t)}°`, 15) +
      text(210, 245, "O nằm giữa A, A′ và OA = OA′", 13);
  }
  const central = {
    title: "Quay nửa vòng quanh tâm O",
    interactive: "Góc quay từ 0° đến 180°",
    printProgress: 1,
    frame: t => ({
      body: centerBody(t),
      caption: t < 1 ? "Quay toàn bộ hình bình hành quanh O; A di chuyển trên đường tròn tâm O. Chỉ khi quay đủ 180° mới kiểm tra đối xứng tâm."
        : "Quay 180°: toàn bộ hình trùng với chính nó. O là trung điểm AA′, nên là tâm đối xứng của hình bình hành."
    })
  };
  const symmetryPractice = {
    title: "Phân biệt phản chiếu và quay nửa vòng",
    interactive: "Thực hiện hai phép đối xứng",
    printProgress: 1,
    frame(t) {
      return {
        body: `<g transform="translate(0 35) scale(.5)">${reflectionBody(t)}</g>` +
          `<g transform="translate(210 35) scale(.5)">${centerBody(t)}</g>` +
          text(100, 237, "Trục: gấp / phản chiếu") + text(315, 237, "Tâm: quay 180°"),
        caption: t < 1 ? "Bên trái: gấp quanh đường thẳng. Bên phải: quay quanh điểm O. Quan sát tất cả chi tiết, không chỉ đường bao."
          : "Phản chiếu qua trục và quay 180° quanh tâm là hai phép khác nhau. Mỗi hình ở đây trùng với chính nó sau phép biến đổi tương ứng."
      };
    }
  };
  const symmetryReview = {
    title: "Tam giác đều có trục nhưng không có tâm đối xứng",
    interactive: "Gấp qua trục rồi quay 180°",
    printProgress: 1,
    frame(t) {
      const triangle = [[110, 45], [60, 132], [160, 132]];
      const rotated = [[310, 45], [260, 132], [360, 132]];
      const fold = Math.cos(Math.PI * phase(t, 0, 0.45));
      const turn = 180 * phase(t, 0.5, 1);
      return {
        body: poly(triangle, B) + line(110, 32, 110, 148, I, "4 4") +
          poly([[110, 45], [110 + (60 - 110) * fold, 132], [110, 132]], "#f7d8ad", O) +
          poly(rotated, B) + `<g transform="rotate(${turn} 310 103)">${poly(rotated, "none", O)}</g>` +
          dot(310, 103, "O", I, 20) +
          text(110, 206, "Phản chiếu: trùng hình") + text(310, 206, "Quay 180°: không trùng") +
          text(210, 240, "Tam giác đều: có 3 trục; không có tâm", 14),
        caption: "Tam giác đều trùng với chính nó khi phản chiếu qua đường nối đỉnh và trung điểm cạnh đối diện. Nhưng quay 180° quanh giao điểm ba trục thì không trùng: có trục không nhất thiết có tâm đối xứng."
      };
    }
  };
  const cardSymmetry = {
    title: "Gấp thiệp kiểm tra họa tiết đối xứng",
    interactive: "Gấp tấm thiệp",
    printProgress: 1,
    frame: t => ({
      body: reflectionBody(t, true),
      caption: "Gấp theo đường giữa thiệp: mọi chi tiết tương ứng của hai họa tiết trùng nhau. Đây là đối xứng trục; minh họa chỉ xét họa tiết, không kết luận số miếng phủ phòng từ tỉ số diện tích."
    })
  };
  const construction = {
    title: "Dựng hình bằng cạnh bằng nhau và vuông góc",
    interactive: "Thay độ dài cạnh dựng",
    printProgress: 1,
    frame(t) {
      const s = lerp(62, 96, t), ax = 35, ay = 155;
      const triangle = [[ax, ay], [ax + s, ay], [ax + s / 2, ay - s * Math.sqrt(3) / 2]];
      const square = [[255, 155], [255 + s, 155], [255 + s, 155 - s], [255, 155 - s]];
      return {
        body: `<path d="M${ax + s * Math.cos(Math.PI / 6)} ${ay - s / 2} A${s} ${s} 0 0 0 ${ax} ${ay - s}" fill="none" stroke="${O}" stroke-dasharray="4 4"/><path d="M${ax + s} ${ay - s} A${s} ${s} 0 0 0 ${ax + s - s * Math.cos(Math.PI / 6)} ${ay - s / 2}" fill="none" stroke="${O}" stroke-dasharray="4 4"/>` +
          poly(triangle) + marks(triangle) + dot(ax, ay, "A", G, 22) +
          dot(ax + s, ay, "B", G, 22) + dot(triangle[2][0], triangle[2][1], "C") +
          poly(square, B) + marks(square) + right(255, 155) +
          right(255 + s, 155, 9, -1) + right(255, 155 - s, 9, 1, 1) +
          right(255 + s, 155 - s, 9, -1, 1) + text(305, 180, "4 cạnh = AB ; 4 góc vuông", 11) +
          text(105, 212, "AC = BC = AB") + text(210, 242, "Kéo độ dài: ràng buộc luôn được giữ", 14),
        caption: "C là giao hai cung tròn tâm A và B cùng bán kính AB nên AC = BC = AB. Hình vuông dựng bằng bốn cạnh bằng AB và bốn góc vuông; thay cạnh vẫn giữ đúng tính chất, không chỉ nhìn bằng mắt."
      };
    }
  };

  const collinear = {
    title: "Qua hai điểm phân biệt có đúng một đường thẳng",
    interactive: "Đưa C về đường thẳng AB",
    printProgress: 1,
    frame(t) {
      const cy = lerp(55, 135, t);
      return {
        body: arrow(50, 135, 20, 135) + arrow(50, 135, 395, 135) +
          dot(80, 135, "A") + dot(335, 135, "B") + dot(210, cy, "C", O) +
          line(210, cy, 210, 135, O, "4 4") +
          text(210, 196, t < 1 ? "C không thuộc đường thẳng AB" : "A, C, B cùng thuộc đường thẳng AB", 15) +
          text(210, 232, "Mũi tên: đường thẳng kéo dài vô hạn hai phía", 12),
        caption: t < 1 ? "A và B xác định đường thẳng AB. C ở ngoài đường thẳng, nên ba điểm chưa thẳng hàng."
          : "C đã thuộc đường thẳng AB: A, C, B thẳng hàng. Nét vẽ hữu hạn chỉ biểu diễn một phần đường thẳng kéo dài vô hạn hai phía."
      };
    }
  };
  const oppositeRays = {
    title: "Tia chung gốc: cùng đường thẳng và ngược hướng",
    interactive: "Quay tia OB tới vị trí đối tia OA",
    printProgress: 1,
    frame(t) {
      const angle = lerp(Math.PI / 3, Math.PI, t);
      const end = [210 + 135 * Math.cos(angle), 150 - 135 * Math.sin(angle)];
      const b = [210 + 120 * Math.cos(angle), 150 - 120 * Math.sin(angle)];
      return {
        body: line(25, 150, 395, 150, I, "4 4") +
          arrow(210, 150, 395, 150) + arrow(210, 150, end[0], end[1], O) +
          dot(210, 150, "O", I, 25) + dot(310, 150, "A", G, 25) + dot(b[0], b[1], "B", O, 24) +
          text(210, 215, t < 1 ? "Chung gốc chưa đủ để đối nhau" : "O nằm giữa B và A", 15) +
          text(210, 244, "Mỗi tia chỉ kéo dài vô hạn về một phía", 12),
        caption: t < 1 ? "OA và OB chung gốc O nhưng chưa cùng đường thẳng, nên chưa là hai tia đối nhau."
          : "OA và OB chung gốc, cùng đường thẳng và ngược hướng: hai tia đối nhau. O nằm giữa A và B."
      };
    }
  };
  function segmentBody(t, sameRay = false) {
    const x = lerp(115, 295, t), left = (x - 55) / 50, rightLength = (355 - x) / 50;
    return (sameRay ? arrow(55, 120, 400, 120, I) : line(55, 120, 355, 120, I)) +
      line(55, 126, x, 126, G) + line(x, 126, 355, 126, O) +
      dot(55, 120, sameRay ? "O" : "A", I) + dot(x, 120, sameRay ? "A" : "M", G) + dot(355, 120, "B", I) +
      text((55 + x) / 2, 165, `${sameRay ? "OA" : "AM"} = ${fmt(left)} cm`, 12, G) +
      text((x + 355) / 2, 196, `${sameRay ? "AB" : "MB"} = ${fmt(rightLength)} cm`, 12, O) +
      text(210, 55, `${sameRay ? "OB" : "AB"} = 6 cm`, 15) +
      text(210, 234, sameRay ? "0 &lt; OA &lt; OB ; AB = OB − OA" : "M nằm giữa: AM + MB = AB = 6 cm", 14);
  }
  const segment = {
    title: "Chia đoạn thẳng: tổng hai phần không đổi",
    interactive: "Vị trí M nằm giữa A và B",
    printProgress: 0.75,
    frame: t => ({
      body: segmentBody(t),
      caption: "M chuyển động nhưng luôn nằm giữa A và B. Đoạn AB gồm A, B và mọi điểm nằm giữa; AM + MB luôn bằng AB = 6 cm. Hai đầu mút phân biệt nên AB có độ dài dương."
    })
  };
  const rayReview = {
    title: "Hai điểm trên cùng tia: lấy hiệu khoảng cách",
    interactive: "Vị trí A giữa O và B",
    printProgress: 1,
    frame: t => ({
      body: segmentBody(t, true),
      caption: "A, B cùng trên tia gốc O và 0 < OA < OB, nên A nằm giữa O, B và AB = OB − OA. A không là trung điểm nếu OA khác AB; nằm giữa chưa đủ."
    })
  };

  function angleBody(degrees, measure = false, varyingLength = false) {
    const a = degrees * Math.PI / 180, ox = 210, oy = 185, r = 48;
    const len = varyingLength ? lerp(90, 155, degrees / 180) : 150;
    const ex = ox + len * Math.cos(a), ey = oy - len * Math.sin(a);
    const sx = ox + r * Math.cos(a), sy = oy - r * Math.sin(a);
    let ruler = "";
    if (measure) {
      ruler = `<path d="M80 185 A130 130 0 0 1 340 185" fill="none" stroke="#829ebe" stroke-width="2"/>`;
      for (let d = 0; d <= 180; d += 10) {
        const rad = d * Math.PI / 180;
        ruler += line(ox + 120 * Math.cos(rad), oy - 120 * Math.sin(rad),
          ox + 130 * Math.cos(rad), oy - 130 * Math.sin(rad), "#829ebe");
        if (d % 30 === 0) ruler += text(ox + 108 * Math.cos(rad), oy - 108 * Math.sin(rad) + 4, `${d}°`, 10);
      }
    }
    return ruler + arrow(ox, oy, 380, oy) + arrow(ox, oy, ex, ey, O) +
      `<path d="M${ox + r} ${oy} A${r} ${r} 0 0 0 ${sx} ${sy}" fill="none" stroke="${O}" stroke-width="3"/>` +
      dot(ox, oy, "O", I, 25) + dot(350, oy, "A", G, 25) +
      dot(ox + len * 0.78 * Math.cos(a), oy - len * 0.78 * Math.sin(a), "B", O, -12) +
      (degrees === 90 ? right(ox, oy, 14) : "") +
      text(210, 239, `${Math.round(degrees)}°${degrees === 180 ? " — góc bẹt" : degrees === 90 ? " — góc vuông" : degrees < 90 ? " — góc nhọn" : " — góc tù"}`, 15);
  }
  const angle = {
    title: "Góc là hai tia chung gốc",
    interactive: "Độ mở giữa hai cạnh góc",
    printProgress: 1,
    frame: t => ({
      body: angleBody(lerp(30, 180, t)),
      caption: t < 1 ? "OA và OB là hai cạnh chung gốc O: O là đỉnh góc AOB. Quay cạnh OB làm thay đổi độ mở."
        : "Hai cạnh OA, OB trở thành hai tia đối nhau: góc AOB là góc bẹt, số đo 180°. Trong tên AOB, O ở giữa là đỉnh."
    })
  };
  const measureAngle = {
    title: "Đọc độ mở trên thước đo góc",
    interactive: "Số đo góc từ 30° đến 180°",
    printProgress: 0.4,
    frame(t) {
      const degrees = lerp(30, 180, t);
      return {
        body: angleBody(degrees, true),
        caption: `Đặt tâm thước tại O và vạch 0° theo OA; đọc OB: ${fmt(degrees)}°. Góc nhọn: 0° đến dưới 90°; vuông: 90°; tù: trên 90° đến dưới 180°; bẹt: 180°.`
      };
    }
  };
  const angleReview = {
    title: "Độ dài nét vẽ không quyết định độ lớn góc",
    interactive: "Đổi độ dài nét vẽ hai cạnh",
    printProgress: 1,
    frame(t) {
      const len = lerp(80, 160, t), a = Math.PI / 3;
      return {
        body: angleBody(60, true) +
          line(210, 185, 210 + len * Math.cos(a), 185 - len * Math.sin(a), "#526f96") +
          line(210, 188, 210 + len, 188, "#526f96") +
          text(210, 27, "Nét xanh lam thay độ dài; góc vẫn 60°", 13),
        caption: "Hai nét xanh lam dài ra nhưng vẫn theo hai tia OA, OB nên số đo giữ 60°. Trong phạm vi 0° đến 180°, so sánh góc bằng độ mở, không bằng độ dài nét vẽ."
      };
    }
  };
  const oppositeEnd = {
    title: "Tia đối nhau, tổng độ dài và điều kiện trung điểm",
    interactive: "Đưa O tới vị trí cách đều A và B",
    printProgress: 1,
    frame(t) {
      const x = lerp(145, 210, t);
      return {
        body: arrow(x, 120, 25, 120) + arrow(x, 120, 395, 120, O) +
          dot(65, 120, "A", G, 23) + dot(355, 120, "B", O, 23) + dot(x, 120, "O", I, -17) +
          text((65 + x) / 2, 177, `AO = ${fmt((x - 65) / 29)}`, 12) +
          text((x + 355) / 2, 177, `OB = ${fmt((355 - x) / 29)}`, 12) +
          text(210, 52, "Góc AOB = 180° ; AB = 10 cm", 15) +
          text(210, 226, t < 1 ? "O nằm giữa nhưng AO ≠ OB" : "O nằm giữa và AO = OB = 5 cm", 14),
        caption: t < 1 ? "A, B nằm trên hai tia đối nhau gốc O nên O nằm giữa, góc AOB bẹt và AB = AO + OB. O chưa là trung điểm vì AO khác OB."
          : "Ngoài nằm giữa, O còn cách đều A và B: AO = OB = 5 cm. Đủ hai điều kiện nên O là trung điểm AB."
      };
    }
  };
  const geogebra = {
    title: "Kéo đầu mút: trung điểm dựng đúng luôn cập nhật",
    interactive: "Kéo đầu mút B",
    printProgress: 1,
    frame(t) {
      const ax = 70, ay = 175, bx = lerp(285, 345, t), by = lerp(105, 65, t);
      const mx = (ax + bx) / 2, my = (ay + by) / 2;
      const degrees = Math.atan2(ay - by, bx - ax) * 180 / Math.PI;
      return {
        body: line(ax, ay, bx, by) + tick([ax, ay], [mx, my]) + tick([mx, my], [bx, by]) +
          dot(ax, ay, "A", G, 22) + dot(bx, by, "B", O) + dot(mx, my, "M", I, -15) +
          arrow(ax, ay, 385, ay, I) + text(385, ay + 23, "C") +
          `<path d="M110 175 A40 40 0 0 0 ${ax + 40 * Math.cos(degrees * Math.PI / 180)} ${ay - 40 * Math.sin(degrees * Math.PI / 180)}" fill="none" stroke="${O}" stroke-width="2"/>` +
          text(210, 211, `Góc BAC ≈ ${fmt(degrees)}° ; đỉnh là A`, 14) +
          text(210, 241, "M = (A + B)/2 ; AM = MB", 14),
        caption: "Kéo B làm đoạn AB và góc BAC thay đổi. M được tính từ hai đầu mút nên luôn nằm giữa và AM = MB. Góc BAC có đỉnh A vì A là chữ ở giữa; đây là mô phỏng ràng buộc, không cần mở GeoGebra."
      };
    }
  };
  const yearGeometry = {
    title: "Ôn cuối năm — riêng phần hình học",
    interactive: "Đưa M tới trung điểm cạnh AB",
    printProgress: 1,
    frame(t) {
      const mx = lerp(125, 210, t);
      return {
        body: poly([[60, 60], [360, 60], [360, 180], [60, 180]]) +
          right(60, 180) + right(360, 180, 9, -1) +
          dot(60, 60, "A") + dot(360, 60, "B") + dot(mx, 60, "M", O) +
          line(60, 67, mx, 67, O) + text(210, 154, "S = 12 × 8 = 96 m²", 15) +
          text(210, 207, "P = 2 × (12 + 8) = 40 m", 15) +
          text(210, 239, t < 1 ? `AM = ${fmt((mx - 60) / 25)} m ; M chưa là trung điểm` : "M nằm giữa ; AM = MB = 6 m", 13) +
          text(210, 91, "AB = 12 m") + text(385, 128, "8 m", 12),
        caption: t < 1 ? "Minh họa riêng phần hình học của bài hỗn hợp: sân chữ nhật 12 m × 8 m; M nằm trên cạnh AB nhưng chưa cách đều hai đầu mút. Các phần tỉ lệ và xác suất không được minh họa ở đây."
          : "M nằm giữa A, B và AM = MB = 6 m nên là trung điểm. Chu vi sân là 40 m, diện tích 96 m². Đây chỉ là phần hình học, không thay thế phần tỉ lệ và xác suất của bài ôn cuối năm."
      };
    }
  };

  window.GeometryDefinitions.register(6, {
    "v1-b18": regular,
    "v1-b19": quadrilaterals,
    "v1-b20": areas,
    "v1-c4-practice1": compositeArea,
    "v1-c4-review": chapter4Review,
    "v1-b21": reflection,
    "v1-b22": central,
    "v1-c5-practice1": symmetryPractice,
    "v1-c5-review": symmetryReview,
    "v1-activity1": cardSymmetry,
    "v1-activity2": construction,
    "v2-b32": collinear,
    "v2-b33": oppositeRays,
    "v2-b34": segment,
    "v2-c8-review1": rayReview,
    "v2-b36": angle,
    "v2-b37": measureAngle,
    "v2-c8-review2": angleReview,
    "v2-c8-end": oppositeEnd,
    "v2-activity-geogebra": geogebra,
    "v2-year-review": yearGeometry
  });
})();
