# MASTER DESIGN SYSTEM: VOCABAPP UNIFIED
## The Gamified Cognitive Language Studio (Next.js 15 + Tailwind CSS + shadcn/ui + Framer Motion)

> **Lĩnh vực:** EdTech / Gamified Language Learning & Cognitive Fluency  
> **Phiên bản:** 2.0.0 (Production Master Design System)  
> **Mục tiêu:** Hợp nhất trải nghiệm `luyentu.com` và `luyennguphap.com`, khắc phục triệt để tình trạng rối mắt của dashboard cũ bằng bố cục **Bento Grid**, hỗ trợ **Dynamic Theme Engine** đạt chuẩn **WCAG AAA**, và tối ưu trải nghiệm **Keyboard-First**.

---

## 1. TRIẾT LÝ THIẾT KẾ & TÍNH CÁCH THƯƠNG HIỆU (DESIGN PHILOSOPHY)

VocabApp Unified là sự giao thoa giữa **Tính chính xác khoa học (Cognitive Science)** của thuật toán lặp lại ngắt quãng Spaced Repetition (Leitner 6 cấp độ & FSRS) và **Năng lượng cạnh tranh hào hứng (Gamification Psychology)** của Duolingo, kết hợp chiều sâu học thuật của phòng luyện thi IELTS chuẩn khảo thí.

```mermaid
graph LR
    A["Khoa học Nhận thức<br/>(Leitner 6 Levels & FSRS)"] <--> B["MASTER DESIGN SYSTEM"]
    C["Cơ chế Trò chơi hóa<br/>(Streak, Coin, Meme, Penalty)"] <--> B
    D["Công thái học Bàn phím<br/>(Keyboard-First Shortcuts)"] <--> B
    E["Trải nghiệm Tập trung<br/>(Distraction-Free Bento Mode)"] <--> B
```

### 4 Trụ Cột Trải Nghiệm (Core UX Pillars):
1. **Cognitive Flow & Zero Distraction:**
   - Phân tách tuyệt đối 2 không gian: **Không gian Quản lý/Thống kê (Bento Management Hub)** và **Chế độ Học tập trung (Distraction-Free Focus Mode)**. Khi bắt đầu học một bộ từ hoặc vào bài Dictation, toàn bộ thanh sidebar, header và thông báo phụ tự động thu gọn êm ái, chỉ để lại không gian tương tác chính giữa học viên và kiến thức.
2. **Physicality & Tactile Micro-Interactions:**
   - Thẻ Flashcard 3D có độ sâu trường ảnh (depth), bóng đổ thực tế, và cơ chế lật 180° mượt mà 60fps qua Framer Motion. Âm thanh phím cơ (Mechanical Click), tiếng vỗ tay ăn mừng sút penalty, và meme xuất hiện tạo cảm giác thành tựu hữu hình.
3. **Loss Aversion & Dynamic Feedback:**
   - Hiệu ứng Streak Fire bập bùng theo chuỗi ngày học (`🔥🔥🔥`), Coin rơi lách cách theo nhịp combo đúng liên hoàn, đồng thời hình phạt mất mạng (Hearts) ở game Nối từ và nguy cơ đứt Streak tạo động lực duy trì kỷ luật học tập mỗi ngày.
4. **Keyboard-First Ergonomics:**
   - 100% các tác vụ học tập quan trọng (lật thẻ, chọn đáp án 1..4, gõ từ, tua audio, chuyển câu dictation, mở gợi ý) đều thao tác được qua phím tắt chuẩn, hiển thị Key Cap Badge trực quan trên UI giúp học viên không bao giờ phải nhấc tay khỏi bàn phím.

---

## 2. BẢNG MÀU THIẾT KẾ & TOKENS MÀU SẮC (WCAG AAA COMPLIANT)

Hệ thống màu sắc được thiết kế với độ tương phản cực đại (Contrast Ratio $\ge 7:1$ cho văn bản thường và $\ge 4.5:1$ cho văn bản lớn), đảm bảo khả năng đọc hoàn hảo trong cả môi trường sáng lẫn chế độ Dark Mode / OLED.

