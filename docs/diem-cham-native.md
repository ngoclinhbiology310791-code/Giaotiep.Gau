# Điểm chạm native cho vỏ APK

Bản web chạy nguyên vẹn trong WebView mà không cần cầu nối. Nếu vỏ APK tiêm `window.GauTrangNative`, app tự dùng ngay:

| Hàm | Chữ ký | Ghi chú |
|---|---|---|
| `speak` | `speak(text, lang, rate)` | `lang` là `en-US` hoặc `vi-VN`, `rate` 0.78-1.0 theo chặng. App tự hẹn giờ gọi tiếp, không cần callback. |
| `listen` | `listen(lang, callback)` | Callback nhận chuỗi nghe được, hoặc chuỗi rỗng nếu không nghe được. App có hạn chờ 10 giây nên cầu nối treo cũng không làm bé kẹt. |

Không có cầu nối thì app dùng `speechSynthesis`, `SpeechRecognition`/`webkitSpeechRecognition`, `getUserMedia` + `MediaRecorder` theo thứ tự đó. WebView cần cấp quyền micro (`onPermissionRequest` cho `RESOURCE_AUDIO_CAPTURE`, `RECORD_AUDIO`) và bật `domStorageEnabled` cho tiến độ. Album giọng nói đã bỏ ở bản 2.2.0; app tự xóa IndexedDB cũ `camnang-album-be` một lần, nên vỏ APK không cần `databaseEnabled` nữa.

## Lưu trữ

- Khóa localStorage: **`camnang-giaotiep-be-v1`** — giữ nguyên của bản gốc, nên tiến độ cũ trên cùng origin không mất. Dữ liệu mới nằm trong `state.conf` của chính khóa đó. Sao lưu trước khi nhập: `camnang-giaotiep-be-v1-backup`.
- Bản ghi âm chỉ sống trong bài để bé nghe lại mình ngay; app không lưu thư viện ghi âm nào nữa.
- Xuất/nhập: JSON `{app:"gau-trang-noi-chuyen", version:2, exported, key, state}`, hoặc cùng nội dung đó mã hóa base64 của UTF-8. Nhập thì gộp, giữ thành tích cao hơn.

## Icon

Icon gốc dùng chung cho web và APK: `icons/icon-512.png` (gấu trắng Bắc Cực, cùng file với Gấu Trắng Học Tiếng Anh). Bản có lề an toàn cho adaptive icon: `icons/icon-maskable-512.png`.

## Mạng

App không gọi mạng cho chức năng nào. Service worker `sw.js` chỉ đăng ký khi giao thức là http/https, nên `file://` và `https://appassets.androidplatform.net` đều không lỗi.
