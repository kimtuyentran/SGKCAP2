window.MATH_CONTENT = window.MATH_CONTENT || {};
window.MATH_CONTENT[1] = {
  title: 'Tập 1',
  chapters: [
    {
      id: 'v1-c1',
      title: 'Chương I. Tập hợp các số tự nhiên',
      lessons: [
        {
          definition: 'Tập hợp là một nhóm các đối tượng được xác định rõ; mỗi đối tượng trong nhóm là một phần tử. Có thể mô tả tập hợp bằng liệt kê phần tử hoặc nêu tính chất đặc trưng.',
          id: 'v1-b1', number: 1, title: 'Tập hợp', page: 5, kind: 'lesson',
          intro: 'Em có thể gom những đồ vật hoặc số có cùng đặc điểm thành một tập hợp. Điều quan trọng là biết rõ đối tượng nào thuộc nhóm ấy.',
          goals: ['Nhận biết phần tử thuộc hoặc không thuộc một tập hợp.', 'Viết tập hợp bằng cách liệt kê hoặc nêu tính chất đặc trưng.'],
          theory: [
            { title: 'Tập hợp và phần tử', text: 'Đặt tên tập hợp bằng chữ cái in hoa. Khi liệt kê, viết các phần tử trong dấu ngoặc nhọn, ngăn cách bằng dấu chấm phẩy; mỗi phần tử chỉ ghi một lần.' },
            { title: 'Kí hiệu thuộc', text: 'Nếu x là phần tử của A, viết x ∈ A; nếu không, viết x ∉ A. Thứ tự liệt kê không làm thay đổi tập hợp.' },
            { title: 'Hai cách mô tả', text: 'Có thể liệt kê đầy đủ phần tử hoặc nêu một điều kiện xác định rõ phần tử. ℕ là tập hợp các số tự nhiên 0, 1, 2, 3, …' }
          ],
          examples: [
            { question: 'Viết tập hợp A các số tự nhiên nhỏ hơn 6 và kiểm tra số 4, số 6.', steps: ['Các số tự nhiên nhỏ hơn 6 là 0, 1, 2, 3, 4, 5.', 'Viết A = {0; 1; 2; 3; 4; 5}. Số 4 có trong danh sách, số 6 không có.'], answer: 'A = {0; 1; 2; 3; 4; 5}; 4 ∈ A và 6 ∉ A.' },
            { question: 'Viết tập hợp B các số tự nhiên chẵn lớn hơn 3 và nhỏ hơn 11 bằng hai cách.', steps: ['Những số chẵn thỏa mãn là 4, 6, 8, 10.', 'Dùng điều kiện: x là số tự nhiên chẵn và 3 < x < 11.'], answer: 'B = {4; 6; 8; 10} = {x ∈ ℕ | x chẵn và 3 < x < 11}.' }
          ],
          tip: 'Một phần tử lặp lại không tạo thêm phần tử mới; đừng bỏ số 0 khi xét các số tự nhiên.',
          quiz: { question: 'Với C = {1; 3; 5; 7}, khẳng định nào đúng?', options: ['2 ∈ C', '3 ∉ C', '5 ∈ C', '7 ∉ C'], answer: 2, explanation: 'Số 5 được liệt kê trong C nên 5 ∈ C.' }
        },
        {
          definition: 'Trong hệ thập phân, số tự nhiên được ghi bằng các chữ số từ 0 đến 9; giá trị mỗi chữ số phụ thuộc vị trí hàng. Số La Mã dùng các kí hiệu như I, V, X.',
          id: 'v1-b2', number: 2, title: 'Cách ghi số tự nhiên', page: 9, kind: 'lesson',
          intro: 'Cùng một chữ số nhưng ở những vị trí khác nhau sẽ mang những giá trị khác nhau. Ta cùng tìm hiểu cách đọc và viết số thật chính xác.',
          goals: ['Phân biệt chữ số và giá trị theo hàng trong hệ thập phân.', 'Đọc và viết một số số La Mã từ 1 đến 30.'],
          theory: [
            { title: 'Hệ thập phân', text: 'Dùng mười chữ số từ 0 đến 9. Mỗi hàng có giá trị gấp 10 lần hàng ngay bên phải; chữ số đầu của số có nhiều chữ số không được là 0.' },
            { title: 'Tách theo hàng', text: 'Một số được viết thành tổng các giá trị theo hàng. Số 0 ở giữa giúp giữ đúng vị trí các hàng.', formula: '4 072 = 4 × 1 000 + 0 × 100 + 7 × 10 + 2' },
            { title: 'Số La Mã đến 30', text: 'I có giá trị 1, V là 5, X là 10. Các nhóm cơ bản là I, II, III, IV, V, VI, VII, VIII, IX. Ghép X, XX hoặc XXX với phần đơn vị phù hợp để ghi các số đến 30.' }
          ],
          examples: [
            { question: 'Trong số 58 306, chữ số 8 có giá trị bao nhiêu? Tách số thành tổng theo hàng.', steps: ['Chữ số 8 ở hàng nghìn nên có giá trị 8 000.', 'Các hàng còn lại lần lượt là 50 000, 300, 0 và 6.'], answer: 'Giá trị của chữ số 8 là 8 000; 58 306 = 50 000 + 8 000 + 300 + 6.' },
            { question: 'Viết số 24 bằng số La Mã và đọc số XXIX.', steps: ['24 = 20 + 4; 20 viết XX, 4 viết IV.', 'XXIX gồm XX là 20 và IX là 9.'], answer: '24 viết là XXIV; XXIX là 29.' }
          ],
          tip: 'Chữ số 3 không luôn có giá trị 3; hãy xác định hàng của nó trước.',
          quiz: { question: 'Chữ số 6 trong số 16 205 có giá trị nào?', options: ['6', '60', '600', '6 000'], answer: 3, explanation: 'Chữ số 6 nằm ở hàng nghìn, có giá trị 6 × 1 000 = 6 000.' }
        },
        {
          definition: 'Trên tia số hướng sang phải, số tự nhiên lớn hơn nằm bên phải số nhỏ hơn. Số liền sau của n là n + 1; khi n > 0, số liền trước là n − 1.',
          id: 'v1-b3', number: 3, title: 'Thứ tự trong tập hợp các số tự nhiên', page: 13, kind: 'lesson',
          intro: 'Trên tia số, mỗi bước sang phải cho ta một số lớn hơn. Cách nhìn này giúp em so sánh số và tìm những số nằm giữa hai mốc.',
          goals: ['So sánh và sắp xếp các số tự nhiên.', 'Xác định số liền trước, liền sau và biểu diễn thứ tự trên tia số.'],
          theory: [
            { title: 'So sánh số', text: 'Số có nhiều chữ số hơn thì lớn hơn. Nếu có cùng số chữ số, so sánh từng hàng từ trái sang phải đến hàng đầu tiên khác nhau.' },
            { title: 'Tia số', text: 'Gốc tia số biểu diễn 0; các vạch cách đều theo đơn vị đã chọn. Số lớn hơn nằm bên phải số nhỏ hơn.' },
            { title: 'Liền trước và liền sau', text: 'Số liền sau của n ∈ ℕ là n + 1. Khi n > 0, số liền trước là n − 1. Số 0 không có số tự nhiên liền trước.' },
            { title: 'Tính bắc cầu', text: 'Nếu a < b và b < c thì a < c. Hai số tự nhiên liên tiếp chênh nhau 1.' }
          ],
          examples: [
            { question: 'Sắp xếp các số 7 090, 7 900, 6 999 theo thứ tự tăng dần.', steps: ['6 999 có hàng nghìn là 6 nên nhỏ hơn hai số còn lại.', '7 090 và 7 900 có cùng hàng nghìn; hàng trăm 0 nhỏ hơn 9.'], answer: '6 999 < 7 090 < 7 900.' },
            { question: 'Tìm các số tự nhiên x thỏa mãn 12 < x < 16 và số liền sau của số lớn nhất tìm được.', steps: ['Các số lớn hơn 12 và nhỏ hơn 16 là 13, 14, 15.', 'Số lớn nhất là 15, số liền sau là 15 + 1.'], answer: 'x ∈ {13; 14; 15}; số liền sau của 15 là 16.' }
          ],
          tip: 'Dấu < không lấy hai đầu mút; dấu ≤ có thể lấy đầu mút.',
          quiz: { question: 'Số nào không có số liền trước trong ℕ?', options: ['0', '1', '10', '100'], answer: 0, explanation: 'Không có số tự nhiên nào nhỏ hơn 0 nên 0 không có số liền trước trong ℕ.' },
          diagram: 'numberline'
        },
        {
          definition: 'Phép cộng gộp các số hạng thành tổng; phép trừ a − b tìm số c sao cho b + c = a. Với a, b là số tự nhiên, hiệu thuộc ℕ khi a ≥ b.',
          id: 'v1-b4', number: 4, title: 'Phép cộng và phép trừ số tự nhiên', page: 15, kind: 'lesson',
          intro: 'Cộng giúp tính lượng gộp lại, còn trừ giúp tính lượng còn lại hoặc phần chênh lệch. Biết nhóm số thuận tiện sẽ giúp em tính nhanh mà vẫn đúng.',
          goals: ['Thực hiện cộng, trừ số tự nhiên và kiểm tra kết quả.', 'Vận dụng tính chất của phép cộng để tính hợp lí.'],
          theory: [
            { title: 'Cộng số tự nhiên', text: 'Phép cộng luôn cho một số tự nhiên. Có thể đổi chỗ hoặc nhóm các số hạng để tạo tổng tròn chục, tròn trăm.', formula: 'a + b = b + a; (a + b) + c = a + (b + c)' },
            { title: 'Trừ trong ℕ', text: 'Để a − b là số tự nhiên, cần a ≥ b. Hiệu là số c thỏa mãn b + c = a.', formula: 'a − 0 = a; a − a = 0' },
            { title: 'Kiểm tra và tìm số chưa biết', text: 'Kiểm tra phép trừ bằng cách cộng hiệu với số trừ. Tìm số hạng chưa biết bằng tổng trừ số hạng đã biết.' }
          ],
          examples: [
            { question: 'Tính hợp lí 168 + 57 + 32.', steps: ['Đổi vị trí và nhóm 168 với 32.', '168 + 32 = 200; 200 + 57 = 257.'], answer: '257.' },
            { question: 'Một tủ có 245 quyển vở, đã phát 87 quyển. Còn bao nhiêu quyển?', steps: ['Số vở còn lại là 245 − 87 = 158.', 'Kiểm tra: 158 + 87 = 245.'], answer: 'Còn 158 quyển vở.' }
          ],
          tip: 'Phép trừ không có tính giao hoán; trong ℕ, không thực hiện được 4 − 9.',
          quiz: { question: 'Số tự nhiên x thỏa mãn x + 38 = 90 là bao nhiêu?', options: ['128', '62', '52', '48'], answer: 2, explanation: 'x = 90 − 38 = 52; kiểm tra 52 + 38 = 90.' }
        },
        {
          definition: 'Nhân số tự nhiên với số tự nhiên b là cộng b lần số đó. Với a, b ∈ ℕ và b > 0, phép chia có dạng a = b × q + r, với q, r ∈ ℕ và 0 ≤ r < b.',
          id: 'v1-b5', number: 5, title: 'Phép nhân và phép chia số tự nhiên', page: 17, kind: 'lesson',
          intro: 'Khi nhiều nhóm có cùng số lượng, phép nhân giúp tính gọn. Phép chia cho biết mỗi nhóm nhận được bao nhiêu hoặc có thể lập được bao nhiêu nhóm.',
          goals: ['Vận dụng tính chất phép nhân trong tính toán.', 'Phân biệt chia hết, chia có dư và kiểm tra số dư.'],
          theory: [
            { title: 'Tính chất phép nhân', text: 'Có thể đổi chỗ, nhóm các thừa số. Nhân với 1 giữ nguyên số, nhân với 0 được 0.', formula: 'a × b = b × a; (a × b) × c = a × (b × c)' },
            { title: 'Phân phối', text: 'Nhân một số với một tổng bằng tổng các tích. Với hiệu, chỉ dùng trong ℕ khi các phép trừ đang xét có nghĩa.', formula: 'a × (b + c) = a × b + a × c' },
            { title: 'Chia hết và chia có dư', text: 'Với a, b ∈ ℕ và b > 0, có a = b × q + r, trong đó 0 ≤ r < b. Nếu r = 0 thì chia hết; nếu r > 0 thì chia có dư.' },
            { title: 'Không chia cho 0', text: 'Phép chia cho 0 không xác định. Muốn kiểm tra phép chia, lấy thương nhân số chia rồi cộng số dư.' }
          ],
          examples: [
            { question: 'Tính nhanh 25 × 36.', steps: ['Viết 36 = 4 × 9.', '25 × 36 = (25 × 4) × 9 = 100 × 9.'], answer: '900.' },
            { question: 'Có 157 hạt cườm, mỗi túi đựng 12 hạt. Đóng được bao nhiêu túi đầy và còn dư bao nhiêu hạt?', steps: ['12 × 13 = 156 và 157 − 156 = 1.', '157 = 12 × 13 + 1; số dư 1 nhỏ hơn 12.'], answer: 'Đóng được 13 túi đầy và dư 1 hạt.' }
          ],
          tip: 'Số dư phải nhỏ hơn số chia; nếu số dư còn lớn, cần tăng thương.',
          quiz: { question: 'Chia 94 cho 7 được thương và số dư nào?', options: ['Thương 12, dư 10', 'Thương 13, dư 3', 'Thương 14, dư 4', 'Thương 13, dư 7'], answer: 1, explanation: '94 = 7 × 13 + 3, với 0 ≤ 3 < 7.' }
        },
        {
          definition: 'Tập hợp số tự nhiên được xác định bằng các điều kiện của phần tử. Cộng, trừ, nhân, chia biểu thị gộp lượng, phần còn lại, các nhóm bằng nhau và chia đều; số chia phải khác 0.',
          id: 'v1-c1-practice1', number: null, title: 'Luyện tập chung', page: 20, kind: 'review',
          intro: 'Ta nối kiến thức về tập hợp, thứ tự và bốn phép tính để giải những việc gần gũi như kiểm kê đồ dùng hay chia vật liệu.',
          goals: ['Kết hợp mô tả tập hợp với so sánh số tự nhiên.', 'Chọn đúng phép tính cho bài toán nhiều bước.'],
          theory: [
            { title: 'Đọc điều kiện trước', text: 'Xác định đối tượng là số tự nhiên, rồi xét điều kiện lớn hơn, nhỏ hơn, chẵn hoặc lẻ. Kiểm tra từng đầu mút trước khi liệt kê.' },
            { title: 'Chọn phép tính', text: 'Gộp lượng dùng cộng, phần còn lại dùng trừ, các nhóm bằng nhau dùng nhân, chia đều dùng chia. Chú ý số chia phải khác 0.' },
            { title: 'Tự kiểm tra', text: 'Ước lượng kết quả trước; dùng phép tính ngược để kiểm tra. Khi chia có dư, số dư phải nhỏ hơn số chia.' }
          ],
          examples: [
            { question: 'Liệt kê tập hợp A các số tự nhiên lẻ thỏa mãn 8 ≤ x < 16. Tính tổng các phần tử.', steps: ['Các số lẻ trong khoảng là 9, 11, 13, 15.', 'Nhóm 9 + 15 = 24 và 11 + 13 = 24.'], answer: 'A = {9; 11; 13; 15}; tổng bằng 48.' },
            { question: 'Ba hộp có 24 bút mỗi hộp. Lấy ra 17 bút, rồi chia số còn lại vào 5 túi bằng nhau. Mỗi túi có bao nhiêu bút?', steps: ['Ban đầu có 3 × 24 = 72 bút.', 'Còn 72 − 17 = 55 bút; mỗi túi có 55 ÷ 5 = 11 bút.'], answer: 'Mỗi túi có 11 bút.' }
          ],
          tip: 'Đừng chia số ban đầu nếu đề yêu cầu chia phần còn lại.',
          quiz: { question: 'Có 6 gói, mỗi gói 8 thẻ, dùng 13 thẻ. Còn bao nhiêu thẻ?', options: ['61', '21', '43', '35'], answer: 3, explanation: 'Số thẻ còn lại là 6 × 8 − 13 = 48 − 13 = 35.' }
        },
        {
          definition: 'Lũy thừa aⁿ là tích của n thừa số bằng a, với n là số tự nhiên dương. Khi a ≠ 0, quy ước a⁰ = 1; nhân lũy thừa cùng cơ số thì cộng số mũ.',
          id: 'v1-b6', number: 6, title: 'Lũy thừa với số mũ tự nhiên', page: 22, kind: 'lesson',
          intro: 'Lũy thừa là cách viết ngắn một tích có nhiều thừa số giống nhau. Ta cần nhìn rõ cơ số và số mũ để không nhầm với phép nhân thông thường.',
          goals: ['Đọc, viết và tính lũy thừa với số mũ tự nhiên.', 'Nhân, chia hai lũy thừa cùng cơ số đúng điều kiện.'],
          theory: [
            { title: 'Cơ số và số mũ', text: 'Với n ≥ 1, aⁿ là tích của n thừa số đều bằng a. a là cơ số, n là số mũ; a² đọc là a bình phương, a³ là a lập phương.' },
            { title: 'Nhân cùng cơ số', text: 'Giữ nguyên cơ số và cộng số mũ khi nhân các lũy thừa cùng cơ số.', formula: 'aᵐ × aⁿ = aᵐ⁺ⁿ' },
            { title: 'Chia cùng cơ số', text: 'Với a ≠ 0 và m ≥ n, giữ cơ số và trừ số mũ. Quy ước a⁰ = 1 khi a ≠ 0; không dùng quy ước này cho 0⁰.', formula: 'aᵐ ÷ aⁿ = aᵐ⁻ⁿ' }
          ],
          examples: [
            { question: 'Viết 3 × 3 × 3 × 3 dưới dạng lũy thừa rồi tính.', steps: ['Có bốn thừa số 3 nên viết 3⁴.', '3 × 3 = 9; 9 × 9 = 81.'], answer: '3⁴ = 81.' },
            { question: 'Rút gọn rồi tính 2⁵ × 2³ ÷ 2⁶.', steps: ['Nhân cùng cơ số: 2⁵ × 2³ = 2⁸.', 'Chia cùng cơ số: 2⁸ ÷ 2⁶ = 2² = 4.'], answer: '4.' }
          ],
          tip: '3⁴ không phải 3 × 4; chỉ cộng hoặc trừ số mũ khi các cơ số giống nhau.',
          quiz: { question: '5³ ÷ 5³ bằng bao nhiêu?', options: ['0', '1', '5', '25'], answer: 1, explanation: '5³ ÷ 5³ = 5⁰ = 1 vì cơ số 5 khác 0.' }
        },
        {
          definition: 'Thứ tự tính là ngoặc trong cùng trước, rồi lũy thừa, nhân chia, cộng trừ. Các phép tính cùng mức ưu tiên được thực hiện từ trái sang phải.',
          id: 'v1-b7', number: 7, title: 'Thứ tự thực hiện các phép tính', page: 25, kind: 'lesson',
          intro: 'Một biểu thức có thể chứa nhiều phép tính. Làm theo cùng một thứ tự sẽ giúp mọi người nhận được cùng một kết quả.',
          goals: ['Thực hiện đúng thứ tự phép tính có và không có dấu ngoặc.', 'Trình bày từng bước tính, giữ nguyên phần chưa xử lí.'],
          theory: [
            { title: 'Không có dấu ngoặc', text: 'Tính lũy thừa trước, rồi nhân và chia, cuối cùng cộng và trừ. Các phép tính cùng mức ưu tiên được thực hiện từ trái sang phải.' },
            { title: 'Có dấu ngoặc', text: 'Tính trong ngoặc trước. Khi có các lớp ngoặc lồng nhau theo dạng thông thường, làm từ ngoặc tròn, đến ngoặc vuông, rồi ngoặc nhọn; bên trong vẫn theo thứ tự phép tính.' },
            { title: 'Giữ biểu thức tương đương', text: 'Mỗi dòng chỉ thay phần đã tính bằng kết quả của nó. Kiểm tra phép trừ trong ℕ và không để số chia bằng 0.' }
          ],
          examples: [
            { question: 'Tính 72 ÷ 3² + 4 × 5.', steps: ['Tính lũy thừa: 3² = 9.', 'Tính nhân, chia: 72 ÷ 9 = 8 và 4 × 5 = 20.', 'Cộng: 8 + 20 = 28.'], answer: '28.' },
            { question: 'Tính 150 − 2 × [18 + (15 − 9)].', steps: ['Trong ngoặc tròn: 15 − 9 = 6.', 'Trong ngoặc vuông: 18 + 6 = 24.', 'Nhân rồi trừ: 150 − 2 × 24 = 150 − 48 = 102.'], answer: '102.' }
          ],
          tip: 'Nhân và chia cùng ưu tiên; không phải lúc nào cũng nhân trước chia.',
          quiz: { question: '48 ÷ 6 × 2 bằng bao nhiêu?', options: ['4', '16', '24', '8'], answer: 1, explanation: 'Thực hiện từ trái sang phải: 48 ÷ 6 = 8, rồi 8 × 2 = 16.' }
        },
        {
          definition: 'Lũy thừa cùng cơ số được nhân bằng cách cộng số mũ; khi chia với cơ số khác 0 và m ≥ n, lấy m − n. Biểu thức được tính theo thứ tự ngoặc, lũy thừa, nhân chia, cộng trừ.',
          id: 'v1-c1-practice2', number: null, title: 'Luyện tập chung', page: 27, kind: 'review',
          intro: 'Luyện phối hợp lũy thừa và dấu ngoặc bằng cách chia biểu thức thành những phần nhỏ. Mỗi bước gọn gàng sẽ giúp em dễ tự kiểm tra.',
          goals: ['Tính biểu thức phối hợp lũy thừa và các phép tính.', 'Tìm số chưa biết bằng phép tính ngược sau khi rút gọn.'],
          theory: [
            { title: 'Ưu tiên phép tính', text: 'Ngoặc được xử lí trước; trong mỗi phần, làm lũy thừa, nhân chia, cộng trừ theo thứ tự. Cùng mức ưu tiên thì làm từ trái sang phải.' },
            { title: 'Lũy thừa cùng cơ số', text: 'Khi nhân thì cộng số mũ; khi chia thì trừ số mũ, với cơ số khác 0 và số mũ bị trừ không lớn hơn số mũ ban đầu.' },
            { title: 'Tìm thành phần chưa biết', text: 'Rút gọn phần đã biết trước, rồi dùng phép toán ngược. Cuối cùng thay kết quả tìm được vào biểu thức ban đầu.' }
          ],
          examples: [
            { question: 'Tính 4² + 60 ÷ (9 − 4) × 2.', steps: ['4² = 16 và 9 − 4 = 5.', '60 ÷ 5 × 2 = 12 × 2 = 24.', '16 + 24 = 40.'], answer: '40.' },
            { question: 'Tìm x ∈ ℕ, biết 3 × (x + 4) = 2⁵ + 10.', steps: ['Vế phải bằng 32 + 10 = 42.', 'x + 4 = 42 ÷ 3 = 14, nên x = 14 − 4 = 10.', 'Kiểm tra: 3 × (10 + 4) = 42.'], answer: 'x = 10.' }
          ],
          tip: 'Không bỏ ngoặc trước khi xử lí đúng phần bên trong hoặc áp dụng đúng tính chất phân phối.',
          quiz: { question: '2³ + 3 × (7 − 5) bằng bao nhiêu?', options: ['22', '16', '14', '10'], answer: 2, explanation: '2³ = 8, 7 − 5 = 2, nên 8 + 3 × 2 = 14.' }
        },
        {
          definition: 'ℕ là tập hợp các số 0, 1, 2, 3, …; trên tia số hướng sang phải, số lớn hơn ở bên phải. Trong ℕ, phép trừ a − b cần a ≥ b, phép chia cần số chia khác 0.',
          id: 'v1-c1-review', number: null, title: 'Bài tập cuối chương I', page: 28, kind: 'review',
          intro: 'Bài ôn này giúp em nhìn lại toàn chương: từ mô tả một nhóm số đến giải bài toán bằng biểu thức. Các tình huống dưới đây là bài luyện mới.',
          goals: ['Hệ thống kiến thức về tập hợp, thứ tự và tính toán trong ℕ.', 'Giải bài toán thực tế và diễn đạt kết quả có đơn vị.'],
          theory: [
            { title: 'Tập hợp và thứ tự', text: 'ℕ chứa 0. Mô tả tập hợp bằng liệt kê hoặc tính chất, dùng ∈ và ∉ để kiểm tra phần tử. Trên tia số, số lớn hơn ở bên phải.' },
            { title: 'Phép tính và điều kiện', text: 'Trừ trong ℕ cần số bị trừ không nhỏ hơn số trừ; chia cần số chia khác 0. Phép chia có dư có số dư không âm và nhỏ hơn số chia.' },
            { title: 'Tính hợp lí', text: 'Dùng giao hoán, kết hợp và phân phối để tính nhanh. Luôn giữ thứ tự: ngoặc, lũy thừa, nhân chia, cộng trừ.' }
          ],
          examples: [
            { question: 'Cho A là tập hợp các số tự nhiên x thỏa mãn 20 ≤ x < 25. Liệt kê A và tính tổng phần tử nhỏ nhất với phần tử lớn nhất.', steps: ['A = {20; 21; 22; 23; 24}.', 'Phần tử nhỏ nhất là 20, lớn nhất là 24; tổng là 20 + 24.'], answer: 'A = {20; 21; 22; 23; 24}; tổng cần tìm là 44.' },
            { question: 'Một nhóm mua 8 tập giấy, mỗi tập giá 12 000 đồng và 3 bút, mỗi bút giá 7 000 đồng. Trả 150 000 đồng thì được thối lại bao nhiêu?', steps: ['Tiền giấy là 8 × 12 000 = 96 000 đồng; tiền bút là 3 × 7 000 = 21 000 đồng.', 'Tổng tiền là 117 000 đồng.', 'Tiền thối lại là 150 000 − 117 000 = 33 000 đồng.'], answer: 'Được thối lại 33 000 đồng.' }
          ],
          tip: 'Kết quả tính đúng nhưng thiếu đơn vị vẫn chưa diễn đạt đầy đủ câu trả lời thực tế.',
          quiz: { question: '100 − (4² + 6 × 7) bằng bao nhiêu?', options: ['42', '58', '18', '78'], answer: 0, explanation: 'Trong ngoặc: 16 + 42 = 58; 100 − 58 = 42.' }
        }
      ]
    },
    {
      id: 'v1-c2',
      title: 'Chương II. Tính chia hết trong tập hợp các số tự nhiên',
      lessons: [
        {
          definition: 'Với a, b ∈ ℕ và b > 0, a chia hết cho b khi a = b × k với k ∈ ℕ; b là ước của a, a là bội của b. Tổng các số cùng chia hết cho m > 0 cũng chia hết cho m.',
          id: 'v1-b8', number: 8, title: 'Quan hệ chia hết và tính chất', page: 29, kind: 'lesson',
          intro: 'Không phải lúc nào cũng cần chia dài để biết một số chia hết. Quan hệ ước, bội và tính chất của tổng giúp em suy luận nhanh hơn.',
          goals: ['Nhận biết quan hệ chia hết, ước và bội.', 'Dùng tính chất chia hết của tổng, hiệu để kết luận.'],
          theory: [
            { title: 'Ước và bội', text: 'Với a, b ∈ ℕ, b > 0, nếu a = b × k với k ∈ ℕ thì a chia hết cho b. Khi ấy b là ước của a, a là bội của b. Với số a > 0, tìm ước bằng cách thử các số từ 1 đến a.' },
            { title: 'Tổng và hiệu chia hết', text: 'Nếu mọi số hạng đều chia hết cho m > 0 thì tổng chia hết cho m. Nếu a và b chia hết cho m, a ≥ b, thì a − b cũng chia hết cho m.' },
            { title: 'Một số hạng không chia hết', text: 'Nếu chỉ có đúng một số hạng không chia hết cho m còn các số hạng khác đều chia hết, tổng không chia hết cho m. Nếu có từ hai số hạng không chia hết, cần xét thêm.' },
            { title: 'Bội của một số', text: 'Các bội của b > 0 là 0, b, 2 × b, 3 × b, … Số 0 là bội của mọi số tự nhiên khác 0.' }
          ],
          examples: [
            { question: 'Không tính tổng, xét 84 + 126 có chia hết cho 7 không.', steps: ['84 = 7 × 12 và 126 = 7 × 18.', 'Cả hai số hạng đều chia hết cho 7 nên tổng chia hết cho 7.'], answer: '84 + 126 chia hết cho 7.' },
            { question: 'Tìm các ước của 18 và các bội của 6 nhỏ hơn 25.', steps: ['Các cặp thừa số của 18 là 1 × 18, 2 × 9, 3 × 6.', 'Nhân 6 lần lượt với 0, 1, 2, 3, 4; bội tiếp theo 30 không nhỏ hơn 25.'], answer: 'Ước của 18: 1, 2, 3, 6, 9, 18. Bội của 6 nhỏ hơn 25: 0, 6, 12, 18, 24.' }
          ],
          tip: 'Hai số cùng không chia hết cho m vẫn có thể có tổng chia hết cho m, chẳng hạn 1 + 2 chia hết cho 3.',
          quiz: { question: 'Tổng nào chắc chắn chia hết cho 4?', options: ['12 + 7', '16 + 10', '20 + 28', '8 + 3'], answer: 2, explanation: '20 và 28 đều chia hết cho 4 nên 20 + 28 chia hết cho 4.' }
        },
        {
          definition: 'Số tự nhiên chia hết cho 2 khi tận cùng chẵn, cho 5 khi tận cùng là 0 hoặc 5. Số chia hết cho 3 hoặc 9 khi và chỉ khi tổng chữ số chia hết cho số tương ứng.',
          id: 'v1-b9', number: 9, title: 'Dấu hiệu chia hết', page: 34, kind: 'lesson',
          intro: 'Chữ số tận cùng và tổng các chữ số là hai chiếc chìa khóa để nhận biết nhanh việc chia hết cho 2, 5, 3 và 9.',
          goals: ['Áp dụng dấu hiệu chia hết cho 2, 5, 3 và 9.', 'Tìm chữ số còn thiếu thỏa mãn đồng thời các điều kiện.'],
          theory: [
            { title: 'Chia hết cho 2', text: 'Một số tự nhiên chia hết cho 2 khi và chỉ khi chữ số tận cùng là 0, 2, 4, 6 hoặc 8.' },
            { title: 'Chia hết cho 5', text: 'Một số tự nhiên chia hết cho 5 khi và chỉ khi chữ số tận cùng là 0 hoặc 5. Chia hết đồng thời cho 2 và 5 khi tận cùng là 0.' },
            { title: 'Chia hết cho 3 và 9', text: 'Một số chia hết cho 3 khi và chỉ khi tổng chữ số chia hết cho 3; tương tự với 9. Chia hết cho 9 thì chia hết cho 3, nhưng chiều ngược lại không luôn đúng.' }
          ],
          examples: [
            { question: 'Số 4 230 chia hết cho những số nào trong 2, 5, 3, 9?', steps: ['Tận cùng là 0 nên chia hết cho 2 và 5.', 'Tổng chữ số là 4 + 2 + 3 + 0 = 9, chia hết cho 3 và 9.'], answer: '4 230 chia hết cho cả 2, 5, 3 và 9.' },
            { question: 'Tìm chữ số a để số có ba chữ số 7a2 chia hết đồng thời cho 2 và 9.', steps: ['Tận cùng là 2 nên điều kiện chia hết cho 2 luôn thỏa mãn.', 'Tổng chữ số là 7 + a + 2 = 9 + a, nằm từ 9 đến 18.', 'Các bội của 9 trong khoảng đó là 9 và 18, nên a = 0 hoặc a = 9.'], answer: 'a = 0 hoặc a = 9; hai số là 702 và 792.' }
          ],
          tip: 'Chia hết cho 9 xét tổng chữ số, không xét riêng chữ số tận cùng.',
          quiz: { question: 'Số nào chia hết cho 3 nhưng không chia hết cho 9?', options: ['729', '414', '432', '123'], answer: 3, explanation: '123 có tổng chữ số là 6, chia hết cho 3 nhưng không chia hết cho 9.' }
        },
        {
          definition: 'Số nguyên tố là số tự nhiên lớn hơn 1 có đúng hai ước tự nhiên là 1 và chính nó; hợp số là số tự nhiên lớn hơn 1 có nhiều hơn hai ước tự nhiên.',
          id: 'v1-b10', number: 10, title: 'Số nguyên tố', page: 38, kind: 'lesson',
          intro: 'Có những số chỉ chia hết cho 1 và chính nó. Những số nguyên tố này là các thành phần cơ bản để phân tích số tự nhiên lớn hơn 1.',
          goals: ['Phân biệt số nguyên tố, hợp số và các số 0, 1.', 'Phân tích một số tự nhiên lớn hơn 1 thành tích các thừa số nguyên tố.'],
          theory: [
            { title: 'Số nguyên tố và hợp số', text: 'Số nguyên tố là số tự nhiên lớn hơn 1 có đúng hai ước là 1 và chính nó. Hợp số là số tự nhiên lớn hơn 1 có nhiều hơn hai ước. 0 và 1 không thuộc hai loại này.' },
            { title: 'Kiểm tra ước', text: 'Để chứng minh hợp số, chỉ cần tìm một ước khác 1 và chính số đó. Để chứng minh nguyên tố, phải loại hết các ước có thể; có thể thử các số d từ 2 với d² ≤ n vì các ước xuất hiện thành cặp.' },
            { title: 'Phân tích thừa số nguyên tố', text: 'Chia liên tiếp cho các số nguyên tố thích hợp đến khi thương là 1. Gom các thừa số giống nhau thành lũy thừa. Số 2 là số nguyên tố chẵn duy nhất.' }
          ],
          examples: [
            { question: 'Hai số 29 và 39 thuộc loại nào?', steps: ['Với 29, chỉ cần thử 2, 3, 4, 5 vì 6² > 29; không số nào là ước của 29.', '39 = 3 × 13 nên có ước 3 khác 1 và 39.'], answer: '29 là số nguyên tố; 39 là hợp số.' },
            { question: 'Phân tích 180 thành tích các thừa số nguyên tố.', steps: ['180 ÷ 2 = 90; 90 ÷ 2 = 45.', '45 ÷ 3 = 15; 15 ÷ 3 = 5; 5 ÷ 5 = 1.', 'Gom các thừa số: 2 × 2 × 3 × 3 × 5.'], answer: '180 = 2² × 3² × 5.' }
          ],
          tip: 'Số lẻ chưa chắc là số nguyên tố: 9, 15, 21 đều là hợp số.',
          quiz: { question: 'Số nào là số nguyên tố?', options: ['1', '21', '31', '49'], answer: 2, explanation: '31 không chia hết cho 2, 3, 4, 5; 6² > 31 nên không còn ước nhỏ nào cần thử.' }
        },
        {
          definition: 'Dấu hiệu chia hết xét chữ số tận cùng hoặc tổng chữ số. Phân tích một số tự nhiên lớn hơn 1 thành thừa số nguyên tố là viết số đó dưới dạng tích các số nguyên tố.',
          id: 'v1-c2-practice1', number: null, title: 'Luyện tập chung', page: 43, kind: 'review',
          intro: 'Dấu hiệu chia hết giúp chọn nhanh những số phù hợp; phân tích thừa số nguyên tố giúp hiểu cấu tạo của số. Ta luyện dùng hai công cụ này cùng nhau.',
          goals: ['Phối hợp các dấu hiệu chia hết để tìm số.', 'Phân loại và phân tích số thành thừa số nguyên tố.'],
          theory: [
            { title: 'Kết hợp điều kiện', text: 'Kiểm tra từng dấu hiệu riêng rồi lấy các số thỏa mãn tất cả điều kiện. Với chữ số chưa biết, nhớ rằng chữ số nằm từ 0 đến 9.' },
            { title: 'Phân loại số', text: 'Chỉ số tự nhiên lớn hơn 1 mới được phân loại thành nguyên tố hoặc hợp số. Có một ước thực sự thì kết luận hợp số.' },
            { title: 'Kiểm tra phân tích', text: 'Tất cả thừa số cuối cùng phải là số nguyên tố. Nhân các lũy thừa lại để kiểm tra có thu được số ban đầu không.' }
          ],
          examples: [
            { question: 'Tìm chữ số a để số 4a5 chia hết cho 9. Số tìm được có chia hết cho 5 không?', steps: ['Tổng chữ số là 4 + a + 5 = 9 + a.', 'Trong khoảng từ 9 đến 18, các bội của 9 là 9 và 18 nên a = 0 hoặc 9.', 'Cả hai số đều tận cùng là 5.'], answer: 'a = 0 hoặc 9; 405 và 495 đều chia hết cho 5.' },
            { question: 'Phân tích 252 thành thừa số nguyên tố và cho biết số này có phải hợp số không.', steps: ['252 = 2 × 126 = 2² × 63.', '63 = 3² × 7, nên 252 = 2² × 3² × 7.', 'Số 252 lớn hơn 1 và có ước 2 khác 1, 252.'], answer: '252 = 2² × 3² × 7; 252 là hợp số.' }
          ],
          tip: 'Đừng dừng phân tích ở một thừa số như 21; cần tách tiếp thành 3 × 7.',
          quiz: { question: 'Phân tích nào chỉ gồm các thừa số nguyên tố và bằng 90?', options: ['2 × 3² × 5', '2 × 9 × 5', '3 × 30', '2² × 3 × 5'], answer: 0, explanation: '2 × 9 × 5 = 90, nhưng 9 chưa nguyên tố. Dạng đúng là 2 × 3² × 5.' }
        },
        {
          definition: 'Ước chung của các số tự nhiên dương là số mà tất cả các số ấy đều chia hết cho nó. Ước chung lớn nhất (ƯCLN) là số lớn nhất trong các ước chung.',
          id: 'v1-b11', number: 11, title: 'Ước chung. Ước chung lớn nhất', page: 44, kind: 'lesson',
          intro: 'Muốn chia hai loại đồ vật thành nhiều phần giống hệt nhau mà không thừa, ta cần tìm một ước chung. Ước chung lớn nhất cho biết số phần nhiều nhất.',
          goals: ['Tìm ước chung và ước chung lớn nhất của các số dương.', 'Dùng ƯCLN để chia nhóm hoặc rút gọn phân số.'],
          theory: [
            { title: 'Ước chung', text: 'Ước chung của hai số tự nhiên dương là số mà cả hai số đã cho đều chia hết cho nó. ƯCLN là số lớn nhất trong tập hợp ước chung.' },
            { title: 'Tìm bằng thừa số nguyên tố', text: 'Phân tích từng số, chọn các thừa số nguyên tố chung và lấy mỗi thừa số với số mũ nhỏ nhất. Nhân chúng lại để được ƯCLN.' },
            { title: 'Từ ƯCLN đến các ước chung', text: 'Mọi ước chung đều là ước của ƯCLN. Nếu ƯCLN bằng 1, hai số được gọi là nguyên tố cùng nhau; chúng không nhất thiết đều là số nguyên tố.' },
            { title: 'Rút gọn phân số', text: 'Với tử và mẫu là số tự nhiên dương, chia cả tử và mẫu cho ƯCLN để được phân số tối giản.', formula: '18/30 = (18 ÷ 6)/(30 ÷ 6) = 3/5' }
          ],
          examples: [
            { question: 'Tìm ƯCLN và các ước chung của 48 và 72.', steps: ['48 = 2⁴ × 3; 72 = 2³ × 3².', 'Chọn số mũ nhỏ nhất của các thừa số chung: ƯCLN = 2³ × 3 = 24.', 'Các ước của 24 là 1, 2, 3, 4, 6, 8, 12, 24.'], answer: 'ƯCLN(48, 72) = 24; các ước chung là 1, 2, 3, 4, 6, 8, 12, 24.' },
            { question: 'Có 36 nhãn xanh và 60 nhãn vàng. Chia thành nhiều bộ giống nhau nhất, không thừa. Mỗi bộ có bao nhiêu nhãn mỗi màu?', steps: ['Số bộ phải là ước chung của 36 và 60.', '36 = 2² × 3², 60 = 2² × 3 × 5; ƯCLN = 2² × 3 = 12.', 'Mỗi bộ có 36 ÷ 12 = 3 nhãn xanh và 60 ÷ 12 = 5 nhãn vàng.'], answer: 'Chia được 12 bộ; mỗi bộ có 3 nhãn xanh và 5 nhãn vàng.' }
          ],
          tip: 'Tìm ƯCLN chỉ chọn thừa số chung, không lấy cả thừa số xuất hiện ở riêng một số.',
          quiz: { question: 'ƯCLN(18, 30) bằng bao nhiêu?', options: ['3', '9', '6', '90'], answer: 2, explanation: '18 = 2 × 3² và 30 = 2 × 3 × 5, nên ƯCLN = 2 × 3 = 6.' }
        },
        {
          definition: 'Bội chung của các số tự nhiên dương là số tự nhiên chia hết cho tất cả các số ấy. Bội chung nhỏ nhất (BCNN) là bội chung dương nhỏ nhất, không phải 0.',
          id: 'v1-b12', number: 12, title: 'Bội chung. Bội chung nhỏ nhất', page: 49, kind: 'lesson',
          intro: 'Khi hai hoạt động lặp lại theo chu kì khác nhau, bội chung cho biết lúc chúng gặp nhau. Bội chung nhỏ nhất là mốc gặp lại dương đầu tiên.',
          goals: ['Tìm bội chung và bội chung nhỏ nhất của các số dương.', 'Vận dụng BCNN vào chu kì và quy đồng mẫu phân số.'],
          theory: [
            { title: 'Bội chung và BCNN', text: 'Bội chung của các số là số chia hết cho tất cả các số ấy. BCNN của các số dương là bội chung dương nhỏ nhất; không chọn 0 dù 0 là bội chung.' },
            { title: 'Tìm bằng thừa số nguyên tố', text: 'Phân tích các số, chọn tất cả thừa số nguyên tố xuất hiện và lấy số mũ lớn nhất của mỗi thừa số. Nhân chúng để được BCNN.' },
            { title: 'Các bội chung', text: 'Bội chung là các bội của BCNN. Nếu một số là bội của số kia thì BCNN là số lớn hơn. Nếu hai số nguyên tố cùng nhau thì BCNN bằng tích của chúng.' },
            { title: 'Quy đồng mẫu', text: 'Với mẫu dương, có thể chọn BCNN của các mẫu làm mẫu chung. Nhân tử và mẫu của từng phân số với cùng một số thích hợp.' }
          ],
          examples: [
            { question: 'Hai đèn cùng nháy lúc bắt đầu; đèn thứ nhất nháy mỗi 12 giây, đèn thứ hai mỗi 18 giây. Sau ít nhất bao lâu chúng lại cùng nháy?', steps: ['12 = 2² × 3 và 18 = 2 × 3².', 'BCNN(12, 18) = 2² × 3² = 36.', '36 chia hết cho cả 12 và 18.'], answer: 'Sau 36 giây.' },
            { question: 'Quy đồng mẫu hai phân số 5/12 và 7/18 bằng mẫu chung nhỏ nhất.', steps: ['BCNN(12, 18) = 36.', '36 ÷ 12 = 3 nên 5/12 = 15/36.', '36 ÷ 18 = 2 nên 7/18 = 14/36.'], answer: '5/12 = 15/36 và 7/18 = 14/36.' }
          ],
          tip: 'Tìm BCNN lấy số mũ lớn nhất, không lấy số mũ nhỏ nhất như khi tìm ƯCLN.',
          quiz: { question: 'BCNN(8, 12) là số nào?', options: ['4', '12', '96', '24'], answer: 3, explanation: '8 = 2³, 12 = 2² × 3; BCNN = 2³ × 3 = 24.' }
        },
        {
          definition: 'ƯCLN cho số nhóm giống nhau nhiều nhất khi chia hết các lượng; BCNN cho lượng dương nhỏ nhất chia hết cho nhiều số. Với a, b > 0, ƯCLN(a, b) × BCNN(a, b) = a × b.',
          id: 'v1-c2-practice2', number: null, title: 'Luyện tập chung', page: 54, kind: 'review',
          intro: 'ƯCLN và BCNN đều dùng thừa số nguyên tố, nhưng trả lời hai câu hỏi khác nhau. Bài luyện giúp em chọn đúng công cụ thay vì chỉ nhớ công thức.',
          goals: ['Phân biệt tình huống dùng ƯCLN và BCNN.', 'Tính ƯCLN, BCNN và kiểm tra quan hệ với các số đã cho.'],
          theory: [
            { title: 'Chọn ƯCLN', text: 'Chia hết các lượng thành nhiều nhóm giống nhau nhất hoặc tìm kích thước lớn nhất chia vừa các độ dài thường dẫn tới ƯCLN.' },
            { title: 'Chọn BCNN', text: 'Tìm thời điểm trùng lại sớm nhất hoặc số lượng dương nhỏ nhất chia hết cho nhiều số thường dẫn tới BCNN.' },
            { title: 'Kiểm tra', text: 'Từng số đã cho phải chia hết cho ƯCLN; BCNN phải chia hết cho từng số đã cho. Với hai số dương a, b, có ƯCLN(a, b) × BCNN(a, b) = a × b.' }
          ],
          examples: [
            { question: 'Cắt hai dây dài 84 cm và 126 cm thành các đoạn bằng nhau dài nhất, không thừa. Mỗi đoạn dài bao nhiêu và được bao nhiêu đoạn?', steps: ['84 = 2² × 3 × 7; 126 = 2 × 3² × 7.', 'Độ dài lớn nhất là ƯCLN = 2 × 3 × 7 = 42 cm.', 'Số đoạn là 84 ÷ 42 + 126 ÷ 42 = 2 + 3 = 5.'], answer: 'Mỗi đoạn dài 42 cm; được tất cả 5 đoạn.' },
            { question: 'Tìm số tự nhiên dương nhỏ nhất chia hết cho cả 15 và 20.', steps: ['15 = 3 × 5; 20 = 2² × 5.', 'Chọn mọi thừa số với số mũ lớn nhất: BCNN = 2² × 3 × 5 = 60.', 'Kiểm tra: 60 ÷ 15 = 4 và 60 ÷ 20 = 3.'], answer: 'Số cần tìm là 60.' }
          ],
          tip: 'Từ “lớn nhất” hoặc “nhỏ nhất” chỉ là gợi ý; hãy xác định cần một ước hay một bội.',
          quiz: { question: 'Hai chu kì dài 6 phút và 8 phút cùng bắt đầu. Sau ít nhất bao lâu chúng lại cùng bắt đầu?', options: ['2 phút', '14 phút', '24 phút', '48 phút'], answer: 2, explanation: 'Cần BCNN(6, 8) = 2³ × 3 = 24 phút.' }
        },
        {
          definition: 'Phân tích số tự nhiên lớn hơn 1 thành thừa số nguyên tố giúp tìm ƯCLN và BCNN. Với các số dương, ước chung là các ước của ƯCLN, bội chung là các bội của BCNN.',
          id: 'v1-c2-review', number: null, title: 'Bài tập cuối chương II', page: 56, kind: 'review',
          intro: 'Ta ôn các cách nhận biết chia hết, phân tích số và tìm ước chung, bội chung. Hãy giải thích vì sao chọn cách làm, không chỉ nêu kết quả.',
          goals: ['Hệ thống dấu hiệu chia hết và thừa số nguyên tố.', 'Giải bài toán tổng hợp về ước chung, bội chung có giới hạn.'],
          theory: [
            { title: 'Nhận biết nhanh', text: 'Xét chữ số tận cùng cho 2 và 5; xét tổng chữ số cho 3 và 9. Tính chất chia hết của tổng chỉ dùng khi đủ điều kiện.' },
            { title: 'Cấu tạo của số', text: 'Số nguyên tố là số tự nhiên lớn hơn 1 có đúng hai ước; hợp số là số tự nhiên lớn hơn 1 có nhiều hơn hai ước. Số 0 và số 1 không phải số nguyên tố cũng không phải hợp số. Phân tích thành thừa số nguyên tố là bước chung để tìm ƯCLN và BCNN.' },
            { title: 'Ước và bội có giới hạn', text: 'Tìm ƯCLN rồi liệt kê các ước để có ước chung; tìm BCNN rồi liệt kê các bội để có bội chung. Lọc kết quả theo khoảng mà bài toán yêu cầu.' }
          ],
          examples: [
            { question: 'Một số lớn hơn 100 và nhỏ hơn 160, chia hết cho cả 12 và 18. Tìm số đó.', steps: ['BCNN(12, 18) = 36.', 'Các bội của 36 gần khoảng cần tìm là 108, 144, 180.', '108 và 144 nằm trong khoảng; 180 không thỏa mãn.'], answer: 'Có hai số thỏa mãn: 108 và 144.' },
            { question: 'Có 54 thẻ đỏ và 90 thẻ xanh. Chia thành nhiều bộ giống nhau nhất. Số thẻ mỗi màu trong một bộ có nguyên tố cùng nhau không?', steps: ['54 = 2 × 3³; 90 = 2 × 3² × 5 nên ƯCLN = 18.', 'Mỗi bộ có 54 ÷ 18 = 3 thẻ đỏ và 90 ÷ 18 = 5 thẻ xanh.', 'ƯCLN(3, 5) = 1 nên hai số này nguyên tố cùng nhau.'], answer: 'Chia được 18 bộ, mỗi bộ có 3 thẻ đỏ và 5 thẻ xanh; 3 và 5 nguyên tố cùng nhau.' }
          ],
          tip: 'Một khoảng có thể chứa nhiều bội chung; đừng dừng ở kết quả đầu tiên nếu bài yêu cầu tìm tất cả.',
          quiz: { question: 'Cặp số nào nguyên tố cùng nhau?', options: ['8 và 15', '9 và 12', '14 và 21', '10 và 25'], answer: 0, explanation: 'Ước chung duy nhất của 8 và 15 là 1; các cặp còn lại có ước chung lớn hơn 1.' }
        }
      ]
    },
    {
      id: 'v1-c3',
      title: 'Chương III. Số nguyên',
      lessons: [
        {
          definition: 'Số nguyên gồm số nguyên âm, số 0 và số nguyên dương: ℤ = {…; −2; −1; 0; 1; 2; …}. Hai số đối nhau có tổng bằng 0; số 0 không âm cũng không dương.',
          id: 'v1-b13', number: 13, title: 'Tập hợp các số nguyên', page: 57, kind: 'lesson',
          intro: 'Số âm giúp mô tả nhiệt độ dưới 0, tầng hầm hoặc khoản nợ. Khi thêm số âm vào số tự nhiên, ta có tập hợp số nguyên.',
          goals: ['Nhận biết số nguyên âm, số nguyên dương, số 0 và số đối.', 'Biểu diễn và so sánh số nguyên trên trục số.'],
          theory: [
            { title: 'Tập hợp ℤ', text: 'ℤ = {…; −3; −2; −1; 0; 1; 2; 3; …}. Số nguyên dương lớn hơn 0, số nguyên âm nhỏ hơn 0; số 0 không âm cũng không dương.' },
            { title: 'Trục số và thứ tự', text: 'Trên trục số nằm ngang với chiều dương sang phải, số bên phải lớn hơn. Mọi số âm nhỏ hơn 0 và mọi số dương.' },
            { title: 'Số đối', text: 'Hai số đối nhau nằm ở hai phía của 0 và cách 0 như nhau. Số đối của a là −a; số đối của 0 là 0.' },
            { title: 'So sánh hai số âm', text: 'Trong hai số âm, số có khoảng cách đến 0 lớn hơn thì nhỏ hơn. Ví dụ −9 < −4 vì −9 nằm bên trái −4.' }
          ],
          examples: [
            { question: 'Sắp xếp −6, 3, 0, −2 theo thứ tự tăng dần.', steps: ['Các số âm đứng trước 0, rồi đến số dương.', '−6 nằm bên trái −2 nên −6 < −2.'], answer: '−6 < −2 < 0 < 3.' },
            { question: 'Một điểm A biểu diễn −5 trên trục số. Điểm B đối xứng với A qua 0 biểu diễn số nào và cách A bao nhiêu đơn vị?', steps: ['Số đối của −5 là 5 nên B biểu diễn 5.', 'Từ −5 đến 0 là 5 đơn vị, từ 0 đến 5 là 5 đơn vị.'], answer: 'B biểu diễn 5 và cách A 10 đơn vị.' }
          ],
          tip: '−12 nhỏ hơn −3, không lớn hơn; hãy nhìn vị trí trên trục số.',
          quiz: { question: 'Số nguyên nào lớn nhất trong bốn số sau?', options: ['−8', '−1', '0', '−3'], answer: 2, explanation: '0 lớn hơn mọi số nguyên âm trong danh sách.' },
          diagram: 'numberline'
        },
        {
          definition: 'Cộng hai số nguyên cùng dấu thì cộng độ lớn và giữ dấu; khác dấu thì lấy hiệu độ lớn và dấu của số có độ lớn lớn hơn, hoặc được 0 nếu đối nhau. Trừ b là cộng với −b.',
          id: 'v1-b14', number: 14, title: 'Phép cộng và phép trừ số nguyên', page: 62, kind: 'lesson',
          intro: 'Cộng số nguyên có thể hình dung bằng những bước tiến và lùi trên trục số. Trừ một số nguyên chính là cộng với số đối của số ấy.',
          goals: ['Cộng hai số nguyên cùng dấu hoặc khác dấu.', 'Thực hiện phép trừ số nguyên và vận dụng trong tình huống thay đổi.'],
          theory: [
            { title: 'Cộng cùng dấu', text: 'Cộng hai số dương như đã biết. Cộng hai số âm: cộng hai độ lớn rồi đặt dấu âm trước kết quả.' },
            { title: 'Cộng khác dấu', text: 'Nếu hai số đối nhau, tổng bằng 0. Nếu không, lấy độ lớn lớn hơn trừ độ lớn nhỏ hơn và dùng dấu của số có độ lớn lớn hơn.' },
            { title: 'Phép trừ', text: 'Trừ b là cộng với số đối của b; quy tắc này dùng cho mọi số nguyên.', formula: 'a − b = a + (−b)' },
            { title: 'Tính chất cộng', text: 'Phép cộng số nguyên có tính giao hoán và kết hợp. Có thể nhóm các cặp số đối nhau để tổng bằng 0.', formula: 'a + (−a) = 0; a + 0 = a' }
          ],
          examples: [
            { question: 'Tính (−18) + 7 và (−18) − (−7).', steps: ['Ở tổng đầu, 18 > 7 nên kết quả mang dấu âm: −(18 − 7) = −11.', 'Ở hiệu, đổi trừ −7 thành cộng 7: (−18) + 7 = −11.'], answer: 'Cả hai kết quả đều bằng −11.' },
            { question: 'Buổi sáng nhiệt độ là −4 °C; đến trưa tăng 9 °C, chiều giảm 6 °C. Nhiệt độ chiều là bao nhiêu?', steps: ['Nhiệt độ trưa: −4 + 9 = 5 °C.', 'Nhiệt độ chiều: 5 − 6 = −1 °C.'], answer: 'Nhiệt độ chiều là −1 °C.' }
          ],
          tip: 'Trừ số âm làm tăng giá trị: 5 − (−2) = 7, không phải 3.',
          quiz: { question: '(−7) − 5 bằng bao nhiêu?', options: ['−2', '2', '12', '−12'], answer: 3, explanation: '(−7) − 5 = (−7) + (−5) = −12.' },
          diagram: 'numberline'
        },
        {
          definition: 'Bỏ ngoặc có dấu cộng đứng trước thì giữ dấu các số hạng trong ngoặc; bỏ ngoặc có dấu trừ đứng trước thì đổi dấu mọi số hạng trong ngoặc.',
          id: 'v1-b15', number: 15, title: 'Quy tắc dấu ngoặc', page: 67, kind: 'lesson',
          intro: 'Dấu ngoặc giúp gom một nhóm phép tính. Khi bỏ ngoặc, dấu đứng ngay trước ngoặc quyết định có phải đổi dấu các số hạng bên trong hay không.',
          goals: ['Bỏ ngoặc có dấu cộng hoặc dấu trừ đứng trước.', 'Nhóm số hạng để tính tổng số nguyên thuận tiện.'],
          theory: [
            { title: 'Dấu cộng trước ngoặc', text: 'Bỏ ngoặc và dấu cộng đứng trước thì giữ nguyên dấu của từng số hạng bên trong.', formula: 'a + (b − c) = a + b − c' },
            { title: 'Dấu trừ trước ngoặc', text: 'Bỏ ngoặc và dấu trừ đứng trước thì đổi dấu tất cả số hạng trong ngoặc: cộng thành trừ, trừ thành cộng.', formula: 'a − (b − c) = a − b + c' },
            { title: 'Nhóm lại để tính', text: 'Có thể đưa một nhóm vào ngoặc theo quy tắc ngược. Khi sắp xếp các số hạng, giữ dấu đi cùng từng số hạng.' }
          ],
          examples: [
            { question: 'Tính 24 − (9 − 16).', steps: ['Dấu trừ trước ngoặc làm đổi dấu cả hai số hạng: 24 − 9 + 16.', 'Nhóm 24 + 16 = 40 rồi trừ 9.'], answer: '31.' },
            { question: 'Tính hợp lí 35 + (−12 + 8) − (35 + 6).', steps: ['Bỏ ngoặc: 35 − 12 + 8 − 35 − 6.', '35 − 35 = 0; −12 + 8 − 6 = −4 − 6.'], answer: '−10.' }
          ],
          tip: 'Dấu trừ trước ngoặc tác động lên mọi số hạng, không chỉ số hạng đầu.',
          quiz: { question: 'Biểu thức 10 − (3 − 8) tương đương biểu thức nào?', options: ['10 − 3 − 8', '10 + 3 − 8', '10 − 3 + 8', '10 + 3 + 8'], answer: 2, explanation: 'Bỏ ngoặc có dấu trừ phía trước phải đổi +3 thành −3 và −8 thành +8.' }
        },
        {
          definition: 'Phép trừ số nguyên là cộng với số đối. Bỏ ngoặc sau dấu cộng giữ dấu, sau dấu trừ đổi dấu mọi số hạng; các số đối nhau có tổng bằng 0.',
          id: 'v1-c3-practice1', number: null, title: 'Luyện tập chung', page: 69, kind: 'review',
          intro: 'Cùng luyện so sánh, cộng trừ và dấu ngoặc. Em hãy viết phép trừ thành phép cộng số đối khi thấy dấu âm dễ gây nhầm.',
          goals: ['Phối hợp quy tắc cộng, trừ và dấu ngoặc.', 'Tìm số nguyên chưa biết và kiểm tra bằng phép thế.'],
          theory: [
            { title: 'Theo dõi dấu', text: 'Dấu âm của một số và dấu trừ của phép tính có vai trò khác nhau. Viết ngoặc quanh số âm sau dấu trừ để nhìn rõ.' },
            { title: 'Rút gọn tổng', text: 'Bỏ ngoặc đúng quy tắc, rồi nhóm các số đối nhau hoặc các số cùng dấu. Không làm mất dấu khi đổi vị trí số hạng.' },
            { title: 'Tìm x', text: 'Dùng phép cộng hoặc trừ phù hợp ở hai vế để tìm số chưa biết. Kết quả có thể âm vì đang làm trong ℤ.' }
          ],
          examples: [
            { question: 'Tính (−25) + 17 − (8 − 25).', steps: ['Bỏ ngoặc: −25 + 17 − 8 + 25.', 'Nhóm −25 + 25 = 0 và 17 − 8 = 9.'], answer: '9.' },
            { question: 'Tìm x ∈ ℤ, biết x − (−9) = −4.', steps: ['Đổi phép trừ số âm: x + 9 = −4.', 'x = −4 − 9 = −13.', 'Kiểm tra: −13 − (−9) = −13 + 9 = −4.'], answer: 'x = −13.' }
          ],
          tip: 'Nếu chuyển từ x − (−9) sang x − 9, em đã quên lấy số đối.',
          quiz: { question: '−6 + (4 − 9) bằng bao nhiêu?', options: ['−11', '−1', '7', '11'], answer: 0, explanation: 'Trong ngoặc được −5; −6 + (−5) = −11.' }
        },
        {
          definition: 'Tích hai số nguyên khác 0 cùng dấu là số dương, khác dấu là số âm; tích có thừa số 0 bằng 0. Phép nhân phân phối với phép cộng: a × (b + c) = a × b + a × c.',
          id: 'v1-b16', number: 16, title: 'Phép nhân số nguyên', page: 70, kind: 'lesson',
          intro: 'Khi nhân số nguyên, em có thể tách việc xác định dấu khỏi việc nhân độ lớn. Nhờ vậy những tích có số âm trở nên dễ xử lí.',
          goals: ['Xác định dấu và tính tích các số nguyên.', 'Vận dụng giao hoán, kết hợp và phân phối để tính hợp lí.'],
          theory: [
            { title: 'Dấu của tích', text: 'Tích hai số khác 0 cùng dấu là số dương, khác dấu là số âm. Nhân độ lớn của hai số rồi đặt dấu phù hợp.' },
            { title: 'Có thừa số 0', text: 'Một tích có thừa số 0 thì bằng 0. Với các thừa số đều khác 0, số thừa số âm chẵn cho tích dương, lẻ cho tích âm.' },
            { title: 'Tính chất nhân', text: 'Nhân số nguyên có giao hoán, kết hợp và phân phối đối với cộng. Có thể dùng phân phối với hiệu.', formula: 'a × (b + c) = a × b + a × c' },
            { title: 'Bình phương', text: 'Bình phương của số nguyên khác 0 là số dương. Phải có ngoặc nếu cơ số là số âm.', formula: '(−4)² = 16; −4² = −16' }
          ],
          examples: [
            { question: 'Tính (−6) × (−4) × (−5).', steps: ['Có ba thừa số âm nên tích âm.', 'Nhân độ lớn: 6 × 4 × 5 = 120.'], answer: '−120.' },
            { question: 'Tính hợp lí (−7) × 18 + (−7) × 2.', steps: ['Đặt thừa số chung −7: (−7) × (18 + 2).', '18 + 2 = 20; (−7) × 20 = −140.'], answer: '−140.' }
          ],
          tip: 'Hai dấu âm khi nhân cho dấu dương; điều này không áp dụng cho cộng hai số âm.',
          quiz: { question: '(−3)² bằng bao nhiêu?', options: ['−9', '−6', '6', '9'], answer: 3, explanation: '(−3)² = (−3) × (−3) = 9.' }
        },
        {
          definition: 'Với a, b ∈ ℤ và b ≠ 0, a chia hết cho b khi a = b × q với q ∈ ℤ; b là ước của a. Bội của a có dạng a × k với k ∈ ℤ.',
          id: 'v1-b17', number: 17, title: 'Phép chia hết. Ước và bội của một số nguyên', page: 73, kind: 'lesson',
          intro: 'Trong tập hợp số nguyên, thương chia hết có thể âm hoặc dương. Ước và bội cũng có thêm những giá trị âm đối với các giá trị dương quen thuộc.',
          goals: ['Tính phép chia hết số nguyên với số chia khác 0.', 'Tìm ước và bội nguyên, chú ý số 0 và dấu.'],
          theory: [
            { title: 'Chia hết trong ℤ', text: 'Với a, b ∈ ℤ và b ≠ 0, nếu có q ∈ ℤ sao cho a = b × q thì a chia hết cho b. Thương cùng dấu là dương, khác dấu là âm khi a ≠ 0.' },
            { title: 'Ước của số nguyên', text: 'Một ước b phải khác 0. Với a ≠ 0, tìm các ước dương của độ lớn a, rồi thêm các số đối của chúng. 1 và −1 là ước của mọi số nguyên.' },
            { title: 'Bội của số nguyên', text: 'Các bội của a có dạng a × k với k ∈ ℤ. Nếu a ≠ 0 thì có bội âm, 0, bội dương. Bội duy nhất của 0 là 0; mọi số nguyên khác 0 là ước của 0.' },
            { title: 'Kiểm tra thương', text: 'Nhân thương với số chia để thu lại số bị chia. Không đặt phép chia cho 0, kể cả 0 ÷ 0.' }
          ],
          examples: [
            { question: 'Tính (−84) ÷ 7 và (−84) ÷ (−7).', steps: ['84 ÷ 7 = 12.', 'Hai số khác dấu cho thương −12; hai số cùng dấu cho thương 12.'], answer: '(−84) ÷ 7 = −12; (−84) ÷ (−7) = 12.' },
            { question: 'Liệt kê các ước nguyên của −10 và các bội của 4 trong đoạn từ −9 đến 9.', steps: ['Các ước dương của 10 là 1, 2, 5, 10; thêm các số đối.', 'Các tích 4 × k trong đoạn ứng với k = −2, −1, 0, 1, 2.'], answer: 'Ước của −10: −10, −5, −2, −1, 1, 2, 5, 10. Bội cần tìm: −8, −4, 0, 4, 8.' }
          ],
          tip: '0 là bội của số nguyên khác 0, nhưng không được dùng 0 làm số chia hay làm ước.',
          quiz: { question: 'Số nào không là ước của −12?', options: ['−3', '0', '4', '−6'], answer: 1, explanation: '0 không được làm ước vì phép chia cho 0 không xác định; ba số còn lại đều chia hết −12.' }
        },
        {
          definition: 'Nhân số nguyên phân phối với tổng và hiệu. Với a, b ∈ ℤ, a ≠ 0, phương trình a × x = b có nghiệm nguyên khi và chỉ khi b chia hết cho a.',
          id: 'v1-c3-practice2', number: null, title: 'Luyện tập chung', page: 75, kind: 'review',
          intro: 'Ta kết hợp nhân chia với cộng trừ số nguyên. Hãy xác định dấu trước khi tính độ lớn, rồi kiểm tra lại bằng phép nhân ngược.',
          goals: ['Tính biểu thức số nguyên có nhiều phép toán.', 'Tìm số nguyên trong phương trình nhân hoặc điều kiện chia hết.'],
          theory: [
            { title: 'Thứ tự và dấu', text: 'Ngoặc, lũy thừa, nhân chia, cộng trừ vẫn theo thứ tự đã học. Mỗi tích hoặc thương cần xác định dấu riêng.' },
            { title: 'Phân phối', text: 'Nhân một số với tổng hoặc hiệu bằng cách nhân với từng số hạng. Cách này giúp tạo những tích dễ tính.' },
            { title: 'Tìm thừa số', text: 'Nếu a × x = b và a ≠ 0, muốn có x ∈ ℤ thì b phải chia hết cho a. Khi đó x = b ÷ a.' }
          ],
          examples: [
            { question: 'Tính 45 ÷ (−5) − 3 × (−4).', steps: ['45 ÷ (−5) = −9 và 3 × (−4) = −12.', '−9 − (−12) = −9 + 12 = 3.'], answer: '3.' },
            { question: 'Tìm x ∈ ℤ, biết (−8) × x = 56.', steps: ['56 chia hết cho −8 nên x = 56 ÷ (−8).', 'Hai số khác dấu nên x = −7.', 'Kiểm tra: (−8) × (−7) = 56.'], answer: 'x = −7.' }
          ],
          tip: 'Trong a − b × c, phải nhân b × c trước, rồi mới trừ toàn bộ tích.',
          quiz: { question: '(−24) ÷ (−6) + (−2) × 3 bằng bao nhiêu?', options: ['10', '−10', '2', '−2'], answer: 3, explanation: 'Thương là 4, tích là −6; 4 + (−6) = −2.' }
        },
        {
          definition: 'Số nguyên có thể âm, bằng 0 hoặc dương; hai số đối nhau có tổng 0. Trừ là cộng số đối; chia hết a cho b cần b ≠ 0 và thương nguyên, còn bội của a là a × k với k ∈ ℤ.',
          id: 'v1-c3-review', number: null, title: 'Bài tập cuối chương III', page: 76, kind: 'review',
          intro: 'Số nguyên cho phép tính toán cả tăng và giảm, lãi và lỗ. Bài ôn này kết nối thứ tự, số đối, các phép tính và ước nguyên.',
          goals: ['Hệ thống quy tắc tính toán và so sánh số nguyên.', 'Mô hình hóa tình huống thực tế và giải điều kiện về ước nguyên.'],
          theory: [
            { title: 'Thứ tự và số đối', text: 'Số lớn hơn ở bên phải trên trục số. Hai số đối nhau có tổng bằng 0. Số 0 không phải số âm hay số dương.' },
            { title: 'Bốn phép tính', text: 'Trừ bằng cộng số đối; nhân chia hai số khác 0 cùng dấu được dương, khác dấu được âm. Phép chia hết cần thương nguyên và số chia khác 0.' },
            { title: 'Ước và bội', text: 'Ước của số nguyên khác 0 có cả giá trị dương và âm. Bội có dạng tích với một số nguyên; dùng khoảng giới hạn để lọc kết quả.' }
          ],
          examples: [
            { question: 'Một quỹ đang thiếu 120 000 đồng, biểu diễn bằng −120 000. Quỹ nhận ba khoản, mỗi khoản 50 000 đồng, rồi chi 40 000 đồng. Số dư mới là bao nhiêu?', steps: ['Tiền nhận thêm là 3 × 50 000 = 150 000 đồng.', 'Số dư sau nhận là −120 000 + 150 000 = 30 000 đồng.', 'Sau chi: 30 000 − 40 000 = −10 000 đồng.'], answer: 'Số dư là −10 000 đồng, nghĩa là quỹ còn thiếu 10 000 đồng.' },
            { question: 'Tìm các số nguyên x sao cho 18 chia hết cho x và −5 < x < 5.', steps: ['Các ước nguyên của 18 là −18, −9, −6, −3, −2, −1, 1, 2, 3, 6, 9, 18.', 'Lấy các ước nằm giữa −5 và 5; loại 0 vì không làm số chia.'], answer: 'x ∈ {−3; −2; −1; 1; 2; 3}.' }
          ],
          tip: 'Kết quả âm trong bài toán tiền thường biểu diễn thiếu hoặc nợ, không phải tính toán vô nghĩa.',
          quiz: { question: 'Số đối của kết quả (−4) × 6 là số nào?', options: ['24', '−24', '10', '−10'], answer: 0, explanation: '(−4) × 6 = −24; số đối của −24 là 24.' }
        }
      ]
    },
    {
      id: 'v1-c4',
      title: 'Chương IV. Một số hình phẳng trong thực tiễn',
      lessons: [
        {
          definition: 'Tam giác đều có ba cạnh bằng nhau và ba góc 60°; hình vuông có bốn cạnh bằng nhau và bốn góc vuông. Lục giác đều có sáu cạnh bằng nhau và sáu góc 120°.',
          id: 'v1-b18', number: 18, title: 'Hình tam giác đều. Hình vuông. Hình lục giác đều', page: 77, kind: 'lesson',
          intro: 'Quan sát biển trang trí, ô gạch và mô hình tổ ong, em sẽ gặp những hình có cạnh và góc rất đều đặn. Ta học cách nhận biết bằng đặc điểm, không chỉ bằng dáng nhìn.',
          goals: ['Nhận biết đặc điểm của tam giác đều, hình vuông và lục giác đều.', 'Dùng thước, compa hoặc lưới ô vuông để dựng hình đơn giản.'],
          theory: [
            { title: 'Tam giác đều', text: 'Có ba cạnh bằng nhau và ba góc bằng nhau, mỗi góc 60°. Để dựng từ cạnh AB, vẽ hai cung tròn tâm A, B cùng bán kính AB; giao điểm C tạo tam giác ABC đều.' },
            { title: 'Hình vuông', text: 'Có bốn cạnh bằng nhau, bốn góc vuông. Hai đường chéo bằng nhau, vuông góc và cắt nhau tại trung điểm của mỗi đường.' },
            { title: 'Lục giác đều', text: 'Có sáu cạnh bằng nhau và sáu góc bằng nhau, mỗi góc 120°. Nối tâm với các đỉnh chia hình thành sáu tam giác đều; cạnh bằng bán kính đường tròn đi qua các đỉnh.' },
            { title: 'Dựng và kiểm tra', text: 'Dùng thước đo cạnh, ê ke kiểm tra góc vuông. Với lục giác đều, giữ nguyên độ mở compa bằng bán kính và đánh dấu sáu điểm liên tiếp trên đường tròn rồi nối lại.' }
          ],
          examples: [
            { question: 'Một khung trang trí hình tam giác đều có cạnh 7 cm. Cần bao nhiêu xăng-ti-mét dây để đi một vòng quanh khung?', steps: ['Tam giác đều có ba cạnh cùng dài 7 cm.', 'Tổng độ dài dây là 7 + 7 + 7 = 21 cm.'], answer: 'Cần 21 cm dây, chưa tính phần nối.' },
            { question: 'Dựng lục giác đều trên đường tròn bán kính 4 cm. Mỗi cạnh dài bao nhiêu và tổng độ dài sáu cạnh là bao nhiêu?', steps: ['Dùng compa mở 4 cm để đánh dấu sáu điểm liên tiếp trên đường tròn.', 'Nối các điểm theo thứ tự; mỗi cạnh bằng bán kính 4 cm.', 'Tổng độ dài sáu cạnh là 6 × 4 = 24 cm.'], answer: 'Mỗi cạnh dài 4 cm; tổng sáu cạnh dài 24 cm.' }
          ],
          tip: 'Có sáu cạnh bằng nhau chưa đủ để khẳng định lục giác đều; sáu góc cũng phải bằng nhau.',
          quiz: { question: 'Đặc điểm nào đúng với hình vuông?', options: ['Chỉ có hai cạnh bằng nhau', 'Bốn góc vuông và bốn cạnh bằng nhau', 'Có sáu cạnh bằng nhau', 'Hai đường chéo có độ dài khác nhau'], answer: 1, explanation: 'Hình vuông có bốn cạnh bằng nhau và bốn góc vuông.' },
          diagram: 'triangle'
        },
        {
          definition: 'Hình chữ nhật có bốn góc vuông; hình thoi có bốn cạnh bằng nhau; hình bình hành có hai cặp cạnh đối song song. Hình thang cân có hai đáy song song và hai góc kề mỗi đáy bằng nhau.',
          id: 'v1-b19', number: 19, title: 'Hình chữ nhật. Hình thoi. Hình bình hành. Hình thang cân', page: 83, kind: 'lesson',
          intro: 'Bốn loại tứ giác này có những nét giống nhau nhưng không hoàn toàn giống nhau. Hãy so sánh cạnh, góc và đường chéo để nhận biết chắc chắn.',
          goals: ['Nêu đặc điểm của hình chữ nhật, hình thoi, hình bình hành và hình thang cân.', 'Phân biệt đặc điểm chung và riêng của các tứ giác.'],
          theory: [
            { title: 'Hình chữ nhật', text: 'Có bốn góc vuông; các cạnh đối song song và bằng nhau. Hai đường chéo bằng nhau và cắt nhau tại trung điểm mỗi đường.' },
            { title: 'Hình thoi', text: 'Có bốn cạnh bằng nhau; các cạnh đối song song, các góc đối bằng nhau. Hai đường chéo vuông góc và cắt nhau tại trung điểm mỗi đường; chúng không nhất thiết bằng nhau.' },
            { title: 'Hình bình hành', text: 'Có hai cặp cạnh đối song song. Các cạnh đối bằng nhau, các góc đối bằng nhau; hai đường chéo cắt nhau tại trung điểm mỗi đường. Không nhất thiết có góc vuông.' },
            { title: 'Hình thang cân', text: 'Có hai đáy song song, hai cạnh bên bằng nhau và hai góc kề mỗi đáy bằng nhau. Hai đường chéo bằng nhau. Chiều cao là khoảng cách vuông góc giữa hai đường thẳng chứa đáy, không phải cạnh bên nghiêng.' }
          ],
          examples: [
            { question: 'Hình bình hành ABCD có AB = 9 cm, BC = 5 cm. Tìm CD, DA và tổng độ dài bốn cạnh.', steps: ['Cạnh đối của hình bình hành bằng nhau nên CD = AB = 9 cm, DA = BC = 5 cm.', 'Tổng bốn cạnh là 9 + 5 + 9 + 5 = 28 cm.'], answer: 'CD = 9 cm; DA = 5 cm; tổng độ dài bốn cạnh là 28 cm.' },
            { question: 'Một hình thang cân có hai đáy 12 cm, 6 cm và một cạnh bên 5 cm. Tính tổng độ dài bốn cạnh. Có được dùng 5 cm làm chiều cao ngay không?', steps: ['Hai cạnh bên bằng nhau nên cạnh bên còn lại dài 5 cm.', 'Tổng độ dài là 12 + 6 + 5 + 5 = 28 cm.', 'Cạnh bên chưa được cho là vuông góc với đáy nên không thể lấy ngay làm chiều cao.'], answer: 'Tổng độ dài bốn cạnh là 28 cm; không được tự coi cạnh bên 5 cm là chiều cao.' }
          ],
          tip: 'Đường chéo hình thoi vuông góc nhưng không luôn bằng nhau; đường chéo hình chữ nhật bằng nhau nhưng không luôn vuông góc.',
          quiz: { question: 'Đặc điểm nào luôn đúng với hình thoi?', options: ['Bốn góc đều vuông', 'Hai đường chéo luôn bằng nhau', 'Bốn cạnh bằng nhau', 'Chỉ có một cặp cạnh đối song song'], answer: 2, explanation: 'Hình thoi luôn có bốn cạnh bằng nhau; góc vuông và đường chéo bằng nhau chỉ có ở trường hợp hình vuông.' },
          diagram: 'parallelogram'
        },
        {
          definition: 'Chu vi là tổng độ dài các cạnh; diện tích là số đo phần mặt phẳng hình chiếm. Diện tích bình hành bằng đáy × cao; hình thoi bằng tích hai đường chéo chia 2; hình thang bằng tổng hai đáy × cao chia 2.',
          id: 'v1-b20', number: 20, title: 'Chu vi và diện tích của một số tứ giác đã học', page: 90, kind: 'lesson',
          intro: 'Chu vi đo đường bao quanh, còn diện tích đo phần mặt phẳng bên trong. Chọn đúng công thức và đúng chiều cao là bước quan trọng nhất.',
          goals: ['Tính chu vi và diện tích các tứ giác đã học.', 'Chọn đúng chiều cao, đường chéo và đơn vị trong bài toán thực tế.'],
          theory: [
            { title: 'Hình chữ nhật và hình vuông', text: 'Với hình chữ nhật có chiều dài a, chiều rộng b, chu vi là 2 × (a + b), diện tích là a × b. Hình vuông cạnh a có chu vi 4 × a và diện tích a². Các độ dài dùng cùng đơn vị.' },
            { title: 'Hình bình hành', text: 'Với hai cạnh kề a, b, chu vi là 2 × (a + b). Diện tích dùng đáy a và chiều cao h vuông góc với đáy ấy; không thay h bằng cạnh nghiêng.', formula: 'S = a × h' },
            { title: 'Hình thoi', text: 'Với cạnh a, chu vi là 4 × a. Diện tích bằng một nửa tích hai đường chéo d₁, d₂. Cũng có thể dùng đáy nhân chiều cao tương ứng.', formula: 'S = d₁ × d₂ ÷ 2' },
            { title: 'Hình thang', text: 'Chu vi là tổng bốn cạnh; với hình thang cân, P = a + b + 2 × c, trong đó c là cạnh bên. Diện tích dùng hai đáy song song a, b và chiều cao h vuông góc với cả hai đường thẳng chứa đáy. Chu vi dùng cm, m; diện tích dùng cm², m².', formula: 'S = (a + b) × h ÷ 2' }
          ],
          examples: [
            { question: 'Một tấm bìa hình bình hành có đáy 11 cm, cạnh bên 7 cm và chiều cao ứng với đáy là 6 cm. Tính chu vi và diện tích.', steps: ['Chu vi dùng hai cạnh kề: 2 × (11 + 7) = 36 cm.', 'Diện tích dùng đáy và chiều cao vuông góc: 11 × 6 = 66 cm².'], answer: 'Chu vi 36 cm; diện tích 66 cm².' },
            { question: 'Một mảnh vườn hình thang cân có hai đáy 14 m và 8 m, chiều cao 4 m, mỗi cạnh bên 5 m. Tính chu vi và diện tích.', steps: ['Chu vi là 14 + 8 + 5 + 5 = 32 m.', 'Diện tích là (14 + 8) × 4 ÷ 2 = 22 × 4 ÷ 2 = 44 m².'], answer: 'Chu vi 32 m; diện tích 44 m².' }
          ],
          tip: 'Đừng quên chia 2 trong công thức diện tích hình thang và công thức dùng hai đường chéo hình thoi.',
          quiz: { question: 'Hình thoi có hai đường chéo 10 cm và 6 cm. Diện tích bằng bao nhiêu?', options: ['60 cm²', '30 cm²', '16 cm²', '32 cm²'], answer: 1, explanation: 'S = 10 × 6 ÷ 2 = 30 cm².' },
          diagram: 'trapezoid'
        },
        {
          definition: 'Chu vi đo đường bao, diện tích đo phần mặt phẳng hình chiếm; chiều cao là khoảng cách vuông góc đến đường thẳng chứa đáy. Diện tích các phần không chồng lên nhau có thể cộng lại.',
          id: 'v1-c4-practice1', number: null, title: 'Luyện tập chung', page: 95, kind: 'review',
          intro: 'Bài luyện hình học cần hai việc: nhận đúng hình và chọn đúng số đo. Em có thể phác hình, ghi đơn vị rồi mới thay vào công thức.',
          goals: ['Vận dụng công thức chu vi, diện tích và đổi đơn vị độ dài.', 'Tính diện tích phần ghép hoặc phần còn lại của hình.'],
          theory: [
            { title: 'Chọn dữ kiện', text: 'Chu vi dùng độ dài các cạnh. Diện tích hình bình hành, hình thang dùng chiều cao vuông góc với đáy; diện tích hình thoi có thể dùng hai đường chéo.' },
            { title: 'Cùng đơn vị', text: 'Đổi các độ dài về cùng đơn vị trước khi tính. 1 m = 100 cm nhưng 1 m² = 10 000 cm²; độ dài và diện tích không đổi đơn vị theo cùng hệ số.' },
            { title: 'Ghép và tách', text: 'Diện tích các phần không chồng lên nhau có thể cộng lại. Phần bị cắt nằm hoàn toàn trong hình thì lấy diện tích ban đầu trừ diện tích phần cắt.' }
          ],
          examples: [
            { question: 'Một tấm bảng hình chữ nhật dài 1 m, rộng 60 cm. Tính chu vi và diện tích theo đơn vị cm, cm².', steps: ['Đổi 1 m = 100 cm.', 'Chu vi: 2 × (100 + 60) = 320 cm.', 'Diện tích: 100 × 60 = 6 000 cm².'], answer: 'Chu vi 320 cm; diện tích 6 000 cm².' },
            { question: 'Tấm bìa chữ nhật 18 cm × 12 cm bị cắt bỏ một hình vuông cạnh 4 cm ở góc. Phần bìa còn lại có diện tích bao nhiêu?', steps: ['Diện tích ban đầu là 18 × 12 = 216 cm².', 'Diện tích bị cắt là 4² = 16 cm².', 'Diện tích còn lại là 216 − 16 = 200 cm².'], answer: '200 cm².' }
          ],
          tip: 'Cộng diện tích các phần không chồng nhau được, nhưng cộng chu vi các phần sẽ tính cả cạnh chung ở bên trong.',
          quiz: { question: 'Hình bình hành có đáy 9 cm, chiều cao tương ứng 4 cm, cạnh bên 5 cm. Diện tích là bao nhiêu?', options: ['45 cm²', '28 cm²', '36 cm²', '18 cm²'], answer: 2, explanation: 'Dùng đáy và chiều cao: 9 × 4 = 36 cm², không dùng cạnh bên 5 cm.' },
          diagram: 'rectangle'
        },
        {
          definition: 'Đa giác đều có các cạnh bằng nhau và các góc bằng nhau; hình bình hành có hai cặp cạnh đối song song. Chu vi là tổng các cạnh ngoài; diện tích chữ nhật bằng dài × rộng, bình hành bằng đáy × cao.',
          id: 'v1-c4-review', number: null, title: 'Bài tập cuối chương IV', page: 97, kind: 'review',
          intro: 'Cùng ôn đặc điểm các hình và dùng chúng để tính vật liệu. Em hãy phân biệt phần cần phủ kín với đường cần bao quanh để chọn diện tích hay chu vi.',
          goals: ['Hệ thống đặc điểm của các hình phẳng đã học.', 'Giải bài toán diện tích và chu vi trong thiết kế đơn giản.'],
          theory: [
            { title: 'Các hình đều', text: 'Tam giác đều có ba cạnh và ba góc bằng nhau; hình vuông có bốn cạnh bằng nhau, bốn góc vuông; lục giác đều có sáu cạnh và sáu góc bằng nhau.' },
            { title: 'Các tứ giác', text: 'Hình chữ nhật có bốn góc vuông; hình thoi có bốn cạnh bằng nhau; hình bình hành có hai cặp cạnh đối song song; hình thang cân có hai đáy song song và hai góc kề mỗi đáy bằng nhau.' },
            { title: 'Chu vi và diện tích', text: 'Chu vi là tổng cạnh ngoài. Diện tích: chữ nhật dùng dài × rộng; vuông dùng cạnh²; bình hành dùng đáy × cao; thoi dùng tích hai đường chéo ÷ 2; thang dùng tổng hai đáy × cao ÷ 2.' },
            { title: 'Kiểm tra thực tế', text: 'Độ dài phải cùng đơn vị, chiều cao phải vuông góc với đáy. Nếu tính số miếng phủ, cần kiểm tra chia vừa và cách xếp, không chỉ so sánh diện tích.' }
          ],
          examples: [
            { question: 'Một mảng tường chữ nhật rộng 3 m, cao 2 m được phủ bằng các miếng vuông cạnh 50 cm. Nếu xếp kín theo hàng, không có khe hở, cần bao nhiêu miếng?', steps: ['Đổi 50 cm = 0,5 m.', 'Theo chiều rộng có 3 ÷ 0,5 = 6 miếng; theo chiều cao có 2 ÷ 0,5 = 4 miếng.', 'Cả hai chiều đều chia vừa, nên số miếng là 6 × 4 = 24.'], answer: 'Cần 24 miếng vuông.' },
            { question: 'Một hình thoi có cạnh 5 cm và hai đường chéo 6 cm, 8 cm. Tính chiều dài dây viền và diện tích giấy phủ một mặt.', steps: ['Dây viền bằng chu vi: 4 × 5 = 20 cm.', 'Giấy phủ bằng diện tích: 6 × 8 ÷ 2 = 24 cm².'], answer: 'Cần 20 cm dây viền và 24 cm² giấy phủ, chưa tính hao hụt.' }
          ],
          tip: 'Đừng dùng đơn vị cm² cho chu vi hoặc cm cho diện tích.',
          quiz: { question: 'Lục giác đều có cạnh 3 cm thì chu vi bằng bao nhiêu?', options: ['18 cm', '9 cm', '12 cm', '18 cm²'], answer: 0, explanation: 'Có sáu cạnh bằng nhau nên chu vi là 6 × 3 = 18 cm.' },
          diagram: 'rhombus'
        }
      ]
    },
    {
      id: 'v1-c5',
      title: 'Chương V. Tính đối xứng của hình phẳng trong tự nhiên',
      lessons: [
        {
          definition: 'Trục đối xứng là đường thẳng mà khi phản chiếu toàn bộ hình qua đó, hình trùng với chính nó. Với hai điểm đối xứng khác nhau, trục vuông góc và chia đôi đoạn nối chúng.',
          id: 'v1-b21', number: 21, title: 'Hình có trục đối xứng', page: 98, kind: 'lesson',
          intro: 'Một số hình có thể gấp lại để hai phần chồng khít. Nếp gấp ấy là trục đối xứng, giúp ta nhận ra sự cân bằng trong thiết kế và tự nhiên.',
          goals: ['Nhận biết trục đối xứng bằng gấp hoặc phản chiếu.', 'Xác định số trục đối xứng của một số hình quen thuộc.'],
          theory: [
            { title: 'Trục đối xứng', text: 'Đường thẳng d là trục đối xứng nếu phản chiếu toàn bộ hình qua d cho hình trùng với chính nó. Gấp giấy theo d là một cách kiểm tra với hình cắt trên giấy.' },
            { title: 'Hai điểm đối xứng', text: 'Hai điểm ở hai phía của trục, đoạn nối chúng vuông góc với trục và bị trục chia đôi. Điểm nằm trên trục giữ nguyên vị trí.' },
            { title: 'Số trục của các hình', text: 'Tam giác đều có 3 trục; hình vuông có 4; hình chữ nhật không vuông có 2; hình thoi không vuông có 2 là các đường chéo; lục giác đều có 6; đường tròn có vô số trục qua tâm.' },
            { title: 'Quan sát thực tế', text: 'Hình lá hay cánh bướm có thể gần đối xứng chứ không tuyệt đối. Để kết luận trong toán học, mọi chi tiết của hình phải trùng sau phản chiếu.' }
          ],
          examples: [
            { question: 'Một tấm bìa hình chữ nhật dài 10 cm, rộng 6 cm có những trục đối xứng nào?', steps: ['Đường qua trung điểm hai cạnh dài chia hình thành hai nửa chồng khít.', 'Đường qua trung điểm hai cạnh ngắn cũng vậy.', 'Vì chiều dài khác chiều rộng, hai đường chéo không phải trục đối xứng.'], answer: 'Có 2 trục: hai đường thẳng qua tâm và qua trung điểm các cặp cạnh đối.' },
            { question: 'Một chấm A nằm cách trục gấp d 3 cm. Đặt chấm B đối xứng với A qua d. B cách d bao nhiêu và AB dài bao nhiêu?', steps: ['B nằm phía bên kia d, cùng trên đường vuông góc với d qua A.', 'B cách d bằng A, tức 3 cm.', 'AB gồm hai đoạn 3 cm nên AB = 6 cm.'], answer: 'B cách d 3 cm; AB = 6 cm.' }
          ],
          tip: 'Đường chia hình thành hai phần có diện tích bằng nhau chưa chắc là trục đối xứng; hai phần phải phản chiếu trùng khít.',
          quiz: { question: 'Hình vuông có bao nhiêu trục đối xứng?', options: ['1', '2', '4', '8'], answer: 2, explanation: 'Hai đường chéo và hai đường qua trung điểm các cặp cạnh đối tạo 4 trục.' },
          diagram: 'symmetry'
        },
        {
          definition: 'Tâm đối xứng là điểm mà khi quay toàn bộ hình 180° quanh đó, hình trùng với chính nó. Hai điểm khác nhau đối xứng qua O khi O là trung điểm đoạn nối chúng.',
          id: 'v1-b22', number: 22, title: 'Hình có tâm đối xứng', page: 103, kind: 'lesson',
          intro: 'Có những hình quay nửa vòng vẫn giữ nguyên dáng. Điểm đặt làm tâm quay khi đó là tâm đối xứng của hình.',
          goals: ['Nhận biết tâm đối xứng qua phép quay 180°.', 'Phân biệt đối xứng tâm với đối xứng trục.'],
          theory: [
            { title: 'Tâm đối xứng', text: 'Điểm O là tâm đối xứng nếu quay hình nửa vòng, tức 180°, quanh O thì hình trùng với chính nó.' },
            { title: 'Hai điểm đối xứng qua tâm', text: 'A và B đối xứng qua O khi O là trung điểm của AB. Hai điểm ở hai phía của O trên cùng một đường thẳng và OA = OB. O đối xứng với chính nó.' },
            { title: 'Hình quen thuộc', text: 'Hình bình hành, hình chữ nhật, hình thoi, hình vuông có tâm là giao điểm hai đường chéo. Lục giác đều và đường tròn có tâm đối xứng; tam giác đều không có tâm đối xứng.' },
            { title: 'Không đồng nhất hai loại', text: 'Có trục không đảm bảo có tâm, như tam giác đều. Hình bình hành thông thường không là hình chữ nhật hay hình thoi có tâm nhưng không có trục đối xứng.' }
          ],
          examples: [
            { question: 'Trong hình bình hành ABCD, hai đường chéo cắt nhau tại O. Khi quay nửa vòng quanh O, A và B lần lượt tới đâu?', steps: ['Hai đường chéo cắt nhau tại trung điểm nên O là trung điểm AC và BD.', 'A đối xứng với C qua O; B đối xứng với D qua O.'], answer: 'A tới C, B tới D; O là tâm đối xứng của hình bình hành.' },
            { question: 'Trên trục số, tâm O biểu diễn 2, điểm A biểu diễn −3. Điểm B đối xứng với A qua O biểu diễn số nào?', steps: ['A cách O một đoạn 2 − (−3) = 5 đơn vị về bên trái.', 'B phải cách O 5 đơn vị về bên phải nên biểu diễn 2 + 5.'], answer: 'B biểu diễn số 7.' }
          ],
          tip: 'Tam giác đều quay 120° có thể trùng với chính nó, nhưng đối xứng tâm đòi hỏi quay đúng 180°.',
          quiz: { question: 'Hình nào không có tâm đối xứng?', options: ['Hình chữ nhật', 'Tam giác đều', 'Hình bình hành', 'Hình tròn'], answer: 1, explanation: 'Tam giác đều không trùng với chính nó khi quay 180°; ba hình còn lại có tâm đối xứng.' },
          diagram: 'symmetry'
        },
        {
          definition: 'Đối xứng trục là phản chiếu qua đường thẳng; đối xứng tâm là quay 180° quanh một điểm. Hình đối xứng khi toàn bộ chi tiết trùng với chính chúng sau phép biến đổi tương ứng.',
          id: 'v1-c5-practice1', number: null, title: 'Luyện tập chung', page: 108, kind: 'review',
          intro: 'Ta dùng hai phép thử khác nhau: gấp hoặc phản chiếu để xét trục, quay nửa vòng để xét tâm. Một hình có thể có cả hai, một loại hoặc không có loại nào.',
          goals: ['Phân loại hình theo đối xứng trục và đối xứng tâm.', 'Xác định điểm ảnh đối xứng trong tình huống đơn giản.'],
          theory: [
            { title: 'Thử trục', text: 'Chọn một đường nghi là trục, kiểm tra mọi điểm và chi tiết có phần phản chiếu tương ứng. Đối với hai điểm ngoài trục, trục phải là đường trung trực của đoạn nối chúng.' },
            { title: 'Thử tâm', text: 'Chọn một điểm nghi là tâm, quay 180° và kiểm tra. Điểm ấy phải là trung điểm của mọi cặp điểm tương ứng khác nhau.' },
            { title: 'Chi tiết trang trí', text: 'Hình nền đối xứng chưa đảm bảo cả thiết kế đối xứng. Một chấm màu hoặc chữ lệch có thể phá vỡ đối xứng của toàn bộ hình.' }
          ],
          examples: [
            { question: 'So sánh đối xứng của tam giác đều và hình chữ nhật không vuông, không có trang trí.', steps: ['Tam giác đều có 3 đường qua đỉnh và trung điểm cạnh đối diện làm trục; quay 180° không trùng.', 'Hình chữ nhật không vuông có 2 trục qua trung điểm cạnh đối; giao hai đường chéo là tâm.'], answer: 'Tam giác đều: 3 trục, không có tâm. Hình chữ nhật không vuông: 2 trục và 1 tâm.' },
            { question: 'Trên một đường thẳng, A ở vị trí 1 cm và B ở vị trí 9 cm tính từ cùng mốc. Tìm vị trí tâm O để A và B đối xứng qua O.', steps: ['Tâm O phải là trung điểm của AB.', 'Vị trí O là (1 + 9) ÷ 2 = 5 cm.', 'OA = OB = 4 cm nên điều kiện thỏa mãn.'], answer: 'O ở vị trí 5 cm tính từ mốc.' }
          ],
          tip: 'Cần xét toàn bộ hình, bao gồm chấm màu, chữ và họa tiết, không chỉ đường bao ngoài.',
          quiz: { question: 'Phép thử nào dùng để kiểm tra tâm đối xứng O?', options: ['Gấp theo một đường bất kì', 'Quay 90° quanh O', 'Dịch hình sang phải', 'Quay 180° quanh O'], answer: 3, explanation: 'Đối xứng tâm tương ứng với quay nửa vòng, tức 180°, quanh O.' },
          diagram: 'symmetry'
        },
        {
          definition: 'Trục đối xứng giữ nguyên hình khi phản chiếu, tâm đối xứng giữ nguyên hình khi quay 180°. Có trục không nhất thiết có tâm: tam giác đều có ba trục nhưng không có tâm đối xứng.',
          id: 'v1-c5-review', number: null, title: 'Bài tập cuối chương V', page: 110, kind: 'review',
          intro: 'Kết thúc chương, em thử dùng đối xứng để đọc và tạo mẫu trang trí. Hãy nêu rõ đường hoặc điểm làm đối xứng và cách kiểm tra của mình.',
          goals: ['Hệ thống đối xứng trục và tâm ở các hình đã học.', 'Thiết kế họa tiết đơn giản bảo toàn đối xứng.'],
          theory: [
            { title: 'Hai định nghĩa', text: 'Trục đối xứng là đường phản chiếu làm hình trùng chính nó; tâm đối xứng là điểm quay 180° làm hình trùng chính nó.' },
            { title: 'Bảng ghi nhớ bằng lời', text: 'Hình vuông có 4 trục và tâm; chữ nhật không vuông có 2 trục và tâm; thoi không vuông có 2 trục và tâm; tam giác đều có 3 trục, không có tâm; lục giác đều có 6 trục và tâm.' },
            { title: 'Tạo mẫu', text: 'Để giữ một trục, thêm mỗi chi tiết ngoài trục cùng ảnh phản chiếu của nó. Để giữ tâm, thêm mỗi chi tiết ngoài tâm cùng ảnh qua tâm với cùng màu và kích thước.' }
          ],
          examples: [
            { question: 'Trên hình vuông không có họa tiết, đặt hai chấm giống nhau tại trung điểm cạnh trên và cạnh dưới. Hai đường chéo còn là trục của toàn bộ mẫu không?', steps: ['Phản chiếu qua một đường chéo đưa trung điểm cạnh trên tới trung điểm một cạnh bên.', 'Cạnh bên không có chấm tương ứng nên mẫu không trùng.', 'Hai đường qua trung điểm các cặp cạnh đối vẫn giữ cả hình vuông và hai chấm.'], answer: 'Hai đường chéo không còn là trục; mẫu còn 2 trục qua trung điểm các cặp cạnh đối và vẫn có tâm đối xứng.' },
            { question: 'Muốn mẫu có tâm O, đã đặt một chấm cách O 2 cm về bên phải và 1 cm lên trên. Cần đặt chấm giống hệt ở đâu?', steps: ['Điểm ảnh qua tâm phải nằm phía đối diện và O là trung điểm đoạn nối hai chấm.', 'Đổi cả hướng ngang lẫn hướng dọc, giữ nguyên khoảng cách.'], answer: 'Đặt chấm cách O 2 cm về bên trái và 1 cm xuống dưới.' }
          ],
          tip: 'Đối xứng tâm đổi cả hai hướng ngang, dọc; chỉ đổi một hướng thường là phản chiếu qua một trục.',
          quiz: { question: 'Một lục giác đều không trang trí có bao nhiêu trục đối xứng và có tâm không?', options: ['3 trục, không có tâm', '6 trục, có tâm', '6 trục, không có tâm', '2 trục, có tâm'], answer: 1, explanation: 'Có 3 trục qua các cặp đỉnh đối diện, 3 trục qua trung điểm các cặp cạnh đối diện, và tâm ở giữa hình.' },
          diagram: 'symmetry'
        }
      ]
    },
    {
      id: 'v1-experience',
      title: 'Thực hành và trải nghiệm',
      lessons: [
        {
          definition: 'Họa tiết đối xứng có các chi tiết tương ứng trùng nhau khi phản chiếu qua trục. Tỉ số diện tích vùng cần phủ với diện tích một miếng chỉ cho mức tối thiểu về số miếng, chưa bảo đảm xếp vừa.',
          id: 'v1-activity1', number: null, title: 'Tấm thiệp và phòng học của em', page: 111, kind: 'activity',
          intro: 'Em có thể dùng hình học để làm một tấm thiệp cân đối và lập kế hoạch cho phòng học. Hãy đo, phác thảo, tính toán rồi kiểm tra trước khi cắt hoặc mua vật liệu.',
          goals: ['Thiết kế thiệp có họa tiết đối xứng bằng thao tác đo và gấp.', 'Ước tính diện tích và số vật liệu cho phòng học từ số đo thực tế.'],
          theory: [
            { title: 'Làm thiệp', text: 'Chọn bìa hình chữ nhật, gấp theo đường qua trung điểm hai cạnh đối để hai nửa bằng nhau. Họa tiết muốn đối xứng cần có cùng màu, kích thước và vị trí phản chiếu. Dùng kéo phù hợp và nhờ người lớn hỗ trợ khi cần.' },
            { title: 'Đo phòng học', text: 'Đo chiều dài, rộng theo cùng đơn vị, ghi rõ vùng cần phủ hoặc trang trí. Phác sơ đồ để tránh tính cả những phần không cần dùng vật liệu.' },
            { title: 'Vật liệu và hao hụt', text: 'Số miếng phủ tối thiểu theo diện tích là diện tích vùng chia diện tích một miếng, làm tròn lên nếu không nguyên. Vẫn phải kiểm tra cách xếp, cắt, khe hở và dự phòng hao hụt; một phép chia diện tích chưa đủ bảo đảm lát được.' }
          ],
          examples: [
            { question: 'Bìa chữ nhật 24 cm × 16 cm được gấp để chiều 24 cm chia đôi. Kích thước một mặt thiệp sau gấp là bao nhiêu? Diện tích một mặt là bao nhiêu?', steps: ['Chiều bị chia đôi còn 24 ÷ 2 = 12 cm; chiều kia giữ 16 cm.', 'Diện tích một mặt là 12 × 16 = 192 cm².'], answer: 'Một mặt thiệp có kích thước 12 cm × 16 cm, diện tích 192 cm².' },
            { question: 'Sàn phòng chữ nhật 6 m × 4 m được lát bằng gạch vuông cạnh 50 cm, bỏ qua khe gạch. Cần bao nhiêu viên nếu lát kín theo hàng? Mua thêm 8 viên thì tổng bao nhiêu?', steps: ['50 cm = 0,5 m; theo hai chiều có 6 ÷ 0,5 = 12 và 4 ÷ 0,5 = 8 viên.', 'Số viên lát kín là 12 × 8 = 96, không phải cắt trong mô hình này.', 'Thêm 8 viên dự phòng: 96 + 8 = 104.'], answer: 'Lát kín cần 96 viên; mua cả dự phòng là 104 viên.' }
          ],
          tip: 'Đo bằng cm rồi tính với m mà chưa đổi đơn vị sẽ làm sai lượng vật liệu.',
          quiz: { question: 'Bìa 20 cm × 14 cm gấp để chiều 20 cm chia đôi. Diện tích một mặt sau gấp là bao nhiêu?', options: ['280 cm²', '70 cm²', '140 cm²', '34 cm²'], answer: 2, explanation: 'Một mặt là 10 cm × 14 cm nên diện tích bằng 140 cm².' },
          diagram: 'rectangle'
        },
        {
          definition: 'Tam giác đều có ba cạnh bằng nhau; hình vuông có bốn cạnh bằng nhau và bốn góc vuông. Dựng hình bằng các quan hệ bằng nhau và vuông góc giữ đúng tính chất, không chỉ dựa vào hình nhìn thấy.',
          id: 'v1-activity2', number: null, title: 'Vẽ hình đơn giản với phần mềm GeoGebra', page: 113, kind: 'activity',
          intro: 'Em có thể học cách dựng hình ngay trên giấy, rồi thử lại bằng GeoGebra nếu máy đã có ứng dụng. Nội dung này dùng được khi không có mạng và không yêu cầu mở liên kết ngoài.',
          goals: ['Mô tả các bước dựng tam giác đều và hình vuông bằng quan hệ hình học.', 'Dùng công cụ hoặc lệnh GeoGebra tùy chọn để kiểm tra hình dựng.'],
          theory: [
            { title: 'Dựng trước trên giấy', text: 'Chọn đoạn AB. Tam giác đều: vẽ hai đường tròn tâm A, B cùng bán kính AB, chọn một giao điểm C rồi nối các cạnh. Hình vuông: dựng hai đường vuông góc với AB tại A, B; lấy hai điểm cùng phía, cách A, B một đoạn bằng AB rồi nối lại.' },
            { title: 'Thao tác phần mềm tùy chọn', text: 'Nếu đã cài GeoGebra, tạo hai điểm A, B bằng công cụ Điểm, chọn Đa giác đều, chọn A rồi B, nhập số đỉnh 3 hoặc 4. Có thể đo cạnh và góc, kéo một điểm để kiểm tra quan hệ còn được giữ. Không cần phần mềm để làm ví dụ trên giấy.' },
            { title: 'Lệnh tùy chọn', text: 'Trong bản GeoGebra hỗ trợ tên lệnh tiếng Anh, nhập A = (0, 0), B = (4, 0), rồi Polygon(A, B, 3) để dựng tam giác đều; dùng Polygon(A, B, 4) để dựng hình vuông. Đây là lệnh cho ứng dụng bên ngoài, không phải JavaScript của trang học.' },
            { title: 'Quan hệ thay vì hình giống', text: 'Một hình nhìn gần vuông chưa chắc có bốn góc vuông. Dựng bằng vuông góc, khoảng cách bằng nhau hoặc Đa giác đều sẽ giữ tính chất khi kéo điểm. Số đo hiển thị có thể được làm tròn.' }
          ],
          examples: [
            { question: 'Dựng tam giác đều từ đoạn AB dài 5 cm trên giấy và dự đoán chu vi. Có thể kiểm tra bằng GeoGebra như thế nào?', steps: ['Vẽ hai cung tâm A và B cùng bán kính 5 cm; chọn giao điểm C, nối AC, BC.', 'AB = AC = BC = 5 cm nên chu vi là 3 × 5 = 15 cm.', 'Tùy chọn trong GeoGebra: tạo A = (0, 0), B = (5, 0), nhập Polygon(A, B, 3), rồi đo ba cạnh. Một đơn vị tọa độ được quy ước là 1 cm trong mô hình.'], answer: 'Dựng được tam giác đều cạnh 5 cm; chu vi 15 cm. Kiểm tra phần mềm là tùy chọn.' },
            { question: 'Dựng hình vuông có cạnh AB dài 4 cm, rồi tính diện tích trước khi kiểm tra bằng phần mềm.', steps: ['Dựng đường vuông góc với AB tại A và B, đặt AD = BC = 4 cm cùng phía AB; nối C với D.', 'Bốn cạnh dài 4 cm và các góc vuông tạo hình vuông ABCD.', 'Diện tích bằng 4² = 16 cm². Tùy chọn nhập A = (0, 0), B = (4, 0), Polygon(A, B, 4) trong GeoGebra và đo diện tích theo đơn vị mô hình.'], answer: 'Hình vuông có diện tích 16 cm²; các bước trên giấy không cần mạng hay ứng dụng.' }
          ],
          tip: 'Chỉ kéo điểm cho “trông giống” hình vuông không bảo đảm đúng; hãy dùng quan hệ dựng hoặc công cụ Đa giác đều.',
          quiz: { question: 'Với A, B là hai điểm khác nhau, lệnh GeoGebra Polygon(A, B, 4) dựng hình gì?', options: ['Tam giác đều', 'Hình vuông', 'Lục giác đều', 'Một đoạn thẳng'], answer: 1, explanation: 'Lệnh Đa giác đều với 4 đỉnh tạo hình vuông có AB là một cạnh.' },
          diagram: 'square'
        },
        {
          definition: 'Với a, b ∈ ℕ và b > 0, phép chia có dư thỏa a = b × q + r, q, r ∈ ℕ và 0 ≤ r < b. Số dư không phải phần thập phân của thương; phép chia cho 0 không xác định.',
          id: 'v1-activity3', number: null, title: 'Sử dụng máy tính cầm tay', page: 119, kind: 'activity',
          intro: 'Máy tính cầm tay giúp kiểm tra những phép tính dài, nhưng em vẫn cần hiểu biểu thức và ước lượng trước. Ta dùng phím tính toán, không cần chương trình hay bộ thực thi biểu thức.',
          goals: ['Nhập phép tính có ngoặc, lũy thừa và số âm bằng phím phù hợp.', 'Ước lượng, kiểm tra kết quả và hiểu giới hạn của máy tính.'],
          theory: [
            { title: 'Nhận biết phím', text: 'Phím AC thường xóa toàn bộ phép nhập; DEL thường xóa một kí tự. Phím đổi dấu hoặc (−) nhập số âm khác với phím trừ. Tên và cách dùng có thể khác theo máy, hãy xem hướng dẫn của máy đang có.' },
            { title: 'Nhập đúng biểu thức', text: 'Với máy khoa học hỗ trợ thứ tự phép tính, nhập ngoặc đúng như biểu thức, dùng x² hoặc phím lũy thừa khi phù hợp. Máy đơn giản có thể tính lần lượt khi bấm, nên cần tính từng phần riêng. Không nhập mã JavaScript và không dùng eval.' },
            { title: 'Kiểm tra kết quả', text: 'Ước lượng trước, xem lại dấu, ngoặc, dấu thập phân và đơn vị. Kiểm tra phép chia bằng phép nhân ngược. Không chia cho 0; thông báo lỗi cần được giải thích, không xem là số 0.' },
            { title: 'Chia có dư', text: 'Nếu máy không có chức năng chia có dư, tìm thương nguyên không âm q của a ÷ b với a ∈ ℕ, b > 0, rồi tính r = a − b × q. Kiểm tra 0 ≤ r < b, không coi phần thập phân của thương là số dư.' }
          ],
          examples: [
            { question: 'Tính và kiểm tra 125 × (36 + 4) bằng máy tính cầm tay.', steps: ['Ước lượng: 36 + 4 = 40 nên kết quả gần 100 × 40 = 4 000 và lớn hơn 4 000.', 'Máy khoa học: nhập 125 × (36 + 4) rồi bấm =. Máy đơn giản: tính 36 + 4 trước, rồi lấy 40 × 125.', 'Kiểm tra nhẩm: 125 × 4 × 10 = 500 × 10 = 5 000.'], answer: '5 000.' },
            { question: 'Dùng máy để kiểm tra thương và số dư của 238 chia cho 9.', steps: ['9 × 26 = 234 và 9 × 27 = 243 > 238 nên thương nguyên là 26.', 'Nhập 238 − 9 × 26 trên máy khoa học, hoặc tính tích 9 × 26 trước rồi lấy 238 trừ tích ấy.', 'Số dư là 4; kiểm tra 238 = 9 × 26 + 4 và 4 < 9.'], answer: 'Thương 26, dư 4; phần thập phân của 238 ÷ 9 không phải số dư.' }
          ],
          tip: 'Máy không tự biết em muốn tính gì; ngoặc sai hoặc dùng nhầm phím âm và phím trừ sẽ cho kết quả sai.',
          quiz: { question: 'Khi chia 157 cho 12, thương nguyên là 13. Phải tính số dư bằng phép nào?', options: ['157 − 13', '157 − 12 × 13', '157 ÷ 13', '12 − 13'], answer: 1, explanation: 'Số dư r = a − b × q = 157 − 12 × 13 = 1, nhỏ hơn 12.' }
        }
      ]
    }
  ]
};
