# ĐẶC TẢ GIAO DIỆN PHÒNG LUYỆN DICTATION YOUTUBE & SHADOWING
## File: `design-system/pages/dictation-studio.md`

> **Mục đích:** Thiết kế không gian luyện nghe chép chính tả và nhại giọng (Shadowing) chuyên sâu trên nền video YouTube, sử dụng bố cục **Split-Pane (2 Cột Độc lập)**, hỗ trợ đục lỗ 3 cấp độ thông minh và bộ công cụ đo đạc ngữ âm AI thời gian thực.

---

## 1. BỐ CỤC SPLIT-PANE TỔNG THỂ (`DictationStudio`)

Màn hình chia làm 2 phân vùng có thể kéo thả điều chỉnh kích thước (Resizable Pane):

```
+---------------------------------------------------------------------------------------------------------+
| [Thoát Studio]   Video: "How the Economy Really Works" (CEFR B2)   [Chế độ: 🎧 Dictation | 🎙️ Shadowing] |
+----------------------------------------------------+----------------------------------------------------+
| TRÁI (COL 1 - 55%): TRÌNH PHÁT YOUTUBE THÔNG MINH  | PHẢI (COL 2 - 45%): TRÌNH ĐỤC LỖ & TRANSCRIPT      |
|                                                    |                                                    |
| +------------------------------------------------+ | [Cấp độ: ( ) Dễ   (•) Vừa   ( ) Khó (Chép 100%)]   |
| |                                                | |                                                    |
| |             YOUTUBE VIDEO PLAYER               | | CÂU 3 / 18: [⏱️ 00:14 - 00:19] [Lặp đoạn này: L]    |
| |          (Tự động dừng khi hết câu)            | |                                                    |
| |                                                | | The [_______] outlook remains highly [_________]   |
| +------------------------------------------------+ | in major developing [___________].                 |
|                                                    |                                                    |
| ĐIỀU KHIỂN AUDIO:                                  | NGHĨA TIẾNG VIỆT (Tạm ẩn - Bấm H để xem):          |
| [⏮️ Câu trước: A]  [⏯️ Phát: Space]  [⏭️ Câu sau: D]| "Triển vọng kinh tế vẫn còn rất nhiều bất định...  |
| [Tốc độ: 0.8x | 1.0x | 1.25x (Phím S)]             |                                                    |
| [Chế độ Lặp câu vô tận: Bật (Phím L)]              | +------------------------------------------------+ |
|                                                    | | [Gõ câu trả lời vào đây...]             [Enter]| |
| SHADOWING RECORDER (Chế độ nhại giọng):            | +------------------------------------------------+ |
| +------------------------------------------------+ |                                                    |
| | 🌊 DẠNG SÓNG ÂM THANH (Waveform Visualizer)    | | KẾT QUẢ SO KHỚP CÂU NÀY:                         |
| | [🎙️ Nhấn Space để ghi âm nhại theo câu mẫu]   | | - Độ chính xác từ: 92%                           |
| | - Điểm phát âm AI: 88/100                      | | - Ngữ điệu & Pitch match: 85%                    |
| +------------------------------------------------+ | - [Lưu 2 từ mới vào Bộ từ SRS: 1-Click Add]        |
+----------------------------------------------------+----------------------------------------------------+
```

---

## 2. CHI TIẾT CÁC CƠ CHẾ TƯƠNG TÁC THÔNG MINH

### 2.1 YouTube Video Player Thông minh
- **Cơ chế Tự động Dừng (Auto-Pause at Sentence End):**  
  Video tự động dừng chính xác ở mốc `endTime` của câu hiện tại, chờ học viên gõ xong câu trả lời và bấm `Enter` mới tự động phát tiếp câu sau.
- **Vòng lặp Câu đơn (Single Sentence Loop):**  
  Khi bật tính năng lặp (`Loop Mode` - Phím tắt `L`), trình phát sẽ liên tục tua lại từ `startTime` đến `endTime` của riêng câu đó, giúp tai làm quen với hiện tượng nối âm và nuốt âm của người bản xứ.

