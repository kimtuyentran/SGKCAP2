window.MATH_CONTENT = window.MATH_CONTENT || {};
window.MATH_CONTENT[2] = {
  title: 'Tập 2',
  chapters: [
    {
      id: 'v2-c6',
      title: 'Chương VI. Phân số',
      lessons: [
        {
          definition: 'Phân số a/b biểu thị thương của hai số nguyên a và b, với b ≠ 0. Hai phân số a/b và c/d bằng nhau khi a × d = b × c, với b, d ≠ 0.',
          id: 'v2-b23', number: 23,
          title: 'Mở rộng khái niệm phân số. Phân số bằng nhau', page: 4, kind: 'lesson',
          intro: 'Phân số có thể diễn tả cả phần được thêm vào và phần bị bớt đi. Ta cùng tìm hiểu phân số có tử hoặc mẫu là số nguyên âm.',
          goals: ['Nhận biết phân số với tử, mẫu là số nguyên và mẫu khác 0.', 'Kiểm tra phân số bằng nhau và rút gọn đúng dấu.'],
          theory: [
            { title: 'Phân số với số nguyên', text: 'Trong a/b, a là tử số, b là mẫu số; a và b là số nguyên, b khác 0. Mỗi số nguyên n cũng viết được thành n/1.', formula: 'a/b, với b ≠ 0' },
            { title: 'Dấu và sự bằng nhau', text: 'Hai dấu âm triệt tiêu nhau. Với b và d khác 0, hai phân số bằng nhau khi tích chéo bằng nhau.', formula: 'a/b = c/d khi a × d = b × c; (−a)/(−b) = a/b' },
            { title: 'Biến đổi phân số', text: 'Nhân cả tử và mẫu với cùng một số nguyên khác 0 không đổi giá trị. Có thể chia cả tử và mẫu cho một ước chung khác 0 để rút gọn.', formula: 'a/b = (a × m)/(b × m), m ≠ 0' }
          ],
          examples: [
            { question: 'Rút gọn phân số (−18)/24.', steps: ['18 và 24 cùng chia hết cho 6.', 'Chia cả tử và mẫu cho 6: (−18)/24 = (−3)/4.', '3 và 4 không còn ước chung lớn hơn 1.'], answer: '−3/4.' },
            { question: 'Hai phân số 5/(−8) và (−15)/24 có bằng nhau không?', steps: ['Các mẫu −8 và 24 đều khác 0.', 'Tích chéo thứ nhất: 5 × 24 = 120.', 'Tích chéo thứ hai: (−15) × (−8) = 120.'], answer: 'Có, cả hai đều bằng −5/8.' }
          ],
          tip: 'Chỉ đổi dấu tử hoặc chỉ đổi dấu mẫu sẽ đổi dấu phân số; không được dùng mẫu bằng 0.',
          quiz: { question: 'Phân số nào bằng (−6)/9?', options: ['2/3', '−2/3', '−3/2', '6/3'], answer: 1, explanation: 'Chia cả −6 và 9 cho 3 được −2/3.' },
          diagram: 'numberline'
        },
        {
          definition: 'Các phân số cùng mẫu dương được so sánh bằng tử số. Hỗn số dương n a/b là tổng n + a/b, với n, a, b là số nguyên, n > 0 và 0 < a < b.',
          id: 'v2-b24', number: 24,
          title: 'So sánh phân số. Hỗn số dương', page: 9, kind: 'lesson',
          intro: 'Khi hai phần bánh có cách chia khác nhau, đưa chúng về cùng cách chia sẽ giúp em so sánh. Hỗn số giúp viết gọn một lượng lớn hơn một đơn vị.',
          goals: ['So sánh phân số sau khi đưa về mẫu dương chung.', 'Đổi giữa hỗn số dương và phân số lớn hơn 1.'],
          theory: [
            { title: 'So sánh cùng mẫu', text: 'Với cùng mẫu dương, phân số có tử lớn hơn là phân số lớn hơn. Nếu mẫu âm, hãy chuyển dấu âm lên tử trước.' },
            { title: 'So sánh khác mẫu', text: 'Quy đồng về một mẫu dương chung rồi so sánh tử. Phân số âm nhỏ hơn 0, phân số dương lớn hơn 0.' },
            { title: 'Hỗn số dương', text: 'Hỗn số gồm phần nguyên dương n và phần phân số a/b với 0 < a < b. Để đổi ngược, chia tử cho mẫu và dùng thương, số dư.', formula: 'n a/b = (n × b + a)/b' }
          ],
          examples: [
            { question: 'So sánh −5/6 và −7/9.', steps: ['Mẫu dương chung là 18.', '−5/6 = −15/18; −7/9 = −14/18.', '−15 < −14 nên −15/18 < −14/18.'], answer: '−5/6 < −7/9.' },
            { question: 'Đổi 19/6 thành hỗn số rồi đổi 2 3/5 thành phân số.', steps: ['19 = 3 × 6 + 1 nên 19/6 = 3 1/6.', 'Với 2 3/5, tính tử: 2 × 5 + 3 = 13.', 'Giữ nguyên mẫu 5.'], answer: '19/6 = 3 1/6; 2 3/5 = 13/5.' }
          ],
          tip: 'Với hai phân số âm, tử có giá trị tuyệt đối lớn hơn không có nghĩa phân số lớn hơn.',
          quiz: { question: 'Hỗn số 4 2/7 bằng phân số nào?', options: ['6/7', '8/7', '28/7', '30/7'], answer: 3, explanation: '4 × 7 + 2 = 30, nên hỗn số bằng 30/7.' },
          diagram: 'numberline'
        },
        {
          definition: 'Rút gọn và quy đồng tạo các phân số bằng phân số ban đầu. Với mẫu dương chung, tử lớn hơn cho phân số lớn hơn; hai phân số bằng nhau khi tích chéo bằng nhau và các mẫu khác 0.',
          id: 'v2-c6-review1', number: null,
          title: 'Luyện tập chung', page: 13, kind: 'review',
          intro: 'Cùng phối hợp rút gọn, quy đồng và so sánh để nhìn các phân số rõ hơn.',
          goals: ['Sắp xếp các phân số có dấu khác nhau.', 'Tìm tử còn thiếu từ hai phân số bằng nhau.'],
          theory: [
            { title: 'Chuẩn hóa trước khi so sánh', text: 'Đưa mẫu về dương và rút gọn nếu thuận tiện. Với nhiều phân số, dùng một mẫu dương chung hoặc tách nhóm âm, 0, dương.' },
            { title: 'Tìm số còn thiếu', text: 'Dùng tích chéo khi các mẫu khác 0. Sau khi tìm được số cần điền, thay lại để kiểm tra hai phân số có bằng nhau không.' }
          ],
          examples: [
            { question: 'Sắp xếp 2/3, −3/4, −1/2 theo thứ tự tăng dần.', steps: ['Đưa về mẫu 12: 2/3 = 8/12; −3/4 = −9/12; −1/2 = −6/12.', 'So sánh các tử: −9 < −6 < 8.'], answer: '−3/4 < −1/2 < 2/3.' },
            { question: 'Tìm số nguyên x biết x/15 = −4/5.', steps: ['Tích chéo cho 5 × x = 15 × (−4) = −60.', 'Chia hai vế cho 5 được x = −12.', 'Kiểm tra: −12/15 rút gọn thành −4/5.'], answer: 'x = −12.' }
          ],
          tip: 'Quy đồng cần thay cả tử và mẫu; chỉ thay mẫu sẽ làm đổi giá trị.',
          quiz: { question: 'Số nào lớn nhất trong −2/3, −1/6, 0, 1/5?', options: ['−2/3', '−1/6', '0', '1/5'], answer: 3, explanation: '1/5 là số dương, lớn hơn 0 và mọi số âm trong danh sách.' }
        },
        {
          definition: 'Cộng phân số cùng mẫu khác 0 thì cộng tử và giữ mẫu; khác mẫu thì quy đồng trước. Trừ một phân số là cộng với số đối của phân số đó.',
          id: 'v2-b25', number: 25,
          title: 'Phép cộng và phép trừ phân số', page: 15, kind: 'lesson',
          intro: 'Cộng và trừ phân số giống như gộp hoặc bớt các phần cùng kích thước. Vì vậy, mẫu số chung là bước quan trọng.',
          goals: ['Cộng, trừ phân số đúng quy tắc và rút gọn kết quả.', 'Vận dụng số đối và tính chất phép cộng để tính thuận tiện.'],
          theory: [
            { title: 'Cộng phân số', text: 'Với cùng mẫu khác 0, cộng các tử và giữ mẫu. Nếu khác mẫu, quy đồng trước.', formula: 'a/m + b/m = (a + b)/m, m ≠ 0' },
            { title: 'Trừ và số đối', text: 'Số đối của a/b là −a/b. Trừ một phân số là cộng với số đối của phân số đó.', formula: 'a/b − c/d = a/b + (−c/d), b,d ≠ 0' },
            { title: 'Nhóm số thuận tiện', text: 'Phép cộng phân số có tính giao hoán và kết hợp. Có thể đổi thứ tự, nhóm các số đối để được 0; phép trừ không có tính giao hoán.' }
          ],
          examples: [
            { question: 'Tính −3/8 + 5/12.', steps: ['Mẫu chung là 24: −3/8 = −9/24; 5/12 = 10/24.', 'Cộng tử: (−9 + 10)/24 = 1/24.'], answer: '1/24.' },
            { question: 'Một bình có 7/10 lít nước. Rót ra 1/4 lít rồi thêm 1/5 lít. Bình có bao nhiêu lít?', steps: ['Lượng nước còn lại rồi thêm vào là 7/10 − 1/4 + 1/5.', 'Quy đồng mẫu 20: 14/20 − 5/20 + 4/20.', 'Tử số bằng 14 − 5 + 4 = 13.'], answer: '13/20 lít nước.' }
          ],
          tip: 'Không cộng hoặc trừ các mẫu số. Khi trừ một phân số âm, dấu trừ chuyển thành dấu cộng.',
          quiz: { question: '1/3 − (−1/6) bằng bao nhiêu?', options: ['1/6', '−1/2', '1/2', '0'], answer: 2, explanation: '1/3 + 1/6 = 2/6 + 1/6 = 3/6 = 1/2.' }
        },
        {
          definition: 'Nhân phân số thì nhân tử với tử, mẫu với mẫu; các mẫu phải khác 0. Chia cho phân số khác 0 là nhân với nghịch đảo của nó, được tạo bằng đổi chỗ tử và mẫu.',
          id: 'v2-b26', number: 26,
          title: 'Phép nhân và phép chia phân số', page: 19, kind: 'lesson',
          intro: 'Nhân phân số giúp tìm một phần của một lượng; chia phân số giúp biết lượng ấy chứa bao nhiêu phần bằng nhau.',
          goals: ['Nhân, chia phân số và xác định đúng dấu.', 'Dùng nghịch đảo và rút gọn để tính gọn.'],
          theory: [
            { title: 'Nhân phân số', text: 'Nhân tử với tử, mẫu với mẫu; các mẫu phải khác 0. Có thể rút gọn các thừa số chung giữa tử và mẫu trước khi nhân.', formula: 'a/b × c/d = (a × c)/(b × d)' },
            { title: 'Nghịch đảo và chia', text: 'Phân số khác 0 có nghịch đảo bằng phân số đổi chỗ tử và mẫu. Chia cho một phân số khác 0 là nhân với nghịch đảo của nó.', formula: 'a/b ÷ c/d = a/b × d/c, b,d,c ≠ 0' },
            { title: 'Dấu của tích và thương', text: 'Hai số cùng dấu cho tích hoặc thương dương, khác dấu cho kết quả âm. Số 0 không có nghịch đảo và không thể làm số chia.' }
          ],
          examples: [
            { question: 'Tính −7/12 × 18/35.', steps: ['Rút gọn 7 với 35 được 1 với 5; 18 với 12 được 3 với 2.', 'Tích có dấu âm vì hai thừa số khác dấu.', 'Kết quả là −(1 × 3)/(2 × 5).'], answer: '−3/10.' },
            { question: 'Có 9/10 lít nước quả, mỗi cốc chứa 3/20 lít. Rót được bao nhiêu cốc đầy?', steps: ['Số cốc là 9/10 ÷ 3/20.', 'Đổi thành 9/10 × 20/3.', 'Rút gọn và tính được 6.'], answer: '6 cốc đầy.' }
          ],
          tip: 'Chỉ đảo phân số làm số chia, không đảo cả hai phân số; tuyệt đối không chia cho 0.',
          quiz: { question: '−2/5 ÷ 4/15 bằng bao nhiêu?', options: ['−3/2', '3/2', '−8/75', '−2/3'], answer: 0, explanation: '−2/5 × 15/4 = −30/20 = −3/2.' }
        },
        {
          definition: 'm/n của lượng A bằng A × m/n, với n ≠ 0. Nếu m/n của A bằng B và m/n ≠ 0 thì toàn bộ A bằng B ÷ (m/n).',
          id: 'v2-b27', number: 27,
          title: 'Hai bài toán về phân số', page: 22, kind: 'lesson',
          intro: 'Biết cả lượng để tìm một phần, hoặc biết một phần để tìm cả lượng: hai hướng giải này thường xuất hiện trong đời sống.',
          goals: ['Tìm một phân số của một số cho trước.', 'Tìm số ban đầu khi biết giá trị một phân số của nó.'],
          theory: [
            { title: 'Từ toàn bộ đến một phần', text: 'Muốn tìm m/n của một lượng A, nhân A với m/n. Trong bài toán chia phần thông thường, 0 ≤ m/n ≤ 1 và A không âm.', formula: 'B = A × m/n, n ≠ 0' },
            { title: 'Từ một phần đến toàn bộ', text: 'Nếu m/n của A bằng B và m/n khác 0 thì chia B cho m/n để tìm A. Chú ý xác định toàn bộ mà đề bài đang nói tới.', formula: 'A = B ÷ (m/n), m,n ≠ 0' }
          ],
          examples: [
            { question: 'Một nhóm trồng 56 cây, trong đó 3/8 là cây hoa. Có bao nhiêu cây hoa?', steps: ['Toàn bộ là 56 cây; phần cây hoa chiếm 3/8.', 'Tính 56 × 3/8 = 7 × 3 = 21.'], answer: '21 cây hoa.' },
            { question: 'Một bạn đã đọc 24 trang, bằng 2/5 số trang của cuốn sổ. Cuốn sổ có bao nhiêu trang?', steps: ['24 trang là giá trị của 2/5 toàn bộ.', 'Toàn bộ số trang là 24 ÷ 2/5 = 24 × 5/2.', 'Tính được 60; kiểm tra 60 × 2/5 = 24.'], answer: '60 trang.' }
          ],
          tip: 'Tìm một phần thì nhân; biết một phần để tìm toàn bộ thì chia cho phân số, không nhân tiếp.',
          quiz: { question: '3/4 của một số bằng 27. Số đó là bao nhiêu?', options: ['20,25', '30', '36', '108'], answer: 2, explanation: '27 ÷ 3/4 = 27 × 4/3 = 36.' }
        },
        {
          definition: 'Phép tính phân số tuân theo thứ tự ngoặc, nhân chia, cộng trừ. Nếu dùng tỉ lệ r của một toàn bộ, với 0 ≤ r ≤ 1, phần còn lại chiếm tỉ lệ 1 − r của toàn bộ đó.',
          id: 'v2-c6-review2', number: null,
          title: 'Luyện tập chung', page: 25, kind: 'review',
          intro: 'Hãy chọn đúng phép tính và kết hợp các phép toán phân số trong một bài giải ngắn.',
          goals: ['Thực hiện biểu thức phân số theo đúng thứ tự.', 'Giải bài toán tìm toàn bộ và phần còn lại.'],
          theory: [
            { title: 'Thứ tự tính', text: 'Tính trong ngoặc trước, rồi nhân chia, cuối cùng cộng trừ. Các phép cùng mức ưu tiên được thực hiện từ trái sang phải.' },
            { title: 'Phần đã dùng và phần còn', text: 'Nếu đã dùng r của toàn bộ với 0 ≤ r ≤ 1 thì còn 1 − r của toàn bộ. Luôn phân biệt phân số chỉ tỉ lệ với số đo lượng cụ thể.' }
          ],
          examples: [
            { question: 'Tính (3/4 − 1/6) ÷ 7/12.', steps: ['Trong ngoặc: 9/12 − 2/12 = 7/12.', 'Chia 7/12 cho chính nó, một số khác 0.'], answer: '1.' },
            { question: 'Một kho đã xuất 2/7 số gạo, tương ứng 18 kg. Ban đầu có bao nhiêu ki-lô-gam và còn bao nhiêu?', steps: ['Ban đầu có 18 ÷ 2/7 = 63 kg.', 'Số gạo còn lại là 63 − 18 = 45 kg.', 'Kiểm tra: phần còn lại là 5/7 và 63 × 5/7 = 45.'], answer: 'Ban đầu 63 kg; còn 45 kg.' }
          ],
          tip: 'Phân số phần còn lại là 1 trừ tỉ lệ đã dùng, không phải lấy số đo toàn bộ trừ một phân số không có đơn vị.',
          quiz: { question: '2/3 + 1/3 × 3/4 bằng bao nhiêu?', options: ['3/4', '11/12', '1', '5/6'], answer: 1, explanation: 'Nhân trước được 1/4, rồi 2/3 + 1/4 = 8/12 + 3/12 = 11/12.' }
        },
        {
          definition: 'Cộng trừ phân số cần mẫu chung; chia cho phân số khác 0 là nhân với nghịch đảo. Tỉ lệ biểu thị một phần so với toàn bộ xác định; chỉ cộng trực tiếp các tỉ lệ cùng tính trên một toàn bộ.',
          id: 'v2-c6-end', number: null,
          title: 'Bài tập cuối chương VI', page: 27, kind: 'review',
          intro: 'Tổng kết phân số bằng cách vừa tính toán vừa diễn giải kết quả theo tình huống.',
          goals: ['Liên kết rút gọn, phép toán và so sánh phân số.', 'Giải tình huống sử dụng nhiều phần của cùng một toàn bộ.'],
          theory: [
            { title: 'Kiểm tra kết quả', text: 'Đưa mẫu về dương, rút gọn kết quả và ước lượng dấu. Khi chia, kiểm tra số chia khác 0 trước khi lấy nghịch đảo.' },
            { title: 'Cùng một toàn bộ', text: 'Chỉ cộng trực tiếp các tỉ lệ khi chúng cùng tính trên một toàn bộ. Tỉ lệ của phần còn lại phải được tính trên lượng còn lại nếu đề bài nói như vậy.' }
          ],
          examples: [
            { question: 'Tính −5/9 + 2/3 × 3/4 và cho biết kết quả âm hay dương.', steps: ['Nhân trước: 2/3 × 3/4 = 1/2.', 'Cộng: −5/9 + 1/2 = −10/18 + 9/18 = −1/18.', 'Tử âm, mẫu dương nên kết quả âm.'], answer: '−1/18, là số âm.' },
            { question: 'Một cuộn dây dài 48 m. Lần đầu cắt 1/4 cuộn, lần sau cắt 2/9 phần còn lại. Cuộn dây còn bao nhiêu mét?', steps: ['Lần đầu cắt 48 × 1/4 = 12 m, còn 36 m.', 'Lần sau cắt 36 × 2/9 = 8 m.', 'Cuối cùng còn 36 − 8 = 28 m.'], answer: '28 m.' }
          ],
          tip: 'Trong câu “2/9 phần còn lại”, toàn bộ mới là phần còn lại, không phải cuộn dây ban đầu.',
          quiz: { question: 'Một hộp có 30 viên bi, lấy ra 2/5 số bi. Còn bao nhiêu viên?', options: ['12', '20', '18', '28'], answer: 2, explanation: 'Lấy ra 30 × 2/5 = 12 viên; còn 30 − 12 = 18 viên.' }
        }
      ]
    },
    {
      id: 'v2-c7',
      title: 'Chương VII. Số thập phân',
      lessons: [
        {
          definition: 'Số thập phân là cách viết phân số có mẫu là lũy thừa dương của 10; sau dấu phẩy là hàng phần mười, phần trăm, phần nghìn, … Thêm số 0 ở cuối phần thập phân không đổi giá trị.',
          id: 'v2-b28', number: 28,
          title: 'Số thập phân', page: 28, kind: 'lesson',
          intro: 'Giá tiền, chiều dài và nhiệt độ thường dùng số thập phân. Dấu phẩy giúp phân biệt phần nguyên với các phần nhỏ hơn một đơn vị.',
          goals: ['Đọc, viết số thập phân và phân số thập phân.', 'So sánh số thập phân dương và âm.'],
          theory: [
            { title: 'Các hàng thập phân', text: 'Sau dấu phẩy lần lượt là hàng phần mười, phần trăm, phần nghìn. Phân số thập phân có mẫu 10, 100, 1000 hoặc một lũy thừa dương khác của 10.', formula: '37/100 = 0,37; −8/10 = −0,8' },
            { title: 'Giá trị không đổi', text: 'Thêm hoặc bỏ chữ số 0 ở cuối phần thập phân không đổi giá trị. Không thể bỏ tùy ý chữ số 0 nằm giữa các chữ số.', formula: '2,5 = 2,50; 2,05 ≠ 2,5' },
            { title: 'So sánh', text: 'Với số không âm, so sánh phần nguyên rồi các hàng thập phân từ trái sang phải. Với hai số âm, số có giá trị tuyệt đối nhỏ hơn là số lớn hơn.' }
          ],
          examples: [
            { question: 'Viết −47/1000 thành số thập phân và 3,08 thành phân số thập phân.', steps: ['Mẫu 1000 tương ứng ba chữ số sau dấu phẩy: −0,047.', '3,08 có hai chữ số sau dấu phẩy nên mẫu là 100 và tử là 308.'], answer: '−47/1000 = −0,047; 3,08 = 308/100.' },
            { question: 'So sánh −2,07 và −2,7.', steps: ['Viết −2,7 = −2,70.', '2,07 < 2,70 nên số đối của 2,07 lớn hơn số đối của 2,70.'], answer: '−2,07 > −2,7.' }
          ],
          tip: '0,09 không bằng 0,9; chữ số 0 ngay sau dấu phẩy giữ đúng vị trí hàng.',
          quiz: { question: 'Số nào bằng 6/100?', options: ['0,6', '6,00', '0,006', '0,06'], answer: 3, explanation: '6 phần trăm của một đơn vị viết là 0,06.' },
          diagram: 'numberline'
        },
        {
          definition: 'Cộng trừ số thập phân là cộng trừ các giá trị cùng hàng. Nhân cả số bị chia và số chia với cùng một lũy thừa của 10 không đổi thương, nếu số chia khác 0.',
          id: 'v2-b29', number: 29,
          title: 'Tính toán với số thập phân', page: 31, kind: 'lesson',
          intro: 'Ta dùng phép tính số thập phân để tính tiền mua hàng, lượng nước hoặc mức thay đổi nhiệt độ.',
          goals: ['Thực hiện bốn phép tính với số thập phân có dấu.', 'Đặt dấu phẩy đúng khi nhân và chia.'],
          theory: [
            { title: 'Cộng và trừ', text: 'Đặt các dấu phẩy thẳng cột để các hàng tương ứng thẳng nhau. Với số âm, áp dụng quy tắc dấu như số nguyên; trừ số âm là cộng số đối.' },
            { title: 'Nhân', text: 'Nhân các giá trị tuyệt đối như số nguyên, rồi đặt dấu phẩy để số chữ số thập phân bằng tổng số chữ số thập phân của hai thừa số. Cuối cùng xác định dấu.' },
            { title: 'Chia', text: 'Số chia phải khác 0. Nhân cả số bị chia và số chia với cùng 10, 100,... để số chia thành số nguyên, rồi chia và xác định dấu.' }
          ],
          examples: [
            { question: 'Tính −3,45 + 1,8 − (−0,65).', steps: ['Viết 1,8 thành 1,80; −3,45 + 1,80 = −1,65.', 'Trừ −0,65 tức là cộng 0,65.', '−1,65 + 0,65 = −1,00.'], answer: '−1.' },
            { question: '2,4 kg hạt được chia đều vào các túi, mỗi túi 0,15 kg. Có bao nhiêu túi?', steps: ['Tính 2,4 ÷ 0,15.', 'Nhân cả hai số với 100 được 240 ÷ 15.', '240 ÷ 15 = 16.'], answer: '16 túi.' }
          ],
          tip: 'Khi làm số chia thành số nguyên, phải dịch dấu phẩy của cả số bị chia cùng số hàng.',
          quiz: { question: '−1,2 × 0,5 bằng bao nhiêu?', options: ['−6', '0,6', '−0,6', '−0,06'], answer: 2, explanation: '12 × 5 = 60; hai chữ số thập phân cho 0,60, và tích khác dấu là âm.' }
        },
        {
          definition: 'Làm tròn thay số bằng giá trị gần đúng ở hàng được chọn theo chữ số kế tiếp. Ước lượng dùng các giá trị gần, dễ tính để dự đoán kết quả, không phải kết quả chính xác.',
          id: 'v2-b30', number: 30,
          title: 'Làm tròn và ước lượng', page: 35, kind: 'lesson',
          intro: 'Không phải lúc nào ta cũng cần mọi chữ số. Làm tròn giúp trình bày gọn, còn ước lượng giúp kiểm tra một phép tính có hợp lí không.',
          goals: ['Làm tròn số đến hàng được yêu cầu.', 'Ước lượng kết quả và phân biệt giá trị gần đúng với chính xác.'],
          theory: [
            { title: 'Quy tắc làm tròn', text: 'Xác định hàng giữ lại rồi nhìn chữ số ngay bên phải: dưới 5 thì giữ, từ 5 trở lên thì tăng 1. Bỏ các chữ số thập phân phía sau; các hàng nguyên bị bỏ được thay bằng 0.' },
            { title: 'Số âm và độ chính xác', text: 'Trong quy tắc làm tròn ở đây, làm tròn giá trị tuyệt đối rồi đặt lại dấu âm. Kết quả là gần đúng, cần ghi rõ hàng làm tròn.', formula: '−2,68 ≈ −2,7 khi làm tròn đến hàng phần mười' },
            { title: 'Ước lượng', text: 'Thay các số bằng giá trị gần, dễ tính để dự đoán kết quả. Ước lượng không thay thế tính chính xác khi cần thanh toán hoặc đo đạc chính xác.' }
          ],
          examples: [
            { question: 'Làm tròn 18,746 đến hàng phần mười và hàng phần trăm.', steps: ['Đến phần mười: chữ số phần trăm là 4 < 5 nên giữ 7.', 'Đến phần trăm: chữ số phần nghìn là 6 ≥ 5 nên tăng 4 thành 5.'], answer: 'Đến phần mười: 18,7; đến phần trăm: 18,75.' },
            { question: 'Ước lượng 19,8 × 5,1 rồi tính chính xác để đối chiếu.', steps: ['Lấy 19,8 gần 20 và 5,1 gần 5.', 'Ước lượng tích là 20 × 5 = 100.', 'Tính chính xác: 19,8 × 5,1 = 100,98, khá gần 100.'], answer: 'Ước lượng 100; giá trị chính xác 100,98.' }
          ],
          tip: 'Làm tròn trực tiếp số ban đầu đến hàng cần tìm, tránh làm tròn liên tiếp gây sai lệch.',
          quiz: { question: 'Làm tròn 7,96 đến hàng phần mười được gì?', options: ['7,9', '8,0', '7,10', '7,96'], answer: 1, explanation: 'Chữ số phần trăm là 6, tăng hàng phần mười gây nhớ sang phần nguyên: 8,0.' }
        },
        {
          definition: 'Tỉ số của a và b là a/b, với b ≠ 0; số đo cùng loại phải cùng đơn vị. Tỉ số phần trăm viết tỉ số dưới dạng p%, trong đó p = (a/b) × 100.',
          id: 'v2-b31', number: 31,
          title: 'Một số bài toán về tỉ số và tỉ số phần trăm', page: 38, kind: 'lesson',
          intro: 'Tỉ số giúp so sánh hai lượng; phần trăm đưa sự so sánh về một thang chung là 100.',
          goals: ['Tính tỉ số và tỉ số phần trăm với cùng đơn vị.', 'Tìm giá trị phần trăm hoặc toàn bộ trong bài toán thực tế.'],
          theory: [
            { title: 'Tỉ số', text: 'Tỉ số của a và b là a/b, với b khác 0. Khi so sánh số đo cùng loại, đổi về cùng đơn vị trước. Thứ tự hai lượng quyết định tỉ số.', formula: 'Tỉ số của a và b = a/b' },
            { title: 'Tỉ số phần trăm', text: 'Tính a/b rồi nhân với 100 để được số phần trăm. Khi b > 0, tỉ số phần trăm lớn hơn 100% nếu a > b.', formula: 'p = (a/b) × 100; tỉ số phần trăm là p%' },
            { title: 'Tìm phần hoặc toàn bộ', text: 'p% của A bằng A × p/100. Nếu p% của A bằng B và p khác 0 thì A = B ÷ (p/100). Trong bài giảm giá, p% tính trên giá gốc trừ khi có chỉ dẫn khác.' }
          ],
          examples: [
            { question: 'Một dải vải dài 45 cm, dải khác dài 1,5 m. Tỉ số phần trăm độ dài dải thứ nhất so với dải thứ hai là bao nhiêu?', steps: ['Đổi 1,5 m = 150 cm.', 'Tỉ số là 45/150 = 0,3.', 'Đổi sang phần trăm: 0,3 × 100% = 30%.'], answer: '30%.' },
            { question: 'Một chiếc túi giá gốc 240 000 đồng được giảm 15%. Giá sau giảm là bao nhiêu?', steps: ['Tiền giảm: 240 000 × 15/100 = 36 000 đồng.', 'Giá sau giảm: 240 000 − 36 000 = 204 000 đồng.'], answer: '204 000 đồng.' }
          ],
          tip: '15% = 15/100 = 0,15, không phải 15; phải xác định lượng được chọn làm cơ sở 100%.',
          quiz: { question: '20% của một khoản tiền là 50 000 đồng. Toàn bộ khoản tiền là bao nhiêu?', options: ['10 000 đồng', '100 000 đồng', '250 000 đồng', '1 000 000 đồng'], answer: 2, explanation: '50 000 ÷ 0,2 = 250 000 đồng.' }
        },
        {
          definition: 'Tỉ lệ phần trăm của một nhóm là số lượng trong nhóm chia tổng số rồi nhân 100%, với tổng khác 0. Làm tròn cho giá trị gần đúng; phép tính thập phân vẫn ưu tiên nhân chia trước cộng trừ.',
          id: 'v2-c7-review1', number: null,
          title: 'Luyện tập chung', page: 41, kind: 'review',
          intro: 'Kết hợp số thập phân, phần trăm và làm tròn để giải quyết những phép tính mua sắm đơn giản.',
          goals: ['Tính biểu thức thập phân đúng thứ tự.', 'Tính tỉ lệ phần trăm và làm tròn theo yêu cầu.'],
          theory: [
            { title: 'Tính rồi làm tròn', text: 'Giữ đủ chữ số trong các bước trung gian, chỉ làm tròn kết quả cuối theo yêu cầu. Nhân chia được ưu tiên trước cộng trừ nếu không có ngoặc.' },
            { title: 'Chọn cơ sở phần trăm', text: 'Muốn biết một nhóm chiếm bao nhiêu phần trăm, lấy số của nhóm chia cho tổng số rồi nhân 100. Tổng số phải khác 0.' }
          ],
          examples: [
            { question: 'Tính 4,8 ÷ 0,6 − 1,25 × 2.', steps: ['4,8 ÷ 0,6 = 8.', '1,25 × 2 = 2,5.', '8 − 2,5 = 5,5.'], answer: '5,5.' },
            { question: 'Một câu lạc bộ có 36 bạn, trong đó 14 bạn chọn đọc sách. Tỉ lệ này là bao nhiêu phần trăm, làm tròn đến hàng phần mười?', steps: ['Tính 14/36 × 100 = 38,888…', 'Làm tròn số phần trăm đến một chữ số thập phân.', 'Chữ số phần trăm của 38,888… là 8 nên tăng phần mười từ 8 lên 9.'], answer: 'Khoảng 38,9%.' }
          ],
          tip: 'Làm tròn số phần trăm sau khi nhân 100; làm tròn tỉ số quá sớm có thể làm sai kết quả.',
          quiz: { question: '0,375 viết dưới dạng phần trăm là gì?', options: ['3,75%', '37,5%', '375%', '0,375%'], answer: 1, explanation: '0,375 × 100% = 37,5%.' }
        },
        {
          definition: 'Tiền hàng bằng đơn giá nhân số lượng theo đơn vị của đơn giá. Tăng p% tương ứng nhân với 1 + p/100; giảm q% tương ứng nhân với 1 − q/100, mỗi lần tính trên giá trị trước lần đó.',
          id: 'v2-c7-end', number: null,
          title: 'Bài tập cuối chương VII', page: 42, kind: 'review',
          intro: 'Cùng kiểm tra khả năng tính số thập phân và hiểu đúng các mức tăng, giảm phần trăm.',
          goals: ['Giải bài toán tiền hàng bằng số thập phân.', 'Phân biệt hai lần thay đổi phần trăm trên các cơ sở khác nhau.'],
          theory: [
            { title: 'Đơn giá và số lượng', text: 'Tiền hàng bằng đơn giá nhân số lượng. Khi đơn giá theo ki-lô-gam, đổi khối lượng về ki-lô-gam trước khi nhân.' },
            { title: 'Thay đổi liên tiếp', text: 'Tăng p% tương ứng nhân với 1 + p/100; giảm q% tương ứng nhân với 1 − q/100. Lần thay đổi sau thường tính trên giá trị mới, nên tăng rồi giảm cùng một tỉ lệ không nhất thiết trở về ban đầu.' }
          ],
          examples: [
            { question: 'Mua 1,25 kg cam giá 32 000 đồng/kg, trả 50 000 đồng. Nhận lại bao nhiêu tiền?', steps: ['Tiền cam: 1,25 × 32 000 = 40 000 đồng.', 'Tiền thừa: 50 000 − 40 000 = 10 000 đồng.'], answer: '10 000 đồng.' },
            { question: 'Một món đồ giá 200 000 đồng tăng 10%, rồi giảm 10% trên giá mới. Giá cuối là bao nhiêu?', steps: ['Sau tăng: 200 000 × 1,1 = 220 000 đồng.', 'Sau giảm: 220 000 × 0,9 = 198 000 đồng.', 'Giá cuối thấp hơn ban đầu 2 000 đồng.'], answer: '198 000 đồng, không phải 200 000 đồng.' }
          ],
          tip: 'Không cộng trừ trực tiếp các tỉ lệ thay đổi khi chúng tính trên những giá trị cơ sở khác nhau.',
          quiz: { question: 'Một giá trị 80 tăng 25% thì bằng bao nhiêu?', options: ['100', '105', '60', '20'], answer: 0, explanation: '80 × 25/100 = 20; giá trị mới là 80 + 20 = 100.' }
        }
      ]
    },
    {
      id: 'v2-c8',
      title: 'Chương VIII. Những hình hình học cơ bản',
      lessons: [
        {
          definition: 'Đường thẳng kéo dài vô hạn về hai phía; qua hai điểm phân biệt có đúng một đường thẳng. Ba điểm thẳng hàng khi cùng thuộc một đường thẳng.',
          id: 'v2-b32', number: 32,
          title: 'Điểm và đường thẳng', page: 43, kind: 'lesson',
          intro: 'Điểm đánh dấu vị trí, còn đường thẳng biểu diễn một hướng kéo dài mãi về hai phía. Đây là nền tảng để mô tả hình học.',
          goals: ['Đọc quan hệ điểm thuộc hoặc không thuộc đường thẳng.', 'Nhận biết ba điểm thẳng hàng và giao điểm của hai đường thẳng.'],
          theory: [
            { title: 'Điểm và đường thẳng', text: 'Điểm thường đặt tên bằng chữ in hoa; đường thẳng thường dùng chữ thường hoặc tên hai điểm phân biệt trên nó. Hình vẽ chỉ thể hiện một phần của đường thẳng vô hạn.' },
            { title: 'Quan hệ thuộc', text: 'A ∈ d nghĩa là điểm A thuộc đường thẳng d; B ∉ d nghĩa là B không thuộc d. Qua hai điểm phân biệt có đúng một đường thẳng.' },
            { title: 'Thẳng hàng và giao nhau', text: 'Ba điểm thẳng hàng khi cùng thuộc một đường thẳng. Hai đường thẳng phân biệt có một điểm chung thì cắt nhau tại điểm đó; trong mặt phẳng, không có điểm chung thì song song.' }
          ],
          examples: [
            { question: 'Cho A và B là hai điểm phân biệt. C thuộc đường thẳng AB, D không thuộc đường thẳng AB. Bộ ba nào chắc chắn thẳng hàng?', steps: ['A và B xác định đường thẳng AB.', 'C thuộc AB nên A, B, C cùng nằm trên đường thẳng ấy.', 'D không thuộc AB nên A, B, D không thẳng hàng.'], answer: 'A, B, C thẳng hàng; A, B, D không thẳng hàng.' },
            { question: 'Hai đường thẳng phân biệt m và n cùng đi qua P. Có thể cùng đi qua một điểm Q khác P không?', steps: ['Nếu có Q khác P, cả m và n đều đi qua hai điểm phân biệt P, Q.', 'Qua P, Q chỉ có một đường thẳng, nên m và n sẽ trùng nhau.', 'Điều này trái với giả thiết chúng phân biệt.'], answer: 'Không; P là giao điểm duy nhất.' }
          ],
          tip: 'Đường thẳng không có hai đầu mút; nét vẽ ngắn trên giấy không làm đường thẳng trở thành đoạn thẳng.',
          quiz: { question: 'Qua hai điểm phân biệt có bao nhiêu đường thẳng?', options: ['0', '1', '2', 'Vô số'], answer: 1, explanation: 'Hai điểm phân biệt xác định duy nhất một đường thẳng.' }
        },
        {
          definition: 'Tia có một gốc và kéo dài vô hạn về một phía. Hai tia đối nhau chung gốc, cùng đường thẳng và ngược hướng; nếu O nằm giữa A và B thì OA, OB là hai tia đối nhau.',
          id: 'v2-b33', number: 33,
          title: 'Điểm nằm giữa hai điểm. Tia', page: 48, kind: 'lesson',
          intro: 'Trên một con đường thẳng, vị trí ở giữa và hướng xuất phát giúp ta hiểu điểm nằm giữa, tia và hai tia đối nhau.',
          goals: ['Xác định điểm nằm giữa hai điểm trên một đường thẳng.', 'Phân biệt tia trùng nhau và tia đối nhau.'],
          theory: [
            { title: 'Điểm nằm giữa', text: 'Với ba điểm phân biệt thẳng hàng, có đúng một điểm nằm giữa hai điểm còn lại. Chỉ thẳng hàng chưa đủ để kết luận một điểm cụ thể nằm giữa.' },
            { title: 'Tia', text: 'Tia có một gốc và kéo dài vô hạn về một phía. Với A, B phân biệt, tia AB có gốc A và đi qua B; tia BA có gốc B nên không phải cùng một tia.' },
            { title: 'Hai tia đối nhau', text: 'Hai tia đối nhau phải chung gốc, cùng nằm trên một đường thẳng và hướng về hai phía ngược nhau. Nếu O nằm giữa A và B thì OA và OB là hai tia đối nhau.' }
          ],
          examples: [
            { question: 'Trên đường thẳng có thứ tự A, M, B. Hai tia MA và MB có quan hệ gì?', steps: ['M nằm giữa A và B.', 'Hai tia MA, MB chung gốc M và cùng nằm trên đường thẳng AB.', 'Chúng hướng về hai phía ngược nhau.'], answer: 'MA và MB là hai tia đối nhau.' },
            { question: 'Trên một đường thẳng, các điểm phân biệt theo thứ tự O, C, D. Tia OC và OD có trùng nhau không?', steps: ['C và D đều ở cùng một phía đối với O.', 'Cả hai tia có gốc O và cùng hướng trên một đường thẳng.', 'Mỗi tia chứa toàn bộ phần đường thẳng từ O về phía C, D.'], answer: 'Có, tia OC và tia OD trùng nhau.' }
          ],
          tip: 'Hai tia khác gốc không thể là hai tia đối nhau, dù nhìn có vẻ hướng ngược nhau.',
          quiz: { question: 'Nếu B nằm giữa A và C thì cặp tia nào đối nhau?', options: ['AB và AC', 'BA và BC', 'CA và CB', 'AB và BA'], answer: 1, explanation: 'BA và BC chung gốc B, nằm trên một đường thẳng và hướng ngược nhau.' },
          diagram: 'segment'
        },
        {
          definition: 'Đoạn thẳng AB gồm hai đầu mút A, B và mọi điểm nằm giữa chúng. Nếu M nằm giữa A và B thì AM + MB = AB; độ dài AB dương khi A ≠ B.',
          id: 'v2-b34', number: 34,
          title: 'Đoạn thẳng. Độ dài đoạn thẳng', page: 51, kind: 'lesson',
          intro: 'Một cạnh bàn hay khoảng cách giữa hai vị trí có thể được mô hình hóa bằng đoạn thẳng với hai đầu mút.',
          goals: ['Nhận biết đoạn thẳng và đo độ dài với cùng đơn vị.', 'Tính độ dài khi một điểm nằm giữa hai điểm khác.'],
          theory: [
            { title: 'Đoạn thẳng', text: 'Đoạn thẳng AB gồm hai đầu mút A, B và tất cả các điểm nằm giữa chúng. Khi A khác B, độ dài AB dương và AB = BA.' },
            { title: 'Đo và so sánh', text: 'Đặt vạch 0 của thước tại một đầu mút, đọc vị trí đầu mút kia. Nếu không đặt ở vạch 0 thì lấy số chỉ cuối trừ số chỉ đầu. So sánh độ dài sau khi đổi về cùng đơn vị.' },
            { title: 'Cộng độ dài', text: 'Nếu M nằm giữa A và B thì độ dài AM cộng MB bằng AB. Không dùng công thức này chỉ vì thấy ba điểm thẳng hàng mà chưa biết thứ tự.', formula: 'AM + MB = AB khi M nằm giữa A và B' }
          ],
          examples: [
            { question: 'M nằm giữa A và B, AM = 3,2 cm, MB = 4,7 cm. Tính AB.', steps: ['M nằm giữa nên AB = AM + MB.', 'Cộng 3,2 + 4,7 = 7,9.'], answer: 'AB = 7,9 cm.' },
            { question: 'Hai đầu một đoạn thẳng trên thước lần lượt ở vạch 1,4 cm và 6,8 cm. Độ dài đoạn thẳng là bao nhiêu?', steps: ['Đầu đầu tiên không nằm ở vạch 0.', 'Độ dài là hiệu hai số chỉ: 6,8 − 1,4 = 5,4.'], answer: '5,4 cm.' }
          ],
          tip: 'Số chỉ của đầu cuối chỉ là độ dài khi đầu đầu tiên ở vạch 0 của thước.',
          quiz: { question: 'N nằm giữa P và Q, PQ = 12 cm, PN = 5 cm. NQ bằng bao nhiêu?', options: ['17 cm', '7 cm', '60 cm', '5 cm'], answer: 1, explanation: 'PN + NQ = PQ nên NQ = 12 − 5 = 7 cm.' },
          diagram: 'segment'
        },
        {
          definition: 'Trung điểm M của đoạn AB, với A ≠ B, là điểm nằm giữa A, B và cách đều hai đầu mút. Khi đó MA = MB = AB/2.',
          id: 'v2-b35', number: 35,
          title: 'Trung điểm của đoạn thẳng', page: 55, kind: 'lesson',
          intro: 'Trung điểm là vị trí chính giữa một đoạn thẳng: vừa thuộc đoạn, vừa cách đều hai đầu mút.',
          goals: ['Kiểm tra đầy đủ hai điều kiện của trung điểm.', 'Tính độ dài và dựng trung điểm bằng thước.'],
          theory: [
            { title: 'Hai điều kiện', text: 'Với A, B phân biệt, M là trung điểm AB khi M nằm giữa A, B và MA = MB. Chỉ cách đều A, B nhưng không nằm trên đoạn AB thì chưa đủ.' },
            { title: 'Độ dài hai nửa', text: 'Trung điểm chia đoạn thẳng thành hai đoạn bằng nhau, mỗi đoạn có độ dài bằng một nửa đoạn ban đầu.', formula: 'MA = MB = AB/2' },
            { title: 'Dựng trung điểm', text: 'Đo AB, tính AB/2 rồi đánh dấu M trên đoạn AB cách A đúng độ dài đó. Kiểm tra lại khoảng cách từ M đến B.' }
          ],
          examples: [
            { question: 'AB = 9 cm, M là trung điểm AB. Tính AM và MB.', steps: ['M nằm giữa A, B và AM = MB.', 'Mỗi đoạn có độ dài 9 ÷ 2 = 4,5 cm.'], answer: 'AM = MB = 4,5 cm.' },
            { question: 'Trên tia Ox, OA = 2 cm và OB = 10 cm. M nằm trên đoạn AB, OM = 6 cm. M có là trung điểm AB không?', steps: ['Vì 2 < 6 < 10 trên cùng tia, M nằm giữa A và B.', 'AM = 6 − 2 = 4 cm; MB = 10 − 6 = 4 cm.', 'M nằm giữa và AM = MB, đủ hai điều kiện.'], answer: 'Có, M là trung điểm AB.' }
          ],
          tip: 'Một điểm ở ngoài đường thẳng AB vẫn có thể cách đều A và B; không được gọi nó là trung điểm AB.',
          quiz: { question: 'Điều kiện nào đủ để M là trung điểm AB với A khác B?', options: ['MA = MB', 'M thuộc đường thẳng AB', 'M nằm giữa A, B và MA = MB', 'MA = AB'], answer: 2, explanation: 'Trung điểm phải vừa nằm giữa hai đầu mút vừa cách đều chúng.' },
          diagram: 'midpoint'
        },
        {
          definition: 'Nếu A, B cùng trên tia Ox và 0 < OA < OB thì A nằm giữa O, B và AB = OB − OA. Trung điểm phải nằm giữa và cách đều hai đầu mút, không chỉ có hai khoảng cách bằng nhau.',
          id: 'v2-c8-review1', number: null,
          title: 'Luyện tập chung', page: 57, kind: 'review',
          intro: 'Dùng thứ tự các điểm trên một tia để tính độ dài và nhận biết trung điểm.',
          goals: ['Suy ra quan hệ nằm giữa từ vị trí trên cùng một tia.', 'Kết hợp cộng đoạn thẳng với điều kiện trung điểm.'],
          theory: [
            { title: 'Vị trí trên cùng tia', text: 'Hai điểm A, B trên tia Ox với 0 < OA < OB thì A nằm giữa O và B. Khi đó AB = OB − OA.' },
            { title: 'Chứng minh trung điểm', text: 'Bài giải cần chỉ ra điểm nằm giữa hai đầu mút và hai đoạn con bằng nhau. Độ dài bằng nhau mà thiếu thông tin vị trí chưa đủ để kết luận.' }
          ],
          examples: [
            { question: 'A, B thuộc tia Ox, OA = 3 cm, OB = 8 cm. Tính AB và cho biết A có là trung điểm OB không.', steps: ['0 < 3 < 8 nên A nằm giữa O và B.', 'AB = 8 − 3 = 5 cm.', 'OA = 3 cm khác AB = 5 cm.'], answer: 'AB = 5 cm; A không là trung điểm OB.' },
            { question: 'A, B, C theo thứ tự trên một đường thẳng, AB = 6 cm, BC = 6 cm. M là trung điểm AB. Tính AC và MC.', steps: ['B nằm giữa A và C nên AC = 6 + 6 = 12 cm.', 'M là trung điểm AB nên MB = 3 cm.', 'Thứ tự A, M, B, C cho MC = MB + BC = 3 + 6 = 9 cm.'], answer: 'AC = 12 cm; MC = 9 cm.' }
          ],
          tip: 'Khi trừ hai khoảng cách từ O, phải biết hai điểm nằm trên cùng tia; khác phía thì thường phải cộng.',
          quiz: { question: 'A, B trên tia Ox, OA = 4 cm, OB = 8 cm. A có vai trò gì đối với OB?', options: ['Trung điểm OB', 'Đầu mút B', 'Điểm ngoài đoạn OB', 'Không thể xác định'], answer: 0, explanation: 'A nằm giữa O, B và AB = 8 − 4 = 4 cm = OA.' },
          diagram: 'midpoint'
        },
        {
          definition: 'Góc là hình gồm hai tia chung gốc; gốc là đỉnh, hai tia là hai cạnh. Góc bẹt có hai cạnh là hai tia đối nhau.',
          id: 'v2-b36', number: 36,
          title: 'Góc', page: 58, kind: 'lesson',
          intro: 'Hai tia cùng xuất phát từ một điểm tạo nên một góc. Góc giúp mô tả độ mở giữa hai hướng.',
          goals: ['Xác định đỉnh, cạnh và cách gọi tên góc.', 'Nhận biết góc bẹt và điểm trong góc không bẹt.'],
          theory: [
            { title: 'Đỉnh và cạnh', text: 'Góc gồm hai tia chung gốc. Gốc chung là đỉnh, hai tia là hai cạnh. Góc xOy có đỉnh O và cạnh Ox, Oy.' },
            { title: 'Gọi tên bằng ba điểm', text: 'Nếu A thuộc Ox, B thuộc Oy và A, B khác O thì gọi góc AOB; chữ ở giữa luôn chỉ đỉnh. Có thể gọi góc BOA cho cùng góc ấy.' },
            { title: 'Góc bẹt và miền trong', text: 'Góc có hai cạnh là hai tia đối nhau là góc bẹt. Với góc không bẹt có độ mở nhỏ hơn 180°, điểm trong góc nằm trong miền mở giữa hai cạnh, không nằm trên cạnh.' }
          ],
          examples: [
            { question: 'Hai tia MP và MQ tạo một góc. Nêu đỉnh, cạnh và hai cách gọi tên bằng ba chữ.', steps: ['Gốc chung của hai tia là M nên đỉnh là M.', 'Hai cạnh là MP và MQ.', 'Đặt M ở giữa khi gọi tên góc.'], answer: 'Đỉnh M; cạnh MP, MQ; góc PMQ hoặc QMP.' },
            { question: 'A, O, B là ba điểm phân biệt thẳng hàng và O nằm giữa A, B. Góc AOB là góc gì?', steps: ['O nằm giữa nên OA và OB hướng ngược nhau trên cùng đường thẳng.', 'OA và OB là hai tia đối nhau.', 'Góc có hai cạnh đối nhau là góc bẹt.'], answer: 'Góc AOB là góc bẹt.' }
          ],
          tip: 'Trong tên góc AOB, đỉnh là O, không phải A; điểm trên cạnh không được gọi là điểm trong góc.',
          quiz: { question: 'Đỉnh của góc RST là điểm nào?', options: ['R', 'T', 'S', 'Cả ba điểm'], answer: 2, explanation: 'Chữ giữa S chỉ đỉnh; hai cạnh là SR và ST.' },
          diagram: 'angle'
        },
        {
          definition: 'Số đo góc biểu thị độ mở của góc bằng độ (°). Góc nhọn có số đo > 0° và < 90°, góc vuông bằng 90°, góc tù > 90° và < 180°, góc bẹt bằng 180°.',
          id: 'v2-b37', number: 37,
          title: 'Số đo góc', page: 61, kind: 'lesson',
          intro: 'Thước đo góc biến độ mở thành một số đo bằng độ. Em sẽ biết đọc thước và phân loại góc.',
          goals: ['Đo góc bằng thước đo góc đúng tâm và đúng thang.', 'Phân biệt góc nhọn, vuông, tù và bẹt theo số đo.'],
          theory: [
            { title: 'Đơn vị độ', text: 'Trong phạm vi góc từ 0° đến 180°, góc bẹt có số đo 180° và góc vuông có số đo 90°. Hai góc bằng nhau khi có cùng số đo.' },
            { title: 'Phân loại góc', text: 'Góc nhọn có số đo lớn hơn 0° và nhỏ hơn 90°; góc tù lớn hơn 90° và nhỏ hơn 180°. Góc 90° là vuông, góc 180° là bẹt, không thuộc nhóm nhọn hay tù.' },
            { title: 'Đọc thước', text: 'Đặt tâm thước trùng đỉnh, một cạnh trùng vạch 0°. Chọn thang bắt đầu từ 0° ở cạnh đó, đọc vạch mà cạnh kia đi qua.' }
          ],
          examples: [
            { question: 'Một cạnh góc trùng vạch 0° bên phải; cạnh kia đi qua vạch ghi 40° ở thang bắt đầu bên phải và 140° ở thang còn lại. Số đo đúng là bao nhiêu?', steps: ['Chọn thang có 0° ở bên phải, nơi cạnh đầu tiên nằm.', 'Trên thang ấy cạnh kia chỉ 40°.', '40° nằm giữa 0° và 90°.'], answer: '40°, là góc nhọn.' },
            { question: 'Phân loại các góc có số đo 90°, 128° và 180°.', steps: ['90° đúng bằng số đo góc vuông.', '90° < 128° < 180° nên góc 128° là góc tù.', '180° đúng bằng số đo góc bẹt.'], answer: 'Lần lượt: góc vuông, góc tù, góc bẹt.' }
          ],
          tip: 'Không đọc thang chỉ vì số dễ nhìn; phải chọn thang có vạch 0° trùng cạnh đã đặt.',
          quiz: { question: 'Góc nào là góc tù?', options: ['89°', '90°', '91°', '180°'], answer: 2, explanation: '91° lớn hơn 90° và nhỏ hơn 180°.' },
          diagram: 'angle'
        },
        {
          definition: 'Trong phạm vi từ 0° đến 180°, góc lớn hơn có số đo lớn hơn; độ dài nét vẽ hai cạnh không quyết định độ lớn góc. Thước đo góc xác định độ mở giữa hai tia chung gốc.',
          id: 'v2-c8-review2', number: null,
          title: 'Luyện tập chung', page: 65, kind: 'review',
          intro: 'Cùng đọc tên góc, kiểm tra cách đo và so sánh các độ mở bằng số đo.',
          goals: ['Gọi tên và so sánh góc từ dữ kiện số đo.', 'Vẽ góc có số đo cho trước và kiểm tra loại góc.'],
          theory: [
            { title: 'So sánh góc', text: 'Trong phạm vi góc đang học, số đo lớn hơn ứng với góc lớn hơn. Độ dài nét vẽ của cạnh không quyết định độ lớn góc vì cạnh thực chất là tia.' },
            { title: 'Vẽ góc', text: 'Vẽ một tia gốc O, đặt tâm thước tại O và vạch 0° theo tia. Đánh dấu điểm tại số đo cần vẽ rồi vẽ tia thứ hai từ O qua điểm đó.' }
          ],
          examples: [
            { question: 'Góc ABC có số đo 72°, góc DEF có số đo 108°. Xác định đỉnh và so sánh hai góc.', steps: ['Đỉnh của ABC là B; đỉnh của DEF là E.', '72 < 108 nên góc ABC nhỏ hơn góc DEF.', '72° là nhọn; 108° là tù.'], answer: 'Đỉnh B và E; góc ABC < góc DEF.' },
            { question: 'Mô tả cách vẽ góc xOy = 135° và phân loại góc ấy.', steps: ['Vẽ tia Ox và đặt tâm thước tại O, vạch 0° theo Ox.', 'Đánh dấu A ở vạch 135° trên đúng thang.', 'Vẽ tia Oy đi qua A; vì 90° < 135° < 180° nên đây là góc tù.'], answer: 'Góc xOy được vẽ có số đo 135°, là góc tù.' }
          ],
          tip: 'Kéo nét vẽ của cạnh dài hơn không làm tăng số đo góc.',
          quiz: { question: 'Hai góc có cùng số đo 65° nhưng cạnh được vẽ dài khác nhau. Kết luận nào đúng?', options: ['Góc có cạnh dài hơn lớn hơn', 'Hai góc bằng nhau', 'Cả hai là góc tù', 'Không so sánh được'], answer: 1, explanation: 'Độ lớn góc phụ thuộc số đo, không phụ thuộc độ dài nét vẽ cạnh.' },
          diagram: 'angle'
        },
        {
          definition: 'Nếu A, B khác O và nằm trên hai tia đối nhau gốc O thì O nằm giữa A, B, AB = AO + OB và góc AOB bẹt. O là trung điểm AB khi thêm điều kiện OA = OB.',
          id: 'v2-c8-end', number: null,
          title: 'Bài tập cuối chương VIII', page: 67, kind: 'review',
          intro: 'Tổng kết điểm, tia, đoạn thẳng và góc qua những tình huống cần chú ý vị trí hơn là nhìn hình đoán.',
          goals: ['Tính độ dài trên hai tia đối nhau.', 'Liên hệ vị trí điểm với góc bẹt và trung điểm.'],
          theory: [
            { title: 'Hai phía của một gốc', text: 'Nếu A, B lần lượt nằm trên hai tia đối nhau gốc O và khác O thì O nằm giữa A, B. Khi đó AB = AO + OB và góc AOB là góc bẹt.' },
            { title: 'Tổng hợp điều kiện', text: 'O là trung điểm AB khi O nằm giữa và OA = OB. Góc bẹt chỉ cho biết hai hướng đối nhau, không bảo đảm hai khoảng cách bằng nhau.' }
          ],
          examples: [
            { question: 'A thuộc tia Ox, B thuộc tia Oy đối với Ox, OA = 3,5 cm, OB = 2,5 cm. Tính AB và số đo góc AOB.', steps: ['A, B khác O và ở hai phía nên O nằm giữa A, B.', 'AB = 3,5 + 2,5 = 6 cm.', 'OA và OB là hai tia đối nhau nên góc AOB = 180°.'], answer: 'AB = 6 cm; góc AOB = 180°.' },
            { question: 'P, Q lần lượt trên hai tia đối nhau gốc O, OP = OQ = 4 cm. O có là trung điểm PQ không? Tính PQ.', steps: ['O nằm giữa P và Q do P, Q ở hai phía của O.', 'OP = OQ, nên O là trung điểm PQ.', 'PQ = 4 + 4 = 8 cm.'], answer: 'O là trung điểm PQ; PQ = 8 cm.' }
          ],
          tip: 'Hai điểm ở hai tia đối nhau thì cộng khoảng cách đến gốc, không lấy hiệu như trường hợp cùng tia.',
          quiz: { question: 'Góc AOB = 180°, OA = 2 cm và OB = 5 cm. O có là trung điểm AB không?', options: ['Có vì góc bẹt', 'Có vì O nằm giữa', 'Không vì OA khác OB', 'Không vì O không nằm trên AB'], answer: 2, explanation: 'O nằm giữa A, B nhưng OA ≠ OB nên thiếu điều kiện cách đều.' },
          diagram: 'segment'
        }
      ]
    },
    {
      id: 'v2-c9',
      title: 'Chương IX. Dữ liệu và xác suất thực nghiệm',
      lessons: [
        {
          definition: 'Dữ liệu là thông tin được ghi lại qua quan sát, đo, phỏng vấn hoặc khảo sát. Dữ liệu số biểu thị đại lượng; dữ liệu không là số biểu thị loại hay nhãn, kể cả mã viết bằng chữ số.',
          id: 'v2-b38', number: 38,
          title: 'Dữ liệu và thu thập dữ liệu', page: 68, kind: 'lesson',
          intro: 'Để trả lời một câu hỏi về lớp học, trước hết cần thu thập thông tin đúng đối tượng và ghi chép rõ ràng.',
          goals: ['Phân biệt dữ liệu là số với dữ liệu không là số.', 'Chọn cách thu thập và kiểm tra dữ liệu bất hợp lí.'],
          theory: [
            { title: 'Dữ liệu', text: 'Dữ liệu là thông tin được ghi lại. Số phút đi học là dữ liệu số; phương tiện đi học là dữ liệu không là số. Một mã học sinh gồm chữ số vẫn là nhãn, không phải đại lượng để cộng tính.' },
            { title: 'Thu thập', text: 'Có thể quan sát, đo, phỏng vấn hoặc dùng phiếu hỏi. Nêu rõ câu hỏi, đối tượng, thời điểm và đơn vị; tránh câu hỏi gợi ý người trả lời.' },
            { title: 'Kiểm tra và phạm vi', text: 'Kiểm tra số bản ghi, dữ liệu thiếu, trùng hoặc không hợp lí; xác minh trước khi sửa. Kết quả từ một nhóm nhỏ chỉ mô tả nhóm được khảo sát, chưa đại diện cho mọi người.' }
          ],
          examples: [
            { question: 'Ghi nhận của 5 bạn về phương tiện đi học là: đi bộ, xe đạp, xe buýt, xe đạp, đi bộ. Có bao nhiêu bản ghi và đây là loại dữ liệu gì?', steps: ['Mỗi bạn có một câu trả lời nên có 5 bản ghi.', 'Các câu trả lời là tên phương tiện, không phải số đo.', 'Có 3 loại phương tiện khác nhau nhưng vẫn có 5 câu trả lời.'], answer: '5 bản ghi dữ liệu không là số; 3 loại phương tiện.' },
            { question: 'Đo chiều cao của 4 bạn, ghi bằng cm: 145, 152, −148, 149. Cần làm gì với số −148?', steps: ['Chiều cao cơ thể theo cm phải dương.', '−148 là dữ liệu bất hợp lí, có thể do nhập nhầm dấu.', 'Kiểm tra phiếu hoặc đo lại; không tự ý đổi thành 148 khi chưa xác minh.'], answer: 'Đánh dấu cần xác minh và kiểm tra lại bản ghi −148.' }
          ],
          tip: 'Số loại câu trả lời không phải số người được khảo sát; không tự sửa dữ liệu lạ theo ý đoán.',
          quiz: { question: 'Dữ liệu nào là số đo có thể dùng để tính tổng?', options: ['Màu áo', 'Mã học sinh 0612', 'Số phút đọc sách', 'Tên môn yêu thích'], answer: 2, explanation: 'Số phút là đại lượng số; mã học sinh dù có chữ số vẫn chỉ là nhãn.' }
        },
        {
          definition: 'Bảng thống kê trình bày dữ liệu theo loại và số lượng. Biểu đồ tranh dùng các biểu tượng để biểu diễn số lượng, với giá trị mỗi biểu tượng được quy định trong chú giải.',
          id: 'v2-b39', number: 39,
          title: 'Bảng thống kê và biểu đồ tranh', page: 73, kind: 'lesson',
          intro: 'Một bảng gọn hoặc các biểu tượng có chú giải giúp biến danh sách dài thành thông tin dễ đọc.',
          goals: ['Lập bảng đếm từ dữ liệu và kiểm tra tổng số quan sát.', 'Đọc biểu đồ tranh theo giá trị mỗi biểu tượng.'],
          theory: [
            { title: 'Bảng thống kê', text: 'Với dữ liệu phân loại, bảng ghi mỗi loại và số lần xuất hiện. Nếu mỗi người chọn đúng một loại thì tổng các số đếm bằng số người trả lời.' },
            { title: 'Chú giải biểu đồ tranh', text: 'Mỗi biểu tượng đại diện một lượng được nêu trong chú giải. Nửa biểu tượng có giá trị bằng nửa biểu tượng đầy đủ khi chú giải cho phép dùng nó.' },
            { title: 'So sánh', text: 'Đổi số biểu tượng thành số lượng thật trước khi tính tổng hoặc chênh lệch. Giữ cùng một chú giải giữa các hàng của biểu đồ.' }
          ],
          examples: [
            { question: 'Tám bạn chọn một loại quả: táo, cam, táo, lê, cam, táo, lê, táo. Lập bảng đếm bằng lời.', steps: ['Táo xuất hiện 4 lần; cam 2 lần; lê 2 lần.', 'Kiểm tra tổng: 4 + 2 + 2 = 8, đúng số bạn.'], answer: 'Táo: 4 bạn; cam: 2 bạn; lê: 2 bạn; tổng 8 bạn.' },
            { question: 'Biểu đồ tranh quy định một biểu tượng đầy đủ là 4 quyển sách, nửa biểu tượng là 2 quyển. Nhóm A có 3 biểu tượng đầy đủ và một nửa, nhóm B có 2 biểu tượng đầy đủ. A hơn B bao nhiêu quyển?', steps: ['Nhóm A: 3 × 4 + 2 = 14 quyển.', 'Nhóm B: 2 × 4 = 8 quyển.', 'Chênh lệch: 14 − 8 = 6 quyển.'], answer: 'Nhóm A hơn nhóm B 6 quyển.' }
          ],
          tip: 'Một biểu tượng không nhất thiết bằng một đồ vật; luôn đọc chú giải trước.',
          quiz: { question: 'Mỗi biểu tượng đại diện 5 cây. Bốn biểu tượng đầy đủ đại diện bao nhiêu cây?', options: ['4 cây', '9 cây', '20 cây', '45 cây'], answer: 2, explanation: '4 × 5 = 20 cây.' },
          diagram: 'bar'
        },
        {
          definition: 'Biểu đồ cột biểu diễn giá trị của từng nhóm bằng độ cao cột theo thang đo trên trục số lượng. Độ rộng cột không biểu thị số lượng; các cột được so sánh trên cùng thang đo.',
          id: 'v2-b40', number: 40,
          title: 'Biểu đồ cột', page: 77, kind: 'lesson',
          intro: 'Chiều cao cột biểu diễn số lượng, giúp em so sánh các nhóm nhanh mà vẫn có thể đọc giá trị cụ thể.',
          goals: ['Đọc tên nhóm, đơn vị và thang đo của biểu đồ cột.', 'Tính tổng, chênh lệch và mô tả nhóm nhiều nhất.'],
          theory: [
            { title: 'Hai trục', text: 'Trục ngang thường ghi nhóm, trục dọc ghi số lượng và đơn vị. Đọc số lượng ở độ cao đỉnh cột, không dùng chiều rộng cột.' },
            { title: 'Thang đo', text: 'Các khoảng bằng nhau trên trục số phải biểu diễn các mức tăng bằng nhau. Khi vẽ biểu đồ cột cơ bản, bắt đầu trục số lượng từ 0 để so sánh chiều cao không gây hiểu lầm.' },
            { title: 'Phân tích', text: 'Cột cao nhất là nhóm có giá trị lớn nhất nếu cùng thang đo. Tổng bằng tổng các giá trị; chênh lệch bằng giá trị lớn trừ giá trị nhỏ.' }
          ],
          examples: [
            { question: 'Biểu đồ số cây trồng của ba tổ ghi: tổ A 12 cây, tổ B 18 cây, tổ C 15 cây. Tổ nào nhiều nhất và cả ba có bao nhiêu cây?', steps: ['18 lớn nhất nên tổ B trồng nhiều nhất.', 'Tổng số cây: 12 + 18 + 15 = 45.'], answer: 'Tổ B nhiều nhất; tổng 45 cây.' },
            { question: 'Trục dọc có các vạch 0, 5, 10, 15, 20 quyển. Cột thứ nhất chạm vạch 15, cột thứ hai chạm vạch 10. Hai cột chênh nhau bao nhiêu quyển?', steps: ['Đọc giá trị hai cột: 15 và 10 quyển.', 'Chênh lệch là 15 − 10 = 5 quyển.', 'Một khoảng vạch ở đây bằng 5 quyển, không phải 1 quyển.'], answer: '5 quyển.' }
          ],
          tip: 'Đếm khoảng vạch mà quên thang đo sẽ đọc sai số lượng; cột rộng hơn không có nghĩa là nhiều hơn.',
          quiz: { question: 'Ba cột có giá trị 7, 11, 9. Cột thứ hai hơn cột thứ nhất bao nhiêu?', options: ['18', '2', '4', '11'], answer: 2, explanation: '11 − 7 = 4.' },
          diagram: 'bar'
        },
        {
          definition: 'Biểu đồ cột kép có hai cột trong mỗi nhóm để biểu diễn hai dãy dữ liệu, phân biệt bằng chú giải. So sánh trực tiếp các cột cần cùng đơn vị và thang đo.',
          id: 'v2-b41', number: 41,
          title: 'Biểu đồ cột kép', page: 82, kind: 'lesson',
          intro: 'Hai cột đặt cạnh nhau trong mỗi nhóm giúp so sánh hai dãy dữ liệu, chẳng hạn kết quả ở hai thời điểm.',
          goals: ['Đọc đúng hai dãy dữ liệu theo chú giải.', 'So sánh trong từng nhóm và tổng của mỗi dãy.'],
          theory: [
            { title: 'Cặp cột và chú giải', text: 'Mỗi nhóm có hai cột đại diện hai dãy dữ liệu. Dùng màu hoặc kí hiệu cùng chú giải để xác định cột thuộc dãy nào; không đoán theo vị trí nếu chưa đọc chú giải.' },
            { title: 'So sánh cùng nhóm', text: 'Đọc hai giá trị trong cùng nhóm rồi lấy hiệu để tìm chênh lệch. Các cột dùng cùng đơn vị và thang đo mới so sánh trực tiếp được.' },
            { title: 'Tổng theo dãy', text: 'Muốn tính tổng một dãy, cộng các cột thuộc dãy ấy qua mọi nhóm. Không lẫn hai dãy khi cần tổng riêng từng dãy.' }
          ],
          examples: [
            { question: 'Số sách mượn ở hai tuần: lớp A 12 và 15 quyển, lớp B 18 và 16 quyển. Lớp nào tăng và lớp nào giảm?', steps: ['Lớp A: tuần 2 trừ tuần 1 là 15 − 12 = 3.', 'Lớp B: tuần 2 trừ tuần 1 là 16 − 18 = −2.'], answer: 'Lớp A tăng 3 quyển; lớp B giảm 2 quyển.' },
            { question: 'Biểu đồ cột kép số cây sống của hai vườn tại ba khu: vườn X có 8, 10, 12 cây; vườn Y có 9, 7, 11 cây. Vườn nào có tổng lớn hơn?', steps: ['Tổng X: 8 + 10 + 12 = 30 cây.', 'Tổng Y: 9 + 7 + 11 = 27 cây.', '30 − 27 = 3 cây.'], answer: 'Vườn X nhiều hơn tổng cộng 3 cây.' }
          ],
          tip: 'Cộng riêng các cột theo chú giải để so sánh tổng hai dãy; không chỉ nhìn một cặp cột.',
          quiz: { question: 'Trong một nhóm, cột dãy A là 24, cột dãy B là 19. A hơn B bao nhiêu?', options: ['43', '5', '19', '24'], answer: 1, explanation: '24 − 19 = 5.' },
          diagram: 'doublebar'
        },
        {
          definition: 'Nếu mỗi người chọn đúng một nhóm, tổng số đếm bằng số người trả lời. Tỉ lệ của nhóm bằng số người trong nhóm chia tổng số người trả lời, với tổng dương; kết quả mô tả nhóm khảo sát.',
          id: 'v2-c9-review1', number: null,
          title: 'Luyện tập chung', page: 87, kind: 'review',
          intro: 'Từ bảng và biểu đồ, hãy kiểm tra tổng số người rồi đưa ra kết luận đúng phạm vi khảo sát.',
          goals: ['Đọc bảng phân loại và tính tỉ lệ từ số người khảo sát.', 'So sánh hai dãy và nhận xét dựa trên dữ liệu.'],
          theory: [
            { title: 'Tổng số quan sát', text: 'Nếu mỗi người có đúng một câu trả lời thuộc một nhóm, tổng số đếm bằng số người trả lời. Khi cho phép chọn nhiều mục, tổng lượt chọn có thể lớn hơn số người.' },
            { title: 'Kết luận có phạm vi', text: 'Tỉ lệ của một nhóm bằng số người trong nhóm chia số người trả lời. Dữ liệu của một lớp chỉ cho phép mô tả lớp đó; chưa đủ để khẳng định sở thích của toàn trường.' }
          ],
          examples: [
            { question: '20 bạn, mỗi bạn chọn một hoạt động: bơi 8 bạn, chạy 5 bạn, đạp xe 7 bạn. Bơi chiếm bao nhiêu phần trăm?', steps: ['Kiểm tra tổng: 8 + 5 + 7 = 20.', 'Tỉ lệ chọn bơi: 8/20 × 100% = 40%.'], answer: '40% trong 20 bạn được hỏi.' },
            { question: 'Hai đội thu gom giấy trong ba ngày: đội A 4, 6, 5 kg; đội B 3, 7, 8 kg. Đội nào thu gom nhiều hơn cả đợt?', steps: ['Đội A có 4 + 6 + 5 = 15 kg.', 'Đội B có 3 + 7 + 8 = 18 kg.', 'Đội B hơn 18 − 15 = 3 kg dù ngày đầu ít hơn đội A.'], answer: 'Đội B thu gom nhiều hơn 3 kg.' }
          ],
          tip: 'Không dùng tổng lượt chọn thay số người làm mẫu số phần trăm người nếu mỗi người có thể chọn nhiều mục.',
          quiz: { question: 'Một lớp có 30 bạn, mỗi bạn chọn đúng một môn. Các số đếm là 12, 10, 8. Tổng số câu trả lời là bao nhiêu?', options: ['3', '12', '22', '30'], answer: 3, explanation: '12 + 10 + 8 = 30, khớp với 30 người trả lời.' },
          diagram: 'doublebar'
        },
        {
          definition: 'Kết quả có thể là kết quả một trò chơi hay thí nghiệm có thể cho theo cách ghi nhận đã chọn. Sự kiện xảy ra khi kết quả thỏa điều kiện xét; các kết quả không nhất thiết đồng khả năng.',
          id: 'v2-b42', number: 42,
          title: 'Kết quả có thể và sự kiện trong trò chơi, thí nghiệm', page: 89, kind: 'lesson',
          intro: 'Trước khi chơi một trò ngẫu nhiên, ta có thể liệt kê kết quả có thể xảy ra và mô tả điều mình muốn quan sát.',
          goals: ['Liệt kê các kết quả có thể theo cách ghi nhận của thí nghiệm.', 'Xác định kết quả làm một sự kiện xảy ra.'],
          theory: [
            { title: 'Kết quả có thể', text: 'Kết quả phụ thuộc cách ghi nhận: tung một đồng xu và ghi mặt ngửa hay sấp có hai kết quả. Cần liệt kê đầy đủ, không trùng lặp theo cách ghi đã chọn.' },
            { title: 'Sự kiện', text: 'Sự kiện là điều kiện được xét sau mỗi lần thử. Sự kiện xảy ra khi kết quả quan sát thỏa điều kiện; một sự kiện có thể ứng với nhiều kết quả.' },
            { title: 'Không tự suy ra cơ hội bằng nhau', text: 'Liệt kê các kết quả không tự chứng minh chúng có cơ hội như nhau. Cơ hội còn phụ thuộc đồng xu, cách quay hoặc cách chọn; đếm kết quả chưa phải đo xác suất thực nghiệm.' }
          ],
          examples: [
            { question: 'Rút một thẻ từ hộp có 5 thẻ ghi các số 1, 2, 3, 4, 5 và ghi số. Sự kiện “rút được số lớn hơn 3” ứng với kết quả nào?', steps: ['Các kết quả có thể là 1, 2, 3, 4, 5.', 'Các số lớn hơn 3 trong danh sách là 4 và 5.'], answer: 'Sự kiện xảy ra khi rút được 4 hoặc 5.' },
            { question: 'Tung một đồng xu hai lần và ghi mặt theo thứ tự. Liệt kê kết quả và kết quả làm sự kiện “đúng một lần ngửa” xảy ra.', steps: ['Kí hiệu N là ngửa, S là sấp.', 'Các kết quả theo thứ tự: NN, NS, SN, SS.', 'Đúng một lần ngửa ứng với NS hoặc SN.'], answer: 'Có 4 kết quả có thể; sự kiện ứng với NS và SN.' }
          ],
          tip: 'Nếu ghi theo thứ tự hai lần tung thì NS và SN là hai kết quả khác nhau, dù cùng có một lần ngửa.',
          quiz: { question: 'Gieo một xúc xắc có các mặt 1 đến 6. Sự kiện “số chẵn” xảy ra với các số nào?', options: ['1, 3, 5', '2, 4, 6', '2, 3, 4', '6'], answer: 1, explanation: 'Các số chẵn trong 1 đến 6 là 2, 4, 6.' }
        },
        {
          definition: 'Xác suất thực nghiệm của sự kiện là k/n, với k là số lần sự kiện xảy ra trong n lần thử, n > 0. Tỉ lệ này nằm từ 0 đến 1 và không bảo đảm kết quả lần thử tiếp theo.',
          id: 'v2-b43', number: 43,
          title: 'Xác suất thực nghiệm', page: 94, kind: 'lesson',
          intro: 'Sau nhiều lần thử, tỉ lệ số lần một sự kiện xảy ra cho ta xác suất thực nghiệm trong chính đợt thử đó.',
          goals: ['Tính xác suất thực nghiệm bằng số lần xảy ra chia tổng số lần thử.', 'Phân biệt tỉ lệ quan sát với xác suất dựa trên mô hình đồng khả năng.'],
          theory: [
            { title: 'Công thức từ dữ liệu', text: 'Nếu thử n lần với n > 0 và sự kiện xảy ra k lần thì xác suất thực nghiệm là k/n. Mỗi lần thử được kiểm tra xem sự kiện có xảy ra hay không.', formula: 'P thực nghiệm = k/n, 0 ≤ k ≤ n' },
            { title: 'Giá trị và sự thay đổi', text: 'Xác suất thực nghiệm nằm từ 0 đến 1 và có thể khác nhau giữa các đợt thử. Giá trị 0 chỉ nói chưa thấy sự kiện trong đợt đó, không chứng minh sự kiện không thể xảy ra.' },
            { title: 'Mô hình và quan sát', text: 'Với các kết quả đồng khả năng trong một mô hình, xác suất lí thuyết bằng số kết quả thuận lợi chia tổng số kết quả. Xác suất thực nghiệm dùng số lần quan sát, không phải số loại kết quả. Nhiều lần thử có thể cho tỉ lệ gần mô hình nhưng không buộc bằng đúng.' }
          ],
          examples: [
            { question: 'Tung đồng xu 40 lần, thấy ngửa 23 lần. Tính xác suất thực nghiệm của sự kiện ngửa.', steps: ['Tổng số lần thử n = 40; số lần ngửa k = 23.', 'Tỉ lệ là 23/40 = 0,575.', 'Đổi sang phần trăm được 57,5%.'], answer: '23/40 = 0,575 = 57,5% trong đợt thử này.' },
            { question: 'Gieo xúc xắc 60 lần, ra số 6 trong 8 lần. So sánh xác suất thực nghiệm với mô hình xúc xắc cân đối.', steps: ['Thực nghiệm: 8/60 = 2/15, xấp xỉ 0,1333.', 'Trong mô hình 6 mặt đồng khả năng, lí thuyết ra số 6 là 1/6, xấp xỉ 0,1667.', '2/15 = 4/30 < 5/30 = 1/6; đợt thử có tỉ lệ thấp hơn mô hình.'], answer: 'Thực nghiệm 2/15, nhỏ hơn lí thuyết 1/6; không đủ để kết luận xúc xắc không cân đối.' }
          ],
          tip: 'Mẫu số là tổng số lần thử, không phải số mặt xúc xắc hay số loại kết quả.',
          quiz: { question: 'Trong 50 lần quay, kim vào vùng xanh 18 lần. Xác suất thực nghiệm vào vùng xanh là gì?', options: ['18/32', '1/18', '18/50', '50/18'], answer: 2, explanation: 'Lấy 18 lần xảy ra chia cho toàn bộ 50 lần thử: 18/50 = 0,36.' }
        },
        {
          definition: 'Xác suất thực nghiệm là số lần sự kiện xảy ra chia tổng số lần thử dương. Gộp các đợt cùng thí nghiệm và sự kiện bằng tổng số lần xảy ra chia tổng số lần thử, không lấy trung bình tỉ lệ tùy ý.',
          id: 'v2-c9-review2', number: null,
          title: 'Luyện tập chung', page: 97, kind: 'review',
          intro: 'Kết nối danh sách kết quả có thể với số liệu thực tế, đồng thời kiểm tra tổng các lần ghi nhận.',
          goals: ['Tính xác suất thực nghiệm cho sự kiện gồm nhiều kết quả.', 'Gộp các đợt thử bằng số lần thay vì lấy trung bình tùy ý.'],
          theory: [
            { title: 'Sự kiện gồm nhiều kết quả', text: 'Nếu các loại kết quả không chồng lặp và mỗi lần thử được xếp vào đúng một loại, cộng số lần của các loại thuộc sự kiện rồi chia tổng số lần thử.' },
            { title: 'Gộp đợt thử', text: 'Với cùng thí nghiệm và cùng sự kiện, cộng số lần xảy ra của các đợt, cộng số lần thử rồi lấy tỉ lệ. Không lấy trung bình hai tỉ lệ khi số lần thử hai đợt khác nhau.' }
          ],
          examples: [
            { question: 'Gieo xúc xắc 30 lần, số lần ra các mặt 1 đến 6 lần lượt là 4, 6, 3, 5, 7, 5. Tính xác suất thực nghiệm ra số chẵn.', steps: ['Kiểm tra tổng: 4 + 6 + 3 + 5 + 7 + 5 = 30.', 'Số chẵn là 2, 4, 6, xuất hiện 6 + 5 + 5 = 16 lần.', 'Tỉ lệ là 16/30 = 8/15.'], answer: '8/15.' },
            { question: 'Cùng tung một đồng xu: đợt 1 có 6 lần ngửa trong 10 lần; đợt 2 có 12 lần ngửa trong 30 lần. Tính xác suất thực nghiệm ngửa khi gộp.', steps: ['Tổng lần ngửa: 6 + 12 = 18.', 'Tổng lần thử: 10 + 30 = 40.', 'Tỉ lệ gộp: 18/40 = 9/20 = 0,45.'], answer: '0,45 = 45%, không phải trung bình đơn giản 50% của 60% và 40%.' }
          ],
          tip: 'Khi gộp, mỗi lần thử có cùng trọng lượng; mỗi đợt không nhất thiết có cùng trọng lượng.',
          quiz: { question: 'Sự kiện xảy ra 0 lần trong 12 lần thử. Kết luận nào đúng?', options: ['Sự kiện không bao giờ xảy ra', 'Xác suất thực nghiệm đợt này bằng 0', 'Xác suất lí thuyết chắc chắn bằng 0', 'Không có kết quả có thể'], answer: 1, explanation: '0/12 = 0 mô tả đợt thử; không chứng minh sự kiện là bất khả.' }
        },
        {
          definition: 'Tỉ lệ quan sát là số đếm của nhóm hoặc sự kiện chia tổng số quan sát phù hợp, với tổng dương. Xác suất thực nghiệm dùng số lần thử đã ghi nhận, không khẳng định các kết quả đồng khả năng.',
          id: 'v2-c9-end', number: null,
          title: 'Bài tập cuối chương IX', page: 98, kind: 'review',
          intro: 'Tổng kết cách kiểm tra dữ liệu, tính tỉ lệ và đưa ra nhận xét không vượt quá những gì đã quan sát.',
          goals: ['Phân tích bảng khảo sát có tổng số người rõ ràng.', 'Tính xác suất thực nghiệm và tránh dự đoán chắc chắn lần tiếp theo.'],
          theory: [
            { title: 'Từ bảng đến nhận xét', text: 'Xác định dữ liệu nói về người, lượt chọn hay lần thử. Kiểm tra tổng trước khi chia; ghi rõ kết luận thuộc nhóm và thời điểm nào.' },
            { title: 'Giới hạn của thực nghiệm', text: 'Tỉ lệ quan sát là kết quả của một mẫu hữu hạn. Nó không bảo đảm lần tiếp theo ra kết quả nào và không tự chứng minh các kết quả đồng khả năng.' }
          ],
          examples: [
            { question: 'Khảo sát 25 bạn, mỗi bạn chọn một cách đi học: đi bộ 9, xe đạp 10, xe buýt 6. Nhóm đi xe đạp chiếm bao nhiêu phần trăm và có nhiều nhất không?', steps: ['9 + 10 + 6 = 25, dữ liệu khớp số người.', 'Tỉ lệ xe đạp: 10/25 × 100% = 40%.', '10 > 9 và 10 > 6 nên xe đạp là nhóm nhiều nhất trong mẫu.'], answer: '40%; nhiều nhất trong 25 bạn được khảo sát.' },
            { question: 'Một vòng quay được thử 80 lần, vào vùng đỏ 28 lần. Tính xác suất thực nghiệm và cho biết có chắc lần tiếp theo không vào đỏ không.', steps: ['Xác suất thực nghiệm: 28/80 = 7/20 = 0,35.', 'Đây là tỉ lệ của 80 lần đã thử.', 'Tỉ lệ 35% không quyết định kết quả của riêng lần tiếp theo.'], answer: '0,35 = 35%; không thể khẳng định chắc kết quả lần tiếp theo.' }
          ],
          tip: 'Nhóm nhiều nhất không nhất thiết chiếm hơn một nửa; 40% vẫn có thể là tỉ lệ lớn nhất trong nhiều nhóm.',
          quiz: { question: 'Số lần sự kiện xảy ra k trong n lần thử với n > 0 phải thỏa điều kiện nào?', options: ['k > n', 'k < 0', '0 ≤ k ≤ n', 'k luôn bằng n/2'], answer: 2, explanation: 'Số lần xảy ra không âm và không thể nhiều hơn tổng số lần thử.' }
        }
      ]
    },
    {
      id: 'v2-practice',
      title: 'Thực hành và trải nghiệm',
      lessons: [
        {
          definition: 'Ngân sách được phân bổ thành các khoản không âm, với tổng chi và tiết kiệm không vượt số tiền có. Khi ngân sách dương, tỉ lệ mỗi khoản bằng khoản tiền chia ngân sách.',
          id: 'v2-activity-budget', number: null,
          title: 'Kế hoạch chi tiêu cá nhân và gia đình', page: 99, kind: 'activity',
          intro: 'Dùng một ngân sách giả định để tập phân biệt khoản cần thiết, khoản linh hoạt và khoản tiết kiệm. Không cần chia sẻ thông tin tài chính thật của gia đình.',
          goals: ['Lập kế hoạch có tổng chi và tiết kiệm không vượt ngân sách.', 'Tính tỉ lệ chi tiêu và điều chỉnh các khoản hợp lí.'],
          theory: [
            { title: 'Cân đối ngân sách', text: 'Liệt kê nguồn tiền trong một khoảng thời gian và các khoản dự kiến. Tổng chi cộng tiết kiệm không vượt số tiền có; các khoản đều phải không âm.' },
            { title: 'Tỉ lệ từng khoản', text: 'Với ngân sách dương, lấy khoản tiền chia ngân sách rồi nhân 100 để tính phần trăm. Các phần trăm cộng thành 100% nếu đã phân bổ hết ngân sách vào các khoản không trùng nhau.' },
            { title: 'Điều chỉnh kế hoạch', text: 'Ưu tiên nhu cầu thiết yếu, giữ khoản dự phòng nếu có thể và giảm chi linh hoạt khi vượt ngân sách. Đây là bài tập mô phỏng; lựa chọn thực tế tùy hoàn cảnh gia đình.' }
          ],
          examples: [
            { question: 'Ngân sách cá nhân giả định 300 000 đồng: dụng cụ học 120 000, đi lại 60 000, giải trí 45 000. Còn bao nhiêu để tiết kiệm, chiếm bao nhiêu phần trăm?', steps: ['Tổng chi: 120 000 + 60 000 + 45 000 = 225 000 đồng.', 'Tiết kiệm: 300 000 − 225 000 = 75 000 đồng.', 'Tỉ lệ tiết kiệm: 75 000/300 000 × 100% = 25%.'], answer: 'Tiết kiệm 75 000 đồng, bằng 25% ngân sách.' },
            { question: 'Gia đình giả định có ngân sách tuần 2 000 000 đồng. Dự kiến chi thiết yếu 1 400 000, chi linh hoạt 500 000 và tiết kiệm 200 000. Cần giảm chi linh hoạt ít nhất bao nhiêu?', steps: ['Tổng phân bổ: 1 400 000 + 500 000 + 200 000 = 2 100 000 đồng.', 'Vượt ngân sách 2 100 000 − 2 000 000 = 100 000 đồng.', 'Giảm chi linh hoạt xuống 400 000 thì tổng đúng 2 000 000.'], answer: 'Giảm ít nhất 100 000 đồng; chi linh hoạt còn tối đa 400 000 đồng.' }
          ],
          tip: 'Tiết kiệm cũng là một phần của kế hoạch phân bổ; không được tính một khoản tiền vào hai nhóm.',
          quiz: { question: 'Ngân sách 500 000 đồng, đã chi 350 000 đồng. Phần còn lại chiếm bao nhiêu phần trăm ngân sách?', options: ['70%', '30%', '150%', '35%'], answer: 1, explanation: 'Còn 150 000 đồng; 150 000/500 000 × 100% = 30%.' }
        },
        {
          definition: 'Tỉ lệ yêu thích một môn bằng số người chọn môn đó chia số câu trả lời hợp lệ, với tổng dương và mỗi người chọn một mục. So sánh nhóm khác quy mô cần xét tỉ lệ, không chỉ số người.',
          id: 'v2-activity-sports', number: null,
          title: 'Hoạt động thể thao nào được yêu thích nhất trong hè?', page: 101, kind: 'activity',
          intro: 'Tập làm một khảo sát nhỏ, chỉ dùng lựa chọn môn thể thao và không ghi tên. Kết luận sẽ nói về những người đã trả lời.',
          goals: ['Thiết kế câu hỏi một lựa chọn và lập bảng thống kê.', 'Chọn biểu đồ, tính tỉ lệ và trình bày giới hạn khảo sát.'],
          theory: [
            { title: 'Thiết kế khảo sát', text: 'Hỏi “Trong các hoạt động này, em thích nhất hoạt động nào trong hè?” và yêu cầu chọn đúng một mục, có mục khác. Nêu số người được hỏi, số người trả lời; không ép người chưa trả lời vào một nhóm.' },
            { title: 'Tổng và tỉ lệ', text: 'Tổng các số đếm phải bằng số câu trả lời hợp lệ nếu mỗi người chọn đúng một mục. Dùng số người trả lời làm mẫu số tỉ lệ sở thích, không dùng số người chỉ được mời.' },
            { title: 'Biểu đồ và phạm vi', text: 'Dùng biểu đồ cột cho một nhóm; dùng cột kép nếu so sánh hai nhóm với cùng danh mục. Nếu quy mô nhóm khác nhau, so sánh tỉ lệ thay vì chỉ số người. Không suy rộng một nhóm nhỏ thành toàn trường.' }
          ],
          examples: [
            { question: '24 bạn trả lời một lựa chọn: bơi 9, cầu lông 7, bóng đá 6, khác 2. Hoạt động nào nhiều nhất và chiếm bao nhiêu phần trăm?', steps: ['Tổng: 9 + 7 + 6 + 2 = 24.', 'Bơi có 9 lượt, lớn nhất.', 'Tỉ lệ chọn bơi: 9/24 × 100% = 37,5%.'], answer: 'Bơi nhiều nhất trong mẫu 24 bạn, chiếm 37,5%.' },
            { question: 'Mời 30 bạn, có 25 bạn trả lời hợp lệ; 10 bạn chọn cầu lông. Tỉ lệ chọn cầu lông trong người trả lời là bao nhiêu? Có thể coi 5 bạn chưa trả lời là không thích cầu lông không?', steps: ['Mẫu trả lời hợp lệ có 25 bạn, không phải 30.', 'Tỉ lệ cầu lông: 10/25 × 100% = 40%.', '5 bạn chưa trả lời chưa cung cấp lựa chọn nên không thể gán sở thích.'], answer: '40% trong 25 người trả lời; không được gán lựa chọn cho 5 người chưa trả lời.' }
          ],
          tip: '“Được yêu thích nhất” nghĩa là số lượt lớn nhất trong mẫu, không mặc nhiên là hơn 50% hay đại diện toàn trường.',
          quiz: { question: 'Hai nhóm có 10/20 và 12/30 người chọn bơi. Nhóm nào có tỉ lệ chọn bơi cao hơn?', options: ['Nhóm 10/20', 'Nhóm 12/30', 'Hai nhóm bằng nhau', 'Không thể tính'], answer: 0, explanation: '10/20 = 50%, còn 12/30 = 40%; nhóm thứ nhất có tỉ lệ cao hơn dù ít người chọn hơn.' },
          diagram: 'bar'
        },
        {
          definition: 'Đoạn thẳng nối hai đầu mút; trung điểm nằm giữa và cách đều hai đầu mút phân biệt. Góc tạo bởi hai tia chung gốc; trong tên góc bằng ba điểm, điểm ở giữa là đỉnh.',
          id: 'v2-activity-geogebra', number: null,
          title: 'Vẽ hình đơn giản với phần mềm GeoGebra', page: 105, kind: 'activity',
          intro: 'Phần mềm hình học giúp dựng điểm, đoạn và góc, rồi kéo điểm để quan sát. Em có thể đọc hoạt động này ngoại tuyến; thực hành phần mềm riêng khi sẵn có.',
          goals: ['Dùng công cụ dựng đoạn thẳng, trung điểm và đo góc.', 'Phân biệt hình dựng có ràng buộc với hình chỉ nhìn có vẻ đúng.'],
          theory: [
            { title: 'Đối tượng và công cụ', text: 'Tạo hai điểm phân biệt rồi chọn công cụ đoạn thẳng để nối chúng. Dùng công cụ đường thẳng nếu muốn đối tượng kéo dài hai phía; tên công cụ có thể khác theo phiên bản.' },
            { title: 'Dựng có ràng buộc', text: 'Chọn công cụ trung điểm và chọn hai đầu mút hoặc đoạn thẳng. Trung điểm được dựng sẽ cập nhật khi kéo đầu mút, còn một điểm đặt bằng mắt không được bảo đảm ở giữa.' },
            { title: 'Góc và kiểm tra', text: 'Khi đo góc bằng ba điểm, chọn đỉnh ở giữa. Một số chế độ hiển thị góc lớn hơn 180°; với bài học này chọn góc trong phạm vi 0° đến 180°. Số đo hiển thị có thể đã làm tròn, không thay cho điều kiện hình học.' }
          ],
          examples: [
            { question: 'Dựng đoạn AB dài 8 đơn vị và trung điểm M bằng công cụ. Nếu kéo B để AB dài 11 đơn vị, AM và MB bằng bao nhiêu?', steps: ['Dùng công cụ đoạn thẳng tạo AB, sau đó dùng công cụ trung điểm tạo M.', 'M phụ thuộc A, B nên vẫn là trung điểm khi kéo B.', 'Khi AB = 11, mỗi nửa bằng 11 ÷ 2 = 5,5.'], answer: 'AM = MB = 5,5 đơn vị sau khi kéo.' },
            { question: 'Trong hệ trục vuông góc của phần mềm, đặt A = (3; 0), O = (0; 0), B = (0; 2). Đo góc AOB bằng cách chọn A, O, B. Kết quả góc nhỏ là gì?', steps: ['OA nằm trên hướng ngang dương, OB nằm trên hướng dọc dương.', 'Hai hướng của hệ trục vuông góc với nhau.', 'Chọn O ở giữa để đo đúng đỉnh; lấy góc nhỏ.'], answer: 'Góc AOB = 90°, là góc vuông.' }
          ],
          tip: 'Một điểm nhìn ở giữa trên màn hình chưa chắc là trung điểm; cần dựng bằng công cụ và kiểm tra hai điều kiện.',
          quiz: { question: 'Để đo góc có đỉnh B bằng ba điểm A, B, C, nên chọn theo thứ tự nào?', options: ['B, A, C', 'A, C, B', 'A, B, C', 'B, C, A'], answer: 2, explanation: 'Đỉnh phải là điểm được chọn ở giữa, nên chọn A, B, C.' },
          diagram: 'midpoint'
        },
        {
          definition: 'Tìm một phần bằng nhân với tỉ lệ, tìm toàn bộ bằng chia cho tỉ lệ khác 0. Trung điểm nằm giữa và cách đều hai đầu mút; xác suất thực nghiệm là số lần xảy ra chia tổng số lần thử dương.',
          id: 'v2-year-review', number: null,
          title: 'Bài tập ôn tập cuối năm', page: 108, kind: 'review',
          intro: 'Ôn lại số tự nhiên, số nguyên, phân số, hình học và dữ liệu qua hai bài tổng hợp mới. Hãy giải thích từng bước thay vì chỉ ghi kết quả.',
          goals: ['Kết hợp tính chia hết, phép toán và tỉ lệ trong một tình huống.', 'Liên hệ hình học với kiểm tra dữ liệu thực nghiệm.'],
          theory: [
            { title: 'Số tự nhiên và số nguyên', text: 'Chia đều thành các nhóm không dư liên quan đến ước chung; chia thành nhiều nhóm nhất liên quan đến ước chung lớn nhất. Với số nguyên, chú ý dấu, thứ tự phép tính và dấu ngoặc.' },
            { title: 'Phân số và phần trăm', text: 'Tìm một phần thì nhân; biết một phần để tìm toàn bộ thì chia cho tỉ lệ khác 0. Quy đồng khi cộng trừ phân số, lấy nghịch đảo của số chia khác 0 khi chia.' },
            { title: 'Hình học và số đo', text: 'Trung điểm phải nằm giữa và cách đều hai đầu mút. Với hình chữ nhật có hai cạnh a, b cùng đơn vị, chu vi là 2 × (a + b), diện tích là a × b; diện tích dùng đơn vị vuông.' },
            { title: 'Dữ liệu và thực nghiệm', text: 'Kiểm tra tổng số quan sát trước khi tính tỉ lệ. Xác suất thực nghiệm lấy số lần sự kiện xảy ra chia tổng số lần thử dương; không đồng nhất với xác suất lí thuyết hay kết quả chắc chắn của lần tiếp theo.' }
          ],
          examples: [
            { question: 'Có 24 bút và 36 vở, chia thành nhiều phần quà giống nhau nhất, không dư. Dùng 3/4 số phần quà để tặng. Có bao nhiêu phần quà, mỗi phần có gì và còn bao nhiêu phần trăm số quà?', steps: ['Ước chung lớn nhất của 24 và 36 là 12, nên chia nhiều nhất 12 phần.', 'Mỗi phần có 24 ÷ 12 = 2 bút và 36 ÷ 12 = 3 vở.', 'Đã tặng 12 × 3/4 = 9 phần, còn 3 phần.', 'Tỉ lệ còn: 3/12 = 1/4 = 25%.'], answer: '12 phần; mỗi phần 2 bút, 3 vở; còn 3 phần, bằng 25%.' },
            { question: 'Một sân chữ nhật dài 12 m, rộng 8 m. M là trung điểm cạnh dài AB. Khi tung đồng xu 40 lần để chọn đội, có 18 lần ngửa. Tính chu vi, diện tích, AM và xác suất thực nghiệm ngửa.', steps: ['Chu vi: 2 × (12 + 8) = 40 m.', 'Diện tích: 12 × 8 = 96 m².', 'M là trung điểm AB nên AM = 12 ÷ 2 = 6 m.', 'Xác suất thực nghiệm ngửa: 18/40 = 9/20 = 0,45.'], answer: 'Chu vi 40 m; diện tích 96 m²; AM = 6 m; xác suất thực nghiệm 45%.' }
          ],
          tip: 'Không nhầm đơn vị độ dài với diện tích; tỉ lệ ngửa 45% của đợt thử không khẳng định lần sau sẽ sấp.',
          quiz: { question: 'Tính (−8) + 3 × 5 − 1/2 ÷ 1/4.', options: ['5', '7', '−27', '9'], answer: 0, explanation: '3 × 5 = 15; 1/2 ÷ 1/4 = 2; sau đó −8 + 15 − 2 = 5.' }
        }
      ]
    }
  ]
};