### 2.1 Bảng màu 6 Cấp độ Nhớ SRS (SRS Leitner Palette)
Mỗi cấp độ nhớ sở hữu một mã màu và gradient đặc trưng, tương thích 100% với tài liệu đặc tả `docs/REA_ANALYSIS_SPEC.md`:

| Cấp độ | Tên gọi UI | Mã Hex (Light) | Mã Hex (Dark) | Tailwind Token | Ý nghĩa nhận thức |
| :---: | :---: | :---: | :---: | :---: | :--- |
| **Level 0** | "Ôn ngay" | `#64748B` | `#94A3B8` | `srs-0` / `slate` | Từ mới nạp hoặc vừa trả lời sai |
| **Level 1** | "1 ngày" | `#EA580C` | `#FB923C` | `srs-1` / `orange` | Ghi nhớ ngắn hạn sơ cấp (24h) |
| **Level 2** | "3 ngày" | `#D97706` | `#FBBF24` | `srs-2` / `amber` | Ghi nhớ trung cấp 1 (72h) |
| **Level 3** | "7 ngày" | `#0284C7` | `#38BDF8` | `srs-3` / `sky` | Ghi nhớ trung cấp 2 (1 tuần, Khóa gợi ý) |
| **Level 4** | "14 ngày" | `#7C3AED` | `#A78BFA` | `srs-4` / `violet` | Ghi nhớ dài hạn cận master (2 tuần) |
| **Level 5** | "Đã thuộc" | `#059669` | `#34D399` | `srs-5` / `emerald` | Đã thuộc nhuần nhuyễn (Mastered) |

### 2.2 Gamification & Economy Tokens
- **Coin Gold (Tiền xu phổ thông):**
  - Base: `#F59E0B` (`amber-500`)
  - Accent/Shadow: `#B45309` (`amber-700`)
  - Glow: `rgba(245, 158, 11, 0.35)`
- **Diamond Cyan (Kim cương cao cấp):**
  - Base: `#06B6D4` (`cyan-500`)
  - Accent/Shadow: `#0E7490` (`cyan-700`)
  - Glow: `rgba(6, 182, 212, 0.4)`
- **Streak Fire Gradients (Chuỗi ngày học liên tục):**
  - Mức 1 (1 - 2 ngày): `from-amber-400 to-orange-500`
  - Mức 2 (3 - 4 ngày 🔥): `from-orange-500 to-red-500`
  - Mức 3 (5 - 9 ngày 🔥🔥): `from-red-500 via-rose-500 to-orange-500`
  - Mức 4 ($\ge 10$ ngày 🔥🔥🔥): `from-violet-600 via-fuchsia-500 to-amber-400` (Super Saiyan Flame)
- **Heart / Life Penalty:**
  - Full Heart: `#EF4444` (`red-500`)
  - Empty Heart: `#475569` (`slate-600`)

### 2.3 Dynamic Theme Engine (Cửa hàng Giao diện)
Người dùng có thể dùng Coin kiếm được từ việc học để mở khóa và trang bị các bộ Theme trong Cửa hàng:
1. **Default Pro Slate (Mặc định):** Tông nền xám trung tính hiện đại, thanh lịch, tạo cảm giác chuyên nghiệp.
2. **Cyberpunk Neon Studio:** Nền đen Carbon (`#090A0F`), điểm nhấn viền dạ quang Cyan (`#00F2FE`) và Hồng Neon (`#FE0979`), hiệu ứng Glassmorphism mờ 16px.
3. **Paper Academic Warmth:** Tông giấy kem ngà (`#FAF7F2`) cho Light Mode và Nâu xám Espresso (`#1A1715`) cho Dark Mode, tối ưu cho người thích đọc sách và làm đề IELTS thời gian dài.
4. **Midnight OLED High-Contrast:** Nền đen tuyệt đối (`#000000`), văn bản trắng tinh khiết (`#FFFFFF`), viền sắc nét, tiết kiệm pin tối đa cho màn hình OLED di động.

---

## 3. TYPOGRAPHY & PHONETIC FONT SPECIFICATION

Hệ thống phông chữ được tối ưu chuyên biệt cho việc học ngôn ngữ, đảm bảo không bao giờ bị vỡ ký tự quốc tế khi hiển thị phiên âm IPA (International Phonetic Alphabet):

