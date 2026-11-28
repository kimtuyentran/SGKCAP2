(function () {
  'use strict';
  const t = (title, text, formula) => formula ? { title, text, formula } : { title, text };
  const e = (question, steps, answer) => ({ question, steps, answer });
  const q = (question, options, answer, explanation) => ({ question, options, answer, explanation });
  const topics = {};
  function topic(n, definition, intro, goals, theory, examples, tip, quiz) {
    topics[n] = { definition, intro, goals, theory, examples, tip, quiz, visualKey: `b${n}` };
  }
  topic(1, 'Số hữu tỉ là số viết được dưới dạng a/b, với a, b là số nguyên và b ≠ 0. Tập hợp các số hữu tỉ kí hiệu là ℚ.',
    'Một phần của thanh chia đều và một điểm trên trục số đều có thể biểu diễn số hữu tỉ.',
    ['Nhận biết và biểu diễn số hữu tỉ.', 'So sánh số hữu tỉ, tìm số đối.'],
    [t('Nhiều cách viết', 'Nhân cả tử và mẫu với cùng một số nguyên khác 0 không đổi giá trị phân số.', '2/3 = 4/6'),
      t('Trục số', 'Điểm bên trái biểu diễn số nhỏ hơn. Số đối của x là −x.'),
      t('So sánh', 'Đưa về các phân số có mẫu dương bằng nhau rồi so sánh tử.')],
    [e('So sánh −5/6 và −3/4.', ['Quy đồng: −5/6 = −10/12, −3/4 = −9/12.', 'Vì −10 < −9 nên điểm −5/6 ở bên trái −3/4.'], '−5/6 < −3/4.'),
      e('Viết 0,35 thành phân số và tìm số đối.', ['0,35 = 35/100 = 7/20.', 'Đổi dấu để được số đối, tổng hai số bằng 0.'], '0,35 = 7/20; số đối là −7/20.')],
    'Mẫu số phải khác 0; mẫu dương giúp tránh nhầm chiều so sánh.',
    q('Số nào lớn nhất?', ['−2/3', '−1/6', '0', '1/4'], 3, 'Ba số đầu không dương, còn 1/4 > 0.'));
  topic(2, 'Cộng và trừ số hữu tỉ bằng cách quy đồng mẫu; nhân bằng cách nhân tử, nhân mẫu. Chia cho số khác 0 là nhân với số nghịch đảo.',
    'Ghép các phần bằng nhau để cộng; đổi cách chia thanh để hiểu phép chia.',
    ['Tính đúng bốn phép toán với số hữu tỉ.', 'Vận dụng tính chất để tính thuận tiện.'],
    [t('Cộng, trừ', 'Quy đồng mẫu dương rồi cộng hoặc trừ tử.', 'a/m + b/m = (a + b)/m'),
      t('Nhân, chia', 'Rút gọn trước khi nhân. Số chia phải khác 0.', '(a/b) : (c/d) = (a/b) × (d/c)'),
      t('Tính chất', 'Cộng và nhân có tính giao hoán, kết hợp; phép nhân phân phối với phép cộng.')],
    [e('Tính 5/8 − 1/6.', ['Mẫu chung là 24: 5/8 = 15/24 và 1/6 = 4/24.', 'Trừ các tử: (15 − 4)/24 = 11/24.'], '11/24.'),
      e('Tính (−9/10) : (3/5).', ['Đổi phép chia thành nhân: (−9/10) × (5/3).', 'Rút gọn 9 với 3 và 5 với 10; kết quả là −3/2.'], '−3/2.')],
    'Không cộng mẫu số; luôn kiểm tra dấu của tích và thương.',
    q('2/3 + 1/6 bằng bao nhiêu?', ['3/9', '1/2', '5/6', '2/9'], 2, '2/3 = 4/6, cộng 1/6 được 5/6.'));
  topic(3, 'Với n nguyên dương, x^n là tích của n thừa số x. Quy ước x^0 = 1 khi x ≠ 0.',
    'Nhìn các nhóm thừa số để hiểu số mũ thay vì chỉ nhớ quy tắc.',
    ['Tính lũy thừa của số hữu tỉ.', 'Dùng quy tắc tích, thương và lũy thừa của lũy thừa.'],
    [t('Cơ số và số mũ', 'Số mũ đếm số thừa số; dấu ngoặc xác định cơ số.', '(−1/2)^3 = −1/8'),
      t('Cùng cơ số', 'Nhân thì cộng số mũ; chia thì trừ số mũ, với x ≠ 0 và m ≥ n.', 'x^m × x^n = x^(m+n)'),
      t('Lũy thừa của lũy thừa', 'Nhân hai số mũ.', '(x^m)^n = x^(mn)'),
      t('Tích và thương', 'Lũy thừa của tích bằng tích các lũy thừa. Lũy thừa của thương bằng thương các lũy thừa khi số chia khác 0.', '(xy)^n = x^n × y^n')],
    [e('Tính (−2/3)^3.', ['Nhân ba tử: (−2) × (−2) × (−2) = −8.', 'Nhân ba mẫu: 3 × 3 × 3 = 27.'], '−8/27.'),
      e('Rút gọn ((5/7)^2)^3 : (5/7)^4.', ['Lũy thừa của lũy thừa cho số mũ 2 × 3 = 6.', 'Chia cùng cơ số khác 0: 6 − 4 = 2; tính (5/7)^2.'], '25/49.')],
    '(−2)^2 = 4 nhưng −2^2 = −4; dấu ngoặc rất quan trọng.',
    q('Với x ≠ 0, x^5 : x^2 bằng gì?', ['x^7', 'x^3', 'x^10', 'x^(5/2)'], 1, 'Chia hai lũy thừa cùng cơ số: trừ số mũ.'));
  topic(4, 'Quy tắc chuyển vế: khi chuyển một số hạng từ vế này sang vế kia của đẳng thức, phải đổi dấu số hạng đó.',
    'Một cân thăng bằng minh họa vì sao phải làm cùng một phép toán cho cả hai vế.',
    ['Tính biểu thức theo đúng thứ tự.', 'Tìm số chưa biết bằng quy tắc chuyển vế.'],
    [t('Thứ tự', 'Tính trong ngoặc trước; rồi lũy thừa; rồi nhân, chia; cuối cùng cộng, trừ. Cùng mức ưu tiên thì từ trái sang phải.'),
      t('Ngoặc lồng nhau', 'Thực hiện từ ngoặc trong ra ngoặc ngoài.'),
      t('Chuyển vế', 'Cộng hoặc trừ cùng một số ở hai vế giữ nguyên đẳng thức.', 'x + a = b ⇒ x = b − a')],
    [e('Tính 3/4 − (1/2)^2 : 2.', ['Lũy thừa: (1/2)^2 = 1/4; chia 2 được 1/8.', 'Trừ sau cùng: 3/4 − 1/8 = 6/8 − 1/8.'], '5/8.'),
      e('Tìm x biết x − 5/6 = −1/3.', ['Chuyển −5/6 sang vế phải thành +5/6.', 'x = −1/3 + 5/6 = −2/6 + 5/6; thay lại để kiểm tra.'], 'x = 1/2.')],
    'Chuyển một số hạng khác với chuyển một thừa số; không tự đổi dấu khi chia.',
    q('x + 2/5 = 1/10 thì x bằng?', ['1/2', '3/10', '−3/10', '−1/2'], 2, 'x = 1/10 − 4/10 = −3/10.'));
  topic(5, 'Số thập phân vô hạn tuần hoàn có một nhóm chữ số lặp lại mãi. Nhóm lặp nhỏ nhất gọi là chu kì.',
    'Phép chia có số dư lặp lại tạo ra chữ số lặp lại.',
    ['Nhận biết chu kì của số thập phân.', 'Viết số hữu tỉ dạng thập phân và làm tròn.'],
    [t('Kí hiệu', 'Dùng ngoặc để bao chu kì.', '0,(27) = 0,272727…'),
      t('Dạng thập phân của số hữu tỉ', 'Mỗi số hữu tỉ có biểu diễn thập phân hữu hạn hoặc vô hạn tuần hoàn.'),
      t('Làm tròn', 'Nhìn chữ số ngay sau hàng cần làm tròn: từ 5 trở lên tăng một đơn vị; dưới 5 giữ nguyên.')],
    [e('Chia 5 cho 11 để nhận biết chu kì.', ['50 : 11 được 4, dư 6; 60 : 11 được 5, dư 5.', 'Số dư 5 trở lại, hai chữ số 45 tiếp tục lặp.'], '5/11 = 0,(45), chu kì là 45.'),
      e('Làm tròn 2,1(6) đến hàng phần trăm.', ['2,1(6) = 2,1666…; hàng phần trăm là chữ số 6.', 'Chữ số hàng phần nghìn là 6 ≥ 5, tăng hàng phần trăm lên 7.'], '2,17.')],
    'Dấu ngoặc chu kì không phải phép nhân.',
    q('Chu kì của 0,12(34) là gì?', ['12', '1234', '34', '4'], 2, 'Chỉ nhóm 34 lặp lại mãi.'));
  topic(6, 'Số vô tỉ có dạng thập phân vô hạn không tuần hoàn. Căn bậc hai số học của a ≥ 0 là số x ≥ 0 thỏa x² = a, kí hiệu √a.',
    'Cạnh của hình vuông có diện tích 2 là √2, không viết được thành phân số.',
    ['Phân biệt hữu tỉ và vô tỉ.', 'Tìm và ước lượng căn bậc hai số học.'],
    [t('Số vô tỉ', '√2 và π là số vô tỉ; thập phân vô hạn tuần hoàn vẫn là số hữu tỉ.'),
      t('Căn số học', 'Căn số học không âm và chỉ xét a ≥ 0.', '√49 = 7'),
      t('Ước lượng', 'So sánh a với hai bình phương gần nhau để kẹp √a; có thể dùng máy tính để lấy gần đúng.')],
    [e('Hình vuông diện tích 81 cm² có cạnh bao nhiêu?', ['Gọi cạnh là x ≥ 0, ta có x² = 81.', 'Vì 9² = 81 và 9 ≥ 0 nên x = √81 = 9.'], '9 cm.'),
      e('Ước lượng √7 đến hàng phần mười.', ['2,64² = 6,9696 < 7 < 7,0225 = 2,65² nên 2,64 < √7 < 2,65.', '√7 nhỏ hơn mốc làm tròn 2,65 và lớn hơn 2,6.'], '√7 ≈ 2,6.')],
    '√25 = 5, không phải ±5; phương trình x² = 25 mới có hai nghiệm 5 và −5.',
    q('Căn bậc hai số học của 0,64 là?', ['−0,8', '0,32', '±0,8', '0,8'], 3, '0,8 ≥ 0 và 0,8² = 0,64.'));
  topic(7, 'Số thực gồm số hữu tỉ và số vô tỉ, kí hiệu ℝ. Giá trị tuyệt đối |x| là khoảng cách từ điểm x đến điểm 0 trên trục số.',
    'Trục số có cả các điểm hữu tỉ lẫn vô tỉ; khoảng cách luôn không âm.',
    ['So sánh số thực trên trục số.', 'Tính giá trị tuyệt đối và làm tròn theo độ chính xác.'],
    [t('Tập hợp', 'ℚ là tập con của ℝ; mỗi số thực ứng với một điểm trên trục số.'),
      t('Giá trị tuyệt đối', 'Nếu x ≥ 0 thì |x| = x; nếu x < 0 thì |x| = −x.'),
      t('Gần đúng', 'Làm tròn sao cho sai số không vượt độ chính xác yêu cầu; chẳng hạn đến phần mười có sai số không quá 0,05.')],
    [e('So sánh −√3 với −1,5.', ['Vì 1,5² = 2,25 < 3 nên √3 > 1,5.', 'Lấy số đối đảo chiều bất đẳng thức.'], '−√3 < −1,5.'),
      e('Tính |−7/4| + |1/4|.', ['Khoảng cách đến 0: |−7/4| = 7/4, |1/4| = 1/4.', 'Cộng: 7/4 + 1/4 = 8/4.'], '2.')],
    'Số âm có giá trị tuyệt đối lớn hơn lại nằm xa 0 hơn về bên trái.',
    q('|−√5| bằng gì?', ['−√5', '√5', '5', '−5'], 1, '−√5 < 0 nên giá trị tuyệt đối là √5.'));
  topic(8, 'Hai góc kề bù có một cạnh chung, hai cạnh còn lại là hai tia đối nhau. Tia phân giác nằm trong góc và chia góc thành hai góc bằng nhau.',
    'Quan sát giao điểm hai đường thẳng, rồi chia đôi một góc bằng tia phân giác.',
    ['Nhận biết góc kề bù và góc đối đỉnh.', 'Tính góc với tia phân giác.'],
    [t('Kề bù', 'Hai góc kề bù có tổng số đo 180°.'),
      t('Đối đỉnh', 'Hai góc có mỗi cạnh của góc này là tia đối của một cạnh góc kia thì bằng nhau.'),
      t('Phân giác', 'Tia Ot nằm trong ∠xOy và ∠xOt = ∠tOy = ∠xOy/2.')],
    [e('Hai đường thẳng cắt nhau; một góc là 68°. Tìm ba góc còn lại.', ['Góc đối đỉnh với góc 68° cũng bằng 68°.', 'Mỗi góc kề bù bằng 180° − 68° = 112°.'], '68°, 112°, 112°.'),
      e('Ot phân giác ∠xOy = 74°. Tính ∠xOt.', ['Ot ở trong ∠xOy nên hai góc nhỏ cộng lại bằng 74°.', 'Hai góc nhỏ bằng nhau, mỗi góc bằng 74° : 2.'], '37°.')],
    'Chỉ bằng nhau chưa đủ để là tia phân giác: tia còn phải nằm trong góc.',
    q('Hai góc kề bù, một góc 125°. Góc kia bằng?', ['125°', '65°', '55°', '35°'], 2, '180° − 125° = 55°.'));
  topic(9, 'Hai đường thẳng song song là hai đường thẳng không có điểm chung. Khi một cát tuyến tạo hai góc so le trong bằng nhau, hai đường thẳng song song.',
    'Dùng vị trí của góc và số đo để quyết định song song, không dựa vào vẻ ngoài.',
    ['Nhận biết góc so le trong, đồng vị.', 'Dùng dấu hiệu để chứng minh song song.'],
    [t('Cát tuyến', 'Một đường thẳng cắt hai đường thẳng tạo ra các cặp góc đồng vị và so le trong.'),
      t('Dấu hiệu', 'Một cặp góc so le trong bằng nhau hoặc một cặp góc đồng vị bằng nhau suy ra song song.'),
      t('Cùng vuông góc', 'Hai đường thẳng phân biệt cùng vuông góc với đường thẳng thứ ba thì song song.')],
    [e('Cát tuyến c cắt a, b tạo hai góc so le trong đều 57°. Kết luận gì?', ['Xác định hai góc ở phía trong và khác phía của c.', 'Số đo bằng nhau, áp dụng dấu hiệu so le trong.'], 'a ∥ b.'),
      e('a và b phân biệt, đều vuông góc với d. Chứng minh a ∥ b.', ['Cát tuyến d tạo với a và b các góc vuông.', 'Chọn cặp đồng vị bằng 90°, áp dụng dấu hiệu song song.'], 'a ∥ b.')],
    'Gọi đúng cặp góc trước khi dùng dấu hiệu; không phải hai góc bất kì bằng nhau đều suy ra song song.',
    q('Một cặp góc đồng vị bằng nhau cho phép kết luận?', ['Hai đường thẳng vuông góc', 'Hai đường thẳng song song', 'Cát tuyến là phân giác', 'Mọi góc đều 90°'], 1, 'Đó là một dấu hiệu nhận biết hai đường thẳng song song.'));
  topic(10, 'Tiên đề Euclid: qua một điểm nằm ngoài một đường thẳng, có một và chỉ một đường thẳng song song với đường thẳng đó.',
    'Từ điều kiện song song có thể chuyển số đo góc qua cát tuyến.',
    ['Phát biểu đúng tiên đề Euclid.', 'Tính góc khi đã biết hai đường thẳng song song.'],
    [t('Tồn tại và duy nhất', 'Điểm phải nằm ngoài đường thẳng đã cho.'),
      t('Góc bằng nhau', 'Một cát tuyến cắt hai đường thẳng song song tạo các cặp so le trong bằng nhau, đồng vị bằng nhau.'),
      t('Góc bù nhau', 'Hai góc trong cùng phía của cát tuyến có tổng 180°.')],
    [e('a ∥ b; c cắt chúng. Góc trong tại a là 116°. Tìm góc so le trong tại b.', ['Đã có giả thiết a ∥ b nên được dùng tính chất.', 'Hai góc so le trong bằng nhau.'], '116°.'),
      e('a ∥ b; hai góc trong cùng phía là 3x° và 2x°. Tìm x.', ['Tính chất song song cho 3x + 2x = 180.', '5x = 180 nên x = 36; hai góc là 108° và 72°.'], 'x = 36.')],
    'Phân biệt dấu hiệu: từ góc suy ra song song; tính chất: từ song song suy ra góc.',
    q('Qua M ngoài a có bao nhiêu đường thẳng song song với a?', ['0', '1', '2', 'Vô số'], 1, 'Tiên đề Euclid khẳng định có đúng một.'));
  topic(11, 'Định lí là một khẳng định đúng được suy ra bằng lập luận. Chứng minh là dùng giả thiết và các kiến thức đã biết để suy ra kết luận.',
    'Một sơ đồ giả thiết → căn cứ → kết luận làm rõ mỗi bước chứng minh.',
    ['Tách giả thiết và kết luận.', 'Viết chứng minh với đủ điều kiện và căn cứ.'],
    [t('Giả thiết', 'Là những điều đã cho, thường đứng sau từ “nếu”.'),
      t('Kết luận', 'Là điều cần chứng minh, thường đứng sau từ “thì”.'),
      t('Lập luận', 'Không coi hình vẽ hay đo đạc một trường hợp là chứng minh cho mọi trường hợp.')],
    [e('Chứng minh: hai đường thẳng phân biệt cùng song song với c thì song song với nhau.', ['Giả thiết a ∥ c, b ∥ c, a ≠ b. Giả sử a và b cắt nhau tại M.', 'M nằm ngoài c; qua M có hai đường thẳng phân biệt song song với c, trái tiên đề Euclid.'], 'a ∥ b.'),
      e('Hai góc kề bù có phân giác Ou, Ov. Chứng minh Ou ⟂ Ov.', ['Gọi hai góc kề bù là α và β, có α + β = 180°.', 'Hai phân giác nằm trong hai góc kề nhau nên ∠uOv = α/2 + β/2 = 90°.'], 'Ou ⟂ Ov.')],
    'Mỗi mũi tên suy luận cần một căn cứ; ghi cả điều kiện “phân biệt”.',
    q('Trong “Nếu a ⟂ c và b ⟂ c, a ≠ b thì a ∥ b”, kết luận là?', ['a ⟂ c', 'b ⟂ c', 'a ≠ b', 'a ∥ b'], 3, 'Kết luận là điều đứng sau “thì”.'));
  topic(12, 'Tổng ba góc trong của một tam giác bằng 180°. Tam giác vuông có một góc vuông; hai góc còn lại có tổng 90°.',
    'Ghép ba góc của tam giác thành một góc bẹt để thấy tổng 180°.',
    ['Tính góc còn thiếu trong tam giác.', 'Nhận biết tam giác nhọn, vuông, tù và góc ngoài.'],
    [t('Tổng góc', 'Với tam giác ABC, ∠A + ∠B + ∠C = 180°.'),
      t('Phân loại', 'Tam giác nhọn có ba góc nhọn; tam giác tù có một góc tù; tam giác vuông có một góc 90°.'),
      t('Góc ngoài', 'Góc ngoài kề bù với một góc trong bằng tổng hai góc trong không kề với nó.')],
    [e('Tam giác ABC có ∠A = 48°, ∠B = 67°. Tính ∠C.', ['Áp dụng tổng ba góc: ∠C = 180° − (48° + 67°).', '48 + 67 = 115; 180 − 115 = 65.'], '∠C = 65°.'),
      e('Tam giác vuông tại A có ∠B = 32°. Tính ∠C và góc ngoài tại C.', ['∠C = 90° − 32° = 58°.', 'Góc ngoài kề bù tại C bằng 180° − 58° = 122°.'], '∠C = 58°; góc ngoài tại C là 122°.')],
    'Không thể có hai góc vuông trong một tam giác.',
    q('Hai góc của tam giác bằng 35° và 45°. Tam giác thuộc loại nào?', ['Nhọn', 'Vuông', 'Tù', 'Đều'], 2, 'Góc thứ ba bằng 100°, là góc tù.'));
  topic(13, 'Hai tam giác bằng nhau có các cạnh và các góc tương ứng bằng nhau. Nếu ba cạnh của tam giác này bằng ba cạnh tương ứng của tam giác kia thì hai tam giác bằng nhau (c.c.c).',
    'Ba thanh có chiều dài cố định xác định một tam giác, trừ cách đặt và lật hình.',
    ['Ghép đúng đỉnh, cạnh, góc tương ứng.', 'Chứng minh tam giác bằng nhau theo c.c.c.'],
    [t('Tương ứng', 'ΔABC = ΔDEF nghĩa là A ↔ D, B ↔ E, C ↔ F.'),
      t('Cạnh – cạnh – cạnh', 'Cần ba cặp cạnh tương ứng bằng nhau, không chỉ có cùng chu vi.'),
      t('Suy ra', 'Sau khi chứng minh bằng nhau mới suy ra góc hoặc cạnh tương ứng còn lại.')],
    [e('AB = DE, BC = EF, CA = FD. Nếu ∠B = 72° thì ∠E bằng bao nhiêu?', ['Ba cặp cạnh tương ứng bằng nhau nên ΔABC = ΔDEF theo c.c.c.', 'B tương ứng E, nên hai góc này bằng nhau.'], '∠E = 72°.'),
      e('AB = AC, DB = DC, A và D ở hai phía của BC. Chứng minh ∠BAD = ∠DAC.', ['Trong ΔABD và ΔACD: AB = AC, BD = CD và AD chung.', 'Hai tam giác bằng nhau theo c.c.c.; hai góc tại A tương ứng bằng nhau.'], '∠BAD = ∠DAC.')],
    'Viết tên tam giác theo thứ tự tương ứng; hình có thể quay hoặc lật.',
    q('ΔABC = ΔMNP thì cạnh AC tương ứng với?', ['MN', 'NP', 'MP', 'AB'], 2, 'A ↔ M và C ↔ P nên AC ↔ MP.'));
  topic(14, 'Hai tam giác bằng nhau nếu có hai cạnh và góc xen giữa tương ứng bằng nhau (c.g.c), hoặc một cạnh và hai góc kề cạnh đó tương ứng bằng nhau (g.c.g).',
    'Vị trí góc xen giữa hoặc cạnh nằm giữa hai góc quyết định quy tắc được dùng.',
    ['Áp dụng c.g.c và g.c.g đúng vị trí.', 'Suy ra cạnh, góc bằng nhau sau chứng minh.'],
    [t('Cạnh – góc – cạnh', 'Góc phải xen giữa hai cạnh đã biết bằng nhau.'),
      t('Góc – cạnh – góc', 'Cạnh đã biết phải nằm giữa hai góc tương ứng đã biết.'),
      t('Bổ sung góc', 'Nếu biết hai góc của tam giác, dùng tổng 180° để tìm góc thứ ba rồi chọn trường hợp phù hợp.')],
    [e('AB = DE = 5, AC = DF = 7, ∠A = ∠D = 40°. Chứng minh BC = EF.', ['∠A và ∠D xen giữa hai cặp cạnh đã cho.', 'ΔABC = ΔDEF theo c.g.c.; suy ra BC = EF.'], 'BC = EF.'),
      e('AB = MN, ∠A = ∠M = 50°, ∠B = ∠N = 60°. Chứng minh AC = MP.', ['AB và MN là các cạnh giữa hai góc đã cho.', 'ΔABC = ΔMNP theo g.c.g.; A ↔ M, C ↔ P.'], 'AC = MP.')],
    'Hai cạnh và một góc không xen giữa nói chung chưa đủ để kết luận bằng nhau.',
    q('C.g.c yêu cầu góc nào?', ['Góc bất kì', 'Góc xen giữa hai cạnh đã cho', 'Góc ngoài', 'Chỉ góc vuông'], 1, 'Điều kiện góc xen giữa là bắt buộc.'));
  topic(15, 'Hai tam giác vuông bằng nhau nếu có cạnh huyền và một cạnh góc vuông tương ứng bằng nhau; cũng có thể dùng hai cạnh góc vuông hoặc một cạnh và một góc nhọn tương ứng phù hợp.',
    'Góc vuông là giả thiết chung giúp giảm số dữ kiện phải nêu.',
    ['Nhận diện cạnh huyền và cạnh góc vuông.', 'Chọn trường hợp bằng nhau của tam giác vuông.'],
    [t('Hai cạnh góc vuông', 'Góc xen giữa đều 90° nên dùng c.g.c.'),
      t('Cạnh và góc nhọn', 'Một cạnh góc vuông và một góc nhọn tương ứng, hoặc cạnh huyền và một góc nhọn tương ứng, đủ kết luận.'),
      t('Cạnh huyền – cạnh góc vuông', 'Phải biết cả hai tam giác đều vuông và ghép đúng loại cạnh.')],
    [e('ΔABC vuông tại A, ΔDEF vuông tại D; BC = EF, AB = DE. Chứng minh AC = DF.', ['BC, EF là cạnh huyền; AB, DE là cạnh góc vuông tương ứng.', 'Hai tam giác bằng nhau theo cạnh huyền – cạnh góc vuông.'], 'AC = DF.'),
      e('ΔMNP và ΔXYZ vuông tại M, X; MN = XY, ∠N = ∠Y = 35°. Tìm ∠P và chứng minh hai tam giác bằng nhau.', ['∠P = 90° − 35° = 55°.', 'Hai góc M, N tương ứng bằng X, Y; cạnh MN = XY, nên dùng g.c.g.'], '∠P = 55°; ΔMNP = ΔXYZ.')],
    'Không áp dụng cạnh huyền – cạnh góc vuông cho hai tam giác chưa được biết là vuông.',
    q('Tam giác ABC vuông tại B. Cạnh huyền là?', ['AB', 'BC', 'AC', 'Cả ba'], 2, 'Cạnh đối diện góc vuông B là AC.'));
  topic(16, 'Tam giác cân có hai cạnh bằng nhau; hai góc ở đáy bằng nhau. Đường trung trực của đoạn thẳng là đường thẳng vuông góc với đoạn đó tại trung điểm.',
    'Trục đối xứng của tam giác cân giúp liên hệ cạnh bằng nhau, góc bằng nhau và trung trực.',
    ['Nhận biết và tính góc trong tam giác cân.', 'Dựng đường trung trực và dùng tính chất cách đều.'],
    [t('Tam giác cân', 'AB = AC thì ΔABC cân tại A, đáy BC và ∠B = ∠C; chiều đảo cũng đúng.'),
      t('Tam giác đều', 'Ba cạnh bằng nhau, ba góc đều bằng 60°.'),
      t('Trung trực', 'Điểm thuộc trung trực của AB thì cách đều A, B; điểm cách đều A, B thì thuộc trung trực.')],
    [e('ΔABC cân tại A có ∠A = 44°. Tính các góc đáy.', ['∠B = ∠C; tổng hai góc đáy là 180° − 44° = 136°.', 'Mỗi góc đáy bằng 136° : 2.'], '∠B = ∠C = 68°.'),
      e('M là trung điểm AB, PM ⟂ AB và PA = 6 cm. Tính PB.', ['Đường PM đi qua trung điểm và vuông góc AB, nên là trung trực AB.', 'P thuộc trung trực nên PA = PB.'], 'PB = 6 cm.')],
    'Trung trực là một đường thẳng, không phải đoạn nối một đỉnh với đáy.',
    q('Tam giác cân có góc đỉnh 80°. Mỗi góc đáy bằng?', ['80°', '40°', '50°', '100°'], 2, '(180° − 80°) : 2 = 50°.'));
  topic(17, 'Dữ liệu gồm số liệu và dữ liệu không phải số. Thu thập dữ liệu là lấy thông tin theo mục đích; phân loại là nhóm dữ liệu theo tiêu chí rõ ràng.',
    'Trước khi vẽ biểu đồ, cần biết dữ liệu được hỏi, đo hay lấy từ nguồn nào.',
    ['Thu thập, phân loại dữ liệu.', 'Phát hiện dữ liệu thiếu hoặc không hợp lí.'],
    [t('Nguồn', 'Khảo sát, quan sát, đo đạc là thu thập trực tiếp; lấy từ báo cáo đáng tin cậy là gián tiếp.'),
      t('Loại dữ liệu', 'Chiều cao là số liệu; màu yêu thích là dữ liệu không phải số.'),
      t('Kiểm tra', 'Đối chiếu phạm vi, đơn vị, tổng số người và câu hỏi; không tự sửa giá trị bất thường khi chưa xác minh.')],
    [e('Khảo sát màu yêu thích: xanh, đỏ, xanh, vàng, đỏ, xanh. Lập bảng đếm.', ['Dùng ba nhóm xanh, đỏ, vàng; mỗi câu trả lời thuộc một nhóm.', 'Đếm được xanh 3, đỏ 2, vàng 1; kiểm tra 3 + 2 + 1 = 6.'], 'Xanh: 3; đỏ: 2; vàng: 1.'),
      e('Ghi chiều cao của bốn bạn: 148 cm, 153 cm, −150 cm, 151 cm. Cần kiểm tra số nào?', ['Chiều cao phải là số dương với đơn vị cm.', '−150 cm không hợp lí; xem lại phiếu hoặc đo lại, không tự đổi thành 150.'], 'Kiểm tra −150 cm.')],
    'Mã học sinh có chữ số nhưng là nhãn định danh, không dùng để tính chiều cao trung bình.',
    q('Dữ liệu nào không phải số liệu?', ['Cân nặng', 'Số sách', 'Màu áo', 'Nhiệt độ'], 2, 'Màu áo là tên loại, không phải đại lượng đo bằng số.'));
  topic(18, 'Biểu đồ hình quạt tròn chia hình tròn thành các phần quạt để biểu diễn tỉ lệ các nhóm trong một tổng thể; các tỉ lệ cộng lại bằng 100%.',
    'Một hình tròn là toàn bộ nhóm được khảo sát; phần quạt lớn hơn thể hiện tỉ lệ cao hơn.',
    ['Đọc tỉ lệ và tính số lượng từ biểu đồ quạt.', 'Biểu diễn dữ liệu bằng các phần của hình tròn.'],
    [t('Tổng thể', 'Ghi tên biểu đồ, chú giải các nhóm và tỉ lệ; các nhóm không chồng lấn và bao quát tổng thể.'),
      t('Số lượng', 'Nhân tổng số với tỉ lệ phần trăm.', 'Số lượng = tổng số × tỉ lệ/100'),
      t('Góc quạt', 'Toàn hình tròn 360° ứng với 100%; 25% ứng với 90°.')],
    [e('40 bạn chọn môn thể thao; bơi chiếm 30%. Có bao nhiêu bạn chọn bơi?', ['30% = 30/100 = 3/10.', 'Nhân 40 × 3/10 = 12.'], '12 bạn.'),
      e('12 trong 48 cây là cây cam. Tính tỉ lệ và góc quạt của nhóm cam.', ['Tỉ lệ: 12/48 = 1/4 = 25%.', 'Góc quạt: 360° × 1/4 = 90°.'], '25%; góc quạt 90°.')],
    'Không suy ra số người chỉ từ phần trăm nếu chưa biết tổng số.',
    q('Quạt 50% ứng với góc ở tâm bao nhiêu?', ['50°', '90°', '180°', '360°'], 2, '50% của 360° bằng 180°.'));
  topic(19, 'Biểu đồ đoạn thẳng biểu diễn số liệu theo thời gian bằng các điểm ứng với thời gian và giá trị, nối các điểm liên tiếp bằng đoạn thẳng.',
    'Đọc hai trục trước khi đọc độ cao của điểm; đoạn đi lên thể hiện giá trị tăng.',
    ['Đọc giá trị và xu hướng theo thời gian.', 'Vẽ biểu đồ đoạn thẳng với thang đo rõ ràng.'],
    [t('Hai trục', 'Trục ngang thường ghi thời gian; trục đứng ghi giá trị và đơn vị.'),
      t('Lập biểu đồ', 'Chọn thang đo, chấm điểm từng thời điểm rồi nối theo thứ tự thời gian.'),
      t('Phân tích', 'So sánh các giá trị để nhận biết tăng, giảm; không tự coi giá trị giữa hai thời điểm là số đo thực tế.')],
    [e('Số sách đọc tháng 1, 2, 3 lần lượt là 8, 12, 10. Tháng nào nhiều nhất và tăng bao nhiêu từ tháng 1 đến 2?', ['So sánh ba giá trị: 12 là lớn nhất ở tháng 2.', 'Hiệu tháng 2 và tháng 1 là 12 − 8.'], 'Tháng 2; tăng 4 quyển.'),
      e('Nhiệt độ lúc 6, 9, 12 giờ là 20°C, 24°C, 29°C. Vẽ và nhận xét.', ['Chọn trục ngang giờ, trục đứng °C; đặt các điểm (6;20), (9;24), (12;29), nối liên tiếp.', '9 − 6 = 3 giờ tăng 4°C; 12 − 9 = 3 giờ tăng 5°C.'], 'Nhiệt độ tăng; khoảng 9–12 giờ tăng nhiều hơn.')],
    'Trục đứng bị cắt bớt có thể làm thay đổi cảm giác về mức tăng; đọc số, không chỉ nhìn độ dốc.',
    q('Dãy 15, 18, 16 có mức thay đổi từ thời điểm 2 đến 3 là?', ['Tăng 2', 'Giảm 2', 'Tăng 3', 'Giảm 3'], 1, '16 − 18 = −2, tức giảm 2 đơn vị.'));
  topic(20, 'Tỉ lệ thức là đẳng thức của hai tỉ số a/b = c/d, trong đó b ≠ 0 và d ≠ 0.',
    'Hai thanh khác độ dài có cùng tỉ lệ phần tô minh họa một tỉ lệ thức.',
    ['Nhận biết tỉ lệ thức.', 'Dùng tích chéo để tìm số chưa biết.'],
    [t('Tỉ số bằng nhau', 'Có thể kiểm tra bằng rút gọn hoặc nhân chéo.', 'a/b = c/d ⇒ ad = bc'),
      t('Chiều đảo', 'Nếu ad = bc và b, d khác 0 thì a/b = c/d.'),
      t('Lập tỉ lệ thức', 'Khi a, b, c, d đều khác 0, có thể đổi vị trí các số để lập các tỉ lệ thức tương đương.')],
    [e('6/9 và 10/15 có lập thành tỉ lệ thức không?', ['Rút gọn 6/9 = 2/3 và 10/15 = 2/3.', 'Hoặc kiểm tra tích chéo: 6 × 15 = 9 × 10 = 90.'], 'Có: 6/9 = 10/15.'),
      e('Tìm x biết x/12 = 7/4.', ['Nhân chéo: 4x = 12 × 7 = 84.', 'Chia hai vế cho 4: x = 21; kiểm tra 21/12 = 7/4.'], 'x = 21.')],
    'Không nhân hai tử rồi so với hai mẫu; tích chéo là tử này nhân mẫu kia.',
    q('x/5 = 6/15 thì x bằng?', ['2', '3', '10', '18'], 0, '15x = 30 nên x = 2.'));
  topic(21, 'Nếu a/b = c/d = k thì (a + c)/(b + d) = k khi b, d, b + d khác 0; hiệu cũng cho tỉ số k khi b − d ≠ 0.',
    'Hai cặp đại lượng cùng tỉ lệ có thể gộp lại mà không đổi hệ số.',
    ['Vận dụng tính chất dãy tỉ số bằng nhau.', 'Chia một tổng theo tỉ lệ đã cho.'],
    [t('Tổng', 'Với nhiều tỉ số bằng nhau, tổng các tử chia tổng các mẫu bằng tỉ số chung nếu tổng mẫu khác 0.'),
      t('Hiệu', 'Hiệu các tử chia hiệu các mẫu cũng bằng tỉ số chung nếu hiệu mẫu khác 0.'),
      t('Tìm từng số', 'Tìm k từ tổng hoặc hiệu rồi nhân k với mỗi mẫu.')],
    [e('a/3 = b/5 và a + b = 64. Tìm a, b.', ['Tỉ số chung k = (a + b)/(3 + 5) = 64/8 = 8.', 'a = 3 × 8, b = 5 × 8; kiểm tra tổng 64.'], 'a = 24; b = 40.'),
      e('x/7 = y/4 và x − y = 18. Tìm x, y.', ['k = (x − y)/(7 − 4) = 18/3 = 6.', 'x = 7 × 6 = 42, y = 4 × 6 = 24.'], 'x = 42; y = 24.')],
    'Mẫu của tỉ số tổng hoặc hiệu phải khác 0.',
    q('a/2 = b/3, a + b = 25. Giá trị a là?', ['5', '10', '15', '20'], 1, 'k = 25/5 = 5 nên a = 2 × 5 = 10.'));
  topic(22, 'y tỉ lệ thuận với x theo hệ số k ≠ 0 nếu y = kx. Khi x ≠ 0, tỉ số y/x không đổi và bằng k.',
    'Mua cùng loại hàng với đơn giá cố định: gấp đôi số lượng thì gấp đôi chi phí.',
    ['Tìm hệ số tỉ lệ thuận và lập bảng.', 'Giải bài toán có tỉ số không đổi.'],
    [t('Công thức', 'y = kx; nếu y tỉ lệ thuận với x theo k thì x tỉ lệ thuận với y theo 1/k.'),
      t('Tính chất', 'Với x₁, x₂ khác 0: y₁/x₁ = y₂/x₂ = k và y₁/y₂ = x₁/x₂.'),
      t('Điều kiện mô hình', 'Đơn giá, vận tốc hoặc suất làm việc phải cố định trong mô hình.')],
    [e('3 kg gạo giá 54 nghìn đồng. Cùng đơn giá, 5 kg giá bao nhiêu?', ['Hệ số giá theo khối lượng là k = 54/3 = 18 nghìn đồng/kg.', 'y = 18 × 5 = 90.'], '90 nghìn đồng.'),
      e('y tỉ lệ thuận với x; x = −4 thì y = 10. Tính y khi x = 6.', ['k = y/x = 10/(−4) = −5/2.', 'Thay x = 6 vào y = kx: y = (−5/2) × 6.'], 'y = −15.')],
    'Có phí cố định cộng thêm thì tổng tiền thường không tỉ lệ thuận với số lượng.',
    q('y = 4x; khi x tăng 3 lần thì y thế nào?', ['Giảm 3 lần', 'Tăng 3 lần', 'Tăng 4 đơn vị', 'Không đổi'], 1, 'y/x luôn bằng 4.'));
  topic(23, 'y tỉ lệ nghịch với x theo hệ số a ≠ 0 nếu y = a/x, với x ≠ 0. Tích xy không đổi và bằng a.',
    'Cùng một công việc, tăng số người có cùng năng suất thì thời gian giảm theo tỉ lệ nghịch.',
    ['Tìm hệ số tỉ lệ nghịch.', 'Giải bài toán có tích không đổi.'],
    [t('Công thức', 'xy = a; x và y đều khác 0.'),
      t('Tính chất', 'x₁y₁ = x₂y₂ = a và y₁/y₂ = x₂/x₁.'),
      t('Mô hình thực tế', 'Cố định khối lượng công việc hoặc quãng đường; năng suất các người như nhau, không có thời gian chờ.')],
    [e('4 máy như nhau làm xong việc trong 9 giờ. 6 máy cần bao lâu?', ['Tổng khối lượng là 4 × 9 = 36 máy-giờ.', 'Thời gian của 6 máy là 36/6 = 6 giờ.'], '6 giờ.'),
      e('xy = −24. Khi x = −3 và x = 8 thì y bằng bao nhiêu?', ['Với x = −3: y = −24/(−3) = 8.', 'Với x = 8: y = −24/8 = −3; kiểm tra tích đều −24.'], 'Tương ứng y = 8 và y = −3.')],
    'Kiểm tra tích, không kiểm tra tỉ số; tăng x gấp đôi thì y còn một nửa.',
    q('y tỉ lệ nghịch với x, x = 2 thì y = 15. Khi x = 5, y bằng?', ['6', '10', '30', '37,5'], 0, 'xy = 30 nên y = 30/5 = 6.'));
  topic(24, 'Biểu thức đại số dùng số, chữ đại diện cho số và các phép toán. Giá trị của biểu thức được tính bằng cách thay chữ bằng giá trị cho trước.',
    'Một hình chữ nhật có cạnh thay đổi tạo ra công thức diện tích dùng chữ.',
    ['Viết biểu thức từ tình huống.', 'Tính giá trị biểu thức đúng thứ tự.'],
    [t('Biến', 'Chữ như x, y đại diện cho số có thể thay đổi; cần biết ý nghĩa và đơn vị.'),
      t('Viết gọn', '3 × x viết 3x; x × x viết x².'),
      t('Thay số', 'Thay số âm nên dùng ngoặc; với biểu thức có mẫu, giá trị mẫu phải khác 0.')],
    [e('Hình chữ nhật rộng x cm, dài hơn rộng 3 cm. Viết diện tích và tính khi x = 4.', ['Chiều dài là x + 3, diện tích là x(x + 3) cm².', 'Thay x = 4: 4 × (4 + 3) = 28.'], 'S = x(x + 3); khi x = 4 thì S = 28 cm².'),
      e('Tính 2a² − 3a + 1 khi a = −2.', ['Thay có ngoặc: 2 × (−2)² − 3 × (−2) + 1.', 'Tính lũy thừa rồi nhân: 8 + 6 + 1.'], '15.')],
    'Biểu thức khác phương trình: biểu thức không tự có dấu bằng hay yêu cầu tìm nghiệm.',
    q('3x + 2 tại x = −1 có giá trị?', ['−5', '−1', '1', '5'], 1, '3 × (−1) + 2 = −1.'));
  topic(25, 'Đa thức một biến là tổng các đơn thức của cùng một biến với số mũ nguyên không âm. Nghiệm của đa thức P là số a sao cho P(a) = 0.',
    'Xếp hạng tử theo số mũ; các hạng tử cùng số mũ có thể gộp.',
    ['Thu gọn, tìm bậc và hệ số của đa thức.', 'Tính giá trị và kiểm tra nghiệm.'],
    [t('Thu gọn', 'Cộng hệ số của các hạng tử cùng số mũ; thường sắp xếp theo số mũ giảm dần.'),
      t('Bậc và hệ số', 'Bậc đa thức khác 0 là số mũ lớn nhất có hệ số khác 0; đa thức 0 không có bậc.'),
      t('Nghiệm', 'Thay số vào để kiểm tra tổng bằng 0, không chỉ nhìn hệ số.')],
    [e('Thu gọn P(x) = 2x² − x + 3x² + 4; tìm bậc và hệ số tự do.', ['Gộp 2x² + 3x² = 5x² nên P(x) = 5x² − x + 4.', 'Số mũ lớn nhất là 2; hạng tử không chứa x là 4.'], 'Bậc 2; hệ số tự do 4.'),
      e('Số 3 có là nghiệm của Q(x) = 2x − 6 không?', ['Thay x = 3: Q(3) = 2 × 3 − 6.', 'Q(3) = 0 nên 3 là nghiệm.'], 'Có, vì Q(3) = 0.')],
    'Không gộp x² với x; sau thu gọn mới xác định bậc.',
    q('Bậc của 4x³ − 4x³ + 2x − 7 là?', ['3', '2', '1', '0'], 2, 'Thu gọn được 2x − 7, bậc 1.'));
  topic(26, 'Cộng hoặc trừ đa thức một biến bằng cách cộng hoặc trừ các hệ số của hạng tử cùng số mũ. Trừ một đa thức phải đổi dấu mọi hạng tử của đa thức bị trừ.',
    'Căn các cột x², x và hằng số như khi đặt tính số.',
    ['Cộng, trừ đa thức bằng nhóm hoặc đặt cột.', 'Kiểm tra kết quả sau khi bỏ ngoặc.'],
    [t('Cộng', 'Bỏ ngoặc rồi nhóm các hạng tử cùng số mũ.'),
      t('Trừ', 'Đổi dấu từng hạng tử trong đa thức đứng sau dấu trừ.'),
      t('Đặt cột', 'Sắp xếp cùng thứ tự số mũ; chỗ thiếu hạng tử có thể ghi hệ số 0.')],
    [e('P = 3x² + 2x − 1, Q = x² − 5x + 4. Tính P + Q.', ['Nhóm: (3 + 1)x² + (2 − 5)x + (−1 + 4).', 'Tính các hệ số: 4, −3, 3.'], '4x² − 3x + 3.'),
      e('A = 2x² − x + 5, B = −x² + 3x − 2. Tính A − B.', ['Đổi dấu B: A − B = 2x² − x + 5 + x² − 3x + 2.', 'Gộp cùng số mũ: 3x² − 4x + 7.'], '3x² − 4x + 7.')],
    'Dấu trừ trước ngoặc tác động tới cả hạng tử cuối.',
    q('(x² + 2) − (x² − 3x + 1) bằng?', ['3x + 1', '−3x + 1', '2x² − 3x + 3', '3x + 3'], 0, 'Bỏ ngoặc: x² + 2 − x² + 3x − 1 = 3x + 1.'));
  topic(27, 'Nhân hai đa thức bằng cách nhân mỗi hạng tử của đa thức này với từng hạng tử của đa thức kia, rồi cộng và thu gọn các tích.',
    'Chia một hình chữ nhật thành các ô để thấy đủ mọi tích hạng tử.',
    ['Nhân đơn thức với đa thức.', 'Nhân hai đa thức và thu gọn.'],
    [t('Đơn thức', 'Nhân các hệ số và cộng số mũ cùng cơ số.', '2x × 3x² = 6x³'),
      t('Phân phối', 'Mỗi hạng tử phải nhân với tất cả hạng tử ở ngoặc kia.'),
      t('Thu gọn', 'Sau khi khai triển, nhóm các hạng tử cùng số mũ.')],
    [e('Khai triển 3x(2x² − x + 4).', ['Nhân 3x với từng hạng tử: 6x³, −3x², 12x.', 'Ba hạng tử khác số mũ nên không gộp thêm.'], '6x³ − 3x² + 12x.'),
      e('Tính (x + 2)(x − 3).', ['Khai triển bốn tích: x² − 3x + 2x − 6.', 'Gộp −3x + 2x = −x.'], 'x² − x − 6.')],
    'Một bảng 2 × 2 phải có đủ bốn tích; kiểm tra dấu của tích âm.',
    q('(x + 1)(x + 4) bằng?', ['x² + 4', 'x² + 5x + 4', '2x + 5', 'x² + 4x + 1'], 1, 'Bốn tích là x², 4x, x, 4.'));
  topic(28, 'Chia P cho đa thức D ≠ 0 là tìm Q, R sao cho P = DQ + R, với R = 0 hoặc bậc R nhỏ hơn bậc D. R = 0 thì phép chia là chia hết.',
    'Phép chia đa thức lần lượt loại bỏ hạng tử bậc cao nhất, giống chia số theo cột.',
    ['Chia đa thức cho đơn thức và cho đa thức.', 'Kiểm tra thương, số dư bằng phép nhân ngược.'],
    [t('Chia đơn thức', 'Chia hệ số, trừ số mũ; chia hết từng hạng tử nếu số mũ của số bị chia không nhỏ hơn số mũ của số chia.'),
      t('Chia theo cột', 'Sắp xếp giảm dần; chia hạng tử đầu, nhân ngược, trừ, rồi lặp.'),
      t('Số dư', 'Dừng khi số dư bằng 0 hoặc có bậc thấp hơn số chia; luôn kiểm tra P = DQ + R.')],
    [e('Chia 12x³ − 6x² cho 3x.', ['Chia từng hạng tử: 12x³ : 3x = 4x², −6x² : 3x = −2x.', 'Nhân ngược: 3x(4x² − 2x) = 12x³ − 6x².'], 'Thương 4x² − 2x; dư 0.'),
      e('Chia x² + 3x + 5 cho x + 1.', ['x² : x = x; trừ x(x + 1) còn 2x + 5.', '2x : x = 2; trừ 2(x + 1) còn 3, bậc thấp hơn số chia.'], 'Thương x + 2, dư 3.')],
    'Số chia không được là đa thức 0; đừng bỏ số dư.',
    q('(x² − 4) chia cho (x − 2) có thương?', ['x − 2', 'x + 2', 'x² + 2', '2x'], 1, '(x − 2)(x + 2) = x² − 4, dư 0.'));
  topic(29, 'Biến cố là một điều được phát biểu về kết quả của phép thử. Biến cố chắc chắn luôn xảy ra, không thể không bao giờ xảy ra, ngẫu nhiên có thể xảy ra hoặc không.',
    'Liệt kê các kết quả trước rồi tô những kết quả làm phát biểu đúng.',
    ['Nhận biết ba loại biến cố.', 'Mô tả biến cố bằng các kết quả của phép thử.'],
    [t('Phép thử', 'Ví dụ gieo xúc xắc một lần có kết quả từ 1 đến 6.'),
      t('Chắc chắn, không thể', 'Chắc chắn gồm tất cả kết quả có thể; không thể không chứa kết quả nào.'),
      t('Ngẫu nhiên', 'Có kết quả làm biến cố xảy ra, có kết quả làm nó không xảy ra.')],
    [e('Gieo xúc xắc sáu mặt. Phân loại “số chấm nhỏ hơn 7” và “số chấm bằng 8”.', ['Mọi kết quả 1–6 đều nhỏ hơn 7.', 'Không có mặt nào mang 8 chấm.'], 'Nhỏ hơn 7: chắc chắn; bằng 8: không thể.'),
      e('Hộp có thẻ 1, 2, 3, 4. Rút một thẻ. “Số chẵn” là loại biến cố nào?', ['Thẻ 2 và 4 làm biến cố xảy ra.', 'Thẻ 1 và 3 làm biến cố không xảy ra.'], 'Biến cố ngẫu nhiên.')],
    'Kết quả chưa biết không đồng nghĩa mọi phát biểu đều là biến cố ngẫu nhiên.',
    q('Gieo xúc xắc: “số chấm lớn hơn 0” là?', ['Ngẫu nhiên', 'Không thể', 'Chắc chắn', 'Không phải biến cố'], 2, 'Cả sáu kết quả đều lớn hơn 0.'));
  topic(30, 'Xác suất đo khả năng xảy ra của biến cố, từ 0 đến 1. Nếu các kết quả đồng khả năng, xác suất bằng số kết quả thuận lợi chia tổng số kết quả.',
    'Các phần bằng nhau của vòng quay hoặc các mặt xúc xắc cân đối minh họa điều kiện đồng khả năng.',
    ['Tính xác suất trong phép thử đơn giản.', 'Phân biệt xác suất với kết quả của một lần thử.'],
    [t('Hai mức chắc chắn', 'Biến cố không thể có xác suất 0; chắc chắn có xác suất 1.'),
      t('Đồng khả năng', 'Chỉ đếm kết quả để chia khi các kết quả có khả năng xảy ra như nhau.'),
      t('Tỉ số', 'Mẫu là tổng số kết quả có thể, tử là số kết quả thuận lợi; không đếm lặp.')],
    [e('Gieo xúc xắc cân đối. Tính xác suất ra số chấm lớn hơn 4.', ['Có 6 kết quả đồng khả năng: 1, 2, 3, 4, 5, 6.', 'Thuận lợi là 5, 6, có 2 kết quả; tính 2/6.'], '1/3.'),
      e('Túi có 3 viên xanh, 2 viên đỏ cùng kích thước, được trộn đều. Lấy ngẫu nhiên một viên. Xác suất lấy đỏ?', ['Năm viên có khả năng được lấy như nhau.', 'Có 2 viên đỏ thuận lợi trong 5 viên.'], '2/5.')],
    'Xác suất 1/2 không đảm bảo cứ hai lần thử là có đúng một lần xảy ra.',
    q('Tung đồng xu cân đối một lần. Xác suất mặt ngửa là?', ['0', '1/4', '1/2', '1'], 2, 'Có hai kết quả đồng khả năng, một kết quả thuận lợi.'));
  topic(31, 'Trong một tam giác, cạnh đối diện góc lớn hơn là cạnh lớn hơn; ngược lại góc đối diện cạnh lớn hơn là góc lớn hơn.',
    'Tô cùng màu một góc và cạnh đối diện để tránh so nhầm cạnh kề.',
    ['So sánh cạnh từ góc và góc từ cạnh.', 'Ghép đúng cặp góc – cạnh đối diện.'],
    [t('Đối diện', 'Trong ΔABC: ∠A đối diện BC, ∠B đối diện AC, ∠C đối diện AB.'),
      t('Góc → cạnh', 'Nếu ∠A > ∠B thì BC > AC; hai góc bằng nhau thì hai cạnh đối diện bằng nhau.'),
      t('Cạnh → góc', 'Nếu AB > AC thì ∠C > ∠B; kết luận chỉ so sánh trong cùng một tam giác.')],
    [e('ΔABC có ∠A = 40°, ∠B = 65°. Sắp xếp các cạnh.', ['∠C = 180° − 40° − 65° = 75°.', '40° < 65° < 75° nên các cạnh đối diện tăng theo thứ tự.'], 'BC < AC < AB.'),
      e('ΔMNP có MN = 5, NP = 7, PM = 6. So sánh góc.', ['Các cạnh tăng: MN < PM < NP.', 'Góc đối diện tương ứng là ∠P, ∠N, ∠M.'], '∠P < ∠N < ∠M.')],
    'Cạnh đối diện một góc không đi qua đỉnh của góc đó.',
    q('Trong ΔABC, AB là cạnh lớn nhất. Góc lớn nhất là?', ['∠A', '∠B', '∠C', 'Không xác định'], 2, 'Góc C đối diện cạnh AB.'));
  topic(32, 'Từ một điểm ở ngoài một đường thẳng, đoạn vuông góc đến đường thẳng ngắn hơn mọi đường xiên đến đường thẳng đó.',
    'Chân vuông góc cho lối đi ngắn nhất từ một điểm đến một đường thẳng.',
    ['Phân biệt đường vuông góc và đường xiên.', 'Dùng quan hệ độ dài để xác định khoảng cách.'],
    [t('Chân vuông góc', 'AH ⟂ d với H thuộc d; AH là khoảng cách từ A đến d.'),
      t('Đường xiên', 'AB nối A với B thuộc d, B ≠ H, thì AB > AH.'),
      t('Lập luận', 'ΔAHB vuông tại H; cạnh huyền AB đối diện góc lớn nhất nên lớn hơn AH.')],
    [e('A ở ngoài d, AH ⟂ d. B thuộc d, B ≠ H, AB = 10 cm. AH có thể bằng 10 cm không?', ['ΔAHB vuông tại H, AB là cạnh huyền.', 'AB > AH nên AH < 10 cm.'], 'Không; AH < 10 cm.'),
      e('Từ nhà A đến đường d có đoạn AH vuông góc dài 6 m và lối xiên AB dài 8 m. Chọn lối ngắn nhất.', ['H thuộc d và AH ⟂ d nên AH là khoảng cách từ A đến d.', '6 < 8; mọi lối xiên khác cũng dài hơn AH.'], 'Chọn AH, dài 6 m.')],
    'Đoạn xiên không phải khoảng cách từ điểm đến đường thẳng.',
    q('AH ⟂ d, H và B thuộc d, B ≠ H. Quan hệ đúng?', ['AH > AB', 'AH = AB', 'AH < AB', 'Không so sánh được'], 2, 'Đường vuông góc ngắn hơn đường xiên.'));
  topic(33, 'Trong một tam giác, tổng độ dài hai cạnh bất kì lớn hơn cạnh còn lại. Với hai cạnh b, c, cạnh thứ ba a thỏa |b − c| < a < b + c.',
    'Hai thanh phải vươn tới nhau và tạo một góc không bẹt để khép thành tam giác.',
    ['Kiểm tra ba độ dài có tạo tam giác không.', 'Tìm khoảng giá trị của cạnh còn lại.'],
    [t('Bất đẳng thức', 'Ba độ dài phải dương; khi đã xếp tăng dần, chỉ cần kiểm tra tổng hai độ dài nhỏ hơn có lớn hơn độ dài lớn nhất không.'),
      t('Cận dưới', 'Một cạnh lớn hơn hiệu độ dài hai cạnh còn lại.'),
      t('Cận trên', 'Một cạnh nhỏ hơn tổng hai cạnh còn lại; dấu bất đẳng thức là nghiêm ngặt.')],
    [e('Ba đoạn 4 cm, 6 cm, 11 cm có làm thành tam giác không?', ['Đoạn lớn nhất là 11 cm; cộng hai đoạn còn lại: 4 + 6 = 10.', '10 < 11, không thỏa bất đẳng thức tam giác.'], 'Không.'),
      e('Hai cạnh là 5 cm, 8 cm. Cạnh thứ ba là số nguyên x cm. Tìm các giá trị x.', ['Cận dưới |8 − 5| = 3, cận trên 8 + 5 = 13.', '3 < x < 13 nên lấy các số nguyên từ 4 đến 12.'], 'x = 4, 5, 6, 7, 8, 9, 10, 11, 12.')],
    'Tổng bằng cạnh thứ ba chỉ tạo hình thẳng, không phải tam giác.',
    q('Bộ độ dài nào tạo tam giác?', ['2, 3, 5', '1, 2, 4', '3, 4, 6', '2, 2, 5'], 2, '3 + 4 = 7 > 6; các bộ khác không thỏa.'));
  topic(34, 'Ba trung tuyến của tam giác đồng quy tại trọng tâm, cách đỉnh bằng 2/3 độ dài trung tuyến. Ba phân giác đồng quy tại điểm cách đều ba cạnh.',
    'Hai bộ đường đặc biệt cùng gặp nhau, nhưng điểm gặp có tính chất khác nhau.',
    ['Dùng tỉ lệ chia trung tuyến của trọng tâm.', 'Nhận biết giao điểm phân giác và khoảng cách đến cạnh.'],
    [t('Trung tuyến', 'Nối đỉnh với trung điểm cạnh đối diện. G là trọng tâm thì AG = 2GM trên trung tuyến AM.'),
      t('Phân giác', 'Tia trong góc chia góc thành hai góc bằng nhau; lấy đoạn từ đỉnh đến cạnh đối diện.'),
      t('Điểm I', 'Giao ba phân giác nằm trong tam giác; các đoạn vuông góc từ I đến ba cạnh có độ dài bằng nhau.')],
    [e('AM là trung tuyến dài 12 cm; G là trọng tâm. Tính AG, GM.', ['AG = 2/3 × AM = 2/3 × 12 = 8.', 'GM = AM − AG = 12 − 8 = 4.'], 'AG = 8 cm; GM = 4 cm.'),
      e('I là giao hai phân giác của ΔABC. Khoảng cách từ I đến AB là 3 cm. Tìm khoảng cách đến AC, BC.', ['Ba phân giác đồng quy nên I cũng thuộc phân giác góc C.', 'I cách đều ba cạnh, đo bằng các đoạn vuông góc.'], 'Đều bằng 3 cm.')],
    'Trọng tâm cách đều không phải là tính chất chung; chỉ giao phân giác cách đều ba cạnh.',
    q('G là trọng tâm trên trung tuyến AM. AG : GM bằng?', ['1 : 1', '1 : 2', '2 : 1', '3 : 1'], 2, 'G chia trung tuyến theo tỉ số 2 : 1 kể từ đỉnh.'));
  topic(35, 'Ba đường trung trực của tam giác đồng quy tại điểm cách đều ba đỉnh. Ba đường cao đồng quy tại trực tâm.',
    'Trung trực gắn với cạnh và trung điểm; đường cao đi qua đỉnh và vuông góc đường thẳng chứa cạnh đối diện.',
    ['Phân biệt trung trực và đường cao.', 'Dùng tính chất giao điểm và nhận biết vị trí trực tâm.'],
    [t('Giao trung trực', 'O thỏa OA = OB = OC; O có thể ở trong, trên cạnh hoặc ngoài tam giác.'),
      t('Đường cao', 'Đường thẳng qua một đỉnh, vuông góc với đường thẳng chứa cạnh đối diện.'),
      t('Trực tâm', 'Trong tam giác nhọn: ở trong; vuông: ở đỉnh góc vuông; tù: ở ngoài.')],
    [e('O thuộc trung trực AB và AC, OA = 5 cm. Tính OB, OC.', ['Trên trung trực AB: OA = OB.', 'Trên trung trực AC: OA = OC; vậy cả ba khoảng cách bằng nhau.'], 'OB = OC = 5 cm.'),
      e('ΔABC vuông tại A. Xác định trực tâm.', ['AB ⟂ AC nên AB là đường cao từ B và AC là đường cao từ C.', 'Hai đường cao gặp nhau tại A; đường cao thứ ba cũng qua A.'], 'Trực tâm là A.')],
    'Trong tam giác tù cần kéo dài cạnh để dựng một số đường cao; không ép chân cao nằm trên đoạn cạnh.',
    q('Giao ba đường trung trực cách đều gì?', ['Ba cạnh', 'Ba đỉnh', 'Ba trung điểm bất kì', 'Chỉ hai cạnh'], 1, 'Trung trực cho tính chất cách đều hai đầu mút mỗi cạnh.'));
  topic(36, 'Hình hộp chữ nhật có sáu mặt là hình chữ nhật, tám đỉnh, mười hai cạnh. Hình lập phương là hình hộp chữ nhật có ba kích thước bằng nhau.',
    'Mở các mặt bên của hộp thành một dải chữ nhật để thấy diện tích xung quanh.',
    ['Nhận biết cấu tạo hình hộp và lập phương.', 'Tính diện tích xung quanh và thể tích.'],
    [t('Hộp chữ nhật', 'Với đáy kích thước a, b và chiều cao h cùng đơn vị, diện tích xung quanh bằng chu vi đáy nhân chiều cao.', 'Sxq = 2(a + b)h; V = abh'),
      t('Lập phương', 'Cạnh a: bốn mặt bên, mỗi mặt diện tích a².', 'Sxq = 4a²; V = a³'),
      t('Diện tích toàn phần', 'Cộng diện tích hai đáy vào diện tích xung quanh.', 'Stp = Sxq + 2Sđáy')],
    [e('Hộp dài 6 cm, rộng 4 cm, cao 3 cm. Tính Sxq và V.', ['Chu vi đáy 2(6 + 4) = 20 cm; Sxq = 20 × 3 = 60 cm².', 'V = 6 × 4 × 3 = 72 cm³.'], 'Sxq = 60 cm²; V = 72 cm³.'),
      e('Lập phương cạnh 5 cm. Tính diện tích toàn phần và thể tích.', ['Có 6 mặt vuông: Stp = 6 × 5² = 150 cm².', 'V = 5³ = 125 cm³.'], 'Stp = 150 cm²; V = 125 cm³.')],
    'Diện tích dùng đơn vị vuông, thể tích dùng đơn vị khối; đổi các chiều về cùng đơn vị trước.',
    q('Lập phương cạnh 2 cm có thể tích?', ['4 cm³', '6 cm³', '8 cm³', '12 cm³'], 2, 'V = 2³ = 8 cm³.'));
  topic(37, 'Lăng trụ đứng có hai đáy là hai đa giác bằng nhau nằm trong hai mặt phẳng song song; các mặt bên là hình chữ nhật, cạnh bên vuông góc với đáy.',
    'Kéo một đáy tam giác hoặc tứ giác theo phương vuông góc tạo ra lăng trụ đứng.',
    ['Nhận biết lăng trụ đứng tam giác, tứ giác.', 'Tính diện tích xung quanh và thể tích.'],
    [t('Cấu tạo', 'Đáy tam giác: 6 đỉnh, 9 cạnh, 5 mặt; đáy tứ giác: 8 đỉnh, 12 cạnh, 6 mặt.'),
      t('Xung quanh', 'Trải các mặt bên được dải hình chữ nhật có chiều dài bằng chu vi đáy.', 'Sxq = Cđáy × h'),
      t('Thể tích', 'Nhân diện tích đáy với chiều cao; chiều cao là độ dài cạnh bên của lăng trụ đứng.', 'V = Sđáy × h')],
    [e('Lăng trụ đứng có đáy tam giác vuông với cạnh góc vuông 3 cm, 4 cm, cạnh huyền 5 cm; cao 8 cm. Tính Sxq và V.', ['Chu vi đáy = 3 + 4 + 5 = 12 cm; Sxq = 12 × 8 = 96 cm².', 'Sđáy = 3 × 4/2 = 6 cm²; V = 6 × 8 = 48 cm³.'], 'Sxq = 96 cm²; V = 48 cm³.'),
      e('Lăng trụ đứng đáy hình thang có hai đáy 4 cm, 8 cm, hai cạnh bên đáy 3 cm, 5 cm và chiều cao hình thang 3 cm. Cạnh bên lăng trụ 10 cm. Tính V.', ['Sđáy = (4 + 8) × 3/2 = 18 cm².', 'Chiều cao lăng trụ là 10 cm, không phải 3 cm; V = 18 × 10.'], '180 cm³.')],
    'Phân biệt chiều cao của đa giác đáy với chiều cao lăng trụ.',
    q('Lăng trụ đứng có Sđáy = 12 cm², cao 7 cm. V bằng?', ['19 cm³', '42 cm³', '84 cm³', '168 cm³'], 2, 'V = 12 × 7 = 84 cm³.'));

  const reviews = {};
  function review(key, definition, refs, examples, quiz) {
    const first = topics[refs[0]], last = topics[refs[refs.length - 1]];
    reviews[key] = {
      definition, intro: `Kết nối các mô hình: ${first.theory[0].title.toLowerCase()} và ${last.theory[last.theory.length - 1].title.toLowerCase()}. Chọn điều kiện và quy tắc trước khi tính.`,
      goals: [first.goals[0], last.goals[1]],
      theory: [first.theory[0], last.theory[last.theory.length - 1]],
      examples, tip: `${first.tip} ${last.tip}`, quiz,
      visualKey: `r:${refs[0]}:${refs[refs.length - 1]}`
    };
  }
  review('v1-14', 'Quy đồng mẫu liên kết biểu diễn, so sánh và cộng trừ số hữu tỉ; phép nhân, chia cần kiểm tra dấu và số chia khác 0.', [1, 2],
    [e('Sắp xếp −1/2, −2/3 rồi tính tổng.', ['Quy đồng: −1/2 = −3/6, −2/3 = −4/6; −4 < −3.', 'Tổng = (−3 − 4)/6 = −7/6.'], '−2/3 < −1/2; tổng −7/6.'),
      e('Một bình có 7/8 lít nước, rót 1/4 lít rồi chia đều phần còn lại vào 3 cốc.', ['Còn 7/8 − 2/8 = 5/8 lít.', 'Mỗi cốc có (5/8) : 3 = 5/24 lít.'], '5/24 lít mỗi cốc.')],
    q('(−3/4) × (−2/3) bằng?', ['−1/2', '1/2', '2/3', '−2/3'], 1, 'Tích hai số âm dương; rút gọn được 1/2.'));
  review('v1-23', 'Lũy thừa được tính trước nhân chia; chuyển vế đổi dấu số hạng và giữ đẳng thức tương đương.', [3, 4],
    [e('Tính 2 − 3 × (−1/2)^2.', ['(−1/2)^2 = 1/4, nhân 3 được 3/4.', '2 − 3/4 = 8/4 − 3/4.'], '5/4.'),
      e('Tìm x biết x + (2/3)^2 = 7/9.', ['Tính (2/3)^2 = 4/9.', 'Chuyển 4/9: x = 7/9 − 4/9.'], 'x = 1/3.')],
    q('((1/3)^2)^2 bằng?', ['1/12', '1/27', '1/81', '1/9'], 2, 'Nhân số mũ 2 × 2 = 4, được 1/81.'));
  review('v1-25', 'Số hữu tỉ viết được dạng phân số mẫu khác 0; tính biểu thức và tìm số chưa biết phải tuân thủ thứ tự phép tính và quy tắc đẳng thức.', [2, 4],
    [e('Tính (5/6 − 1/3)^2 : (−1/4).', ['Trong ngoặc: 5/6 − 2/6 = 1/2; bình phương được 1/4.', 'Chia cho −1/4 tức nhân −4.'], '−1.'),
      e('Tìm x biết (3x)/4 − 1/2 = 1/4.', ['Chuyển −1/2: (3x)/4 = 1/4 + 1/2 = 3/4.', 'Nhân hai vế với 4/3 rồi kiểm tra.'], 'x = 1.')],
    q('Giá trị (−2)^3 + 10 là?', ['18', '2', '−2', '6'], 1, '(−2)^3 = −8; −8 + 10 = 2.'));
  review('v1-37', 'Số thực gồm hữu tỉ và vô tỉ; căn số học và giá trị tuyệt đối đều không âm, còn làm tròn cho giá trị gần đúng.', [6, 7],
    [e('Tính √36 − |−5/2|.', ['√36 = 6; |−5/2| = 5/2.', '6 − 5/2 = 12/2 − 5/2.'], '7/2.'),
      e('So sánh √10 và 3,1.', ['Cả hai số không âm; 3,1² = 9,61 < 10.', 'Do đó 3,1 < √10.'], '√10 > 3,1.')],
    q('Số nào vô tỉ?', ['0,(3)', '−2/7', '√9', '√3'], 3, '√3 vô tỉ; √9 = 3 và các số còn lại hữu tỉ.'));
  review('v1-39', 'Dạng thập phân hữu hạn hoặc tuần hoàn biểu diễn số hữu tỉ; vô hạn không tuần hoàn biểu diễn số vô tỉ. Khoảng cách đến 0 là giá trị tuyệt đối.', [5, 7],
    [e('Viết 4/9 dạng thập phân và làm tròn đến phần trăm.', ['Chia 4 : 9 được 0,(4).', 'Chữ số phần nghìn là 4 < 5, giữ hàng phần trăm.'], '0,(4) ≈ 0,44.'),
      e('Tìm x thỏa |x| = √16.', ['√16 = 4.', 'Hai điểm cách 0 một khoảng 4 là x = 4 và x = −4.'], 'x = 4 hoặc x = −4.')],
    q('Làm tròn √2 ≈ 1,414213… đến phần trăm được?', ['1,4', '1,41', '1,42', '1,414'], 1, 'Chữ số phần nghìn là 4, giữ 1,41.'));
  review('v1-50', 'Góc đối đỉnh bằng nhau, góc kề bù có tổng 180°; một cặp so le trong hoặc đồng vị bằng nhau là dấu hiệu song song.', [8, 9],
    [e('Cát tuyến tạo góc 63° tại a. Góc đối đỉnh với nó và một góc tại b là cặp đồng vị bằng nhau. Kết luận gì?', ['Góc đối đỉnh tại a cũng bằng 63°.', 'Cặp đồng vị bằng nhau nên a ∥ b.'], 'Góc tại b bằng 63°; a ∥ b.'),
      e('Hai góc kề bù là α và β, α = 2β. Tính chúng.', ['α + β = 180°, thay α = 2β được 3β = 180°.', 'β = 60°, α = 120°.'], 'α = 120°, β = 60°.')],
    q('Góc đối đỉnh với góc 109° bằng?', ['71°', '109°', '81°', '180°'], 1, 'Hai góc đối đỉnh bằng nhau.'));
  review('v1-58', 'Tính chất song song chỉ dùng sau khi có giả thiết song song; một chứng minh phải tách điều đã cho khỏi điều cần suy ra.', [10, 11],
    [e('a ∥ b, cắt bởi c; một góc trong cùng phía bằng 124°. Tìm góc kia.', ['Giả thiết song song cho tổng hai góc trong cùng phía bằng 180°.', 'Góc kia = 180° − 124°.'], '56°.'),
      e('a ∥ c, b ∥ c và a ≠ b. Tại sao a ∥ b?', ['Nếu a, b cắt nhau tại M thì M ở ngoài c.', 'Qua M có hai đường song song c, trái tính duy nhất của tiên đề Euclid.'], 'a ∥ b.')],
    q('Đo hai góc của một hình rồi kết luận định lí đúng mọi hình là?', ['Đủ chứng minh', 'Chưa đủ chứng minh', 'Một tiên đề', 'Một phép dựng'], 1, 'Đo chỉ kiểm tra trường hợp cụ thể.'));
  review('v1-59', 'Chứng minh song song từ cặp góc phù hợp rồi dùng tính chất để suy ra các góc khác; mọi bước cần đúng vị trí và điều kiện.', [9, 10],
    [e('Hai góc đồng vị tại a, b đều 72°. Tính góc trong kề bù với góc 72° tại b.', ['Đồng vị bằng nhau suy ra a ∥ b.', 'Góc kề bù bằng 180° − 72°.'], '108°.'),
      e('a ∥ b. Tia phân giác của một góc 98° tại giao điểm với c tạo góc nhỏ bao nhiêu? Góc đồng vị ở giao điểm kia bao nhiêu?', ['Phân giác chia 98° thành hai góc 49°.', 'Góc đồng vị với góc ban đầu bằng 98° do a ∥ b.'], '49° và 98°.')],
    q('Hai góc trong cùng phía khi hai đường thẳng song song có tổng?', ['90°', '180°', '270°', '360°'], 1, 'Tính chất của hai đường thẳng song song.'));
  review('v1-68', 'Tổng góc tam giác là 180°; c.c.c cần ba cặp cạnh tương ứng bằng nhau để suy ra các góc tương ứng bằng nhau.', [12, 13],
    [e('ΔABC = ΔDEF theo c.c.c, ∠A = 52°, ∠B = 61°. Tính ∠F.', ['∠C = 180° − 52° − 61° = 67°.', 'C tương ứng F nên ∠F = ∠C.'], '67°.'),
      e('ΔABC cân tại A; M ≠ A thuộc trung trực BC. Chứng minh ∠ABM = ∠ACM.', ['AB = AC do tam giác cân; MB = MC do M trên trung trực BC; AM chung.', 'ΔABM = ΔACM theo c.c.c, suy ra hai góc tại B và C tương ứng bằng nhau.'], '∠ABM = ∠ACM.')],
    q('Chỉ biết hai tam giác cùng chu vi có suy ra bằng nhau không?', ['Có luôn', 'Không', 'Chỉ cần cùng màu', 'Chỉ cần cùng hướng'], 1, 'Cùng chu vi không đảm bảo ba cặp cạnh tương ứng bằng nhau.'));
  review('v1-74', 'C.g.c yêu cầu góc xen giữa; g.c.g yêu cầu cạnh nằm giữa hai góc. Phải ghép đúng đỉnh tương ứng.', [13, 14],
    [e('ΔABC cân tại A; D thuộc BC, D ≠ B, C và AD là phân giác góc A. Chứng minh BD = CD.', ['Trong ΔABD, ΔACD có AB = AC, AD chung và ∠BAD = ∠DAC là hai góc xen giữa.', 'Dùng c.g.c, suy ra BD = CD.'], 'BD = CD.'),
      e('∠A = ∠D = 45°, ∠B = ∠E = 75°, AB = DE. Tính ∠F và so sánh BC với EF.', ['∠F = 180° − 45° − 75° = 60°.', 'ΔABC = ΔDEF theo g.c.g nên BC = EF.'], '∠F = 60°; BC = EF.')],
    q('AB = DE, AC = DF. Cần thêm điều kiện nào để dùng c.g.c?', ['∠B = ∠E', '∠C = ∠F', '∠A = ∠D', 'Cùng chu vi'], 2, 'Góc A, D xen giữa hai cặp cạnh đã cho.'));
  review('v1-85', 'Tam giác vuông có các trường hợp bằng nhau riêng; tam giác cân có hai góc đáy bằng nhau và trục đối xứng là trung trực của đáy.', [15, 16],
    [e('ΔABC cân tại A, ∠B = 57°. Tính ∠A.', ['∠C = ∠B = 57°.', '∠A = 180° − 2 × 57°.'], '66°.'),
      e('M là trung điểm BC, AM ⟂ BC. Chứng minh AB = AC bằng tam giác vuông.', ['ΔAMB, ΔAMC vuông tại M, AM chung và MB = MC.', 'Bằng nhau theo hai cạnh góc vuông; suy ra AB = AC.'], 'AB = AC.')],
    q('Điểm cách đều B và C thuộc đường nào?', ['BC', 'Trung trực BC', 'Đường bất kì qua B', 'Chỉ trung tuyến từ A'], 1, 'Đó là tính chất đảo của đường trung trực.'));
  review('v1-87', 'Kết hợp tổng góc, các trường hợp bằng nhau và tính chất tam giác cân để suy ra góc, cạnh; không suy từ hình vẽ chưa có căn cứ.', [14, 16],
    [e('AB = AC, M là trung điểm BC. Chứng minh AM ⟂ BC.', ['ΔABM = ΔACM theo c.c.c: AB = AC, BM = CM, AM chung.', '∠AMB = ∠AMC và kề bù nên mỗi góc là 90°.'], 'AM ⟂ BC.'),
      e('ΔABC vuông tại A có ∠B = 38°. ΔDEF vuông tại D, EF = BC và ∠E = ∠B. Tính ∠F và so sánh AC, DF.', ['∠F = 90° − 38° = 52°.', 'Hai tam giác vuông bằng nhau theo cạnh huyền – góc nhọn; AC tương ứng DF.'], '∠F = 52°; AC = DF.')],
    q('Tam giác đều có mỗi góc bằng?', ['30°', '45°', '60°', '90°'], 2, 'Ba góc bằng nhau, tổng 180°.'));
  review('v1-106', 'Biểu đồ quạt thể hiện cơ cấu trong tổng thể, biểu đồ đoạn thẳng thể hiện thay đổi theo thời gian; cả hai cần đơn vị và dữ liệu nhất quán.', [18, 19],
    [e('Nhóm 50 bạn có 20 bạn thích bóng đá. Tính tỉ lệ và góc quạt.', ['20/50 = 2/5 = 40%.', 'Góc quạt = 360° × 2/5.'], '40%; 144°.'),
      e('Số cây trồng ba tuần là 10, 16, 13. Nêu xu hướng và tổng.', ['Từ tuần 1 đến 2 tăng 6; tuần 2 đến 3 giảm 3.', 'Tổng 10 + 16 + 13 = 39.'], 'Tăng rồi giảm; tổng 39 cây.')],
    q('Muốn xem cơ cấu các loại cây trong vườn, chọn biểu đồ nào?', ['Đoạn thẳng theo giờ', 'Quạt tròn', 'Trục số', 'Sơ đồ tam giác'], 1, 'Quạt tròn biểu diễn các phần của một tổng thể.'));
  review('v1-108', 'Kiểm tra dữ liệu trước khi lập bảng và biểu đồ; tỉ lệ phải cộng thành 100%, còn biểu đồ theo thời gian nối các điểm theo đúng thứ tự.', [17, 19],
    [e('Khảo sát 30 bạn, mỗi bạn chọn một hoạt động: đọc 12, vẽ 9, thể thao 9. Lập tỉ lệ.', ['Tổng 12 + 9 + 9 = 30 khớp số bạn.', 'Các tỉ lệ là 12/30 = 40%, 9/30 = 30%, 9/30 = 30%.'], '40%, 30%, 30%; tổng 100%.'),
      e('Lượng mưa các ngày 1, 2, 3 là 4, 0, 6 mm. Ngày nào lớn nhất? Ngày 2 có thiếu dữ liệu không?', ['So sánh số liệu: lớn nhất là 6 mm ở ngày 3.', '0 mm là một số đo hợp lệ, không phải ô trống.'], 'Ngày 3; ngày 2 không thiếu dữ liệu.')],
    q('Bảng ghi 20 người nhưng đếm nhóm được 8 + 7 + 6. Cần làm gì?', ['Vẽ ngay', 'Bỏ một người tùy ý', 'Kiểm tra phiếu và nhóm', 'Đổi tổng thành 21 ngay'], 2, 'Tổng 21 không khớp 20; cần xác minh nguồn, không tự sửa.'));
  review('v2-10', 'Tỉ lệ thức cho tích chéo bằng nhau; dãy tỉ số bằng nhau cho phép dùng tổng hoặc hiệu để tìm tỉ số chung nếu mẫu mới khác 0.', [20, 21],
    [e('x/4 = y/7 và x + y = 55. Tìm x, y.', ['k = 55/(4 + 7) = 5.', 'x = 4 × 5, y = 7 × 5.'], 'x = 20; y = 35.'),
      e('Tìm t biết 3/8 = t/24 rồi kiểm tra tích chéo.', ['8t = 3 × 24 = 72 nên t = 9.', '3 × 24 = 8 × 9 = 72.'], 't = 9.')],
    q('a/5 = b/2, a − b = 18 thì a bằng?', ['6', '12', '30', '36'], 2, 'k = 18/(5 − 2) = 6; a = 30.'));
  review('v2-19', 'Tỉ lệ thuận giữ tỉ số không đổi, tỉ lệ nghịch giữ tích không đổi; điều kiện thực tế quyết định mô hình.', [22, 23],
    [e('4 vé cùng giá hết 100 nghìn đồng. 7 vé hết bao nhiêu?', ['Đơn giá = 100/4 = 25 nghìn đồng/vé; là tỉ lệ thuận.', '7 × 25 = 175.'], '175 nghìn đồng.'),
      e('5 người cùng năng suất làm việc trong 12 ngày. 10 người cần bao lâu?', ['Cùng công việc, tích người × ngày = 5 × 12 = 60.', '10 người cần 60/10 = 6 ngày.'], '6 ngày.')],
    q('Bảng (x;y) = (2;12), (3;8), (6;4) thể hiện?', ['Tỉ lệ thuận k = 6', 'Tỉ lệ nghịch a = 24', 'Tỉ lệ thuận k = 4', 'Không có tỉ lệ'], 1, 'Các tích đều bằng 24.'));
  review('v2-21', 'Tỉ số bằng nhau giúp chia một tổng theo tỉ lệ; mô hình y = kx hoặc xy = a cần hệ số khác 0 và các giả thiết cố định.', [21, 23],
    [e('Chia 84 cây cho ba tổ theo tỉ lệ 2 : 3 : 7.', ['Tổng số phần là 2 + 3 + 7 = 12; một phần là 84/12 = 7.', 'Nhân 7 với từng số phần.'], '14, 21, 49 cây.'),
      e('Đi cùng quãng đường, vận tốc 40 km/h mất 3 giờ. Vận tốc 60 km/h mất bao lâu?', ['Quãng đường cố định: 40 × 3 = 120 km.', 'Thời gian = 120/60 = 2 giờ, tỉ lệ nghịch với vận tốc.'], '2 giờ.')],
    q('y tỉ lệ thuận với x theo k = −3, x = 4 thì y bằng?', ['12', '−12', '−3/4', '−4/3'], 1, 'y = −3 × 4 = −12.'));
  review('v2-34', 'Biểu thức dùng chữ để mô tả đại lượng; đa thức được thu gọn theo số mũ, rồi cộng trừ hoặc thay số để tính giá trị và kiểm tra nghiệm.', [25, 26],
    [e('P = 2x² + x − 3, Q = −x² + 4x + 1. Tính P + Q tại x = 2.', ['P + Q = x² + 5x − 2.', 'Thay x = 2: 4 + 10 − 2 = 12.'], '12.'),
      e('A = 3x − 5, B = x − 1. Tìm nghiệm của A − B.', ['A − B = 3x − 5 − x + 1 = 2x − 4.', '2x − 4 = 0 nên x = 2; thay vào được 0.'], 'Nghiệm x = 2.')],
    q('Hệ số của x² trong (3x² + x) − (5x² − 2) là?', ['8', '2', '−2', '−8'], 2, '3 − 5 = −2.'));
  review('v2-44', 'Phân phối cho đủ các tích khi nhân đa thức; phép chia kiểm tra bằng P = DQ + R với bậc dư thấp hơn bậc số chia.', [27, 28],
    [e('Nhân (x − 4)(x + 2) rồi chia kết quả cho x + 2.', ['Tích = x² + 2x − 4x − 8 = x² − 2x − 8.', 'Nhân ngược cho thấy số bị chia = (x + 2)(x − 4).'], 'Tích x² − 2x − 8; thương x − 4, dư 0.'),
      e('Chia x² + 5x + 8 cho x + 2.', ['Lấy thương đầu x, trừ x² + 2x còn 3x + 8.', 'Lấy tiếp 3, trừ 3x + 6 còn 2.'], 'Thương x + 3; dư 2.')],
    q('3x(x − 2) bằng?', ['3x² − 2', '3x² − 6x', '3x − 6', 'x² − 6x'], 1, 'Nhân 3x với cả x và −2.'));
  review('v2-46', 'Thu gọn, sắp xếp, cộng trừ, nhân chia là các thao tác trên đa thức một biến; nghiệm là giá trị làm đa thức bằng 0.', [25, 28],
    [e('P = (x + 3)(x − 1) − (x² + 2x). Thu gọn và xác định bậc.', ['Khai triển tích: x² + 2x − 3.', 'Trừ x² + 2x còn −3, là hằng số khác 0.'], 'P = −3, bậc 0.'),
      e('Q = (x − 2)(x + 5). Kiểm tra 2 và −5 là nghiệm, rồi chia Q cho x − 2.', ['Q(2) = 0 × 7 = 0; Q(−5) = (−7) × 0 = 0.', 'Q đã ở dạng (x − 2)(x + 5) nên phép chia hết.'], '2, −5 là nghiệm; thương x + 5, dư 0.')],
    q('Đa thức 0 có bậc nào?', ['0', '1', '−1', 'Không có bậc'], 3, 'Bậc chỉ xác định cho đa thức khác 0.'));
  review('v2-56', 'Biến cố được xác định từ kết quả của phép thử; nếu đồng khả năng, xác suất là phần thuận lợi trong toàn bộ kết quả.', [29, 30],
    [e('Rút ngẫu nhiên một thẻ từ các thẻ giống nhau ghi 1–8. Tính xác suất số chia hết cho 3.', ['Tám thẻ đồng khả năng; thuận lợi là 3, 6.', 'Có 2 kết quả thuận lợi nên xác suất 2/8.'], '1/4.'),
      e('Gieo xúc xắc cân đối. Phân loại và tính xác suất “ra số 0”.', ['Các kết quả chỉ là 1–6, không có 0.', 'Biến cố không thể có xác suất 0.'], 'Không thể; xác suất 0.')],
    q('Gieo xúc xắc cân đối: xác suất ra số lẻ là?', ['1/6', '1/3', '1/2', '1'], 2, 'Thuận lợi 1, 3, 5 trong 6 kết quả.'));
  review('v2-58', 'Xác suất nằm trong đoạn từ 0 đến 1; tính bằng đếm kết quả cần điều kiện đồng khả năng, không phải mọi tên nhóm đều có xác suất bằng nhau.', [29, 30],
    [e('Vòng quay có 8 phần bằng nhau, 3 phần vàng, 5 phần xanh. Tính xác suất vàng và xanh.', ['Các phần có cùng cơ hội; vàng chiếm 3/8.', 'Xanh chiếm 5/8; tổng hai xác suất bằng 1.'], 'Vàng 3/8, xanh 5/8.'),
      e('Túi chỉ có 6 viên đỏ giống nhau. Xác suất lấy đỏ, lấy xanh là bao nhiêu?', ['Mọi kết quả đều là viên đỏ: chắc chắn.', 'Không có viên xanh: không thể.'], 'Đỏ: 1; xanh: 0.')],
    q('Hộp có 1 thẻ A và 4 thẻ B cùng kích thước. Rút đều ngẫu nhiên; xác suất A là?', ['1/2', '1/4', '1/5', '4/5'], 2, 'Đếm năm thẻ đồng khả năng, chỉ một thẻ A.'));
  review('v2-70', 'Trong cùng tam giác, góc lớn đối diện cạnh lớn; đường vuông góc ngắn hơn đường xiên và ba cạnh phải thỏa bất đẳng thức nghiêm ngặt.', [31, 33],
    [e('Tam giác có các cạnh 5, 7, 9. Kiểm tra tồn tại và xác định góc lớn nhất.', ['5 + 7 = 12 > 9 nên tạo được tam giác.', 'Cạnh 9 lớn nhất, góc đối diện nó lớn nhất.'], 'Tạo được tam giác; góc đối diện cạnh 9 lớn nhất.'),
      e('AH ⟂ BC, H thuộc BC, B ≠ H. Biết AB = 7, AC = 10. Nêu hai cận trên cho AH.', ['AH < AB vì AB là đường xiên.', 'C cũng khác H: nếu C = H thì AC = AH < AB, trái 10 > 7; nên AH < AC.'], 'AH < 7 và AH < 10; cận mạnh hơn là AH < 7.')],
    q('Cạnh x của tam giác có hai cạnh 6 và 9 phải thỏa?', ['3 ≤ x ≤ 15', '3 < x < 15', 'x > 15', 'x < 3'], 1, '|9 − 6| < x < 9 + 6.'));
  review('v2-82', 'Trọng tâm chia trung tuyến theo tỉ số 2 : 1; giao phân giác cách đều cạnh, giao trung trực cách đều đỉnh, trực tâm là giao đường cao.', [34, 35],
    [e('G là trọng tâm và AG = 10 cm trên trung tuyến AM. Tính GM, AM.', ['AG = 2GM nên GM = 10/2 = 5 cm.', 'AM = AG + GM = 15 cm.'], 'GM = 5 cm; AM = 15 cm.'),
      e('O là giao trung trực, I là giao phân giác. OA = 7 cm, khoảng cách từ I đến AB là 2 cm. Suy ra gì?', ['O cách đều ba đỉnh nên OB = OC = 7 cm.', 'I cách đều ba cạnh nên khoảng cách đến AC, BC đều 2 cm.'], 'OB = OC = 7 cm; I cách AC, BC đều 2 cm.')],
    q('Trực tâm tam giác vuông nằm ở đâu?', ['Trung điểm cạnh huyền', 'Trọng tâm', 'Đỉnh góc vuông', 'Ngoài tam giác'], 2, 'Hai cạnh góc vuông là hai đường cao gặp tại đỉnh góc vuông.'));
  review('v2-84', 'Các quan hệ cạnh – góc, bất đẳng thức tam giác và bốn loại đường đặc biệt giúp kiểm tra hình và suy ra độ dài với đủ giả thiết.', [33, 35],
    [e('Tam giác ABC có AB = 6, AC = 8, BC = 10. So sánh góc và cho biết O giao trung trực có OA = 5 thì OB bằng bao nhiêu.', ['6 < 8 < 10 nên ∠C < ∠B < ∠A.', 'O cách đều ba đỉnh nên OB = OA.'], '∠C < ∠B < ∠A; OB = 5.'),
      e('AM là trung tuyến, G trọng tâm, GM = 3. Nếu I giao phân giác cách AB là 1 thì tính AG và khoảng cách từ I đến BC.', ['AG = 2GM = 6.', 'I cách đều ba cạnh, nên khoảng cách đến BC bằng 1.'], 'AG = 6; khoảng cách từ I đến BC là 1.')],
    q('Đường cao từ A phải vuông góc với?', ['AB', 'AC', 'Đường thẳng BC', 'Trung tuyến từ B'], 2, 'Đường cao từ đỉnh vuông góc đường thẳng chứa cạnh đối diện.'));
  review('v2-92', 'Hộp chữ nhật có Sxq = chu vi đáy × chiều cao và V = diện tích đáy × chiều cao; lập phương có ba kích thước bằng nhau.', [36, 36],
    [e('Hộp 8 cm × 5 cm × 4 cm, lấy đáy 8 × 5. Tính Stp.', ['Sxq = 2(8 + 5) × 4 = 104 cm².', 'Hai đáy có diện tích 2 × 8 × 5 = 80 cm²; cộng lại.'], '184 cm².'),
      e('Lập phương thể tích 64 cm³. Tìm cạnh và Sxq.', ['4³ = 64 nên cạnh bằng 4 cm.', 'Sxq = 4 × 4² = 64 cm².'], 'Cạnh 4 cm; Sxq = 64 cm².')],
    q('Đổi 1 m³ sang cm³ được?', ['100', '1 000', '10 000', '1 000 000'], 3, '1 m = 100 cm nên 1 m³ = 100³ cm³.'));
  review('v2-100', 'Ở lăng trụ đứng, diện tích xung quanh dùng chu vi đáy, thể tích dùng diện tích đáy; cả hai nhân chiều cao lăng trụ.', [37, 37],
    [e('Lăng trụ đứng đáy tam giác có chu vi 18 cm, diện tích 12 cm², cao 5 cm. Tính Sxq, V.', ['Sxq = 18 × 5 = 90 cm².', 'V = 12 × 5 = 60 cm³.'], '90 cm²; 60 cm³.'),
      e('Lăng trụ đứng đáy tứ giác có Sđáy = 20 cm² và V = 140 cm³. Tính chiều cao.', ['V = Sđáy × h nên 20h = 140.', 'h = 140/20 = 7; nhân kiểm tra 20 × 7 = 140.'], '7 cm.')],
    q('Lăng trụ đứng tam giác có bao nhiêu mặt?', ['3', '4', '5', '6'], 2, 'Hai đáy tam giác và ba mặt bên chữ nhật.'));
  review('v2-102', 'Hình hộp chữ nhật là lăng trụ đứng đáy chữ nhật; công thức V = Sđáy × h và Sxq = Cđáy × h dùng chung cho các lăng trụ đứng.', [36, 37],
    [e('Hộp đáy 7 cm × 3 cm cao 4 cm và lăng trụ đáy tam giác diện tích 21 cm² cao 4 cm. So sánh thể tích.', ['Hộp có Sđáy = 7 × 3 = 21 cm².', 'Cả hai đều có V = 21 × 4 = 84 cm³.'], 'Hai thể tích bằng nhau, đều 84 cm³.'),
      e('Lăng trụ đứng có chu vi đáy 24 cm, cao 6 cm, diện tích đáy 30 cm². Tính Stp.', ['Sxq = 24 × 6 = 144 cm².', 'Cộng hai đáy: Stp = 144 + 2 × 30.'], '204 cm².')],
    q('Để tính thể tích cần biết?', ['Chu vi đáy và chiều cao', 'Diện tích đáy và chiều cao', 'Chỉ số mặt', 'Chỉ cạnh lớn nhất'], 1, 'V = Sđáy × h.'));
  review('v2-110', 'Ôn tập nối số thực, tỉ lệ, đa thức, xác suất và hình học: mỗi phép tính hoặc kết luận phải đi kèm đúng điều kiện của mô hình.', [21, 37],
    [e('Rút đều một trong 10 thẻ ghi 1–10. Tính xác suất số chẵn và giá trị P(x) = x² − 3x tại x = 4.', ['Có 5 số chẵn trong 10 kết quả đồng khả năng nên xác suất 5/10 = 1/2.', 'P(4) = 16 − 12 = 4.'], 'Xác suất 1/2; P(4) = 4.'),
      e('Hộp đáy chữ nhật có hai cạnh tỉ lệ 2 : 3, tổng 25 cm và cao 4 cm. Tính thể tích.', ['a/2 = b/3; tỉ số chung 25/5 = 5 nên a = 10, b = 15 cm.', 'V = 10 × 15 × 4 = 600 cm³.'], '600 cm³.')],
    q('Tam giác cân tại A có góc A = 36°. Góc B bằng?', ['36°', '54°', '72°', '144°'], 2, '(180° − 36°)/2 = 72°.'));
  reviews['v2-110'].theory = [
    t('Số và đại số', 'Phân biệt hữu tỉ, vô tỉ; √a ≥ 0 khi a ≥ 0. Tỉ lệ thuận giữ tỉ số, nghịch giữ tích. Gộp đa thức theo số mũ.'),
    t('Thống kê và xác suất', 'Biểu đồ cần nguồn, đơn vị, thang đo; công thức đếm xác suất cần các kết quả đồng khả năng.'),
    t('Hình học', 'Tổng góc tam giác 180°; bằng nhau cần đủ giả thiết. Giao phân giác cách đều cạnh, giao trung trực cách đều đỉnh.'),
    t('Hình khối', 'V = Sđáy × h; Sxq = Cđáy × h cho lăng trụ đứng. Đổi cùng đơn vị trước khi tính.')
  ];
  reviews['v2-110'].goals = ['Kết nối số thực, tỉ lệ, đa thức, thống kê và xác suất.', 'Vận dụng điều kiện hình học và công thức hình khối.'];

  const activities = {
    geo: {
      visualKey: 'geo', definition: 'Dựng hình là tạo đối tượng thỏa các quan hệ toán học đã cho; hình đúng phải giữ các quan hệ khi kéo thay đổi điểm tự do.',
      intro: 'Mô phỏng quy trình GeoGebra bằng hình SVG có sẵn, không cần tải phần mềm hay mạng.',
      goals: ['Dựng trung điểm, trung trực, phân giác và tam giác.', 'Kiểm tra quan hệ hình học thay vì chỉ nhìn hình.'],
      theory: [t('Đối tượng phụ thuộc', 'Đặt A, B rồi dựng M là trung điểm AB và d vuông góc AB tại M; không đặt M chỉ bằng mắt.'),
        t('Kiểm tra', 'Điểm P trên d phải thỏa PA = PB; kéo A hoặc B thì quan hệ được bảo toàn.'),
        t('Tam giác bằng nhau', 'Dựng cạnh và góc bằng công cụ phù hợp; đo là kiểm tra, không thay thế chứng minh.')],
      examples: [e('Dựng tam giác cân đáy AB = 6 cm bằng trung trực.', ['Dựng trung điểm M của AB và đường d vuông góc AB tại M.', 'Chọn P trên d, P ≠ M, nối PA, PB; vì P trên trung trực nên PA = PB.'], 'ΔPAB cân tại P.'),
        e('Dựng tia phân giác một góc 80° và kiểm tra.', ['Đặt hai tia Ox, Oy tạo góc 80°; dùng phép dựng phân giác để tạo Ot trong góc.', 'Đo hai góc nhỏ: mỗi góc là 80°/2 = 40°; quan hệ chia đôi vẫn giữ khi đổi góc.'], '∠xOt = ∠tOy = 40°.')],
      tip: 'Các mô hình này hoạt động offline; GeoGebra là hoạt động tùy chọn nếu đã có phần mềm.',
      quiz: q('Muốn dựng trung trực AB, cần điều kiện nào?', ['Đi qua A', 'Vuông góc AB tại trung điểm', 'Song song AB', 'Đi qua điểm bất kì'], 1, 'Trung trực phải thỏa cả trung điểm và vuông góc.')
    },
    population: {
      visualKey: 'population', definition: 'Cơ cấu dân số là tỉ lệ các nhóm trong tổng dân số theo một tiêu chí. Các nhóm phải không trùng nhau và cộng đủ tổng thể.',
      intro: 'Đọc biểu đồ dân số theo thời gian và biểu đồ cơ cấu; số liệu minh họa bên dưới là giả định, không phải thống kê Việt Nam.',
      goals: ['Đọc thay đổi dân số và cơ cấu nhóm.', 'Ghi rõ năm, nguồn và đơn vị của dữ liệu.'],
      theory: [t('Quy mô', 'Biểu đồ đoạn thẳng cho thấy quy mô dân số qua các năm; không nhầm số người với tỉ lệ.'),
        t('Cơ cấu', 'Biểu đồ quạt so sánh các nhóm ở cùng thời điểm; các tỉ lệ tổng 100%.'),
        t('Nguồn và so sánh', 'Sử dụng báo cáo dân số Việt Nam có nguồn, năm rõ ràng; không nối số liệu khác phạm vi như cùng một chuỗi.')],
      examples: [e('Địa phương giả định có dân số 20, 22, 25 nghìn người qua ba năm. Mức tăng mỗi khoảng?', ['Khoảng đầu: 22 − 20 = 2 nghìn người.', 'Khoảng sau: 25 − 22 = 3 nghìn người; khoảng sau tăng nhiều hơn.'], 'Tăng 2 rồi 3 nghìn người.'),
        e('Dân số giả định 40 nghìn; nhóm dưới 15 tuổi chiếm 25%. Có bao nhiêu người nhóm này?', ['25% = 1/4.', '40 × 1/4 = 10 nghìn; phần quạt tương ứng 90°.'], '10 nghìn người; 90°.')],
      tip: 'Không dùng các số giả định ở đây làm số liệu dân số Việt Nam thực tế.',
      quiz: q('Biểu đồ cơ cấu ba nhóm ghi 25%, 60%, 20%. Cần làm gì?', ['Dùng ngay', 'Kiểm tra vì tổng 105%', 'Xóa nhóm cuối', 'Coi tổng là 100%'], 1, 'Các nhóm của một tổng thể phải cộng đúng 100%.')
    },
    proportion: {
      visualKey: 'proportion', definition: 'Đổi đơn vị dùng hệ số chuyển đổi cố định; phần trăm biểu thị tỉ lệ trên 100. Quy tắc 72 ước lượng số năm gấp đôi bằng 72 chia lãi suất phần trăm hằng năm.',
      intro: 'Thực hành đổi đơn vị và tính tỉ lệ tiền giảm giá, lãi suất; phân biệt kết quả chính xác với ước lượng.',
      goals: ['Đổi đơn vị bằng hệ số tỉ lệ thuận.', 'Tính phần trăm tài chính và hiểu giới hạn quy tắc 72.'],
      theory: [t('Đổi đơn vị', 'Với 1 inch = 2,54 cm, độ dài cm tỉ lệ thuận với độ dài inch theo hệ số 2,54.'),
        t('Giảm giá và lãi', 'Số tiền giảm hoặc lãi bằng số tiền gốc nhân tỉ lệ/100. Phân biệt lãi một năm với lãi nhập gốc các năm sau.'),
        t('Quy tắc 72', 'Nếu lãi nhập gốc hằng năm ở mức r% cố định, thời gian gấp đôi ước chừng 72/r năm; đây là gần đúng, không phải đẳng thức chính xác.')],
      examples: [e('Độ dài 18 inch bằng bao nhiêu cm?', ['Dùng hệ số 2,54 cm/inch: y = 2,54x.', 'Thay x = 18: y = 2,54 × 18 = 45,72.'], '45,72 cm.'),
        e('Món đồ giá 250 nghìn đồng được giảm 12%. Tính tiền trả; đồng thời ước lượng số năm tiền tiết kiệm gấp đôi ở lãi kép 6%/năm.', ['Tiền giảm = 250 × 12/100 = 30 nghìn; tiền trả = 250 − 30 = 220 nghìn.', 'Theo quy tắc 72, thời gian gấp đôi ước chừng 72/6 = 12 năm, với lãi nhập gốc và lãi suất cố định.'], 'Trả 220 nghìn đồng; khoảng 12 năm để gấp đôi.')],
      tip: 'Quy tắc 72 chỉ là ước lượng; không cam kết lợi nhuận hay thay thế tính lãi thực tế.',
      quiz: q('Theo quy tắc 72, lãi kép cố định 8%/năm gấp đôi sau khoảng?', ['8 năm', '9 năm', '16 năm', '72 năm'], 1, '72/8 = 9 năm, là thời gian ước lượng.')
    },
    spinner: {
      visualKey: 'spinner', definition: 'Vòng quay chia các phần bằng nhau tạo các kết quả đồng khả năng nếu cơ cấu quay công bằng. Tần suất thực nghiệm là số lần xảy ra chia số lần thử.',
      intro: 'Thiết kế vòng quay, dự đoán bằng tỉ lệ diện tích rồi ghi kết quả thử nghiệm.',
      goals: ['Thiết kế vòng quay với xác suất đã định.', 'So sánh tần suất thử với xác suất lí thuyết.'],
      theory: [t('Thiết kế', 'Chia 8 phần bằng nhau; mỗi phần 45°. Ghi màu và số phần mỗi màu.'),
        t('Dự đoán', 'Nếu các phần đồng khả năng, xác suất màu bằng số phần màu đó chia 8.'),
        t('Thực nghiệm', 'Ghi mọi lần thử; tần suất có thể khác xác suất, không tự sửa kết quả cho khớp.')],
      examples: [e('Vòng quay có 8 phần bằng nhau, 2 vàng, 6 xanh. Tính xác suất vàng.', ['Hai phần vàng thuận lợi trong 8 phần đồng khả năng.', '2/8 = 1/4; các phần vàng có tổng góc 90°.'], '1/4.'),
        e('Quay 40 lần được vàng 13 lần. Tính tần suất và so với 1/4.', ['Tần suất vàng = 13/40 = 0,325.', '1/4 = 0,25; chênh lệch 0,075 là có thể trong thử ngẫu nhiên.'], '0,325, lớn hơn 0,25; không chứng minh vòng quay sai.')],
      tip: 'Đây là mô hình minh họa, không khuyến khích trò chơi đặt cược.',
      quiz: q('Muốn xác suất vàng 3/8 trên vòng 8 phần bằng nhau, tô bao nhiêu phần?', ['2', '3', '4', '6'], 1, 'Số phần thuận lợi là 3 trong tổng 8.')
    },
    gift: {
      visualKey: 'gift', definition: 'Hình khai triển trải các mặt của khối lên mặt phẳng để gấp lại. Hộp quà và chân đế lịch có thể được tạo từ hình khai triển của hộp hoặc lăng trụ đứng.',
      intro: 'Dự tính bìa theo diện tích mặt, thêm mép dán riêng rồi gấp mô hình.',
      goals: ['Thiết kế hộp và chân đế lịch từ hình khai triển.', 'Tính bìa và thể tích, phân biệt mép dán.'],
      theory: [t('Mặt ghép', 'Các cạnh ghép phải bằng nhau; bố trí sao cho gấp không chồng mặt.'),
        t('Diện tích bìa', 'Khối kín: diện tích xung quanh cộng hai đáy; mép dán tính thêm.'),
        t('Chân đế', 'Chân đế lăng trụ đứng tam giác có ba mặt bên chữ nhật; có thể bỏ hai đáy khi chỉ làm dải đỡ lịch.')],
      examples: [e('Làm hộp lập phương cạnh 4 cm kín sáu mặt, chưa tính mép dán. Cần bao nhiêu bìa?', ['Một mặt có diện tích 4² = 16 cm².', 'Sáu mặt cần 6 × 16 = 96 cm²; thể tích hộp 4³ = 64 cm³.'], '96 cm² bìa; thể tích 64 cm³.'),
        e('Chân đế lịch dài 12 cm, tiết diện tam giác có ba cạnh 5, 5, 6 cm. Tính bìa ba mặt bên.', ['Chu vi tiết diện là 5 + 5 + 6 = 16 cm.', 'Diện tích ba mặt bên = 16 × 12 = 192 cm², chưa tính hai đầu và mép dán.'], '192 cm².')],
      tip: 'Gấp thử trên giấy nháp; diện tích tính toán chưa bao gồm mép dán hay hao hụt cắt.',
      quiz: q('Dải mặt bên lăng trụ đứng tam giác có bao nhiêu hình chữ nhật?', ['2', '3', '4', '6'], 1, 'Mỗi cạnh của đáy tam giác tạo một mặt bên.')
    }
  };

  const titles = [
    '', 'Tập hợp các số hữu tỉ', 'Cộng, trừ, nhân, chia số hữu tỉ', 'Lũy thừa với số mũ tự nhiên của một số hữu tỉ',
    'Thứ tự thực hiện các phép tính. Quy tắc chuyển vế', 'Làm quen với số thập phân vô hạn tuần hoàn',
    'Số vô tỉ. Căn bậc hai số học', 'Tập hợp các số thực', 'Góc ở vị trí đặc biệt. Tia phân giác của một góc',
    'Hai đường thẳng song song và dấu hiệu nhận biết', 'Tiên đề Euclid. Tính chất của hai đường thẳng song song',
    'Định lí và chứng minh định lí', 'Tổng các góc trong một tam giác',
    'Hai tam giác bằng nhau. Trường hợp bằng nhau thứ nhất của tam giác',
    'Trường hợp bằng nhau thứ hai và thứ ba của tam giác', 'Các trường hợp bằng nhau của tam giác vuông',
    'Tam giác cân. Đường trung trực của đoạn thẳng', 'Thu thập và phân loại dữ liệu', 'Biểu đồ hình quạt tròn',
    'Biểu đồ đoạn thẳng', 'Tỉ lệ thức', 'Tính chất của dãy tỉ số bằng nhau', 'Đại lượng tỉ lệ thuận',
    'Đại lượng tỉ lệ nghịch', 'Biểu thức đại số', 'Đa thức một biến', 'Phép cộng và phép trừ đa thức một biến',
    'Phép nhân đa thức một biến', 'Phép chia đa thức một biến', 'Làm quen với biến cố',
    'Làm quen với xác suất của biến cố', 'Quan hệ giữa góc và cạnh đối diện trong một tam giác',
    'Quan hệ giữa đường vuông góc và đường xiên', 'Quan hệ giữa ba cạnh của một tam giác',
    'Sự đồng quy của ba đường trung tuyến, ba đường phân giác trong một tam giác',
    'Sự đồng quy của ba đường trung trực, ba đường cao trong một tam giác',
    'Hình hộp chữ nhật và hình lập phương', 'Hình lăng trụ đứng tam giác và hình lăng trụ đứng tứ giác'
  ];
  const B = (n, page) => [n, page];
  const R = (page, title = 'Luyện tập chung') => [null, page, title, 'review'];
  const A = (page, title, key) => [null, page, title, 'activity', key];
  function chapter(volume, key, title, rows) {
    return {
      id: `g7-v${volume}-${key}`, title,
      lessons: rows.map(([number, page, name, kind, activity]) => {
        const source = number ? topics[number] : kind === 'activity' ? activities[activity] : reviews[`v${volume}-${page}`];
        if (!source) throw new Error(`Thiếu nội dung Toán 7: tập ${volume}, trang ${page}`);
        return {
          id: number ? `g7-v${volume}-b${number}` : `g7-v${volume}-${key}-${kind}-${page}`,
          number: number || null, title: name || titles[number], page, kind: kind || 'lesson',
          ...JSON.parse(JSON.stringify(source))
        };
      })
    };
  }
  window.MATH_GRADES = window.MATH_GRADES || {};
  window.MATH_GRADES[7] = {
    1: { title: 'Tập 1', grade: 7, volume: 1, chapters: [
      chapter(1, 'c1', 'Chương I. Số hữu tỉ', [B(1, 5), B(2, 10), R(14), B(3, 16), B(4, 20), R(23), R(25, 'Bài tập cuối chương I')]),
      chapter(1, 'c2', 'Chương II. Số thực', [B(5, 26), B(6, 29), B(7, 33), R(37), R(39, 'Bài tập cuối chương II')]),
      chapter(1, 'c3', 'Chương III. Góc và đường thẳng song song', [B(8, 40), B(9, 46), R(50), B(10, 51), B(11, 55), R(58), R(59, 'Bài tập cuối chương III')]),
      chapter(1, 'c4', 'Chương IV. Tam giác bằng nhau', [B(12, 60), B(13, 63), R(68), B(14, 70), R(74), B(15, 75), B(16, 80), R(85), R(87, 'Bài tập cuối chương IV')]),
      chapter(1, 'c5', 'Chương V. Thu thập và biểu diễn dữ liệu', [B(17, 88), B(18, 93), B(19, 100), R(106), R(108, 'Bài tập cuối chương V')]),
      chapter(1, 'activities', 'Hoạt động thực hành trải nghiệm', [
        A(110, 'Vẽ hình đơn giản với phần mềm GeoGebra', 'geo'),
        A(115, 'Dân số và cơ cấu dân số Việt Nam', 'population')
      ])
    ] },
    2: { title: 'Tập 2', grade: 7, volume: 2, chapters: [
      chapter(2, 'c6', 'Chương VI. Tỉ lệ thức và đại lượng tỉ lệ', [B(20, 4), B(21, 8), R(10), B(22, 11), B(23, 15), R(19), R(21, 'Bài tập cuối chương VI')]),
      chapter(2, 'c7', 'Chương VII. Biểu thức đại số và đa thức một biến', [B(24, 22), B(25, 25), B(26, 31), R(34), B(27, 36), B(28, 39), R(44), R(46, 'Bài tập cuối chương VII')]),
      chapter(2, 'c8', 'Chương VIII. Làm quen với biến cố và xác suất của biến cố', [B(29, 47), B(30, 51), R(56), R(58, 'Bài tập cuối chương VIII')]),
      chapter(2, 'c9', 'Chương IX. Quan hệ giữa các yếu tố trong một tam giác', [B(31, 59), B(32, 63), B(33, 66), R(70), B(34, 72), B(35, 77), R(82), R(84, 'Bài tập cuối chương IX')]),
      chapter(2, 'c10', 'Chương X. Một số hình khối trong thực tiễn', [B(36, 85), R(92, 'Luyện tập'), B(37, 94), R(100, 'Luyện tập'), R(102, 'Bài tập cuối chương X')]),
      chapter(2, 'activities', 'Hoạt động thực hành trải nghiệm', [
        A(103, 'Đại lượng tỉ lệ trong đời sống', 'proportion'),
        A(106, 'Vòng quay may mắn', 'spinner'),
        A(108, 'Hộp quà và chân đế lịch để bàn của em', 'gift')
      ]),
      chapter(2, 'year-review', 'Bài tập ôn tập cuối năm', [R(110, 'Bài tập ôn tập cuối năm')])
    ] }
  };
})();
