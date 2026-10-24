# ĐẶC TẢ GIAO DIỆN PHÒNG HỌC SRS & 6 CHẾ ĐỘ GAME PHẢN XẠ
## File: `design-system/pages/srs-and-games.md`

> **Mục đích:** Thiết kế không gian học tập trung (Distraction-Free Focus Mode) với thẻ Flashcard 3D chân thực, 6 chế độ Game phản xạ có thưởng phạt sinh động, và giao diện kết thúc ván (Result Screen) giàu tính kích thích thành tựu.

---

## 1. THẺ FLASHCARD 3D PHẢN XẠ (`FlashcardStudio`)

Thẻ Flashcard được dựng hoàn toàn trên CSS 3D Transforms (`perspective: 1000px`, `transform-style: preserve-3d`) và Framer Motion.

```
+-----------------------------------------------------------------------------------+
| [Esc Thoát]              Thanh tiến trình: Câu 12 / 20                 [🪙 +140 Coins] |
+-----------------------------------------------------------------------------------+
|                                                                                   |
|                      +---------------------------------------+                    |
|                      |             MẶT TRƯỚC THẺ             |                    |
|                      |  [Badge: Level 2 - 3 ngày]  [🔊 S]    |                    |
|                      |                                       |                    |
|                      |               resilient               |                    |
|                      |            /rɪˈzɪl.jənt/              |                    |
|                      |             (adjective)               |                    |
|                      |                                       |                    |
|                      |     "Babies are generally far more    |                    |
|                      |   resilient than new parents imagine" |                    |
|                      |                                       |                    |
|                      |       [Nhấn Space để xem nghĩa]       |                    |
|                      +---------------------------------------+                    |
|                                                                                   |
|           +-------------------------------------------------------------+         |
|           | [1 hoặc X]: CHƯA THUỘC (❌)       [2 hoặc C]: ĐÃ THUỘC (✅) |         |
|           +-------------------------------------------------------------+         |
|           | SRS Manual Grade: [0] Ôn ngay  [1] 1d  [2] 3d  [3] 7d  [4] 14d [5] Đã |
|           +-------------------------------------------------------------+         |
+-----------------------------------------------------------------------------------+
```

### Chi tiết tương tác & Hotkeys:
- **Lật mặt sau (Back Face):** Khi bấm `Space` hoặc `Enter`, thẻ xoay $180^\circ$ quanh trục Y. Mặt sau hiển thị:
  - Bản dịch tiếng Việt nổi bật: *"kiên cường, có khả năng phục hồi nhanh chóng"*.
  - Dịch câu ví dụ minh họa song ngữ.
  - Từ đồng nghĩa/Collocations quan trọng.
- **Tự chấm điểm SRS (0..5):** Dãy phím số `0, 1, 2, 3, 4, 5` tương ứng với 6 cấp độ Leitner. Bấm số nào, thẻ sẽ bay vút theo hướng góc màn hình với hiệu ứng hạt sáng màu của cấp độ đó.

---

## 2. 6 CHẾ ĐỘ GAME PHẢN XẠ CHI TIẾT

### 2.1 Game Trắc nghiệm 4 Đáp án (`SharedQuizGame`)
- **Chủ đề Soccer Penalty Shootout:**
  - Khung câu hỏi đặt ở vị trí chấm phạt đền.
  - Phía trên là khung thành có thủ môn hoạt họa đang nhún nhảy qua lại.
- **Bộ đếm thời gian (30s Timer):**
  - Đồng hồ tròn đếm ngược từ 30s.
  - Còn $\le 5$s: Đổi sang màu đỏ nhấp nháy, phát tiếng tim đập dồn dập (`ticking-urgent.mp3`).
- **4 Nút Đáp án (A, B, C, D):**
  - Gắn nhãn phím tắt `[1]`, `[2]`, `[3]`, `[4]` to rõ ở góc trái mỗi nút.
  - Trả lời đúng $\implies$ Âm thanh sút bóng xé lưới, thủ môn đổ người sai hướng, chữ *"GOAL! +10 Coins"* hiện lên kèm pháo hoa.
  - Trả lời sai $\implies$ Thủ môn bắt dính bóng, thẻ bài rung lắc mạnh (`shakeError`), meme sai nhảy ra kèm âm thanh hài hước.

### 2.2 Game Nối từ 8 Cặp (`SharedMatchingGame`)
- **Giao diện 2 Cột Đối xứng:** Cột bên trái gồm 8 từ tiếng Anh, cột bên phải gồm 8 nghĩa tiếng Việt được tráo lộn xộn.
- **Cơ chế Mạng sống (5 Trái tim):**
  - Góc trên hiển thị 5 trái tim đỏ rực.
  - Chọn 1 cặp đúng $\implies$ Hai thẻ phát sáng xanh lá và biến mất nhẹ nhàng (`fade-out`), nhận Coin thưởng.
  - Chọn sai 1 cặp $\implies$ Hai thẻ rung chuyển màu đỏ, mất 1 trái tim kèm tiếng tim vỡ. Hết 5 trái tim sẽ Game Over.
