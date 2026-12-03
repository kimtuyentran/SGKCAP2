## Sach giao khoa

## Requiremnts
- Hãy tạo 1 web site build bằng js, html
- Web có nội dung học toán, trình bày những bài toàn trong bộ sách giáo khoa lớp 6, lớp 7, lớp 8, lớp9.
- Chia menu ra từng lớp, mỗi lớp có 2 tập tập 1 và tập hai.
- Mỗi tập có nhiều bài nhưng trong sách giáo khoa
- Hãy đọc tài liệu trong các thư mục SACHGIAOKHOALOP6, SACHGIAOKHOALOP7, SACHGIAOKHOALOP8, SACHGIAOKHOALOP9.
- Làm đủ nội dung hai tập cho lớp 6, 7, 8, 9 theo mục lục của tài liệu đã cung cấp.
- Hãy trình bày như là một thầy giáo dạy toán chuyên nghiệp cho học sinh đọc dễ hiểu

## output
- web site built bằng js, html source càng đơn giản càng tốt.
- Mở web tĩnh trước chưa cần build
- Màu sắc hài hòa cho lứa học sinh cấp 2.
- Bố cục rõ ràng, nhìn vào dễ đọc, dễ hiểu.
- cho 1 2 ví dụ cụ thể cho mỗi bài. 
- Mỗi bài có định nghĩa ngắn, hiện ngay đầu bài; áp dụng cho cả lớp 6.
- Ưu tiên hình minh họa, cho mở lời giảng chi tiết khi cần. Hiển thị phân số với tử ở trên, mẫu ở dưới.
- Gộp toàn bộ website vào goc-toan.html để mở trực tiếp, không cần mạng; giữ file nguồn để cập nhật và build lại.
- Bài tập SGK được đọc từ PDF gốc và chuyển thành trắc nghiệm ABCD, đúng/sai và trả lời ngắn, có số bài, trang nguồn và giải thích đáp án. Các câu đã chuyển đổi nằm trong `sgk-exercises-grade6.js`–`sgk-exercises-grade9.js`, được gộp vào `goc-toan.html`, không cần mở PDF khi làm bài. Bài chưa có dữ liệu chuyển đổi vẫn ghi rõ “Tự soạn”; chưa bảo đảm đã chuyển đủ mọi bài tập và mọi ý trong SGK. Chưa có PDF Toán 9 tập 1 để đối chiếu đề bài của tập này.
- Ngân hàng hiện có 822 câu tuyển chọn cho 134 bài học đánh số: Toán 6 có 258 câu, Toán 7 có 222 câu, Toán 8 có 234 câu và Toán 9 tập 2 có 108 câu. Các mục luyện tập chung, ôn tập và hoạt động chưa được chuyển đổi riêng. Trả lời ngắn chấp nhận số thập phân dùng dấu phẩy hoặc dấu chấm và phân số tương đương; nhấn Enter hoặc nút “Kiểm tra” để nộp.
- Giữ phần tự luyện cũ ở mục 04; phần đề chuyển từ SGK nằm riêng ở mục 05 “Bài tập SGK mới”, có nhãn “MỚI” và nút đi tới bài tập ở đầu bài. Đáp án và phản hồi của hai phần được lưu riêng trong phiên học, không ghi đè nhau.
- Các câu SGK cần hình có SVG ngay dưới đề: 553 câu có hình minh họa (Toán 6: 137, Toán 7: 171, Toán 8: 146, Toán 9 tập 2: 99). Hình dùng dữ kiện của từng câu, có chú thích; hình học không theo tỉ lệ được ghi rõ. Nguồn hình ở `sgk-visuals-grade6.js`–`sgk-visuals-grade9.js`, dùng chung `GeometryExercises` với hình ví dụ cũ và được gộp vào bản offline.
- Biểu tượng máy tính cầm tay ở góc phải dưới; bấm để mở/đóng máy tính khoa học nổi và dùng offline. Chỉ nhập bằng các phím trên máy; không gõ bằng bàn phím vật lý hay mở bàn phím ảo của điện thoại.
- Máy tính mô phỏng bố cục fx-570VN PLUS: SHIFT/ALPHA, bộ nhớ, COMP, CMPLX, STAT, BASE-N, EQN, MATRIX, TABLE, VECTOR, INEQ, RATIO và DIST; VERIFY là chức năng bổ sung trên web. Máy cao tối đa 760px, tự thu theo chiều cao màn hình và chừa vùng an toàn, không cuộn toàn bộ máy; màn hình LCD và toàn bộ bàn phím luôn hiện khi thu bảng. Màn hình thấp dùng bố cục ngang. Bảng nhập và menu cuộn riêng trong vùng giới hạn (bảng nằm cạnh máy trên màn hình rộng); nút “Bàn phím ↓” thu bảng, nút “Bảng” mở lại và giữ dữ liệu. Đối số hàm ngăn bằng `;`, ví dụ `log(2;8)`; dấu phẩy dùng cho số thập phân.
- Ô nhập máy tính không có outline xanh khi focus. Kết quả hiển thị số nguyên dạng thường được nhóm ba chữ số bằng dấu phẩy, ví dụ `1,000,000`; dấu phân cách chỉ để hiển thị, không được thêm vào biểu thức nhập hoặc giá trị bộ nhớ. Giữ quy tắc hiển thị thập phân, phân số và ký hiệu khoa học.
- Phép tính dùng số dấu phẩy động và thuật toán gần đúng trên trình duyệt, không phải ROM Casio; không bảo đảm mọi quy tắc làm tròn của máy thật. Giữ các tệp `calculator*.js` và `calculator.css` khi mở bản nguồn `index.html`; chạy `node build-single.cjs` để cập nhật bản offline `goc-toan.html`.