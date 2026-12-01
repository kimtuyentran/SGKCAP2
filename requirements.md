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
- Biểu tượng máy tính cầm tay ở góc phải dưới; bấm để mở/đóng máy tính khoa học nổi và dùng offline. Chỉ nhập bằng các phím trên máy; không gõ bằng bàn phím vật lý hay mở bàn phím ảo của điện thoại.
- Máy tính mô phỏng bố cục fx-570VN PLUS: SHIFT/ALPHA, bộ nhớ, COMP, CMPLX, STAT, BASE-N, EQN, MATRIX, TABLE, VECTOR, INEQ, RATIO và DIST; VERIFY là chức năng bổ sung trên web. Máy cao vừa màn hình, chừa vùng an toàn, không cuộn toàn bộ máy; màn hình LCD và toàn bộ bàn phím luôn hiện khi thu bảng. Màn hình thấp dùng bố cục ngang. Bảng nhập và menu cuộn riêng trong vùng giới hạn (bảng nằm cạnh máy trên màn hình rộng); nút “Bàn phím ↓” thu bảng, nút “Bảng” mở lại và giữ dữ liệu. Đối số hàm ngăn bằng `;`, ví dụ `log(2;8)`; dấu phẩy dùng cho số thập phân.
- Phép tính dùng số dấu phẩy động và thuật toán gần đúng trên trình duyệt, không phải ROM Casio; không bảo đảm mọi quy tắc làm tròn của máy thật. Giữ các tệp `calculator*.js` và `calculator.css` khi mở bản nguồn `index.html`; chạy `node build-single.cjs` để cập nhật bản offline `goc-toan.html`.