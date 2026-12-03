(function () {
  'use strict';
  const bank = {
    'v1-b1': {
      multipleChoice: [
        {question:'Cho U = {x ∈ ℕ | x chia hết cho 3}. Số nào sau đây không thuộc U?',options:['0','3','5','6'],answer:2,explanation:'0 = 3 × 0, 3 = 3 × 1, 6 = 3 × 2; còn 5 chia 3 dư 2.',source:{exercise:'1.2',page:7}},
        {question:'Tập hợp K các số tự nhiên nhỏ hơn 7 có bao nhiêu phần tử?',options:['6','7','8','5'],answer:1,explanation:'K = {0; 1; 2; 3; 4; 5; 6}, gồm 7 phần tử.',source:{exercise:'1.3a',page:7}}
      ],
      trueFalse: [
        {statement:'Với U = {x ∈ ℕ | x chia hết cho 3}, ta có 0 ∈ U.',answer:true,explanation:'0 = 3 × 0 nên 0 chia hết cho 3.',source:{exercise:'1.2',page:7}},
        {statement:'Tập hợp các tháng dương lịch có 30 ngày chứa tháng 2.',answer:false,explanation:'Các tháng có 30 ngày là 4, 6, 9, 11; tháng 2 có 28 hoặc 29 ngày.',source:{exercise:'1.3b',page:7}}
      ],
      shortAnswer: [
        {question:'Tập hợp các tháng dương lịch có 30 ngày có bao nhiêu phần tử?',accepted:['4'],explanation:'Đó là tháng 4, tháng 6, tháng 9 và tháng 11, tổng cộng 4 tháng.',source:{exercise:'1.3b',page:7}},
        {question:'Tập hợp A các số tự nhiên nhỏ hơn 10 có bao nhiêu phần tử?',accepted:['10'],explanation:'A = {0; 1; 2; 3; 4; 5; 6; 7; 8; 9}, gồm 10 số.',source:{exercise:'1.4',page:8}}
      ]
    },
    'v1-b2': {
      multipleChoice: [
        {question:'Chữ số 7 trong số 27 501 có giá trị bao nhiêu?',options:['7','70','700','7 000'],answer:3,explanation:'Chữ số 7 ở hàng nghìn nên có giá trị 7 × 1 000 = 7 000.',source:{exercise:'1.6b',page:12}},
        {question:'Số La Mã XXIII biểu diễn số nào?',options:['23','18','22','28'],answer:0,explanation:'XXIII = 10 + 10 + 1 + 1 + 1 = 23.',source:{exercise:'1.8',page:12}}
      ],
      trueFalse: [
        {statement:'Chữ số 7 trong số 106 712 có giá trị 700.',answer:true,explanation:'7 ở hàng trăm nên có giá trị 7 × 100 = 700.',source:{exercise:'1.6b',page:12}},
        {statement:'Số 18 được viết bằng số La Mã là XVII.',answer:false,explanation:'XVII = 17; số 18 phải viết XVIII = 10 + 5 + 3.',source:{exercise:'1.9',page:12}}
      ],
      shortAnswer: [
        {question:'Dùng các chữ số 0, 3, 5 viết số tự nhiên có ba chữ số khác nhau, trong đó chữ số 5 có giá trị 50.',accepted:['350'],explanation:'5 phải ở hàng chục; hàng trăm không thể là 0 nên là 3, hàng đơn vị là 0.',source:{exercise:'1.11',page:12}},
        {question:'Mỗi gói có 10 cái kẹo, mỗi hộp có 10 gói, mỗi thùng có 10 hộp. Mua 9 thùng, 9 hộp và 9 gói được bao nhiêu cái kẹo?',accepted:['9990','9 990'],explanation:'Một thùng có 1 000 cái, một hộp có 100 cái. Tổng là 9 × 1 000 + 9 × 100 + 9 × 10 = 9 990.',source:{exercise:'1.12',page:12}}
      ]
    },
    'v1-b3': {
      multipleChoice: [
        {question:'Số liền trước của 3 532 là số nào?',options:['3 529','3 531','3 533','3 530'],answer:1,explanation:'Số liền trước là 3 532 − 1 = 3 531.',source:{exercise:'1.13',page:14}},
        {question:'An cao 150 cm, Bắc cao 153 cm, Cường cao 148 cm. Thứ tự chiều cao từ thấp đến cao là gì?',options:['An, Bắc, Cường','Bắc, An, Cường','Cường, An, Bắc','Cường, Bắc, An'],answer:2,explanation:'148 < 150 < 153 nên thứ tự là Cường, An, Bắc.',source:{exercise:'1.16',page:14}}
      ],
      trueFalse: [
        {statement:'Cho a, b, c là số tự nhiên, a nhỏ nhất và điểm b nằm giữa a và c trên tia số. Khi đó a < b < c.',answer:true,explanation:'a ở bên trái cả b và c; b nằm giữa nên c ở bên phải b.',source:{exercise:'1.14',page:14}},
        {statement:'Số liền sau của 3 529 là 3 531.',answer:false,explanation:'Số liền sau là 3 529 + 1 = 3 530, không phải 3 531.',source:{exercise:'1.13',page:14}}
      ],
      shortAnswer: [
        {question:'Thêm số liền trước và liền sau của từng số 3 532, 3 529. Số nhỏ nhất trong sáu số thu được là bao nhiêu?',accepted:['3528','3 528'],explanation:'Hai nhóm là 3 531, 3 532, 3 533 và 3 528, 3 529, 3 530; nhỏ nhất là 3 528.',source:{exercise:'1.13',page:14}},
        {question:'An cao 150 cm, Bắc cao 153 cm, Cường cao 148 cm. Chiều cao lớn nhất là bao nhiêu xentimét?',accepted:['153'],explanation:'So sánh 148 < 150 < 153, chiều cao lớn nhất là 153 cm của Bắc.',source:{exercise:'1.16',page:14}}
      ]
    },
    'v1-b4': {
      multipleChoice: [
        {question:'Tính 63 548 + 19 256.',options:['82 704','72 804','82 794','82 804'],answer:3,explanation:'63 548 + 19 000 + 256 = 82 548 + 256 = 82 804.',source:{exercise:'1.17a',page:16}},
        {question:'Tìm x biết 7 + x = 362.',options:['355','369','359','352'],answer:0,explanation:'x = 362 − 7 = 355.',source:{exercise:'1.19a',page:16}}
      ],
      trueFalse: [
        {statement:'Trong đẳng thức ? + 2 895 = 2 895 + 6 789, số thay cho ? là 6 789.',answer:true,explanation:'Trừ 2 895 ở hai vế được ? = 6 789.',source:{exercise:'1.18',page:16}},
        {statement:'285 + 470 + 115 + 230 = 1 000.',answer:false,explanation:'(285 + 115) + (470 + 230) = 400 + 700 = 1 100.',source:{exercise:'1.22a',page:16}}
      ],
      shortAnswer: [
        {question:'Tính 129 107 − 34 693.',accepted:['94414','94 414'],explanation:'129 107 − 34 000 − 693 = 95 107 − 693 = 94 414.',source:{exercise:'1.17b',page:16}},
        {question:'Dân số Việt Nam năm 2019 là 96 462 106 người; năm 2020 tăng 876 473 người. Tính dân số năm 2020.',accepted:['97338579','97 338 579'],explanation:'96 462 106 + 876 473 = 97 338 579 người.',source:{exercise:'1.20',page:16}}
      ]
    },
    'v1-b5': {
      multipleChoice: [
        {question:'Tính 951 × 23.',options:['21 773','21 873','22 873','19 923'],answer:1,explanation:'951 × (20 + 3) = 19 020 + 2 853 = 21 873.',source:{exercise:'1.23a',page:19}},
        {question:'997 học sinh ngồi trên các ghế băng, mỗi ghế có 5 chỗ. Cần ít nhất bao nhiêu ghế?',options:['199','201','200','195'],answer:2,explanation:'997 = 5 × 199 + 2. Cần thêm một ghế cho 2 học sinh còn lại, tức 200 ghế.',source:{exercise:'1.29',page:19}}
      ],
      trueFalse: [
        {statement:'Thương của phép chia 1 092 cho 91 là 12 và số dư là 0.',answer:true,explanation:'91 × 12 = 1 092 nên phép chia hết, thương 12.',source:{exercise:'1.27a',page:19}},
        {statement:'2 059 chia cho 17 được thương 121 và dư 3.',answer:false,explanation:'17 × 121 = 2 057 nên số dư là 2 059 − 2 057 = 2.',source:{exercise:'1.27b',page:19}}
      ],
      shortAnswer: [
        {question:'Trường có 50 phòng học, mỗi phòng có 11 bộ bàn ghế, mỗi bộ xếp được 4 học sinh. Trường nhận nhiều nhất bao nhiêu học sinh?',accepted:['2200','2 200'],explanation:'50 × 11 × 4 = 550 × 4 = 2 200 học sinh.',source:{exercise:'1.26',page:19}},
        {question:'Chuyển 1 290 kiện hàng bằng xe chở 45 kiện mỗi chuyến. Cần ít nhất bao nhiêu chuyến?',accepted:['29'],explanation:'1 290 = 45 × 28 + 30; cần 28 chuyến đầy và 1 chuyến chở 30 kiện còn lại.',source:{exercise:'1.30',page:19}}
      ]
    },
    'v2-b23': {
      multipleChoice: [
        {question:'15 phút bằng bao nhiêu giờ?',options:['1/15','1/4','1/3','3/4'],answer:1,explanation:'Một giờ có 60 phút nên 15 phút = 15/60 giờ = 1/4 giờ.',source:{exercise:'6.5',page:8}},
        {question:'Hà Linh được thưởng 200 000 đồng và mua quà hết 80 000 đồng. Bạn đã tiêu bao nhiêu phần số tiền thưởng?',options:['1/4','4/5','2/5','3/5'],answer:2,explanation:'Phần tiền đã tiêu là 80 000/200 000 = 8/20 = 2/5.',source:{exercise:'6.7',page:8}}
      ],
      trueFalse: [
        {statement:'90 phút bằng 3/2 giờ.',answer:true,explanation:'90/60 = 3/2 nên 90 phút bằng 3/2 giờ.',source:{exercise:'6.5',page:8}},
        {statement:'Một vòi nước chảy đều vào bể trống, sau 40 phút đầy bể. Sau 10 phút, nước chiếm 1/2 bể.',answer:false,explanation:'Phần bể đã có nước là 10/40 = 1/4, không phải 1/2.',source:{exercise:'6.6',page:8}}
      ],
      shortAnswer: [
        {question:'Vòi nước chảy đều vào bể trống, sau 40 phút đầy bể. Sau 10 phút, nước chiếm bao nhiêu phần bể? Viết phân số tối giản.',accepted:['1/4','0,25','0.25'],explanation:'10/40 = (10 : 10)/(40 : 10) = 1/4.',source:{exercise:'6.6',page:8}},
        {question:'90 phút bằng bao nhiêu giờ? Viết phân số tối giản hoặc số thập phân.',accepted:['3/2','1,5','1.5'],explanation:'90 phút = 90/60 giờ = 3/2 giờ = 1,5 giờ.',source:{exercise:'6.5',page:8}}
      ]
    },
    'v2-b24': {
      multipleChoice: [
        {question:'Lớp 6A có 4/5 số học sinh thích bóng bàn, 7/10 thích bóng đá và 1/2 thích bóng chuyền. Môn nào được yêu thích nhất?',options:['Bóng đá','Bóng chuyền','Cả ba như nhau','Bóng bàn'],answer:3,explanation:'4/5 = 8/10, 1/2 = 5/10. Vì 8/10 > 7/10 > 5/10 nên bóng bàn được thích nhất.',source:{exercise:'6.10',page:12}},
        {question:'Chia đều 15 quả táo cho 4 người. Phần mỗi người nhận viết dưới dạng hỗn số là gì?',options:['3 3/4','3 1/4','4 1/3','3 1/2'],answer:0,explanation:'15 = 4 × 3 + 3 nên 15/4 = 3 3/4.',source:{exercise:'6.13',page:12}}
      ],
      trueFalse: [
        {statement:'Khối lượng 5/3 kg lớn hơn 15/11 kg.',answer:true,explanation:'5/3 = 55/33, 15/11 = 45/33 và 55 > 45.',source:{exercise:'6.11a',page:12}},
        {statement:'Vận tốc 5/6 km/h nhỏ hơn 4/5 km/h.',answer:false,explanation:'5/6 = 25/30 > 24/30 = 4/5; vận tốc nhỏ hơn là 4/5 km/h.',source:{exercise:'6.11b',page:12}}
      ],
      shortAnswer: [
        {question:'Chia đều 15 quả táo cho 4 người. Mỗi người nhận bao nhiêu quả táo? Viết phân số hoặc số thập phân.',accepted:['15/4','3,75','3.75'],explanation:'Mỗi người nhận 15 : 4 = 15/4 = 3,75 quả.',source:{exercise:'6.13',page:12}},
        {question:'Quy đồng 2/3 và −6/7 với mẫu chung dương nhỏ nhất. Mẫu chung đó bằng bao nhiêu?',accepted:['21'],explanation:'3 và 7 nguyên tố cùng nhau nên BCNN(3, 7) = 21.',source:{exercise:'6.8a',page:12}}
      ]
    },
    'v2-b25': {
      multipleChoice: [
        {question:'Tính −1/13 + 9/13.',options:['10/13','8/13','8/26','9/13'],answer:1,explanation:'Hai phân số cùng mẫu: (−1 + 9)/13 = 8/13.',source:{exercise:'6.21a',page:18}},
        {question:'Tính −3/8 + 5/12.',options:['2/20','1/12','1/24','1/8'],answer:2,explanation:'−3/8 + 5/12 = −9/24 + 10/24 = 1/24.',source:{exercise:'6.21b',page:18}}
      ],
      trueFalse: [
        {statement:'Số đối của −3/7 là 3/7.',answer:true,explanation:'−3/7 + 3/7 = 0 nên hai phân số là số đối của nhau.',source:{exercise:'6.22',page:18}},
        {statement:'5/6 − 8/9 = 3/18.',answer:false,explanation:'5/6 − 8/9 = 15/18 − 16/18 = −1/18.',source:{exercise:'6.23b',page:18}}
      ],
      shortAnswer: [
        {question:'Tính (−5/3) − (−7/3).',accepted:['2/3'],explanation:'(−5 − (−7))/3 = (−5 + 7)/3 = 2/3.',source:{exercise:'6.23a',page:18}},
        {question:'Chị Chi dùng 2/5 tiền lương để chi tiêu và 1/4 tiền lương mua quà. Còn lại bao nhiêu phần tiền lương?',accepted:['7/20','0,35','0.35'],explanation:'1 − 2/5 − 1/4 = 20/20 − 8/20 − 5/20 = 7/20.',source:{exercise:'6.25',page:18}}
      ]
    },
    'v2-b26': {
      multipleChoice: [
        {question:'Nam đạp xe từ nhà đến trường với vận tốc 15 km/h, mất 20 phút. Quãng đường dài bao nhiêu kilômét?',options:['300','3','0,75','5'],answer:3,explanation:'20 phút = 1/3 giờ. Quãng đường là 15 × 1/3 = 5 km.',source:{exercise:'6.30',page:21}},
        {question:'Hình chữ nhật dài 7/2 cm, diện tích 21/10 cm². Chiều rộng bằng bao nhiêu xentimét?',options:['3/5','5/3','147/20','3/10'],answer:0,explanation:'Chiều rộng = (21/10) : (7/2) = (21/10) × (2/7) = 3/5 cm.',source:{exercise:'6.31',page:21}}
      ],
      trueFalse: [
        {statement:'Với a = 12, b = −9/8, tích a × b bằng −27/2.',answer:true,explanation:'12 × (−9/8) = −108/8 = −27/2.',source:{exercise:'6.27',page:21}},
        {statement:'Nếu x × 7/2 = 7/9 thì x = 9/2.',answer:false,explanation:'x = (7/9) : (7/2) = (7/9) × (2/7) = 2/9.',source:{exercise:'6.32a',page:21}}
      ],
      shortAnswer: [
        {question:'Tìm x biết x : (8/5) = 5/2.',accepted:['4'],explanation:'x = (5/2) × (8/5) = 4.',source:{exercise:'6.32b',page:21}},
        {question:'Lớp 6A có 1/3 số học sinh thích Toán; trong số đó, 1/2 thích Ngữ văn. Bao nhiêu phần học sinh cả lớp thích cả hai môn?',accepted:['1/6'],explanation:'Phần học sinh thích cả hai môn là (1/3) × (1/2) = 1/6.',source:{exercise:'6.33',page:21}}
      ]
    },
    'v2-b27': {
      multipleChoice: [
        {question:'Tính 4/5 của 100.',options:['125','80','20','400'],answer:1,explanation:'100 × 4/5 = 20 × 4 = 80.',source:{exercise:'6.34a',page:24}},
        {question:'2/5 của 30 m bằng bao nhiêu mét?',options:['15','75','12','6'],answer:2,explanation:'30 × 2/5 = 6 × 2 = 12 m.',source:{exercise:'6.35a',page:24}}
      ],
      trueFalse: [
        {statement:'1/4 của −8 bằng −2.',answer:true,explanation:'(−8) × 1/4 = −8/4 = −2.',source:{exercise:'6.34b',page:24}},
        {statement:'3/4 ha bằng 750 m².',answer:false,explanation:'1 ha = 10 000 m² nên 3/4 ha = 10 000 × 3/4 = 7 500 m².',source:{exercise:'6.35b',page:24}}
      ],
      shortAnswer: [
        {question:'Tìm một số biết −36 là 3/8 của số đó.',accepted:['-96','−96'],explanation:'Số cần tìm là −36 : (3/8) = −36 × 8/3 = −96.',source:{exercise:'6.36b',page:24}},
        {question:'Tàu ngầm có thể lặn sâu tối đa 300 m. Khi lặn đến độ sâu bằng 2/5 độ sâu tối đa, tàu cách mặt nước biển bao nhiêu mét?',accepted:['120'],explanation:'Độ sâu là 300 × 2/5 = 120 m.',source:{exercise:'6.37',page:24}}
      ]
    },
    'v1-b7': {
      multipleChoice: [
        {question:'Tính 235 + 78 − 142.',options:['171','235','313','185'],answer:0,explanation:'235 + 78 = 313; 313 − 142 = 171.',source:{exercise:'1.46a',page:26}},
        {question:'Tính 14 + 2 × 8².',options:['1 024','142','128','270'],answer:1,explanation:'8² = 64; 14 + 2 × 64 = 14 + 128 = 142.',source:{exercise:'1.46b',page:26}}
      ],
      trueFalse: [
        {statement:'Biểu thức {2³ + [1 + (3 − 1)²]} : 13 có giá trị bằng 1.',answer:true,explanation:'(3 − 1)² = 4, 2³ = 8; (8 + 1 + 4) : 13 = 13 : 13 = 1.',source:{exercise:'1.46c',page:26}},
        {statement:'Khi a = 25, b = 9, biểu thức 1 + 2(a + b) − 4³ bằng 53.',answer:false,explanation:'1 + 2 × (25 + 9) − 64 = 1 + 68 − 64 = 5.',source:{exercise:'1.47',page:26}}
      ],
      shortAnswer: [
        {question:'8 tháng đầu năm cửa hàng bán 1 264 ti vi; 4 tháng cuối mỗi tháng bán 164 ti vi. Trung bình cả năm mỗi tháng bán bao nhiêu ti vi?',accepted:['160'],explanation:'Tổng là 1 264 + 4 × 164 = 1 920. Trung bình 1 920 : 12 = 160.',source:{exercise:'1.48',page:26}},
        {question:'Căn hộ 105 m² không lát gỗ ở bếp và nhà vệ sinh 30 m². Lát 18 m² gỗ giá 350 nghìn đồng/m², phần còn lại giá 170 nghìn đồng/m²; công lát 30 nghìn đồng/m². Tổng chi phí là bao nhiêu nghìn đồng?',accepted:['18240','18 240'],explanation:'Diện tích lát là 75 m²; gỗ loại 2 là 57 m². Chi phí = 18 × 350 + 57 × 170 + 75 × 30 = 18 240 nghìn đồng.',source:{exercise:'1.49',page:26}}
      ]
    },
    'v1-b8': {
      multipleChoice: [
        {question:'Trong các số 16, 24, 35, số nào không phải bội của 4?',options:['16','24','35','Cả ba đều là bội của 4'],answer:2,explanation:'16 = 4 × 4, 24 = 4 × 6; 35 chia 4 dư 3.',source:{exercise:'2.2',page:33}},
        {question:'Tìm x ∈ {23; 24; 25; 26} để 56 − x chia hết cho 8.',options:['23','25','26','24'],answer:3,explanation:'56 chia hết cho 8 nên x phải chia hết cho 8; chỉ có 24 = 8 × 3.',source:{exercise:'2.9a',page:33}}
      ],
      trueFalse: [
        {statement:'20 + 90 + 2 025 + 2 050 chia hết cho 5.',answer:true,explanation:'Cả bốn số hạng có chữ số tận cùng 0 hoặc 5 nên đều chia hết cho 5; tổng cũng chia hết cho 5.',source:{exercise:'2.4b',page:33}},
        {statement:'100 − 40 chia hết cho 8.',answer:false,explanation:'100 − 40 = 60 = 8 × 7 + 4 nên không chia hết cho 8.',source:{exercise:'2.5a',page:33}}
      ],
      shortAnswer: [
        {question:'Số 30 có bao nhiêu ước tự nhiên?',accepted:['8'],explanation:'Các ước là 1, 2, 3, 5, 6, 10, 15, 30, gồm 8 số.',source:{exercise:'2.1',page:33}},
        {question:'Có bao nhiêu số tự nhiên x là bội của 7 và nhỏ hơn 70?',accepted:['10'],explanation:'Các số là 0, 7, 14, 21, 28, 35, 42, 49, 56, 63, tổng cộng 10 số.',source:{exercise:'2.3a',page:33}}
      ]
    },
    'v1-b9': {
      multipleChoice: [
        {question:'Trong các số 324, 248, 2 020, 2 025, số nào chia hết cho cả 2 và 5?',options:['2 020','324','248','2 025'],answer:0,explanation:'Số chia hết cho cả 2 và 5 có chữ số tận cùng 0; chỉ 2 020 thỏa mãn.',source:{exercise:'2.10',page:37}},
        {question:'Thay * bằng chữ số nào để 345* chia hết cho 9?',options:['0','6','3','9'],answer:1,explanation:'Tổng chữ số là 3 + 4 + 5 + * = 12 + *. Chỉ * = 6 làm tổng bằng 18, chia hết cho 9.',source:{exercise:'2.14d',page:37}}
      ],
      trueFalse: [
        {statement:'2 019 chia hết cho 3 nhưng không chia hết cho 9.',answer:true,explanation:'Tổng chữ số 2 + 0 + 1 + 9 = 12 chia hết cho 3 nhưng không chia hết cho 9.',source:{exercise:'2.11',page:37}},
        {statement:'Có thể chia đều 290 học sinh thành 9 nhóm.',answer:false,explanation:'2 + 9 + 0 = 11 không chia hết cho 9; 290 = 9 × 32 + 2.',source:{exercise:'2.12',page:37}}
      ],
      shortAnswer: [
        {question:'162 học sinh được chia thành các đội, mỗi đội 9 học sinh. Có bao nhiêu đội đầy đủ?',accepted:['18'],explanation:'162 : 9 = 18 nên có 18 đội, không dư học sinh.',source:{exercise:'2.13',page:37}},
        {question:'Có bao nhiêu chữ số có thể thay * để 345* chia hết cho 5?',accepted:['2'],explanation:'Chữ số tận cùng phải là 0 hoặc 5; có 2 lựa chọn.',source:{exercise:'2.14c',page:37}}
      ]
    },
    'v1-b10': {
      multipleChoice: [
        {question:'Phân tích 115 ra thừa số nguyên tố được kết quả nào?',options:['5 × 21','5 × 5 × 5','5 × 23','7 × 17'],answer:2,explanation:'115 : 5 = 23 và 5, 23 đều là số nguyên tố, nên 115 = 5 × 23.',source:{exercise:'2.17',page:41}},
        {question:'Trong các số 89, 97, 125, 541, số nào là hợp số?',options:['89','97','541','125'],answer:3,explanation:'125 = 5³ có ước 5 khác 1 và chính nó; 89, 97, 541 đều là số nguyên tố.',source:{exercise:'2.20',page:42}}
      ],
      trueFalse: [
        {statement:'Ước nguyên tố nhỏ nhất của một số chẵn dương là 2.',answer:true,explanation:'Số chẵn dương chia hết cho 2; 2 là số nguyên tố nhỏ nhất.',source:{exercise:'2.19c',page:41}},
        {statement:'Mọi bội của 3 đều là hợp số.',answer:false,explanation:'3 = 3 × 1 là bội của 3 nhưng là số nguyên tố vì chỉ có ước 1 và 3.',source:{exercise:'2.19d',page:41}}
      ],
      shortAnswer: [
        {question:'Trong phân tích 70 ra thừa số nguyên tố, thừa số nguyên tố lớn nhất là bao nhiêu?',accepted:['7'],explanation:'70 = 2 × 5 × 7; thừa số nguyên tố lớn nhất là 7.',source:{exercise:'2.17',page:41}},
        {question:'Trong phân tích A = 44 × 95 ra thừa số nguyên tố, số mũ của 2 là bao nhiêu?',accepted:['2'],explanation:'44 = 2² × 11, 95 = 5 × 19 nên A = 2² × 5 × 11 × 19.',source:{exercise:'2.21',page:42}}
      ]
    },
    'v2-b28': {
      multipleChoice: [
        {question:'Số đối của 4,15 là số nào?',options:['−4,15','4,51','−0,415','0,415'],answer:0,explanation:'4,15 + (−4,15) = 0 nên số đối là −4,15.',source:{exercise:'7.2',page:30}},
        {question:'So sánh −7,52 và −7,6.',options:['−7,52 < −7,6','−7,52 > −7,6','−7,52 = −7,6','−7,52 = 7,6'],answer:1,explanation:'7,52 < 7,60 nên khi đổi sang số đối, −7,52 > −7,60.',source:{exercise:'7.3b',page:30}}
      ],
      trueFalse: [
        {statement:'−421,3 nhỏ hơn 0,15.',answer:true,explanation:'−421,3 là số âm còn 0,15 là số dương nên −421,3 < 0,15.',source:{exercise:'7.3a',page:30}},
        {statement:'Nhiệt độ đông đặc −117°C của rượu lớn hơn −38,83°C của thủy ngân.',answer:false,explanation:'117 > 38,83 nên −117 < −38,83; nhiệt độ đông đặc của rượu thấp hơn.',source:{exercise:'7.4',page:30}}
      ],
      shortAnswer: [
        {question:'Tìm số đối của 41,2.',accepted:['-41,2','-41.2','−41,2','−41.2'],explanation:'41,2 + (−41,2) = 0 nên số đối là −41,2.',source:{exercise:'7.2',page:30}},
        {question:'Nhiệt độ đông đặc của rượu, nước, thủy ngân lần lượt là −117°C, 0°C, −38,83°C. Nhiệt độ nhỏ nhất là bao nhiêu độ C?',accepted:['-117','−117'],explanation:'−117 < −38,83 < 0 nên nhỏ nhất là −117°C.',source:{exercise:'7.4',page:30}}
      ]
    },
    'v2-b29': {
      multipleChoice: [
        {question:'Tính (−12,245) + (−8,235).',options:['−4,01','−20,38','−20,48','20,48'],answer:2,explanation:'Cộng hai số âm: −(12,245 + 8,235) = −20,480 = −20,48.',source:{exercise:'7.5a',page:34}},
        {question:'Tính (−8,451) + 9,79.',options:['18,241','1,439','1,349','1,339'],answer:3,explanation:'9,790 − 8,451 = 1,339; số dương có giá trị tuyệt đối lớn hơn.',source:{exercise:'7.5b',page:34}}
      ],
      trueFalse: [
        {statement:'(−0,325) × (−2,35) = 0,76375.',answer:true,explanation:'Hai số âm nhân nhau được số dương; 325 × 235 = 76 375, đặt 5 chữ số thập phân được 0,76375.',source:{exercise:'7.6b',page:34}},
        {statement:'Nhân −4,125 với 0,01 được −412,5.',answer:false,explanation:'Nhân 0,01 dịch dấu phẩy sang trái 2 hàng, kết quả −0,04125.',source:{exercise:'7.7a',page:34}}
      ],
      shortAnswer: [
        {question:'Tính (−11,254) − (−7,35).',accepted:['-3,904','-3.904','−3,904','−3.904'],explanation:'−11,254 + 7,350 = −(11,254 − 7,350) = −3,904.',source:{exercise:'7.5c',page:34}},
        {question:'Nước đá ở −4,5°C phải tăng thêm bao nhiêu độ C để đạt nhiệt độ nóng chảy 0°C?',accepted:['4,5','4.5'],explanation:'Độ tăng nhiệt độ = 0 − (−4,5) = 4,5°C.',source:{exercise:'7.10',page:34}}
      ]
    },
    'v1-b11': {
      multipleChoice: [
        {question:'ƯCLN(40, 70) bằng bao nhiêu?',options:['5','20','10','280'],answer:2,explanation:'40 = 2³ × 5, 70 = 2 × 5 × 7; ƯCLN = 2 × 5 = 10.',source:{exercise:'2.31a',page:48}},
        {question:'Rút gọn 50/85 về phân số tối giản.',options:['5/8','5/17','10/15','10/17'],answer:3,explanation:'ƯCLN(50, 85) = 5; chia cả tử và mẫu cho 5 được 10/17.',source:{exercise:'2.34a',page:48}}
      ],
      trueFalse: [
        {statement:'ƯCLN(55, 77) = 11.',answer:true,explanation:'55 = 5 × 11, 77 = 7 × 11 nên ước chung lớn nhất là 11.',source:{exercise:'2.31b',page:48}},
        {statement:'23/81 chưa phải phân số tối giản.',answer:false,explanation:'23 là số nguyên tố và không chia hết 81; ƯCLN(23, 81) = 1 nên phân số đã tối giản.',source:{exercise:'2.34b',page:48}}
      ],
      shortAnswer: [
        {question:'Tìm ƯCLN(72, 96).',accepted:['24'],explanation:'72 = 2³ × 3², 96 = 2⁵ × 3; ƯCLN = 2³ × 3 = 24.',source:{exercise:'2.33b',page:48}},
        {question:'30 và 45 có bao nhiêu ước chung tự nhiên?',accepted:['4'],explanation:'ƯCLN(30, 45) = 15; các ước của 15 là 1, 3, 5, 15 nên có 4 ước chung.',source:{exercise:'2.30a',page:48}}
      ]
    },
    'v2-b30': {
      multipleChoice: [
        {question:'Làm tròn 387,0094 đến hàng phần mười.',options:['387,0','387,1','387,01','388,0'],answer:0,explanation:'Chữ số hàng phần trăm là 0 < 5 nên giữ hàng phần mười 0, được 387,0.',source:{exercise:'7.12a',page:37}},
        {question:'Chia đều thanh gỗ dài 6,32 m thành 4 đoạn. Độ dài mỗi đoạn làm tròn đến hàng phần mười là bao nhiêu mét?',options:['1,5','1,6','1,58','1,7'],answer:1,explanation:'6,32 : 4 = 1,58 m; hàng phần trăm 8 ≥ 5 nên làm tròn thành 1,6 m.',source:{exercise:'7.14',page:37}}
      ],
      trueFalse: [
        {statement:'387,0094 làm tròn đến hàng trăm được 400.',answer:true,explanation:'Hàng chục là 8 ≥ 5 nên tăng hàng trăm từ 3 lên 4 và thay phần còn lại bằng 0.',source:{exercise:'7.12b',page:37}},
        {statement:'An có 150 000 đồng. Mua 15 vở giá 5 400 đồng/quyển, 5 bút bi giá 2 800 đồng/chiếc và 10 bút chì giá 3 000 đồng/chiếc sẽ thiếu tiền.',answer:false,explanation:'Tổng tiền là 81 000 + 14 000 + 30 000 = 125 000 < 150 000 nên An đủ tiền.',source:{exercise:'7.16',page:37}}
      ],
      shortAnswer: [
        {question:'Thanh gỗ 6,32 m chia đều thành 4 đoạn. Độ dài chính xác mỗi đoạn là bao nhiêu mét?',accepted:['1,58','1.58'],explanation:'Độ dài mỗi đoạn = 6,32 : 4 = 1,58 m.',source:{exercise:'7.14',page:37}},
        {question:'An mua 15 vở giá 5 400 đồng/quyển, 5 bút bi giá 2 800 đồng/chiếc và 10 bút chì giá 3 000 đồng/chiếc. Tổng số tiền là bao nhiêu đồng?',accepted:['125000','125 000'],explanation:'15 × 5 400 + 5 × 2 800 + 10 × 3 000 = 81 000 + 14 000 + 30 000 = 125 000 đồng.',source:{exercise:'7.16',page:37}}
      ]
    },
    'v2-b31': {
      multipleChoice: [
        {question:'Tính 25% của 8.',options:['0,25','32','2','4'],answer:2,explanation:'8 × 25/100 = 8/4 = 2.',source:{exercise:'7.17a',page:40}},
        {question:'Điện thoại giá niêm yết 625 nghìn đồng được giảm 10%. Số tiền được giảm là bao nhiêu nghìn đồng?',options:['6,25','562,5','60','62,5'],answer:3,explanation:'Số tiền giảm = 625 × 10/100 = 62,5 nghìn đồng.',source:{exercise:'7.19',page:40}}
      ],
      trueFalse: [
        {statement:'7,5% của 180 bằng 13,5.',answer:true,explanation:'180 × 7,5/100 = 1,8 × 7,5 = 13,5.',source:{exercise:'7.17b',page:40}},
        {statement:'Gửi 150 triệu đồng với lãi suất 7,4% một năm, sau một năm tổng vốn và lãi là 157,4 triệu đồng.',answer:false,explanation:'Tiền lãi = 150 × 7,4/100 = 11,1 triệu; tổng là 161,1 triệu đồng.',source:{exercise:'7.18',page:40}}
      ],
      shortAnswer: [
        {question:'Gửi 150 triệu đồng với lãi suất 7,4% một năm. Sau một năm nhận cả vốn lẫn lãi bao nhiêu triệu đồng?',accepted:['161,1','161.1'],explanation:'150 + 150 × 0,074 = 150 + 11,1 = 161,1 triệu đồng.',source:{exercise:'7.18',page:40}},
        {question:'Điện thoại giá niêm yết 625 nghìn đồng được giảm 10%. Giá phải trả là bao nhiêu nghìn đồng?',accepted:['562,5','562.5'],explanation:'625 × (1 − 10/100) = 625 × 0,9 = 562,5 nghìn đồng.',source:{exercise:'7.19',page:40}}
      ]
    },
    'v1-b12': {
      multipleChoice: [
        {question:'Tìm BCNN(30, 45).',options:['90','15','135','1 350'],answer:0,explanation:'30 = 2 × 3 × 5, 45 = 3² × 5; BCNN = 2 × 3² × 5 = 90.',source:{exercise:'2.38a',page:53}},
        {question:'Số tự nhiên nhỏ nhất khác 0 chia hết cho cả 28 và 32 là bao nhiêu?',options:['56','224','896','112'],answer:1,explanation:'28 = 2² × 7, 32 = 2⁵; BCNN = 2⁵ × 7 = 224.',source:{exercise:'2.39',page:53}}
      ],
      trueFalse: [
        {statement:'Lớp 6A có từ 30 đến 40 học sinh, xếp 3, 4 hoặc 9 hàng đều vừa đủ. Lớp có 36 học sinh.',answer:true,explanation:'BCNN(3, 4, 9) = 36; bội duy nhất của 36 trong khoảng 30 đến 40 là 36.',source:{exercise:'2.40',page:53}},
        {statement:'Cứ 2 ngày Hà dắt cún đi dạo, cứ 7 ngày tắm cho cún. Nếu hôm nay làm cả hai việc thì sau ít nhất 9 ngày lại làm cả hai.',answer:false,explanation:'Thời gian lặp lại là BCNN(2, 7) = 14 ngày, không phải 2 + 7 = 9.',source:{exercise:'2.42',page:53}}
      ],
      shortAnswer: [
        {question:'Hai đội trồng số cây bằng nhau: đội I mỗi người trồng 8 cây, đội II mỗi người trồng 11 cây. Mỗi đội trồng từ 100 đến 200 cây. Mỗi đội trồng bao nhiêu cây?',accepted:['176'],explanation:'Số cây là bội chung của 8 và 11. BCNN = 88; bội duy nhất trong khoảng 100 đến 200 là 176.',source:{exercise:'2.41',page:53}},
        {question:'Tìm BCNN(18, 27, 45).',accepted:['270'],explanation:'18 = 2 × 3², 27 = 3³, 45 = 3² × 5; BCNN = 2 × 3³ × 5 = 270.',source:{exercise:'2.38b',page:53}}
      ]
    },
    'v1-b13': {
      multipleChoice: [
        {question:'Độ sâu lớn nhất của vịnh Thái Lan là 80 m dưới mực nước biển. Số nguyên nào biểu diễn độ cao đó so với mực nước biển?',options:['80','−45','−80','45'],answer:2,explanation:'Vị trí dưới mực nước biển được biểu diễn bằng số âm, nên độ cao là −80 m.',source:{exercise:'3.2a',page:61}},
        {question:'Trong các số −3, +4, 7, −7, 0, −1, +15, −8, 25, số nhỏ nhất là số nào?',options:['−7','0','−3','−8'],answer:3,explanation:'Trong các số âm, −8 có giá trị tuyệt đối lớn nhất nên nhỏ nhất; mọi số âm nhỏ hơn 0 và số dương.',source:{exercise:'3.6',page:61}}
      ],
      trueFalse: [
        {statement:'−39 lớn hơn −54.',answer:true,explanation:'39 < 54 nên −39 > −54.',source:{exercise:'3.7a',page:61}},
        {statement:'−3 179 nhỏ hơn −3 279.',answer:false,explanation:'3 179 < 3 279 nên −3 179 > −3 279.',source:{exercise:'3.7b',page:61}}
      ],
      shortAnswer: [
        {question:'Nhiệt độ trung bình tháng 1 ở Siberia là 25°C dưới 0°C. Viết nhiệt độ bằng một số nguyên (đơn vị độ C).',accepted:['-25','−25'],explanation:'25°C dưới 0°C là 0 − 25 = −25°C.',source:{exercise:'3.2b',page:61}},
        {question:'Trong các số −3, +4, 7, −7, 0, −1, +15, −8, 25, số lớn nhất là bao nhiêu?',accepted:['25'],explanation:'Các số dương là 4, 7, 15, 25; 25 lớn nhất và lớn hơn cả 0, các số âm.',source:{exercise:'3.6',page:61}}
      ]
    },
    'v2-b32': {
      multipleChoice: [
        {question:'Hai đường thẳng a, b cắt nhau tại P; A thuộc a nhưng không thuộc b, B thuộc b nhưng không thuộc a. Điểm nào thuộc cả hai đường thẳng?',options:['P','A','B','Không có điểm nào'],answer:0,explanation:'Giao điểm P thuộc cả a và b; A, B mỗi điểm chỉ thuộc một trong hai đường thẳng.',source:{exercise:'8.1a',page:47}},
        {question:'Bốn điểm phân biệt A, B, C, D cùng nằm trên một đường thẳng. Có bao nhiêu bộ ba điểm thẳng hàng?',options:['3','4','6','2'],answer:1,explanation:'Có bốn bộ ba: ABC, ABD, ACD, BCD.',source:{exercise:'8.3',page:47}}
      ],
      trueFalse: [
        {statement:'Hai đường thẳng a, b cắt nhau tại P; A thuộc a nhưng không thuộc b, B thuộc b nhưng không thuộc a. Khi đó A ∈ b.',answer:false,explanation:'Theo vị trí đã cho, A chỉ thuộc a và không thuộc b, nên A ∉ b.',source:{exercise:'8.1b',page:47}},
        {statement:'Bốn điểm phân biệt A, B, C, D nằm trên cùng một đường thẳng thì A, C, D thẳng hàng.',answer:true,explanation:'A, C, D đều thuộc đường thẳng chứa cả bốn điểm nên là một bộ ba thẳng hàng.',source:{exercise:'8.3',page:47}}
      ],
      shortAnswer: [
        {question:'A, B, C là ba điểm phân biệt thẳng hàng; S không thuộc đường thẳng ABC. Trong bốn điểm đó có bao nhiêu bộ ba thẳng hàng?',accepted:['1'],explanation:'Chỉ có bộ ba ABC. Mỗi bộ ba chứa S và hai điểm trong A, B, C đều không thẳng hàng.',source:{exercise:'8.2a',page:47}},
        {question:'Bốn điểm phân biệt A, B, C, D cùng nằm trên một đường thẳng. Có bao nhiêu đường thẳng phân biệt đi qua hai trong bốn điểm?',accepted:['1'],explanation:'Mọi cặp trong bốn điểm xác định cùng một đường thẳng chứa A, B, C, D.',source:{exercise:'8.3',page:47}}
      ]
    },
    'v2-b33': {
      multipleChoice: [
        {question:'C nằm trên tia Ax, B nằm trên tia Cx và A, B, C phân biệt. Điểm nào nằm giữa hai điểm còn lại?',options:['A','B','C','Không có điểm nào'],answer:2,explanation:'C nằm về hướng x từ A, B tiếp tục về hướng x từ C nên thứ tự là A, C, B.',source:{exercise:'8.8',page:50}},
        {question:'C nằm trên tia Ax, B nằm trên tia Cx và A, B, C phân biệt. Tia đối của tia Cx là tia nào?',options:['CB','AB','BC','CA'],answer:3,explanation:'A và B nằm khác phía đối với C; tia CA cùng gốc C và ngược hướng với Cx.',source:{exercise:'8.8',page:50}}
      ],
      trueFalse: [
        {statement:'C nằm trên tia Ax, B nằm trên tia Cx và A, B, C phân biệt. Điểm A nằm trên tia BC.',answer:true,explanation:'Thứ tự A, C, B; tia BC đi từ B qua C theo hướng về A nên chứa A.',source:{exercise:'8.8',page:50}},
        {statement:'C nằm trên tia Ax, B nằm trên tia Cx và A, B, C phân biệt. Hai tia CB và BC là hai tia đối nhau.',answer:false,explanation:'CB có gốc C, BC có gốc B. Hai tia đối nhau phải cùng gốc.',source:{exercise:'8.8',page:50}}
      ],
      shortAnswer: [
        {question:'Cho ba điểm A, B, C không thẳng hàng. Có bao nhiêu tia có gốc là một trong ba điểm và đi qua một điểm khác trong ba điểm?',accepted:['6'],explanation:'Các tia là AB, AC, BA, BC, CA, CB; chúng phân biệt do ba điểm không thẳng hàng.',source:{exercise:'8.9a',page:50}},
        {question:'Cho ba điểm A, B, C không thẳng hàng. Hai tia AB và CB có bao nhiêu điểm chung?',accepted:['1'],explanation:'Hai đường thẳng AB và CB chỉ cắt nhau tại B; B thuộc cả hai tia nên có đúng 1 điểm chung.',source:{exercise:'8.9b',page:50}}
      ]
    },
    'v1-b14': {
      multipleChoice: [
        {question:'Tính (−7) + (−2).',options:['−9','−5','5','14'],answer:0,explanation:'Cộng hai số âm: −(7 + 2) = −9.',source:{exercise:'3.9a',page:66}},
        {question:'Tính 9 − (−2).',options:['7','11','−7','18'],answer:1,explanation:'Trừ số âm là cộng số đối: 9 + 2 = 11.',source:{exercise:'3.12a',page:66}}
      ],
      trueFalse: [
        {statement:'(−10) + 4 = −6.',answer:true,explanation:'10 > 4 nên tổng âm, có giá trị tuyệt đối 10 − 4 = 6.',source:{exercise:'3.10c',page:66}},
        {statement:'(−7) − 4 = −3.',answer:false,explanation:'(−7) − 4 = (−7) + (−4) = −11.',source:{exercise:'3.12b',page:66}}
      ],
      shortAnswer: [
        {question:'Tính 27 − 30.',accepted:['-3','−3'],explanation:'27 − 30 = −(30 − 27) = −3.',source:{exercise:'3.12c',page:66}},
        {question:'Tính (−63) − (−15).',accepted:['-48','−48'],explanation:'(−63) − (−15) = −63 + 15 = −48.',source:{exercise:'3.12d',page:66}}
      ]
    },
    'v2-b34': {
      multipleChoice: [
        {question:'Thước bị gãy, A trùng vạch 3 cm và B trùng vạch 12 cm. Độ dài AB bằng bao nhiêu xentimét?',options:['15','12','9','3'],answer:2,explanation:'Độ dài là hiệu hai vị trí trên thước: 12 − 3 = 9 cm.',source:{exercise:'8.11',page:54}},
        {question:'Nam đi 18 bước hết chiều dài lớp học, mỗi bước khoảng 0,6 m. Lớp dài khoảng bao nhiêu mét?',options:['18,6','3','30','10,8'],answer:3,explanation:'18 × 0,6 = 10,8 m.',source:{exercise:'8.12',page:54}}
      ],
      trueFalse: [
        {statement:'M, N nằm trên đường tròn tâm O bán kính 2 cm thì OM = ON = 2 cm.',answer:true,explanation:'OM và ON đều là bán kính của cùng đường tròn nên cùng bằng 2 cm.',source:{exercise:'8.10',page:54}},
        {statement:'Cây bị gãy ngọn dài 1,75 m, thân còn lại dài 3 m. Trước khi gãy, cây cao 1,25 m.',answer:false,explanation:'Chiều cao ban đầu là tổng hai phần: 3 + 1,75 = 4,75 m, không phải hiệu.',source:{exercise:'8.14',page:54}}
      ],
      shortAnswer: [
        {question:'Ngọn cây bị gãy dài 1,75 m, thân còn lại dài 3 m. Trước khi gãy cây cao bao nhiêu mét?',accepted:['4,75','4.75'],explanation:'Chiều cao ban đầu = 1,75 + 3 = 4,75 m.',source:{exercise:'8.14',page:54}},
        {question:'M nằm trên đường tròn tâm O bán kính 2 cm. OM dài bao nhiêu milimét?',accepted:['20'],explanation:'OM = 2 cm; 1 cm = 10 mm nên OM = 20 mm.',source:{exercise:'8.10',page:54}}
      ]
    },
    'v2-b35': {
      multipleChoice: [
        {question:'I là trung điểm của AB, IA = 4,5 cm. AB dài bao nhiêu xentimét?',options:['9','2,25','4,5','13,5'],answer:0,explanation:'IA = IB = AB/2 nên AB = 2 × 4,5 = 9 cm.',source:{exercise:'8.16',page:56}},
        {question:'C là trung điểm AB, D là trung điểm AC, CD = 2 cm. AB dài bao nhiêu xentimét?',options:['4','8','6','2'],answer:1,explanation:'AC = 2 × CD = 4 cm; AB = 2 × AC = 8 cm.',source:{exercise:'8.17',page:56}}
      ],
      trueFalse: [
        {statement:'C là trung điểm AB, D là trung điểm AC, CD = 2 cm. Khi đó AD = 2 cm.',answer:true,explanation:'D là trung điểm AC nên AD = DC = 2 cm.',source:{exercise:'8.17',page:56}},
        {statement:'I là trung điểm AB, IA = 4,5 cm. Khi đó IB = 9 cm.',answer:false,explanation:'Hai nửa bằng nhau nên IB = IA = 4,5 cm; 9 cm là độ dài AB.',source:{exercise:'8.16',page:56}}
      ],
      shortAnswer: [
        {question:'C là trung điểm AB, D là trung điểm AC, CD = 2 cm. AC dài bao nhiêu xentimét?',accepted:['4'],explanation:'AC = AD + DC = 2 + 2 = 4 cm.',source:{exercise:'8.17',page:56}},
        {question:'C là trung điểm AB, D là trung điểm AC, CD = 2 cm. DB dài bao nhiêu xentimét?',accepted:['6'],explanation:'AC = 4 cm; CB = AC = 4 cm. D, C, B theo thứ tự đó nên DB = DC + CB = 2 + 4 = 6 cm.',source:{exercise:'8.17',page:56}}
      ]
    },
    'v1-b15': {
      multipleChoice: [
        {question:'Tính 214 − (−36) + (−305).',options:['−127','−55','−19','91'],answer:1,explanation:'214 + 36 − 305 = 250 − 305 = −55.',source:{exercise:'3.19b',page:68}},
        {question:'Tính 125 − (115 − 99).',options:['−89','9','109','339'],answer:2,explanation:'125 − 115 + 99 = 10 + 99 = 109.',source:{exercise:'3.20b',page:68}}
      ],
      trueFalse: [
        {statement:'21 − 22 + 23 − 24 = −2.',answer:true,explanation:'(21 − 22) + (23 − 24) = −1 − 1 = −2.',source:{exercise:'3.20a',page:68}},
        {statement:'232 − (581 + 132 − 331) = 232 − 581 + 132 − 331.',answer:false,explanation:'Dấu trừ trước ngoặc đổi dấu tất cả số hạng: 232 − 581 − 132 + 331 = −150.',source:{exercise:'3.22a',page:68}}
      ],
      shortAnswer: [
        {question:'Tính (56 − 27) − (11 + 28 − 16).',accepted:['6'],explanation:'Ngoặc đầu bằng 29, ngoặc sau bằng 23; hiệu 29 − 23 = 6.',source:{exercise:'3.21a',page:68}},
        {question:'Tính (23 + x) − (56 − x) với x = 7.',accepted:['-19','−19'],explanation:'23 + x − 56 + x = 2x − 33; với x = 7 được 14 − 33 = −19.',source:{exercise:'3.23a',page:68}}
      ]
    },
    'v1-b16': {
      multipleChoice: [
        {question:'Tính 24 × (−25).',options:['−49','−500','−625','−600'],answer:3,explanation:'Hai số khác dấu nên tích âm; 24 × 25 = 600, kết quả −600.',source:{exercise:'3.32a',page:72}},
        {question:'Tính (−298) × (−4).',options:['1 192','1 182','1 202','302'],answer:0,explanation:'Hai số âm nhân nhau cho tích dương; 298 × 4 = 1 192.',source:{exercise:'3.33a',page:72}}
      ],
      trueFalse: [
        {statement:'Tích có ba thừa số âm và các thừa số còn lại dương thì mang dấu âm.',answer:true,explanation:'Hai thừa số âm đầu nhân được số dương; nhân thêm thừa số âm thứ ba được số âm.',source:{exercise:'3.34a',page:72}},
        {statement:'Biết n × m = 36 với n, m tự nhiên thì (−n) × (−m) = −36.',answer:false,explanation:'Hai số âm nhân nhau cho tích dương: (−n) × (−m) = n × m = 36.',source:{exercise:'3.36',page:72}}
      ],
      shortAnswer: [
        {question:'Tính (−15) × 12.',accepted:['-180','−180'],explanation:'15 × 12 = 180; hai thừa số khác dấu nên kết quả −180.',source:{exercise:'3.32b',page:72}},
        {question:'Tính 4 × (1 930 + 2 019) + 4 × (−2 019).',accepted:['7720','7 720'],explanation:'Đặt 4 làm thừa số chung: 4 × (1 930 + 2 019 − 2 019) = 4 × 1 930 = 7 720.',source:{exercise:'3.35a',page:72}}
      ]
    },
    'v1-b17': {
      multipleChoice: [
        {question:'Tính 297 : (−3).',options:['−97','−99','−100','−891'],answer:1,explanation:'297 : 3 = 99; số bị chia và số chia khác dấu nên thương −99.',source:{exercise:'3.39a',page:74}},
        {question:'Tính (−396) : (−12).',options:['32','34','33','3 300'],answer:2,explanation:'Hai số cùng dấu nên thương dương; 12 × 33 = 396.',source:{exercise:'3.39b',page:74}}
      ],
      trueFalse: [
        {statement:'−50 có ước nguyên là −5.',answer:true,explanation:'−50 = (−5) × 10 nên −50 chia hết cho −5.',source:{exercise:'3.40a',page:74}},
        {statement:'0 là một ước nguyên của 30.',answer:false,explanation:'Một ước phải khác 0; phép chia 30 cho 0 không xác định.',source:{exercise:'3.40a',page:74}}
      ],
      shortAnswer: [
        {question:'Tính (−600) : 15.',accepted:['-40','−40'],explanation:'600 : 15 = 40; hai số khác dấu nên thương là −40.',source:{exercise:'3.39c',page:74}},
        {question:'Có bao nhiêu ước chung nguyên của 30 và 42?',accepted:['8'],explanation:'Các ước chung dương là 1, 2, 3, 6; thêm số đối −1, −2, −3, −6 được 8 ước chung.',source:{exercise:'3.40b',page:74}}
      ]
    },
    'v1-b18': {
      multipleChoice: [
        {question:'Sáu ngôi nhà ở sáu đỉnh của một hình lục giác đều. Đặt trạm biến áp ở đâu để cách đều sáu nhà?',options:['Một đỉnh','Trung điểm một cạnh','Tâm hình lục giác đều','Một điểm bất kỳ trên một cạnh'],answer:2,explanation:'Tâm hình lục giác đều là giao điểm các đường chéo nối đỉnh đối diện; sáu đoạn nối tâm với các đỉnh bằng nhau.',source:{exercise:'4.8',page:82}},
        {question:'Vẽ hình tam giác đều có cạnh 2 cm. Tổng độ dài ba cạnh là bao nhiêu xentimét?',options:['4','8','2','6'],answer:3,explanation:'Tam giác đều có ba cạnh bằng nhau, tổng là 2 + 2 + 2 = 6 cm.',source:{exercise:'4.2',page:81}}
      ],
      trueFalse: [
        {statement:'Hình vuông cạnh 5 cm có cả bốn cạnh cùng dài 5 cm.',answer:true,explanation:'Bốn cạnh của hình vuông bằng nhau; với một cạnh 5 cm thì các cạnh còn lại cũng 5 cm.',source:{exercise:'4.3',page:81}},
        {statement:'Tam giác đều cạnh 2 cm có một cạnh dài 4 cm.',answer:false,explanation:'Cả ba cạnh đều dài 2 cm; không có cạnh nào dài 4 cm.',source:{exercise:'4.2',page:81}}
      ],
      shortAnswer: [
        {question:'Vẽ hình vuông cạnh 5 cm. Tổng độ dài bốn cạnh là bao nhiêu xentimét?',accepted:['20'],explanation:'Bốn cạnh bằng nhau nên tổng là 4 × 5 = 20 cm.',source:{exercise:'4.3',page:81}},
        {question:'Một hình vuông được chia thành lưới 3 × 3 ô vuông nhỏ bằng nhau. A là góc dưới bên trái, B là góc trên bên phải. Kiến chỉ đi theo đường chéo từng ô nhỏ. Ít nhất phải đi qua bao nhiêu đường chéo ô nhỏ để từ A đến B?',accepted:['3'],explanation:'Mỗi đường chéo tăng tối đa một cột và một hàng. Cần tăng 3 cột, 3 hàng nên ít nhất 3 đoạn; đi chéo lên phải liên tiếp 3 lần đạt B.',source:{exercise:'4.6',page:82}}
      ]
    },
    'v1-b19': {
      multipleChoice: [
        {question:'Hình chữ nhật có hai cạnh kề dài 6 cm và 4 cm. Chu vi là bao nhiêu xentimét?',options:['20','24','10','16'],answer:0,explanation:'Hai cặp cạnh đối bằng nhau nên chu vi 6 + 4 + 6 + 4 = 20 cm.',source:{exercise:'4.9',page:89}},
        {question:'Hình thoi có cạnh 4 cm. Tổng độ dài bốn cạnh bằng bao nhiêu xentimét?',options:['8','16','12','20'],answer:1,explanation:'Bốn cạnh hình thoi bằng nhau nên tổng là 4 × 4 = 16 cm.',source:{exercise:'4.10',page:89}}
      ],
      trueFalse: [
        {statement:'Trong hình bình hành ABCD, hai đường chéo AC, BD cắt nhau tại I thì IA = IC và IB = ID.',answer:true,explanation:'Hai đường chéo hình bình hành cắt nhau tại trung điểm mỗi đường nên I chia đôi cả AC và BD.',source:{exercise:'4.13',page:89}},
        {statement:'Hình bình hành có hai cạnh kề 6 cm và 3 cm thì bốn cạnh đều dài 6 cm.',answer:false,explanation:'Các cạnh đối bằng nhau, nên độ dài bốn cạnh lần lượt là 6, 3, 6, 3 cm.',source:{exercise:'4.11',page:89}}
      ],
      shortAnswer: [
        {question:'Vẽ hình bình hành có hai cạnh kề 6 cm và 3 cm. Chu vi là bao nhiêu xentimét?',accepted:['18'],explanation:'Chu vi = 6 + 3 + 6 + 3 = 18 cm.',source:{exercise:'4.11',page:89}},
        {question:'Cắt một hình thoi theo cả hai đường chéo như hướng dẫn ghép hình chữ nhật. Thu được bao nhiêu mảnh?',accepted:['4'],explanation:'Hai đường chéo cắt nhau bên trong hình thoi và chia hình thành bốn tam giác, tức 4 mảnh.',source:{exercise:'4.14',page:89}}
      ]
    },
    'v2-b36': {
      multipleChoice: [
        {question:'Cho ba tia phân biệt chung gốc Oa, Ob, Oc, không có hai tia đối nhau. Có bao nhiêu góc có hai cạnh là hai trong ba tia?',options:['1','2','3','6'],answer:2,explanation:'Các cặp tia tạo ba góc aOb, aOc, bOc; đổi thứ tự hai cạnh không tạo góc mới.',source:{exercise:'8.28',page:60}},
        {question:'Hai điểm phân biệt A, B thuộc đường thẳng xy. Hai tia Ax, Ay tạo thành góc gì?',options:['Góc nhọn','Góc vuông','Góc tù','Góc bẹt'],answer:3,explanation:'Ax và Ay là hai tia đối nhau vì A nằm trên đường thẳng xy, nên góc xAy là góc bẹt.',source:{exercise:'8.26',page:60}}
      ],
      trueFalse: [
        {statement:'Hai điểm phân biệt A, B thuộc đường thẳng xy thì góc xBy là góc bẹt.',answer:true,explanation:'Bx và By cùng gốc B, ngược hướng trên đường thẳng xy nên tạo góc bẹt.',source:{exercise:'8.26',page:60}},
        {statement:'Ba tia phân biệt Oa, Ob, Oc cùng gốc, không có hai tia đối nhau, tạo thành sáu góc khác nhau.',answer:false,explanation:'Có ba cặp tia không kể thứ tự: (Oa, Ob), (Oa, Oc), (Ob, Oc), nên chỉ có 3 góc.',source:{exercise:'8.28',page:60}}
      ],
      shortAnswer: [
        {question:'Hai điểm phân biệt A, B thuộc đường thẳng xy. Có bao nhiêu góc bẹt có đỉnh A hoặc B và hai cạnh theo đường thẳng xy?',accepted:['2'],explanation:'Một góc xAy đỉnh A và một góc xBy đỉnh B, tổng cộng 2 góc bẹt.',source:{exercise:'8.26',page:60}},
        {question:'Ba tia phân biệt Oa, Ob, Oc cùng gốc, không có hai tia đối nhau. Có bao nhiêu góc trong số các góc tạo bởi ba tia có một cạnh Oa?',accepted:['2'],explanation:'Oa ghép với Ob tạo aOb, ghép với Oc tạo aOc, nên có 2 góc.',source:{exercise:'8.28',page:60}}
      ]
    },
    'v2-b37': {
      multipleChoice: [
        {question:'Cho các góc A = 63°, M = 135°, B = 91°, T = 179°. Góc nào là góc nhọn?',options:['A','M','B','T'],answer:0,explanation:'Góc nhọn nhỏ hơn 90°; chỉ 63° < 90°.',source:{exercise:'8.31',page:64}},
        {question:'Cho các góc A = 63°, M = 135°, B = 91°, T = 179°. Góc nào có số đo lớn nhất?',options:['M','T','A','B'],answer:1,explanation:'63 < 91 < 135 < 179 nên góc T lớn nhất.',source:{exercise:'8.31',page:64}}
      ],
      trueFalse: [
        {statement:'Góc B có số đo 91° là góc tù.',answer:true,explanation:'90° < 91° < 180° nên B là góc tù.',source:{exercise:'8.31',page:64}},
        {statement:'Góc T có số đo 179° là góc bẹt.',answer:false,explanation:'Góc bẹt phải đúng 180°; 179° nhỏ hơn 180° và lớn hơn 90° nên là góc tù.',source:{exercise:'8.31',page:64}}
      ],
      shortAnswer: [
        {question:'Trong các góc có số đo 63°, 135°, 91°, 179°, có bao nhiêu góc tù?',accepted:['3'],explanation:'135°, 91°, 179° đều nằm giữa 90° và 180°, nên có 3 góc tù.',source:{exercise:'8.31',page:64}},
        {question:'Trong các góc có số đo 63°, 135°, 91°, 179°, có bao nhiêu góc vuông?',accepted:['0'],explanation:'Góc vuông có số đo 90°; không góc nào trong bốn góc bằng 90°.',source:{exercise:'8.31',page:64}}
      ]
    },
    'v1-b20': {
      multipleChoice: [
        {question:'Hình chữ nhật ABCD có AB = 4 cm, BC = 6 cm. Diện tích bằng bao nhiêu xentimét vuông?',options:['10','20','24','48'],answer:2,explanation:'Diện tích hình chữ nhật = 4 × 6 = 24 cm².',source:{exercise:'4.16',page:94}},
        {question:'Hình thoi MNPQ có cạnh MN = 6 cm. Chu vi bằng bao nhiêu xentimét?',options:['12','18','36','24'],answer:3,explanation:'Bốn cạnh hình thoi cùng dài 6 cm nên chu vi = 4 × 6 = 24 cm.',source:{exercise:'4.17',page:94}}
      ],
      trueFalse: [
        {statement:'Khu vườn hình chữ nhật dài 15 m, rộng 10 m, cổng rộng 1/3 chiều dài. Phần hàng rào dài 45 m.',answer:true,explanation:'Chu vi = 2 × (15 + 10) = 50 m; cổng rộng 15/3 = 5 m; hàng rào dài 50 − 5 = 45 m.',source:{exercise:'4.18',page:94}},
        {statement:'Lát phòng 3 m × 9 m bằng gạch vuông cạnh 30 cm cần 30 viên (không tính hao hụt).',answer:false,explanation:'Diện tích phòng 27 m²; mỗi viên 0,3 × 0,3 = 0,09 m². Cần 27/0,09 = 300 viên.',source:{exercise:'4.22',page:94}}
      ],
      shortAnswer: [
        {question:'Hình chữ nhật có hai cạnh kề 4 cm và 6 cm. Chu vi bằng bao nhiêu xentimét?',accepted:['20'],explanation:'Chu vi = 2 × (4 + 6) = 20 cm.',source:{exercise:'4.16',page:94}},
        {question:'Lát căn phòng rộng 3 m, dài 9 m bằng gạch vuông cạnh 30 cm. Cần bao nhiêu viên, không tính hao hụt?',accepted:['300'],explanation:'Theo chiều rộng cần 300/30 = 10 viên, theo chiều dài cần 900/30 = 30 viên; tổng 10 × 30 = 300 viên.',source:{exercise:'4.22',page:94}}
      ]
    },
    'v2-b38': {
      multipleChoice: [
        {question:'Bản tin ngày 18-3-2020 nêu ca mắc mới: Hà Nội 20, Bình Thuận 9, Thành phố Hồ Chí Minh 9. Địa phương nào có nhiều ca nhất?',options:['Hà Nội','Bình Thuận','Thành phố Hồ Chí Minh','Ba địa phương bằng nhau'],answer:0,explanation:'20 > 9 nên Hà Nội có số ca mắc mới nhiều nhất trong ba địa phương.',source:{exercise:'9.2',page:72}},
        {question:'Trong các dữ liệu: cân nặng trẻ sơ sinh (gam), quốc tịch học sinh, chiều cao trung bình cây (mét), dữ liệu nào không phải số liệu?',options:['Cân nặng','Quốc tịch','Chiều cao','Cả ba đều là số liệu'],answer:1,explanation:'Cân nặng và chiều cao được ghi bằng số; quốc tịch là tên quốc gia, không phải số liệu.',source:{exercise:'9.1',page:72}}
      ],
      trueFalse: [
        {statement:'Chiều cao trung bình của các loại cây thân gỗ, tính bằng mét, là số liệu.',answer:true,explanation:'Chiều cao là đại lượng đo được và biểu diễn bằng số kèm đơn vị mét.',source:{exercise:'9.1',page:72}},
        {statement:'Dãy thủ đô của các quốc gia châu Á gồm Hà Nội, Bắc Kinh, Paris, Tokyo, Đà Nẵng hoàn toàn hợp lí.',answer:false,explanation:'Paris là thủ đô nước Pháp ở châu Âu; Đà Nẵng không phải thủ đô quốc gia. Có hai dữ liệu không hợp lí.',source:{exercise:'9.4',page:72}}
      ],
      shortAnswer: [
        {question:'Bản tin ngày 18-3-2020 nêu ca mắc mới: Hà Nội 20, Bình Thuận 9, Thành phố Hồ Chí Minh 9. Tổng của ba địa phương là bao nhiêu ca?',accepted:['38'],explanation:'20 + 9 + 9 = 38 ca.',source:{exercise:'9.2',page:72}},
        {question:'Bản tin ngày 18-3-2020 nêu 60 ca mắc mới trong 12 ngày, trong đó 24 người nước ngoài. Có bao nhiêu ca không phải người nước ngoài?',accepted:['36'],explanation:'60 − 24 = 36 ca không thuộc nhóm người nước ngoài.',source:{exercise:'9.2',page:72}}
      ]
    },
    'v2-b39': {
      multipleChoice: [
        {question:'Biểu đồ bãi đỗ xe có 5 biểu tượng ô tô ở thứ Hai, mỗi biểu tượng ứng với 3 ô tô. Thứ Hai có bao nhiêu ô tô gửi?',options:['5','8','15','10'],answer:2,explanation:'5 × 3 = 15 ô tô.',source:{exercise:'9.8',page:76}},
        {question:'Thứ Sáu nhận 8 tin nhắn. Nếu mỗi biểu tượng phong bì ứng với 2 tin nhắn, cần bao nhiêu biểu tượng?',options:['8','16','6','4'],answer:3,explanation:'Số biểu tượng = 8 : 2 = 4.',source:{exercise:'9.10',page:76}}
      ],
      trueFalse: [
        {statement:'Biểu đồ bãi đỗ xe có 7 biểu tượng ở thứ Ba và 3 ở thứ Tư, mỗi biểu tượng ứng với 3 ô tô. Thứ Ba có nhiều hơn thứ Tư 12 ô tô.',answer:true,explanation:'Chênh lệch là (7 − 3) × 3 = 12 ô tô.',source:{exercise:'9.8',page:76}},
        {statement:'Thứ Năm nhận 2 tin nhắn; mỗi biểu tượng ứng với 2 tin nhắn thì phải vẽ 2 biểu tượng.',answer:false,explanation:'2 : 2 = 1 nên chỉ cần 1 biểu tượng.',source:{exercise:'9.10',page:76}}
      ],
      shortAnswer: [
        {question:'Số tin nhắn từ thứ Hai đến thứ Sáu lần lượt là 6, 4, 4, 2, 8. Tổng cộng bao nhiêu tin nhắn?',accepted:['24'],explanation:'6 + 4 + 4 + 2 + 8 = 24 tin nhắn.',source:{exercise:'9.10',page:76}},
        {question:'Biểu đồ bãi đỗ xe có số biểu tượng từ thứ Hai đến thứ Sáu lần lượt là 5, 7, 3, 4, 6; mỗi biểu tượng ứng với 3 ô tô. Tổng số lượt ô tô gửi là bao nhiêu?',accepted:['75'],explanation:'Tổng số biểu tượng = 5 + 7 + 3 + 4 + 6 = 25; số lượt ô tô = 25 × 3 = 75.',source:{exercise:'9.8',page:76}}
      ]
    },
    'v1-b21': {
      multipleChoice: [
        {question:'Hình lục giác đều có bao nhiêu trục đối xứng?',options:['6','3','12','1'],answer:0,explanation:'Có 3 đường qua các cặp đỉnh đối diện và 3 đường qua trung điểm các cặp cạnh đối diện, tổng cộng 6.',source:{exercise:'5.2',page:102}},
        {question:'Hình thang cân có đáy lớn dài hơn đáy nhỏ. Trục đối xứng là đường nào?',options:['Đường chứa đáy lớn','Đường qua trung điểm hai đáy','Một đường chéo','Đường chứa một cạnh bên'],answer:1,explanation:'Đường nối trung điểm hai đáy vuông góc với chúng và chia hình thang cân thành hai nửa đối xứng.',source:{exercise:'5.1',page:102}}
      ],
      trueFalse: [
        {statement:'Hình thang cân có hai đáy khác độ dài có trục đối xứng vuông góc với hai đáy.',answer:true,explanation:'Trục đối xứng đi qua trung điểm hai đáy, vuông góc với hai đường thẳng song song chứa đáy.',source:{exercise:'5.1',page:102}},
        {statement:'Chữ P in hoa nét khối, gồm một nét đứng và một vòng ở nửa trên bên phải, có trục đối xứng.',answer:false,explanation:'Phản xạ qua đường ngang đưa vòng trên xuống dưới; phản xạ qua đường dọc đưa vòng sang trái. Hình chữ P này không trùng lại.',source:{exercise:'5.3b',page:102}}
      ],
      shortAnswer: [
        {question:'Hình lục giác đều có bao nhiêu trục đối xứng đi qua hai đỉnh đối diện?',accepted:['3'],explanation:'Sáu đỉnh ghép thành 3 cặp đỉnh đối diện; mỗi cặp xác định một trục.',source:{exercise:'5.2',page:102}},
        {question:'Hình lục giác đều có bao nhiêu trục đối xứng đi qua trung điểm hai cạnh đối diện?',accepted:['3'],explanation:'Sáu cạnh ghép thành 3 cặp cạnh đối diện; đường qua trung điểm mỗi cặp là một trục đối xứng.',source:{exercise:'5.2',page:102}}
      ]
    },
    'v1-b22': {
      multipleChoice: [
        {question:'Một hình gồm bốn đường tròn bằng nhau, có tâm nằm ở bốn đỉnh của một hình vuông. Tâm đối xứng của toàn hình ở đâu?',options:['Tâm một đường tròn','Một đỉnh của hình vuông','Tâm hình vuông','Một điểm bất kỳ trên một đường tròn'],answer:2,explanation:'Quay nửa vòng quanh tâm hình vuông đổi từng tâm đường tròn với tâm đối diện; bán kính bằng nhau nên toàn hình giữ nguyên.',source:{exercise:'5.7a',page:107}},
        {question:'Một hình ngũ giác đều có tâm đối xứng không?',options:['Có, tại mọi đỉnh','Có, tại trung điểm một cạnh','Có, tại tâm ngũ giác','Không có tâm đối xứng'],answer:3,explanation:'Quay nửa vòng phải ghép mỗi đỉnh với một đỉnh đối diện, nhưng 5 đỉnh không thể ghép hết thành các cặp. Ngũ giác đều không có tâm đối xứng.',source:{exercise:'5.7d',page:107}}
      ],
      trueFalse: [
        {statement:'Một hình gồm bốn mũi tên bằng nhau hướng lên, xuống, trái, phải, bố trí đối xứng quanh điểm O ở giữa, nhận O làm tâm đối xứng.',answer:true,explanation:'Quay nửa vòng quanh O đổi mũi tên lên với xuống và trái với phải nên hình trùng lại.',source:{exercise:'5.6c',page:107}},
        {statement:'Ba hình chữ nhật bằng nhau có một đỉnh chung O, xếp đều thành ba cánh cách nhau 120°, nhận O làm tâm đối xứng.',answer:false,explanation:'Quay 180° đưa mỗi cánh đến vị trí giữa hai cánh khác, không trùng hình ban đầu; đối xứng quay 120° không phải đối xứng tâm.',source:{exercise:'5.7c',page:107}}
      ],
      shortAnswer: [
        {question:'Mẫu cắt giấy gồm bốn hình bát giác bằng nhau, xếp thành hai hàng, hai cột quanh một lỗ hình vuông ở giữa. Có bao nhiêu hình bát giác trong mẫu?',accepted:['4'],explanation:'Mỗi hàng có 2 bát giác, có 2 hàng nên tổng là 2 × 2 = 4.',source:{exercise:'5.8',page:107}},
        {question:'Hình gồm bốn đường tròn bằng nhau, tâm ở bốn đỉnh hình vuông. Đối xứng qua tâm hình vuông ghép bốn đường tròn thành bao nhiêu cặp?',accepted:['2'],explanation:'Mỗi đường tròn ghép với đường tròn ở đỉnh đối diện; 4 đường tròn tạo 4/2 = 2 cặp.',source:{exercise:'5.7a',page:107}}
      ]
    },
    'v2-b40': {
      multipleChoice: [
        {question:'Thời gian tự học của An từ thứ Hai đến Chủ nhật lần lượt là 80, 100, 60, 80, 120, 90, 0 phút. Ngày nào học nhiều nhất?',options:['Thứ Sáu','Thứ Ba','Thứ Bảy','Thứ Hai'],answer:0,explanation:'120 phút là giá trị lớn nhất, ứng với thứ Sáu.',source:{exercise:'9.11',page:81}},
        {question:'Thời gian tự học của An từ thứ Hai đến Chủ nhật lần lượt là 80, 100, 60, 80, 120, 90, 0 phút. Ngày nào không tự học?',options:['Thứ Tư','Chủ nhật','Thứ Năm','Thứ Bảy'],answer:1,explanation:'Chủ nhật có thời gian 0 phút, tức không tự học.',source:{exercise:'9.12',page:81}}
      ],
      trueFalse: [
        {statement:'An tự học thứ Tư 60 phút và thứ Sáu 120 phút. Thời gian thứ Sáu gấp hai lần thứ Tư.',answer:true,explanation:'120 : 60 = 2 nên thời gian thứ Sáu gấp đôi.',source:{exercise:'9.15',page:81}},
        {statement:'Số bạn thích phim hành động là 6, khoa học viễn tưởng 5, hoạt hình 12, hài 8. Cột phim khoa học viễn tưởng cao hơn cột hành động.',answer:false,explanation:'Hai cột dùng cùng thang đo; 5 < 6 nên cột khoa học viễn tưởng thấp hơn cột hành động.',source:{exercise:'9.17',page:81}}
      ],
      shortAnswer: [
        {question:'Thời gian tự học của An từ thứ Hai đến Chủ nhật lần lượt là 80, 100, 60, 80, 120, 90, 0 phút. Tổng cả tuần là bao nhiêu phút?',accepted:['530'],explanation:'80 + 100 + 60 + 80 + 120 + 90 + 0 = 530 phút.',source:{exercise:'9.13',page:81}},
        {question:'An tự học từ thứ Hai đến thứ Bảy lần lượt 80, 100, 60, 80, 120, 90 phút. Nếu Chủ nhật thêm 50 phút thì cả tuần tự học bao nhiêu phút?',accepted:['580'],explanation:'Tổng sáu ngày là 530 phút; thêm Chủ nhật được 530 + 50 = 580 phút.',source:{exercise:'9.14',page:81}}
      ]
    },
    'v2-b41': {
      multipleChoice: [
        {question:'Số học sinh giỏi Toán của 6A, 6B, 6C, 6D lần lượt là 8, 7, 12, 15. Lớp nào có nhiều nhất?',options:['6A','6C','6D','6B'],answer:2,explanation:'15 > 12 > 8 > 7 nên 6D có số học sinh giỏi Toán nhiều nhất.',source:{exercise:'9.23',page:86}},
        {question:'Số bạn nữ thích bóng đá, cầu lông, cờ vua, bóng bàn lần lượt là 5, 6, 12, 9. Cột nữ ở môn cờ vua có giá trị bao nhiêu?',options:['10','9','6','12'],answer:3,explanation:'Theo bảng, ô nữ ở môn cờ vua là 12 nên cột tương ứng có giá trị 12.',source:{exercise:'9.24',page:86}}
      ],
      trueFalse: [
        {statement:'Có 10 bạn nam và 12 bạn nữ thích cờ vua. Số bạn nữ thích cờ vua nhiều hơn số bạn nam.',answer:true,explanation:'12 > 10; chênh lệch 12 − 10 = 2 bạn.',source:{exercise:'9.24',page:86}},
        {statement:'Lớp 6B có 11 học sinh giỏi Ngữ văn và 7 học sinh giỏi Toán. Cột Toán cao hơn cột Ngữ văn khi dùng cùng thang đo.',answer:false,explanation:'7 < 11 nên cột Toán thấp hơn cột Ngữ văn.',source:{exercise:'9.23',page:86}}
      ],
      shortAnswer: [
        {question:'Số học sinh giỏi Ngữ văn của 6A, 6B, 6C, 6D lần lượt là 9, 11, 16, 12. Tổng bốn lớp là bao nhiêu?',accepted:['48'],explanation:'9 + 11 + 16 + 12 = 48 học sinh.',source:{exercise:'9.23',page:86}},
        {question:'Số quạt trần và quạt cây bán trong các tháng 5, 6, 7 lần lượt là (35; 51), (41; 49), (37; 32). Tổng cả hai loại trong ba tháng là bao nhiêu chiếc?',accepted:['245'],explanation:'(35 + 51) + (41 + 49) + (37 + 32) = 86 + 90 + 69 = 245 chiếc.',source:{exercise:'9.20',page:86}}
      ]
    },
    'v2-b42': {
      multipleChoice: [
        {question:'Gieo xúc xắc có các mặt từ 1 đến 6. Có bao nhiêu kết quả làm sự kiện “số chấm là số nguyên tố” xảy ra?',options:['3','2','4','5'],answer:0,explanation:'Các số nguyên tố từ 1 đến 6 là 2, 3, 5; 1 không nguyên tố, 4 và 6 là hợp số.',source:{exercise:'9.25a',page:93}},
        {question:'Chọn một số rồi gieo xúc xắc 5 lần: trúng số được 10 điểm, không trúng bị trừ 5. An chọn 3, gieo 2; 3; 6; 4; 3. Bình chọn 4, gieo 4; 3; 4; 5; 4. Ai thắng?',options:['An','Bình','Hòa','Cả hai đều có 10 điểm'],answer:1,explanation:'An trúng 2 lần: 20 − 15 = 5 điểm. Bình trúng 3 lần: 30 − 10 = 20 điểm. Bình thắng.',source:{exercise:'9.27',page:93}}
      ],
      trueFalse: [
        {statement:'Gieo xúc xắc được 5 chấm thì sự kiện “số chấm xuất hiện không phải là 6” xảy ra.',answer:true,explanation:'5 khác 6 nên kết quả thuộc sự kiện không phải 6.',source:{exercise:'9.25b',page:93}},
        {statement:'Tấm bìa có các ô Gấu, Nai, Cáo. Nếu mũi tên dừng ở ô Nai thì sự kiện “mũi tên chỉ vào Gấu hoặc Nai” không xảy ra.',answer:false,explanation:'Nai là một trong hai kết quả Gấu hoặc Nai, nên sự kiện này xảy ra.',source:{exercise:'9.26c',page:93}}
      ],
      shortAnswer: [
        {question:'An chọn số 3, gieo xúc xắc được 2; 3; 6; 4; 3. Mỗi lần trúng số chọn được 10 điểm, không trúng bị trừ 5 điểm. An được bao nhiêu điểm?',accepted:['5'],explanation:'Có 2 lần được 3 và 3 lần không được 3; điểm = 2 × 10 − 3 × 5 = 5.',source:{exercise:'9.27',page:93}},
        {question:'Bình chọn số 4, gieo xúc xắc được 4; 3; 4; 5; 4. Mỗi lần trúng số chọn được 10 điểm, không trúng bị trừ 5 điểm. Bình được bao nhiêu điểm?',accepted:['20'],explanation:'Có 3 lần được 4 và 2 lần không được 4; điểm = 3 × 10 − 2 × 5 = 20.',source:{exercise:'9.27',page:93}}
      ]
    },
    'v2-b43': {
      multipleChoice: [
        {question:'Minh gieo xúc xắc 100 lần. Số lần được 1, 2, 3, 4, 5, 6 chấm lần lượt là 15, 20, 18, 22, 10, 15. Xác suất thực nghiệm được số chấm chẵn là bao nhiêu?',options:['3/6','43/100','57/100','42/100'],answer:2,explanation:'Số chẵn là 2, 4, 6, xuất hiện 20 + 22 + 15 = 57 lần; xác suất thực nghiệm 57/100.',source:{exercise:'9.29a',page:96}},
        {question:'Minh gieo xúc xắc 100 lần. Số lần được 1, 2, 3, 4, 5, 6 chấm lần lượt là 15, 20, 18, 22, 10, 15. Xác suất thực nghiệm số chấm lớn hơn 2 là bao nhiêu?',options:['4/6','35/100','47/100','13/20'],answer:3,explanation:'Các mặt 3, 4, 5, 6 xuất hiện 18 + 22 + 10 + 15 = 65 lần; 65/100 = 13/20.',source:{exercise:'9.29b',page:96}}
      ],
      trueFalse: [
        {statement:'Bình lấy bóng 100 lần, có hoàn lại: xanh 43 lần, đỏ 22, tím 18, vàng 17. Xác suất thực nghiệm lấy bóng xanh là 43%.',answer:true,explanation:'43 lần xanh trong 100 lần thử cho xác suất thực nghiệm 43/100 = 43%.',source:{exercise:'9.32a',page:96}},
        {statement:'Bình lấy bóng 100 lần, có hoàn lại: xanh 43 lần, đỏ 22, tím 18, vàng 17. Xác suất thực nghiệm không lấy bóng đỏ là 22/100.',answer:false,explanation:'Không đỏ có 43 + 18 + 17 = 78 lần, nên xác suất thực nghiệm là 78/100, không phải 22/100.',source:{exercise:'9.32b',page:96}}
      ],
      shortAnswer: [
        {question:'Khoa lấy bi ngẫu nhiên 30 lần và trả lại sau mỗi lần, có 13 lần được bi đỏ. Xác suất thực nghiệm lấy bi đỏ là bao nhiêu? Viết phân số.',accepted:['13/30'],explanation:'Xác suất thực nghiệm = số lần đỏ / tổng số lần thử = 13/30.',source:{exercise:'9.31',page:96}},
        {question:'Bình lấy bóng 100 lần, có hoàn lại: xanh 43 lần, đỏ 22, tím 18, vàng 17. Xác suất thực nghiệm không lấy bóng đỏ là bao nhiêu?',accepted:['39/50','78/100','0,78','0.78'],explanation:'Có 100 − 22 = 78 lần không đỏ; xác suất = 78/100 = 39/50.',source:{exercise:'9.32b',page:96}}
      ]
    },
    'v1-b6': {
      multipleChoice: [
        {question:'Tính 2⁵.',options:['10','25','16','32'],answer:3,explanation:'2⁵ = 2 × 2 × 2 × 2 × 2 = 32.',source:{exercise:'1.38a',page:24}},
        {question:'Tổng 1 + 3 + 5 + 7 + 9 bằng bình phương nào?',options:['5²','4²','9²','7²'],answer:0,explanation:'1 + 3 + 5 + 7 + 9 = 25 = 5².',source:{exercise:'1.43b',page:24}}
      ],
      trueFalse: [
        {statement:'Tích 9 × 9 × 9 × 9 × 9 bằng 9⁵.',answer:true,explanation:'Có 5 thừa số đều bằng 9 nên tích là 9⁵.',source:{exercise:'1.36a',page:24}},
        {statement:'3³ = 9.',answer:false,explanation:'3³ = 3 × 3 × 3 = 27, còn 9 = 3².',source:{exercise:'1.38b',page:24}}
      ],
      shortAnswer: [
        {question:'Tính 5³.',accepted:['125'],explanation:'5³ = 5 × 5 × 5 = 25 × 5 = 125.',source:{exercise:'1.38c',page:24}},
        {question:'Tính 11².',accepted:['121'],explanation:'11² = 11 × 11 = 121.',source:{exercise:'1.40',page:24}}
      ]
    }
  };
  window.SGK_PRACTICE = window.SGK_PRACTICE || {};
  Object.assign(window.SGK_PRACTICE, bank);
})();
