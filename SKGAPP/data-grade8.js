(function () {
  'use strict';
  window.MATH_GRADES = window.MATH_GRADES || {};
  const E = (question, first, second, answer) => ({ question, steps: [first, second], answer });
  const Q = (question, options, answer, explanation) => ({ question, options, answer, explanation });
  const topics = {};
  function topic(n, definition, facts, examples, quiz, tip) {
    topics[n] = {
      definition, intro: 'Quan sát hai mô hình, nêu điều kiện áp dụng rồi thử tự giải trước khi xem lời giải.',
      goals: ['Nhận biết và giải thích: ' + facts[0][0].toLowerCase() + '.', 'Vận dụng kiến thức để tính toán, kiểm tra và diễn đạt kết quả.'],
      theory: facts.map(f => ({ title: f[0], text: f[1], ...(f[2] ? { formula: f[2] } : {}) })),
      examples, quiz, tip
    };
  }
  topic(1, 'Đơn thức là tích của một số với các biến có số mũ nguyên không âm. Đơn thức thu gọn có một hệ số và mỗi biến xuất hiện một lần.', [
    ['Thu gọn', 'Nhân các hệ số; cộng số mũ của cùng biến.', '(ax^m)(bx^n) = abx^(m+n)'],
    ['Bậc và đồng dạng', 'Bậc của đơn thức khác 0 là tổng số mũ của biến. Hai đơn thức đồng dạng có cùng phần biến; chỉ cộng trừ hệ số.']
  ], [E('Thu gọn (−3x²y)(2xy³).', 'Nhân hệ số: −3 × 2 = −6.', 'Cộng số mũ: x²x = x³, yy³ = y^4.', '−6x³y^4; bậc 7.'),
    E('Tính 7a²b − 4a²b + a²b.', 'Ba đơn thức có cùng phần biến a²b.', 'Hệ số tổng là 7 − 4 + 1 = 4.', '4a²b.')],
  Q('Bậc của −5x²y³ là bao nhiêu?', ['2', '3', '5', '−5'], 2, 'Bậc là 2 + 3 = 5, không tính hệ số.'), 'Không cộng các đơn thức khác phần biến.');
  topic(2, 'Đa thức là tổng những đơn thức. Bậc của đa thức khác 0 là bậc lớn nhất của các hạng tử khác 0 sau khi thu gọn.', [
    ['Hạng tử', 'Mỗi đơn thức trong tổng là một hạng tử; thu gọn bằng cách gom các hạng tử đồng dạng.'],
    ['Giá trị', 'Thay đồng thời giá trị các biến rồi thực hiện lũy thừa, nhân và cộng trừ.']
  ], [E('Thu gọn P = 3x² + 2xy − x² + 5xy − 4.', 'Gom x² và xy: (3 − 1)x² + (2 + 5)xy − 4.', 'Được 2x² + 7xy − 4; hai hạng tử đầu đều bậc 2.', 'P = 2x² + 7xy − 4, bậc 2.'),
    E('Tính x² − 2xy tại x = 3, y = −1.', 'Thay số: 3² − 2 × 3 × (−1).', 'Tính 9 + 6 = 15.', '15.')],
  Q('Bậc của x³ − x³ + 2x² + 1 là?', ['3', '2', '1', '0'], 1, 'Thu gọn còn 2x² + 1.'), 'Xác định bậc sau khi triệt tiêu các hạng tử.');
  topic(3, 'Cộng hai đa thức bằng cách cộng các hạng tử đồng dạng. Trừ một đa thức là cộng đa thức đối của nó.', [
    ['Cộng', 'Bỏ ngoặc có dấu cộng phía trước, sau đó thu gọn.'],
    ['Trừ', 'Đổi dấu mọi hạng tử trong đa thức bị trừ.', 'P − Q = P + (−Q)']
  ], [E('Tính (2x² − y + 1) + (x² + 3y − 4).', 'Nhóm (2x² + x²) + (−y + 3y) + (1 − 4).', 'Tính từng nhóm.', '3x² + 2y − 3.'),
    E('Tính (5a² − 2ab) − (3a² − 7ab + 1).', 'Bỏ ngoặc: 5a² − 2ab − 3a² + 7ab − 1.', 'Gom các hạng tử đồng dạng.', '2a² + 5ab − 1.')],
  Q('(x + y) − (x − y) bằng?', ['0', '2x', '−2y', '2y'], 3, 'Đổi dấu cả x và −y trong ngoặc thứ hai.'), 'Dùng màu đánh dấu từng hạng tử cần đổi dấu.');
  topic(4, 'Nhân hai đa thức bằng cách nhân từng hạng tử của đa thức thứ nhất với từng hạng tử của đa thức thứ hai rồi cộng các tích.', [
    ['Phân phối', 'Đơn thức nhân đa thức được phân phối cho tất cả hạng tử.', 'A(B + C) = AB + AC'],
    ['Nhân hai tổng', 'Liệt kê đủ mọi cặp hạng tử, sau đó thu gọn.', '(A + B)(C + D) = AC + AD + BC + BD']
  ], [E('Khai triển 3x(2x − y + 4).', 'Phân phối: 3x × 2x − 3x × y + 3x × 4.', 'Nhân hệ số và phần biến.', '6x² − 3xy + 12x.'),
    E('Tính (x + 2)(x − 3).', 'Khai triển: x² − 3x + 2x − 6.', 'Gộp −3x + 2x = −x.', 'x² − x − 6.')],
  Q('(x + 1)(x + 4) bằng?', ['x² + 4', 'x² + 5x + 4', 'x² + 4x + 1', '2x + 5'], 1, 'Có bốn tích x², 4x, x, 4.'), 'Một bảng tích giúp không bỏ sót cặp hạng tử.');
  topic(5, 'Đa thức chia hết cho đơn thức khác 0 nếu mỗi hạng tử của nó chia hết cho đơn thức đó. Thương là tổng các thương hạng tử.', [
    ['Chia đơn thức', 'Chia hệ số và trừ số mũ cùng biến; số mũ ở tử không nhỏ hơn ở mẫu.'],
    ['Chia đa thức', 'Kiểm tra tất cả hạng tử trước khi chia.', '(A + B) : M = A : M + B : M']
  ], [E('Chia (12x³y − 8x²y²) cho 4x²y.', 'Mỗi hạng tử đều chứa x²y; hệ số chia được cho 4.', '12x³y : 4x²y = 3x; −8x²y² : 4x²y = −2y.', '3x − 2y.'),
    E('Tìm M biết 3aM = 9a³ − 6a²b.', 'Chia từng hạng tử cho đơn thức 3a.', 'Nhân kiểm tra: 3a(3a² − 2ab) = 9a³ − 6a²b.', 'M = 3a² − 2ab.')],
  Q('Thương của 10x²y : 5xy là?', ['2xy', '2x', '5x', '2y'], 1, 'Hệ số bằng 2; số mũ x còn 1 và y còn 0.'), 'Chia đa thức là phép chia hình thức; khi tính giá trị thương dưới dạng phân số phải loại giá trị làm mẫu bằng 0.');
  topic(6, 'Hằng đẳng thức là đẳng thức đúng với mọi giá trị của biến. Hiệu hai bình phương bằng tích của hiệu và tổng hai biểu thức.', [
    ['Hiệu hai bình phương', 'Có thể khai triển hoặc phân tích theo hai chiều.', 'A² − B² = (A − B)(A + B)'],
    ['Nhận dạng', 'Viết mỗi số hạng thành bình phương; dấu ở giữa phải là dấu trừ.']
  ], [E('Phân tích 9x² − 16.', 'Viết 9x² = (3x)² và 16 = 4².', 'Áp dụng hiệu hai bình phương.', '(3x − 4)(3x + 4).'),
    E('Tính nhẩm 52² − 48².', 'Đổi thành (52 − 48)(52 + 48).', 'Tính 4 × 100.', '400.')],
  Q('x² − 25 bằng?', ['(x − 5)²', '(x + 5)²', '(x − 5)(x + 5)', '(x − 25)(x + 1)'], 2, '25 = 5².'), 'Tổng hai bình phương không dùng công thức này.');
  topic(7, 'Bình phương một tổng hay hiệu gồm bình phương hai biểu thức và hạng tử hai lần tích của chúng; dấu giữa quyết định dấu của tích.', [
    ['Bình phương tổng', 'Hai lần tích mang dấu cộng.', '(A + B)² = A² + 2AB + B²'],
    ['Bình phương hiệu', 'Hai lần tích mang dấu trừ.', '(A − B)² = A² − 2AB + B²']
  ], [E('Khai triển (2x − 3)².', 'Đặt A = 2x, B = 3.', 'Tính A² = 4x², 2AB = 12x, B² = 9.', '4x² − 12x + 9.'),
    E('Tính 101².', 'Viết 101² = (100 + 1)².', 'Tính 10000 + 200 + 1.', '10201.')],
  Q('(x + 3)² bằng?', ['x² + 9', 'x² + 3x + 9', 'x² − 6x + 9', 'x² + 6x + 9'], 3, 'Hạng tử giữa là 2 × x × 3.'), 'Bình phương một tổng không phải tổng các bình phương.');
  topic(8, 'Lập phương một tổng hoặc hiệu có bốn hạng tử với hệ số 1, 3, 3, 1; lập phương một hiệu có dấu luân phiên.', [
    ['Lập phương tổng', 'Nhân bình phương của tổng với chính tổng đó.', '(A + B)³ = A³ + 3A²B + 3AB² + B³'],
    ['Lập phương hiệu', 'Thay B bởi −B trong công thức tổng.', '(A − B)³ = A³ − 3A²B + 3AB² − B³']
  ], [E('Khai triển (x + 2)³.', 'Tính x³, 3x² × 2, 3x × 2² và 2³.', 'Cộng bốn hạng tử.', 'x³ + 6x² + 12x + 8.'),
    E('Khai triển (2a − 1)³.', 'Đặt A = 2a, B = 1; giữ các dấu +, −, +, −.', 'Tính từng tích: 8a³, −12a², 6a, −1.', '8a³ − 12a² + 6a − 1.')],
  Q('Hệ số x trong (x − 2)³ là?', ['−6', '6', '12', '−12'], 2, '3x(−2)² = 12x.'), 'Hạng tử thứ ba của lập phương hiệu vẫn mang dấu cộng.');
  topic(9, 'Tổng hoặc hiệu hai lập phương tách được thành tích của một nhân tử bậc nhất và một nhân tử bậc hai.', [
    ['Tổng lập phương', 'Dấu giữa trong nhân tử bậc hai là trừ.', 'A³ + B³ = (A + B)(A² − AB + B²)'],
    ['Hiệu lập phương', 'Nhân tử bậc hai có ba dấu cộng.', 'A³ − B³ = (A − B)(A² + AB + B²)']
  ], [E('Phân tích x³ − 27.', 'Nhận ra 27 = 3³.', 'Áp dụng công thức với A = x, B = 3.', '(x − 3)(x² + 3x + 9).'),
    E('Phân tích 8y³ + 1.', 'Viết 8y³ = (2y)³ và 1 = 1³.', 'Áp dụng tổng lập phương.', '(2y + 1)(4y² − 2y + 1).')],
  Q('x³ + 8 có nhân tử nào?', ['x − 2', 'x + 2', 'x² + 4', 'x + 8'], 1, '8 = 2³, nên có nhân tử x + 2.'), 'Không nhầm tổng lập phương với lập phương tổng.');
  topic(10, 'Phân tích đa thức thành nhân tử là viết đa thức thành tích các đa thức. Dùng nhân tử chung, hằng đẳng thức hoặc nhóm hạng tử.', [
    ['Nhân tử chung', 'Tìm phần chung của hệ số và biến.', 'AB + AC = A(B + C)'],
    ['Phối hợp', 'Nhóm để xuất hiện nhân tử chung hoặc hằng đẳng thức rồi tiếp tục phân tích.']
  ], [E('Phân tích 6x² − 9xy.', 'Hai hạng tử có nhân tử chung 3x.', 'Chia từng hạng tử cho 3x.', '3x(2x − 3y).'),
    E('Phân tích x² − 4 + xy − 2y.', 'Nhóm (x² − 4) + y(x − 2) = (x − 2)(x + 2) + y(x − 2).', 'Đặt nhân tử chung x − 2.', '(x − 2)(x + y + 2).')],
  Q('x² + 5x phân tích thành?', ['x(x + 5)', '(x + 5)²', '5x²', 'x(x − 5)'], 0, 'Nhân tử chung là x.'), 'Khai triển ngược để kiểm tra kết quả.');
  topic(11, 'Tứ giác là hình gồm bốn đoạn thẳng nối bốn đỉnh, không có hai đoạn kề cùng nằm trên một đường thẳng. Tứ giác lồi có tổng góc trong 360°.', [
    ['Đỉnh, cạnh, đường chéo', 'ABCD có cạnh AB, BC, CD, DA và đường chéo AC, BD; xét tứ giác lồi trong bài này.'],
    ['Tổng góc', 'Một đường chéo chia tứ giác lồi thành hai tam giác.', '∠A + ∠B + ∠C + ∠D = 360°']
  ], [E('Tứ giác có ba góc 75°, 110°, 95°. Tìm góc thứ tư.', 'Tổng ba góc là 75 + 110 + 95 = 280°.', 'Góc còn lại là 360° − 280°.', '80°.'),
    E('Tứ giác ABCD có ∠A = ∠B = 90°, ∠C = 65°. Tìm ∠D.', 'Hai góc vuông có tổng 180°.', '∠D = 360° − 180° − 65°.', '115°.')],
  Q('Tổng góc trong tứ giác lồi bằng?', ['180°', '270°', '360°', '540°'], 2, 'Chia thành hai tam giác.'), 'Không lấy tổng góc của tam giác cho tứ giác.');
  topic(12, 'Hình thang là tứ giác có hai cạnh đối song song. Hình thang cân là hình thang có hai góc kề một đáy bằng nhau.', [
    ['Tính chất', 'Hình thang cân có hai cạnh bên bằng nhau và hai đường chéo bằng nhau.'],
    ['Nhận biết', 'Hình thang có hai đường chéo bằng nhau là hình thang cân; hai góc cùng một cạnh bên bù nhau.']
  ], [E('Hình thang cân ABCD, AB song song CD, ∠A = 68°. Tìm các góc còn lại.', 'Hai góc kề đáy AB bằng nhau: ∠B = 68°.', '∠D = 180° − 68° = 112°; ∠C = ∠D.', '∠B = 68°; ∠C = ∠D = 112°.'),
    E('Hình thang ABCD có AC = BD = 10 cm. AD = 6 cm. Tìm BC.', 'Hai đường chéo bằng nhau nên hình thang cân.', 'Hai cạnh bên bằng nhau: BC = AD.', 'BC = 6 cm.')],
  Q('Hình thang cân có góc đáy 75°, góc kề cạnh bên là?', ['75°', '105°', '115°', '90°'], 1, 'Hai đáy song song nên hai góc đó bù nhau.'), 'Muốn dùng dấu hiệu đường chéo phải chứng minh hình thang trước.');
  topic(13, 'Hình bình hành là tứ giác có các cạnh đối song song. Các cạnh đối, góc đối bằng nhau và hai đường chéo cắt nhau tại trung điểm mỗi đường.', [
    ['Tính chất', 'Hai góc kề bù nhau; đường chéo chia thành hai tam giác bằng nhau.'],
    ['Nhận biết', 'Tứ giác có hai cặp cạnh đối bằng nhau, hoặc một cặp cạnh đối vừa song song vừa bằng nhau, là hình bình hành.']
  ], [E('Hình bình hành ABCD có AB = 8 cm, BC = 5 cm. Tính chu vi.', 'CD = AB = 8; AD = BC = 5.', 'Chu vi là 2(8 + 5).', '26 cm.'),
    E('AC và BD cắt nhau tại O; OA = OC = 4, OB = OD = 3. Chứng minh ABCD là hình bình hành.', 'O là trung điểm AC và BD.', 'Hai đường chéo cắt nhau tại trung điểm mỗi đường là dấu hiệu nhận biết.', 'ABCD là hình bình hành.')],
  Q('Hình bình hành có ∠A = 70° thì ∠B bằng?', ['70°', '110°', '90°', '140°'], 1, 'Hai góc kề bù nhau.'), 'Một cặp cạnh đối bằng nhau đơn lẻ chưa đủ.');
  topic(14, 'Hình chữ nhật là tứ giác có bốn góc vuông. Nó là hình bình hành có hai đường chéo bằng nhau.', [
    ['Tính chất', 'Hai đường chéo bằng nhau và cắt nhau tại trung điểm mỗi đường.'],
    ['Nhận biết', 'Hình bình hành có một góc vuông hoặc hai đường chéo bằng nhau là hình chữ nhật.']
  ], [E('Hình chữ nhật có AC = 14 cm; O là giao hai đường chéo. Tính OB.', 'BD = AC = 14 cm.', 'O là trung điểm BD nên OB = 14 : 2.', '7 cm.'),
    E('ABCD là hình bình hành với ∠A = 90°. Chứng minh là hình chữ nhật.', 'Góc đối C bằng A nên C = 90°.', 'Góc B, D bù với A nên cũng bằng 90°.', 'Bốn góc đều vuông, ABCD là hình chữ nhật.')],
  Q('Hình chữ nhật có đường chéo 10 cm thì OA bằng?', ['10 cm', '20 cm', '5 cm', '2,5 cm'], 2, 'O là trung điểm đường chéo AC.'), 'Đường chéo bằng nhau ở một tứ giác bất kỳ chưa đủ kết luận hình chữ nhật.');
  topic(15, 'Hình thoi là tứ giác có bốn cạnh bằng nhau. Hình vuông là tứ giác có bốn cạnh bằng nhau và bốn góc vuông.', [
    ['Hình thoi', 'Hai đường chéo vuông góc, cắt nhau tại trung điểm và là phân giác các góc.'],
    ['Hình vuông', 'Vừa là hình chữ nhật vừa là hình thoi; hình chữ nhật có hai cạnh kề bằng nhau là hình vuông.']
  ], [E('Hình thoi cạnh 7 cm. Tính chu vi.', 'Bốn cạnh đều dài 7 cm.', 'Chu vi bằng 4 × 7.', '28 cm.'),
    E('ABCD là hình chữ nhật và AB = BC. Chứng minh là hình vuông.', 'Hình chữ nhật có các cạnh đối bằng nhau nên bốn cạnh bằng nhau.', 'Nó có bốn góc vuông và bốn cạnh bằng nhau.', 'ABCD là hình vuông.')],
  Q('Hình thoi có một góc vuông là?', ['Hình vuông', 'Tam giác', 'Hình thang không cân', 'Không xác định'], 0, 'Hình thoi là hình bình hành; một góc vuông làm cả bốn góc vuông.'), 'Đường chéo hình thoi thường không bằng nhau.');
  topic(16, 'Đường thẳng song song với một cạnh tam giác và cắt hai cạnh còn lại tạo ra các đoạn thẳng tương ứng tỉ lệ. Đảo lại, tỉ lệ phù hợp suy ra song song.', [
    ['Thalès', 'D thuộc AB, E thuộc AC và DE song song BC.', 'AD/AB = AE/AC = DE/BC'],
    ['Định lí đảo', 'Nếu AD/DB = AE/EC với D, E nằm trong hai cạnh thì DE song song BC.']
  ], [E('DE song song BC; AD = 3, AB = 9, AC = 12. Tính AE.', 'AD/AB = AE/AC = 3/9 = 1/3.', 'AE = 12 × 1/3.', 'AE = 4.'),
    E('AD = 2, DB = 4, AE = 3, EC = 6. Chứng minh DE song song BC.', 'AD/DB = 2/4 = 1/2 và AE/EC = 3/6 = 1/2.', 'D, E nằm trên hai cạnh AB, AC; dùng định lí đảo.', 'DE song song BC.')],
  Q('DE song song BC, AD/AB = 2/5, AC = 15 thì AE bằng?', ['6', '10', '12', '3'], 0, 'AE = 15 × 2/5 = 6.'), 'Ghép đoạn tương ứng từ cùng một đỉnh; không đảo một tỉ số riêng lẻ.');
  topic(17, 'Đường trung bình của tam giác là đoạn nối trung điểm hai cạnh. Nó song song với cạnh thứ ba và dài bằng một nửa cạnh đó.', [
    ['Điều kiện', 'Phải xác định được hai trung điểm, không chỉ hai điểm nằm trên cạnh.'],
    ['Tính chất và nhận biết', 'Đường qua trung điểm một cạnh, song song cạnh thứ hai, cắt cạnh thứ ba tại trung điểm.', 'MN = BC/2']
  ], [E('M, N là trung điểm AB, AC; BC = 18 cm. Tính MN.', 'MN là đường trung bình nên MN song song BC.', 'MN = BC/2 = 18/2.', '9 cm.'),
    E('M là trung điểm AB; MN song song BC, N thuộc AC; AN = 5 cm. Tính AC.', 'Theo tính chất, N là trung điểm AC.', 'AC = 2AN = 2 × 5.', '10 cm.')],
  Q('Đường trung bình dài 7 cm thì cạnh song song dài?', ['3,5 cm', '7 cm', '14 cm', '21 cm'], 2, 'Cạnh bằng hai lần đường trung bình.'), 'Đánh dấu các cặp đoạn bằng nhau trước khi áp dụng.');
  topic(18, 'Trong tam giác, đường phân giác trong của một góc chia cạnh đối diện thành hai đoạn tỉ lệ với hai cạnh kề góc đó.', [
    ['Phân giác trong', 'AD chia đôi góc A, D nằm trên BC.', 'BD/DC = AB/AC'],
    ['Tính đoạn', 'Dùng thêm BD + DC = BC để tìm hai phần theo tỉ lệ.']
  ], [E('AB = 6, AC = 9; AD là phân giác, BC = 10. Tính BD và DC.', 'BD/DC = 6/9 = 2/3; tổng có 5 phần.', 'Một phần bằng 10/5 = 2.', 'BD = 4; DC = 6.'),
    E('AD là phân giác, BD = 5, DC = 7, AB = 10. Tính AC.', '5/7 = 10/AC.', 'Nhân chéo: 5AC = 70.', 'AC = 14.')],
  Q('AB = AC, AD là phân giác trong thì?', ['BD = 2DC', 'BD = DC', 'AD = BC', 'BD = AB'], 1, 'BD/DC = AB/AC = 1.'), 'Đoạn cạnh đối diện phải tương ứng đúng với cạnh kề.');
  topic(19, 'Dữ liệu có thể là số hoặc không phải số. Thu thập bằng quan sát, hỏi, đo đạc hoặc nguồn sẵn có; cần kiểm tra tính hợp lí và phạm vi dữ liệu.', [
    ['Phân loại', 'Dữ liệu số rời rạc là kết quả đếm; số liên tục thường là kết quả đo. Dữ liệu không là số có thể có hoặc không có thứ tự.'],
    ['Chất lượng', 'Ghi đơn vị, đối tượng, thời gian; đối chiếu giá trị bất thường và tránh mẫu thiên lệch.']
  ], [E('Phân loại số sách mỗi bạn mượn và thời gian đọc.', 'Số sách là kết quả đếm: 0, 1, 2,... nên rời rạc.', 'Thời gian đo có thể nhận các giá trị như 12,5 phút nên liên tục.', 'Số sách: số rời rạc; thời gian: số liên tục.'),
    E('Phiếu nhiệt độ phòng ghi 24, 26, 250, 25 °C. Xử lí thế nào?', '250 °C bất thường so với bối cảnh lớp học.', 'Kiểm tra phiếu gốc hoặc đo lại, không tự ý thay thành 25.', 'Xác minh giá trị 250 °C trước khi phân tích.')],
  Q('Dữ liệu nào không phải số?', ['Chiều cao', 'Số bút', 'Màu cặp', 'Thời gian'], 2, 'Màu là nhóm phân loại, không phải phép đo.'), 'Số dùng làm mã lớp không nhất thiết là dữ liệu định lượng.');
  topic(20, 'Bảng và biểu đồ biểu diễn dữ liệu theo mục đích: cột để so sánh, đoạn thẳng để theo dõi thay đổi, quạt tròn để thể hiện phần trong một tổng.', [
    ['Chọn biểu đồ', 'Dùng đoạn thẳng cho chuỗi thời gian; quạt tròn chỉ khi các phần tạo nên cùng tổng.'],
    ['Đọc đúng', 'Kiểm tra nhãn trục, đơn vị và khoảng chia; góc quạt bằng tỉ lệ phần trăm nhân 360°.']
  ], [E('Nhóm 40 bạn có 10 bạn chọn đọc truyện. Góc quạt biểu diễn nhóm này?', 'Tỉ lệ bằng 10/40 = 25%.', 'Góc ở tâm bằng 25% × 360°.', '90°.'),
    E('Số sách đọc trong ba tháng là 12, 18, 15. Nêu thay đổi.', 'Tháng 2 tăng 18 − 12 = 6 sách so với tháng 1.', 'Tháng 3 giảm 18 − 15 = 3 sách so với tháng 2.', 'Tăng 6 rồi giảm 3; biểu đồ đoạn thẳng phù hợp.')],
  Q('Theo dõi nhiệt độ từng giờ nên dùng?', ['Quạt tròn', 'Đoạn thẳng', 'Sơ đồ cây', 'Hình khai triển'], 1, 'Thứ tự thời gian và xu hướng được thể hiện rõ.'), 'Trục cắt ngắn có thể làm chênh lệch trông quá lớn.');
  topic(21, 'Phân tích dữ liệu là so sánh, tính các đại lượng phù hợp và giải thích trong bối cảnh. Kết luận cần dựa trên dữ liệu hợp lí, không suy rộng tùy tiện.', [
    ['So sánh', 'Tính chênh lệch tuyệt đối, tỉ lệ và trung bình khi phù hợp; luôn ghi đơn vị.'],
    ['Kết luận', 'Phân biệt nhận xét từ mẫu với khẳng định về toàn bộ đối tượng; dữ liệu không tự chứng minh quan hệ nguyên nhân.']
  ], [E('Ba ngày bán được 8, 12, 16 vé. Tìm số vé trung bình.', 'Tổng là 8 + 12 + 16 = 36.', 'Chia cho số ngày: 36/3.', '12 vé mỗi ngày.'),
    E('Số người tham gia tăng từ 20 lên 25. Tính phần trăm tăng.', 'Tăng 25 − 20 = 5 người.', 'Lấy mức tăng chia giá trị ban đầu: 5/20 × 100%.', 'Tăng 25%.')],
  Q('Giảm từ 50 xuống 40 là giảm bao nhiêu phần trăm?', ['10%', '20%', '25%', '40%'], 1, 'Mức giảm 10, chia giá trị ban đầu 50 được 20%.'), 'Không lấy giá trị cuối làm mẫu khi tính tỉ lệ tăng so với ban đầu.');
  topic(22, 'Phân thức đại số có dạng A/B, với A, B là đa thức và B không phải đa thức 0. Giá trị phân thức chỉ xác định khi B khác 0.', [
    ['Điều kiện xác định', 'Giải điều kiện mẫu khác 0 trước khi thay số.'],
    ['Bằng nhau', 'A/B = C/D khi AD = BC; khi xét giá trị phải có B và D khác 0.']
  ], [E('Tìm điều kiện của (x + 1)/(x − 3), rồi tính tại x = 5.', 'Mẫu x − 3 khác 0 nên x khác 3.', 'Tại x = 5: (5 + 1)/(5 − 3) = 6/2.', 'Điều kiện x khác 3; giá trị 3.'),
    E('So sánh (x² − 1)/(x − 1) với x + 1.', 'Nhân chéo: x² − 1 = (x + 1)(x − 1).', 'Phân thức thứ nhất yêu cầu x khác 1.', 'Hai giá trị bằng nhau khi x khác 1.')],
  Q('1/(x + 2) xác định khi?', ['x khác 0', 'x khác 2', 'x khác −2', 'Mọi x'], 2, 'x + 2 phải khác 0.'), 'Một đa thức là phân thức với mẫu 1.');
  topic(23, 'Nhân hoặc chia cả tử và mẫu của phân thức cho cùng một nhân tử khác 0 không đổi giá trị trên miền xác định ban đầu.', [
    ['Rút gọn', 'Phân tích tử và mẫu thành tích rồi bỏ nhân tử chung; giữ các điều kiện ban đầu.'],
    ['Quy đồng', 'Chọn mẫu chung, tìm nhân tử phụ và nhân cả tử lẫn mẫu.', 'A/B = AM/(BM)']
  ], [E('Rút gọn (x² − 4)/(x − 2).', 'Điều kiện x khác 2; tử = (x − 2)(x + 2).', 'Chia cả tử và mẫu cho x − 2.', 'x + 2 với x khác 2.'),
    E('Quy đồng 1/x và 2/(x + 1).', 'Điều kiện x khác 0 và −1; mẫu chung x(x + 1).', 'Nhân phân thức thứ nhất với (x + 1)/(x + 1), thứ hai với x/x.', '(x + 1)/(x(x + 1)) và 2x/(x(x + 1)).')],
  Q('(3x)/(6x²) rút gọn thành?', ['1/(2x), x khác 0', '1/2, mọi x', '2x', '3/(2x)'], 0, 'Chia tử và mẫu cho 3x với x khác 0.'), 'Chỉ bỏ nhân tử của toàn bộ tử và mẫu, không bỏ số hạng.');
  topic(24, 'Muốn cộng hoặc trừ phân thức, quy đồng mẫu rồi cộng hoặc trừ các tử và giữ mẫu chung. Các mẫu ban đầu phải khác 0.', [
    ['Cùng mẫu', 'Trừ phân thức cần đổi dấu toàn bộ tử của phân thức bị trừ.', 'A/M − B/M = (A − B)/M'],
    ['Khác mẫu', 'Phân tích mẫu và quy đồng trước; rút gọn sau cùng nhưng giữ điều kiện.']
  ], [E('Tính 2/x + 3/(2x).', 'Điều kiện x khác 0; quy đồng 2/x = 4/(2x).', 'Cộng tử: (4 + 3)/(2x).', '7/(2x), x khác 0.'),
    E('Tính (x + 2)/(x − 1) − 3/(x − 1).', 'Điều kiện x khác 1; tử mới là x + 2 − 3 = x − 1.', 'Rút gọn (x − 1)/(x − 1).', '1, x khác 1.')],
  Q('1/x − 1/(2x) bằng?', ['1/(2x)', '0', '−1/x', '2/x'], 0, 'Với x khác 0: 2/(2x) − 1/(2x) = 1/(2x).'), 'Không cộng mẫu với mẫu.');
  topic(25, 'Nhân phân thức: nhân tử với tử, mẫu với mẫu. Chia cho phân thức khác 0: nhân với phân thức nghịch đảo; loại cả mẫu bằng 0 và số chia bằng 0.', [
    ['Nhân', 'Phân tích thành nhân tử để rút gọn trước hoặc sau khi nhân.', '(A/B)(C/D) = AC/(BD)'],
    ['Chia', 'Cần B, D và C khác 0 khi tính giá trị.', '(A/B) : (C/D) = AD/(BC)']
  ], [E('Tính (x² − 1)/x × x/(x + 1).', 'Điều kiện x khác 0, −1; x² − 1 = (x − 1)(x + 1).', 'Bỏ các nhân tử chung x và x + 1.', 'x − 1, x khác 0, −1.'),
    E('Tính (2/x) : ((x − 1)/x).', 'Điều kiện x khác 0, 1 vì mẫu và số chia phải khác 0.', 'Nhân 2/x với x/(x − 1), rút gọn x.', '2/(x − 1), x khác 0, 1.')],
  Q('(1/x) : (2/x) bằng?', ['2', '1/2', '1/(2x²)', 'x/2'], 1, 'Với x khác 0, nhân 1/x với x/2.'), 'Chỉ đảo phân thức số chia, không đảo số bị chia.');
  topic(26, 'Phương trình bậc nhất một ẩn có dạng ax + b = 0 với a khác 0. Nghiệm duy nhất là x = −b/a.', [
    ['Biến đổi tương đương', 'Cộng cùng một biểu thức hoặc nhân, chia hai vế với cùng số khác 0.'],
    ['Giải và thử', 'Chuyển vế đổi dấu, thu gọn, chia hệ số rồi thay nghiệm vào phương trình.']
  ], [E('Giải 4x − 12 = 0.', 'Cộng 12 hai vế: 4x = 12.', 'Chia hai vế cho 4 và thử 4 × 3 − 12 = 0.', 'x = 3.'),
    E('Giải 3(x − 2) = x + 8.', 'Khai triển: 3x − 6 = x + 8, nên 2x = 14.', 'Chia 2; thử hai vế đều bằng 15 tại x = 7.', 'x = 7.')],
  Q('Nghiệm của 2x + 6 = 0 là?', ['3', '−3', '−6', '6'], 1, '2x = −6 nên x = −3.'), 'ax + b = 0 với a = 0 không phải phương trình bậc nhất.');
  topic(27, 'Giải bài toán bằng phương trình gồm chọn ẩn và điều kiện, biểu diễn các đại lượng, lập và giải phương trình, rồi kiểm tra để trả lời.', [
    ['Mô hình', 'Chọn đơn vị thống nhất; dùng quan hệ tổng, hiệu, chuyển động hoặc năng suất đúng bối cảnh.'],
    ['Điều kiện', 'Số lượng thường là số nguyên không âm, thời gian và độ dài thường dương.']
  ], [E('Hai hộp có tổng 38 bút; hộp thứ hai hơn hộp thứ nhất 8 bút. Tìm số bút mỗi hộp.', 'Gọi x là số bút hộp thứ nhất, x nguyên không âm; hộp thứ hai x + 8.', 'x + x + 8 = 38 nên 2x = 30, x = 15.', 'Hộp thứ nhất 15, hộp thứ hai 23 bút.'),
    E('Một xe đi 45 km/h trong x giờ, nghỉ 0,5 giờ. Tổng thời gian 2,5 giờ. Tìm quãng đường.', 'x > 0 và x + 0,5 = 2,5.', 'x = 2; quãng đường 45 × 2.', '90 km.')],
  Q('Hai số có tổng 30; số thứ hai gấp đôi x. Phương trình là?', ['x + 2 = 30', 'x + 2x = 30', '2x = 30', 'x² = 30'], 1, 'Hai số là x và 2x.'), 'Nghiệm đại số phải thỏa điều kiện thực tế.');
  topic(28, 'y là hàm số của x nếu mỗi giá trị x trong miền xác định cho đúng một giá trị y. Đồ thị gồm các điểm (x; y) thỏa quan hệ đó.', [
    ['Hàm số', 'Có thể cho bằng công thức, bảng hoặc biểu đồ; một x không được ứng với hai y khác nhau.'],
    ['Mặt phẳng tọa độ', 'Trục hoành Ox nằm ngang, trục tung Oy thẳng đứng; đọc hoành độ trước, tung độ sau.']
  ], [E('Với y = x², tìm y tại x = −2 và x = 3.', 'Thay x = −2: y = (−2)² = 4.', 'Thay x = 3: y = 3² = 9.', 'Các điểm (−2; 4) và (3; 9).'),
    E('Điểm A(−3; 2) nằm ở đâu?', 'Hoành độ âm: sang trái gốc 3 đơn vị.', 'Tung độ dương: đi lên 2 đơn vị.', 'Góc phần tư II.')],
  Q('Điểm (2; −1) có tung độ là?', ['2', '−1', '1', '−2'], 1, 'Tung độ là số thứ hai.'), 'Hai x khác nhau có thể cho cùng y mà vẫn là hàm số.');
  topic(29, 'Hàm số bậc nhất có dạng y = ax + b, a khác 0. Đồ thị là đường thẳng đi qua hai điểm phân biệt xác định từ công thức.', [
    ['Giá trị', 'a là hệ số của x, b là tung độ giao điểm với Oy.'],
    ['Vẽ đồ thị', 'Chọn hai x khác nhau, tính y, đánh dấu hai điểm và kẻ đường thẳng.', 'y = ax + b, a khác 0']
  ], [E('Vẽ đồ thị y = 2x − 1 bằng hai điểm.', 'x = 0 cho y = −1, được A(0; −1).', 'x = 1 cho y = 1, được B(1; 1); kẻ AB.', 'Đường thẳng qua (0; −1) và (1; 1).'),
    E('Điểm (3; 5) có thuộc y = 2x − 1 không?', 'Thay x = 3 vào công thức: 2 × 3 − 1 = 5.', 'Kết quả bằng tung độ của điểm.', 'Có.')],
  Q('Công thức nào là hàm số bậc nhất?', ['y = x²', 'y = 3', 'y = −2x + 4', 'y = 1/x'], 2, 'Có dạng ax + b với a = −2 khác 0.'), 'Không nối các điểm sai tọa độ rồi gọi là đồ thị.');
  topic(30, 'Hệ số góc của đường thẳng y = ax + b là a. Với hai điểm có hoành độ khác nhau, a bằng độ thay đổi y chia độ thay đổi x.', [
    ['Dấu hệ số góc', 'a > 0: đường thẳng đi lên từ trái sang phải; a < 0: đi xuống.'],
    ['Vị trí tương đối', 'Hai đường thẳng có cùng a và khác b thì song song; khác a thì cắt nhau.', 'a = (y₂ − y₁)/(x₂ − x₁)']
  ], [E('Tìm hệ số góc qua A(1; 2), B(3; 8).', 'Độ tăng y là 8 − 2 = 6, độ tăng x là 3 − 1 = 2.', 'Tỉ số 6/2 = 3.', 'a = 3.'),
    E('So sánh y = −2x + 1 và y = −2x − 4.', 'Cùng hệ số góc −2, khác tung độ gốc 1 và −4.', 'Áp dụng điều kiện song song.', 'Hai đường thẳng song song.')],
  Q('Đường thẳng song song y = 3x + 2 có thể là?', ['y = 2x + 3', 'y = −3x + 2', 'y = 3x − 1', 'y = x + 2'], 2, 'Cùng a = 3, khác b.'), 'Cùng a và cùng b là trùng nhau, không phải hai đường thẳng song song phân biệt.');
  topic(31, 'Hai tam giác đồng dạng có các góc tương ứng bằng nhau và các cạnh tương ứng tỉ lệ. Thứ tự tên đỉnh quyết định các cặp tương ứng.', [
    ['Tỉ số đồng dạng', 'Nếu ABC đồng dạng DEF thì A ứng D, B ứng E, C ứng F.', 'AB/DE = BC/EF = CA/FD = k'],
    ['Hệ quả', 'Chu vi tương ứng có tỉ số k; diện tích có tỉ số k².']
  ], [E('ABC đồng dạng DEF, AB = 6, DE = 9, BC = 8. Tìm EF.', 'AB/DE = BC/EF nên 6/9 = 8/EF.', 'Nhân chéo: 6EF = 72.', 'EF = 12.'),
    E('Hai tam giác có tỉ số cạnh nhỏ/lớn = 2/3. Chu vi lớn 30 cm. Tìm chu vi nhỏ.', 'Tỉ số chu vi cũng bằng 2/3.', 'Chu vi nhỏ = 30 × 2/3.', '20 cm.')],
  Q('Tỉ số cạnh 1/2 thì tỉ số diện tích là?', ['1/2', '1/4', '2', '4'], 1, 'Bình phương tỉ số cạnh.'), 'Đọc đúng thứ tự các đỉnh trước khi lập tỉ số.');
  topic(32, 'Hai tam giác đồng dạng nếu ba cặp cạnh tương ứng tỉ lệ; hoặc hai cặp cạnh tỉ lệ và góc xen giữa bằng nhau; hoặc hai cặp góc bằng nhau.', [
    ['Cạnh và góc', 'Các dấu hiệu cạnh-cạnh-cạnh, cạnh-góc-cạnh và góc-góc đều yêu cầu sự tương ứng đúng.'],
    ['Chứng minh', 'Nêu rõ điều kiện và viết kết luận đồng dạng theo thứ tự đỉnh.']
  ], [E('Hai tam giác có các cạnh 3, 4, 5 và 6, 8, 10. Có đồng dạng không?', '3/6 = 4/8 = 5/10 = 1/2.', 'Ba cặp cạnh tỉ lệ; áp dụng cạnh-cạnh-cạnh.', 'Có, tỉ số nhỏ/lớn là 1/2.'),
    E('∠A = ∠D = 50°, ∠B = ∠E = 70°. Chứng minh ABC đồng dạng DEF.', 'Hai cặp góc tương ứng bằng nhau.', 'Dùng góc-góc; góc C và F cùng bằng 60°.', 'ABC đồng dạng DEF.')],
  Q('Hai cạnh tỉ lệ cần góc nào bằng nhau để dùng cạnh-góc-cạnh?', ['Góc bất kì', 'Góc xen giữa', 'Góc lớn nhất', 'Góc ngoài'], 1, 'Góc phải nằm giữa hai cạnh đang xét.'), 'Hai cạnh tỉ lệ và góc không xen giữa chưa đủ.');
  topic(33, 'Trong tam giác vuông, bình phương cạnh huyền bằng tổng bình phương hai cạnh góc vuông. Đảo lại, hệ thức này suy ra góc đối diện cạnh lớn nhất là góc vuông.', [
    ['Pythagore', 'c là cạnh huyền, a và b là hai cạnh góc vuông.', 'c² = a² + b²'],
    ['Định lí đảo', 'Với ba cạnh tam giác, kiểm tra bình phương cạnh lớn nhất trước.']
  ], [E('Tam giác vuông có hai cạnh góc vuông 6 cm và 8 cm. Tìm cạnh huyền.', 'c² = 6² + 8² = 36 + 64 = 100.', 'c > 0 nên c = √100.', '10 cm.'),
    E('Tam giác cạnh 5, 12, 13 có vuông không?', 'Cạnh lớn nhất 13; 5² + 12² = 25 + 144 = 169 = 13².', 'Theo định lí đảo, góc đối diện cạnh 13 là góc vuông.', 'Có.')],
  Q('Cạnh huyền 13, một cạnh góc vuông 5 thì cạnh kia là?', ['8', '12', '18', '√194'], 1, '√(13² − 5²) = √144 = 12.'), 'Chỉ áp dụng công thức thuận khi đã biết tam giác vuông.');
  topic(34, 'Hai tam giác vuông đồng dạng nếu có một góc nhọn bằng nhau, hai cạnh góc vuông tương ứng tỉ lệ, hoặc cạnh huyền và một cạnh góc vuông tương ứng tỉ lệ.', [
    ['Góc nhọn', 'Hai góc vuông đã bằng nhau; một cặp góc nhọn bằng nhau đủ dùng góc-góc.'],
    ['Cạnh', 'Phân biệt cạnh huyền với cạnh góc vuông để lập đúng cặp tỉ lệ.']
  ], [E('Hai tam giác vuông có cặp cạnh góc vuông 3, 4 và 9, 12. Chứng minh đồng dạng.', '3/9 = 4/12 = 1/3.', 'Hai góc xen giữa đều vuông; dùng cạnh-góc-cạnh.', 'Đồng dạng, tỉ số nhỏ/lớn 1/3.'),
    E('Hai tam giác vuông có cạnh huyền 10, 15 và cạnh góc vuông tương ứng 6, 9. Cạnh góc vuông kia của tam giác lớn?', '10/15 = 6/9 = 2/3 nên đồng dạng. Cạnh còn lại của tam giác nhỏ là √(100 − 36) = 8.', 'Cạnh lớn tương ứng bằng 8 × 3/2.', '12.')],
  Q('Hai tam giác vuông cùng có góc nhọn 35° thì?', ['Luôn bằng nhau', 'Đồng dạng', 'Không đồng dạng', 'Cùng chu vi'], 1, 'Có hai cặp góc bằng nhau.'), 'Cùng vuông không đủ để đồng dạng.');
  topic(35, 'Hai hình đồng dạng có cùng hình dạng; kích thước tương ứng thay đổi theo một tỉ số chung. Phóng to hoặc thu nhỏ đều phải giữ tỉ lệ ở mọi hướng.', [
    ['Hình đồng dạng', 'Có thể kết hợp dời hình và thay đổi kích thước theo một tỉ số; hình bằng nhau là trường hợp tỉ số 1.'],
    ['Phóng tỉ lệ', 'Độ dài nhân k, diện tích nhân k² với k > 0.']
  ], [E('Ảnh 8 cm × 5 cm phóng đều 1,5 lần. Kích thước mới?', 'Nhân chiều dài 8 × 1,5 = 12.', 'Nhân chiều rộng 5 × 1,5 = 7,5.', '12 cm × 7,5 cm.'),
    E('Hình vuông diện tích 16 cm² phóng đôi cạnh. Diện tích mới?', 'Tỉ số độ dài k = 2, tỉ số diện tích k² = 4.', 'Diện tích mới 16 × 4.', '64 cm².')],
  Q('Hai hình chữ nhật 6 × 4 và 9 × 6 có đồng dạng không?', ['Có, k = 3/2', 'Không', 'Có, k = 2', 'Chỉ khi diện tích bằng nhau'], 0, '9/6 = 6/4 = 3/2.'), 'Kéo dãn chỉ một chiều thường làm mất đồng dạng.');
  topic(36, 'Biến cố là điều được xét trong một phép thử. Nếu các kết quả có khả năng như nhau, xác suất bằng số kết quả thuận lợi chia số kết quả có thể.', [
    ['Mô tả biến cố', 'Liệt kê các kết quả làm biến cố xảy ra.'],
    ['Xác suất', 'Phải xác định các kết quả đồng khả năng; 0 ≤ P(A) ≤ 1.', 'P(A) = số kết quả thuận lợi / số kết quả có thể']
  ], [E('Gieo xúc xắc cân đối. Xác suất xuất hiện số chẵn?', 'Có 6 kết quả như nhau; thuận lợi là 2, 4, 6.', 'P = 3/6.', '1/2.'),
    E('Rút đều một thẻ từ các thẻ 1, 2, 3, 4, 5. Xác suất số lớn hơn 3?', 'Thuận lợi là thẻ 4 và 5: 2 kết quả trong 5.', 'Các thẻ được rút đồng khả năng nên P = 2/5.', '2/5.')],
  Q('Gieo xúc xắc cân đối, xác suất ra 7 là?', ['1/6', '1', '0', '1/7'], 2, 'Không có mặt 7.'), 'Không đếm các nhóm kết quả có khả năng khác nhau như thể chúng đồng khả năng.');
  topic(37, 'Xác suất thực nghiệm là số lần biến cố xảy ra chia số lần thử. Khi thử nhiều lần trong cùng điều kiện, tỉ lệ này thường gần xác suất lí thuyết.', [
    ['Tần suất thực nghiệm', 'Cần n > 0; ghi số lần thuận lợi m và tổng số lần n.', 'P thực nghiệm = m/n'],
    ['So với lí thuyết', 'Sai khác trong mẫu nhỏ là bình thường; thực nghiệm không bảo đảm đúng bằng xác suất lí thuyết.']
  ], [E('Tung đồng xu 80 lần thấy ngửa 46 lần. Tìm xác suất thực nghiệm ngửa.', 'm = 46, n = 80.', '46/80 = 23/40 = 0,575.', '0,575 hay 57,5%.'),
    E('Xúc xắc cân đối: số 6 xuất hiện 18 lần trong 120 lần. So với lí thuyết.', 'Thực nghiệm = 18/120 = 0,15; lí thuyết = 1/6 ≈ 0,167.', 'Thực nghiệm thấp hơn khoảng 0,017; chưa thể kết luận xúc xắc lệch.', '0,15 so với 1/6.')],
  Q('30 lần thử có 9 lần thành công, tần suất là?', ['0,9', '0,3', '3', '9/21'], 1, '9/30 = 0,3.'), 'Không chia số lần thuận lợi cho số lần thất bại.');
  topic(38, 'Hình chóp tam giác đều có đáy là tam giác đều và các cạnh bên bằng nhau. Đường cao vuông góc đáy; trung đoạn là đường cao của một mặt bên.', [
    ['Đặc điểm', 'Ba mặt bên là các tam giác cân bằng nhau; chân đường cao nằm tại tâm đáy.'],
    ['Diện tích, thể tích', 'd là trung đoạn, h là đường cao, p là nửa chu vi đáy.', 'S xung quanh = pd; V = S đáy × h/3']
  ], [E('Chóp tam giác đều cạnh đáy 6 cm, trung đoạn 5 cm. Tính diện tích xung quanh.', 'Nửa chu vi đáy p = (3 × 6)/2 = 9 cm.', 'S xung quanh = pd = 9 × 5.', '45 cm².'),
    E('Chóp tam giác đều có diện tích đáy 24 cm², chiều cao 9 cm. Tính thể tích.', 'Dùng đường cao vuông góc đáy, h = 9.', 'V = 24 × 9/3.', '72 cm³.')],
  Q('Chóp có diện tích đáy 18, cao 5 thì thể tích là?', ['90', '45', '30', '15'], 2, '18 × 5/3 = 30 đơn vị khối.'), 'Trung đoạn không phải chiều cao hình chóp.');
  topic(39, 'Hình chóp tứ giác đều có đáy là hình vuông và các cạnh bên bằng nhau. Bốn mặt bên là tam giác cân bằng nhau; đường cao h vuông góc với đáy.', [
    ['Diện tích', 'Đáy cạnh a, trung đoạn d; diện tích toàn phần bằng diện tích xung quanh cộng diện tích đáy.', 'S xung quanh = 2ad; S toàn phần = 2ad + a²'],
    ['Thể tích', 'h là khoảng cách từ đỉnh đến tâm hình vuông đáy.', 'V = a²h/3']
  ], [E('Chóp tứ giác đều a = 8 cm, d = 5 cm. Tính diện tích toàn phần.', 'S xung quanh = 2 × 8 × 5 = 80 cm²; S đáy = 8² = 64 cm².', 'Cộng 80 + 64.', '144 cm².'),
    E('Chóp tứ giác đều a = 6 cm, h = 4 cm. Tính thể tích.', 'Diện tích đáy 6² = 36 cm².', 'V = 36 × 4/3.', '48 cm³.')],
  Q('Đáy vuông cạnh 3, cao 6, thể tích bằng?', ['54', '27', '18', '9'], 2, '3² × 6/3 = 18.'), 'Không dùng cạnh bên thay h trong công thức thể tích.');

  const activities = {};
  function activity(key, definition, facts, examples, quiz, tip) {
    activities[key] = { definition, intro: 'Thực hành bằng mô hình và bảng tính ngay trên giấy; không cần mạng hay phần mềm ngoài.', goals: ['Lập mô hình đúng điều kiện và đơn vị.', 'Kiểm tra kết quả bằng một cách độc lập.'], theory: facts.map(f => ({ title: f[0], text: f[1], ...(f[2] ? { formula: f[2] } : {}) })), examples, quiz, tip };
  }
  activity('interest', 'Lãi kép là cách cộng lãi vào vốn sau mỗi kì. Với vốn P, lãi suất r mỗi kì không đổi và n kì, số tiền là P(1 + r)^n.', [
    ['Giả thiết', 'Không gửi thêm hay rút tiền; r viết ở dạng thập phân, n là số nguyên không âm.'],
    ['Tính theo kì', 'Số tiền cuối mỗi kì bằng số đầu kì nhân 1 + r.', 'A = P(1 + r)^n']
  ], [E('Gửi 2 000 000 đồng, lãi 5% mỗi năm, nhập lãi cuối năm. Sau 2 năm?', 'Năm 1: 2 000 000 × 1,05 = 2 100 000.', 'Năm 2: 2 100 000 × 1,05 = 2 205 000.', '2 205 000 đồng.'),
    E('Vốn 1 000 000 đồng, lãi kép 10% mỗi kì trong 3 kì. Tổng lãi?', 'Tiền cuối kì = 1 000 000 × 1,1³ = 1 331 000.', 'Trừ vốn: 1 331 000 − 1 000 000.', '331 000 đồng.')],
  Q('Lãi 6% thì hệ số nhân mỗi kì là?', ['0,06', '1,06', '6', '1,6'], 1, 'Giữ 100% vốn và thêm 6% lãi.'), 'Lãi suất và số kì phải cùng đơn vị thời gian.');
  activity('polytool', 'Công cụ đại số có thể khai triển, thu gọn và phân tích đa thức. Kết quả cần được kiểm tra bằng phép biến đổi hoặc thay giá trị, không chỉ tin màn hình.', [
    ['Khai triển', 'Phân phối tích; một lệnh khai triển mô phỏng phép tính trên giấy.'],
    ['Kiểm chứng', 'Khai triển ngược kiểm tra phân tích; thử số chỉ phát hiện sai, không chứng minh đẳng thức cho mọi biến.']
  ], [E('Mô phỏng khai triển (t + 3)(t − 2).', 'Lập bốn tích t², −2t, 3t, −6.', 'Thu gọn −2t + 3t = t.', 't² + t − 6.'),
    E('Kiểm tra kết quả phân tích t² − 6t + 9 = (t − 3)².', 'Khai triển (t − 3)² = t² − 2 × t × 3 + 9.', 'Được đúng t² − 6t + 9 cho mọi t.', 'Kết quả đúng.')],
  Q('Muốn chứng minh kết quả phân tích đúng nên?', ['Chỉ thử t = 0', 'Khai triển ngược', 'Chụp màn hình', 'Bỏ hệ số'], 1, 'Khai triển ngược là kiểm tra đồng nhất.'), 'Ở bản ngoại tuyến này, làm bằng bảng tích thay cho lệnh phần mềm.');
  activity('drawquad', 'Dựng hình cần giữ các điều kiện hình học: song song, vuông góc, bằng nhau. Một hình trông giống hình chữ nhật chưa đủ nếu chưa có điều kiện đúng.', [
    ['Dựng hình chữ nhật', 'Dựng hai cạnh kề vuông góc, rồi dựng hai đường song song để xác định đỉnh còn lại.'],
    ['Kiểm tra hình bình hành', 'Hai cặp cạnh đối song song; khi kéo điểm phải giữ các quan hệ dựng.']
  ], [E('Dựng hình chữ nhật A(0; 0), B(6; 0), C(6; 4). Tìm D.', 'Qua A dựng đường thẳng song song BC: x = 0.', 'Qua C dựng đường song song AB: y = 4; giao điểm là D.', 'D(0; 4).'),
    E('A(0; 0), B(4; 0), D(1; 3). Tìm C để ABCD là hình bình hành.', 'Qua B dựng đường song song AD, độ dời là (1; 3).', 'C = (4 + 1; 0 + 3); CD nằm ngang song song AB.', 'C(5; 3).')],
  Q('Dựng hình chữ nhật cần hai cạnh kề?', ['Chỉ bằng nhau', 'Vuông góc', 'Song song', 'Cùng một đường thẳng'], 1, 'Hai cạnh kề của hình chữ nhật tạo góc 90°.'), 'Dùng thước, êke hoặc tọa độ; không cần tải GeoGebra.');
  activity('climate', 'Phân tích khí hậu dùng các số đo nhiệt độ, lượng mưa, độ ẩm theo cùng thời gian và địa điểm. Cần đọc đơn vị và không lẫn tổng lượng mưa với nhiệt độ trung bình.', [
    ['Bảng thời gian', 'Dùng đoạn thẳng cho nhiệt độ, cột cho lượng mưa; dữ liệu dưới đây là giả lập để học, không phải số liệu khí hậu thực.'],
    ['Đại lượng', 'Biên độ nhiệt bằng nhiệt độ lớn nhất trừ nhỏ nhất; tổng lượng mưa bằng tổng các tháng.']
  ], [E('Nhiệt độ giả lập ba tháng là 18, 24, 27 °C. Tính trung bình và biên độ.', 'Trung bình = (18 + 24 + 27)/3 = 23 °C.', 'Biên độ = 27 − 18.', 'Trung bình 23 °C; biên độ 9 °C.'),
    E('Lượng mưa giả lập ba tháng là 40, 80, 120 mm. Tháng cuối chiếm bao nhiêu tổng?', 'Tổng 40 + 80 + 120 = 240 mm.', 'Tỉ lệ tháng cuối = 120/240 = 1/2.', '50%.')],
  Q('Biên độ nhiệt của 20, 23, 28 °C là?', ['23 °C', '8 °C', '28 °C', '71 °C'], 1, '28 − 20 = 8 °C.'), 'Không suy ra khí hậu cả năm chỉ từ ba tháng giả lập.');
  activity('finance', 'Mô hình tài chính bậc nhất có dạng T = ax + b khi mỗi đơn vị có cùng giá a và khoản cố định b. Phải nêu rõ phạm vi, đơn vị và chi phí chưa tính.', [
    ['Tổng tiền', 'Phí cố định cộng đơn giá nhân số đơn vị; x không âm và có thể phải là số nguyên.'],
    ['Ngân sách', 'Lập phương trình tại mức tiền cần đạt; kiểm tra phương án có đáp ứng ngân sách không.']
  ], [E('In tài liệu: phí mở đơn 10 nghìn đồng, mỗi trang 2 nghìn. In 15 trang hết bao nhiêu?', 'T = 2x + 10, tính bằng nghìn đồng.', 'T(15) = 2 × 15 + 10.', '40 nghìn đồng.'),
    E('Cùng biểu giá, có 70 nghìn đồng thì in được bao nhiêu trang?', 'Đặt x nguyên không âm, 2x + 10 = 70.', '2x = 60 nên x = 30; thay lại được 70.', '30 trang.')],
  Q('T = 5x + 20, khoản cố định là?', ['5', 'x', '20', '25'], 2, '20 không phụ thuộc số đơn vị x.'), 'Mô hình đơn giản bỏ qua giảm giá và các phụ phí không nêu.');
  activity('measure', 'Có thể đo gián tiếp bằng Thalès, tam giác đồng dạng hoặc Pythagore khi đã bảo đảm song song hay vuông góc. Mọi độ dài phải cùng đơn vị.', [
    ['Bóng nắng', 'Các tia nắng song song, vật và cọc đều vuông góc mặt đất phẳng nên hai tam giác đồng dạng.'],
    ['Khoảng cách', 'Đặt mô hình tam giác và kiểm tra góc vuông trước khi dùng Pythagore.']
  ], [E('Cọc cao 1,5 m có bóng 2 m; cây có bóng 8 m cùng lúc trên mặt phẳng. Tìm chiều cao cây.', 'Cọc và cây thẳng đứng, tia nắng song song nên h/8 = 1,5/2.', 'h = 8 × 1,5/2.', '6 m.'),
    E('Đường đi vuông góc gồm hai đoạn 9 m và 12 m. Khoảng cách thẳng giữa hai đầu?', 'Hai đoạn là cạnh góc vuông, d² = 9² + 12² = 225.', 'd > 0 nên d = √225.', '15 m.')],
  Q('Cọc cao 2 m bóng 3 m, cây bóng 12 m cùng điều kiện thì cây cao?', ['6 m', '8 m', '10 m', '18 m'], 1, '12 × 2/3 = 8 m.'), 'Không đo bóng ở hai thời điểm có hướng nắng khác nhau.');
  activity('rationaltool', 'Thực hành đại số và đồ thị cần lưu điều kiện xác định của phân thức, kiểm tra nghiệm phương trình và chọn hai điểm đúng để vẽ đường thẳng.', [
    ['Phân thức và nghiệm', 'Rút gọn không xóa giá trị loại; nghiệm phải thỏa biểu thức ban đầu.'],
    ['Đồ thị', 'Lập bảng tọa độ và kiểm tra một điểm thứ ba thay vì chỉ tin nét vẽ.']
  ], [E('Rút gọn (x² − 9)/(x − 3) và tính tại x = 4.', 'Điều kiện x khác 3; phân tích tử thành (x − 3)(x + 3).', 'Rút gọn x + 3; tại x = 4 được 7.', 'x + 3, x khác 3; giá trị 7.'),
    E('Vẽ y = −x + 3 rồi tìm giao với y = x + 1.', 'Đường thứ nhất qua (0; 3), (3; 0). Giải −x + 3 = x + 1.', '2x = 2 nên x = 1, y = 2; kiểm tra hai công thức.', 'Giao điểm (1; 2).')],
  Q('Sau rút gọn (x² − 1)/(x − 1), giá trị x = 1?', ['Được phép', 'Vẫn bị loại', 'Bằng 2', 'Bằng 0'], 1, 'Mẫu ban đầu bằng 0 nên không xác định.'), 'Thực hành trên giấy và hình tọa độ ngoại tuyến tương đương thao tác kiểm chứng.');
  activity('random', 'Mô phỏng ngẫu nhiên tạo nhiều lần thử theo mô hình đã chọn. Tần suất một biến cố bằng số lần xảy ra chia tổng số lần thử, không nhất thiết bằng xác suất lí thuyết.', [
    ['Mô hình', 'Đánh số từng bóng cùng kích thước; chọn đều một số để mỗi bóng có cùng cơ hội. Trả bóng lại sau mỗi lần.'],
    ['Bảng kiểm đếm', 'Ghi kết quả rồi đếm các lần thuận lợi; mẫu thử hữu hạn có dao động.']
  ], [E('Túi có 3 bóng xanh và 2 bóng vàng cùng kích thước. Chọn đều một bóng rồi trả lại. P(xanh)?', 'Năm bóng đồng khả năng, ba bóng thuận lợi.', 'Xác suất lí thuyết = 3/5.', '0,6.'),
    E('Mô phỏng 50 lần, xanh xuất hiện 28 lần. So sánh với 0,6.', 'Tần suất = 28/50 = 0,56.', 'Chênh lệch 0,6 − 0,56 = 0,04; không ép bảng kết quả bằng lí thuyết.', 'Thực nghiệm 0,56, thấp hơn 0,04.')],
  Q('Muốn các lần thử giữ nguyên xác suất nên?', ['Không trả bóng', 'Trả bóng lại và trộn', 'Chỉ chọn xanh', 'Bỏ bóng vàng'], 1, 'Thành phần túi không đổi sau mỗi lần.'), 'Có thể dùng bảng kết quả trên giấy thay Excel; không cần phụ thuộc mạng.');

  const sourceTopics = { ...topics };
  const mapping = { 7:8, 8:9, 9:10, 10:11, 11:12, 12:13, 13:14, 14:15, 15:16, 16:17, 17:18, 18:19, 19:20, 20:21, 21:22, 22:23, 23:24, 24:25, 25:26, 26:27, 27:28, 28:29, 29:30, 31:36, 32:37, 33:31, 34:32, 35:33, 36:34, 37:35 };
  Object.keys(mapping).forEach(n => { topics[n] = sourceTopics[mapping[n]]; });
  topics[6] = {
    ...sourceTopics[7],
    definition: 'Hằng đẳng thức đúng với mọi giá trị của biến. Hiệu hai bình phương là tích hiệu và tổng; bình phương tổng hoặc hiệu gồm hai bình phương và hai lần tích.',
    theory: [sourceTopics[6].theory[0], ...sourceTopics[7].theory],
    examples: [sourceTopics[6].examples[0], sourceTopics[7].examples[0]]
  };
  topic(30, 'Kết quả có thể là mỗi kết quả của một phép thử. Kết quả thuận lợi cho biến cố là kết quả làm biến cố đó xảy ra; cần liệt kê không trùng, không sót.', [
    ['Không gian kết quả', 'Mô tả rõ phép thử và mức độ ghi nhận, chẳng hạn mặt của xúc xắc hoặc cặp mặt khi tung hai đồng xu.'],
    ['Thuận lợi', 'Lọc kết quả theo đúng điều kiện của biến cố; một kết quả có thể thuận lợi cho nhiều biến cố khác nhau.']
  ], [E('Tung hai đồng xu, ghi ngửa N và sấp S theo thứ tự. Liệt kê kết quả có thể và thuận lợi cho đúng một ngửa.', 'Các kết quả có thể: NN, NS, SN, SS.', 'Đúng một ngửa xảy ra ở NS hoặc SN.', '4 kết quả có thể; 2 thuận lợi: NS, SN.'),
    E('Rút một thẻ từ 1 đến 6. Liệt kê kết quả thuận lợi cho số nguyên tố.', 'Kiểm tra các số: 2, 3, 5 chỉ có hai ước dương.', '1 không nguyên tố; 4, 6 là hợp số.', '2, 3, 5.')],
  Q('Gieo xúc xắc, biến cố số nhỏ hơn 3 có kết quả thuận lợi nào?', ['1, 2', '1, 2, 3', '0, 1, 2', '3, 4, 5, 6'], 0, 'Các mặt có số 1 đến 6; nhỏ hơn 3 là 1 và 2.'), 'NS và SN là hai kết quả khác nhau nếu có ghi thứ tự đồng xu.');
  const structures = {
    1: [
      ['Chương I. Đa thức', [[1,'Đơn thức',5],[2,'Đa thức',11],[3,'Phép cộng và phép trừ đa thức',15],[null,'Luyện tập chung',17,'review',[1,2,3]],[4,'Phép nhân đa thức',19],[5,'Phép chia đa thức cho đơn thức',22],[null,'Luyện tập chung',25,'review',[4,5]],[null,'Bài tập cuối chương I',27,'review',[1,2,3,4,5]]]],
      ['Chương II. Hằng đẳng thức đáng nhớ và ứng dụng', [[6,'Hiệu hai bình phương. Bình phương của một tổng hay một hiệu',29],[7,'Lập phương của một tổng. Lập phương của một hiệu',34],[8,'Tổng và hiệu hai lập phương',37],[null,'Luyện tập chung',40,'review',[6,7,8]],[9,'Phân tích đa thức thành nhân tử',42],[null,'Luyện tập chung',45,'review',[6,9]],[null,'Bài tập cuối chương II',47,'review',[6,7,8,9]]]],
      ['Chương III. Tứ giác', [[10,'Tứ giác',48],[11,'Hình thang cân',52],[null,'Luyện tập chung',56,'review',[10,11]],[12,'Hình bình hành',57],[null,'Luyện tập chung',62,'review',[12]],[13,'Hình chữ nhật',64],[14,'Hình thoi và hình vuông',67],[null,'Luyện tập chung',73,'review',[13,14]],[null,'Bài tập cuối chương III',74,'review',[10,11,12,13,14]]]],
      ['Chương IV. Định lí Thalès', [[15,'Định lí Thalès trong tam giác',76],[16,'Đường trung bình của tam giác',81],[17,'Tính chất đường phân giác của tam giác',84],[null,'Luyện tập chung',87,'review',[15,16,17]],[null,'Bài tập cuối chương IV',89,'review',[15,16,17]]]],
      ['Chương V. Dữ liệu và biểu đồ', [[18,'Thu thập và phân loại dữ liệu',90],[19,'Biểu diễn dữ liệu bằng bảng, biểu đồ',93],[20,'Phân tích số liệu thống kê dựa vào biểu đồ',99],[null,'Luyện tập chung',106,'review',[18,19,20]],[null,'Bài tập cuối chương V',109,'review',[18,19,20]]]],
      ['Hoạt động thực hành trải nghiệm', [[null,'Công thức lãi kép',111,'activity','interest'],[null,'Thực hiện tính toán trên đa thức với phần mềm GeoGebra',113,'activity','polytool'],[null,'Vẽ hình đơn giản với phần mềm GeoGebra',115,'activity','drawquad'],[null,'Phân tích đặc điểm khí hậu Việt Nam',120,'activity','climate']]]
    ],
    2: [
      ['Chương VI. Phân thức đại số', [[21,'Phân thức đại số',4],[22,'Tính chất cơ bản của phân thức đại số',8],[null,'Luyện tập chung',13,'review',[21,22]],[23,'Phép cộng và phép trừ phân thức đại số',15],[24,'Phép nhân và phép chia phân thức đại số',20],[null,'Luyện tập chung',23,'review',[23,24]],[null,'Bài tập cuối chương VI',25,'review',[21,22,23,24]]]],
      ['Chương VII. Phương trình bậc nhất và hàm số bậc nhất', [[25,'Phương trình bậc nhất một ẩn',27],[26,'Giải bài toán bằng cách lập phương trình',33],[null,'Luyện tập chung',37,'review',[25,26]],[27,'Khái niệm hàm số và đồ thị của hàm số',40],[28,'Hàm số bậc nhất và đồ thị của hàm số bậc nhất',47],[29,'Hệ số góc của đường thẳng',51],[null,'Luyện tập chung',55,'review',[27,28,29]],[null,'Bài tập cuối chương VII',57,'review',[25,26,27,28,29]]]],
      ['Chương VIII. Mở đầu về tính xác suất của biến cố', [[30,'Kết quả có thể và kết quả thuận lợi',59],[31,'Cách tính xác suất của biến cố bằng tỉ số',63],[32,'Mối liên hệ giữa xác suất thực nghiệm với xác suất và ứng dụng',67],[null,'Luyện tập chung',74,'review',[30,31,32]],[null,'Bài tập cuối chương VIII',76,'review',[30,31,32]]]],
      ['Chương IX. Tam giác đồng dạng', [[33,'Hai tam giác đồng dạng',78],[34,'Ba trường hợp đồng dạng của hai tam giác',83],[null,'Luyện tập chung',91,'review',[33,34]],[35,'Định lí Pythagore và ứng dụng',93],[36,'Các trường hợp đồng dạng của hai tam giác vuông',98],[37,'Hình đồng dạng',104],[null,'Luyện tập chung',108,'review',[35,36,37]],[null,'Bài tập cuối chương IX',110,'review',[33,34,35,36,37]]]],
      ['Chương X. Một số hình khối trong thực tiễn', [[38,'Hình chóp tam giác đều',112],[39,'Hình chóp tứ giác đều',117],[null,'Luyện tập chung',121,'review',[38,39]],[null,'Bài tập cuối chương X',123,'review',[38,39]]]],
      ['Hoạt động thực hành trải nghiệm', [[null,'Một vài ứng dụng của hàm số bậc nhất trong tài chính',125,'activity','finance'],[null,'Ứng dụng định lí Thalès, định lí Pythagore và tam giác đồng dạng để đo chiều cao, khoảng cách',128,'activity','measure'],[null,'Thực hành tính toán trên phân thức đại số và vẽ đồ thị hàm số với phần mềm GeoGebra',130,'activity','rationaltool'],[null,'Mô tả thí nghiệm ngẫu nhiên với phần mềm Excel',133,'activity','random']]],
      ['Bài tập ôn tập cuối năm', [[null,'Bài tập ôn tập cuối năm',135,'review',[9,15,22,25,28,34,35,31,39]]]]
    ]
  };
  // Contents are kept separately from teaching material so printed pagination is stable.
  function review(numbers) {
    const selected = numbers.map(n => topics[n]);
    return {
      definition: selected[0].definition,
      intro: 'Ôn các mối liên hệ: ' + selected.map(t => t.theory[0].title.toLowerCase()).join(', ') + '. Sắp xếp điều kiện trước khi chọn phương pháp.',
      goals: ['Kết nối ' + selected[0].theory[0].title.toLowerCase() + ' với ' + selected[selected.length - 1].theory[0].title.toLowerCase() + '.', 'Trình bày lời giải và kiểm tra điều kiện, đơn vị.'],
      theory: selected.length === 1 ? selected[0].theory : selected.slice(0, 4).map(t => ({ title: t.theory[0].title, text: t.definition, ...(t.theory[0].formula ? { formula: t.theory[0].formula } : {}) })),
      examples: [selected[0].examples[0], selected[selected.length - 1].examples[1]],
      quiz: selected[Math.floor(selected.length / 2)].quiz,
      tip: selected[selected.length - 1].tip
    };
  }
  const grades = {};
  for (const volume of [1, 2]) {
    grades[volume] = {
      title: 'Tập ' + volume, grade: 8, volume,
      chapters: structures[volume].map(([title, rows], ci) => ({
        id: `g8-v${volume}-c${ci + 1}`, title,
        lessons: rows.map(([number, name, page, kind = 'lesson', refs], li) => ({
          id: number === null ? `g8-v${volume}-c${ci + 1}-${kind}-${li + 1}` : `g8-v${volume}-b${number}`,
          number, title: name, page, kind,
          ...(kind === 'activity' ? activities[refs] : kind === 'review' ? review(refs) : topics[number])
        }))
      }))
    };
  }
  window.MATH_GRADES[8] = grades;
})();
