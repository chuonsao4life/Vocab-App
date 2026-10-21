# TÀI LIỆU THIẾT KẾ KIẾN TRÚC BACKEND HỢP NHẤT
# NỀN TẢNG SUPABASE & NEXT.JS 15 (APP ROUTER)

> **Dự án:** VocabApp Unified Platform (Hợp nhất `luyentu.com` & `luyennguphap.com`)  
> **Kiến trúc cốt lõi:** Next.js 15 App Router + Supabase (PostgreSQL 16, Supabase Auth, Realtime, Edge Functions, Storage)  
> **Căn cứ phân tích:** Bằng chứng REA reverse engineering từ `docs/REA_ANALYSIS_SPEC.md`  
> **Trạng thái:** Production Ready Specification

---

## 1. TỔNG QUAN CHIẾN LƯỢC HỢP NHẤT (UNIFICATION STRATEGY)

Trước đây, hệ thống bị chia cắt thành 2 ứng dụng độc lập với các hạn chế kỹ thuật:
- `luyentu.com`: Dùng backend Node.js riêng, cơ chế bảo mật client-side HMAC `X-App-Token` dễ bị giả lập khi đọc bundle, hệ thống Coin tách biệt, chỉ tập trung từ vựng đơn lẻ.
- `luyennguphap.com`: Dùng backend tại `apinguphap.luyentu.com`, hệ thống Kim Cương (Diamonds) riêng biệt, quản lý Dictation YouTube và IELTS Writing riêng lẻ, dữ liệu từ vựng phải đồng bộ qua endpoint cầu nối OAuth2 thủ công.

### Mục tiêu kiến trúc hợp nhất:
1. **Một danh tính duy nhất (Single Identity):** Dùng chung bảng `public.profiles` liên kết với `auth.users` của Supabase. Người dùng đăng nhập 1 lần (Email OTP / Google / Apple) có thể truy cập toàn bộ tính năng Từ vựng, Ngữ pháp, Dictation, Reading và Writing.
2. **Kinh tế hợp nhất (Unified Gamification Economy):**
   - **Coin (Vàng):** Đơn vị tiền tệ phổ thông kiếm được từ Streak, hoàn thành Game phản xạ, bài tập ngữ pháp, đọc báo song ngữ; dùng để mua đồ trang trí trong Shop (Meme đúng/sai, gói âm thanh, chủ đề giao diện, Avatar frame).
   - **Diamond (Kim Cương):** Đơn vị tiền tệ cao cấp kiếm từ nạp gói Pro hoặc thưởng mốc học tập cao; dùng để thanh toán các tác vụ AI nặng (Chấm bài IELTS Writing qua LLM, Bóc tách video YouTube transcript dài, AI Speaking Tutor).
   - **Streak toàn diện (Unified Daily Streak):** Hoạt động ở bất kỳ phân hệ nào (học 1 bài SRS, làm 1 ván trắc nghiệm, chép 1 câu dictation, nộp 1 bài writing hoặc check-in ô chữ) đều tích lũy vào cùng 1 chuỗi ngày học liên tục.
3. **Liên thông dữ liệu từ vựng tức thì (Frictionless Vocabulary Interoperability):**
   Khi người học gặp từ mới trong bài Dictation YouTube, bài Đọc báo song ngữ, hoặc trong phần sửa lỗi của AI chấm Writing, người học chỉ cần nhấn **"Lưu vào kho từ" (1-Click Add to Deck)**:
   - Hệ thống tự động kích hoạt Edge Function `ai-vocab-enricher` để điền IPA, từ loại, nghĩa chuẩn theo ngữ cảnh câu văn và tạo thẻ nhớ `cards`.
   - Khởi tạo ngay trạng thái `user_card_srs` ở **Level 0 (Ôn ngay)**, đưa từ vào hàng đợi Spaced Repetition của người dùng mà không cần copy/paste thủ công.