```css
/* Typography Hierarchy Tokens */
--font-sans: "Plus Jakarta Sans", "Inter", -apple-system, sans-serif;
--font-display: "Outfit", "Plus Jakarta Sans", sans-serif;
--font-phonetic: "JetBrains Mono", "Fira Code", monospace;
```

### Quy tắc ghép cặp Phông (Font Pairing Rules):
- **Tiêu đề & Mốc số Gamification (Headlines & Numbers):** Sử dụng `Outfit` hoặc `Plus Jakarta Sans` với độ dày `FontWeight: 700 / 800`, mang lại cảm giác năng động, hiện đại và tràn đầy động lực.
- **Nội dung bài học & Định nghĩa (Body & Definitions):** Sử dụng `Inter` với `line-height: 1.6` và `letter-spacing: -0.011em`, tối ưu cho việc đọc nhanh và nhận diện ký tự từ vựng.
- **Phiên âm quốc tế & Phím tắt bàn phím (IPA & Keyboard Shortcuts):** Bắt buộc hiển thị bằng `JetBrains Mono` để các ký tự đặc thù như `/rɪˈzɪl.jənt/`, `/θ/`, `/ð/`, `/ʃ/`, `/ʒ/` luôn thẳng hàng, không bị méo mó và khoảng cách ký tự đồng đều (Monospaced).

---

## 4. HỆ THỐNG KHÔNG GIAN BENTO GRID (BENTO SPATIAL SYSTEM)

Để giải quyết triệt để vấn đề "quá tải thông tin và lộn xộn" của phiên bản cũ, toàn bộ trang chủ Dashboard được tái cấu trúc thành một **Bento Grid 12 cột** đáp ứng linh hoạt trên mọi kích thước màn hình:

```
+---------------------------------------------------------------------------------------+
|  HEADER: Profile Avatar | Quick Deck Selector | 🔥 Streak (12) | 🪙 Coins | 💎 Gems    |
+-------------------------------------------------------+-------------------------------+
|  BENTO CARD 1: HERO SRS CTA (Col 1-8, Row 1-2)        | BENTO CARD 2: STREAK FLAME    |
|  - Trạng thái hàng đợi ôn tập hôm nay: 24 từ đến hạn  | - Ngọn lửa 3D Motion          |
|  - Phân bổ 6 cấp độ SRS trực quan (Mini Bar)          | - Lịch nhiệt (Heatmap 30 ngày)|
|  - Nút bấm to: "BẮT ĐẦU ÔN TẬP [Space]"               | - Mốc bảo vệ Streak (Freeze)  |
+-------------------------------------------------------+-------------------------------+
|  BENTO CARD 3: 6 REFLEX GAMES LAUNCHER (Col 1-6)      | BENTO CARD 4: RECENT DICTATION|
|  - 6 thẻ icon game: Flashcard, Quiz, Match, Typing... | - Video YouTube đang nghe dở  |
|  - Điểm High-score & Coin bonus                       | - Tiến độ đục lỗ: 18/25 câu   |
+-------------------------------------------------------+-------------------------------+
|  BENTO CARD 5: IELTS WRITING RADAR (Col 7-9)          | BENTO CARD 6: REALTIME TOP    |
|  - Biểu đồ radar 4 tiêu chí Task 1 & 2                | - Bảng xếp hạng tuần Realtime |
|  - Band điểm dự phóng gần nhất (e.g. 6.5)             | - Top 3 học viên dẫn đầu EXP  |
+-------------------------------------------------------+-------------------------------+
```

### Các quy chuẩn khoảng cách (Spatial Tokens):
- **Grid Gutter:** `gap-4` ($16\text{px}$) trên máy tính bảng, `gap-6` ($24\text{px}$) trên máy tính bàn.
- **Card Padding:** `p-5` ($20\text{px}$) cho thẻ thông số nhỏ, `p-8` ($32\text{px}$) cho Hero CTA và Studio Editor.
- **Border Radius:**
  - `rounded-2xl` ($16\text{px}$) cho các Bento Cards tiêu chuẩn.
  - `rounded-3xl` ($24\text{px}$) cho Modal nổi và Flashcard 3D.
  - `rounded-lg` ($8\text{px}$) cho Phím tắt Keyboard Badges.

