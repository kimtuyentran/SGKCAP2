(function () {
  'use strict';
  const m = (question, options, answer, explanation, exercise, page) =>
    ({ question, options, answer, explanation, source: { exercise, page } });
  const t = (statement, answer, explanation, exercise, page) =>
    ({ statement, answer, explanation, source: { exercise, page } });
  const s = (question, accepted, explanation, exercise, page) =>
    ({ question, accepted, explanation, source: { exercise, page } });

  const bank = {
    'g7-v1-b1': {
      multipleChoice: [
        m('Tìm số đối của −0,75.', ['−0,75', '0,75', '−4/3', '4/3'], 1, 'Hai số đối nhau có tổng bằng 0: −0,75 + 0,75 = 0.', '1.2a', 9),
        m('So sánh −2,5 và −2,125.', ['−2,5 > −2,125', '−2,5 = −2,125', '−2,5 < −2,125', 'Không thể so sánh'], 2, '−2,500 < −2,125 vì số âm có phần trị tuyệt đối lớn hơn thì nhỏ hơn.', '1.5a', 9),
      ],
      trueFalse: [
        t('Số 0,25 thuộc tập hợp các số hữu tỉ.', true, '0,25 = 1/4 là tỉ số của hai số nguyên với mẫu khác 0.', '1.1a', 9),
        t('−2,5 lớn hơn −2,125.', false, '−2,5 = −2,500 < −2,125.', '1.5a', 9),
      ],
      shortAnswer: [
        s('Viết −0,625 dưới dạng phân số tối giản có mẫu dương.', ['-5/8', '−5/8'], '−0,625 = −625/1000 = −5/8.', '1.4a', 9),
        s('Số đối của −0,75 là bao nhiêu?', ['0.75', '0,75', '3/4'], 'Đổi dấu được 0,75 = 3/4.', '1.2a', 9),
      ],
    },
    'g7-v1-b2': {
      multipleChoice: [
        m('Ngăn sách dài 120 cm; mỗi cuốn dày 2,4 cm. Ngăn chứa nhiều nhất bao nhiêu cuốn như vậy?', ['48', '50', '52', '288'], 1, '120 : 2,4 = 50 cuốn.', '1.11', 13),
        m('Tính −0,32 · (−0,875).', ['−0,28', '0,028', '0,28', '2,8'], 2, 'Hai thừa số âm cho tích dương; 0,32 · 0,875 = 0,28.', '1.7c', 13),
      ],
      trueFalse: [
        t('−0,32 · (−0,875) = −0,28.', false, 'Tích hai số âm là số dương, bằng 0,28.', '1.7c', 13),
        t('Ngăn sách dài 120 cm chứa vừa 50 cuốn, mỗi cuốn dày 2,4 cm.', true, '50 · 2,4 = 120 cm.', '1.11', 13),
      ],
      shortAnswer: [
        s('Tính −0,32 · (−0,875).', ['0.28', '0,28', '7/25'], '0,32 · 0,875 = (8/25) · (7/8) = 7/25.', '1.7c', 13),
        s('Ngăn sách dài 120 cm chứa nhiều nhất bao nhiêu cuốn sách dày 2,4 cm?', ['50'], '120 : 2,4 = 50.', '1.11', 13),
      ],
    },
    'g7-v1-b3': {
      multipleChoice: [
        m('Viết 125 dưới dạng lũy thừa của 5.', ['5²', '5³', '5⁴', '5⁵'], 1, '5 · 5 · 5 = 125.', '1.18 (125)', 18),
        m('Viết 3 125 dưới dạng lũy thừa của 5.', ['5²', '5³', '5⁴', '5⁵'], 3, '5⁴ = 625 và 625 · 5 = 3 125.', '1.18 (3125)', 18),
      ],
      trueFalse: [
        t('125 = 5³.', true, '5³ = 5 · 5 · 5 = 125.', '1.18 (125)', 18),
        t('3 125 = 5⁴.', false, '5⁴ = 625; 3 125 = 5⁵.', '1.18 (3125)', 18),
      ],
      shortAnswer: [
        s('Tìm số mũ n để 125 = 5^n.', ['3'], '5³ = 125 nên n = 3.', '1.18 (125)', 18),
        s('Tìm số mũ n để 3 125 = 5^n.', ['5'], '5⁵ = 3 125 nên n = 5.', '1.18 (3125)', 18),
      ],
    },
    'g7-v1-b4': {
      multipleChoice: [
        m('Tính −1,2 + (−0,8) + 0,25 + 5,75.', ['−8', '2', '4', '6'], 2, 'Gộp −1,2 − 0,8 = −2 và 0,25 + 5,75 = 6; tổng bằng 4.', '1.28a', 22),
        m('Trong Luyện tập 2, tìm x biết x + 7,25 = 15.', ['7,75', '22,25', '8,25', '−7,75'], 0, 'x = 15 − 7,25 = 7,75.', 'Luyện tập 2a', 22),
      ],
      trueFalse: [
        t('−1,2 + (−0,8) + 0,25 + 5,75 = 4.', true, 'Hai nhóm có tổng −2 và 6; −2 + 6 = 4.', '1.28a', 22),
        t('Một bánh chưng nặng 0,8 kg gồm 0,5 kg gạo, 0,125 kg đậu, 0,04 kg lá và thịt còn lại. Thịt nặng 0,235 kg.', false, 'Thịt nặng 0,8 − 0,5 − 0,125 − 0,04 = 0,135 kg.', 'Vận dụng (bánh chưng)', 22),
      ],
      shortAnswer: [
        s('Bánh chưng nặng 0,8 kg gồm 0,5 kg gạo, 0,125 kg đậu, 0,04 kg lá và thịt còn lại. Khối lượng thịt là bao nhiêu kg?', ['0.135', '0,135', '27/200'], '0,8 − (0,5 + 0,125 + 0,04) = 0,135.', 'Vận dụng (bánh chưng)', 22),
        s('Trong Luyện tập 2, tìm x biết x + 7,25 = 15.', ['7.75', '7,75', '31/4'], 'Chuyển vế: x = 15 − 7,25 = 7,75.', 'Luyện tập 2a', 22),
      ],
    },
    'g7-v1-b5': {
      multipleChoice: [
        m('Viết gọn số thập phân 0,010101… bằng kí hiệu chu kì.', ['0,(1)', '0,0(1)', '0,(01)', '0,01'], 2, 'Nhóm 01 lặp lại từ ngay sau dấu phẩy.', '2.2', 28),
        m('Chữ số thập phân thứ năm của 3,2(31) là gì?', ['1', '2', '3', '5'], 0, '3,2(31) = 3,231313…; năm chữ số đầu là 2, 3, 1, 3, 1.', '2.3 (chữ số)', 28),
      ],
      trueFalse: [
        t('−6,725 là số thập phân hữu hạn.', true, 'Biểu diễn đã cho kết thúc sau ba chữ số thập phân.', '2.1 (−6,725)', 28),
        t('Làm tròn 3,2(31) đến chữ số thập phân thứ năm được 3,23132.', false, 'Chữ số thứ sáu là 3 < 5 nên giữ nguyên chữ số thứ năm; kết quả là 3,23131.', '2.3 (làm tròn)', 28),
      ],
      shortAnswer: [
        s('Làm tròn 3,14159 đến chữ số thập phân thứ ba.', ['3.142', '3,142'], 'Chữ số thứ tư là 5 nên tăng chữ số thứ ba từ 1 lên 2.', '2.5a', 28),
        s('Chữ số thập phân thứ năm của 3,2(31) là bao nhiêu?', ['1'], 'Dãy chữ số thập phân là 2, 3, 1, 3, 1, 3,…', '2.3 (chữ số)', 28),
      ],
    },
    'g7-v1-b6': {
      multipleChoice: [
        m('Biết 153² = 23 409. Căn bậc hai số học của 23 409 là gì?', ['−153', '153', '306', '±153'], 1, '153 không âm và có bình phương bằng 23 409.', '2.6', 32),
        m('Căn bậc hai số học của 129 600 là gì?', ['36', '180', '360', '3 600'], 2, '129 600 = 1 296 · 100 = 36² · 10² = 360².', '2.8', 32),
      ],
      trueFalse: [
        t('Căn bậc hai số học của 121 bằng −11.', false, 'Căn bậc hai số học không âm nên bằng 11.', '2.7d', 32),
        t('Hình vuông có diện tích 81 dm² có cạnh dài 9 dm.', true, 'Cạnh dài √81 = 9 dm.', '2.9a', 32),
      ],
      shortAnswer: [
        s('Tính căn bậc hai số học của 129 600.', ['360'], '360² = 129 600 và 360 ≥ 0.', '2.8', 32),
        s('Lát sân hình vuông diện tích 100 m² bằng gạch vuông cạnh 50 cm. Bỏ qua mạch ghép, cần bao nhiêu viên?', ['400'], '50 cm = 0,5 m; một viên có diện tích 0,25 m². Cần 100 : 0,25 = 400 viên.', '2.12', 32),
      ],
    },
    'g7-v1-b7': {
      multipleChoice: [
        m('Tính |−3,5|.', ['−3,5', '0', '3,5', '7'], 2, 'Giá trị tuyệt đối của số âm là số đối của nó.', '2.16a', 36),
        m('Tập nghiệm thực của |x| = 2,5 là gì?', ['{2,5}', '{−2,5}', '{0; 2,5}', '{−2,5; 2,5}'], 3, 'Hai điểm cách 0 một khoảng 2,5 biểu diễn −2,5 và 2,5.', '2.18', 36),
      ],
      trueFalse: [
        t('Với b = −4,1, ta có |b| = 4,1.', true, 'b âm nên |b| = −b = 4,1.', '2.17b', 36),
        t('Phương trình |x| = 2,5 chỉ có một nghiệm thực.', false, 'Cả x = 2,5 và x = −2,5 đều thỏa mãn.', '2.18', 36),
      ],
      shortAnswer: [
        s('Tính |−3,5|.', ['3.5', '3,5', '7/2'], '|−3,5| = 3,5.', '2.16a', 36),
        s('Có bao nhiêu số thực x thỏa mãn |x| = 2,5?', ['2'], 'Hai nghiệm là −2,5 và 2,5.', '2.18', 36),
      ],
    },
    'g7-v1-b8': {
      multipleChoice: [
        m('Góc xOy = 60°, Om đối với Ox. Góc yOm bằng bao nhiêu?', ['30°', '60°', '120°', '180°'], 2, 'Hai góc xOy và yOm kề bù: yOm = 180° − 60° = 120°.', '3.3b', 45),
        m('Góc xOy = 60°, Om đối với Ox, Ot là phân giác của góc xOy. Góc tOm bằng bao nhiêu?', ['30°', '90°', '120°', '150°'], 3, 'xOt = 30°; tOm = 180° − 30° = 150°.', '3.3c (tOm)', 45),
      ],
      trueFalse: [
        t('Góc xOy = 60°, Om đối với Ox thì xOy và yOm là hai góc kề bù.', true, 'Hai góc chung cạnh Oy, hai cạnh Ox và Om là hai tia đối nhau.', '3.3a', 45),
        t('Góc xOy = 60° và Ot là phân giác của góc xOy thì tOy = 60°.', false, 'tOy = 60° : 2 = 30°.', '3.3c (tOy)', 45),
      ],
      shortAnswer: [
        s('Góc xOy = 60°, Om đối với Ox. Tính số đo góc yOm theo độ.', ['120'], '180 − 60 = 120.', '3.3b', 45),
        s('Góc xOy = 60°, Ot là phân giác của góc xOy. Tính số đo góc tOy theo độ.', ['30'], '60 : 2 = 30.', '3.3c (tOy)', 45),
      ],
    },
    'g7-v1-b9': {
      multipleChoice: [
        m('Các góc MEF và EMN là hai góc so le trong của EF, MN với cát tuyến EM và đều bằng 40°. Kết luận nào đúng?', ['EF vuông góc MN', 'EF song song MN', 'EF trùng MN', 'EM song song EF'], 1, 'Hai góc so le trong bằng nhau là dấu hiệu nhận biết EF song song MN.', '3.7', 49),
        m('Điểm A không thuộc đường thẳng d. Khi thực hiện yêu cầu vẽ đường thẳng d′ qua A song song d, đường thẳng nào phù hợp?', ['Đường qua A cắt d', 'Chính đường thẳng d', 'Đường qua A không có điểm chung với d', 'Đường qua A vuông góc d'], 2, 'd′ phải đi qua A và không cắt d để song song với d.', '3.9', 49),
      ],
      trueFalse: [
        t('Góc MEF và EMN ở vị trí so le trong của EF, MN với cát tuyến EM, cùng bằng 40°, nên EF song song MN.', true, 'Áp dụng dấu hiệu hai góc so le trong bằng nhau.', '3.7', 49),
        t('Điểm A không thuộc d; có thể chọn chính d làm đường thẳng d′ qua A song song d.', false, 'd không đi qua A nên không đáp ứng yêu cầu.', '3.9', 49),
      ],
      shortAnswer: [
        s('Trong bài 3.7, hai góc so le trong MEF và EMN đều bằng 40°. Tổng số đo hai góc này theo độ là bao nhiêu?', ['80'], '40 + 40 = 80.', '3.7 (hai góc)', 49),
        s('Điểm A không thuộc đường thẳng d. Có bao nhiêu đường thẳng qua A song song d?', ['1'], 'Chỉ có một đường thẳng qua A song song d.', '3.9', 49),
      ],
    },
    'g7-v1-b10': {
      multipleChoice: [
        m('Cho tam giác ABC. Có bao nhiêu đường thẳng a đi qua A và song song BC?', ['0', '1', '2', 'Vô số'], 1, 'A không thuộc BC nên theo tiên đề Euclid chỉ có một đường thẳng a.', '3.22 (đường a)', 54),
        m('Cho tam giác ABC. Có bao nhiêu đường thẳng b đi qua B và song song AC?', ['0', '2', 'Vô số', '1'], 3, 'B không thuộc AC nên chỉ có một đường thẳng b.', '3.22 (đường b)', 54),
      ],
      trueFalse: [
        t('Trong tam giác ABC, chỉ có một đường thẳng đi qua A và song song BC.', true, 'Áp dụng tiên đề Euclid vì A nằm ngoài BC.', '3.22 (đường a)', 54),
        t('Trong tam giác ABC, có hai đường thẳng phân biệt đi qua B và cùng song song AC.', false, 'Tiên đề Euclid chỉ cho một đường thẳng như vậy.', '3.22 (đường b)', 54),
      ],
      shortAnswer: [
        s('Tam giác ABC: có bao nhiêu đường thẳng đi qua A song song BC?', ['1'], 'A không nằm trên BC; đường song song qua A là duy nhất.', '3.22 (đường a)', 54),
        s('Tam giác ABC: có bao nhiêu đường thẳng đi qua B song song AC?', ['1'], 'B không nằm trên AC; đường song song qua B là duy nhất.', '3.22 (đường b)', 54),
      ],
    },
    'g7-v1-b11': {
      multipleChoice: [
        m('Hai đường thẳng phân biệt a, b cùng vuông góc với c. Kết luận cần chứng minh trong bài 3.24 là gì?', ['a cắt b', 'a vuông góc b', 'a song song b', 'a trùng b'], 2, 'c tạo với a và b hai góc đồng vị đều 90°, nên a song song b.', '3.24', 57),
        m('a song song b và c vuông góc a. Theo bài 3.25, góc tạo bởi c và b bằng bao nhiêu?', ['0°', '45°', '180°', '90°'], 3, 'Góc đồng vị với góc vuông tại giao điểm c và a cũng bằng 90°.', '3.25', 57),
      ],
      trueFalse: [
        t('Góc xOy không bẹt; nếu Ot là phân giác của góc xOy thì xOt = tOy.', true, 'Đây là tính chất của tia phân giác, đúng với khẳng định (1).', '3.26 (1)', 57),
        t('Góc xOy không bẹt; chỉ cần xOt = tOy thì Ot luôn là phân giác của góc xOy, không cần xét vị trí của tia Ot.', false, 'Tia đối của tia phân giác cũng tạo hai góc bằng nhau nhưng nằm ngoài góc xOy.', '3.26 (2)', 57),
      ],
      shortAnswer: [
        s('a song song b, c vuông góc a. Góc tạo bởi c và b bằng bao nhiêu độ?', ['90'], 'c cũng vuông góc b nên góc bằng 90°.', '3.25', 57),
        s('Góc xOy không bẹt. Trong hai khẳng định: (1) Ot là phân giác thì xOt = tOy; (2) xOt = tOy thì Ot là phân giác, có bao nhiêu khẳng định đúng nếu không thêm điều kiện Ot nằm trong góc?', ['1'], '(1) đúng; (2) sai vì có thể lấy tia đối của tia phân giác.', '3.26 (1), (2)', 57),
      ],
    },
    'g7-v1-b12': {
      multipleChoice: [
        m('Tam giác ABC trong bài 4.2 có góc A = 50°, góc C = 40°. Đây là tam giác gì?', ['Tam giác nhọn', 'Tam giác vuông', 'Tam giác tù', 'Tam giác đều'], 1, 'B = 180° − 50° − 40° = 90°.', '4.2 (ABC)', 62),
        m('Tam giác DEF trong bài 4.2 có góc E = 55°, góc F = 63°. Góc D bằng bao nhiêu?', ['55°', '63°', '62°', '118°'], 2, 'D = 180° − 55° − 63° = 62°.', '4.2 (DEF)', 62),
      ],
      trueFalse: [
        t('Tam giác có hai góc 50° và 30° trong bài 4.2 là tam giác tù.', true, 'Góc còn lại bằng 180° − 50° − 30° = 100° > 90°.', '4.2 (MNP)', 62),
        t('Tam giác DEF có E = 55° và F = 63° là tam giác vuông.', false, 'D = 62°; cả ba góc đều nhỏ hơn 90° nên tam giác nhọn.', '4.2 (DEF)', 62),
      ],
      shortAnswer: [
        s('Tam giác ABC có A = 50°, C = 40°. Tính góc B theo độ.', ['90'], '180 − 50 − 40 = 90.', '4.2 (ABC)', 62),
        s('Tam giác trong bài 4.2 có hai góc 50° và 30°. Góc còn lại bằng bao nhiêu độ?', ['100'], '180 − 50 − 30 = 100.', '4.2 (MNP)', 62),
      ],
    },
    'g7-v1-b13': {
      multipleChoice: [
        m('Cho AB = CB, AD = CD, góc DAB = 90°, góc BDC = 30°. Từ hai tam giác ABD và CBD, tính góc ADB.', ['15°', '30°', '60°', '90°'], 1, 'ABD = CBD theo c.c.c; góc ADB tương ứng với CDB, bằng 30°.', '4.6a (góc tương ứng)', 67),
        m('Cho AB = CB, AD = CD, DAB = 90°, BDC = 30°. Tính góc ABD.', ['30°', '90°', '60°', '120°'], 2, 'ABD = CBD theo c.c.c nên ADB = 30°; ABD = 180° − 90° − 30° = 60°.', '4.6a (tam giác ABD)', 67),
      ],
      trueFalse: [
        t('AB = CB, AD = CD thì hai tam giác ABD và CBD bằng nhau theo c.c.c.', true, 'Ba cặp cạnh bằng nhau là AB = CB, AD = CD và BD chung.', '4.6a', 67),
        t('AB = CB, AD = CD, DAB = 90°, BDC = 30° thì góc DCB bằng 30°.', false, 'DAB tương ứng với DCB, nên DCB = 90°.', '4.6a (góc tương ứng)', 67),
      ],
      shortAnswer: [
        s('AB = CB, AD = CD, DAB = 90°, BDC = 30°. Tính góc DCB theo độ.', ['90'], 'Hai tam giác ABD và CBD bằng nhau; góc DCB bằng góc DAB = 90°.', '4.6a (góc tương ứng)', 67),
        s('AB = CB, AD = CD, DAB = 90°, BDC = 30°. Tính góc ABD theo độ.', ['60'], 'ADB = BDC = 30°; ABD = 180° − 90° − 30° = 60°.', '4.6a (tam giác ABD)', 67),
      ],
    },
    'g7-v1-b14': {
      multipleChoice: [
        m('AC và BD cắt nhau tại O; OA = OC, OB = OD. Hai tam giác AOB và COD bằng nhau theo trường hợp nào?', ['c.c.c từ dữ kiện trực tiếp', 'c.g.c', 'g.c.g từ dữ kiện trực tiếp', 'Chỉ có hai cạnh nên chưa kết luận'], 1, 'OA = OC, OB = OD và AOB = COD là hai góc đối đỉnh xen giữa hai cạnh.', '4.13a (AOB, COD)', 73),
        m('AC và BD cắt nhau tại O; OA = OC, OB = OD. Cạnh AD bằng cạnh nào?', ['AB', 'AC', 'BC', 'BD'], 2, 'AOD = COB theo c.g.c nên AD = CB.', '4.13a (AOD, COB)', 73),
      ],
      trueFalse: [
        t('AC và BD cắt nhau tại O; OA = OC, OB = OD thì tam giác AOB bằng tam giác COD.', true, 'Hai cạnh tương ứng bằng nhau và hai góc tại O đối đỉnh.', '4.13a (AOB, COD)', 73),
        t('AC và BD cắt nhau tại O; OA = OC, OB = OD thì tam giác DAB không thể bằng tam giác BCD.', false, 'AD = BC, AB = CD từ các cặp tam giác tại O, còn DB chung nên DAB = BCD.', '4.13b', 73),
      ],
      shortAnswer: [
        s('AC và BD cắt nhau tại O; OA = OC, OB = OD. Trong các cặp (AOB, COD) và (AOD, COB), có bao nhiêu cặp tam giác bằng nhau?', ['2'], 'Cả hai cặp đều bằng nhau theo c.g.c nhờ các góc đối đỉnh tại O.', '4.13a', 73),
        s('AC và BD cắt nhau tại O; OA = OC, OB = OD. Tính tỉ số AD/BC.', ['1'], 'AOD = COB theo c.g.c nên AD = BC, do đó AD/BC = 1.', '4.13a (AOD, COB)', 73),
      ],
    },
    'g7-v1-b15': {
      multipleChoice: [
        m('Hình chữ nhật ABCD, M là trung điểm BC. Cạnh AB của tam giác ABM tương ứng với cạnh nào của tam giác DCM?', ['CM', 'DM', 'DC', 'BM'], 2, 'Trong ABM = DCM, thứ tự tương ứng A ↔ D, B ↔ C, M ↔ M.', '4.22', 79),
        m('Hình chữ nhật ABCD, M là trung điểm BC. Góc ABM bằng bao nhiêu?', ['45°', '60°', '180°', '90°'], 3, 'BM nằm trên BC và AB vuông góc BC nên ABM = 90°.', '4.22 (góc vuông)', 79),
      ],
      trueFalse: [
        t('Hình chữ nhật ABCD, M là trung điểm BC thì hai tam giác vuông ABM và DCM bằng nhau.', true, 'AB = DC, BM = CM và hai góc xen giữa đều vuông.', '4.22', 79),
        t('Hình chữ nhật ABCD, M là trung điểm BC thì AM lớn hơn DM.', false, 'ABM = DCM nên hai cạnh huyền AM và DM bằng nhau.', '4.22 (cạnh tương ứng)', 79),
      ],
      shortAnswer: [
        s('Hình chữ nhật ABCD, M là trung điểm BC. Tính số đo góc DCM theo độ.', ['90'], 'DC vuông góc BC và CM nằm trên BC nên DCM = 90°.', '4.22 (góc vuông)', 79),
        s('Hình chữ nhật ABCD, M là trung điểm BC. Tính tỉ số AM/DM.', ['1'], 'Hai tam giác ABM và DCM bằng nhau nên AM = DM.', '4.22 (cạnh tương ứng)', 79),
      ],
    },
    'g7-v1-b16': {
      multipleChoice: [
        m('Một tam giác vuông cân có mỗi góc nhọn bằng bao nhiêu?', ['30°', '45°', '60°', '90°'], 1, 'Hai góc nhọn bằng nhau và có tổng 90° nên mỗi góc bằng 45°.', '4.26b', 84),
        m('Tam giác ABC cân tại A, M là trung điểm BC. Góc AMB bằng bao nhiêu?', ['45°', '60°', '90°', '180°'], 2, 'ABM = ACM theo c.c.c, hai góc AMB và AMC bằng nhau và kề bù nên đều 90°.', '4.24 (vuông góc)', 84),
      ],
      trueFalse: [
        t('Tam giác vuông có một góc nhọn 45° là tam giác vuông cân.', true, 'Góc nhọn còn lại cũng 45°; hai góc bằng nhau có hai cạnh đối diện bằng nhau.', '4.26c', 84),
        t('Tam giác ABC cân tại A, M là trung điểm BC thì AM không thể là tia phân giác góc BAC.', false, 'ABM = ACM theo c.c.c nên BAM = MAC, tức AM là phân giác.', '4.24 (phân giác)', 84),
      ],
      shortAnswer: [
        s('Tam giác vuông cân: mỗi góc nhọn bằng bao nhiêu độ?', ['45'], '90 : 2 = 45.', '4.26b', 84),
        s('Tam giác ABC cân tại A, M là trung điểm BC. Tính góc AMB theo độ.', ['90'], 'AM vuông góc BC nên AMB = 90°.', '4.24 (vuông góc)', 84),
      ],
    },
    'g7-v1-b17': {
      multipleChoice: [
        m('Câu hỏi “Ca sĩ Việt Nam nào bạn thích nhất?” thu được loại dữ liệu nào?', ['Số liệu đo độ dài', 'Dữ liệu không phải số, không có thứ tự tự nhiên', 'Dữ liệu số nguyên', 'Dữ liệu nhiệt độ'], 1, 'Tên ca sĩ là dữ liệu không phải số và không có thứ tự tự nhiên.', '5.1b', 92),
        m('Để đánh giá thể lực học sinh toàn trường, chỉ cho thành viên câu lạc bộ bóng đá chạy 1 000 m. Nhận xét nào đúng?', ['Đại diện vì đều là học sinh', 'Đại diện vì chạy cùng cự li', 'Không đảm bảo đại diện cho toàn trường', 'Không thu được dữ liệu nào'], 2, 'Các thành viên câu lạc bộ bóng đá không đại diện cho thể lực mọi học sinh.', '5.4b', 92),
      ],
      trueFalse: [
        t('Bình hỏi 50 bạn nam, có 30 bạn thích bóng đá; từ đó có thể kết luận đa phần học sinh toàn trường thích bóng đá.', false, 'Mẫu chỉ có nam, chưa đại diện cho toàn bộ học sinh.', '5.5', 92),
        t('Các mức “Rất đồng ý, Đồng ý, Không đồng ý, Rất không đồng ý” về thói quen đọc sách là dữ liệu không phải số có thể sắp thứ tự.', true, 'Các mức trả lời sắp được theo mức độ đồng ý.', '5.1a', 92),
      ],
      shortAnswer: [
        s('Bình hỏi 50 bạn nam, 30 bạn thích bóng đá. Tỉ lệ thích bóng đá trong nhóm được hỏi là bao nhiêu phần trăm?', ['60'], '30/50 · 100 = 60%; tỉ lệ này chỉ mô tả mẫu khảo sát.', '5.5 (mẫu khảo sát)', 92),
        s('Trong 5 000 hộ, khảo sát các hộ số 1, 11, 21, …, 4 991. Có bao nhiêu hộ được khảo sát?', ['500'], 'Số hộ là (4 991 − 1)/10 + 1 = 500.', '5.4a', 92),
      ],
    },
    'g7-v1-b18': {
      multipleChoice: [
        m('Biểu đồ dân số năm 2020: châu Á 59,52%, Phi 17,21%, Âu 9,61%, Mỹ 13,11%, Úc 0,55%. Châu nào đông dân nhất?', ['Châu Phi', 'Châu Mỹ', 'Châu Á', 'Châu Âu'], 2, '59,52% là tỉ lệ lớn nhất.', '5.6c (đông nhất)', 99),
        m('Biểu đồ dân số: Á 59,52%, Phi 17,21%, Âu 9,61%, Mỹ 13,11%, Úc 0,55%. Châu nào ít dân nhất?', ['Châu Á', 'Châu Phi', 'Châu Âu', 'Châu Úc'], 3, '0,55% là tỉ lệ nhỏ nhất.', '5.6c (ít nhất)', 99),
      ],
      trueFalse: [
        t('Biểu đồ dân số: Á 59,52%, Phi 17,21%, Âu 9,61%, Mỹ 13,11%, Úc 0,55%. Châu Á chiếm hơn một nửa tổng dân số.', true, '59,52% > 50%.', '5.6c (châu Á)', 99),
        t('Biểu đồ dân số: Á 59,52%, Phi 17,21%, Âu 9,61%, Mỹ 13,11%, Úc 0,55%. Dân số châu Âu lớn hơn châu Mỹ.', false, '9,61% < 13,11%.', '5.6c (Âu, Mỹ)', 99),
      ],
      shortAnswer: [
        s('Biểu đồ quạt tròn biểu diễn riêng dân số châu Á, Phi, Âu, Mỹ, Úc. Hình tròn chia thành bao nhiêu hình quạt?', ['5'], 'Mỗi châu lục có một hình quạt; có 5 châu lục được biểu diễn.', '5.6b', 99),
        s('Tổng dân số 5 châu lục là 7 773 triệu người, châu Úc chiếm 0,55%. Số dân châu Úc theo số liệu này là bao nhiêu triệu người?', ['42.7515', '42,7515'], '7 773 · 0,55/100 = 42,7515 triệu người.', '5.6d (châu Úc)', 99),
      ],
    },
    'g7-v1-b19': {
      multipleChoice: [
        m('Nhiệt độ Hà Nội lúc 8, 10, 12, 14, 16, 18, 20 giờ lần lượt là 23, 25, 34, 32, 26, 22, 18°C. Lúc nào nhiệt độ cao nhất?', ['10 giờ', '12 giờ', '14 giờ', '20 giờ'], 1, 'Giá trị lớn nhất là 34°C tại 12 giờ.', '5.12 (giá trị lớn nhất)', 105),
        m('Số trận thắng từ năm 2013 đến 2020 lần lượt: 36, 42, 15, 23, 25, 35, 32, 20. Năm 2014 thắng bao nhiêu trận?', ['36', '15', '42', '23'], 2, 'Năm 2014 tương ứng với giá trị thứ hai, là 42.', '5.13a (2014)', 105),
      ],
      trueFalse: [
        t('Nhiệt độ lúc 8, 10, 12, 14, 16, 18, 20 giờ lần lượt là 23, 25, 34, 32, 26, 22, 18°C. Từ 12 giờ đến 20 giờ nhiệt độ giảm qua từng thời điểm ghi nhận.', true, '34 > 32 > 26 > 22 > 18.', '5.12 (xu hướng)', 105),
        t('Số trận thắng từ năm 2013 đến 2020 lần lượt: 36, 42, 15, 23, 25, 35, 32, 20. Số trận thắng tăng liên tục qua mọi năm.', false, 'Chẳng hạn từ 2014 đến 2015 giảm từ 42 xuống 15.', '5.13b', 105),
      ],
      shortAnswer: [
        s('Nhiệt độ lúc 12 giờ là 34°C, lúc 20 giờ là 18°C trong bảng Hà Nội. Nhiệt độ giảm bao nhiêu độ C?', ['16'], '34 − 18 = 16.', '5.12 (12 giờ, 20 giờ)', 105),
        s('Số trận thắng từ năm 2013 đến 2020 lần lượt: 36, 42, 15, 23, 25, 35, 32, 20. Năm 2015 thắng bao nhiêu trận?', ['15'], 'Năm 2015 tương ứng với giá trị thứ ba trong dãy.', '5.13a (2015)', 105),
      ],
    },
    'g7-v2-b20': {
      multipleChoice: [
        m('Từ 14·(−15) = (−10)·21, chọn tỉ lệ thức đúng trong bài 6.4.', ['14/21 = (−10)/(−15)', '14/(−15) = (−10)/21', '14/(−10) = (−15)/21', '14/21 = (−15)/(−10)'], 0, 'Tích chéo của tỉ lệ thức thứ nhất là 14·(−15) và 21·(−10), đều bằng −210.', '6.4', 7),
        m('Cày một cánh đồng cần 18 máy trong 14 ngày. Muốn hoàn thành trong 12 ngày với các máy có cùng năng suất, cần bao nhiêu máy?', ['18 máy', '24 máy', '21 máy', '16 máy'], 2, 'Số máy cần dùng là 18·14/12 = 21.', '6.6', 7),
      ],
      trueFalse: [
        t('Pha theo tỉ lệ 27 g muối với 3 lít nước tinh khiết thì 45 g muối cần 5 lít nước tinh khiết.', true, 'Lượng nước là 45·3/27 = 5 lít.', '6.5', 7),
        t('Cùng một cánh đồng, các máy có cùng năng suất: nếu 18 máy cày hết trong 14 ngày thì để xong trong 12 ngày chỉ cần 16 máy.', false, 'Thời gian giảm nên số máy phải tăng; cần 18·14/12 = 21 máy.', '6.6', 7),
      ],
      shortAnswer: [
        s('Theo tỉ lệ 27 g muối với 3 lít nước tinh khiết, 45 g muối cần bao nhiêu lít nước tinh khiết?', ['5'], '45·3/27 = 5 lít.', '6.5', 7),
        s('Trong đẳng thức 14·(−15) = (−10)·21 của bài 6.4, giá trị chung của hai tích là bao nhiêu?', ['-210', '−210'], '14·(−15) = −210 và (−10)·21 = −210.', '6.4', 7),
      ],
    },
    'g7-v2-b21': {
      multipleChoice: [
        m('Tìm x trong bài 6.7, biết x/9 = y/11 và x + y = 40.', ['20', '18', '22', '9'], 1, 'Tỉ số chung là 40/(9 + 11) = 2 nên x = 18.', '6.7', 9),
        m('Ba lớp 7A, 7B, 7C trồng tổng cộng 120 cây, số cây tỉ lệ với 7; 8; 9. Lớp 7C trồng bao nhiêu cây?', ['35 cây', '40 cây', '50 cây', '45 cây'], 3, 'Một phần là 120/24 = 5 cây; lớp 7C trồng 9·5 = 45 cây.', '6.10', 9),
      ],
      trueFalse: [
        t('Với x/9 = y/11 và x + y = 40, ta có y = 22.', true, 'Tỉ số chung bằng 2 nên y = 11·2 = 22.', '6.7', 9),
        t('Hai công nhân có tỉ số số sản phẩm là 0,95 và chênh lệch 10 sản phẩm thì người làm ít hơn làm được 95 sản phẩm.', false, 'Tỉ số là 19/20; một phần ứng với 10 sản phẩm nên hai số là 190 và 200.', '6.9', 9),
      ],
      shortAnswer: [
        s('Hai công nhân có tỉ số số sản phẩm là 0,95, người này làm hơn người kia 10 sản phẩm. Người làm ít hơn làm được bao nhiêu sản phẩm?', ['190'], 'Gọi số ít hơn là a, số nhiều hơn là b: a = 0,95b, b − a = 10 nên b = 200, a = 190.', '6.9', 9),
        s('Ba lớp 7A, 7B, 7C trồng 120 cây, số cây lần lượt tỉ lệ với 7; 8; 9. Lớp 7B trồng bao nhiêu cây?', ['40'], '120/(7 + 8 + 9) = 5; lớp 7B trồng 8·5 = 40 cây.', '6.10', 9),
      ],
    },
    'g7-v2-b22': {
      multipleChoice: [
        m('Chia 1,5 lít hóa chất thành ba phần tỉ lệ thuận với 4; 5; 6. Phần thứ nhất chứa bao nhiêu lít?', ['0,5 lít', '0,6 lít', '0,4 lít', '0,3 lít'], 2, 'Mỗi phần tỉ lệ ứng với 1,5/15 = 0,1 lít; phần thứ nhất chứa 4·0,1 = 0,4 lít.', '6.21', 14),
        m('Nếu y tỉ lệ thuận với x theo hệ số a và x tỉ lệ thuận với z theo hệ số b, hệ số tỉ lệ của y đối với z là gì?', ['ab', 'a/b', 'a + b', 'b/a'], 0, 'y = ax và x = bz nên y = abz.', '6.19', 14),
      ],
      trueFalse: [
        t('Với bảng x: 5; 9; 15; 24 và y: 15; 27; 45; 72, y tỉ lệ thuận với x theo hệ số 3.', true, 'Mỗi cặp giá trị đều có y/x = 3.', '6.18a', 14),
        t('Chia 1,5 lít hóa chất thành ba phần tỉ lệ với 4; 5; 6 thì phần thứ hai chứa 0,6 lít.', false, 'Phần thứ hai chứa 1,5·5/(4 + 5 + 6) = 0,5 lít.', '6.21', 14),
      ],
      shortAnswer: [
        s('Chia 1,5 lít hóa chất thành ba phần tỉ lệ với 4; 5; 6. Phần thứ hai chứa bao nhiêu lít? Viết kết quả dưới dạng phân số tối giản.', ['1/2'], 'Phần thứ hai chứa 1,5·5/15 = 0,5 = 1/2 lít.', '6.21', 14),
        s('Chia 1,5 lít hóa chất thành ba phần tỉ lệ với 4; 5; 6. Phần thứ ba chứa bao nhiêu lít?', ['0,6', '0.6', '3/5'], 'Phần thứ ba chứa 1,5·6/15 = 0,6 lít.', '6.21', 14),
      ],
    },
    'g7-v2-b23': {
      multipleChoice: [
        m('Cùng số tiền mua được 17 tập giấy A4 loại I. Giá một tập loại II bằng 85% giá loại I. Mua được bao nhiêu tập loại II?', ['17 tập', '18 tập', '19 tập', '20 tập'], 3, 'Số tập loại II là 17/0,85 = 20.', '6.25', 18),
        m('Ba đội máy cày làm trên ba cánh đồng cùng diện tích, xong lần lượt trong 4; 6; 8 ngày. Đội 1 hơn đội 2 hai máy, các máy cùng năng suất. Đội 2 có bao nhiêu máy?', ['6 máy', '4 máy', '3 máy', '8 máy'], 1, '4n₁ = 6n₂ nên n₁ = 1,5n₂. Từ n₁ − n₂ = 2 suy ra n₂ = 4.', '6.26', 18),
      ],
      trueFalse: [
        t('Nếu y tỉ lệ nghịch với x theo hệ số a và x tỉ lệ nghịch với z theo hệ số b thì y tỉ lệ thuận với z theo hệ số a/b.', true, 'y = a/x, x = b/z nên y = (a/b)z; các hệ số tỉ lệ nghịch khác 0.', '6.24', 18),
        t('Ba đội cày ba cánh đồng cùng diện tích trong 4; 6; 8 ngày, đội 1 hơn đội 2 hai máy và các máy cùng năng suất thì đội 3 có 6 máy.', false, 'Ba đội lần lượt có 6; 4; 3 máy, vì tích số máy với số ngày đều bằng 24.', '6.26', 18),
      ],
      shortAnswer: [
        s('Ba đội cày ba cánh đồng cùng diện tích trong 4; 6; 8 ngày; đội 1 hơn đội 2 hai máy, các máy cùng năng suất. Đội 1 có bao nhiêu máy?', ['6'], '4n₁ = 6n₂ và n₁ − n₂ = 2 cho n₁ = 6, n₂ = 4.', '6.26', 18),
        s('Ba đội cày ba cánh đồng cùng diện tích trong 4; 6; 8 ngày; đội 1 hơn đội 2 hai máy, các máy cùng năng suất. Đội 3 có bao nhiêu máy?', ['3'], 'Đội 1 có 6 máy nên khối lượng chung là 6·4 = 24 máy-ngày; đội 3 có 24/8 = 3 máy.', '6.26', 18),
      ],
    },
    'g7-v2-b24': {
      multipleChoice: [
        m('Biểu thức nào biểu thị nửa tổng của x và y trong bài 7.1a?', ['x + y/2', '(x + y)/2', '(x − y)/2', '2(x + y)'], 1, 'Lấy tổng x + y rồi chia cho 2.', '7.1a', 24),
        m('Máy bơm thứ nhất bơm 5 m³/giờ, máy thứ hai bơm 3,5 m³/giờ. Chúng chạy lần lượt x giờ và y giờ. Biểu thức lượng nước tổng cộng là gì?', ['8,5xy', '5y + 3,5x', '8,5(x + y)', '5x + 3,5y'], 3, 'Lượng nước của từng máy là 5x và 3,5y, nên tổng là 5x + 3,5y m³.', '7.4a', 24),
      ],
      trueFalse: [
        t('Hình thang có hai đáy a, b và chiều cao h, cùng đơn vị đo, có diện tích (a + b)h/2.', true, 'Diện tích bằng nửa tổng hai đáy nhân với chiều cao.', '7.2', 24),
        t('Tổng của x và y nhân với tích của x và y được biểu thị bởi x + yxy.', false, 'Phải viết (x + y)xy; cần ngoặc để nhân toàn bộ tổng với xy.', '7.1b', 24),
      ],
      shortAnswer: [
        s('Máy thứ nhất bơm 5 m³/giờ trong 2 giờ, máy thứ hai bơm 3,5 m³/giờ trong 3 giờ. Tổng lượng nước là bao nhiêu m³?', ['20,5', '20.5', '41/2'], '5·2 + 3,5·3 = 10 + 10,5 = 20,5 m³.', '7.4b', 24),
        s('Tính (2m + n)(m − n) tại m = 5,4 và n = 3,2.', ['30,8', '30.8', '154/5'], '(10,8 + 3,2)(5,4 − 3,2) = 14·2,2 = 30,8.', '7.3c', 24),
      ],
    },
    'g7-v2-b25': {
      multipleChoice: [
        m('Bể có sẵn 1,5 m³ nước. Hai máy bơm 22 và 16 m³/giờ cùng chạy x giờ, rồi chỉ máy thứ hai chạy thêm 0,5 giờ thì đầy. Đa thức dung tích bể là gì?', ['38x + 9,5', '38x + 1,5', '38x + 8', '22x + 9,5'], 0, 'Dung tích là 1,5 + 22x + 16x + 16·0,5 = 38x + 9,5 m³.', '7.8', 30),
        m('Quỳnh có 100 nghìn đồng, mua dụng cụ học tập 37 nghìn đồng và sách giá x nghìn đồng. Đa thức số tiền còn lại là gì?', ['100 − x', '37 − x', '63 − x', '63 + x'], 2, 'Số tiền còn lại là 100 − 37 − x = 63 − x nghìn đồng.', '7.11a', 30),
      ],
      trueFalse: [
        t('x = −1/8 là nghiệm của đa thức P(x) = 4x + 1/2.', true, 'P(−1/8) = −1/2 + 1/2 = 0.', '7.10a', 30),
        t('Quỳnh có 100 nghìn đồng, mua dụng cụ 37 nghìn đồng và sách giá x nghìn đồng. Đa thức biểu thị tiền còn lại có bậc 2.', false, 'Tiền còn lại là 100 − 37 − x = 63 − x; đa thức này có bậc 1.', '7.11a (bậc)', 30),
      ],
      shortAnswer: [
        s('Cho Q(x) = 3x − 4x³ + 8x² − 5x + 4x³ + 5. Tính Q(−1).', ['15'], 'Thu gọn Q(x) = 8x² − 2x + 5; Q(−1) = 8 + 2 + 5 = 15.', '7.7b', 30),
        s('Quỳnh có 100 nghìn đồng, mua dụng cụ 37 nghìn đồng rồi mua sách và tiêu vừa hết tiền. Giá sách là bao nhiêu nghìn đồng?', ['63'], 'Giá sách là 100 − 37 = 63 nghìn đồng.', '7.11b', 30),
      ],
    },
    'g7-v2-b26': {
      multipleChoice: [
        m('Tính tổng x² − 3x + 2 và 4x³ − x² + x − 1.', ['4x³ + 2x² − 2x + 1', '4x³ − 4x + 3', '4x³ − 2x − 1', '4x³ − 2x + 1'], 3, 'Hai hạng tử x² triệt tiêu, −3x + x = −2x và 2 − 1 = 1.', '7.12', 33),
        m('Nam mua x sách khoa học giá 21 500 đồng/cuốn, x + 8 sách tham khảo giá 12 500 đồng/cuốn, x + 5 truyện tranh giá 15 000 đồng/cuốn. Tổng tiền là đa thức nào?', ['49 000x + 75 000', '49 000x + 175 000', '49 000x + 100 000', '49 000x + 637 000'], 1, '21 500x + 12 500(x + 8) + 15 000(x + 5) = 49 000x + 175 000.', '7.16b', 33),
      ],
      trueFalse: [
        t('Nam mua x sách khoa học giá 21 500 đồng/cuốn, x + 8 sách tham khảo giá 12 500 đồng/cuốn và x + 5 truyện tranh giá 15 000 đồng/cuốn. Đa thức tổng tiền có hệ số của x bằng 4 900.', false, 'Hệ số của x là 21 500 + 12 500 + 15 000 = 49 000.', '7.16b (hệ số)', 33),
        t('Bể bơi hình chữ nhật có chiều rộng x m và chiều dài gấp 3 lần chiều rộng. Diện tích bể được biểu thị bởi 3x² m².', true, 'Chiều dài là 3x m; diện tích bằng x · 3x = 3x² m².', '7.17a', 33),
      ],
      shortAnswer: [
        s('Cho A = 6x⁴ − 4x³ + x − 1/3 và B = −3x⁴ − 2x³ − 5x² + x + 2/3. Hệ số tự do của A + B là bao nhiêu?', ['1/3'], 'Hệ số tự do là −1/3 + 2/3 = 1/3.', '7.14', 33),
        s('Cho A = 3x⁴ − 2x³ − x + 1, B = −2x³ + 4x² + 5x, C = −3x⁴ + 2x² + 5. Hệ số của x⁴ trong A − B − C là bao nhiêu?', ['6'], 'Hệ số của x⁴ là 3 − 0 − (−3) = 6.', '7.15', 33),
      ],
    },
    'g7-v2-b27': {
      multipleChoice: [
        m('Nhân 6x² với 2x³ − 3x² + 5x − 4 được đa thức nào?', ['12x⁵ − 18x⁴ + 30x³ − 24x²', '12x⁵ − 18x⁴ + 30x³ − 4', '12x⁶ − 18x⁴ + 30x² − 24', '12x⁵ + 18x⁴ + 30x³ + 24x²'], 0, 'Nhân 6x² với từng hạng tử rồi cộng số mũ của x.', '7.23a', 38),
        m('Hình hộp chữ nhật có ba kích thước x, x + 1, x − 1 cm, với x > 1. Đa thức thể tích là gì?', ['x³ + x', 'x³ − 1', 'x³ − x', 'x² − 1'], 2, 'V = x(x + 1)(x − 1) = x(x² − 1) = x³ − x cm³.', '7.27', 38),
      ],
      trueFalse: [
        t('Tích (x² − 2x + 5)(2 − x) bằng −x³ + 4x² − 9x + 10.', true, 'Tích với x − 2 là x³ − 4x² + 9x − 10; thay x − 2 bởi 2 − x làm đổi dấu toàn bộ tích.', '7.26b', 38),
        t('Trong tích (x² − x)(2x² − x − 10), hệ số của x³ là −1.', false, 'Các hạng tử bậc 3 là −x³ và −2x³, nên hệ số là −3.', '7.25a', 38),
      ],
      shortAnswer: [
        s('Hệ số cao nhất của tích 6x²(2x³ − 3x² + 5x − 4) là bao nhiêu?', ['12'], 'Hạng tử bậc cao nhất là 6x²·2x³ = 12x⁵.', '7.23a', 38),
        s('Tìm hệ số tự do của tích (x² − 2x + 5)(x − 2).', ['-10', '−10'], 'Hệ số tự do là 5·(−2) = −10.', '7.26a', 38),
      ],
    },
    'g7-v2-b28': {
      multipleChoice: [
        m('Chia −5x³ + 15x² + 18x cho −5x được thương nào?', ['x² + 3x − 18/5', 'x² − 3x − 18/5', 'x² − 3x + 18/5', '−x² + 3x + 18/5'], 1, 'Chia từng hạng tử cho −5x: x², −3x, −18/5.', '7.31a', 43),
        m('Thương của (6x³ − 2x² − 9x + 3) chia cho (3x − 1) là gì?', ['2x² + 3', '2x² − x − 3', '2x² − 3x', '2x² − 3'], 3, '(3x − 1)(2x² − 3) = 6x³ − 2x² − 9x + 3.', '7.32a', 43),
      ],
      trueFalse: [
        t('Với n = 2, thương của (0,5x⁵ + 3,2x³ − 2x²) chia cho 0,25xⁿ là 2x³ + 12,8x − 8.', true, 'Chia lần lượt các hệ số cho 0,25 và giảm số mũ đi 2.', '7.33a', 43),
        t('Trong phép chia đa thức 21x − 4 cho 3x², thương đa thức là 7/x.', false, 'Bậc của đa thức bị chia nhỏ hơn bậc của đa thức chia nên thương bằng 0, dư bằng 21x − 4; 7/x không phải đa thức.', '7.35', 43),
      ],
      shortAnswer: [
        s('Tìm hệ số của đơn thức nhận được khi chia 120x⁷ cho −24x⁵.', ['-5', '−5'], '120/(−24) = −5; thương là −5x².', '7.30b', 43),
        s('Trong phép chia đa thức 21x − 4 cho 3x², thương Q(x) bằng bao nhiêu?', ['0'], 'Bậc 1 nhỏ hơn bậc 2 nên Q(x) = 0, dư là 21x − 4.', '7.35', 43),
      ],
    },
    'g7-v2-b29': {
      multipleChoice: [
        m('Minh lấy ngẫu nhiên một viên bi từ túi chỉ có 5 bi trắng và 5 bi đen cùng kích thước. Biến cố “lấy được bi trắng hoặc bi đen” thuộc loại nào?', ['Biến cố ngẫu nhiên', 'Biến cố không thể', 'Biến cố chắc chắn', 'Không đủ thông tin để phân loại'], 2, 'Mọi viên bi trong túi đều trắng hoặc đen, nên biến cố luôn xảy ra.', '8.1C', 50),
        m('Chọn ngẫu nhiên một số trong {2; 3; 5; 6; 7; 8; 10}. Biến cố “số được chọn là số chính phương” thuộc loại nào?', ['Biến cố không thể', 'Biến cố ngẫu nhiên', 'Biến cố chắc chắn', 'Không đủ thông tin để phân loại'], 0, 'Tập đã cho không có số chính phương.', '8.3C', 50),
      ],
      trueFalse: [
        t('Lấy một viên bi từ túi chỉ có 5 bi trắng và 5 bi đen cùng kích thước: biến cố “lấy được bi đỏ” là biến cố không thể.', true, 'Túi không có viên bi đỏ.', '8.1D', 50),
        t('Chọn một số trong {2; 3; 5; 6; 7; 8; 10}: biến cố “số được chọn là số nguyên tố” là biến cố chắc chắn.', false, '2, 3, 5, 7 là số nguyên tố nhưng 6, 8, 10 không phải; đây là biến cố ngẫu nhiên.', '8.3A', 50),
      ],
      shortAnswer: [
        s('Trong tập {2; 3; 5; 6; 7; 8; 10} của bài 8.3, có bao nhiêu số làm xảy ra biến cố A: “số được chọn là số nguyên tố”?', ['4'], 'Các số nguyên tố là 2, 3, 5, 7, tổng cộng 4 số.', '8.3A', 50),
        s('Trong tập {2; 3; 5; 6; 7; 8; 10} của bài 8.3, có bao nhiêu số làm xảy ra biến cố D: “số được chọn là số chẵn”?', ['4'], 'Các số chẵn là 2, 6, 8, 10, tổng cộng 4 số.', '8.3D', 50),
      ],
    },
    'g7-v2-b30': {
      multipleChoice: [
        m('Mai và Việt mỗi người gieo một con xúc xắc sáu mặt ghi từ 1 đến 6. Xác suất tổng số chấm lớn hơn 1 là bao nhiêu?', ['0', '1/2', '1/6', '1'], 3, 'Tổng nhỏ nhất là 1 + 1 = 2, nên biến cố chắc chắn xảy ra.', '8.4a', 55),
        m('Paul chọn ngẫu nhiên một trong hai hộp thức ăn giống nhau, một gắn cờ Hà Lan, một gắn cờ Tây Ban Nha. Xác suất Paul dự đoán Tây Ban Nha thắng là bao nhiêu?', ['1/4', '1/2', '1', '0'], 1, 'Hai hộp có khả năng được chọn như nhau, một hộp ứng với Tây Ban Nha.', '8.5', 55),
      ],
      trueFalse: [
        t('Một tổ có 5 bạn nam và 5 bạn nữ; gọi ngẫu nhiên một bạn lên bảng. Biến cố gọi được bạn nam và gọi được bạn nữ có cùng khả năng xảy ra.', true, 'Hai nhóm đều có 5 bạn, nên mỗi biến cố có xác suất 5/10 = 1/2.', '8.6a', 55),
        t('Gieo một xúc xắc cân đối sáu mặt ghi từ 1 đến 6: xác suất xuất hiện 0 chấm là 1/6.', false, 'Không có mặt 0 chấm nên xác suất bằng 0.', '8.7B', 55),
      ],
      shortAnswer: [
        s('Mai và Việt mỗi người gieo một xúc xắc sáu mặt ghi từ 1 đến 6. Xác suất tích số chấm lớn hơn 36 là bao nhiêu?', ['0'], 'Tích lớn nhất là 6·6 = 36, nên tích lớn hơn 36 là không thể.', '8.4b', 55),
        s('Gieo một xúc xắc cân đối sáu mặt ghi từ 1 đến 6. Xác suất xuất hiện 6 chấm là bao nhiêu? Viết phân số tối giản.', ['1/6'], 'Có một mặt 6 chấm trong sáu mặt đồng khả năng.', '8.7C', 55),
      ],
    },
    'g7-v2-b31': {
      multipleChoice: [
        m('Tam giác ABC có góc A = 105°, góc B = 35°. Tam giác thuộc loại nào?', ['Tam giác tù', 'Tam giác vuông', 'Tam giác nhọn', 'Tam giác đều'], 0, 'Góc A lớn hơn 90° nên ABC là tam giác tù.', '9.1a', 62),
        m('A, B, C thẳng hàng, B nằm giữa A và C, góc ACD tù. Mai, Việt, Hà đi đến D lần lượt theo AD, BD, CD. Ai đi xa nhất và ai đi gần nhất?', ['Hà xa nhất, Mai gần nhất', 'Việt xa nhất, Hà gần nhất', 'Mai xa nhất, Hà gần nhất', 'Mai xa nhất, Việt gần nhất'], 2, 'Góc BCD = góc ACD tù nên BD > CD; góc ABD tù nên AD > BD. Vậy AD > BD > CD.', '9.4', 62),
      ],
      trueFalse: [
        t('Tam giác ABC có góc A = 105°, góc B = 35° thì BC là cạnh lớn nhất.', true, 'Góc C = 40°; góc A lớn nhất nên cạnh đối diện BC lớn nhất.', '9.1b', 62),
        t('Tam giác ABC có góc A tù, AC = 500 m. Đặt loa tại một điểm nằm giữa A và B; nếu bán kính nghe rõ là 500 m thì tại C nghe rõ loa.', false, 'Gọi vị trí loa là M. Góc CAM tù nên CM > CA = 500 m, vượt bán kính nghe rõ.', '9.5', 62),
      ],
      shortAnswer: [
        s('Tam giác ABC có góc A = 105°, góc B = 35°. Góc C bằng bao nhiêu độ?', ['40'], 'Góc C = 180° − 105° − 35° = 40°.', '9.1', 62),
        s('Một tam giác cân có một góc bằng 96°. Mỗi góc ở đáy bằng bao nhiêu độ?', ['42'], 'Góc 96° phải là góc ở đỉnh; mỗi góc ở đáy bằng (180° − 96°)/2 = 42°.', '9.3', 62),
      ],
    },
    'g7-v2-b32': {
      multipleChoice: [
        m('Tam giác ABC cân tại A, AB = AC; M nằm giữa B và C. AM nhỏ nhất khi M ở vị trí nào?', ['Gần B nhất có thể', 'Gần C nhất có thể', 'Một điểm bất kỳ trên BC', 'Trung điểm của BC'], 3, 'Đường vuông góc từ A đến BC ngắn hơn các đường xiên; trong tam giác cân, chân đường vuông góc là trung điểm BC.', '9.8a', 65),
        m('Trong hình vuông ABCD, những đỉnh nào cách đều hai đường thẳng AB và AD?', ['B và D', 'A và C', 'A và B', 'C và D'], 1, 'A có hai khoảng cách bằng 0; C có hai khoảng cách bằng cạnh hình vuông. B và D chỉ nằm trên một trong hai đường.', '9.7b', 65),
      ],
      trueFalse: [
        t('Tam giác ABC vuông tại A; M nằm trong cạnh AB và N nằm trong cạnh AC, không trùng các đỉnh. Khi đó MN < BC.', true, 'Trong tam giác vuông AMN, AM < AB nên MN < BN; trong tam giác vuông ABN, AN < AC nên BN < BC.', '9.9', 65),
        t('Tam giác ABC cân tại A, AB = AC; với M nằm giữa B và C thì AM > AB.', false, 'Gọi H là trung điểm BC. AM nhỏ nhất tại H; nếu M khác H thì HM < HB nên AM < AB. Tại H cũng có AH < AB.', '9.8b', 65),
      ],
      shortAnswer: [
        s('Trong hình vuông ABCD, có bao nhiêu đỉnh cách đều hai điểm A và C?', ['2'], 'B và D cách đều A, C; A và C không cách đều hai điểm đó. Có 2 đỉnh.', '9.7a', 65),
        s('Tam giác ABC cân tại A, AB = AC; M nằm giữa B và C. Khi AM nhỏ nhất, tỉ số BM/BC bằng bao nhiêu? Viết phân số tối giản.', ['1/2'], 'AM nhỏ nhất khi M là trung điểm BC, nên BM/BC = 1/2.', '9.8a', 65),
      ],
    },
    'g7-v2-b33': {
      multipleChoice: [
        m('Bộ ba nào trong bài 9.10 không thể là độ dài ba cạnh của một tam giác?', ['3 cm; 4 cm; 6 cm', '2 cm; 4 cm; 5 cm', '2 cm; 3 cm; 5 cm', 'Cả ba bộ đều có thể'], 2, '2 + 3 = 5, không thỏa bất đẳng thức tam giác nghiêm ngặt.', '9.10a', 69),
        m('M nằm trong tam giác ABC; đường thẳng AM cắt cạnh BC tại N. So sánh MB với MN + NB.', ['MB < MN + NB', 'MB = MN + NB', 'MB > MN + NB', 'Không thể so sánh'], 0, 'B, M, N tạo thành tam giác, nên MB < MN + NB.', '9.12a', 69),
      ],
      trueFalse: [
        t('Ba đoạn thẳng dài 3 cm, 4 cm, 6 cm có thể là ba cạnh của một tam giác.', true, 'Tổng hai độ dài nhỏ nhất là 3 + 4 = 7 > 6.', '9.10b', 69),
        t('Ba đoạn thẳng dài 2 cm, 4 cm, 5 cm không thể là ba cạnh của một tam giác.', false, '2 + 4 = 6 > 5, nên bộ ba thỏa bất đẳng thức tam giác.', '9.10c', 69),
      ],
      shortAnswer: [
        s('Tam giác ABC có AB = 1 cm, BC = 7 cm; CA là một số nguyên cm. CA bằng bao nhiêu cm?', ['7'], '7 − 1 < CA < 7 + 1, tức 6 < CA < 8; số nguyên duy nhất là 7.', '9.11a', 69),
        s('Để kiểm tra bộ ba 3 cm, 4 cm, 6 cm có là độ dài ba cạnh tam giác, tính tổng hai độ dài nhỏ nhất theo cm.', ['7'], '3 + 4 = 7 > 6 nên bộ ba thỏa bất đẳng thức tam giác.', '9.10b (kiểm tra bất đẳng thức)', 69),
      ],
    },
    'g7-v2-b34': {
      multipleChoice: [
        m('Tam giác ABC có các trung tuyến BM, CN cắt nhau tại G; góc GBC lớn hơn góc GCB. Quan hệ giữa BM và CN là gì?', ['BM > CN', 'BM = CN', 'Không thể so sánh', 'BM < CN'], 3, 'Trong tam giác GBC, GC > GB. Vì GC = 2CN/3 và GB = 2BM/3 nên BM < CN.', '9.22', 76),
        m('I là giao điểm ba đường phân giác của tam giác ABC, góc BAC = 120°. Góc BIC bằng bao nhiêu?', ['120°', '150°', '60°', '90°'], 1, 'Góc B + góc C = 60°; góc IBC + góc ICB = 30° nên góc BIC = 150°.', '9.23', 76),
      ],
      trueFalse: [
        t('Tam giác ABC có trung tuyến BN, CP và trọng tâm G thì CG = CP/3.', false, 'Trọng tâm chia mỗi trung tuyến theo tỉ lệ 2:1 tính từ đỉnh, nên CG = 2CP/3.', '9.20', 76),
        t('Hai phân giác góc B và C của tam giác ABC cắt nhau tại D. Kẻ DP ⟂ BC, DQ ⟂ CA, DR ⟂ AB, với P, Q, R trên các đường tương ứng. Khi đó DP = DR.', true, 'D nằm trên phân giác góc B nên cách đều hai đường thẳng BC và BA.', '9.25a', 76),
      ],
      shortAnswer: [
        s('Tam giác ABC có hai trung tuyến BN, CP và trọng tâm G. Tìm hệ số k trong BG = k·BN, viết phân số tối giản.', ['2/3'], 'Trọng tâm G nằm cách đỉnh B một đoạn bằng 2/3 trung tuyến BN.', '9.20', 76),
        s('Tam giác ABC có trung tuyến BN, CP và trọng tâm G. Tìm hệ số k trong CG = k·GP.', ['2'], 'Trên trung tuyến CP, trọng tâm chia CG:GP = 2:1 nên k = 2.', '9.20', 76),
      ],
    },
    'g7-v2-b35': {
      multipleChoice: [
        m('H là trực tâm của tam giác ABC không vuông. Trực tâm của tam giác HBC là điểm nào?', ['A', 'B', 'C', 'H'], 0, 'BA ⟂ HC và CA ⟂ HB, nên hai đường cao của tam giác HBC cắt nhau tại A.', '9.26', 81),
        m('Ba khu dân cư ở A, B, C không thẳng hàng. Điểm M cách đều A, B, C để đặt trường học được xác định như thế nào?', ['Giao hai trung tuyến của ABC', 'Giao hai đường cao của ABC', 'Giao hai đường trung trực của AB và AC', 'Trung điểm của BC'], 2, 'Giao hai trung trực cách đều A, B và A, C, nên cách đều cả ba điểm.', '9.29b', 81),
      ],
      trueFalse: [
        t('Điểm O cách đều ba đỉnh A, B, C và nằm trên cạnh BC của tam giác ABC thì O là trung điểm BC và góc BAC bằng 90°.', true, 'OB = OC nên O là trung điểm BC. OA = OB = OC; hai tam giác OAB, OAC cân cho góc BAC = 90°.', '9.28', 81),
        t('Tam giác ABC có góc A = 100° và trực tâm H thì góc BHC = 100°.', false, 'Tam giác tù tại A có H ở ngoài tam giác. Hai tam giác vuông chứa BH, CH cho góc BHC = góc B + góc C = 80°.', '9.27', 81),
      ],
      shortAnswer: [
        s('Tam giác ABC có góc A = 100° và trực tâm H. Góc BHC bằng bao nhiêu độ?', ['80'], 'Vì A tù, góc BHC bằng tổng góc B và góc C: 180° − 100° = 80°.', '9.27', 81),
        s('O cách đều A, B, C và nằm trên cạnh BC của tam giác ABC. Góc BAC bằng bao nhiêu độ?', ['90'], 'O là trung điểm BC và OA = OB = OC; cộng các góc của hai tam giác cân OAB và OAC suy ra góc BAC = 90°.', '9.28', 81),
      ],
    },
    'g7-v2-b36': {
      multipleChoice: [
        m('Thùng hàng xe đông lạnh dạng hình hộp chữ nhật, lòng thùng dài 5,6 m, rộng 2 m, cao 2 m. Thể tích lòng thùng là bao nhiêu?', ['11,2 m³', '22,4 m³', '9,6 m³', '44,8 m³'], 1, 'V = 5,6·2·2 = 22,4 m³.', '10.4', 91),
        m('Bể hình hộp chữ nhật dài 2 m, ban đầu không có nước. Đổ 120 thùng, mỗi thùng 20 lít, mực nước cao 0,8 m. Chiều rộng bể là bao nhiêu?', ['3 m', '0,75 m', '2,4 m', '1,5 m'], 3, 'Nước có thể tích 2 400 lít = 2,4 m³; chiều rộng là 2,4/(2·0,8) = 1,5 m.', '10.6a', 91),
      ],
      trueFalse: [
        t('Bể chữ nhật dài 2 m, ban đầu rỗng; 120 thùng nước, mỗi thùng 20 lít, làm mực nước cao 0,8 m. Thêm 60 thùng cùng loại thì đầy bể. Chiều cao bể là 1,2 m.', true, 'Thêm 60 thùng bằng nửa lượng nước ban đầu, nên mực nước tăng 0,4 m; chiều cao là 1,2 m.', '10.6b', 91),
        t('Hộp sữa dạng hình hộp chữ nhật dung tích 1 lít, cao 20 cm, dài 10 cm. Bỏ qua mép hộp, diện tích vật liệu làm vỏ hộp là 600 cm².', false, 'Chiều rộng là 1 000/(20·10) = 5 cm. Diện tích vỏ hộp là 2(20·10 + 20·5 + 10·5) = 700 cm².', '10.5b', 91),
      ],
      shortAnswer: [
        s('Hộp sữa hình hộp chữ nhật dung tích 1 lít, cao 20 cm, dài 10 cm. Chiều rộng hộp bằng bao nhiêu cm?', ['5'], '1 lít = 1 000 cm³; chiều rộng là 1 000/(20·10) = 5 cm.', '10.5a', 91),
        s('Bể chữ nhật dài 2 m, ban đầu rỗng. Đổ 120 thùng, mỗi thùng 20 lít, mực nước cao 0,8 m; đổ thêm 60 thùng cùng loại thì đầy. Chiều cao bể bằng bao nhiêu mét?', ['1,2', '1.2', '6/5'], 'Tổng lượng nước gấp 180/120 = 1,5 lần ban đầu nên chiều cao bể là 0,8·1,5 = 1,2 m.', '10.6b', 91),
      ],
    },
    'g7-v2-b37': {
      multipleChoice: [
        m('Hộp khẩu trang hình hộp chữ nhật có kích thước 20 cm, 10 cm và 8 cm. Thể tích hộp bằng bao nhiêu?', ['1 600 cm³', '160 cm³', '880 cm³', '200 cm³'], 0, 'Thể tích bằng tích ba kích thước: 20 · 10 · 8 = 1 600 cm³.', '10.16a', 99),
        m('Hộp khẩu trang là hình hộp chữ nhật dài 20 cm, rộng 10 cm, cao 8 cm. Bỏ qua mép dán, diện tích bìa làm hộp kín là bao nhiêu?', ['440 cm²', '1 600 cm²', '880 cm²', '480 cm²'], 2, 'Diện tích bìa là 2(20·10 + 20·8 + 10·8) = 880 cm².', '10.16b', 99),
      ],
      trueFalse: [
        t('Hộp khẩu trang hình hộp chữ nhật có kích thước 20 cm, 10 cm và 8 cm. Bỏ qua mép dán, diện tích bìa làm hộp kín bằng 880 cm².', true, 'Diện tích toàn phần bằng 2(20·10 + 20·8 + 10·8) = 880 cm².', '10.16b', 99),
        t('Hộp khẩu trang hình hộp chữ nhật dài 20 cm, rộng 10 cm, cao 8 cm có thể tích 160 cm³.', false, 'Thể tích là 20·10·8 = 1 600 cm³.', '10.16a', 99),
      ],
      shortAnswer: [
        s('Hộp khẩu trang hình hộp chữ nhật có kích thước 20 cm, 10 cm và 8 cm. Bỏ qua mép dán, diện tích bìa làm hộp kín bằng bao nhiêu cm²?', ['880'], '2(20·10 + 20·8 + 10·8) = 880 cm².', '10.16b', 99),
        s('Hộp khẩu trang hình hộp chữ nhật dài 20 cm, rộng 10 cm, cao 8 cm. Thể tích hộp bằng bao nhiêu cm³?', ['1600'], 'V = 20·10·8 = 1 600 cm³.', '10.16a', 99),
      ],
    },
  };
  window.SGK_PRACTICE = window.SGK_PRACTICE || {};
  Object.assign(window.SGK_PRACTICE, bank);
})();
