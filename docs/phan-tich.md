# Phân tích bản gốc và những gì đã sửa

Bản gốc: một file HTML 260KB, 17 màn hình, 40 kịch bản (248 lượt, 122 lượt của bé), 80 cặp câu ngắn, 18 bài MC Nhí (180 câu), quiz 32 từ, album ghi âm IndexedDB, nhiệm vụ ngày, streak, hình dán và tủ đồ. Nội dung phong phú thật và vòng đóng vai có sẵn ghi âm, câu yêu thích, câu cần ôn.

## Lỗi hệ thống tìm được khi chạy thật trong Chromium

1. **Micro im lặng là treo vĩnh viễn.** Nhận dạng kết thúc mà không có kết quả thì nút kẹt ở "Đang nghe...", không hạn chờ nào cứu. Đây là lỗi nặng nhất, vì bé không biết mình sai ở đâu.
2. **Không nghe được vẫn cho qua và ghi câu vào danh sách yếu.** Bé bị phạt vì lỗi của máy, đồng thời học được rằng im lặng cũng qua bài.
3. **34/80 câu ngắn bị đảo thứ tự.** Dữ liệu ghi đúng vai, nhưng app luôn đọc câu của Gấu trước, nên Gấu trả lời "Dinner is ready" trước khi bé kịp hỏi "I'm so hungry!".
4. **Quiz Nghe & Chạm luôn 10/10.** Sai vẫn chơi tiếp tới khi đúng mà điểm vẫn cộng; chữ đáp án còn hiện sẵn trên màn nên không cần nghe. Đã kiểm chứng bằng cách chạm sai trước ở cả 10 câu.
5. **Giọng đọc lấy giọng tiếng Anh đầu tiên tìm thấy** nên máy có cả Anh-Anh lẫn Anh-Mỹ thì đọc bằng giọng Anh-Anh trong khi nhãn là en-US. Tiếng Việt bị đọc bằng giọng Anh khi máy không có giọng Việt.
6. **Phần trăm "giống mẫu" và từ đỏ dí vào mặt bé**, trong khi con số đó chỉ là tỉ lệ từ chính máy nhận ra, không phải điểm phát âm.
7. **Nút xóa tiến độ không hỏi lại**, bé chạm nhầm là mất hết. Streak bị mất làm bé tiếc. Google Fonts là phụ thuộc mạng duy nhất, nhưng đủ để Huawei hiện phông dự phòng xấu.
8. Nội dung: bài bị lạc trả lời lạc đề (hỏi tên, bé đáp "My mom is over there!"), tuổi đóng cứng là 5 và "kindergarten" trong khi bé 7 tuổi, "plays toys with me", "Thank you for looking!", "Be careful, it's crunchy", váy đỏ đóng cứng giới tính.

## Vì sao đổi cơ chế chứ không chỉ vá

Mục tiêu là bé dám nói với người thật. Điểm số lạnh lùng, nút bỏ qua và streak bị mất đều đi ngược mục tiêu đó, nên chúng bị gỡ. Kỷ luật chuyển sang cổng hiểu, cổng nói, chi tiết đổi mỗi lần và đồng hồ ở vòng phản xạ: khó ở việc phải hiểu và phải nói, không khó ở việc bị xấu hổ.
