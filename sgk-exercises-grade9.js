(function () {
  'use strict';

  // Chỉ Tập 2: các câu hỏi chuyển thể từ bài tập SGK, trang là số in trên sách.
  const bank = {
    'g9-v2-b18': {
      multipleChoice: [
        {
          question: 'Hình lăng trụ đứng có đáy vuông cạnh a cm, chiều cao 10 cm. Công thức thể tích V (cm³) theo a là gì?',
          options: ['V = 10a', 'V = 100a²', 'V = 10a²', 'V = a³'],
          answer: 2,
          explanation: 'Diện tích đáy là a² cm²; V = diện tích đáy × chiều cao = 10a² cm³.',
          source: { exercise: '6.2a', page: 8 }
        },
        {
          question: 'Hình lập phương có diện tích toàn phần 54 cm². Cạnh của hình lập phương dài bao nhiêu?',
          options: ['9 cm', '3 cm', '√54 cm', '6 cm'],
          answer: 1,
          explanation: 'S = 6a² = 54 nên a² = 9. Vì a > 0, a = 3 cm.',
          source: { exercise: '6.3b', page: 8 }
        },
        {
          question: 'Parabol y = ax² trong bài 6.5 đi qua điểm (2; 2). Hệ số a bằng bao nhiêu?',
          options: ['2', '−0,5', '4', '0,5'],
          answer: 3,
          explanation: 'Thay x = 2, y = 2: 2 = 4a, suy ra a = 0,5.',
          source: { exercise: '6.5a', page: 8 }
        }
      ],
      trueFalse: [
        {
          statement: 'Với lăng trụ đứng đáy vuông cạnh a, cao 10 cm, khi cạnh đáy tăng gấp đôi và chiều cao không đổi thì thể tích tăng gấp bốn.',
          answer: true,
          explanation: 'V(a) = 10a²; V(2a) = 10(2a)² = 4V(a).',
          source: { exercise: '6.2b', page: 8 }
        },
        {
          statement: 'Diện tích toàn phần của hình lập phương cạnh a cm là S = 4a² cm².',
          answer: false,
          explanation: 'Hình lập phương có sáu mặt vuông diện tích a²; diện tích toàn phần là 6a², không phải diện tích xung quanh 4a².',
          source: { exercise: '6.3a', page: 8 }
        }
      ],
      shortAnswer: [
        {
          question: 'Cho y = 0,25x². Điền giá trị y ứng với x = −3.',
          accepted: ['2,25', '2.25', '9/4'],
          explanation: 'y = 0,25 × (−3)² = 0,25 × 9 = 2,25.',
          source: { exercise: '6.1', page: 8 }
        },
        {
          question: 'Cho y = 0,25x². Điền giá trị y ứng với x = −2.',
          accepted: ['1'],
          explanation: 'y = 0,25 × 4 = 1.',
          source: { exercise: '6.1', page: 8 }
        },
        {
          question: 'Lăng trụ đứng có đáy vuông cạnh a cm, chiều cao 10 cm. Khi a = 2 cm, thể tích bằng bao nhiêu cm³?',
          accepted: ['40', '40 cm³', '40 cm3'],
          explanation: 'V = 10a² = 10 × 2² = 40 cm³.',
          source: { exercise: '6.2a', page: 8 }
        },
        {
          question: 'Parabol y = ax² đi qua (2; 2). Tính tung độ của điểm trên parabol có hoành độ −2.',
          accepted: ['2'],
          explanation: 'Từ 2 = 4a có a = 1/2. Khi x = −2, y = (1/2) × 4 = 2.',
          source: { exercise: '6.5b', page: 8 }
        },
        {
          question: 'Parabol y = ax² đi qua (2; 2). Trong hai điểm trên parabol có tung độ 8, điểm có hoành độ dương có hoành độ bao nhiêu?',
          accepted: ['4'],
          explanation: 'a = 1/2; (1/2)x² = 8 nên x² = 16, x = ±4. Hoành độ dương là 4.',
          source: { exercise: '6.5c', page: 8 }
        }
      ]
    },
    'g9-v2-b19': {
      multipleChoice: [
        {
          question: 'Biệt thức Δ của phương trình 11x² + 13x − 1 = 0 bằng bao nhiêu?',
          options: ['125', '169', '213', '180'],
          answer: 2,
          explanation: 'a = 11, b = 13, c = −1; Δ = 13² − 4 × 11 × (−1) = 213.',
          source: { exercise: '6.10a', page: 16 }
        },
        {
          question: 'Phương trình 9x² + 42x + 49 = 0 có bao nhiêu nghiệm thực phân biệt?',
          options: ['Hai', 'Không có', 'Vô số', 'Một'],
          answer: 3,
          explanation: 'Δ = 42² − 4 × 9 × 49 = 0; phương trình có một nghiệm kép x = −42/18 = −7/3.',
          source: { exercise: '6.10b', page: 16 }
        }
      ],
      trueFalse: [
        {
          statement: 'Phương trình 4x² + 28x + 49 = 0 có nghiệm kép x = −7/2.',
          answer: true,
          explanation: '4x² + 28x + 49 = (2x + 7)². Vì vậy 2x + 7 = 0, x = −7/2.',
          source: { exercise: '6.11b', page: 17 }
        },
        {
          statement: 'Vật được phóng từ mặt đất với h = 19,6t − 4,9t² (m), t tính bằng giây, rơi trở lại mặt đất sau 2 giây.',
          answer: false,
          explanation: 'h = 0 cho 4,9t(4 − t) = 0. t = 0 là lúc phóng, t = 4 là lúc trở lại; tại t = 2, h = 19,6 m.',
          source: { exercise: '6.13', page: 17 }
        }
      ],
      shortAnswer: [
        {
          question: 'Độ cao của vật phóng từ mặt đất là h = 19,6t − 4,9t² (m), t tính bằng giây. Sau bao nhiêu giây vật rơi trở lại mặt đất?',
          accepted: ['4', '4 giây', '4 s'],
          explanation: 'Giải h = 0: 4,9t(4 − t) = 0. Loại t = 0 là thời điểm xuất phát; thời gian cần tìm là 4 giây.',
          source: { exercise: '6.13', page: 17 }
        },
        {
          question: 'Mảnh vườn chữ nhật có chiều rộng nhỏ hơn chiều dài 6 m, diện tích 280 m². Tính chiều rộng (m).',
          accepted: ['14', '14 m'],
          explanation: 'Gọi chiều rộng x > 0. x(x + 6) = 280 ⇔ (x − 14)(x + 20) = 0. Loại −20, được chiều rộng 14 m.',
          source: { exercise: '6.15', page: 17 }
        },
        {
          question: 'Mảnh vườn chữ nhật có chiều rộng nhỏ hơn chiều dài 6 m, diện tích 280 m². Tính chiều dài (m).',
          accepted: ['20', '20 m'],
          explanation: 'Chiều rộng x > 0 thỏa x² + 6x − 280 = 0, nên x = 14. Chiều dài là 14 + 6 = 20 m.',
          source: { exercise: '6.15', page: 17 }
        }
      ]
    },
    'g9-v2-b20': {
      multipleChoice: [
        {
          question: 'Không giải phương trình x² − 12x + 8 = 0, hãy tìm tổng hai nghiệm.',
          options: ['12', '−12', '8', '−8'],
          answer: 0,
          explanation: 'Δ = 144 − 32 = 112 > 0. Theo Viète, tổng hai nghiệm là −b/a = 12.',
          source: { exercise: '6.23a', page: 24 }
        },
        {
          question: 'Hai nghiệm của phương trình 2x² − 9x + 7 = 0 là cặp nào?',
          options: ['−1 và −7/2', '1 và 7/2', '2 và 7', '1 và 7'],
          answer: 1,
          explanation: 'a + b + c = 2 − 9 + 7 = 0 nên một nghiệm là 1. Tích hai nghiệm là 7/2, nên nghiệm còn lại là 7/2.',
          source: { exercise: '6.24a', page: 24 }
        }
      ],
      trueFalse: [
        {
          statement: 'Phương trình x² − x + 3 = 0 không có nghiệm thực nên không thể dùng Viète để gán tổng, tích cho hai nghiệm thực của nó.',
          answer: true,
          explanation: 'Δ = (−1)² − 4 × 1 × 3 = −11 < 0; không tồn tại hai nghiệm thực.',
          source: { exercise: '6.23d', page: 24 }
        },
        {
          statement: 'Tích hai nghiệm của 2x² + 11x − 5 = 0 bằng 5/2.',
          answer: false,
          explanation: 'Δ = 121 + 40 = 161 > 0. Theo Viète, tích là c/a = −5/2, không phải 5/2.',
          source: { exercise: '6.23b', page: 24 }
        }
      ],
      shortAnswer: [
        {
          question: 'Hai số u, v có u + v = 20 và uv = 99. Số nhỏ hơn bằng bao nhiêu?',
          accepted: ['9'],
          explanation: 'Hai số là nghiệm của t² − 20t + 99 = (t − 9)(t − 11) = 0. Chúng là 9 và 11; số nhỏ hơn là 9.',
          source: { exercise: '6.25a', page: 24 }
        },
        {
          question: 'Bể bơi chữ nhật có diện tích 300 m² và chu vi 74 m. Tính chiều rộng (cạnh ngắn hơn), đơn vị m.',
          accepted: ['12', '12 m'],
          explanation: 'Hai cạnh có tổng 37 và tích 300, là nghiệm của t² − 37t + 300 = (t − 12)(t − 25) = 0. Chiều rộng 12 m, chiều dài 25 m.',
          source: { exercise: '6.27', page: 24 }
        },
        {
          question: 'Phương trình 7x² − 15x + 2 = 0 có một nghiệm x₁ = 2. Tìm nghiệm còn lại.',
          accepted: ['1/7'],
          explanation: 'Theo Viète, x₁x₂ = 2/7. Do x₁ = 2, x₂ = (2/7)/2 = 1/7.',
          source: { exercise: '6.24c', page: 24 }
        },
        {
          question: 'Bể bơi chữ nhật có diện tích 300 m² và chu vi 74 m. Tính chiều dài (cạnh dài hơn), đơn vị m.',
          accepted: ['25', '25 m'],
          explanation: 'Hai cạnh thỏa u + v = 37, uv = 300 nên là 12 m và 25 m. Cạnh dài hơn là 25 m.',
          source: { exercise: '6.27', page: 24 }
        }
      ]
    },
    'g9-v2-b21': {
      multipleChoice: [
        {
          question: 'Mảnh đất chữ nhật có diện tích 360 m². Tăng chiều rộng 3 m và giảm chiều dài 4 m thì diện tích không đổi. Chiều rộng ban đầu bằng bao nhiêu?',
          options: ['18 m', '12 m', '24 m', '15 m'],
          answer: 3,
          explanation: 'Gọi rộng x > 0, dài y > 4. xy = 360 và (x + 3)(y − 4) = 360 cho 3y − 4x = 12. Thay y = (4x + 12)/3: x² + 3x − 270 = (x − 15)(x + 18) = 0. Lấy x = 15 m.',
          source: { exercise: '6.28', page: 27 }
        },
        {
          question: 'Dân số tăng từ 1 200 000 lên 1 452 000 người sau hai năm. Nếu mỗi năm cùng tăng một tỉ lệ, tỉ lệ tăng hằng năm là bao nhiêu?',
          options: ['10%', '21%', '10,5%', '12%'],
          answer: 0,
          explanation: 'Gọi tỉ lệ tăng là r ≥ 0. (1 + r)² = 1 452 000/1 200 000 = 1,21. Vì 1 + r > 0, 1 + r = 1,1, r = 0,1 = 10%.',
          source: { exercise: '6.29', page: 27 }
        }
      ],
      trueFalse: [
        {
          statement: 'Dân số từ 1 200 000 lên 1 452 000 người sau hai năm tăng cùng tỉ lệ mỗi năm: hệ số nhân dân số của mỗi năm là 1,1.',
          answer: true,
          explanation: 'Hệ số hai năm là 1,21; hệ số mỗi năm dương nên bằng √1,21 = 1,1.',
          source: { exercise: '6.29', page: 27 }
        },
        {
          statement: 'Ô tô khách đi Hà Nội – Hải Phòng dài 120 km; ô tô con xuất phát sau 30 phút, nhanh hơn 20 km/h và đến cùng lúc. Vận tốc hai xe lần lượt là 40 km/h và 60 km/h.',
          answer: false,
          explanation: 'Với 40 và 60, thời gian chạy là 3 giờ và 2 giờ, lệch 1 giờ chứ không phải 0,5 giờ. Giải 120/x − 120/(x + 20) = 0,5, x > 0, được x = 60; ô tô con 80 km/h.',
          source: { exercise: '6.32', page: 27 }
        }
      ],
      shortAnswer: [
        {
          question: 'Mảnh đất chữ nhật diện tích 360 m², tăng chiều rộng 3 m và giảm chiều dài 4 m thì diện tích không đổi. Tính chiều dài ban đầu (m).',
          accepted: ['24', '24 m'],
          explanation: 'Gọi rộng x, dài y: xy = 360, 3y − 4x = 12. Suy ra (x − 15)(x + 18) = 0. Loại x = −18, lấy x = 15 và y = 360/15 = 24 m. Kiểm tra 18 × 20 = 360.',
          source: { exercise: '6.28', page: 27 }
        },
        {
          question: 'Ô tô khách đi Hà Nội – Hải Phòng dài 120 km. Ô tô con xuất phát sau 30 phút, nhanh hơn 20 km/h và đến cùng lúc. Tính vận tốc ô tô khách (km/h).',
          accepted: ['60', '60 km/h'],
          explanation: 'Gọi vận tốc khách x > 0. 120/x − 120/(x + 20) = 1/2 ⇔ x² + 20x − 4800 = (x − 60)(x + 80) = 0. Loại −80, lấy 60 km/h. Thời gian: 2 giờ và 1,5 giờ.',
          source: { exercise: '6.32', page: 27 }
        },
        {
          question: 'Ô tô khách đi Hà Nội – Hải Phòng dài 120 km. Ô tô con xuất phát sau 30 phút, nhanh hơn 20 km/h và đến cùng lúc. Tính vận tốc ô tô con (km/h).',
          accepted: ['80', '80 km/h'],
          explanation: 'Vận tốc khách x > 0 thỏa 120/x − 120/(x + 20) = 0,5, suy ra x = 60. Vận tốc con là 60 + 20 = 80 km/h.',
          source: { exercise: '6.32', page: 27 }
        }
      ]
    },
    'g9-v2-b22': {
      multipleChoice: [
        {
          question: 'Khảo sát ý thức giữ vệ sinh công cộng thu được: Tốt, Trung bình, Tốt, Trung bình, Khá, Tốt, Khá, Tốt, Tốt, Khá, Trung bình, Kém, Khá, Tốt, Khá, Tốt, Trung bình, Khá, Tốt, Tốt, Tốt, Khá, Kém, Trung bình, Tốt, Khá, Tốt, Khá, Tốt, Khá, Khá. Mức nào chiếm ưu thế nhất?',
          options: ['Khá', 'Tốt', 'Trung bình', 'Kém'],
          answer: 1,
          explanation: 'Đếm được Tốt: 13, Khá: 11, Trung bình: 5, Kém: 2. Tốt có tần số lớn nhất (13).',
          source: { exercise: '7.1b', page: 36 }
        },
        {
          question: 'Khảo sát có dãy kết quả: Tốt, Trung bình, Tốt, Trung bình, Khá, Tốt, Khá, Tốt, Tốt, Khá, Trung bình, Kém, Khá, Tốt, Khá, Tốt, Trung bình, Khá, Tốt, Tốt, Tốt, Khá, Kém, Trung bình, Tốt, Khá, Tốt, Khá, Tốt, Khá, Khá. Tần số mức Khá là bao nhiêu?',
          options: ['13', '5', '11', '2'],
          answer: 2,
          explanation: 'Đánh dấu từng lần xuất hiện của Khá trong dãy được 11 lần; tổng tần số là 13 + 11 + 5 + 2 = 31.',
          source: { exercise: '7.1a', page: 36 }
        }
      ],
      trueFalse: [
        {
          statement: 'Dãy khảo sát: Tốt, Trung bình, Tốt, Trung bình, Khá, Tốt, Khá, Tốt, Tốt, Khá, Trung bình, Kém, Khá, Tốt, Khá, Tốt, Trung bình, Khá, Tốt, Tốt, Tốt, Khá, Kém, Trung bình, Tốt, Khá, Tốt, Khá, Tốt, Khá, Khá. Tổng tần số của bảng lập từ dãy này là 31.',
          answer: true,
          explanation: 'Dãy có 31 kết quả; các tần số 13, 11, 5, 2 có tổng 31.',
          source: { exercise: '7.1a', page: 36 }
        },
        {
          statement: 'Dãy khảo sát: Tốt, Trung bình, Tốt, Trung bình, Khá, Tốt, Khá, Tốt, Tốt, Khá, Trung bình, Kém, Khá, Tốt, Khá, Tốt, Trung bình, Khá, Tốt, Tốt, Tốt, Khá, Kém, Trung bình, Tốt, Khá, Tốt, Khá, Tốt, Khá, Khá. Mức Kém có tần số 5.',
          answer: false,
          explanation: 'Kém xuất hiện hai lần, ở vị trí 12 và 23; tần số 5 thuộc mức Trung bình.',
          source: { exercise: '7.1a', page: 36 }
        }
      ],
      shortAnswer: [
        {
          question: 'Dãy khảo sát: Tốt, Trung bình, Tốt, Trung bình, Khá, Tốt, Khá, Tốt, Tốt, Khá, Trung bình, Kém, Khá, Tốt, Khá, Tốt, Trung bình, Khá, Tốt, Tốt, Tốt, Khá, Kém, Trung bình, Tốt, Khá, Tốt, Khá, Tốt, Khá, Khá. Tính tần số mức Tốt.',
          accepted: ['13'],
          explanation: 'Tốt xuất hiện ở vị trí 1, 3, 6, 8, 9, 14, 16, 19, 20, 21, 25, 27, 29: tổng cộng 13 lần.',
          source: { exercise: '7.1a', page: 36 }
        },
        {
          question: 'Dãy khảo sát: Tốt, Trung bình, Tốt, Trung bình, Khá, Tốt, Khá, Tốt, Tốt, Khá, Trung bình, Kém, Khá, Tốt, Khá, Tốt, Trung bình, Khá, Tốt, Tốt, Tốt, Khá, Kém, Trung bình, Tốt, Khá, Tốt, Khá, Tốt, Khá, Khá. Tính tần số mức Trung bình.',
          accepted: ['5'],
          explanation: 'Trung bình xuất hiện ở vị trí 2, 4, 11, 17, 24, tức 5 lần.',
          source: { exercise: '7.1a', page: 36 }
        }
      ]
    },
    'g9-v2-b23': {
      multipleChoice: [
        {
          question: 'Lớp 9A có 40 bạn: 20 bạn mặc áo cỡ M, 13 bạn cỡ S, 7 bạn cỡ L. Tần số tương đối của cỡ M là bao nhiêu?',
          options: ['20%', '32,5%', '50%', '17,5%'],
          answer: 2,
          explanation: 'Tần số tương đối cỡ M = 20/40 × 100% = 50%.',
          source: { exercise: '7.6', page: 42 }
        },
        {
          question: 'Quay bìa 150 lần, các màu xanh, đỏ, tím, vàng xuất hiện lần lượt 60, 30, 40, 20 lần. Ước lượng xác suất mũi tên chỉ màu xanh.',
          options: ['2/5', '1/5', '4/15', '2/15'],
          answer: 0,
          explanation: 'Dùng tần số tương đối: 60/150 = 2/5 = 0,4.',
          source: { exercise: '7.8b', page: 42 }
        }
      ],
      trueFalse: [
        {
          statement: 'Lớp 9A có 40 bạn: 20 bạn mặc áo M, 13 bạn S, 7 bạn L. Tần số tương đối của cỡ S là 32,5%.',
          answer: true,
          explanation: '13/40 × 100% = 32,5%.',
          source: { exercise: '7.6', page: 42 }
        },
        {
          statement: 'Bảng mức tăng trưởng GDP năm 2022: nông, lâm nghiệp và thủy sản 3,36%; công nghiệp và xây dựng 7,78%; dịch vụ 9,99% là bảng tần số tương đối.',
          answer: false,
          explanation: 'Đây là các tỉ lệ tăng trưởng riêng của từng khu vực, không phải tỉ lệ phân bố các quan sát. Tổng 3,36 + 7,78 + 9,99 = 21,13%, không phải 100%.',
          source: { exercise: '7.10a', page: 42 }
        }
      ],
      shortAnswer: [
        {
          question: 'Lớp 9A có 40 bạn: 20 bạn áo M, 13 bạn áo S, 7 bạn áo L. Tần số tương đối cỡ L bằng bao nhiêu phần trăm? Nhập số, không cần dấu %.',
          accepted: ['17,5', '17.5', '17,5%', '17.5%'],
          explanation: '7/40 × 100% = 17,5%. Kiểm tra 50% + 32,5% + 17,5% = 100%.',
          source: { exercise: '7.6', page: 42 }
        },
        {
          question: 'Quay bìa 150 lần, xanh, đỏ, tím, vàng xuất hiện lần lượt 60, 30, 40, 20 lần. Ước lượng xác suất chỉ màu vàng, viết dạng phân số tối giản.',
          accepted: ['2/15'],
          explanation: 'Xác suất ước lượng = tần số tương đối của vàng = 20/150 = 2/15.',
          source: { exercise: '7.8b', page: 42 }
        },
        {
          question: 'Quay bìa 150 lần: xanh 60, đỏ 30, tím 40, vàng 20. Biểu đồ quạt tròn của tần số tương đối có góc ở tâm dành cho màu đỏ bằng bao nhiêu độ?',
          accepted: ['72', '72°', '72 độ'],
          explanation: 'Màu đỏ chiếm 30/150 = 1/5. Góc quạt = (1/5) × 360° = 72°.',
          source: { exercise: '7.8c', page: 42 }
        }
      ]
    },
    'g9-v2-b24': {
      multipleChoice: [
        {
          question: 'Thời gian dùng Internet (giờ) được ghép nhóm [0; 0,5), [0,5; 1,0), [1,0; 1,5), [1,5; 2,0), [2,0; 2,5) với tỉ lệ 15%, 27%, 23%, 18%, 17%. Có 2 000 phiếu. Nhóm [0,5; 1,0) có bao nhiêu học sinh?',
          options: ['270', '540', '460', '300'],
          answer: 1,
          explanation: 'Tần số nhóm [0,5; 1,0) là 2 000 × 27/100 = 540.',
          source: { exercise: '7.17b', page: 52 }
        },
        {
          question: 'Thời gian chạy 100 m: [13; 15), [15; 17), [17; 19), [19; 21) giây có lần lượt 5, 20, 13, 2 học sinh. Tần số tương đối nhóm [17; 19) bằng bao nhiêu?',
          options: ['13%', '50%', '5%', '32,5%'],
          answer: 3,
          explanation: 'Tổng số học sinh 5 + 20 + 13 + 2 = 40. Tần số tương đối là 13/40 × 100% = 32,5%.',
          source: { exercise: '7.19b', page: 53 }
        }
      ],
      trueFalse: [
        {
          statement: 'Các nhóm thời gian chạy 100 m [13; 15), [15; 17), [17; 19), [19; 21) giây có tần số 5, 20, 13, 2. Học sinh chạy đúng 17 giây được xếp vào nhóm [17; 19).',
          answer: true,
          explanation: 'Nhóm [15; 17) không chứa 17; nhóm [17; 19) chứa đầu trái 17 và không chứa đầu phải 19.',
          source: { exercise: '7.19a', page: 53 }
        },
        {
          statement: 'Chiều dài cà rốt [15; 16), [16; 17), [17; 18), [18; 19), [19; 20), [20; 21) cm có tần số 8, 17, 30, 28, 12, 5. Nhóm [18; 19) chiếm 30%.',
          answer: false,
          explanation: 'Tổng 8 + 17 + 30 + 28 + 12 + 5 = 100 củ. Nhóm [18; 19) có 28 củ, chiếm 28%; 30% thuộc [17; 18).',
          source: { exercise: '7.20', page: 53 }
        }
      ],
      shortAnswer: [
        {
          question: 'Internet (giờ): [0; 0,5), [0,5; 1,0), [1,0; 1,5), [1,5; 2,0), [2,0; 2,5) có tỉ lệ 15%, 27%, 23%, 18%, 17%. Với 2 000 phiếu, tính tần số nhóm [1,0; 1,5).',
          accepted: ['460'],
          explanation: '2 000 × 23/100 = 460 học sinh.',
          source: { exercise: '7.17b', page: 52 }
        },
        {
          question: 'Chờ vé bóng đá (phút): [0; 5), [5; 10), [10; 15), [15; 20), [20; 25), [25; 30) có tần số 15, 38, 50, 27, 20, 10. Tần số tương đối nhóm [10; 15) bằng bao nhiêu phần trăm? Nhập số, không cần dấu %.',
          accepted: ['31,25', '31.25', '31,25%', '31.25%'],
          explanation: 'Tổng số cổ động viên là 160. Tỉ lệ nhóm [10; 15) = 50/160 × 100% = 31,25%.',
          source: { exercise: '7.21a', page: 53 }
        },
        {
          question: 'Chiều dài cà rốt [15; 16), [16; 17), [17; 18), [18; 19), [19; 20), [20; 21) cm có tần số 8, 17, 30, 28, 12, 5. Cột biểu diễn nhóm [16; 17) trong biểu đồ tần số tương đối cao bao nhiêu phần trăm? Nhập số.',
          accepted: ['17', '17%'],
          explanation: 'Tổng tần số là 100 củ; tần số tương đối của [16; 17) là 17/100 = 17%.',
          source: { exercise: '7.20', page: 53 }
        }
      ]
    },
    'g9-v2-b25': {
      multipleChoice: [
        {
          question: 'Hộp chứa 5 thẻ ghi 1, 2, 3, 4, 5. Rút lần lượt hai thẻ, không trả lại thẻ đầu. Ghi kết quả có thứ tự (số thẻ đầu, số thẻ sau). Không gian mẫu có bao nhiêu phần tử?',
          options: ['10', '25', '5', '20'],
          answer: 3,
          explanation: 'Lần đầu có 5 lựa chọn, lần sau còn 4. Mỗi cặp có thứ tự khác nhau là một kết quả: 5 × 4 = 20.',
          source: { exercise: '8.2b', page: 59 }
        },
        {
          question: 'Xếp ngẫu nhiên ba bạn Mai, Việt, Lan trên một ghế dài. Số kết quả có thể của thứ tự ngồi từ trái sang phải là bao nhiêu?',
          options: ['6', '3', '9', '27'],
          answer: 0,
          explanation: 'Chỗ trái có 3 lựa chọn, chỗ giữa còn 2, chỗ phải còn 1: 3 × 2 × 1 = 6 thứ tự.',
          source: { exercise: '8.4b', page: 59 }
        }
      ],
      trueFalse: [
        {
          statement: 'Hộp có thẻ 1, 2, 3, 4, 5. Rút lần lượt hai thẻ không hoàn lại, ghi cặp theo thứ tự rút. (2; 2) là một kết quả có thể.',
          answer: false,
          explanation: 'Chỉ có một thẻ số 2 và không hoàn lại thẻ đầu; hai số trong cặp phải khác nhau.',
          source: { exercise: '8.2b', page: 59 }
        },
        {
          statement: 'Chọn gia đình có hai con và ghi giới tính theo thứ tự con lớn, con nhỏ; dùng T cho trai, G cho gái. Không gian mẫu là {(T; T), (T; G), (G; T), (G; G)}.',
          answer: true,
          explanation: 'Mỗi người con có hai khả năng giới tính đang xét. Hai vị trí phân biệt tạo 2 × 2 = 4 cặp, gồm cả (T; G) và (G; T).',
          source: { exercise: '8.1b', page: 59 }
        }
      ],
      shortAnswer: [
        {
          question: 'Nhóm I có ba bạn nam Tùng, Sơn, Huy; nhóm II có ba bạn nữ Hồng, Phương, Linh. Chọn ngẫu nhiên một bạn từ mỗi nhóm. Không gian mẫu có bao nhiêu phần tử?',
          accepted: ['9'],
          explanation: 'Mỗi kết quả là một cặp (bạn nhóm I, bạn nhóm II). Có 3 × 3 = 9 cặp.',
          source: { exercise: '8.3b', page: 59 }
        },
        {
          question: 'Chọn một gia đình có hai con, quan sát giới tính theo thứ tự con lớn rồi con nhỏ (trai hoặc gái). Không gian mẫu có bao nhiêu phần tử?',
          accepted: ['4'],
          explanation: 'Các cặp là (trai, trai), (trai, gái), (gái, trai), (gái, gái): 4 kết quả.',
          source: { exercise: '8.1b', page: 59 }
        }
      ]
    },
    'g9-v2-b26': {
      multipleChoice: [
        {
          question: 'Chọn ngẫu nhiên gia đình hai con, giới tính của mỗi con độc lập và trai, gái đồng khả năng. Xác suất gia đình có cả con trai và con gái là bao nhiêu?',
          options: ['1/4', '3/4', '1/2', '1'],
          answer: 2,
          explanation: 'Bốn cặp giới tính có thứ tự TT, TG, GT, GG đồng khả năng. Hai cặp TG, GT thuận lợi: P = 2/4 = 1/2.',
          source: { exercise: '8.5A', page: 63 }
        },
        {
          question: 'Gieo đồng thời hai xúc xắc cân đối, đồng chất I và II. Xác suất có đúng một xúc xắc xuất hiện mặt 6 chấm là bao nhiêu?',
          options: ['11/36', '5/18', '1/6', '1/36'],
          answer: 1,
          explanation: 'Có 36 cặp đồng khả năng. Xúc xắc I ra 6, II không ra 6: 5 cặp; trường hợp ngược lại: 5 cặp. P = 10/36 = 5/18.',
          source: { exercise: '8.6E', page: 63 }
        }
      ],
      trueFalse: [
        {
          statement: 'Gieo đồng thời hai xúc xắc cân đối, đồng chất I và II. Xác suất ít nhất một xúc xắc xuất hiện mặt 6 chấm là 11/36.',
          answer: true,
          explanation: 'Biến cố đối là cả hai không ra 6, có 5 × 5 = 25 cặp. P = 1 − 25/36 = 11/36.',
          source: { exercise: '8.6F', page: 63 }
        },
        {
          statement: 'Hai túi I, II mỗi túi chứa thẻ 1, 2, 3, 4; rút ngẫu nhiên một thẻ mỗi túi và nhân hai số. Xác suất tích lẻ là 1/2.',
          answer: false,
          explanation: 'Tích lẻ khi cả hai thẻ đều lẻ (1 hoặc 3). Có 2 × 2 = 4 trong 4 × 4 = 16 cặp đồng khả năng; P = 1/4.',
          source: { exercise: '8.8A', page: 63 }
        }
      ],
      shortAnswer: [
        {
          question: 'An gieo đồng xu cân đối, Bình rút ngẫu nhiên một thẻ từ hộp có thẻ 1, 2, 3, 4, 5, độc lập với đồng xu. Tính xác suất rút thẻ chẵn và đồng xu ra mặt sấp.',
          accepted: ['1/5', '0,2', '0.2'],
          explanation: 'Có 2 × 5 = 10 kết quả đồng khả năng; thuận lợi là (sấp, 2), (sấp, 4). P = 2/10 = 1/5.',
          source: { exercise: '8.7F', page: 63 }
        },
        {
          question: 'Hai túi I, II mỗi túi chứa thẻ 1, 2, 3, 4. Rút ngẫu nhiên một thẻ mỗi túi, nhân hai số. Xác suất tích bằng 1 hoặc là số nguyên tố bằng bao nhiêu?',
          accepted: ['5/16', '0,3125', '0.3125'],
          explanation: '16 cặp đồng khả năng. Tích 1: (1,1); tích nguyên tố: (1,2), (2,1), (1,3), (3,1). Có 5 cặp, P = 5/16.',
          source: { exercise: '8.8B', page: 63 }
        },
        {
          question: 'Gieo đồng thời hai xúc xắc cân đối, đồng chất I, II. Xác suất tích hai số chấm nhỏ hơn hoặc bằng 6 là bao nhiêu? Nhập phân số tối giản.',
          accepted: ['7/18'],
          explanation: 'Theo số chấm xúc xắc I là 1, 2, 3, 4, 5, 6, số lựa chọn của II thỏa tích ≤ 6 lần lượt là 6, 3, 2, 1, 1, 1. Tổng 14 cặp; P = 14/36 = 7/18.',
          source: { exercise: '8.6G', page: 63 }
        },
        {
          question: 'An gieo đồng xu cân đối; Bình rút ngẫu nhiên một thẻ từ hộp có thẻ 1, 2, 3, 4, 5, độc lập với đồng xu. Tính xác suất rút được thẻ số 5 hoặc đồng xu ra mặt ngửa.',
          accepted: ['3/5', '0,6', '0.6'],
          explanation: 'Có 10 kết quả đồng khả năng. Mặt ngửa đi cùng 5 thẻ, thêm (sấp, 5): 6 kết quả. P = 6/10 = 3/5; không đếm (ngửa, 5) hai lần.',
          source: { exercise: '8.7G', page: 63 }
        }
      ]
    },
    'g9-v2-b27': {
      multipleChoice: [
        {
          question: 'A, B, C nằm trên đường tròn tâm O; ba cung AB, BC, CA không chứa điểm thứ ba có số đo lần lượt 120°, 80°, 160°. Góc BAC bằng bao nhiêu?',
          options: ['40°', '80°', '60°', '120°'],
          answer: 0,
          explanation: 'Góc BAC là góc nội tiếp chắn cung BC không chứa A có số đo 80°, nên BAC = 80°/2 = 40°.',
          source: { exercise: '9.2', page: 71 }
        },
        {
          question: 'A, B, C, D theo thứ tự trên đường tròn (O). Hai dây AC, BD cắt nhau tại X bên trong đường tròn. Biết ∠ADB = 30°, ∠DBC = 50°. Tính ∠AXB.',
          options: ['40°', '100°', '20°', '80°'],
          answer: 3,
          explanation: 'Cung AB không chứa D có số đo 60°; cung DC không chứa B có số đo 100°. Góc hai dây AXB = (60° + 100°)/2 = 80°.',
          source: { exercise: '9.3', page: 71 }
        }
      ],
      trueFalse: [
        {
          statement: 'A, B, C trên đường tròn tâm O; các cung AB, BC, CA không chứa điểm thứ ba có số đo 120°, 80°, 160°. Góc ACB bằng 120°.',
          answer: false,
          explanation: 'ACB là góc nội tiếp chắn cung AB 120°, nên ACB = 60°, không phải 120°.',
          source: { exercise: '9.2', page: 71 }
        },
        {
          statement: 'Hai dây AB, CD của đường tròn (O) cắt nhau tại I bên trong đường tròn. Khi đó IA × IB = IC × ID.',
          answer: true,
          explanation: 'Xét tam giác IAC và IDB: ∠AIC = ∠DIB (đối đỉnh), ∠IAC = ∠IDB (cùng chắn cung BC). Hai tam giác đồng dạng, IA/ID = IC/IB, suy ra IA × IB = IC × ID.',
          source: { exercise: '9.4b', page: 71 }
        }
      ],
      shortAnswer: [
        {
          question: 'A, B, C trên đường tròn tâm O; các cung AB, BC, CA không chứa điểm thứ ba có số đo 120°, 80°, 160°. Tính góc ABC, đơn vị độ.',
          accepted: ['80', '80°', '80 độ'],
          explanation: 'Góc ABC chắn cung AC không chứa B, có số đo 360° − 120° − 80° = 160°. Vì vậy ABC = 160°/2 = 80°.',
          source: { exercise: '9.2', page: 71 }
        },
        {
          question: 'A, D, B, C theo thứ tự trên đường tròn tâm O. Dây AB và CD cắt nhau tại I bên trong. Biết góc ở tâm AOC = 60°, BOD = 80° (đều chắn cung nhỏ). Tính góc AID, đơn vị độ.',
          accepted: ['110', '110°', '110 độ'],
          explanation: 'Hai cung nhỏ AC và BD có tổng 140°. Hai cung AD và BC còn lại có tổng 220°. Góc AID = (cung AD + cung BC)/2 = 110°.',
          source: { exercise: '9.4a', page: 71 }
        }
      ]
    },
    'g9-v2-b28': {
      multipleChoice: [
        {
          question: 'Tam giác ABC vuông cân tại A, AB = AC = 2√2 cm. Bán kính đường tròn ngoại tiếp bằng bao nhiêu?',
          options: ['√2 cm', '4 cm', '2 cm', '2√2 cm'],
          answer: 2,
          explanation: 'BC = √((2√2)² + (2√2)²) = 4 cm. Tâm ngoại tiếp là trung điểm cạnh huyền; R = BC/2 = 2 cm.',
          source: { exercise: '9.7', page: 76 }
        },
        {
          question: 'Tam giác đều ABC ngoại tiếp đường tròn bán kính 1 cm. Cạnh tam giác bằng bao nhiêu?',
          options: ['√3 cm', '2√3 cm', '3 cm', '√3/2 cm'],
          answer: 1,
          explanation: 'Với cạnh a, đường cao h = a√3/2 và bán kính nội tiếp r = h/3 = a√3/6. r = 1 cho a = 2√3 cm.',
          source: { exercise: '9.11', page: 76 }
        }
      ],
      trueFalse: [
        {
          statement: 'Tam giác đều ABC nội tiếp đường tròn bán kính 3 cm có cạnh bằng 3√3 cm.',
          answer: true,
          explanation: 'Tâm ngoại tiếp trùng trọng tâm; R = (2/3)h = a√3/3. Do đó a = R√3 = 3√3 cm.',
          source: { exercise: '9.8', page: 76 }
        },
        {
          statement: 'Đường tròn tâm I nội tiếp tam giác ABC, tiếp xúc AB, AC tại E, F. Khi đó ∠EIF = ∠BAC.',
          answer: false,
          explanation: 'IE ⟂ AB và IF ⟂ AC. Trong tứ giác AEIF, hai góc tại E, F đều 90°, nên ∠EIF + ∠BAC = 180°. Hai góc không bằng nhau nói chung.',
          source: { exercise: '9.10', page: 76 }
        }
      ],
      shortAnswer: [
        {
          question: 'Tam giác đều ABC nội tiếp đường tròn bán kính 3 cm. Diện tích viết dưới dạng S = k√3 cm². Tìm k.',
          accepted: ['27/4', '6,75', '6.75'],
          explanation: 'Cạnh a = R√3 = 3√3. S = a²√3/4 = 27√3/4 cm², nên k = 27/4.',
          source: { exercise: '9.8', page: 76 }
        },
        {
          question: 'Khung gỗ tam giác đều đặt vừa khít đồng hồ tròn đường kính 30 cm (đồng hồ tiếp xúc cả ba cạnh phía trong). Cạnh phía trong của khung viết a = k√3 cm. Tìm k.',
          accepted: ['30'],
          explanation: 'Bán kính nội tiếp r = 15 cm; r = a√3/6 nên a = 2r√3 = 30√3 cm. Do đó k = 30.',
          source: { exercise: '9.12', page: 76 }
        }
      ]
    },
    'g9-v2-b29': {
      multipleChoice: [
        {
          question: 'Tứ giác ABCD nội tiếp có ∠A = 60°, ∠B = 80°. Tính ∠C.',
          options: ['60°', '100°', '80°', '120°'],
          answer: 3,
          explanation: 'Trong tứ giác nội tiếp, hai góc đối bù nhau: C = 180° − A = 120°.',
          source: { exercise: '9.18a', page: 83 }
        },
        {
          question: 'Hình chữ nhật có chiều dài gấp đôi chiều rộng; bán kính đường tròn ngoại tiếp là 2,5 cm. Diện tích hình chữ nhật bằng bao nhiêu?',
          options: ['10 cm²', '12,5 cm²', '25 cm²', '5 cm²'],
          answer: 0,
          explanation: 'Đường chéo bằng 2R = 5 cm. Gọi rộng x > 0, dài 2x: x² + (2x)² = 25, x² = 5. Diện tích = 2x² = 10 cm².',
          source: { exercise: '9.22', page: 83 }
        }
      ],
      trueFalse: [
        {
          statement: 'Tứ giác ABCD nội tiếp có ∠B = 70°, ∠C = 90°. Khi đó ∠A = 90°.',
          answer: true,
          explanation: 'A và C đối nhau nên A = 180° − C = 90°. Góc D = 180° − B = 110°.',
          source: { exercise: '9.18b', page: 83 }
        },
        {
          statement: 'Một hình bình hành ABCD nội tiếp đường tròn có thể có góc A bằng 60°.',
          answer: false,
          explanation: 'Hình bình hành có A = C; nội tiếp có A + C = 180°. Suy ra A = C = 90° và tương tự B = D = 90°; đó là hình chữ nhật.',
          source: { exercise: '9.20', page: 83 }
        }
      ],
      shortAnswer: [
        {
          question: 'Tứ giác ABCD nội tiếp có ∠A = 60°, ∠B = 80°. Tính ∠D, đơn vị độ.',
          accepted: ['100', '100°', '100 độ'],
          explanation: 'B + D = 180°, nên D = 180° − 80° = 100°.',
          source: { exercise: '9.18a', page: 83 }
        },
        {
          question: 'Tứ giác ABCD nội tiếp có ∠D = 110°, ∠A = 80°. Tính ∠B, đơn vị độ.',
          accepted: ['70', '70°', '70 độ'],
          explanation: 'B đối D nên B = 180° − 110° = 70°. Góc C = 180° − 80° = 100°.',
          source: { exercise: '9.18d', page: 83 }
        },
        {
          question: 'Tứ giác ABCD nội tiếp có ∠C = 100°, ∠D = 60°. Tính ∠A, đơn vị độ.',
          accepted: ['80', '80°', '80 độ'],
          explanation: 'A + C = 180° nên A = 80°; B = 180° − D = 120°.',
          source: { exercise: '9.18c', page: 83 }
        }
      ]
    },
    'g9-v2-b30': {
      multipleChoice: [
        {
          question: 'Hình thoi ABCD có ∠A = 60°. M, N, P, Q lần lượt là trung điểm AB, BC, CD, DA. Lục giác MBNPDQ có sáu cạnh bằng nhau. Mỗi cạnh của nó bằng bao nhiêu lần cạnh AB?',
          options: ['1/2', '1', '√3/2', '1/3'],
          answer: 0,
          explanation: 'MB = BN = PD = DQ = AB/2. Do ∠B = 120°, tam giác ABC có AC = √3 AB; còn tam giác ABD đều nên BD = AB. NP và QM là đường trung bình trong BCD và DAB, đều bằng BD/2 = AB/2.',
          source: { exercise: '9.27', page: 89 }
        },
        {
          question: 'Tam giác đều ABC nội tiếp (O); A, B, C theo chiều ngược kim đồng hồ. Quay ngược chiều 60° tâm O biến A, B, C thành D, E, F. Lục giác ADBECF có góc ở tâm giữa hai đỉnh kề nhau bằng bao nhiêu?',
          options: ['120°', '90°', '60°', '30°'],
          answer: 2,
          explanation: 'Các đỉnh A, B, C cách nhau 120° ở tâm. D, E, F nằm giữa các cặp đỉnh ấy, cách mỗi đỉnh kề 60°; sáu cung liên tiếp bằng nhau nên ADBECF là lục giác đều.',
          source: { exercise: '9.28', page: 89 }
        }
      ],
      trueFalse: [
        {
          statement: 'Ngũ giác đều nội tiếp đường tròn tâm O được giữ nguyên bởi phép quay ngược chiều 72° tâm O.',
          answer: true,
          explanation: 'Năm đỉnh chia đường tròn thành năm cung bằng nhau, mỗi góc ở tâm là 360°/5 = 72°. Phép quay đưa mỗi đỉnh đến đỉnh kế tiếp.',
          source: { exercise: '9.29', page: 89 }
        },
        {
          statement: 'Ngũ giác đều nội tiếp đường tròn tâm O được giữ nguyên bởi phép quay thuận chiều 90° tâm O.',
          answer: false,
          explanation: 'Các góc quay giữ nguyên ngũ giác đều là bội của 72°. 90° không là bội của 72°, nên ảnh của một đỉnh không phải một đỉnh của ngũ giác.',
          source: { exercise: '9.29', page: 89 }
        }
      ],
      shortAnswer: [
        {
          question: 'Tam giác đều ABC nội tiếp đường tròn bán kính 2 cm. Cạnh tam giác viết a = k√3 cm. Tìm k.',
          accepted: ['2'],
          explanation: 'R = a√3/3 nên a = R√3 = 2√3 cm, k = 2.',
          source: { exercise: '9.26', page: 89 }
        },
        {
          question: 'Liệt kê các phép quay ngược chiều tâm O giữ nguyên ngũ giác đều nội tiếp (O), với góc trong (0°; 360°]. Góc nhỏ nhất là bao nhiêu độ?',
          accepted: ['72', '72°', '72 độ'],
          explanation: 'Năm góc quay là 72°, 144°, 216°, 288°, 360°. Góc nhỏ nhất là 360°/5 = 72°.',
          source: { exercise: '9.29', page: 89 }
        },
        {
          question: 'Hình thoi ABCD có ∠A = 60°; M, N, P, Q là trung điểm AB, BC, CD, DA. Lục giác MBNPDQ đều có mỗi góc trong bằng bao nhiêu độ?',
          accepted: ['120', '120°', '120 độ'],
          explanation: 'Vì AB = AD và ∠A = 60°, ABD là tam giác đều. NP ∥ BD, QM ∥ BD; các góc tại M, N, P, Q đều 120°, còn B = D = 120°. Cũng có thể tính (6 − 2) × 180°/6 = 120°.',
          source: { exercise: '9.27', page: 89 }
        }
      ]
    },
    'g9-v2-b31': {
      multipleChoice: [
        {
          question: 'Quay hình chữ nhật ABCD có AB = 3 cm, BC = 4 cm quanh cạnh AB một vòng. Diện tích xung quanh của hình trụ tạo thành bằng bao nhiêu?',
          options: ['12π cm²', '24π cm²', '32π cm²', '48π cm²'],
          answer: 1,
          explanation: 'Trục quay là AB nên chiều cao h = 3 cm, bán kính r = BC = 4 cm. Sxq = 2πrh = 24π cm².',
          source: { exercise: '10.2', page: 100 }
        },
        {
          question: 'Tam giác SOA vuông tại O có OA = 8 cm, SA = 17 cm. Quay quanh SO một vòng được hình nón. Diện tích xung quanh của nón bằng bao nhiêu?',
          options: ['120π cm²', '64π cm²', '256π cm²', '136π cm²'],
          answer: 3,
          explanation: 'Bán kính r = OA = 8 cm, đường sinh l = SA = 17 cm. Sxq = πrl = 136π cm².',
          source: { exercise: '10.3a', page: 100 }
        }
      ],
      trueFalse: [
        {
          statement: 'Bóng đèn hình trụ đặt khít trong hộp giấy dài 0,6 m, đáy vuông cạnh 4 cm, bề dày hộp không đáng kể. Bán kính bóng đèn bằng 4 cm.',
          answer: false,
          explanation: 'Tiết diện tròn của đèn nội tiếp đáy vuông cạnh 4 cm nên đường kính bằng 4 cm, bán kính chỉ 2 cm. Chiều cao là 60 cm.',
          source: { exercise: '10.4', page: 100 }
        },
        {
          statement: 'Trong bảng hình trụ bài 10.1, hàng có bán kính 8 cm và diện tích xung quanh 192π cm² có chiều cao 12 cm.',
          answer: true,
          explanation: '2πrh = 192π, r = 8 nên 16h = 192, h = 12 cm.',
          source: { exercise: '10.1', page: 100 }
        }
      ],
      shortAnswer: [
        {
          question: 'Tam giác SOA vuông tại O, OA = 8 cm, SA = 17 cm, quay quanh SO một vòng tạo hình nón. Thể tích V = kπ cm³. Tìm k.',
          accepted: ['320'],
          explanation: 'h = SO = √(17² − 8²) = 15 cm. V = (1/3)π × 8² × 15 = 320π cm³, k = 320.',
          source: { exercise: '10.3b', page: 100 }
        },
        {
          question: 'Bóng đèn hình trụ đặt khít trong hộp dài 0,6 m, đáy vuông cạnh 4 cm; bỏ qua bề dày hộp. Thể tích bóng đèn V = kπ cm³. Tìm k.',
          accepted: ['240'],
          explanation: 'Đường kính đèn 4 cm nên r = 2 cm; h = 0,6 m = 60 cm. V = π × 2² × 60 = 240π cm³.',
          source: { exercise: '10.4', page: 100 }
        },
        {
          question: 'Quay hình chữ nhật ABCD có AB = 3 cm, BC = 4 cm quanh AB một vòng. Thể tích hình trụ V = kπ cm³. Tìm k.',
          accepted: ['48'],
          explanation: 'r = BC = 4 cm, h = AB = 3 cm, V = πr²h = 48π cm³.',
          source: { exercise: '10.2', page: 100 }
        },
        {
          question: 'Bảng hình trụ bài 10.1 có hàng bán kính 4 cm, chiều cao 6 cm. Diện tích xung quanh S = kπ cm². Tìm k.',
          accepted: ['48'],
          explanation: 'Sxq = 2π × 4 × 6 = 48π cm², nên k = 48.',
          source: { exercise: '10.1', page: 100 }
        },
        {
          question: 'Bảng hình trụ bài 10.1 có hàng bán kính 3 cm, chiều cao 5 cm. Thể tích V = kπ cm³. Tìm k.',
          accepted: ['45'],
          explanation: 'V = π × 3² × 5 = 45π cm³.',
          source: { exercise: '10.1', page: 100 }
        }
      ]
    },
    'g9-v2-b32': {
      multipleChoice: [
        {
          question: 'Trong bảng bài 10.7, hình cầu bán kính 3 cm có diện tích mặt cầu bằng bao nhiêu?',
          options: ['36π cm²', '12π cm²', '9π cm²', '108π cm²'],
          answer: 0,
          explanation: 'S = 4πR² = 4π × 3² = 36π cm².',
          source: { exercise: '10.7', page: 105 }
        },
        {
          question: 'Cốc chứa ba viên kem hình cầu, mỗi viên bán kính 3 cm. Thể tích kem, làm tròn đến đơn vị cm³, bằng bao nhiêu?',
          options: ['113 cm³', '324 cm³', '339 cm³', '1 018 cm³'],
          answer: 2,
          explanation: 'Mỗi viên có V = (4/3)π × 3³ = 36π cm³. Ba viên có 108π ≈ 339,292 cm³, làm tròn được 339 cm³.',
          source: { exercise: '10.8', page: 105 }
        }
      ],
      trueFalse: [
        {
          statement: 'Hàng trong bảng bài 10.7 có diện tích mặt cầu 100π cm² thì bán kính hình cầu bằng 5 cm.',
          answer: true,
          explanation: '4πR² = 100π nên R² = 25. Bán kính dương nên R = 5 cm.',
          source: { exercise: '10.7', page: 105 }
        },
        {
          statement: 'Quả cầu gỗ dùng trong lễ hội có đường kính 35 cm. Diện tích mặt ngoài bằng 4 900π cm².',
          answer: false,
          explanation: 'R = 35/2 = 17,5 cm. S = 4π × (17,5)² = 1 225π cm²; 4 900π là kết quả nhầm đường kính thành bán kính.',
          source: { exercise: '10.10', page: 105 }
        }
      ],
      shortAnswer: [
        {
          question: 'Trong bảng bài 10.7, hình cầu có thể tích 972π cm³. Tính bán kính (cm).',
          accepted: ['9', '9 cm'],
          explanation: '(4/3)πR³ = 972π nên R³ = 972 × 3/4 = 729, R = 9 cm.',
          source: { exercise: '10.7', page: 105 }
        },
        {
          question: 'Quả cầu gỗ đường kính 35 cm được sơn mặt ngoài. Diện tích mặt ngoài S = kπ cm². Tìm k.',
          accepted: ['1225'],
          explanation: 'R = 17,5 cm; S = 4πR² = π × 35² = 1 225π cm², k = 1225.',
          source: { exercise: '10.10', page: 105 }
        },
        {
          question: 'Quả bóng hình cầu có chu vi đường tròn lớn 68,5 cm. Mỗi miếng da có diện tích 49,83 cm². Bỏ qua mép khâu, cần ít nhất bao nhiêu miếng để phủ mặt bóng?',
          accepted: ['30', '30 miếng'],
          explanation: 'C = 2πR nên diện tích cầu S = 4πR² = C²/π = 68,5²/π ≈ 1493,58 cm². S/49,83 ≈ 29,9736. Phải lấy số nguyên lớn hơn hoặc bằng, nên cần ít nhất 30 miếng.',
          source: { exercise: '10.9', page: 105 }
        }
      ]
    }
  };

  window.SGK_PRACTICE = window.SGK_PRACTICE || {};
  Object.assign(window.SGK_PRACTICE, bank);
})();
