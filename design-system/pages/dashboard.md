# ĐẶC TẢ GIAO DIỆN TRANG CHỦ & BENTO DASHBOARD
## File: `design-system/pages/dashboard.md`

> **Mục đích:** Tối ưu hóa toàn diện màn hình quản lý học tập và theo dõi tiến độ, giải quyết dứt điểm sự lộn xộn của bản gốc bằng bố cục **Bento Grid 12 cột**, tích hợp Heatmap lịch hoạt động, biểu đồ phân bổ 6 cấp độ SRS, Widget ngọn lửa Streak động, Shop preview và Bảng xếp hạng Realtime.

---

## 1. BỐ CỤC BENTO GRID 12 CỘT TỔNG THỂ

```
+---------------------------------------------------------------------------------------------------------+
|                                    APP TOP BAR (Sticky Glassmorphism)                                    |
| [Logo + VocabApp] | [Deck Selector Dropdown] | [Search ⌘K] | [🔥 12 Days] [🪙 1,450] [💎 120] | [Avatar]   |
+---------------------------------------------------------------------------------------------------------+
| BENTO GRID CONTAINER (max-w-7xl mx-auto p-6 grid grid-cols-1 md:grid-cols-12 gap-6)                    |
|                                                                                                         |
| [Col 1-8 / Row 1-2]: HERO SRS ACTION CENTER                [Col 9-12 / Row 1-2]: STREAK FLAME & HEATMAP |
| - Lời chào cá nhân hóa + Động lực hôm nay                  - Ngọn lửa 3D Framer Motion                  |
| - Thống kê: "28 từ cần ôn tập ngay hôm nay"                - Chuỗi hiện tại: 12 ngày liên tiếp          |
| - Thanh tiến độ 6 màu phân bổ Level 0 -> Level 5            - Heatmap 30 ngày gần nhất (GitHub style)    |
| - Nút CTA chính to bản: "BẮT ĐẦU ÔN TẬP [Space]"           - Nút kích hoạt / Mua "Bảo vệ chuỗi"         |
| - Bộ lọc theo Deck hoặc theo cấp độ SRS                                                                 |
|                                                                                                         |
| [Col 1-6 / Row 3]: 6 REFLEX GAMES LAUNCHER                 [Col 7-12 / Row 3]: RECENT DICTATION YOUTUBE |
| - Lưới 6 thẻ game icon sắc nét:                            - Thumbnail video YouTube đang luyện dở      |
|   1. Flashcard 3D       4. Gõ từ phản xạ                   - Tiêu đề & Cấp độ CEFR (B2)                 |
|   2. Trắc nghiệm 30s    5. Nghe viết chính tả              - Tiến độ chép đục lỗ: 14 / 22 câu           |
|   3. Nối từ 8 cặp       6. Tổng hợp phản xạ                - Nút bấm: "Tiếp tục nghe [Enter]"           |
|                                                                                                         |
| [Col 1-4 / Row 4]: IELTS WRITING RADAR                     [Col 5-8 / Row 4]: BILINGUAL NEWS SPOTLIGHT  |
| - Biểu đồ Radar 4 tiêu chí (TA, CC, LR, GRA)               - Bài báo song ngữ hôm nay                   |
| - Điểm Band ước tính gần nhất: 6.5                         - Thống kê: 8 từ mới thuộc Oxford 5000       |
| - Đề thi đề xuất hôm nay (Task 2)                          - Nút bấm: "Đọc báo song ngữ"                |
|                                                                                                         |
| [Col 9-12 / Row 4]: REALTIME LEADERBOARD & SHOP QUICK VIEW                                              |
| - Tab chuyển đổi: "Bảng xếp hạng Tuần" / "Vật phẩm Shop hot"                                            |
| - Top 3 học viên dẫn đầu tuần kèm huy hiệu Vàng/Bạc/Đồng                                                |
| - Xem nhanh gói Meme khi trả lời sai mới mở bán                                                         |
+---------------------------------------------------------------------------------------------------------+
```

---

## 2. CHI TIẾT CÁC BENTO COMPONENT VÀ CÔNG THÁI HỌC UI

### 2.1 Bento Hero SRS Action Center (`HeroSrsCard`)
- **Visual Design:** Nền gradient huyền ảo nhẹ (`bg-gradient-to-br from-primary/10 via-background to-secondary/5`), viền kính mờ (`border border-border/60 backdrop-blur-md`).
- **Thanh phân bổ 6 cấp độ SRS (Interactive Segmented Bar):**
  - Hiển thị tỷ lệ số từ ở từng cấp độ bằng 6 dải màu chuẩn:
    - `Level 0` (Xám Slate) $\to$ `Level 1` (Cam) $\to$ `Level 2` (Vàng) $\to$ `Level 3` (Xanh da trời) $\to$ `Level 4` (Tím) $\to$ `Level 5` (Xanh ngọc).
  - Hover chuột vào từng đoạn sẽ hiển thị tooltip giải thích: *"Level 3: 45 từ - Chu kỳ ôn tập 7 ngày tới"*.