```mermaid
graph TD
    subgraph Client Application [Next.js 15 App Router Frontend]
        WebClient["Desktop & Mobile Web (React 18 / Tailwind)"]
        ServerActions["Next.js Server Actions (Mutations)"]
        RouteHandlers["Next.js Route Handlers (SSE Streaming / Webhooks)"]
    end

    subgraph Supabase Platform [Unified Backend Infrastructure]
        Auth["Supabase Auth (JWT, OTP, OAuth2)"]
        Postgres[("PostgreSQL 16 Multi-tenant DB")]
        RLS["Row Level Security (RLS Engine)"]
        Realtime["Supabase Realtime (Chat, Leaderboard)"]
        Storage["Supabase Storage (Memes, Audio, Uploads)"]
    end

    subgraph Edge Functions & AI Engine
        EF_Dictation["youtube-dictation-processor"]
        EF_Writing["ai-writing-evaluator"]
        EF_Enricher["ai-vocab-enricher"]
        LLM["Google Gemini 1.5 / OpenAI Whisper"]
    end

    WebClient --> Auth
    WebClient --> ServerActions
    WebClient --> RouteHandlers
    ServerActions --> Postgres
    RouteHandlers --> Postgres
    Postgres --- RLS
    Postgres --> Realtime
    WebClient --> Storage

    RouteHandlers --> EF_Writing
    ServerActions --> EF_Dictation
    ServerActions --> EF_Enricher
    EF_Dictation --> LLM
    EF_Writing --> LLM
    EF_Enricher --> LLM
```

---

## 2. KIẾN TRÚC ỨNG DỤNG NEXT.JS 15 APP ROUTER

Cấu trúc thư mục định tuyến theo chuẩn Next.js 15 phân tách rõ ràng giữa Public routes, Authenticated App, và API Streaming:

```
src/
├── app/
│   ├── (auth)/                  # Nhóm route xác thực công khai
│   │   ├── login/page.tsx
│   │   ├── register/page.tsx
│   │   └── verify-otp/page.tsx
│   ├── (app)/                   # Nhóm route ứng dụng chính (Yêu cầu Session Supabase)
│   │   ├── layout.tsx           # App Shell (Sidebar, Header, Coin/Diamond Bar, Streak counter)
│   │   ├── dashboard/page.tsx   # Tổng quan tiến độ, biểu đồ nhiệt Calendar, CTA ôn tập SRS
│   │   ├── vocab/               # Phân hệ Từ vựng & Game phản xạ
│   │   │   ├── decks/page.tsx   # Danh sách bộ từ cá nhân & công khai
│   │   │   ├── srs/page.tsx     # Trình học Spaced Repetition (Tự động chuyển 6 Game)
│   │   │   └── games/
│   │   │       ├── flashcard/page.tsx
│   │   │       ├── quiz/page.tsx
│   │   │       ├── matching/page.tsx
│   │   │       ├── typing/page.tsx
│   │   │       └── listening/page.tsx
│   │   ├── grammar/             # Phân hệ Ngữ pháp
│   │   │   ├── paths/page.tsx   # Danh sách chuyên đề A1 - C2
│   │   │   └── lesson/[id]/page.tsx
│   │   ├── dictation/           # Phân hệ Nghe chép chính tả & Shadowing
│   │   │   ├── explore/page.tsx # Thư viện video phân cấp CEFR
│   │   │   ├── youtube/page.tsx # Trình nhập link YouTube & báo giá Kim Cương
│   │   │   └── practice/[id]/page.tsx # Trình gõ đục lỗ 3 cấp độ + Shadowing
│   │   ├── reading/             # Phân hệ Đọc báo song ngữ
│   │   │   └── [id]/page.tsx    # Giao diện đọc song ngữ & 15 dạng câu hỏi IELTS
│   │   ├── writing/             # Phân hệ Luyện viết IELTS
│   │   │   ├── topics/page.tsx  # Danh sách đề thi Task 1 & 2
│   │   │   └── practice/[id]/page.tsx # Trình soạn thảo & Chấm điểm Radar SSE
│   │   ├── shop/page.tsx        # Cửa hàng vật phẩm, âm thanh, meme sai, theme
│   │   └── leaderboard/page.tsx # Bảng xếp hạng Tuần/Tháng/All-time Realtime
│   └── api/
│       ├── writing/stream/route.ts # Route Handler proxying SSE stream từ Edge Function
│       └── webhooks/payos/route.ts # Webhook thanh toán gói Pro tự động nạp tiền
├── components/                  # UI Components dùng chung (Radix / Tailwind)
├── lib/
│   ├── supabase/
│   │   ├── client.ts            # Browser client (createBrowserClient)
│   │   ├── server.ts            # Server client (createServerClient với cookies)
│   │   └── middleware.ts        # Route guard bảo vệ session và refresh token tự động
│   └── srs/
│       └── scheduler.ts         # Logic tính toán SRS Client & Server đồng bộ
```

