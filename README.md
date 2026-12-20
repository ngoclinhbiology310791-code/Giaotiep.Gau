# Gấu Trắng Nói Chuyện 🐻‍❄️

App để bé **hiểu thật, nói thật và tự tin giao tiếp tiếng Anh với người thật**. Cùng chú gấu trắng Bắc Cực đeo tai nghe, khăn đỏ của Gấu Trắng Học Tiếng Anh. Thước đo không phải bé thuộc bao nhiêu mẫu câu, mà là bé có dám mở miệng hay không.

![Trang chủ](docs/01-trang-chu-matepad.png)

## Nặng đô kiểu thể thao

- **24 nhiệm vụ qua 4 chặng**, mỗi nhiệm vụ 5 lượt nói và 2-3 cổng hiểu, chi tiết (món, giá, tên, địa điểm, giờ giấc) đổi mỗi lần chơi nên thuộc lòng không qua được. Cộng 40 kịch bản đóng vai, 80 câu ngắn, 18 bài MC Nhí của bản quen thuộc.
- **Cổng hiểu**: bé chạm đúng chi tiết vừa nghe. **Cổng nói**: micro nghe được, hoặc ghi âm rồi nghe lại mình và tự đối chiếu, hoặc bố mẹ xác nhận qua phép tính khi máy không có micro. Không có nút bỏ qua, không bấm qua cho xong được.
- **Gợi ý rút dần** theo năng lực: câu đầy đủ → ba từ đầu → hình và nghĩa → không gợi ý. Từ lần chơi thứ ba có câu bất ngờ, cuối mỗi chặng là thử thách không gợi ý.
- **Buổi luyện** khoảng 15-20 phút: câu cũ quay lại theo 1-3-7 ngày, hai cuộc trò chuyện, rồi phản xạ có đồng hồ đếm ngược thật (10 giây ở chặng 1, còn 5 giây ở chặng 4). Khoảng 13 lượt nói và 6 câu phản xạ mỗi buổi.
- **8 câu cứu nguy** có tên riêng, dùng được ngay giữa bài: "Can you say that again, please?", "Slowly, please!", "I don't know, but I like it!"…

Áp lực nằm ở cổng, đồng hồ và liều luyện. Lòng tử tế nằm ở chỗ máy không nghe rõ thì app đổ cho máy, sai thì dạy lại ngay tại chỗ, sao chỉ cộng, không màn hình đỏ, không chuỗi ngày bị mất, mệt thì dừng đúng lúc và buổi sau mở lại đúng chỗ dở. Một bé sợ mở app thì không tiến bộ được nữa.

![Cổng nói](docs/03-cong-noi-va-cuu-nguy.png)
![Phản xạ](docs/04-phan-xa-co-dong-ho.png)

## Khu phụ huynh và cầu nối ra đời thật

Bố mẹ thấy liều thật: mỗi buổi bé nói bao nhiêu lượt, qua cổng nào bằng cách nào, kẹt ở đâu, máy hiểu trung bình bao nhiêu phần trăm số từ chính (con số này chỉ ở đây, bé không nhìn thấy). Mỗi ngày có một nhiệm vụ đời thật hai phút kèm đúng câu để nhắc nhẹ, và lần bé nói thật ngoài đời được ghi thành cột mốc lớn nhất trong app.

App không thay được người thật. Nó luyện tai, phản xạ và cái gan mở miệng; sự tự tin thật chỉ lớn lên khi bé nói với người thật và thấy người ta hiểu mình.

## Chạy và đưa lên GitHub Pages

App là HTML/CSS/JS thuần, không CDN, không phông ngoài, không dịch vụ Google, chạy offline sau lần mở đầu. Máy Huawei không có nhận dạng giọng nói vẫn luyện đủ bằng ghi âm.

1. Tạo repo mới tên **`Gau-Trang-Noi-Chuyen`**.
2. Giải nén ZIP, đẩy toàn bộ file ở gốc lên nhánh `main` (gồm `icons/`, `docs/`).
3. Settings → Pages → nhánh `main`, thư mục `/ (root)`.
4. Mở `https://<tên-tài-khoản>.github.io/Gau-Trang-Noi-Chuyen/`.

Chuyển tiến độ giữa web và APK ở khu phụ huynh, bằng file hoặc mã; app gộp và giữ thành tích cao hơn.

Tài liệu: [phân tích bản gốc](docs/phan-tich.md) · [điểm chạm native cho APK](docs/diem-cham-native.md)

Phiên bản 2.1.0 — giao diện gọn một khung nhìn trên máy tính bảng (nhiệm vụ hôm nay lên đầu trang chính, chọn nơi và bốn chặng thành lưới, khu phụ huynh thu thành nút nhỏ; nội dung và tiến độ giữ nguyên). Bản 2.0.1 — sửa lỗi lớp luyện (buổi luyện, cổng, hộp ôn, cột mốc) không được đọc lại khi mở lại app, và gộp đủ mọi trường khi nhập tiến độ.