### 2.2 Trình Đục Lỗ 3 Cấp Độ (3-Level Cloze Inputs)
Học viên có thể chuyển đổi nhanh giữa 3 cấp độ bất cứ lúc nào qua thanh gạt:
1. **Dễ (Easy):** Các từ nội dung chính được giữ nguyên, chỉ che các mạo từ và giới từ (`in, on, at, the, a`). Các ô trống có độ dài co giãn đúng bằng số lượng chữ cái cần điền để hỗ trợ trực quan.
2. **Vừa (Medium - Mặc định):** Che các từ vựng trọng tâm ($\ge 4$ ký tự).
3. **Khó (Hard - Blind Dictation):** Che toàn bộ 100% văn bản của câu. Học viên phải nghe và gõ lại toàn bộ cả câu, hệ thống tự động so khớp độ tương đồng theo khoảng cách Levenshtein.

### 2.3 Popover Tra cứu & Lưu từ 1-Click vào SRS (`VocabQuickSaver`)
Khi học viên click hoặc bôi đen bất kỳ từ vựng nào trên bản transcript:
- Một Popover tinh xảo xuất hiện ngay tại vị trí từ đó.
- Hiển thị tức thì:
  - Phiên âm chuẩn quốc tế: `/rɪˈzɪl.jənt/` kèm nút loa phát âm.
  - Nghĩa tiếng Việt ngữ cảnh câu.
  - Phân loại từ loại (Adjective / Noun).
- **Nút bấm 1-Chạm:** `[+ Lưu vào Bộ từ ôn tập SRS]`.
  - Nhấp nút này sẽ kích hoạt ngầm Edge Function `ai-vocab-enricher`.
  - Từ được thêm ngay vào bảng `cards` và tự động đưa vào hàng đợi `user_card_srs` ở **Level 0 (Ôn ngay)** mà không làm gián đoạn bài nghe.

### 2.4 Động cơ Chấm Phát âm Shadowing AI (`ShadowingStudio`)
- **Hiển thị Sóng âm Thời gian thực (Waveform Audio Visualizer):**  
  Bên dưới video hiển thị 2 dải sóng âm: Dải trên là âm thanh chuẩn của diễn giả bản xứ, dải dưới là giọng thu âm của học viên.
- **Thước đo Đánh giá 3 Chỉ số:**
  1. `Độ chính xác từ vựng (Word Accuracy)`: Phần trăm số từ được mô hình Whisper nhận dạng chuẩn.
  2. `Ngữ điệu & Độ cao giọng (Pitch Contour Alignment)`: Mức độ tương thích giữa đồ thị ngữ điệu lên xuống của người học so với người bản xứ.
  3. `Điểm tổng hợp (Speaking Score)`: Điểm từ 0 - 100 kèm các từ được tô màu trực quan (Xanh: Phát âm chuẩn, Vàng: Chưa rõ trọng âm, Đỏ: Sai âm vị).

---

## 3. BẢNG PHÍM TẮT ĐIỀU KHIỂN PHÒNG DICTATION

| Phím tắt | Hành động chức năng | Lợi ích trải nghiệm |
| :---: | :--- | :--- |
| `Space` | Tạm dừng / Phát tiếp đoạn video câu hiện tại | Không cần di chuột qua lại video |
| `A` / `D` | Lùi về câu trước / Chuyển sang câu kế tiếp | Duyệt bài nghe cực nhanh |
| `L` | Bật / Tắt vòng lặp vô tận câu đang nghe | Luyện nghe tai nghe bắt âm khó |
| `S` | Đổi tốc độ phát: `0.8x` $\to$ `1.0x` $\to$ `1.25x` | Tùy biến theo trình độ người nghe |
| `Ctrl + H` | Mở gợi ý 1 từ trong ô đục lỗ | Giúp vượt qua đoạn khó |
| `Ctrl + R` | Kích hoạt bắt đầu ghi âm Shadowing | Tối ưu luyện nói nhại giọng |
