# 🚀 VocabApp Unified (Cognitive Language Studio)

> **Nền tảng học tiếng Anh Spaced Repetition (SRS Leitner 6 cấp) kết hợp 6 chế độ Game phản xạ, Kho Ngữ pháp Destination B2, YouTube Dictation & Shadowing và IELTS Writing AI.**  
> Dự án hợp nhất toàn diện kiến trúc từ hệ sinh thái `luyentu.com` & `luyennguphap.com`.

---

## 📌 Mục Lục

1. [Tổng Quan Dự Án](#-tổng-quan-dự-án)
2. [Tech Stack Chi Tiết](#-tech-stack-chi-tiết)
3. [Kiến Trúc & Các Phân Hệ Cốt Lõi](#-kiến-trúc--các-phân-hệ-cốt-lõi)
4. [Cấu Trúc Thư Mục Dự Án](#-cấu-trúc-thư-mục-dự-án)
5. [Hướng Dẫn Khởi Tạo & Cài Đặt (Quick Start)](#-hướng-dẫn-khởi-tạo--cài-đặt-quick-start)
6. [Cấu Hình Biến Môi Trường (.env)](#-cấu-hình-biến-môi-trường-env)
7. [Cơ Sở Dữ Liệu & Supabase Migrations](#-cơ-sở-dữ-liệu--supabase-migrations)
8. [Bộ Scripts Tự Động Hóa & Kiểm Thử](#-bộ-scripts-tự-động-hóa--kiểm-thử)
9. [Hệ Thống Phím Tắt & Trải Nghiệm Người Dùng](#-hệ-thống-phím-tắt--trải-nghiệm-người-dùng)

---

## 🌟 Tổng Quan Dự Án

**VocabApp Unified** giải quyết bài toán phân mảnh dữ liệu của các nền tảng học tiếng Anh truyền thống bằng việc đưa toàn bộ lộ trình học vào **một danh tính duy nhất (Single Identity)** và **một nền kinh tế Gamification hợp nhất**:

- **Kho Từ vựng & SRS Thông minh:** Quản lý hàng đợi ôn tập dựa trên thời gian thực (*Due Today*, *Overdue*, *New Cards*) theo thuật toán Leitner 6 cấp chuẩn hóa và trường mở rộng FSRS.
- **6 Chế độ Game phản xạ:** Flashcard 3D, Trắc nghiệm 4 đáp án, Nối từ nhanh, Gõ từ ngữ cảnh, Nghe viết chính tả và Thử thách xen kẽ.
- **Destination B2 Grammar Curriculum:** 28 Units đầy đủ lý thuyết, bảng tổng hợp công thức chuẩn hóa, hơn 3.600 câu bài tập tương tác với cơ chế *Self-Healing* tự động đối chiếu đáp án gốc từ Answer Key PDF.
- **YouTube Dictation & Shadowing:** Nghe chép chính tả phân đoạn video YouTube, tự động đục lỗ 3 cấp độ (Easy, Medium, Hard), luyện nói nhại giọng (Shadowing).
- **IELTS Writing AI Evaluator:** Chấm bài IELTS Writing Task 1 & Task 2 theo 4 tiêu chí khảo thí chính thức (TR, CC, LR, GRA) qua luồng truyền tin thời gian thực **Server-Sent Events (SSE)**.
- **Đọc báo Song ngữ:** Phân tích độ khó CEFR, tra cứu từ vựng 1-chạm (*Word Lookup Popover*) và lưu ngay vào hàng đợi ôn tập SRS Level 0.
- **Kinh tế Gamification:** Tích lũy Coin & Diamond, chuỗi ngày học Streak liên tục, đóng băng Streak (Freeze Shield), Cửa hàng đổi Theme (Slate, Cyberpunk, Paper, Midnight), Meme đúng/sai và Bảng xếp hạng Realtime.

---

## 💻 Tech Stack Chi Tiết

### 🎨 Frontend & UI Layer
- **Framework:** [Next.js 15](https://nextjs.org/) (App Router, Server & Client Components)
- **UI Core:** [React 18](https://react.dev/), [TypeScript 5](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS 3.4](https://tailwindcss.com/), [PostCSS](https://postcss.org/), `tailwindcss-animate`, `clsx`, `tailwind-merge`
- **Component Primitives:** [Radix UI](https://www.radix-ui.com/) (`@radix-ui/react-slot`), [Class Variance Authority (CVA)](https://cva.style/)
- **Animations & Hiệu ứng 3D:** [Framer Motion 11](https://www.framer.com/motion/) (Lật thẻ 3D, hiệu ứng chuyển trang mượt mà), [Canvas Confetti](https://github.com/catdad/canvas-confetti)
- **Icons:** [Lucide React](https://lucide.dev/)
- **State Management:** [Zustand 5](https://github.com/pmndrs/zustand) tích hợp middleware `persist` (Local Storage) lưu trạng thái game, tiến độ bài tập, số dư xu/kim cương và theme.
- **Typography:** Google Fonts tối ưu qua `next/font`:
  - `Be Vietnam Pro` (Body / Nội dung tiếng Việt chuẩn xác)
  - `Plus Jakarta Sans` (Display / Tiêu đề hiện đại)
  - `JetBrains Mono` (Monospace / Phiên âm IPA, phím tắt, code)
- **Synthesizer Audio Engine:** Bộ tổng hợp âm thanh tự động thời gian thực bằng **Web Audio API** (Oscillator dao động sóng Sine/Sawtooth cho âm đúng/sai/hoàn thành) + **Web Speech API** phát âm giọng đọc bản xứ Anh/Mỹ mà không phụ thuộc file âm thanh ngoài.

### ⚙️ Backend, AI & Edge Infrastructure
- **BaaS (Backend as a Service):** [Supabase](https://supabase.com/)
  - **Database:** PostgreSQL 16 với Row Level Security (RLS) bảo vệ từng hàng dữ liệu.
  - **Auth:** Supabase Auth (JWT, Magic Link, Email OTP, OAuth2).
  - **Realtime:** Supabase Realtime Channels (Cập nhật Bảng xếp hạng và Community Chat).
  - **Edge Functions (Deno TypeScript):**
    - `ai-vocab-enricher`: Trích xuất ngữ cảnh, tạo phiên âm IPA, nghĩa tiếng Việt và ví dụ song ngữ tự động khi lưu từ.
    - `ai-writing-evaluator`: Chấm điểm IELTS Writing 4 tiêu chí và xuất stream SSE.
    - `youtube-dictation-processor`: Bóc tách phụ đề YouTube, dịch nghĩa câu và sinh bộ bài tập đục lỗ.
- **Mô hình AI (LLM & Audio):** Google Gemini 1.5 Pro / Flash API, OpenAI Whisper API.

### 🛠️ Data Pipeline & Testing Suite
- **Kiểm thử E2E:** [Playwright](https://playwright.dev/)
- **Xử lý dữ liệu & OCR:** Python 3 (`pdfplumber`, `PyPDF2`, `regex`) phục vụ trích xuất và chuẩn hóa bộ sách *Destination B2 Grammar & Vocabulary*.

---

## 🏛️ Kiến Trúc & Các Phân Hệ Cốt Lõi

```mermaid
graph TD
    subgraph Client [Next.js 15 Client Application]
        Dashboard["Dashboard & Heatmap"]
        SRSModule["SRS Leitner 6-Level Engine"]
        GameHub["6 Game phản xạ Hub"]
        GrammarHub["Destination B2 Curriculum (28 Units)"]
        DictationHub["YouTube Dictation & Shadowing"]
        WritingHub["IELTS Writing AI Evaluator (SSE)"]
        ReadingHub["Bilingual Reading & Word Lookup"]
        ShopHub["Gamification Shop & Themes"]
    end

    subgraph StateStore [Zustand Persistence Layer]
        GameStore["useGameStore (Coins, Diamonds, Streak)"]
        SrsSaver["useSrsSaver (Decks, SRS Schedule)"]
        AudioEngine["Web Audio Synthesizer & Speech TTS"]
    end

    subgraph Backend [Supabase & PostgreSQL 16]
        Profiles[("public.profiles")]
        DecksCards[("decks & cards")]
        SRSProgress[("user_card_srs")]
        GrammarCurriculum[("grammar_curriculum & exercises")]
        RLSEngine["Row Level Security (RLS)"]
    end

    subgraph EdgeAI [Supabase Edge Functions & AI Engine]
        EF_Enricher["ai-vocab-enricher"]
        EF_Writing["ai-writing-evaluator"]
        EF_Dictation["youtube-dictation-processor"]
        Gemini["Google Gemini 1.5 Pro"]
    end

    Client --> StateStore
    Client --> Backend
    Client --> EdgeAI
    EdgeAI --> Gemini
    Backend --- RLSEngine
```

### 1. Thuật toán SRS Leitner 6 Cấp Độ
| Cấp độ | Tên gọi | Chu kỳ lặp ($\Delta t$) | Ghi chú & Giới hạn |
| :--- | :--- | :--- | :--- |
| **Level 0** | Mới học (New) | Ôn ngay ($\Delta t = 0$ ngày) | Mặc định khi vừa tạo thẻ hoặc lưu từ vựng mới |
| **Level 1** | Khởi đầu | Sau 1 ngày | Bắt đầu chu trình củng cố trí nhớ ngắn hạn |
| **Level 2** | Ghi nhớ cơ bản | Sau 3 ngày | Ôn tập nhận diện từ vựng |
| **Level 3** | Thành thạo trung cấp | Sau 7 ngày | **Khóa nút gợi ý**, yêu cầu phản xạ tự nhiên |
| **Level 4** | Khắc sâu | Sau 14 ngày | Thử thách phản xạ nâng cao |
| **Level 5** | Nắm vững vĩnh viễn | Mastered (15 - 60 ngày hoặc vĩnh viễn) | Thẻ đã đi vào trí nhớ dài hạn |

- **Đánh giá Thẻ:**
  - `Again` (Quên): Đưa về Level 0 (Học lại ngay).
  - `Hard` (Khó): Giữ nguyên cấp hiện tại, ôn lại trong thời gian ngắn.
  - `Good` (Tốt): Tăng lên 1 cấp ($L_{\text{next}} = \min(5, L + 1)$).
  - `Easy` (Dễ): Tăng lên 1 cấp hoặc nhảy bậc thời gian.

---

## 📂 Cấu Trúc Thư Mục Dự Án

```
VocabApp/
├── .next/                         # Next.js build cache
├── docs/                          # Tài liệu kiến trúc chuyên sâu
│   ├── BACKEND_ARCHITECTURE.md    # Đặc tả chi tiết cơ sở dữ liệu & Supabase
│   └── REA_ANALYSIS_SPEC.md       # Phân tích Reverse Engineering & Bằng chứng kỹ thuật
├── public/                        # Tài nguyên tĩnh (Favicon, Logo, Images)
├── scripts/                       # Bộ công cụ xử lý dữ liệu & kiểm thử
│   ├── destination_b2_key_only.pdf# File PDF đáp án gốc Destination B2
│   ├── extract_answer_key_pdf.py  # Script Python bóc tách đáp án từ PDF
│   ├── generate_ground_truth.py   # Tạo tệp JSON chuẩn đối chiếu
│   ├── self_heal_keys.py          # Script tự động chữa lành đáp án bài tập
│   ├── playwright_validator.js    # Test Runner E2E kiểm tra toàn bộ màn hình
│   └── crawl-luyennguphap.ts      # Công cụ đồng bộ nội dung bài tập
├── src/
│   ├── app/                       # Next.js 15 App Router
│   │   ├── api/                   # Route Handlers
│   │   │   └── grammar/route.ts   # API truy vấn cây thư mục ngữ pháp & bài tập
│   │   ├── decks/page.tsx         # Quản lý bộ thẻ từ vựng & Import Anki/Excel
│   │   ├── dictation/page.tsx     # YouTube Dictation & Luyện phát âm Shadowing
│   │   ├── grammar/page.tsx       # Trình học 28 Units Destination B2 toàn diện
│   │   ├── leaderboard/page.tsx   # Bảng xếp hạng & Chat cộng đồng Realtime
│   │   ├── reading/page.tsx       # Đọc báo song ngữ & 15 dạng câu hỏi IELTS
│   │   ├── shop/page.tsx          # Cửa hàng Theme, Meme, Âm thanh & Freeze
│   │   ├── study/
│   │   │   ├── games/page.tsx     # 6 Chế độ Game phản xạ từ vựng
│   │   │   └── srs/page.tsx       # Trình ôn tập thẻ SRS Spaced Repetition 3D
│   │   ├── writing/page.tsx       # Trình soạn thảo & Chấm điểm IELTS Writing AI
│   │   ├── globals.css            # Thiết lập Tailwind, Themes và Font Variables
│   │   ├── layout.tsx             # Root Layout (Font inject, ngrok headers, AppShell)
│   │   └── page.tsx               # Dashboard trung tâm (Heatmap, Tiến độ, Quick Action)
│   ├── components/
│   │   ├── layout/
│   │   │   ├── app-header.tsx     # Thanh Header hiển thị Xu, Kim Cương, Streak
│   │   │   └── app-shell.tsx      # Sidebar điều hướng, Responsive Drawer, Sound Toggle
│   │   └── ui/
│   │       ├── badge.tsx          # UI Badge đa trạng thái
│   │       ├── bento-grid.tsx     # Layout hiển thị dạng Bento Box
│   │       ├── button.tsx         # Nút bấm tương tác hỗ trợ âm thanh
│   │       ├── card.tsx           # Thẻ hiển thị nội dung
│   │       ├── flashcard-3d.tsx   # Thẻ Flashcard 3D lật 2 mặt (Framer Motion)
│   │       ├── keyboard-badge.tsx # Hiển thị phím tắt trực quan (Kbd)
│   │       └── word-lookup-popover.tsx # Popover tra từ nhanh & Lưu vào SRS Lv0
│   ├── data/
│   │   ├── grammar-curriculum.json       # Toàn bộ dữ liệu 28 Units Destination B2
│   │   └── grammar-curriculum-index.json # Chỉ mục mục lục tra cứu nhanh
│   ├── lib/
│   │   ├── audio.ts               # Web Audio API Synthesizer & Speech TTS Engine
│   │   ├── grammar-utils.ts       # Chuẩn hóa xâu ký tự, so sánh đáp án mềm dẻo
│   │   ├── srs-engine.ts          # Động cơ tính toán lịch ôn Spaced Repetition
│   │   ├── utils.ts               # Tiện ích format tiền tệ, thời gian, classNames
│   │   ├── data/roadmaps.ts       # Dữ liệu mẫu các bộ thẻ lộ trình (IELTS, Oxford, TOEIC)
│   │   ├── importer/anki-excel-importer.ts # Bộ chuyển đổi file CSV/Excel/Anki
│   │   ├── store/
│   │   │   ├── use-game-store.ts  # Zustand store cho phiên chơi, coin, streak
│   │   │   └── use-srs-saver.ts   # Zustand store quản lý decks & thẻ nhớ cá nhân
│   │   └── supabase/client.ts     # Supabase Browser Client
│   └── middleware.ts              # Route Guard & bypass cảnh báo ngrok
├── supabase/                      # Cấu hình & tài nguyên Supabase
│   ├── functions/                 # Supabase Edge Functions (Deno)
│   │   ├── ai-vocab-enricher/     # Edge Function bóc tách & tạo thẻ từ vựng AI
│   │   ├── ai-writing-evaluator/  # Edge Function chấm bài IELTS Writing SSE
│   │   └── youtube-dictation-processor/ # Edge Function xử lý video YouTube
│   └── migrations/
│       └── 0001_initial_schema.sql# Toàn bộ schema PostgreSQL, RLS, Stored Procedures
├── next.config.mjs                # Cấu hình Next.js & Cross-Origin Headers
├── package.json                   # Khai báo thư viện & lệnh thực thi
├── tailwind.config.ts             # Cấu hình bảng màu, font chữ & animation
└── tsconfig.json                  # Cấu hình TypeScript compiler
```

---

## ⚡ Hướng Dẫn Khởi Tạo & Cài Đặt (Quick Start)

### 1. Yêu Cầu Môi Trường (Prerequisites)
- **Node.js:** Phiên bản `>= 18.18.0` (Khuyến nghị **Node.js 20 LTS** hoặc **Node.js 22**)
- **Trình quản lý gói:** `npm`, `yarn` hoặc `pnpm`
- **Python (Tùy chọn):** Phiên bản `>= 3.9` (Chỉ cần khi chạy các script bóc tách giáo trình từ PDF)

---

### 2. Cài Đặt Dependencies

Clone dự án về máy và chuyển vào thư mục dự án:
```bash
git clone <URL_REPOSITOY_CUA_BAN>
cd VocabApp
```

Cài đặt các gói thư viện Node.js:
```bash
npm install
```
*(Hoặc dùng `pnpm install` / `yarn install` tùy theo nhu cầu của bạn)*

---

### 3. Cấu Hình Biến Môi Trường (.env)

Tạo file `.env.local` ở thư mục gốc của dự án:
```bash
cp .env.example .env.local
```

Nếu chưa có file mẫu, tạo file `.env.local` với nội dung sau:
```env
# ============================================================================
# CẤU HÌNH SUPABASE (Bắt buộc cho xác thực & lưu trữ dữ liệu đám mây)
# ============================================================================
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# SUPABASE SERVICE ROLE (Chỉ dùng cho môi trường server-side hoặc Edge Functions)
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# ============================================================================
# CẤU HÌNH TRÍ TUỆ NHÂN TẠO (Google Gemini API & OpenAI Whisper)
# ============================================================================
GEMINI_API_KEY=AIzaSy...
OPENAI_API_KEY=sk-...

# ============================================================================
# CẤU HÌNH MẠNG & NGROK (Nếu chạy dev qua ngrok tunnel)
# ============================================================================
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

> **Ghi chú:** Dự án được thiết kế kèm **cơ chế Fallback & Offline-First thông minh**. Nếu chưa điền Supabase credentials, ứng dụng vẫn hoạt động trọn vẹn thông qua Mock Engine và Local Storage (`zustand/persist`).

---

### 4. Khởi Chạy Môi Trường Phát Triển (Development)

Chạy máy chủ dev của Next.js:
```bash
npm run dev
```

Mở trình duyệt và truy cập:
👉 **[http://localhost:3000](http://localhost:3000)**

---

### 5. Build Kiểm Tra & Chạy Production

Để kiểm tra tính hợp lệ của TypeScript và tối ưu hóa ứng dụng cho môi trường Production:

```bash
# Build ứng dụng
npm run build

# Chạy bản build Production
npm run start
```

---

## 🗄️ Cơ Sở Dữ Liệu & Supabase Migrations

Dự án cung cấp sẵn file migration đầy đủ bao gồm định nghĩa bảng, quan hệ, chỉ mục, enum, chính sách Row Level Security (RLS) và các Stored Functions chống gian lận.

### Triển khai lên Supabase:
1. **Cách 1: Sử dụng Supabase CLI (Khuyến nghị)**
   ```bash
   # Đăng nhập vào Supabase CLI
   npx supabase login

   # Liên kết với project Supabase của bạn
   npx supabase link --project-ref your-project-id

   # Đẩy file migration lên database
   npx supabase db push
   ```

2. **Cách 2: Áp dụng trực tiếp qua Supabase SQL Editor**
   - Mở giao diện Supabase Dashboard -> **SQL Editor**.
   - Copy toàn bộ nội dung file [supabase/migrations/0001_initial_schema.sql](supabase/migrations/0001_initial_schema.sql).
   - Nhấn **Run** để khởi tạo các bảng và các hàm bảo mật.

### Triển khai Supabase Edge Functions:
```bash
# Deploy function làm giàu từ vựng bằng AI
npx supabase functions deploy ai-vocab-enricher

# Deploy function chấm điểm bài viết IELTS Writing (SSE)
npx supabase functions deploy ai-writing-evaluator

# Deploy function xử lý transcript & sinh bài tập YouTube
npx supabase functions deploy youtube-dictation-processor
```

---

## 🤖 Bộ Scripts Tự Động Hóa & Kiểm Thử

Thư mục `scripts/` chứa các công cụ hữu ích đã xây dựng sẵn:

| Tên Script | Công Nghệ | Mô Tả Chức Năng |
| :--- | :--- | :--- |
| `scripts/playwright_validator.js` | Playwright (Node.js) | Chạy kiểm thử tự động toàn diện giao diện: Dashboard, SRS 3D Flashcard, 6 Game phản xạ, Destination B2 Grammar, Dictation, Reading, Writing và Shop. |
| `scripts/self_heal_keys.py` | Python 3 | Tự động so sánh bài tập trên web với Answer Key PDF gốc và bổ sung các đáp án đồng nghĩa/viết tắt hợp lệ. |
| `scripts/generate_ground_truth.py` | Python 3 | Trích xuất và cấu trúc hóa toàn bộ đáp án Destination B2 thành định dạng JSON chuẩn. |
| `scripts/extract_answer_key_pdf.py` | `pdfplumber` | Trích xuất thô các cột đáp án từ trang 229 - 254 của sách Destination B2. |

Chạy kiểm thử UI Playwright:
```bash
node scripts/playwright_validator.js
```

Chạy script tự sửa lỗi đáp án bài tập:
```bash
python scripts/self_heal_keys.py
```

---

## ⌨️ Hệ Thống Phím Tắt & Trải Nghiệm Người Dùng

Nhằm tối ưu hóa tốc độ phản xạ và trải nghiệm học tập tập trung (*flow state*), VocabApp hỗ trợ hệ thống phím tắt trên toàn bộ các phân hệ:

### Trong Trình Học Flashcard 3D & SRS
- <kbd>Space</kbd> : Lật thẻ để xem phát âm, nghĩa tiếng Việt và ví dụ.
- <kbd>1</kbd> : Đánh giá **Again** (Quên - Ôn lại ngay).
- <kbd>2</kbd> : Đánh giá **Hard** (Khó - Rút ngắn chu kỳ ôn).
- <kbd>3</kbd> : Đánh giá **Good** (Tốt - Lên cấp tiếp theo).
- <kbd>4</kbd> : Đánh giá **Easy** (Dễ - Kéo dài chu kỳ ôn tối đa).
- <kbd>R</kbd> : Phát âm lại giọng đọc bản xứ qua Audio TTS.

### Trong Trắc Nghiệm 4 Đáp Án
- <kbd>1</kbd> / <kbd>2</kbd> / <kbd>3</kbd> / <kbd>4</kbd> : Chọn tương ứng đáp án A, B, C, D.
- <kbd>H</kbd> : Sử dụng quyền trợ giúp gợi ý (Hint).

### Trong Bài Tập Ngữ Pháp & Gõ Từ
- <kbd>Enter</kbd> : Nộp bài / Kiểm tra đáp án câu hỏi hiện tại.
- <kbd>→</kbd> : Chuyển ngay sang câu hỏi tiếp theo sau khi làm đúng.

---

## 🎨 Tùy Biến Giao Diện (Shop Themes)

Người dùng có thể dùng **Coin** tích lũy qua việc giữ vững chuỗi Streak để mở khóa các giao diện độc quyền trong `/shop`:
1. **Default Pro Slate:** Tối giản, hiện đại, cân bằng độ tương phản WCAG AAA.
2. **Cyberpunk Neon Studio:** Nền đen Carbon huyền bí với viền Neon hồng rực và dạ quang xanh Cyan.
3. **Paper Academic Warmth:** Tông giấy ngà cổ điển mô phỏng trang sách, chống mỏi mắt khi đọc lâu.
4. **Midnight OLED:** Nền đen tuyền tiết kiệm pin tối đa cho màn hình OLED/AMOLED.

---

## 📄 Bản Quyền & Giấy Phép

Dự án được xây dựng và duy trì nội bộ cho mục đích nghiên cứu và nâng cao năng lực ngoại ngữ.  
*Phát triển với sự tận tâm dành cho cộng đồng người học tiếng Anh tại Việt Nam.* ❤️