---

## 3. THIẾT KẾ CƠ SỞ DỮ LIỆU POSTGRESQL (SUPABASE SCHEMA)

Toàn bộ logic nghiệp vụ được mô hình hóa trong hệ thống cơ sở dữ liệu quan hệ với tính toàn vẹn dữ liệu cao và cơ chế kiểm soát truy cập cấp hàng (Row Level Security - RLS).

### 3.1 Sơ đồ Thực thể Quan hệ (Entity Relationship Diagram - ERD)

```mermaid
erDiagram
    users ||--o{ profiles : "1-to-1 extension"
    profiles ||--o{ activity_logs : "records daily activity"
    profiles ||--o{ user_inventory : "owns items"
    shop_items ||--o{ user_inventory : "purchased by"
    profiles ||--o{ community_chat : "sends messages"
    profiles ||--o{ decks : "creates decks"
    decks ||--o{ cards : "contains cards"
    profiles ||--o{ user_card_srs : "tracks mastery"
    cards ||--o{ user_card_srs : "reviewed by"

    grammar_paths ||--o{ grammar_lessons : "contains lessons"
    grammar_lessons ||--o{ grammar_exercises : "has interactive exercises"
    profiles ||--o{ user_grammar_progress : "tracks lesson completion"
    grammar_lessons ||--o{ user_grammar_progress : "progress on"

    profiles ||--o{ dictation_videos : "imports youtube videos"
    dictation_videos ||--o{ user_dictation_progress : "progress on"
    profiles ||--o{ user_dictation_progress : "practices dictation"

    reading_articles ||--o{ user_reading_attempts : "attempted in"
    profiles ||--o{ user_reading_attempts : "reads and answers"

    writing_prompts ||--o{ writing_submissions : "attempted in"
    profiles ||--o{ writing_submissions : "submits essays"
```

---

## 4. QUY TRÌNH KINH TẾ GAMIFICATION & ĐỒNG BỘ STREAK AN TOÀN

Trong ứng dụng cũ, tính toán điểm và streak diễn ra ở client và gửi qua các HTTP POST riêng lẻ, dễ bị gian lận. Hệ thống mới chuyển toàn bộ logic nhạy cảm này vào **PostgreSQL Stored Procedures (Stored Functions)** với quyền `SECURITY DEFINER` để đảm bảo tính nguyên tử (Atomicity):

### 4.1 Quy tắc Tích lũy Streak Hàng ngày (`record_user_activity`)
1. Khi học viên hoàn thành bất kỳ hành động học tập nào (`srs_review`, `dictation`, `grammar_exercise`, `writing_task`, v.v.):
   - Hàm ghi nhận bản ghi vào `activity_logs`.
   - Kiểm tra ngày hoạt động gần nhất (`last_activity_date`) của học viên trong `profiles`:
     - **Cùng ngày hôm nay (`last_activity_date = CURRENT_DATE`):** Streak giữ nguyên, chỉ cộng dồn số lượt hoàn thành và Coin.
     - **Ngày hôm qua (`last_activity_date = CURRENT_DATE - 1`):** Tăng `current_streak = current_streak + 1`. Đồng thời cập nhật `longest_streak = GREATEST(longest_streak, current_streak)`.
     - **Cách xa hơn 1 ngày (`last_activity_date < CURRENT_DATE - 1`):** Kiểm tra xem học viên có sở hữu vật phẩm `streak_freeze` đang kích hoạt không:
       - Nếu có: Tiêu hao 1 vật phẩm `streak_freeze`, bảo toàn streak.
       - Nếu không: Reset `current_streak = 1`.
   - Cập nhật `last_activity_date = CURRENT_DATE`.

### 4.2 Động cơ Tính Coin & Streak Bonus (`award_game_coins`)
Theo đúng thuật toán reverse-engineered từ `SharedQuizGame.BE38mzmg.js`:
- Base Coin = $10$ coins khi trả lời đúng.
- Sử dụng gợi ý (Hint Penalty): Khấu trừ theo các bậc $[10, 8, 6, 3]$ coins dựa trên số lần bấm gợi ý `hintCount`.
- Streak Bonus:
  - $\text{streak} \ge 10 \implies +8 \text{ coins}$
  - $\text{streak} \ge 5 \implies +5 \text{ coins}$
  - $\text{streak} \ge 3 \implies +2 \text{ coins}$
  - $\text{streak} < 3 \implies +0 \text{ coins}$
