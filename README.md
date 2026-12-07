# Sổ tay Tarot – ứng dụng Android

Ứng dụng bọc trang "Sổ tay Tarot" (78 lá Rider–Waite–Smith, rút bài, nhập bài thật bằng giọng nói, luận giải AI qua OpenRouter, nhật ký) trong WebView. Chạy offline, chỉ cần mạng khi gọi AI và nhận giọng nói.

Yêu cầu: Android 8.0 trở lên (Galaxy Tab S9 chạy tốt).

## Cách 1: Để GitHub build hộ (không cần cài gì)

1. Tạo một repository mới trên GitHub (để Private cũng được).
2. Tải toàn bộ thư mục này lên repository (Add file → Upload files, kéo thả cả thư mục, kể cả thư mục `.github`).
3. Vào tab **Actions**, mở lần chạy "Build APK" mới nhất, đợi khoảng 3–5 phút đến khi có dấu tích xanh.
4. Kéo xuống mục **Artifacts**, tải `SoTayTarot-apk` (file .zip), giải nén ra `SoTayTarot.apk`.

## Cách 2: Build bằng Android Studio

Mở thư mục này bằng Android Studio (bản 2024.2 trở lên), đợi Gradle đồng bộ, rồi chọn Build → Build App Bundle(s) / APK(s) → Build APK(s).

## Cài lên máy tính bảng

1. Chép `SoTayTarot.apk` sang máy (USB, Google Drive, Quick Share…).
2. Mở file bằng ứng dụng My Files, cho phép "Cài đặt ứng dụng không rõ nguồn gốc" khi được hỏi.
3. Mở app, bấm nút "AI" ở góc trên, dán OpenRouter API key và bấm Lưu. Key được nhớ trong app.

Lần đầu bấm "Nói", app sẽ xin quyền micro. Nhận giọng nói tiếng Việt dùng dịch vụ Google trên máy và cần mạng.

## Cập nhật nội dung

Toàn bộ giao diện nằm trong `app/src/main/assets/index.html`. Thay file này rồi build lại. Muốn cài đè bản mới lên bản cũ, tăng `versionCode` trong `app/build.gradle`.

## Bản web (GitHub Pages, cài được trên iPhone/iPad)

Mỗi lần push lên `main`, workflow "Deploy web" đưa `index.html` cùng các file trong `web/` (manifest, icon, service worker) lên GitHub Pages:
https://tungp55.github.io/SoTayTarot/

- Lần đầu bật: Settings → Pages → Source chọn "GitHub Actions" (repo phải public nếu dùng GitHub miễn phí).
- iPhone/iPad: mở link bằng Safari → Chia sẻ → Thêm vào MH chính. Android/máy tính: Chrome → Cài đặt ứng dụng.
- Sau lần mở đầu tiên trang chạy offline; chỉ cần mạng khi gọi AI và nhận giọng nói.
- Nhật ký và key lưu trên từng máy, không đồng bộ giữa các máy.
- Bản mới được tải ngầm: mở app lần sau sẽ thấy bản mới.
