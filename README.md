# 🎓 Hệ Thống Ôn Thi & Luyện Tập Cơ Sở Dữ Liệu Toàn Diện (DB Study App)

Hệ thống ôn tập và luyện thi Cơ sở dữ liệu (Database) toàn diện được thiết kế để học viên nắm vững kiến thức từ cơ bản đến nâng cao thông qua 13 chương học, ngân hàng **1,873 câu hỏi ôn tập** (trắc nghiệm, chọn nhiều, điền vào chỗ trống) và **65 bài tập tự luận chuyên sâu** kèm lời giải chi tiết.

Ứng dụng web được xây dựng với giao diện **Premium Dark/Light Mode**, hoạt động hoàn toàn offline dưới dạng Single Page Application (SPA), giúp tối ưu hóa việc tự học và ôn thi hiệu quả.

---

## 🚀 Các Tính Năng Nổi Bật

1. **Tóm Tắt Lý Thuyết & Sơ Đồ Tư Duy (Mindmap)**:
   * Trích xuất kiến thức cốt lõi, định nghĩa, quy tắc quan trọng của từng slide một cách ngắn gọn, dễ hiểu.
   * Biểu diễn cấu trúc logic thông qua sơ đồ tư duy dạng Mermaid text-based.

2. **Ngân Hàng Câu Hỏi Trắc Nghiệm Toàn Diện (1,873 câu)**:
   * Được chia làm **4 đợt học** tương ứng với **4 mức độ nhận thức**: *Nhận biết* (câu 1-50), *Thông hiểu* (câu 51-100), *Vận dụng* (câu 101-150), và *Vận dụng cao* (câu 151-200).
   * Hỗ trợ nhiều dạng câu hỏi: Trắc nghiệm 1 đáp án đúng, Trắc nghiệm nhiều đáp án đúng, và **Điền vào chỗ trống (Fill-in-the-blank)** cho các câu hỏi tự luận ngắn.
   * Chế độ **Ôn tập**: Làm câu nào hiển thị kết quả và giải thích chi tiết ngay câu đó.
   * Chế độ **Thi thử**: Trải nghiệm làm bài thi tính giờ cho toàn bộ câu hỏi trong chương, nộp bài nhận biểu đồ thống kê kết quả trực quan.
   * Phím tắt làm bài tiện lợi trên máy tính (phím `A, B, C, D, E` để chọn đáp án; `Enter` hoặc `Mũi tên phải` để qua câu tiếp theo; `Mũi tên trái` để quay lại).

3. **Chức năng Đánh Dấu Ôn Tập (Bookmark) ⭐**:
   * Cho phép đánh dấu các câu hỏi khó hoặc câu làm sai trong lúc ôn tập.
   * Bộ lọc thông minh cho phép học viên xem và làm lại duy nhất các câu hỏi đã đánh dấu.

4. **Ngân Hàng Bài Tập Tự Luận Chuyên Sâu**:
   * Mỗi slide có 5 bài tập tự luận thực hành (thiết kế ERD, chuẩn hóa lược đồ quan hệ, tính bao đóng, phủ tối thiểu, lập bảng Chase, viết truy vấn SQL, trigger, log transactions...).
   * Kèm lời giải chi tiết, thuật toán giải thích và biểu điểm chấm chuẩn xác.

5. **Lưu Tiến Độ Tự Động (Offline Persistence)**:
   * Toàn bộ tiến độ hoàn thành các câu hỏi và danh sách câu hỏi đánh dấu được lưu trữ tự động trong `localStorage` của trình duyệt. Bạn có thể tắt trình duyệt và quay lại tiếp tục bài học bất cứ lúc nào.

---

## 📁 Cấu Trúc Thư Mục Dự Án

```text
Luyen-Thi-Database/
├── Chuong_Trinh_On_Tap/      # Nội dung ôn tập chi tiết dạng Markdown cho 13 chương
│   ├── Slide_01/             # Mỗi thư mục slide chứa:
│   │   ├── Summary_Mindmap.md  # - Tóm tắt lý thuyết & Sơ đồ tư duy Mermaid
│   │   ├── Question_Bank_200.md # - 200 câu hỏi trắc nghiệm/điền từ chia làm 4 đợt
│   │   └── Essay_Exercises.md  # - 5 bài tự luận kèm giải chi tiết & biểu điểm
│   └── ... (Slide_02 -> Slide_13)
├── web-app/                  # Mã nguồn ứng dụng Web Ôn Tập (SPA Offline)
│   ├── index.html            # Giao diện chính của ứng dụng
│   ├── app.js                # Xử lý logic ứng dụng (quiz, exam, theme, progress, bookmarks)
│   ├── style.css             # Thiết kế giao diện (Dark/Light mode, animations, layouts)
│   └── data.js               # CSDL câu hỏi đã được compile thành module JS
├── scratch/                  # Các kịch bản và tài liệu bổ trợ
│   ├── build_data.js         # Script tự động parse nội dung Markdown thành data.js cho web-app
│   ├── extract.js            # Script trích xuất văn bản thô từ file PDF gốc
│   ├── package.json          # Cấu hình dependency Node.js cho parser
│   └── extracted_txt/        # Văn bản thô đã trích xuất từ 13 slide PDF
└── Tài liệu Database/        # Thư mục chứa 13 tệp slide PDF gốc do giảng viên cung cấp
```

---

## 🛠️ Hướng Dẫn Sử Dụng

### 1. Mở ứng dụng Web
* Không cần cài đặt máy chủ, không cần kết nối Internet.
* Nhấp đúp chuột vào tệp `web-app/index.html` để chạy trực tiếp ứng dụng trên bất kỳ trình duyệt web nào (Chrome, Edge, Firefox, Safari).

### 2. Biên dịch lại dữ liệu câu hỏi (Dành cho nhà phát triển)
Nếu bạn thay đổi nội dung các tệp Markdown câu hỏi (`Question_Bank_200.md`, `Summary_Mindmap.md` hoặc `Essay_Exercises.md` của các Slide) và muốn cập nhật dữ liệu vào Web App:

1. Đảm bảo bạn đã cài đặt [Node.js](https://nodejs.org/).
2. Mở cửa sổ dòng lệnh (Terminal/Command Prompt) tại thư mục `scratch/`.
3. Chạy lệnh cài đặt các thư viện cần thiết (nếu là lần đầu):
   ```bash
   npm install
   ```
4. Chạy lệnh biên dịch dữ liệu:
   ```bash
   node build_data.js
   ```
   *Script sẽ tự động quét qua 13 thư mục Slide, parse cấu trúc Markdown của câu hỏi, tự luận, lý thuyết và xuất ra tệp `web-app/data.js`.*

---

## 📝 Bản Quyền và Tuyên Bố Miễn Trừ Trách Nhiệm
Dự án được xây dựng phục vụ mục đích học tập cá nhân và phi thương mại. Tài liệu gốc (PDF) trong thư mục `Tài liệu Database/` thuộc bản quyền của giảng viên bộ môn Cơ sở dữ liệu.