---

## 5. THIẾT KẾ CÔNG THÁI HỌC BÀN PHÍM (KEYBOARD-FIRST ERGONOMICS)

Tất cả các hành vi học tập cốt lõi được điều hướng thông qua bàn phím với phản hồi thị giác rõ rệt:

```mermaid
stateDiagram-v2
    [*] --> Standby: Vào phiên học
    Standby --> Flipped: Bấm Space / Enter (Lật thẻ Flashcard)
    Flipped --> Standby: Bấm 1/X (Chưa thuộc) hoặc 2/C (Đã thuộc)
    Standby --> AudioPlaying: Bấm S / Ctrl+Space (Phát âm IPA)
    Standby --> HintRevealed: Bấm Ctrl+H (Mở 1 ký tự gợi ý - Trừ Coin)
    Standby --> NextWord: Bấm Tab / Mũi tên phải (Bỏ qua câu)
```

### Bảng Ánh xạ Phím tắt Toàn hệ thống (Global Hotkey Matrix):
| Phím tắt | Phạm vi áp dụng | Hành động thực thi | Phản hồi thị giác UI |
| :---: | :--- | :--- | :--- |
| `Space` / `Enter` | Flashcard / Game | Lật mặt sau thẻ / Xác nhận nộp câu trả lời | Thẻ xoay 180° kèm hiệu ứng 3D perspective |
| `1`, `2`, `3`, `4` | Trắc nghiệm (Quiz) | Chọn đáp án A, B, C, D | Nút đáp án tương ứng sáng đèn tức thì |
| `0`, `1`, `2`, `3`, `4`, `5` | SRS Manual Grading | Chấm thẳng từ vào Level 0..5 | Thẻ bay vào hộp màu tương ứng |
| `S` hoặc `Ctrl + Space` | Toàn hệ thống | Nghe phát âm Audio TTS chuẩn | Icon loa phát sóng âm (Waveform pulse) |
| `Ctrl + S` | Dictation / Listening | Đổi tốc độ phát âm $1.0\text{x} \leftrightarrow 0.8\text{x}$ | Badge tốc độ chuyển đổi màu |
| `Ctrl + H` | Gõ từ / Nghe viết | Mở gợi ý 1 ký tự (Hint) | Chữ cái hiện ra, trừ coin tương ứng $[10, 8, 6, 3]$ |
| `Esc` | Focus Mode | Thoát chế độ tập trung, mở lại Dashboard | Animation thu nhỏ mượt mà |

---

## 6. HỆ THỐNG CHUYỂN ĐỘNG & VẬT LÝ VI MÔ (FRAMER MOTION TOKENS)

```typescript
// Bộ thông số chuyển động vật lý chuẩn cho toàn ứng dụng
export const motionTokens = {
  // Lật thẻ 3D mượt mà không giật cục
  cardFlip: {
    transition: { type: "spring", stiffness: 260, damping: 20, mass: 0.8 }
  },
  // Hiệu ứng nút bấm nảy (Tactile Tap)
  buttonTap: {
    whileHover: { scale: 1.02, transition: { duration: 0.15 } },
    whileTap: { scale: 0.96, transition: { duration: 0.1 } }
  },
  // Rung lắc khi trả lời sai (Shake Animation)
  shakeError: {
    animate: { x: [-10, 10, -8, 8, -4, 4, 0] },
    transition: { duration: 0.4, ease: "easeInOut" }
  },
  // Pháo hoa & Coin rơi khi thắng ván
  coinRewardBurst: {
    initial: { scale: 0, y: 20, opacity: 0 },
    animate: { scale: [0, 1.3, 1], y: [20, -10, 0], opacity: 1 },
    transition: { duration: 0.5, ease: "backOut" }
  }
};
```

---
> *Tài liệu MASTER.md này là tiêu chuẩn thiết kế gốc để triển khai các trang chi tiết trong thư mục `design-system/pages/` và cấu hình mã nguồn giao diện.*
