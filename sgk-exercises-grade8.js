(function () {
  'use strict';
  const bank = {
    'g8-v1-b1': {
      multipleChoice: [
        { question: 'Thu gọn A = (−2)x²y · (1/2)xy trong bài 1.3a được đơn thức nào?', options: ['−x³y²', '−x²y³', 'x³y²', '−2x³y²'], answer: 0, explanation: 'Hệ số là (−2)·(1/2) = −1; cộng số mũ của từng biến được −x³y².', source: { exercise: '1.3a', page: 10 } },
        { question: 'Trong các đơn thức 3x³y²; −0,2x²y³; 7x³y²; −4y; (3/4)x²y³; y√2 của bài 1.4, đơn thức nào đồng dạng với −4y?', options: ['3x³y²', '−0,2x²y³', 'y√2', '7x³y²'], answer: 2, explanation: '−4y và y√2 có cùng phần biến y.', source: { exercise: '1.4', page: 10 } },
      ],
      trueFalse: [
        { statement: 'Với B = xyz(−0,5)y²z của bài 1.3b, đơn thức thu gọn là −0,5xy³z².', answer: true, explanation: 'Nhân phần biến: xyz·y²z = xy³z².', source: { exercise: '1.3b', page: 10 } },
        { statement: 'Tổng 2x²y³ − (3/5)x²y³ − 14x²y³ + (8/5)x²y³ trong bài 1.6 bằng −12x²y³.', answer: false, explanation: 'Tổng hệ số là 2 − 3/5 − 14 + 8/5 = −11, nên tổng là −11x²y³.', source: { exercise: '1.6', page: 10 } },
      ],
      shortAnswer: [
        { question: 'Tính A = (−2)x²y · (1/2)xy tại x = −2, y = 1/2 trong bài 1.3a.', accepted: ['2'], explanation: 'A = −x³y² = −(−2)³·(1/2)² = 2.', source: { exercise: '1.3a', page: 10 } },
        { question: 'Tính S = (1/2)x²y⁵ − (5/2)x²y⁵ tại x = −2, y = 1 trong bài 1.5.', accepted: ['-8', '−8'], explanation: 'S = −2x²y⁵ = −2·4·1 = −8.', source: { exercise: '1.5', page: 10 } },
      ],
    },
    'g8-v1-b2': {
      multipleChoice: [
        { question: 'Trong đa thức x²y − 3xy + 5x²y² + 0,5x − 4 của bài 1.9a, hạng tử 5x²y² có bậc bao nhiêu?', options: ['2', '4', '5', '3'], answer: 1, explanation: 'Bậc của 5x²y² là 2 + 2 = 4.', source: { exercise: '1.9a', page: 14 } },
        { question: 'Thu gọn 0,6x³ + x²z − 2,7xy² + 0,4x³ + 1,7xy² trong bài 1.10b được gì?', options: ['x³ + x²z + xy²', 'x³ − x²z − xy²', 'x³ + x²z − 4,4xy²', 'x³ + x²z − xy²'], answer: 3, explanation: '0,6 + 0,4 = 1 và −2,7 + 1,7 = −1.', source: { exercise: '1.10b', page: 14 } },
      ],
      trueFalse: [
        { statement: 'Biểu thức x/√5 trong bài 1.8 là một đa thức.', answer: true, explanation: 'x/√5 = (1/√5)x là một đơn thức, nên cũng là đa thức.', source: { exercise: '1.8', page: 14 } },
        { statement: 'Đa thức 5x²y + 8xy − 2x² − 5x²y + x² trong bài 1.11b có bậc 3 sau khi thu gọn.', answer: false, explanation: 'Thu gọn được 8xy − x², có bậc 2.', source: { exercise: '1.11b', page: 14 } },
      ],
      shortAnswer: [
        { question: 'Tìm bậc của đa thức x⁴ − 3x²y² + 3xy² − x⁴ + 1 sau khi thu gọn (bài 1.11a).', accepted: ['4'], explanation: 'Hai hạng tử x⁴ triệt tiêu; −3x²y² + 3xy² + 1 có bậc 4.', source: { exercise: '1.11a', page: 14 } },
        { question: 'Tính M = (1/3)x²y + xy² − xy + (1/2)xy² − 5xy − (1/3)x²y tại x = 0,5, y = 1 (bài 1.12).', accepted: ['-2,25', '-2.25', '−2,25', '-9/4'], explanation: 'M = (3/2)xy² − 6xy = 3/4 − 3 = −9/4.', source: { exercise: '1.12', page: 14 } },
      ],
    },
    'g8-v1-b3': {
      multipleChoice: [
        { question: 'Cho P = x²y + x³ − xy² + 3 và Q = x³ + xy² − xy − 6 (bài 1.14). Tính P + Q.', options: ['x²y + 2x³ − xy − 3', 'x²y + 2x³ + xy + 9', 'x²y − 2xy² + xy + 9', 'x²y + 2x³ − 2xy² − 3'], answer: 0, explanation: 'Cộng các hạng tử đồng dạng: −xy² + xy² = 0 và 3 − 6 = −3.', source: { exercise: '1.14', page: 16 } },
        { question: 'Tìm M biết M − 5x² + xyz = xy + 2x² − 3xyz + 5 (bài 1.16).', options: ['xy − 3x² − 2xyz + 5', 'xy + 7x² − 2xyz + 5', 'xy + 7x² − 4xyz + 5', 'xy + 7x² + 4xyz + 5'], answer: 2, explanation: 'Cộng 5x² và trừ xyz ở hai vế: M = xy + 7x² − 4xyz + 5.', source: { exercise: '1.16', page: 16 } },
      ],
      trueFalse: [
        { statement: 'Biểu thức (x − y) + (y − z) + (z − x) của bài 1.15a bằng 0 với mọi x, y, z.', answer: true, explanation: 'Mỗi biến xuất hiện với hai hệ số đối nhau nên tất cả triệt tiêu.', source: { exercise: '1.15a', page: 16 } },
        { statement: 'Với P = x²y + x³ − xy² + 3 và Q = x³ + xy² − xy − 6 (bài 1.14), P − Q = x²y + xy + 9.', answer: false, explanation: 'P − Q = x²y − 2xy² + xy + 9; không được bỏ hạng tử −2xy².', source: { exercise: '1.14', page: 16 } },
      ],
      shortAnswer: [
        { question: 'Cho A = 2x²y + 3xyz − 2x + 5 và B = 3xyz − 2x²y + x − 4. Tính A tại x = 0,5, y = −2, z = 1 (bài 1.17b).', accepted: ['0'], explanation: 'A = 2·0,25·(−2) + 3·0,5·(−2) − 1 + 5 = 0.', source: { exercise: '1.17b', page: 16 } },
        { question: 'Cho A = 2x²y + 3xyz − 2x + 5 và B = 3xyz − 2x²y + x − 4. Tính A + B tại x = 0,5, y = −2, z = 1 (bài 1.17b).', accepted: ['-5,5', '-5.5', '−5,5', '-11/2'], explanation: 'A + B = 6xyz − x + 1 = −6 − 0,5 + 1 = −5,5.', source: { exercise: '1.17b', page: 16 } },
      ],
    },
    'g8-v1-b4': {
      multipleChoice: [
        { question: 'Tính tích hai đơn thức 5x²y và 2xy² (bài 1.24a).', options: ['7x³y³', '10x²y²', '10x³y²', '10x³y³'], answer: 3, explanation: '5·2 = 10, x²·x = x³ và y·y² = y³.', source: { exercise: '1.24a', page: 21 } },
        { question: 'Rút gọn x(x² − y) − x²(x + y) + xy(x − 1) trong bài 1.26.', options: ['2xy', '−2xy', '−2x²y', '0'], answer: 1, explanation: 'Khai triển được x³ − xy − x³ − x²y + x²y − xy = −2xy.', source: { exercise: '1.26', page: 21 } },
      ],
      trueFalse: [
        { statement: 'Tích (3/4)xy và 8x³y² trong bài 1.24b bằng 6x⁴y³.', answer: true, explanation: '(3/4)·8 = 6; cộng số mũ của x và y.', source: { exercise: '1.24b', page: 21 } },
        { statement: 'Trong bài 1.25a, (−0,5)xy²(2xy − x² + 4y) có hạng tử chứa x³y² với hệ số −0,5.', answer: false, explanation: '(−0,5)xy²·(−x²) = 0,5x³y², nên hệ số là 0,5.', source: { exercise: '1.25a', page: 21 } },
      ],
      shortAnswer: [
        { question: 'Rút gọn biểu thức (x − 5)(2x + 3) − 2x(x − 3) + x + 7 của bài 1.28. Giá trị không phụ thuộc x đó là bao nhiêu?', accepted: ['-8', '−8'], explanation: 'Biểu thức bằng 2x² − 7x − 15 − 2x² + 6x + x + 7 = −8.', source: { exercise: '1.28', page: 21 } },
        { question: 'Trong tích (x² − xy + 1)(xy + 3) của bài 1.27a, hệ số của hạng tử xy sau khi thu gọn là bao nhiêu?', accepted: ['-2', '−2'], explanation: 'Hai hạng tử đồng dạng là −3xy và xy, có tổng −2xy.', source: { exercise: '1.27a', page: 21 } },
      ],
    },
    'g8-v1-b5': {
      multipleChoice: [
        { question: 'Tìm M biết (7/3)x³y² : M = 7xy² (bài 1.30a).', options: ['3x²', 'x²/3', 'x²', 'x/3'], answer: 1, explanation: 'M = [(7/3)x³y²] : (7xy²) = x²/3.', source: { exercise: '1.30a', page: 24 } },
        { question: 'Cho A = 9xy⁴ − 12x²y³ + 6x³y² và B = −3xy² (bài 1.31b). Tính A : B.', options: ['−3y² + 4xy − 2x²', '3y² − 4xy + 2x²', '−3y² − 4xy − 2x²', '−3y² + 4xy + 2x²'], answer: 0, explanation: 'Chia từng hạng tử cho −3xy² được −3y², 4xy, −2x².', source: { exercise: '1.31b', page: 24 } },
      ],
      trueFalse: [
        { statement: 'Đa thức A = 9xy⁴ − 12x²y³ + 6x³y² trong bài 1.31a chia hết cho 3x²y.', answer: false, explanation: 'Hạng tử 9xy⁴ có số mũ của x là 1, nhỏ hơn 2, nên không chia hết cho 3x²y.', source: { exercise: '1.31a', page: 24 } },
        { statement: 'Đơn thức N thỏa mãn N : 0,5xy²z = −xy trong bài 1.30b là −0,5x²y³z.', answer: true, explanation: 'N = (−xy)·0,5xy²z = −0,5x²y³z.', source: { exercise: '1.30b', page: 24 } },
      ],
      shortAnswer: [
        { question: 'Trong thương (7y⁵z² − 14y⁴z³ + 2,1y³z⁴) : (−7y³z²) của bài 1.32, hệ số của y² là bao nhiêu?', accepted: ['-1', '−1'], explanation: '7y⁵z² : (−7y³z²) = −y².', source: { exercise: '1.32', page: 24 } },
        { question: 'Trong thương (7y⁵z² − 14y⁴z³ + 2,1y³z⁴) : (−7y³z²) của bài 1.32, hệ số của z² là bao nhiêu?', accepted: ['-0,3', '-0.3', '−0,3', '-3/10'], explanation: '2,1y³z⁴ : (−7y³z²) = −0,3z².', source: { exercise: '1.32', page: 24 } },
      ],
    },
    'g8-v1-b6': {
      multipleChoice: [
        { question: 'Điền biểu thức vào chỗ trống: (x − 3y)(x + 3y) = x² − ... (bài 2.2a).', options: ['3y²', '6y²', '9y²', '9y'], answer: 2, explanation: 'Hiệu hai bình phương là x² − (3y)² = x² − 9y².', source: { exercise: '2.2a', page: 33 } },
        { question: 'Viết 16a² − 16ab + 4b² dưới dạng bình phương (bài 2.4b).', options: ['(4a − 2b)²', '(4a − b)²', '(4a + 2b)²', '(2a − 4b)²'], answer: 0, explanation: '16a² − 16ab + 4b² = (4a)² − 2·4a·2b + (2b)².', source: { exercise: '2.4b', page: 33 } },
      ],
      trueFalse: [
        { statement: 'Trong bài 2.5a, (x − 3y)² − (x + 3y)² = −12xy.', answer: true, explanation: 'Khai triển và trừ: x² − 6xy + 9y² − x² − 6xy − 9y² = −12xy.', source: { exercise: '2.5a', page: 33 } },
        { statement: 'Trong bài 2.5b, (3x + 4y)² + (4x − 3y)² = 25x² − 25y².', answer: false, explanation: 'Hai hạng tử 24xy triệt tiêu; tổng là 25x² + 25y².', source: { exercise: '2.5b', page: 33 } },
      ],
      shortAnswer: [
        { question: 'Tính nhanh 54 · 66 trong bài 2.3a.', accepted: ['3564'], explanation: '(60 − 6)(60 + 6) = 3600 − 36 = 3564.', source: { exercise: '2.3a', page: 33 } },
        { question: 'Tính nhanh 203² trong bài 2.3b.', accepted: ['41209'], explanation: '(200 + 3)² = 40000 + 1200 + 9 = 41209.', source: { exercise: '2.3b', page: 33 } },
      ],
    },
    'g8-v1-b7': {
      multipleChoice: [
        { question: 'Viết 27 + 54x + 36x² + 8x³ dưới dạng lập phương (bài 2.8a).', options: ['(3 + x)³', '(3 + 2x)³', '(3 − 2x)³', '(2 + 3x)³'], answer: 1, explanation: 'Các hạng tử lần lượt là 3³, 3·3²·2x, 3·3·(2x)² và (2x)³.', source: { exercise: '2.8a', page: 36 } },
        { question: 'Rút gọn (x − 2y)³ + (x + 2y)³ trong bài 2.10a.', options: ['2x³ + 8y³', '2x³ + 12xy²', '2x³ − 24xy²', '2x³ + 24xy²'], answer: 3, explanation: 'Các hạng tử chứa x²y và y³ triệt tiêu; tổng còn 2x³ + 24xy².', source: { exercise: '2.10a', page: 36 } },
      ],
      trueFalse: [
        { statement: 'Trong bài 2.8b, 64x³ − 144x²y + 108xy² − 27y³ = (4x − 3y)³.', answer: true, explanation: 'Áp dụng lập phương của hiệu với A = 4x, B = 3y.', source: { exercise: '2.8b', page: 36 } },
        { statement: 'Khai triển (x² + 2y)³ trong bài 2.7a được x⁶ + 6x²y + 12x²y² + 8y³.', answer: false, explanation: 'Hạng tử thứ hai phải là 3(x²)²·2y = 6x⁴y, không phải 6x²y.', source: { exercise: '2.7a', page: 36 } },
      ],
      shortAnswer: [
        { question: 'Tính x³ + 9x² + 27x + 27 tại x = 7 (bài 2.9a).', accepted: ['1000'], explanation: 'Biểu thức bằng (x + 3)³; thay x = 7 được 10³ = 1000.', source: { exercise: '2.9a', page: 36 } },
        { question: 'Tính 27 − 54x + 36x² − 8x³ tại x = 6,5 (bài 2.9b).', accepted: ['-1000', '−1000'], explanation: 'Biểu thức bằng (3 − 2x)³ = (3 − 13)³ = −1000.', source: { exercise: '2.9b', page: 36 } },
      ],
    },
    'g8-v1-b8': {
      multipleChoice: [
        { question: 'Viết (x + 4)(x² − 4x + 16) dưới dạng tổng hai lập phương (bài 2.12a).', options: ['x³ + 16', 'x³ − 64', 'x³ + 64', 'x³ + 4'], answer: 2, explanation: '(x + 4)(x² − 4x + 4²) = x³ + 4³.', source: { exercise: '2.12a', page: 39 } },
        { question: 'Phân tích 27x³ + y³ thành nhân tử (bài 2.14a).', options: ['(3x + y)(9x² − 3xy + y²)', '(3x − y)(9x² + 3xy + y²)', '(3x + y)(9x² + 3xy + y²)', '(3x + y)(3x² − 3xy + y²)'], answer: 0, explanation: 'Dùng tổng hai lập phương với A = 3x, B = y.', source: { exercise: '2.14a', page: 39 } },
      ],
      trueFalse: [
        { statement: 'Trong bài 2.12b, (4x² + 2xy + y²)(2x − y) = 8x³ − y³.', answer: true, explanation: 'Đây là hiệu hai lập phương (2x)³ − y³.', source: { exercise: '2.12b', page: 39 } },
        { statement: 'Trong bài 2.14b, x³ − 8y³ = (x − 2y)(x² − 2xy + 4y²).', answer: false, explanation: 'Nhân tử thứ hai phải là x² + 2xy + 4y².', source: { exercise: '2.14b', page: 39 } },
      ],
      shortAnswer: [
        { question: 'Trong x³ + 512 = (x + 8)(x² − ... + 64) của bài 2.13a, biểu thức cần điền là gì?', accepted: ['8x', '8*x', '8·x'], explanation: '512 = 8³; hạng tử ở giữa nhân tử thứ hai là −8x.', source: { exercise: '2.13a', page: 39 } },
        { question: 'Rút gọn (x − 2y)(x² + 2xy + 4y²) + (x + 2y)(x² − 2xy + 4y²) (bài 2.15).', accepted: ['2x³', '2x^3', '2*x^3'], explanation: 'Hai tích là x³ − 8y³ và x³ + 8y³; tổng là 2x³.', source: { exercise: '2.15', page: 39 } },
      ],
    },
    'g8-v1-b9': {
      multipleChoice: [
        { question: 'Phân tích 6a²b − 18ab thành nhân tử (bài 2.22b).', options: ['6ab(a + 3)', '6a(a − 3b)', '6ab(a − 18)', '6ab(a − 3)'], answer: 3, explanation: 'Đặt nhân tử chung 6ab: 6a²b − 18ab = 6ab(a − 3).', source: { exercise: '2.22b', page: 44 } },
        { question: 'Phân tích x² − 9 + xy + 3y thành nhân tử (bài 2.23a).', options: ['(x − 3)(x + 3 + y)', '(x + 3)(x − 3 + y)', '(x + y)(x − 3)', '(x + 3)(x + 3 + y)'], answer: 1, explanation: 'x² − 9 + y(x + 3) = (x + 3)(x − 3 + y).', source: { exercise: '2.23a', page: 44 } },
      ],
      trueFalse: [
        { statement: 'Trong bài 2.24a, phương trình x² − 4x = 0 có các nghiệm x = 0 và x = 4.', answer: true, explanation: 'x² − 4x = x(x − 4), nên một trong hai nhân tử phải bằng 0.', source: { exercise: '2.24a', page: 44 } },
        { statement: 'Trong bài 2.24b, phương trình 2x³ − 2x = 0 chỉ có hai nghiệm x = −1 và x = 1.', answer: false, explanation: '2x³ − 2x = 2x(x − 1)(x + 1); còn có nghiệm x = 0.', source: { exercise: '2.24b', page: 44 } },
      ],
      shortAnswer: [
        { question: 'Bài 2.25: khu vườn là hình vuông có cạnh ngoài x mét; đường đi rộng đều y mét nằm phía trong sát cả bốn cạnh, nên phần còn lại có cạnh x − 2y. Khi x = 102, y = 2, cạnh phần còn lại dài bao nhiêu mét?', accepted: ['98', '98 m', '98m'], explanation: 'Cạnh phần còn lại là 102 − 2·2 = 98 m.', source: { exercise: '2.25b', page: 44 } },
        { question: 'Bài 2.25: khu vườn hình vuông cạnh ngoài 102 m có đường đi rộng đều 2 m nằm phía trong sát cả bốn cạnh. Tính diện tích đường đi, đơn vị m².', accepted: ['800', '800 m²', '800m²', '800 m2'], explanation: 'S = 102² − (102 − 4)² = (102 − 98)(102 + 98) = 800 m².', source: { exercise: '2.25b', page: 44 } },
      ],
    },
    'g8-v1-b10': {
      multipleChoice: [
        { question: 'Bài 3.1, Hình 3.8a: tứ giác ABCD có ba góc A, B, D đều bằng 90°. Góc C bằng bao nhiêu?', options: ['60°', '90°', '120°', '180°'], answer: 1, explanation: 'Tổng bốn góc là 360°; C = 360° − 3·90° = 90°.', source: { exercise: '3.1', page: 51 } },
        { question: 'Bài 3.2: tứ giác GHEF có góc G = 50°, F = 60° và H = E + 10°. Tính góc E.', options: ['130°', '125°', '110°', '120°'], answer: 3, explanation: 'H + E = 360° − 50° − 60° = 250°; 2E + 10° = 250°, nên E = 120°.', source: { exercise: '3.2', page: 51 } },
      ],
      trueFalse: [
        { statement: 'Bài 3.3a: tứ giác ABCD có AB = AD và CB = CD. Khi đó AC là đường trung trực của BD.', answer: true, explanation: 'A và C đều cách đều B, D nên cùng thuộc đường trung trực của BD; do A khác C, đường thẳng đó là AC.', source: { exercise: '3.3a', page: 51 } },
        { statement: 'Bài 3.1, Hình 3.8b: tứ giác R V U S có góc V = 90°; tia Ux đối tia US và góc VUx = 60°; tia Sy đối tia SR và góc USy = 110°. Khi đó góc R bằng 70°.', answer: false, explanation: 'Góc U = 120°, S = 70°; R = 360° − 90° − 120° − 70° = 80°.', source: { exercise: '3.1', page: 51 } },
      ],
      shortAnswer: [
        { question: 'Bài 3.3b: tứ giác ABCD có AB = AD, CB = CD, góc A = 100° và C = 60°. Tính góc B theo độ.', accepted: ['100', '100°'], explanation: 'Hai tam giác ABC và ADC bằng nhau theo c.c.c., nên B = D; B = (360° − 100° − 60°)/2 = 100°.', source: { exercise: '3.3b', page: 51 } },
        { question: 'Bài 3.1, Hình 3.8b: tứ giác R V U S có góc V = 90°; tia Ux đối tia US và góc VUx = 60°; tia Sy đối tia SR và góc USy = 110°. Tính góc trong S theo độ.', accepted: ['70', '70°'], explanation: 'Góc RSU và USy kề bù, nên góc S = 180° − 110° = 70°.', source: { exercise: '3.1', page: 51 } },
      ],
    },
    'g8-v1-b11': {
      multipleChoice: [
        { question: 'Bài 3.4: hình thang ABCD có AB ∥ CD, góc A = 120°, góc C = 80°. Tính góc B.', options: ['120°', '90°', '100°', '60°'], answer: 2, explanation: 'B + C = 180° vì AB ∥ CD, nên B = 100°.', source: { exercise: '3.4', page: 55 } },
        { question: 'Bài 3.6: hình thang cân ABCD có AB ∥ CD, đáy lớn CD = 4 cm, cạnh bên dài 2 cm và đường chéo dài 3 cm. Độ dài AC là bao nhiêu?', options: ['2 cm', '4 cm', '6 cm', '3 cm'], answer: 3, explanation: 'Hai đường chéo hình thang cân bằng nhau; AC = BD = 3 cm.', source: { exercise: '3.6', page: 55 } },
      ],
      trueFalse: [
        { statement: 'Bài 3.4: hình thang ABCD có AB ∥ CD, góc A = 120°, C = 80°. Hình thang này là hình thang cân.', answer: false, explanation: 'B = 100° khác A = 120°, nên hai góc kề đáy AB không bằng nhau.', source: { exercise: '3.4', page: 55 } },
        { statement: 'Bài 3.7: hình thang cân ABCD có AB ∥ CD; hai tia phân giác các góc A, B cắt nhau tại E trên đáy CD. Khi đó EC = ED.', answer: true, explanation: 'Góc EAB = EBA nên EA = EB. Các tam giác ADE và BCE bằng nhau theo c.g.c. vì AD = BC, EA = EB và góc DAE = CBE; suy ra ED = EC.', source: { exercise: '3.7', page: 55 } },
      ],
      shortAnswer: [
        { question: 'Bài 3.4: hình thang ABCD có AB ∥ CD, góc A = 120°, C = 80°. Tính góc D theo độ.', accepted: ['60', '60°'], explanation: 'A + D = 180°, nên D = 60°.', source: { exercise: '3.4', page: 55 } },
        { question: 'Bài 3.6: hình thang cân ABCD có AB ∥ CD, đáy lớn CD = 4 cm, cạnh bên dài 2 cm và đường chéo dài 3 cm. Tính đáy AB theo cm.', accepted: ['1,25', '1.25', '5/4', '1,25 cm', '1.25 cm'], explanation: 'Đặt AB = a, chiều cao h. Hình thang cân cho 2² = h² + ((4 − a)/2)² và 3² = h² + ((4 + a)/2)². Trừ hai đẳng thức: 5 = 4a, nên a = 1,25 cm.', source: { exercise: '3.6', page: 55 } },
      ],
    },
    'g8-v1-b12': {
      multipleChoice: [
        { question: 'Bài 3.14: hình bình hành ABCD có góc A = 100°. Tính góc B.', options: ['80°', '100°', '90°', '180°'], answer: 0, explanation: 'Hai góc kề nhau trong hình bình hành bù nhau: B = 180° − 100° = 80°.', source: { exercise: '3.14', page: 61 } },
        { question: 'Bài 3.16, Hình 3.36b: tứ giác ABCD có góc A = 75°, C = 75°, D = 90°. Khẳng định nào đúng?', options: ['ABCD là hình chữ nhật', 'Góc B = 90°', 'ABCD không là hình bình hành', 'ABCD là hình bình hành'], answer: 2, explanation: 'B = 360° − 75° − 75° − 90° = 120°, khác D = 90°; hai góc đối không bằng nhau.', source: { exercise: '3.16', page: 61 } },
      ],
      trueFalse: [
        { statement: 'Bài 3.15: cho hình bình hành ABCD; E, F lần lượt là trung điểm AB, CD. Khi đó BF = DE.', answer: true, explanation: 'BE = DF và BE ∥ DF, nên BEDF là hình bình hành; hai cạnh đối BF, DE bằng nhau.', source: { exercise: '3.15', page: 61 } },
        { statement: 'Bài 3.16, Hình 3.36b: tứ giác ABCD có góc A = C = 75°, D = 90° thì AB ∥ CD.', answer: false, explanation: 'Nếu AB ∥ CD thì A + D = 180°, nhưng 75° + 90° = 165°.', source: { exercise: '3.16', page: 61 } },
      ],
      shortAnswer: [
        { question: 'Bài 3.14: hình bình hành ABCD có góc A = 100°. Tính góc C theo độ.', accepted: ['100', '100°'], explanation: 'Hai góc đối trong hình bình hành bằng nhau nên C = A = 100°.', source: { exercise: '3.14', page: 61 } },
        { question: 'Bài 3.14: hình bình hành ABCD có góc A = 100°. Tính góc D theo độ.', accepted: ['80', '80°'], explanation: 'A + D = 180°, nên D = 80°.', source: { exercise: '3.14', page: 61 } },
      ],
    },
    'g8-v1-b13': {
      multipleChoice: [
        { question: 'Bài 3.28a: tam giác ABC vuông cân tại A; M nằm giữa B và C. N, P lần lượt là hình chiếu vuông góc của M trên AB, AC. Khẳng định nào luôn đúng về MPAN?', options: ['Là hình vuông', 'Là hình chữ nhật', 'Có góc A bằng 45°', 'Có hai đường chéo vuông góc'], answer: 1, explanation: 'Góc tại N, P đều vuông do phép chiếu; góc tại A vuông do AB ⟂ AC. Tứ giác có ba góc vuông là hình chữ nhật.', source: { exercise: '3.28a', page: 66 } },
        { question: 'Bài 3.28b: tam giác ABC vuông cân tại A; M nằm giữa B, C; N, P là hình chiếu vuông góc của M lên AB, AC. NP ngắn nhất khi M ở đâu?', options: ['Gần B tùy ý', 'Gần C tùy ý', 'Chia BC theo tỉ số 1 : 2', 'Là trung điểm BC'], answer: 3, explanation: 'MPAN là hình chữ nhật nên NP = AM. AM nhỏ nhất khi AM ⟂ BC; trong tam giác cân tại A, chân đường cao là trung điểm BC.', source: { exercise: '3.28b', page: 66 } },
      ],
      trueFalse: [
        { statement: 'Bài 3.28a: tam giác ABC vuông cân tại A, M nằm giữa B và C; N, P là hình chiếu của M lên AB, AC. Khi đó MN ∥ AC.', answer: true, explanation: 'MN ⟂ AB và AC ⟂ AB, nên MN ∥ AC.', source: { exercise: '3.28a', page: 66 } },
        { statement: 'Bài 3.28a: tam giác ABC vuông cân tại A, M nằm giữa B và C; N, P là hình chiếu của M lên AB, AC. Tứ giác MPAN luôn là hình vuông dù M ở vị trí nào.', answer: false, explanation: 'MPAN là hình chữ nhật; chỉ khi M là trung điểm BC mới có AN = AP và trở thành hình vuông.', source: { exercise: '3.28a', page: 66 } },
      ],
      shortAnswer: [
        { question: 'Bài 3.28a: tam giác ABC vuông cân tại A, M nằm giữa B và C; N, P là hình chiếu của M lên AB, AC. Tính tỉ số NP/AM.', accepted: ['1'], explanation: 'MPAN là hình chữ nhật, hai đường chéo NP và AM bằng nhau.', source: { exercise: '3.28a', page: 66 } },
        { question: 'Bài 3.28a: tam giác ABC vuông cân tại A, M nằm giữa B và C; N, P là hình chiếu của M lên AB, AC. Tính góc NAP theo độ.', accepted: ['90', '90°'], explanation: 'AN nằm trên AB, AP nằm trên AC, mà AB ⟂ AC.', source: { exercise: '3.28a', page: 66 } },
      ],
    },
    'g8-v1-b14': {
      multipleChoice: [
        { question: 'Bài 3.30d: tam giác ABC vuông cân tại A, D nằm giữa B và C; qua D kẻ DE ∥ AB với E thuộc AC, DF ∥ AC với F thuộc AB. AEDF là hình vuông khi nào?', options: ['D gần B tùy ý', 'BD = 2DC', 'D là trung điểm BC', 'DC = 2BD'], answer: 2, explanation: 'AEDF là hình chữ nhật; khi D là trung điểm BC thì E, F là trung điểm AC, AB. Do AB = AC nên AE = AF, tạo hình vuông.', source: { exercise: '3.30d', page: 72 } },
        { question: 'Bài 3.33: hình chữ nhật ABCD có chu vi 36 cm, M là trung điểm BC và MA ⟂ MD. Tính diện tích ABCD.', options: ['72 cm²', '36 cm²', '81 cm²', '144 cm²'], answer: 0, explanation: 'MA = MD nên tam giác AMD vuông cân tại M. Suy ra AB = BM = BC/2; AB + BC = 18, nên AB = 6, BC = 12 và diện tích 72 cm².', source: { exercise: '3.33', page: 72 } },
      ],
      trueFalse: [
        { statement: 'Bài 3.33: hình chữ nhật ABCD có chu vi 36 cm; M là trung điểm BC và MA ⟂ MD. Khi đó AB = BM.', answer: true, explanation: 'MA = MD nên tam giác AMD vuông cân; góc BAM = 45° và tam giác ABM vuông cân tại B, suy ra AB = BM.', source: { exercise: '3.33', page: 72 } },
        { statement: 'Bài 3.33: hình chữ nhật ABCD có chu vi 36 cm; M là trung điểm BC và MA ⟂ MD. Khi đó AB = BC = 9 cm.', answer: false, explanation: 'Điều kiện vuông góc cho BC = 2AB. Với AB + BC = 18, ta được AB = 6 cm, BC = 12 cm.', source: { exercise: '3.33', page: 72 } },
      ],
      shortAnswer: [
        { question: 'Bài 3.33: hình chữ nhật ABCD có chu vi 36 cm; M là trung điểm BC và MA ⟂ MD. Tính AB theo cm.', accepted: ['6', '6 cm', '6cm'], explanation: 'AB = BM = BC/2, nên 3AB = AB + BC = 18; AB = 6 cm.', source: { exercise: '3.33', page: 72 } },
        { question: 'Bài 3.33: hình chữ nhật ABCD có chu vi 36 cm; M là trung điểm BC và MA ⟂ MD. Tính BC theo cm.', accepted: ['12', '12 cm', '12cm'], explanation: 'BC = 2AB, AB + BC = 18; suy ra BC = 12 cm.', source: { exercise: '3.33', page: 72 } },
      ],
    },
    'g8-v1-b15': {
      multipleChoice: [
        { question: 'Bài 4.1, Hình 4.9a: trong tam giác PQE, H thuộc PQ, K thuộc PE, HK ∥ QE; PH = 6, HQ = 4, PK = 8. Tính KE, làm tròn đến một chữ số thập phân.', options: ['4,0', '5,3', '12,0', '3,0'], answer: 1, explanation: 'PH/HQ = PK/KE, nên KE = 8·4/6 = 16/3 ≈ 5,3.', source: { exercise: '4.1', page: 80 } },
        { question: 'Bài 4.4: tam giác ABC có trọng tâm G; đường thẳng d qua G và song song AB cắt BC tại M. Tỉ số BM/BC bằng bao nhiêu?', options: ['1/2', '2/3', '3/4', '1/3'], answer: 3, explanation: 'Gọi N là trung điểm BC. Trên trung tuyến AN, NG/NA = 1/3. Do GM ∥ AB, NM/NB = 1/3, nên BM = NB − NM = (2/3)NB = BC/3.', source: { exercise: '4.4', page: 80 } },
      ],
      trueFalse: [
        { statement: 'Bài 4.2, Hình 4.10a: tam giác MNP có E thuộc MN, F thuộc MP; ME = 2, EN = 3, MF = 3, FP = 4,5. Khi đó EF ∥ NP.', answer: true, explanation: 'ME/EN = 2/3 = 3/4,5 = MF/FP; áp dụng định lí Thalès đảo.', source: { exercise: '4.2', page: 80 } },
        { statement: 'Bài 4.2, Hình 4.10b: trong tam giác HKQ, F thuộc HK, M thuộc HQ, E thuộc KQ; HF = 14, FK = 12, HM = 15, MQ = 10, KE = 18, EQ = 12. Khi đó FM ∥ KQ.', answer: false, explanation: 'HF/FK = 14/12 = 7/6 khác HM/MQ = 15/10 = 3/2, nên FM không song song KQ.', source: { exercise: '4.2', page: 80 } },
      ],
      shortAnswer: [
        { question: 'Bài 4.1, Hình 4.9b: tam giác ABC có M thuộc AB, N thuộc AC, MN ∥ BC (góc AMN bằng góc ABC); BM = 6,5, AN = 8, AC = 11. Tính AM, làm tròn đến một chữ số thập phân.', accepted: ['17,3', '17.3'], explanation: 'NC = 3; AM/BM = AN/NC = 8/3, nên AM = 6,5·8/3 ≈ 17,3.', source: { exercise: '4.1', page: 80 } },
        { question: 'Bài 4.5: C, F, A thẳng hàng theo thứ tự đó; C, E, B thẳng hàng theo thứ tự đó, AB ∥ EF. Biết AF = 40 m, FC = 20 m, EC = 30 m. Tính BE theo mét.', accepted: ['60', '60 m', '60m'], explanation: 'CA = 60 m; CB/CE = CA/CF = 3 nên CB = 90 m, BE = CB − CE = 60 m.', source: { exercise: '4.5', page: 80 } },
      ],
    },
    'g8-v1-b16': {
      multipleChoice: [
        { question: 'Bài 4.6, Hình 4.18a: tam giác DEF có H, K lần lượt là trung điểm DE, DF; HK = 3, EF = x. Tính x.', options: ['6', '3', '1,5', '9'], answer: 0, explanation: 'HK là đường trung bình nên EF = 2HK = 6.', source: { exercise: '4.6', page: 83 } },
        { question: 'Bài 4.6, Hình 4.18b: tam giác ABC có M thuộc AB, MA = MB = 3; N thuộc BC, MN ∥ AC; BN = 5, NC = y. Tính y.', options: ['10', '20', '5', '2,5'], answer: 2, explanation: 'M là trung điểm AB; MN ∥ AC nên N là trung điểm BC. Do đó NC = BN = 5.', source: { exercise: '4.6', page: 83 } },
      ],
      trueFalse: [
        { statement: 'Bài 4.7: tam giác ABC có M, N, P lần lượt là trung điểm AB, AC, BC. Khi đó MNPB là hình bình hành.', answer: true, explanation: 'MN ∥ BC nên MN ∥ PB; NP ∥ AB nên NP ∥ MB. Hai cặp cạnh đối song song.', source: { exercise: '4.7', page: 83 } },
        { statement: 'Bài 4.7: tam giác ABC có M, N, P lần lượt là trung điểm AB, AC, BC. Khi đó MN = BC.', answer: false, explanation: 'MN là đường trung bình nên MN = BC/2.', source: { exercise: '4.7', page: 83 } },
      ],
      shortAnswer: [
        { question: 'Bài 4.8: tam giác ABC có trung tuyến AM; D, E thuộc AB theo thứ tự A, D, E, B và AD = DE = EB; I là giao điểm DC và AM. Tính AI/AM.', accepted: ['1/2', '0,5', '0.5'], explanation: 'E là trung điểm DB và M là trung điểm BC nên EM ∥ DC trong tam giác DBC. Trong tam giác AEM, D là trung điểm AE và DI ∥ EM, nên I là trung điểm AM.', source: { exercise: '4.8', page: 83 } },
        { question: 'Bài 4.6, Hình 4.18b: tam giác ABC có M thuộc AB, MA = MB = 3; N thuộc BC, MN ∥ AC và BN = 5. Tính BC.', accepted: ['10'], explanation: 'M là trung điểm AB và MN ∥ AC nên N là trung điểm BC. Do đó BC = 2BN = 10.', source: { exercise: '4.6', page: 83 } },
      ],
    },
    'g8-v1-b17': {
      multipleChoice: [
        { question: 'Bài 4.10: trong tam giác MNP, H thuộc MN, PH là phân giác góc MPN; MH = 3, HN = 5,1, MP = 5. Tính NP.', options: ['3', '5,1', '8,1', '8,5'], answer: 3, explanation: 'MH/HN = MP/NP, nên NP = 5·5,1/3 = 8,5.', source: { exercise: '4.10', page: 86 } },
        { question: 'Bài 4.11: tam giác ABC có AD là phân giác góc A, D thuộc BC; AB = 4,5 m, AC = 7,0 m, BC = 3,5 m. Tính DC, làm tròn đến hàng phần chục.', options: ['1,4 m', '2,1 m', '2,3 m', '3,5 m'], answer: 1, explanation: 'BD/DC = 4,5/7; DC = 3,5·7/(4,5 + 7) = 49/23 ≈ 2,1 m.', source: { exercise: '4.11', page: 86 } },
      ],
      trueFalse: [
        { statement: 'Bài 4.12: ABCD là hình vuông, M là trung điểm AB, I = MD ∩ AC. Mai đi từ M lúc 7h, Dung đi từ D, cùng vận tốc trên MD và gặp tại I lúc 7h30. Khi đó DI = 2MI.', answer: true, explanation: 'MA ∥ DC và MA = DC/2, nên hai tam giác MAI và DCI cho MI/DI = MA/DC = 1/2.', source: { exercise: '4.12', page: 86 } },
        { statement: 'Bài 4.12: ABCD là hình vuông, M là trung điểm AB, I = MD ∩ AC. Mai đi từ M lúc 7h, Dung đi từ D, cùng vận tốc trên MD và gặp tại I lúc 7h30. Dung cũng chỉ đi 30 phút.', answer: false, explanation: 'DI = 2MI, vận tốc bằng nhau nên Dung đi 60 phút, trong khi Mai đi 30 phút.', source: { exercise: '4.12', page: 86 } },
      ],
      shortAnswer: [
        { question: 'Bài 4.10: tam giác MNP có H thuộc MN, PH là phân giác góc MPN; MH = 3, HN = 5,1, MP = 5. Tính MN.', accepted: ['8,1', '8.1'], explanation: 'MN = MH + HN = 3 + 5,1 = 8,1.', source: { exercise: '4.10', page: 86 } },
        { question: 'Bài 4.12: ABCD là hình vuông, M là trung điểm AB, I = MD ∩ AC. Mai xuất phát từ M lúc 7h, Dung từ D, cùng vận tốc trên MD và gặp tại I lúc 7h30. Dung phải xuất phát trước 7h bao nhiêu phút?', accepted: ['30', '30 phút'], explanation: 'DI = 2MI nên Dung cần 60 phút, phải xuất phát lúc 6h30, tức trước 7h 30 phút.', source: { exercise: '4.12', page: 86 } },
      ],
    },
    'g8-v1-b18': {
      multipleChoice: [
        { question: 'Trong bài 5.1a, dữ liệu thu từ câu hỏi về chiều cao của một người thuộc loại nào?', options: ['Dữ liệu không là số, không thể sắp thứ tự', 'Số liệu rời rạc', 'Số liệu liên tục', 'Dữ liệu không là số, có thể sắp thứ tự'], answer: 2, explanation: 'Chiều cao là đại lượng đo có thể nhận các giá trị thực nên là số liệu liên tục.', source: { exercise: '5.1a', page: 92 } },
        { question: 'Bài 5.2: năm bạn đánh giá đề kiểm tra Toán là Khó; Rất khó; Trung bình; Dễ; Khó. Dữ liệu này thuộc loại nào?', options: ['Dữ liệu không là số, có thể sắp thứ tự', 'Số liệu liên tục', 'Số liệu rời rạc', 'Dữ liệu không là số, không thể sắp thứ tự'], answer: 0, explanation: 'Mức độ khó là dữ liệu không là số, nhưng sắp được theo mức Dễ, Trung bình, Khó, Rất khó.', source: { exercise: '5.2', page: 92 } },
      ],
      trueFalse: [
        { statement: 'Bài 5.2: nhiệt độ tại Nha Trang trong 5 ngày đầu tháng 6 là 23,2; 25,7; 31,4; 27,3; 28,6 (°C). Đây là số liệu liên tục.', answer: true, explanation: 'Nhiệt độ là đại lượng đo, có thể nhận giá trị thực nên thuộc số liệu liên tục.', source: { exercise: '5.2', page: 92 } },
        { statement: 'Bài 5.2: các môn thể thao yêu thích nhất là Bóng đá; Cầu lông; Cờ vua; Võ thuật; Bóng bàn. Đây là dữ liệu không là số, có thể sắp thứ tự theo mức độ.', answer: false, explanation: 'Tên các môn thể thao là dữ liệu không là số và không có thứ tự mức độ tự nhiên.', source: { exercise: '5.2', page: 92 } },
      ],
      shortAnswer: [
        { question: 'Bài 5.2: số hoạt động hè của năm bạn lần lượt là 2; 1; 3; 0; 4. Tổng số hoạt động được ghi nhận là bao nhiêu?', accepted: ['10'], explanation: '2 + 1 + 3 + 0 + 4 = 10.', source: { exercise: '5.2', page: 92 } },
        { question: 'Bài 5.2: nhiệt độ Nha Trang trong 5 ngày đầu tháng 6 là 23,2; 25,7; 31,4; 27,3; 28,6 (°C). Nhiệt độ cao nhất là bao nhiêu °C?', accepted: ['31,4', '31.4', '31,4°C', '31,4 °C'], explanation: 'Giá trị lớn nhất của dãy là 31,4 °C.', source: { exercise: '5.2', page: 92 } },
      ],
    },
    'g8-v1-b19': {
      multipleChoice: [
        { question: 'Bài 5.7: giấy vụn thu gom của các lớp 8A, 8B, 8C, 8D lần lượt là 12,7; 16,8; 15,5; 14,3 kg. Lớp nào thu gom nhiều nhất?', options: ['8A', '8B', '8C', '8D'], answer: 1, explanation: '16,8 kg là khối lượng lớn nhất, thuộc lớp 8B.', source: { exercise: '5.7', page: 98 } },
        { question: 'Bài 5.8a: số huy chương vàng SEA Games của Việt Nam năm 2017 là 58, năm 2019 là 98; của Thái Lan tương ứng là 72, 92. Việt Nam tăng bao nhiêu huy chương vàng?', options: ['20', '6', '14', '40'], answer: 3, explanation: 'Việt Nam tăng 98 − 58 = 40 huy chương vàng.', source: { exercise: '5.8a', page: 98 } },
      ],
      trueFalse: [
        { statement: 'Bài 5.8b: năm 2019, Việt Nam có 98 huy chương vàng và Thái Lan có 92; năm 2017 tương ứng là 58 và 72. Năm 2019 Việt Nam nhiều hơn Thái Lan 6 huy chương vàng.', answer: true, explanation: '98 − 92 = 6.', source: { exercise: '5.8b', page: 98 } },
        { statement: 'Bài 5.9: cửa hàng bán 200 kg quả; lê chiếm 20%, táo 30%, nhãn 40%, nho 10%. Cửa hàng bán được 40 kg nho.', answer: false, explanation: 'Nho chiếm 10% của 200 kg, bằng 20 kg; 40 kg là lượng lê.', source: { exercise: '5.9', page: 98 } },
      ],
      shortAnswer: [
        { question: 'Bài 5.9: cửa hàng bán 200 kg quả; lê 20%, táo 30%, nhãn 40%, nho 10%. Tính lượng nhãn bán được theo kg.', accepted: ['80', '80 kg', '80kg'], explanation: '200·40% = 80 kg.', source: { exercise: '5.9', page: 98 } },
        { question: 'Bài 5.9: cửa hàng bán 200 kg quả; lê 20%, táo 30%, nhãn 40%, nho 10%. Tính lượng lê bán được theo kg.', accepted: ['40', '40 kg', '40kg'], explanation: '200·20% = 40 kg.', source: { exercise: '5.9', page: 98 } },
      ],
    },
    'g8-v1-b20': {
      multipleChoice: [
        { question: 'Bài 5.13a: cơ cấu GDP Việt Nam năm 2021 gồm nông, lâm nghiệp và thủy sản 12,36%; công nghiệp và xây dựng 37,86%; dịch vụ 40,95%; thuế sản phẩm trừ trợ cấp sản phẩm 8,83%. Mục nào đóng góp nhiều nhất?', options: ['Dịch vụ', 'Công nghiệp và xây dựng', 'Nông, lâm nghiệp và thủy sản', 'Thuế sản phẩm trừ trợ cấp sản phẩm'], answer: 0, explanation: '40,95% là tỉ lệ lớn nhất, thuộc lĩnh vực dịch vụ.', source: { exercise: '5.13a', page: 105 } },
        { question: 'Bài 5.14b: thị phần xuất khẩu gạo Việt Nam các năm 2017, 2018, 2019, 2020 lần lượt là 12%, 13%, 15%, 14%. Năm nào thị phần cao nhất?', options: ['2017', '2018', '2019', '2020'], answer: 2, explanation: 'Thị phần cao nhất là 15%, đạt năm 2019.', source: { exercise: '5.14b', page: 105 } },
      ],
      trueFalse: [
        { statement: 'Bài 5.14a: thị phần xuất khẩu gạo Thái Lan trong các năm 2017, 2018, 2019, 2020 lần lượt là 24%, 23%, 17%, 12%. Thị phần giảm qua từng năm.', answer: true, explanation: '24 > 23 > 17 > 12, nên thị phần giảm liên tục trong giai đoạn này.', source: { exercise: '5.14a', page: 105 } },
        { statement: 'Bài 5.14b: thị phần xuất khẩu gạo Việt Nam các năm 2017, 2018, 2019, 2020 lần lượt là 12%, 13%, 15%, 14%. Thị phần tăng qua mọi năm.', answer: false, explanation: 'Tăng từ 2017 đến 2019, nhưng giảm từ 15% xuống 14% vào năm 2020.', source: { exercise: '5.14b', page: 105 } },
      ],
      shortAnswer: [
        { question: 'Bài 5.13b: GDP Việt Nam năm 2021 là 0,4 nghìn tỉ đô la Mỹ; dịch vụ đóng góp 40,95%. Tính phần đóng góp của dịch vụ theo tỉ đô la Mỹ.', accepted: ['163,8', '163.8', '163,8 tỉ', '163.8 tỉ'], explanation: '0,4 nghìn tỉ = 400 tỉ; 400·40,95% = 163,8 tỉ đô la Mỹ.', source: { exercise: '5.13b', page: 105 } },
        { question: 'Bài 5.14b: thị phần xuất khẩu gạo Việt Nam năm 2017, 2018, 2019, 2020 là 12%, 13%, 15%, 14%. Giá trị thị phần cao nhất là bao nhiêu phần trăm?', accepted: ['15', '15%'], explanation: 'Giá trị lớn nhất của dãy là 15%.', source: { exercise: '5.14b', page: 105 } },
      ],
    },
    'g8-v2-b21': {
      multipleChoice: [
        { question: 'Tử thức của (5x − 2)/3 là gì?', options: ['3', '5x', '5x − 2', '2'], answer: 2, explanation: 'Tử thức là biểu thức nằm trên dấu gạch phân thức: 5x − 2.', source: { exercise: '6.1', page: 7 } },
        { question: 'Phân thức (x² + x − 2)/(x + 2) xác định khi nào?', options: ['x ≠ −2', 'x ≠ 2', 'x ≠ 1', 'Mọi x'], answer: 0, explanation: 'Mẫu x + 2 phải khác 0.', source: { exercise: '6.4', page: 7 } },
      ],
      trueFalse: [
        { statement: 'Hai phân thức (x − 1)/(3x + 6) và (x + 1)/[3(x + 2)] có mẫu thức bằng nhau.', answer: true, explanation: '3(x + 2) = 3x + 6.', source: { exercise: '6.2c', page: 7 } },
        { statement: 'Phân thức (x² + x − 2)/(x + 2) có giá trị bằng 1 tại x = 0.', answer: false, explanation: 'Tại x = 0, giá trị là −2/2 = −1.', source: { exercise: '6.4', page: 7 } },
      ],
      shortAnswer: [
        { question: 'Tính (x² + x − 2)/(x + 2) tại x = 2.', accepted: ['1'], explanation: '(4 + 2 − 2)/(2 + 2) = 1.', source: { exercise: '6.4', page: 7 } },
        { question: 'Ô tô đi 120 km với vận tốc 60 km/h. Thời gian đi là bao nhiêu giờ?', accepted: ['2'], explanation: 'Thời gian = 120/60 = 2 giờ.', source: { exercise: '6.6b', page: 7 } },
      ],
    },
    'g8-v2-b22': {
      multipleChoice: [
        { question: 'Điền tử thức còn thiếu trong (y − x)/(4 − x) = ?/(x − 4).', options: ['y − x', 'x + y', '−x − y', 'x − y'], answer: 3, explanation: 'Đổi dấu mẫu phải đồng thời đổi dấu tử: −(y − x) = x − y.', source: { exercise: '6.8', page: 12 } },
        { question: 'Rút gọn P = (x + 1)/(x² − 1). Kết quả là gì?', options: ['1/(x + 1)', '1/(x − 1)', 'x − 1', 'x + 1'], answer: 1, explanation: 'x² − 1 = (x − 1)(x + 1); khử nhân tử x + 1.', source: { exercise: '6.10a', page: 12 } },
      ],
      trueFalse: [
        { statement: 'Với P = (x + 1)/(x² − 1) và Q là dạng rút gọn của P, tại x = 11 cả P và Q đều bằng 1/10.', answer: true, explanation: 'P = 12/120 = 1/10 và Q = 1/(11 − 1) = 1/10.', source: { exercise: '6.10b', page: 12 } },
        { statement: 'Hai phân thức 5x/(x + 1) và ax(x − 1)/[(1 − x)(x + 1)] bằng nhau khi a = 5.', answer: false, explanation: 'Phân thức thứ hai rút gọn thành −ax/(x + 1), nên a = −5.', source: { exercise: '6.11', page: 12 } },
      ],
      shortAnswer: [
        { question: 'Cho P = (x + 1)/(x² − 1). Tính P tại x = 11.', accepted: ['1/10', '0.1', '0,1'], explanation: 'P = 12/120 = 1/10.', source: { exercise: '6.10b', page: 12 } },
        { question: 'Tìm a để 5x/(x + 1) và ax(x − 1)/[(1 − x)(x + 1)] là hai phân thức bằng nhau.', accepted: ['-5', '−5'], explanation: 'Vì x − 1 = −(1 − x), cần −a = 5, tức a = −5.', source: { exercise: '6.11', page: 12 } },
      ],
    },
    'g8-v2-b23': {
      multipleChoice: [
        { question: 'Tính (x² − 3x + 1)/(2x²) + (5x − 1 − x²)/(2x²).', options: ['1/x', '2/x', '1/(2x)', 'x'], answer: 0, explanation: 'Tổng tử thức là 2x, nên kết quả là 2x/(2x²) = 1/x.', source: { exercise: '6.20a', page: 19 } },
        { question: 'Tàu đi xuôi dòng 15 km rồi ngược dòng 15 km; vận tốc khi nước yên lặng 10 km/h, dòng nước x km/h (0 ≤ x < 10). Thời gian xuôi dòng là bao nhiêu giờ?', options: ['15/(10 − x)', '10/(15 + x)', '15/(10 + x)', '15/x'], answer: 2, explanation: 'Vận tốc xuôi dòng là 10 + x, thời gian là 15/(10 + x).', source: { exercise: '6.25a', page: 19 } },
      ],
      trueFalse: [
        { statement: 'Với các mẫu khác 0, (x − y)/(xy) + (y − z)/(yz) + (z − x)/(zx) = 0.', answer: true, explanation: 'Tổng bằng (1/y − 1/x) + (1/z − 1/y) + (1/x − 1/z) = 0.', source: { exercise: '6.24a', page: 19 } },
        { statement: 'Tàu có vận tốc khi nước yên lặng 10 km/h, dòng nước 2 km/h; đi xuôi 15 km và ngược 15 km mất tổng cộng 3 giờ.', answer: false, explanation: 'Tổng thời gian là 15/12 + 15/8 = 25/8 giờ, không phải 3 giờ.', source: { exercise: '6.25b', page: 19 } },
      ],
      shortAnswer: [
        { question: 'Tính 1/x + 2/(x + 1) + 3/(x + 2) − 1/x − 2/(x − 1) − 3/(x + 2), với các mẫu khác 0.', accepted: ['-4/(x^2-1)', '−4/(x²−1)', '4/(1-x^2)'], explanation: 'Các số hạng thứ nhất và thứ ba triệt tiêu; 2/(x + 1) − 2/(x − 1) = −4/(x² − 1).', source: { exercise: '6.22a', page: 19 } },
        { question: 'Tàu đi xuôi dòng 15 km và ngược dòng 15 km, vận tốc khi nước yên lặng 10 km/h, dòng nước 2 km/h. Tổng thời gian là bao nhiêu giờ?', accepted: ['25/8', '3.125', '3,125'], explanation: '15/(10 + 2) + 15/(10 − 2) = 25/8 giờ.', source: { exercise: '6.25b', page: 19 } },
      ],
    },
    'g8-v2-b24': {
      multipleChoice: [
        { question: 'Tính [−3x/(5xy²)] · [−5y²/(12xy)], với x, y khác 0.', options: ['−1/(4xy)', '1/(4xy)', '1/(4y)', '4xy'], answer: 1, explanation: 'Tích bằng 15xy²/(60x²y³) = 1/(4xy).', source: { exercise: '6.26a', page: 22 } },
        { question: 'Rút gọn P = (x² + 6x + 9)/(x² + 3x), với x ≠ 0, −3.', options: ['x/(x + 3)', 'x + 3', '(x − 3)/x', '(x + 3)/x'], answer: 3, explanation: 'P = (x + 3)²/[x(x + 3)] = (x + 3)/x.', source: { exercise: '6.29a', page: 22 } },
      ],
      trueFalse: [
        { statement: 'Với P = (x² + 6x + 9)/(x² + 3x) và Q = (x² + 3x)/(x² − 9), tích P·Q bằng (x + 3)/(x − 3) khi các mẫu khác 0.', answer: true, explanation: 'P = (x + 3)/x, Q = x/(x − 3); nhân rồi khử x.', source: { exercise: '6.29b', page: 22 } },
        { statement: 'Bác Châu vay 1,2 tỉ đồng, trả 15 triệu đồng mỗi tháng trong 10 năm. Tổng tiền trả đúng bằng khoản vay.', answer: false, explanation: 'Tổng trả 15 × 120 = 1 800 triệu đồng, nhiều hơn khoản vay 600 triệu đồng.', source: { exercise: '6.30a', page: 22 } },
      ],
      shortAnswer: [
        { question: 'Bác Châu vay 1,2 tỉ đồng, trả 15 triệu đồng/tháng trong 10 năm. Mỗi tháng trả gốc bằng khoản vay chia số tháng và trả lãi bằng khoản vay nhân lãi suất tháng. Lãi suất năm là bao nhiêu phần trăm?', accepted: ['5'], explanation: 'Gốc mỗi tháng 1 200/120 = 10 triệu; lãi 5 triệu. Lãi suất năm = (5/1 200) × 12 × 100% = 5%.', source: { exercise: '6.30a', page: 22 } },
        { question: 'Bác Châu vay 1,2 tỉ đồng, trả 15 triệu đồng/tháng trong 10 năm. Tổng tiền trả vượt khoản vay bao nhiêu triệu đồng?', accepted: ['600'], explanation: '15 × 120 − 1 200 = 600 triệu đồng.', source: { exercise: '6.30a', page: 22 } },
      ],
    },
    'g8-v2-b28': {
      multipleChoice: [
        { question: 'Hàm số y = 1 − 3x có hệ số a, b trong dạng y = ax + b là gì?', options: ['a = 1, b = −3', 'a = 3, b = 1', 'a = −3, b = 1', 'a = −3, b = −1'], answer: 2, explanation: 'Viết lại y = −3x + 1.', source: { exercise: '7.24b', page: 50 } },
        { question: 'Cho y = ax + 3, biết x = 1 thì y = 5. Giá trị a là gì?', options: ['2', '3', '5', '8'], answer: 0, explanation: '5 = a + 3 nên a = 2.', source: { exercise: '7.25a', page: 50 } },
      ],
      trueFalse: [
        { statement: 'Hàm số y = 0·x − 5 là hàm số bậc nhất.', answer: false, explanation: 'Hệ số của x bằng 0 nên không phải hàm số bậc nhất.', source: { exercise: '7.24a', page: 50 } },
        { statement: 'Cước thuê bao 22 000 đồng/tháng và cước gọi 800 đồng/phút cho công thức y = 800x + 22 000 (đồng) khi gọi x phút.', answer: true, explanation: 'Tổng cước bằng cước cố định cộng cước gọi.', source: { exercise: '7.28a', page: 50 } },
      ],
      shortAnswer: [
        { question: 'Cước điện thoại gồm 22 000 đồng/tháng và 800 đồng/phút. Gọi 75 phút phải trả bao nhiêu đồng?', accepted: ['82000', '82 000'], explanation: '22 000 + 800 × 75 = 82 000 đồng.', source: { exercise: '7.28b', page: 50 } },
        { question: 'Xưởng xe đạp có chi phí cố định 36 triệu đồng/ngày và chi phí 1,8 triệu đồng/xe. Với tổng chi phí 72 triệu đồng/ngày, sản xuất được bao nhiêu xe?', accepted: ['20'], explanation: '(72 − 36)/1,8 = 20 xe.', source: { exercise: '7.29d', page: 50 } },
      ],
    },
    'g8-v2-b29': {
      multipleChoice: [
        { question: 'Đường thẳng đi qua (1; −2) và có hệ số góc 3 là đồ thị của hàm số nào?', options: ['y = 3x + 5', 'y = 3x − 5', 'y = −3x + 1', 'y = 3x − 2'], answer: 1, explanation: '−2 = 3·1 + b nên b = −5.', source: { exercise: '7.30', page: 54 } },
        { question: 'Đường thẳng có hệ số góc −2, cắt trục hoành tại điểm có hoành độ 3. Hàm số tương ứng là gì?', options: ['y = −2x + 3', 'y = 2x − 6', 'y = −2x − 6', 'y = −2x + 6'], answer: 3, explanation: 'Đường thẳng qua (3; 0): 0 = −2·3 + b nên b = 6.', source: { exercise: '7.31', page: 54 } },
      ],
      trueFalse: [
        { statement: 'Hai đường thẳng y = −x + 1 và y = −x song song với nhau.', answer: true, explanation: 'Cùng hệ số góc −1 và khác tung độ gốc.', source: { exercise: '7.32', page: 54 } },
        { statement: 'Hai đường thẳng y = −x + 1 và y = −2x + 1 song song với nhau.', answer: false, explanation: 'Hệ số góc khác nhau nên chúng cắt nhau.', source: { exercise: '7.32', page: 54 } },
      ],
      shortAnswer: [
        { question: 'Tìm m để đồ thị hai hàm số bậc nhất y = mx − 5 và y = (2m + 1)x + 3 song song.', accepted: ['-1', '−1'], explanation: 'm = 2m + 1 nên m = −1; hai tung độ gốc khác nhau.', source: { exercise: '7.33a', page: 54 } },
        { question: 'Hai đường thẳng y = x và y = −x + 2 cắt nhau tại A. Hoành độ của A bằng bao nhiêu?', accepted: ['1'], explanation: 'x = −x + 2 nên x = 1.', source: { exercise: '7.35b', page: 54 } },
      ],
    },
    'g8-v2-b25': {
      multipleChoice: [
        { question: 'Phương trình nào không phải phương trình bậc nhất một ẩn?', options: ['x + 1 = 0', '2 − x = 0', '3x = 0', '0x − 2 = 0'], answer: 3, explanation: 'Hệ số của x trong 0x − 2 = 0 bằng 0.', source: { exercise: '7.1', page: 32 } },
        { question: 'Nghiệm của 5x − 4 = 0 là gì?', options: ['4/5', '5/4', '−4/5', '4'], answer: 0, explanation: '5x = 4 nên x = 4/5.', source: { exercise: '7.2a', page: 32 } },
      ],
      trueFalse: [
        { statement: 'Phương trình 3 + 2x = 0 có nghiệm x = 3/2.', answer: false, explanation: '2x = −3 nên x = −3/2.', source: { exercise: '7.2b', page: 32 } },
        { statement: 'Hiện nay bố Nam gấp 3 lần tuổi Nam. Sau 10 năm tổng tuổi hai người là 76. Nếu Nam hiện x tuổi thì x + 10 + 3x + 10 = 76.', answer: true, explanation: 'Sau 10 năm mỗi người đều tăng thêm 10 tuổi.', source: { exercise: '7.5b', page: 32 } },
      ],
      shortAnswer: [
        { question: 'Bố Nam hiện gấp 3 lần tuổi Nam; sau 10 năm tổng tuổi hai người là 76. Nam hiện bao nhiêu tuổi?', accepted: ['14'], explanation: '4x + 20 = 76 nên x = 14.', source: { exercise: '7.5c', page: 32 } },
        { question: 'Mai mua sách và vở hết 500 nghìn đồng; tiền sách gấp rưỡi tiền vở. Tiền vở là bao nhiêu nghìn đồng?', accepted: ['200'], explanation: 'Gọi tiền vở là x: x + 1,5x = 500 nên x = 200.', source: { exercise: '7.6', page: 32 } },
      ],
    },
    'g8-v2-b26': {
      multipleChoice: [
        { question: 'Chị Linh có thu nhập năm 290 triệu đồng gồm 12 tháng lương và thưởng Tết bằng 2,5 tháng lương. Lương tháng là bao nhiêu triệu đồng?', options: ['24', '25', '20', '22'], answer: 2, explanation: '290/(12 + 2,5) = 20 triệu đồng.', source: { exercise: '7.7', page: 35 } },
        { question: 'Bác Hưng đầu tư 300 triệu đồng vào trái phiếu lãi 8%/năm và tiết kiệm lãi 6%/năm, thu lãi 22 triệu đồng. Nếu tiền trái phiếu là x triệu đồng, phương trình nào đúng?', options: ['0,08x + 0,06x = 22', '0,08x + 0,06(300 − x) = 22', '0,08(300 − x) + 0,06x = 300', '8x + 6(300 − x) = 22'], answer: 1, explanation: 'Tiền tiết kiệm là 300 − x; cộng lãi hai khoản được 22.', source: { exercise: '7.8', page: 35 } },
      ],
      trueFalse: [
        { statement: 'Bác Hưng đầu tư 300 triệu đồng vào trái phiếu 8%/năm và tiết kiệm 6%/năm, thu lãi 22 triệu đồng. Tiền trái phiếu là 200 triệu đồng.', answer: true, explanation: '0,08 × 200 + 0,06 × 100 = 22.', source: { exercise: '7.8', page: 35 } },
        { statement: 'Gói A có thuê bao 32 000 đồng và 900 đồng/phút; gói B có thuê bao 38 000 đồng và 700 đồng/phút. Gọi 20 phút thì hai gói có cùng tổng cước.', answer: false, explanation: 'Gói A: 50 000 đồng; gói B: 52 000 đồng.', source: { exercise: '7.11', page: 36 } },
      ],
      shortAnswer: [
        { question: 'Gói A: 32 000 đồng thuê bao và 900 đồng/phút; gói B: 38 000 đồng thuê bao và 700 đồng/phút. Gọi bao nhiêu phút thì tổng cước bằng nhau?', accepted: ['30'], explanation: '32 000 + 900x = 38 000 + 700x nên x = 30.', source: { exercise: '7.11b', page: 36 } },
        { question: 'Nam đi xe đạp lúc 14 giờ, vận tốc 12 km/h. Hùng đuổi theo lúc 14 giờ 10 phút, vận tốc 18 km/h. Sau bao nhiêu phút kể từ lúc Hùng đi thì đuổi kịp Nam?', accepted: ['20'], explanation: 'Nam đi trước 2 km. Thời gian đuổi = 2/(18 − 12) giờ = 20 phút.', source: { exercise: '7.10', page: 36 } },
      ],
    },
    'g8-v2-b27': {
      multipleChoice: [
        { question: 'Cho f(x) = 4/x. Tính f(−4).', options: ['1', '−1', '−4', '4'], answer: 1, explanation: 'f(−4) = 4/(−4) = −1.', source: { exercise: '7.19a', page: 45 } },
        { question: 'Cho f(x) = 4/x. Giá trị x ứng với f(x) = 8 là gì?', options: ['2', '32', '−2', '1/2'], answer: 3, explanation: '4/x = 8 nên x = 1/2.', source: { exercise: '7.19b', page: 45 } },
      ],
      trueFalse: [
        { statement: 'Cho f(x) = 4/x, ta có f(8) = 1/2.', answer: true, explanation: '4/8 = 1/2.', source: { exercise: '7.19a', page: 45 } },
        { statement: 'Bảng hàm số cho x lần lượt −2; −1; 0; 1; 2 và f(x) lần lượt −5; −2,5; 0; 2,5; 5. Điểm (−1; 2,5) thuộc đồ thị.', answer: false, explanation: 'Ở x = −1, tung độ phải là −2,5.', source: { exercise: '7.21', page: 45 } },
      ],
      shortAnswer: [
        { question: 'Cho f(x) = 4/x. Tính f(3).', accepted: ['4/3'], explanation: 'Thay x = 3 được f(3) = 4/3.', source: { exercise: '7.19b', page: 45 } },
        { question: 'Cho f(x) = 4/x. Tìm x để f(x) = −4.', accepted: ['-1', '−1'], explanation: '4/x = −4 nên x = −1.', source: { exercise: '7.19b', page: 45 } },
      ],
    },
    'g8-v2-b30': {
      multipleChoice: [
        { question: 'Gieo một xúc xắc sáu mặt đánh số chấm 1 đến 6. Các kết quả có số chấm là hợp số là gì?', options: ['2; 3; 5', '1; 4; 6', '4; 6', '2; 4; 6'], answer: 2, explanation: 'Trong các số 1 đến 6, chỉ 4 và 6 là hợp số.', source: { exercise: '8.1b', page: 62 } },
        { question: 'Hộp có 12 thẻ ghi số 1 đến 12. Rút một thẻ. Có bao nhiêu kết quả thuận lợi cho biến cố số trên thẻ là số nguyên tố?', options: ['5', '6', '4', '3'], answer: 0, explanation: 'Các số nguyên tố là 2, 3, 5, 7, 11.', source: { exercise: '8.2b', page: 62 } },
      ],
      trueFalse: [
        { statement: 'Hộp có 12 thẻ ghi số 1 đến 12. Biến cố rút được thẻ ghi số chính phương có các kết quả thuận lợi 1; 4; 9.', answer: true, explanation: 'Đó là 1², 2² và 3².', source: { exercise: '8.2b', page: 62 } },
        { statement: 'Gieo xúc xắc sáu mặt 1 đến 6. Biến cố số chấm nhỏ hơn 5 có năm kết quả thuận lợi.', answer: false, explanation: 'Chỉ có 1, 2, 3, 4: bốn kết quả.', source: { exercise: '8.1b', page: 62 } },
      ],
      shortAnswer: [
        { question: 'Hộp có 12 thẻ ghi số 1 đến 12. Có bao nhiêu kết quả thuận lợi khi rút được thẻ ghi số chẵn?', accepted: ['6'], explanation: 'Các số chẵn là 2, 4, 6, 8, 10, 12.', source: { exercise: '8.2b', page: 62 } },
        { question: 'An có 16 sách khác nhau: 4 tiểu thuyết, 5 Lịch sử, 3 Khoa học tự nhiên, 4 Toán. Bình lấy một sách. Biến cố lấy sách không phải Lịch sử có bao nhiêu kết quả thuận lợi?', accepted: ['11'], explanation: '16 − 5 = 11 cuốn sách không phải Lịch sử.', source: { exercise: '8.3b', page: 62 } },
      ],
    },
    'g8-v2-b31': {
      multipleChoice: [
        { question: 'Vòng quay có 20 hình quạt như nhau ghi số 1 đến 20. Xác suất mũi tên chỉ số chia hết cho 4 là bao nhiêu?', options: ['1/5', '1/4', '1/2', '4/5'], answer: 1, explanation: 'Có 5 số: 4, 8, 12, 16, 20. Xác suất = 5/20 = 1/4.', source: { exercise: '8.4a', page: 66 } },
        { question: 'Túi có 5 kẹo đen, 3 kẹo đỏ, 7 kẹo trắng giống nhau trừ màu. Lấy ngẫu nhiên một viên. Xác suất lấy kẹo đen hoặc đỏ là bao nhiêu?', options: ['1/3', '1/5', '7/15', '8/15'], answer: 3, explanation: 'Có 5 + 3 = 8 viên thuận lợi trong tổng 15 viên.', source: { exercise: '8.5b', page: 66 } },
      ],
      trueFalse: [
        { statement: 'Túi có 5 kẹo đen, 3 kẹo đỏ, 7 kẹo trắng giống nhau trừ màu. Lấy ngẫu nhiên một viên thì xác suất không lấy kẹo đỏ là 4/5.', answer: true, explanation: '(5 + 7)/15 = 12/15 = 4/5.', source: { exercise: '8.5d', page: 66 } },
        { statement: 'Hộp có 15 thẻ giống nhau ghi số 10 đến 24. Rút ngẫu nhiên một thẻ thì xác suất số trên thẻ là số nguyên tố bằng 1/2.', answer: false, explanation: 'Có 5 số nguyên tố 11, 13, 17, 19, 23, nên xác suất đúng là 5/15 = 1/3.', source: { exercise: '8.6b', page: 66 } },
      ],
      shortAnswer: [
        { question: 'Túi có 5 kẹo đen, 3 kẹo đỏ, 7 kẹo trắng giống nhau trừ màu. Lấy ngẫu nhiên một viên. Xác suất kẹo màu trắng là bao nhiêu?', accepted: ['7/15'], explanation: '7 trong 15 viên có màu trắng.', source: { exercise: '8.5c', page: 66 } },
        { question: 'Hộp có 15 thẻ giống nhau ghi số 10 đến 24. Rút ngẫu nhiên một thẻ. Xác suất số trên thẻ là số lẻ bằng bao nhiêu?', accepted: ['7/15'], explanation: 'Có 7 số lẻ: 11, 13, 15, 17, 19, 21, 23.', source: { exercise: '8.6a', page: 66 } },
      ],
    },
    'g8-v2-b32': {
      multipleChoice: [
        { question: 'Trong 78 quảng cáo có 17 chương trình dài 0–19 giây, 38 dài 20–39 giây, 19 dài 40–59 giây, 4 trên 60 giây. Xác suất thực nghiệm quảng cáo dài 20–39 giây là bao nhiêu?', options: ['19/39', '19/78', '17/78', '2/39'], answer: 0, explanation: '38/78 = 19/39.', source: { exercise: '8.10a', page: 72 } },
        { question: 'Kiểm tra 600 điều hòa thấy 5 chiếc lỗi. Xác suất thực nghiệm một chiếc bị lỗi là bao nhiêu?', options: ['1/5', '5/6', '1/120', '119/120'], answer: 2, explanation: '5/600 = 1/120.', source: { exercise: '8.12', page: 72 } },
      ],
      trueFalse: [
        { statement: 'Trong 78 quảng cáo có 17 chương trình dài 0–19 giây, 38 dài 20–39 giây, 19 dài 40–59 giây, 4 trên 60 giây. Xác suất thực nghiệm dài 20–59 giây là 19/26.', answer: true, explanation: '(38 + 19)/78 = 57/78 = 19/26.', source: { exercise: '8.10c', page: 72 } },
        { statement: 'Kiểm tra 600 điều hòa thấy 5 chiếc lỗi. Từ tỉ lệ này, dự đoán lô 1 500 chiếc có khoảng 125 chiếc lỗi.', answer: false, explanation: 'Dự đoán số lỗi là 1 500 × 5/600 = 12,5, không phải 125.', source: { exercise: '8.12', page: 72 } },
      ],
      shortAnswer: [
        { question: 'Trong 78 quảng cáo có 17 chương trình dài 0–19 giây, 38 dài 20–39 giây, 19 dài 40–59 giây, 4 trên 60 giây. Xác suất thực nghiệm quảng cáo dài trên một phút là bao nhiêu?', accepted: ['2/39', '4/78'], explanation: 'Có 4 chương trình trên 60 giây: 4/78 = 2/39.', source: { exercise: '8.10b', page: 72 } },
        { question: 'Kiểm tra 600 điều hòa thấy 5 chiếc lỗi. Dùng tỉ lệ thực nghiệm, dự đoán số chiếc không lỗi trong lô 1 500 chiếc, làm tròn đến số nguyên gần nhất.', accepted: ['1488', '1 488'], explanation: '1 500 × 595/600 = 1 487,5, làm tròn được 1 488 chiếc.', source: { exercise: '8.12', page: 72 } },
      ],
    },
    'g8-v2-b33': {
      multipleChoice: [
        { question: 'Cho ΔABC ∼ ΔMNP (A ứng với M, B với N, C với P). Khẳng định nào không được suy ra từ giả thiết?', options: ['ΔMNP ∼ ΔABC', 'ΔBCA ∼ ΔNPM', 'ΔACB ∼ ΔMNP', 'ΔCAB ∼ ΔPMN'], answer: 2, explanation: 'Đổi B và C phải đồng thời đổi N và P; đúng phải là ΔACB ∼ ΔMPN.', source: { exercise: '9.1', page: 82 } },
        { question: 'ABC cân tại A, MNP cân tại M, góc BAC bằng góc PMN, AB = 2MN. Tỉ số đồng dạng của ΔMNP với ΔABC là gì?', options: ['1/2', '2', '1', '4'], answer: 0, explanation: 'Hai tam giác đồng dạng theo góc–góc; MN/AB = 1/2.', source: { exercise: '9.4', page: 82 } },
      ],
      trueFalse: [
        { statement: 'ABC là tam giác không cân; M, N, P lần lượt là trung điểm BC, CA, AB. Ta có ΔAPN ∼ ΔABC.', answer: true, explanation: 'AP = AB/2, AN = AC/2 và PN = BC/2, với đúng thứ tự tương ứng.', source: { exercise: '9.3', page: 82 } },
        { statement: 'ABC cân tại A, MNP cân tại M, góc BAC bằng góc PMN, AB = 2MN. Tỉ số đồng dạng của ΔMNP với ΔABC bằng 2.', answer: false, explanation: 'Tỉ số là MN/AB = 1/2, không phải 2.', source: { exercise: '9.4', page: 82 } },
      ],
      shortAnswer: [
        { question: 'ABC không cân; M, N, P là trung điểm BC, CA, AB. Tỉ số AP/AB bằng bao nhiêu?', accepted: ['1/2', '0.5', '0,5'], explanation: 'P là trung điểm AB nên AP = AB/2.', source: { exercise: '9.3', page: 82 } },
        { question: 'ABC cân tại A, MNP cân tại M, góc BAC bằng góc PMN, AB = 2MN. Tính tỉ số NP/BC.', accepted: ['1/2', '0.5', '0,5'], explanation: 'Hai tam giác đồng dạng và NP/BC = MN/AB = 1/2.', source: { exercise: '9.4', page: 82 } },
      ],
    },
    'g8-v2-b34': {
      multipleChoice: [
        { question: 'Hai tam giác đồng dạng; tam giác thứ nhất có cạnh 4 cm, 8 cm, 10 cm, tam giác thứ hai có chu vi 33 cm. Ba cạnh tam giác thứ hai là gì?', options: ['8 cm; 16 cm; 20 cm', '6 cm; 12 cm; 15 cm', '6 cm; 9 cm; 18 cm', '8 cm; 10 cm; 15 cm'], answer: 1, explanation: 'Chu vi thứ nhất 22 cm, tỉ số 33/22 = 3/2; nhân từng cạnh với 3/2.', source: { exercise: '9.6', page: 90 } },
        { question: 'Tam giác ABC có AB = 12 cm, AC = 15 cm. M trên tia AB, N trên tia AC, AM = 10 cm, AN = 8 cm. Cặp tỉ số nào bằng nhau để chứng minh ΔABC ∼ ΔANM?', options: ['AB/AM và AC/AN', 'AB/AC và AM/AN', 'AB/AN và AC/AM', 'AB/AM và AN/AC'], answer: 2, explanation: '12/8 = 15/10 = 3/2, hai góc xen giữa tại A bằng nhau.', source: { exercise: '9.8', page: 90 } },
      ],
      trueFalse: [
        { statement: 'ABC có AB = 12 cm, AC = 15 cm; M trên tia AB, N trên tia AC, AM = 10 cm, AN = 8 cm. Tỉ số đồng dạng của ΔABC với ΔANM bằng 3/2.', answer: true, explanation: 'AB ứng với AN, AC ứng với AM: 12/8 = 15/10 = 3/2.', source: { exercise: '9.8', page: 90 } },
        { statement: 'Hai tam giác đồng dạng; tam giác thứ nhất có các cạnh 4 cm, 8 cm, 10 cm; tam giác thứ hai có chu vi 33 cm. Cạnh lớn nhất của tam giác thứ hai là 18 cm.', answer: false, explanation: 'Cạnh lớn nhất là 10 × 33/22 = 15 cm.', source: { exercise: '9.6', page: 90 } },
      ],
      shortAnswer: [
        { question: 'Hai tam giác đồng dạng; tam giác thứ nhất có cạnh 4 cm, 8 cm, 10 cm, tam giác thứ hai có chu vi 33 cm. Cạnh nhỏ nhất của tam giác thứ hai dài bao nhiêu cm?', accepted: ['6'], explanation: '4 × 33/(4 + 8 + 10) = 6 cm.', source: { exercise: '9.6', page: 90 } },
        { question: 'Hai cột thẳng đứng cao 3 m và 2 m trên cùng mặt đất phẳng. Hai sợi dây thẳng nối đỉnh mỗi cột với chân cột kia, cắt nhau tại I. I cao bao nhiêu mét so với mặt đất?', accepted: ['1.2', '1,2', '6/5'], explanation: 'Gọi khoảng cách hai chân cột là d và khoảng cách ngang từ chân cột 3 m tới I là x. Khi đó h = 3(1 − x/d) = 2x/d; suy ra h = 6/5 m.', source: { exercise: '9.10', page: 90 } },
      ],
    },
    'g8-v2-b35': {
      multipleChoice: [
        { question: 'Tam giác vuông có một cạnh góc vuông dài 4 và cạnh huyền dài 5. Cạnh góc vuông còn lại y dài bao nhiêu?', options: ['1', '9', '√41', '3'], answer: 3, explanation: 'y² = 5² − 4² = 9 nên y = 3.', source: { exercise: '9.19', page: 97 } },
        { question: 'Hình chữ nhật rộng 8 cm, đường chéo 17 cm. Diện tích bằng bao nhiêu cm²?', options: ['120', '136', '72', '64'], answer: 0, explanation: 'Chiều dài = √(17² − 8²) = 15 cm; diện tích = 8 × 15 = 120 cm².', source: { exercise: '9.21', page: 97 } },
      ],
      trueFalse: [
        { statement: 'Trong tam giác ABC vuông tại A, BC² − AC² = AB².', answer: true, explanation: 'BC là cạnh huyền, nên BC² = AB² + AC².', source: { exercise: '9.17b', page: 97 } },
        { statement: 'Ba độ dài 1 cm, 1 cm, 2 cm tạo thành một tam giác vuông.', answer: false, explanation: '1 + 1 = 2 nên không tạo thành tam giác; đồng thời 1² + 1² ≠ 2².', source: { exercise: '9.18a', page: 97 } },
      ],
      shortAnswer: [
        { question: 'Tam giác vuông có hai cạnh góc vuông 2√5 và √5. Cạnh huyền z dài bao nhiêu?', accepted: ['5'], explanation: 'z² = (2√5)² + (√5)² = 20 + 5 = 25 nên z = 5.', source: { exercise: '9.19', page: 97 } },
        { question: 'Hình chữ nhật có chiều rộng 8 cm và đường chéo 17 cm. Chiều dài bằng bao nhiêu cm?', accepted: ['15'], explanation: 'Chiều dài = √(17² − 8²) = √225 = 15 cm.', source: { exercise: '9.21', page: 97 } },
      ],
    },
    'g8-v2-b36': {
      multipleChoice: [
        { question: 'Hai tam giác vuông có cạnh huyền lần lượt 3 và 4,5, một cặp cạnh góc vuông tương ứng lần lượt 1 và 1,5. Tỉ số đồng dạng của tam giác lớn với tam giác nhỏ là gì?', options: ['1', '3/2', '2/3', '3'], answer: 1, explanation: '4,5/3 = 1,5/1 = 3/2, nên hai tam giác vuông đồng dạng.', source: { exercise: '9.24', page: 103 } },
        { question: 'Hình chữ nhật ABCD và A′B′C′D′ có AC = 3AB, B′D′ = 3A′B′, A′B′ = 2AB. Diện tích ABCD là 2 m². Diện tích A′B′C′D′ bằng bao nhiêu m²?', options: ['2', '4', '6', '8'], answer: 3, explanation: 'Hai hình chữ nhật đồng dạng theo tỉ số 2; diện tích tăng 2² = 4 lần, bằng 8 m².', source: { exercise: '9.26b', page: 103 } },
      ],
      trueFalse: [
        { statement: 'Hai tam giác vuông, một tam giác có góc nhọn 60°, tam giác kia có góc nhọn 70°, đồng dạng với nhau.', answer: false, explanation: 'Các góc nhọn là 60°, 30° và 70°, 20°, không trùng nhau.', source: { exercise: '9.24', page: 103 } },
        { statement: 'ΔA′B′C′ ∼ ΔABC theo tỉ số k. A′H′ và AH là các đường cao tương ứng từ A′ và A. Khi đó A′H′/AH = k.', answer: true, explanation: 'Các tam giác vuông tạo bởi đường cao tương ứng đồng dạng với cùng tỉ số k.', source: { exercise: '9.27a', page: 103 } },
      ],
      shortAnswer: [
        { question: 'AM = 2 m, AM ⟂ AB. Tam giác A′M′B′ vuông tại A′ có A′M′ = 1 cm, A′B′ = 5 cm và góc A′M′B′ bằng góc AMB. Khoảng cách AB bằng bao nhiêu mét?', accepted: ['10'], explanation: 'Hai tam giác đồng dạng; AB/AM = A′B′/A′M′ = 5 nên AB = 10 m.', source: { exercise: '9.28', page: 103 } },
        { question: 'Hình chữ nhật ABCD và A′B′C′D′ có AC = 3AB, B′D′ = 3A′B′, A′B′ = 2AB. Diện tích ABCD là 2 m². Tỉ số diện tích A′B′C′D′ với ABCD bằng bao nhiêu?', accepted: ['4'], explanation: 'Các cạnh tương ứng gấp 2 nên tỉ số diện tích là 2² = 4.', source: { exercise: '9.26b', page: 103 } },
      ],
    },
    'g8-v2-b37': {
      multipleChoice: [
        { question: 'Bài 9.29: cho đoạn thẳng AB và điểm O không thuộc đường thẳng AB. A′, B′ lần lượt là trung điểm OA, OB. Đoạn A′B′ đồng dạng phối cảnh với AB theo tâm O và tỉ số nào?', options: ['2', '−2', '−1/2', '1/2'], answer: 3, explanation: 'A′, B′ nằm trên các tia OA, OB và các khoảng cách tới O đều bằng một nửa.', source: { exercise: '9.29', page: 107 } },
        { question: 'Bài 9.29: cho đoạn thẳng AB và điểm O không thuộc đường thẳng AB. A′, B′ lần lượt là trung điểm OA, OB. Tỉ số A′B′/AB bằng bao nhiêu?', options: ['1/2', '2', '1', '1/4'], answer: 0, explanation: 'A′B′ là đường trung bình của tam giác OAB nên A′B′ = AB/2.', source: { exercise: '9.29', page: 107 } },
      ],
      trueFalse: [
        { statement: 'Bài 9.29: cho đoạn thẳng AB, O không thuộc đường thẳng AB; A′, B′ là trung điểm OA, OB. Khi đó A′B′ song song AB.', answer: true, explanation: 'A′B′ nối trung điểm hai cạnh của tam giác OAB.', source: { exercise: '9.29', page: 107 } },
        { statement: 'Bài 9.29: cho đoạn thẳng AB, O không thuộc đường thẳng AB; A′, B′ là trung điểm OA, OB. Độ dài A′B′ gấp đôi độ dài AB.', answer: false, explanation: 'A′B′ là đường trung bình của tam giác OAB nên bằng một nửa AB, không phải gấp đôi.', source: { exercise: '9.29', page: 107 } },
      ],
      shortAnswer: [
        { question: 'Bài 9.29: cho đoạn thẳng AB, O không thuộc đường thẳng AB; A′, B′ là trung điểm OA, OB. Tính OA′/OA.', accepted: ['1/2', '0.5', '0,5'], explanation: 'A′ là trung điểm OA nên OA′ = OA/2.', source: { exercise: '9.29', page: 107 } },
        { question: 'Bài 9.29: cho đoạn thẳng AB, O không thuộc đường thẳng AB; A′, B′ là trung điểm OA, OB. Tính OB′/OB.', accepted: ['1/2', '0.5', '0,5'], explanation: 'B′ là trung điểm OB nên OB′ = OB/2.', source: { exercise: '9.29', page: 107 } },
      ],
    },
    'g8-v2-b38': {
      multipleChoice: [
        { question: 'Hình chóp tam giác đều S.MNP có cạnh đáy 6 cm, chiều cao 5 cm. Lấy √27 ≈ 5,2. Diện tích đáy bằng bao nhiêu cm²?', options: ['31,2', '15,6', '26', '18'], answer: 1, explanation: 'Đường cao tam giác đều đáy là √(6² − 3²) = √27 ≈ 5,2; diện tích = 6 × 5,2/2 = 15,6 cm².', source: { exercise: '10.3a', page: 116 } },
        { question: 'Hình chóp tam giác đều S.MNP có cạnh đáy 6 cm, chiều cao 5 cm. Lấy √27 ≈ 5,2. Thể tích bằng bao nhiêu cm³?', options: ['78', '15,6', '26', '30'], answer: 2, explanation: 'Diện tích đáy ≈ 15,6 cm²; thể tích ≈ 15,6 × 5/3 = 26 cm³.', source: { exercise: '10.3b', page: 116 } },
      ],
      trueFalse: [
        { statement: 'Đèn hình chóp tam giác đều có tất cả các cạnh 20 cm. Với √300 ≈ 17,32, diện tích giấy dán ba mặt bên (bỏ qua mép dán) xấp xỉ 519,6 cm².', answer: true, explanation: 'Chiều cao mỗi mặt bên √(20² − 10²) = √300; diện tích ba mặt ≈ 3 × 20 × 17,32/2 = 519,6 cm².', source: { exercise: '10.4', page: 116 } },
        { statement: 'Hình chóp tam giác đều S.MNP có cạnh đáy 6 cm, chiều cao 5 cm. Với √27 ≈ 5,2, thể tích xấp xỉ 78 cm³.', answer: false, explanation: '78 là tích diện tích đáy với chiều cao; thể tích phải chia 3, được 26 cm³.', source: { exercise: '10.3b', page: 116 } },
      ],
      shortAnswer: [
        { question: 'Hình chóp tam giác đều S.MNP có cạnh đáy 6 cm, chiều cao 5 cm. Lấy √27 ≈ 5,2. Đường cao tam giác đáy MNP dài xấp xỉ bao nhiêu cm?', accepted: ['5.2', '5,2'], explanation: 'Đường cao chia cạnh đáy thành hai đoạn 3 cm; độ dài √(36 − 9) = √27 ≈ 5,2 cm.', source: { exercise: '10.3a', page: 116 } },
        { question: 'Đèn hình chóp tam giác đều có mọi cạnh 20 cm. Với √300 ≈ 17,32, diện tích giấy dán ba mặt bên (bỏ qua mép dán) xấp xỉ bao nhiêu cm²?', accepted: ['519.6', '519,6'], explanation: 'Ba mặt bên có tổng diện tích ≈ 3 × 20 × 17,32/2 = 519,6 cm².', source: { exercise: '10.4', page: 116 } },
      ],
    },
    'g8-v2-b39': {
      multipleChoice: [
        { question: 'Hình chóp tứ giác đều S.ABCD có cạnh đáy 10 cm, trung đoạn 13 cm. Diện tích xung quanh bằng bao nhiêu cm²?', options: ['130', '520', '360', '260'], answer: 3, explanation: 'Diện tích xung quanh = (4 × 10) × 13/2 = 260 cm².', source: { exercise: '10.8a', page: 120 } },
        { question: 'Bánh ít dạng hình chóp tứ giác đều, cạnh đáy 3 cm, chiều cao 3 cm. Thể tích bằng bao nhiêu cm³?', options: ['9', '27', '3', '18'], answer: 0, explanation: 'V = (3² × 3)/3 = 9 cm³.', source: { exercise: '10.9', page: 120 } },
      ],
      trueFalse: [
        { statement: 'Hình chóp tứ giác đều S.ABCD có cạnh đáy 10 cm, trung đoạn 13 cm. Diện tích toàn phần bằng 360 cm².', answer: true, explanation: 'Diện tích xung quanh 260 cm², diện tích đáy 100 cm²; tổng 360 cm².', source: { exercise: '10.8b', page: 120 } },
        { statement: 'Bánh ít dạng hình chóp tứ giác đều có cạnh đáy và chiều cao đều 3 cm. Thể tích bằng 27 cm³.', answer: false, explanation: 'Phải chia tích diện tích đáy và chiều cao cho 3: 27/3 = 9 cm³.', source: { exercise: '10.9', page: 120 } },
      ],
      shortAnswer: [
        { question: 'Hình chóp tứ giác đều S.ABCD có cạnh đáy 10 cm, trung đoạn 13 cm. Diện tích toàn phần bằng bao nhiêu cm²?', accepted: ['360'], explanation: '(4 × 10) × 13/2 + 10² = 260 + 100 = 360 cm².', source: { exercise: '10.8b', page: 120 } },
        { question: 'Khối bê tông có phần dưới là hình hộp chữ nhật đáy vuông cạnh 40 cm, cao 25 cm; phần trên là hình chóp tứ giác đều có cùng đáy vuông cạnh 40 cm, cao 100 cm. Thể tích toàn khối bằng bao nhiêu cm³? Trả lời dưới dạng phân số.', accepted: ['280000/3'], explanation: 'V = 40² × 25 + 40² × 100/3 = 40 000 + 160 000/3 = 280 000/3 cm³.', source: { exercise: '10.10', page: 120 } },
      ],
    },
  };
  window.SGK_PRACTICE = window.SGK_PRACTICE || {};
  Object.assign(window.SGK_PRACTICE, bank);
})();