- **Nút CTA "Bắt đầu ôn tập":**
  - Kích thước lớn, hiệu ứng nảy khi hover (`scale-102`), tích hợp sẵn Key Cap Badge `[Space]` bên cạnh chữ.
  - Nhấp chuột hoặc bấm `Space` trên trang chủ sẽ lập tức kích hoạt transition mượt mà mở Focus Mode toàn màn hình.

### 2.2 Bento Streak Flame & Activity Heatmap (`StreakCard`)
- **Animation ngọn lửa:**
  - Sử dụng Framer Motion tạo chuyển động uốn lượn ngẫu nhiên của ngọn lửa (`animate={{ scale: [1, 1.05, 1], rotate: [-1, 1, -1] }}`).
  - Màu ngọn lửa biến đổi theo mốc ngày:
    - $1 - 2$ ngày: Lửa vàng cam nhẹ.
    - $3 - 9$ ngày: Lửa đỏ rực rỡ (`🔥🔥`).
    - $\ge 10$ ngày: Lửa tím viền neon dạ quang (`🔥🔥🔥 Super Streak`).
- **Heatmap 30 ngày:** Lưới 5 hàng $\times$ 7 cột các ô vuông nhỏ bo tròn (`rounded-sm`). Mỗi ô đổi màu từ xám mờ (chưa học) đến xanh ngọc đậm (học $> 50$ từ/ngày).
- **Streak Freeze Protection:** Nếu người dùng đã trang bị vật phẩm "Bảo vệ chuỗi", hiển thị icon Khiên Băng xanh lấp lánh bên cạnh ngọn lửa.

### 2.3 Bento 6 Reflex Games Hub (`GamesHubCard`)
- 6 thẻ game được bài trí dạng lưới $3 \times 2$:
  1. **Flashcard 3D:** Icon thẻ lật, nhãn *"Tự chấm điểm Leitner"*.
  2. **Trắc nghiệm:** Icon đồng hồ bấm giờ 30s, nhãn *"Sút Penalty ăn mừng"*.
  3. **Nối từ:** Icon mảnh ghép, nhãn *"5 Trái tim & 8 cặp từ"*.
  4. **Gõ từ phản xạ:** Icon bàn phím, nhãn *"Thử thách gõ chính xác 100%"*.
  5. **Nghe viết:** Icon tai nghe & sóng âm, nhãn *"Dictation chuẩn âm bản xứ"*.
  6. **Tổng hợp:** Icon tia chớp, nhãn *"Xen kẽ tăng phản xạ não bộ"*.
- Mỗi thẻ hiển thị huy hiệu `Coin Bonus x1.5` nếu đang có sự kiện giờ vàng.

### 2.4 Bento Realtime Leaderboard & Shop Quick Preview
- Tích hợp Tabs chuyển đổi nhanh:
  - **Tab Xếp hạng:** Hiển thị vị trí hiện tại của người dùng (e.g. `#14`) so với Top 3 dẫn đầu, cập nhật trực tiếp qua Supabase Realtime khi có người khác vừa hoàn thành bài học.
  - **Tab Cửa hàng:** Hiển thị 2 vật phẩm trang trí hot nhất (Ví dụ: *"Gói meme Mèo ngáo khi trả lời sai"* hoặc *"Gói âm thanh gõ bàn phím cơ Switch Blue"*). Bấm 1 nút là trừ Coin trang bị ngay.

---

## 3. CHẾ ĐỘ TẬP TRUNG (DISTRACTION-FREE FOCUS MODE)

Khi người dùng nhấn vào bất kỳ bài học hoặc game phản xạ nào:
1. **Transition:** Toàn bộ App Top Bar và các Bento Card xung quanh thu nhỏ và mờ dần (`opacity: 0, scale: 0.96`) trong vòng $300\text{ms}$.
2. **Focus Canvas:** Khung tương tác học tập được đặt ở chính giữa màn hình (Center-aligned), nền tối sẫm hoặc xám dịu mắt.
3. **Thanh Header tối giản:** Chỉ hiển thị nút thoát `[Esc]`, thanh tiến trình thanh mảnh ở cạnh trên cùng, và số Coin kiếm được trong phiên.
4. **Không có bất kỳ pop-up hay banner quảng cáo nào:** Giữ trọn vẹn trạng thái dòng chảy nhận thức (Cognitive Flow State).