- **Phím tắt điều khiển:** Bấm phím mũi tên lên/xuống và `Enter` để chọn, hoặc dùng bàn phím số `Q..I` cho cột trái và `A..K` cho cột phải.

### 2.3 Game Gõ từ Phản xạ (`SharedTypingGame`)
- **Ô nhập liệu Trung tâm (Autofocused Input Box):**
  - Con trỏ tự động kích hoạt vào ô input to bản giữa màn hình.
  - Văn bản gợi ý mờ phía trên (Placeholder) hiển thị nghĩa tiếng Việt và câu ví dụ bị khuyết từ.
- **Hệ thống Gợi ý từng Chữ cái (Hint System):**
  - Nhấn phím `Ctrl + H`: Ký tự tiếp theo xuất hiện trong ô gõ.
  - Phạt trừ coin: Hiển thị badge mức coin giảm dần: `10` $\to$ `8` $\to$ `6` $\to$ `3` coins.
  - **Khóa gợi ý SRS Level 3+:** Nếu từ đang ở Level 3 hoặc 4, icon bóng đèn gợi ý bị xích khóa màu xám kèm nhãn *"Level 3+ không khả dụng gợi ý"*.

### 2.4 Game Nghe viết Chính tả (`SharedListeningGame`)
- **Âm thanh tự động nạp:** Vừa mở câu hỏi, file TTS audio lập tức phát âm thanh chuẩn bản xứ.
- **Công tắc Tốc độ:** Bấm `Ctrl + S` chuyển mượt mà giữa tốc độ chuẩn `1.0x` và tốc độ chậm `0.8x` (Turtle Slow Mode).
- **Phím nghe lại:** Bấm `Ctrl + Space` để nghe lại câu nhiều lần mà không cần click chuột.

### 2.5 Game Tổng hợp Phản xạ (`SharedMixedGame`)
- Tự động luân phiên ngẫu nhiên giữa 3 hình thức: Trắc nghiệm, Gõ từ, và Nghe viết cho từng từ vựng trong session.
- Mỗi lần chuyển dạng câu hỏi, giao diện có một hiệu ứng chuyển cảnh siêu nhanh ($150\text{ms}$) báo hiệu dạng bài tiếp theo.

### 2.6 Game Ô chữ Hàng ngày (`DailyCrosswordGame`)
- Lưới ô chữ tương tác mượt mà, hỗ trợ phím mũi tên điều hướng giữa các ô dọc/ngang.
- Bấm phím số hoặc click vào câu gợi ý sẽ tự động focus vào hàng ô chữ tương ứng.

---

## 3. MÀN HÌNH TỔNG KẾT VÁN HỌC (`GameResultScreen`)

Sau khi hoàn thành session (15 - 20 từ), màn hình kết thúc xuất hiện với hiệu ứng ăn mừng hoành tráng:

```
+-----------------------------------------------------------------------------------+
|                           🎉 HOÀN THÀNH PHIÊN ÔN TẬP!                             |
|                                                                                   |
|           +---------------------+                   +---------------------+       |
|           |    ĐỘ CHÍNH XÁC     |                   |   TỔNG COIN NHẬN    |       |
|           |        95%          |                   |     +240 🪙         |       |
|           |   (19 / 20 câu)     |                   | (Streak bonus +64)  |       |
|           +---------------------+                   +---------------------+       |
|                                                                                   |
|        🔥 CHUỖI LIÊN HOÀN (STREAK): 13 NGÀY LIÊN TIẾP (Mở khóa Mốc 14 ngày!)      |
|                                                                                   |
|   DANH SÁCH TỪ VỪNG ĐÃ ÔN (Biến động cấp độ SRS):                                 |
|   - resilient:      Level 2 (3d)   -->  Level 3 (7d)   [Lên cấp 🚀]               |
|   - unprecedented:  Level 1 (1d)   -->  Level 2 (3d)   [Lên cấp 🚀]               |
|   - vulnerable:     Level 3 (7d)   -->  Level 2 (3d)   [Lùi 1 cấp ⚠️]              |
|                                                                                   |
|             +-------------------------------------------------------+             |
|             | [Enter]: TIẾP TỤC BỘ KHÁC       [Esc]: VỀ DASHBOARD   |             |
|             +-------------------------------------------------------+             |
+-----------------------------------------------------------------------------------+
```
