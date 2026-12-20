# Gấu Trắng Nói Chuyện 🐻‍❄️

App để bé **hiểu thật, nói thật và tự tin giao tiếp tiếng Anh với người thật**. Trong app bé tên là **Gấu**, người bạn của **Gấu Trắng** — chú gấu trắng Bắc Cực béo mũm mĩm đeo tai nghe, khăn đỏ của Gấu Trắng Học Tiếng Anh. Gấu Trắng rủ Gấu đi mua kem, lắng nghe khi bạn nói rồi giơ nắm tay cổ vũ ngay khi qua cổng, chống cằm nghĩ cùng bạn lúc bí ở màn cứu nguy, và ôm bụng ngủ cùng bạn khi mệt phải dừng; tên thật của bé không nằm trong app. Thước đo không phải bé thuộc bao nhiêu mẫu câu, mà là bé có dám mở miệng hay không.

Mở app là vào thẳng trang chính với nhiệm vụ hôm nay ở đầu: không màn chào mừng, không nút bắt đầu, không khu phụ huynh hay album giọng nói.

![Trang chủ](docs/01-trang-chu-matepad.png)

## Nặng đô kiểu thể thao

- **24 nhiệm vụ qua 4 chặng**, mỗi nhiệm vụ 5 lượt nói và 2-3 cổng hiểu, chi tiết (món, giá, tên, địa điểm, giờ giấc) đổi mỗi lần chơi nên thuộc lòng không qua được. Cộng 40 kịch bản đóng vai, 80 câu ngắn, 18 bài MC Nhí của bản quen thuộc.
- **Cổng hiểu**: bé chạm đúng chi tiết vừa nghe. **Cổng nói**: micro nghe được, hoặc ghi âm rồi nghe lại mình và tự đối chiếu, hoặc bố mẹ xác nhận qua phép tính khi máy không có micro. Không có nút bỏ qua, không bấm qua cho xong được.
- **Gợi ý rút dần** theo năng lực: câu đầy đủ → ba từ đầu → hình và nghĩa → không gợi ý. Từ lần chơi thứ ba có câu bất ngờ, cuối mỗi chặng là thử thách không gợi ý.
- **Buổi luyện** khoảng 15-20 phút: câu cũ quay lại theo 1-3-7 ngày, hai cuộc trò chuyện, rồi phản xạ có đồng hồ đếm ngược thật (10 giây ở chặng 1, còn 5 giây ở chặng 4). Khoảng 13 lượt nói và 6 câu phản xạ mỗi buổi.
- **8 câu cứu nguy** có tên riêng, dùng được ngay giữa bài: "Can you say that again, please?", "Slowly, please!", "I don't know, but I like it!"…

Áp lực nằm ở cổng, đồng hồ và liều luyện. Lòng tử tế nằm ở chỗ máy không nghe rõ thì app đổ cho máy, sai thì dạy lại ngay tại chỗ, sao chỉ cộng, không màn hình đỏ, không chuỗi ngày bị mất, mệt thì dừng đúng lúc và buổi sau mở lại đúng chỗ dở. Một bé sợ mở app thì không tiến bộ được nữa.

![Gấu Trắng cổ vũ khi Gấu nói qua cổng](docs/08-gau-co-vu-khi-noi-dung.png)
![Cổng nói](docs/03-cong-noi-va-cuu-nguy.png)
![Phản xạ](docs/04-phan-xa-co-dong-ho.png)

## Cầu nối ra đời thật

Cuối mỗi buổi luyện, Gấu Trắng giao cho Gấu một nhiệm vụ đời thật hai phút kèm đúng câu tiếng Anh để nói. Bố mẹ nhắc nhẹ đúng câu đó thôi, còn lại để bé tự nói; làm được thì kể lại ngay ở đó, và lần bé nói thật ngoài đời thành cột mốc lớn nhất trên bản đồ. Thống kê cho phụ huynh đã bỏ, nhưng dữ liệu nền cho hộp ôn 1-3-7 ngày, chỗ hay kẹt và buổi đang dở vẫn ghi như cũ vì cơ chế học cần.

Ghi âm và nghe lại mình vẫn còn ngay trong từng bài — cổng nói trên Huawei dựa vào đó — chỉ không còn thư viện album lưu theo ngày. Bản ghi cũ của các bản trước được app dọn khỏi máy một lần.

## Màn cài đặt cho người lớn

Trang chính không có nút bánh răng nào để bé khỏi tò mò. Người lớn **chạm và giữ lâu khoảng một giây vào dòng "Chào Gấu! 👋" ở đầu trang chính** là mở được màn cài đặt gọn: kiểm tra loa và giọng đọc của máy, chuyển tiến độ giữa APK và web bằng file hoặc mã, và xóa tiến độ. Quyền micro app chỉ xin đúng lúc bé chạm micro lần đầu.

App không thay được người thật. Nó luyện tai, phản xạ và cái gan mở miệng; sự tự tin thật chỉ lớn lên khi bé nói với người thật và thấy người ta hiểu mình.

## Chạy và đưa lên GitHub Pages

App là HTML/CSS/JS thuần, không CDN, không phông ngoài, không dịch vụ Google, chạy offline sau lần mở đầu. Máy Huawei không có nhận dạng giọng nói vẫn luyện đủ bằng ghi âm.

1. Tạo repo mới tên **`Gau-Trang-Noi-Chuyen`**.
2. Giải nén ZIP, đẩy toàn bộ file ở gốc lên nhánh `main` (gồm `icons/`, `docs/`).
3. Settings → Pages → nhánh `main`, thư mục `/ (root)`.
4. Mở `https://<tên-tài-khoản>.github.io/Gau-Trang-Noi-Chuyen/`.

Chuyển tiến độ giữa web và APK ở màn cài đặt ẩn (chạm giữ lâu vào "Chào Gấu!"), bằng file hoặc mã; app gộp và giữ thành tích cao hơn.

Tài liệu: [phân tích bản gốc](docs/phan-tich.md) · [điểm chạm native cho APK](docs/diem-cham-native.md)

Phiên bản 2.2.0 — bỏ màn chào mừng (mở app là trang chính), người học tên là Gấu, bạn của Gấu Trắng, bỏ hẳn khu phụ huynh và album giọng nói; nhiệm vụ đời thật ở cuối buổi luyện, cài đặt của người lớn ẩn sau cú chạm giữ lâu. Nội dung học, cổng và tiến độ giữ nguyên. Bản 2.1.0 — giao diện gọn một khung nhìn trên máy tính bảng (nhiệm vụ hôm nay lên đầu trang chính, chọn nơi và bốn chặng thành lưới, khu phụ huynh thu thành nút nhỏ; nội dung và tiến độ giữ nguyên). Bản 2.0.1 — sửa lỗi lớp luyện (buổi luyện, cổng, hộp ôn, cột mốc) không được đọc lại khi mở lại app, và gộp đủ mọi trường khi nhập tiến độ.