- Trần phiên chơi an toàn: Giới hạn tối đa $5.000$ coins cho một phiên nhằm loại bỏ triệt để hành vi can thiệp DOM / Auto-bot.

---

## 5. THUẬT TOÁN SRS LEITNER 6 CẤP ĐỘ + FSRS CAPABILITIES

Bảng `user_card_srs` được thiết kế linh hoạt hỗ trợ 2 chế độ:
1. **Chế độ Leitner 6 cấp độ truyền thống (Chuẩn Luyentu.com):**
   - **Level 0:** $\Delta t = 0$ ngày (Ôn ngay)
   - **Level 1:** $\Delta t = 1$ ngày
   - **Level 2:** $\Delta t = 3$ ngày
   - **Level 3:** $\Delta t = 7$ ngày (Khóa nút gợi ý)
   - **Level 4:** $\Delta t = 14$ ngày (Khóa nút gợi ý)
   - **Level 5:** $\Delta t = \text{level5\_review\_days}$ (Mặc định `0` = Mastered vĩnh viễn, hoặc lặp lại sau `15, 30, 45, 60` ngày).
   - Đúng: $L_{\text{next}} = \min(5, L + 1)$
   - Sai: $L_{\text{next}} = \max(0, L - 1)$
2. **Trường mở rộng cho FSRS (Free Spaced Repetition Scheduler):**
   - Lưu trữ các chỉ số `stability` (độ ổn định của ký ức), `difficulty` (độ khó nội tại của từ), `lapses` (số lần quên) và `repetitions` (số lần ôn thành công).
   - Cho phép hệ thống nâng cấp mượt mà lên thuật toán FSRS hiện đại trong tương lai mà không phải thay đổi cấu trúc bảng.

---

## 6. THIẾT KẾ 3 SUPABASE EDGE FUNCTIONS

### 6.1 `youtube-dictation-processor`
- **Mục đích:** Nhận URL video YouTube, trích xuất phụ đề gốc, gọi AI dịch nghĩa tiếng Việt từng câu chuẩn xác, phân đoạn âm thanh theo timestamp và tự động sinh dữ liệu đục lỗ 3 cấp độ (`easy`, `medium`, `hard`).
- **Khấu trừ Kim Cương:** Kiểm tra số dư người dùng qua bảng `profiles` và trừ kim cương theo 4 bậc thời lượng video ($<5$p: 30, $5-20$p: 50, $20-60$p: 100, $60-120$p: 200).

### 6.2 `ai-writing-evaluator`
- **Mục đích:** Đóng vai trò là giám khảo chấm thi IELTS Writing ảo cho cả Task 1 và Task 2.
- **Tính năng:**
  - Hỗ trợ phản hồi theo giao thức **Server-Sent Events (SSE)** tương thích hàm client `hd()` của Luyennguphap.
  - Phân tích chi tiết 4 tiêu chí: Task Achievement / Response, Coherence & Cohesion, Lexical Resource, Grammatical Range & Accuracy.
  - Cung cấp danh sách sửa lỗi từng câu `detailedCorrections`: nguyên văn, câu sửa chuẩn phong cách học thuật (Academic tone), giải thích ngữ pháp.
  - Viết lại một bài văn mẫu điểm $8.0+$.

### 6.3 `ai-vocab-enricher`
- **Mục đích:** Biến bất kỳ từ vựng hoặc cụm từ mới nào được người dùng lưu (từ bài Dictation, bài Đọc báo, hoặc bài Sửa lỗi Writing) thành một thẻ học hoàn chỉnh trong tích tắc.
- **Dữ liệu sinh tự động:**
  - Phiên âm quốc tế IPA chuẩn xác.
  - Phân loại từ loại chính xác theo ngữ cảnh câu văn (Noun, Verb, Adjective, Phrasal Verb, Idiom).
  - Bản dịch tiếng Việt ngắn gọn, dễ nhớ.
  - Câu ví dụ tiếng Anh tự nhiên kèm bản dịch tiếng Việt tương ứng.
  - Khởi tạo ngay trạng thái SRS Level 0 trong database.

---
> *Tài liệu này là kim chỉ nam kiến trúc để triển khai file migration cơ sở dữ liệu `supabase/migrations/0001_initial_schema.sql` và mã nguồn các Edge Functions đi kèm.*
