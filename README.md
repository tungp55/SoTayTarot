# Sổ tay Tarot

Sổ tay học và đọc bài Tarot Rider–Waite–Smith bằng tiếng Việt: tra cứu đủ 78 lá, rút bài ngẫu nhiên hoặc nhập các lá bạn rút từ bộ bài thật, luận giải tổng hợp bằng AI, và ghi nhật ký các lần trải bài.

**Dùng ngay trên web:** https://tungp55.github.io/SoTayTarot/
**Tải app Android:** [mục Releases](https://github.com/tungp55/SoTayTarot/releases/latest)

![Tra cứu 78 lá bài](docs/screenshots/tra-cuu.jpg)

## Tính năng

- **Tra cứu 78 lá**: tìm theo tên tiếng Việt, tiếng Anh, có dấu hay không dấu, hoặc theo từ khóa ("khởi đầu", "lo âu", "tiền bạc"). Mỗi lá có mô tả hình ảnh, biểu tượng, ý nghĩa xuôi và ngược, nghĩa gốc theo Waite và câu hỏi tự vấn.
- **Rút bài ngẫu nhiên**: các kiểu trải 1 lá, 3 lá (Quá khứ – Hiện tại – Tương lai, Tình huống – Trở ngại – Lời khuyên, Bạn – Người kia – Mối quan hệ) và Celtic Cross 10 lá theo Waite. Lật từng lá, đọc diễn giải theo vị trí.
- **Nhập bài đã rút từ bộ bài thật**: gõ hoặc nói "Vua Cốc, hai cốc, ba gậy ngược", app nhận ra các lá. Lá nào chưa rõ thì chọn lại trong bảng hình ảnh theo từng bộ.
- **Rút thêm lá bổ sung**: khi cần làm rõ một điểm, rút thêm lá kèm câu hỏi phụ. AI luận giải lá bổ sung nối tiếp nhận định trước đó, không đọc lại từ đầu.
- **Luận giải bằng AI**: đọc cả trải bài theo vị trí, chủ đề (tình cảm, công việc, tài chính…) và câu hỏi của bạn.
- **Học thuộc**: thẻ ghi nhớ và trắc nghiệm nhận diện lá bài.
- **Nhật ký**: lưu các lần trải bài cùng ghi chú và luận giải để đọc lại sau.
- Giao diện sáng và tối, dùng tốt trên điện thoại, máy tính bảng và máy tính.

| Rút bài | Celtic Cross | Chọn lá đã rút |
|---|---|---|
| ![Rút bài](docs/screenshots/rut-bai.jpg) | ![Celtic Cross](docs/screenshots/celtic.jpg) | ![Chọn lá theo bộ](docs/screenshots/chon-la.jpg) |

## Cài đặt

**Web (mọi thiết bị).** Mở https://tungp55.github.io/SoTayTarot/ bằng trình duyệt.

- iPhone, iPad: mở bằng Safari, bấm **Chia sẻ → Thêm vào MH chính** để có icon như một app.
- Android, máy tính: trong Chrome chọn **Cài đặt ứng dụng** hoặc **Thêm vào màn hình chính**.

**App Android (Android 8.0 trở lên).**

1. Tải `SoTayTarot.apk` ở [Releases](https://github.com/tungp55/SoTayTarot/releases/latest).
2. Mở file và cho phép "Cài đặt ứng dụng không rõ nguồn gốc" khi được hỏi. App chưa đưa lên Google Play nên điện thoại có thể hiện cảnh báo.
3. Lần đầu bấm "Nói", app xin quyền micro. Nhận giọng nói tiếng Việt dùng dịch vụ Google trên máy và cần mạng.

## Dùng AI

Phần nhận diện lá bài và luận giải dùng [OpenRouter](https://openrouter.ai). Bạn cần một API key của riêng mình:

1. Tạo key tại https://openrouter.ai/settings/keys. Nên đặt giới hạn chi tiêu cho key.
2. Trong app, bấm nút **AI** ở góc trên, dán key và bấm **Lưu**.
3. Model mặc định là GLM Flash (Z.ai), nhỏ và rẻ. Bạn có thể chọn model khác trong cùng hộp thoại.

Chi phí gọi AI tính vào tài khoản OpenRouter của bạn. Không có AI thì vẫn tra cứu, rút bài, đọc diễn giải và ghi nhật ký được; phần nhập bài dùng bộ nhận diện cơ bản.

## Quyền riêng tư

App không có máy chủ và không thu thập dữ liệu.

- Nhật ký và API key chỉ lưu trên thiết bị của bạn (trong app, hoặc trong trình duyệt nếu dùng web). Chúng không đồng bộ giữa các máy và sẽ mất nếu bạn gỡ app hoặc xóa dữ liệu trình duyệt. Dùng nút "Sao chép" trong Nhật ký để giữ bản riêng.
- Khi bạn dùng AI, câu hỏi, các lá bài và phần bối cảnh bạn nhập được gửi tới OpenRouter và nhà cung cấp model bạn chọn.
- Giọng nói trong app Android được xử lý bởi dịch vụ nhận giọng nói của Google trên máy.

## Một lời nhắc

Hãy dùng Tarot như tấm gương để tự nhìn lại và đặt câu hỏi cho chính mình. Lá bài không quyết định thay bạn, và không thay thế lời khuyên của bác sĩ, luật sư, chuyên gia tài chính hay tâm lý.

## Nguồn

- Nội dung diễn giải dựa trên *The Pictorial Key to the Tarot* của A. E. Waite (1910).
- Tranh lá bài của Pamela Colman Smith (1909).
- Cả hai đều thuộc phạm vi công cộng.
- Tên gọi tiếng Việt tham khảo [arcanatab.com](https://arcanatab.com/vi/tarot/).

## Dành cho người phát triển

Toàn bộ giao diện là một file HTML: `app/src/main/assets/index.html`. App Android chỉ bọc file này trong WebView (`MainActivity.java`) và thêm nhận giọng nói bằng `SpeechRecognizer` của Android.

```
app/src/main/assets/index.html   giao diện và dữ liệu 78 lá
app/src/main/java/…/MainActivity.java   WebView + nhận giọng nói
web/                             manifest và icon cho bản web
.github/workflows/build-apk.yml  build APK; đẩy tag v* thì đăng lên Releases
.github/workflows/deploy-web.yml đưa bản web lên GitHub Pages
```

- **Bản web**: mỗi lần push lên `main`, workflow "Deploy web" tự cập nhật GitHub Pages.
- **APK**: build bằng Android Studio (Build → Build APK), hoặc để GitHub Actions build. Trước khi phát hành bản mới, tăng `versionCode` và `versionName` trong `app/build.gradle`, rồi đẩy tag, ví dụ `git tag v1.3 && git push origin v1.3`.
- APK bản phát hành hiện ký bằng khóa debug, đủ để cài trực tiếp nhưng không dùng được cho Google Play.
