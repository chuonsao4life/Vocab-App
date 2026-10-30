# TÀI LIỆU ĐẶC TẢ KỸ THUẬT & REVERSE ENGINEERING HỆ THỐNG
# LUYENTU.COM & LUYENNGUPHAP.COM

> **Phiên bản:** 1.0.0 (Production Architecture Specification)  
> **Ngày lập:** 31/10/2026  
> **Phương pháp phân tích:** Reverse Engineer Anything (REA) Protocol + Chrome Scenario Capture + Client-Side JavaScript Bundle Static & Semantic Decompilation  
> **Tệp bằng chứng:** REA Capture Session `ev_78c941e657bc218417013a2948202a0c56a0c85a875f6ba916fab9c84afd8b24`, 47 chunks Vite `luyentu.com`, 33 chunks Vite `luyennguphap.com`.

---

## MỤC LỤC
1. [TỔNG QUAN KIẾN TRÚC & PHƯƠNG PHÁP REA](#1-tổng-quan-kiến-trúc--phương-pháp-rea)
2. [BẢN ĐỒ TOÀN BỘ API SURFACE: LUYENTU.COM](#2-bản-đồ-toàn-bộ-api-surface-luyentucom)
   - [2.1 Cơ chế bảo mật & HMAC Anti-Scrape](#21-cơ-chế-bảo-mật--hmac-anti-scrape)
   - [2.2 Token Lifecycle & Axios Interceptors](#22-token-lifecycle--axios-interceptors)
   - [2.3 Danh mục API Modules & Chi tiết Endpoints](#23-danh-mục-api-modules--chi-tiết-endpoints)
3. [BẢN ĐỒ TOÀN BỘ API SURFACE: LUYENNGUPHAP.COM](#3-bản-đồ-toàn-bộ-api-surface-luyennguphapcom)
   - [3.1 Cơ chế Auth & Nền kinh tế Kim Cương (Diamonds)](#31-cơ-chế-auth--nền-kinh-tế-kim-cương-diamonds)
   - [3.2 Danh mục API Modules & Chi tiết Endpoints](#32-danh-mục-api-modules--chi-tiết-endpoints-1)
4. [THUẬT TOÁN SRS (SPACED REPETITION SYSTEM) - 6 CẤP ĐỘ NHỚ](#4-thuật-toán-srs-spaced-repetition-system---6-cấp-độ-nhớ)
   - [4.1 Bảng định nghĩa 6 cấp độ nhớ (Level 0 - Level 5)](#41-bảng-định-nghĩa-6-cấp-độ-nhớ-level-0---level-5)
   - [4.2 Công thức chuyển cấp & Tính toán Next Review Date](#42-công-thức-chuyển-cấp--tính-toán-next-review-date)
   - [4.3 Ma trận phân bổ Game phản xạ theo cấp độ SRS](#43-ma-trận-phân-bổ-game-phản-xạ-theo-cấp-độ-srs)
   - [4.4 Candidate Query & Batch Updating Logic](#44-candidate-query--batch-updating-logic)
5. [CƠ CHẾ 6 CHẾ ĐỘ GAME PHẢN XẠ & GAME Ô CHỮ HÀNG NGÀY](#5-cơ-chế-6-chế-độ-game-phản-xạ--game-ô-chữ-hàng-ngày)
   - [5.1 Hệ thống tính điểm & Streak Bonus Engine](#51-hệ-thống-tính-điểm--streak-bonus-engine)
   - [5.2 Game 1: Flashcard phản xạ (SharedFlashcardGame)](#52-game-1-flashcard-phản-xạ-sharedflashcardgame)
   - [5.3 Game 2: Trắc nghiệm 4 đáp án (SharedQuizGame)](#53-game-2-trắc-nghiệm-4-đáp-án-sharedquizgame)
   - [5.4 Game 3: Nối từ (SharedMatchingGame)](#54-game-3-nối-từ-sharedmatchinggame)
   - [5.5 Game 4: Gõ từ phản xạ (SharedTypingGame)](#55-game-4-gõ-từ-phản-xạ-sharedtypinggame)
   - [5.6 Game 5: Nghe viết chính tả (SharedListeningGame)](#56-game-5-nghe-viết-chính-tả-sharedlisteninggame)
   - [5.7 Game 6: Tổng hợp phản xạ (SharedMixedGame)](#57-game-6-tổng-hợp-phản-xạ-sharedmixedgame)
   - [5.8 Game Ô chữ hàng ngày & Activity Streak Engine](#58-game-ô-chữ-hàng-ngày--activity-streak-engine)
6. [ĐỘNG CƠ IMPORT/EXPORT EXCEL/CSV & TƯƠNG THÍCH ANKI](#6-động-cơ-importexport-excelcsv--tương-thích-anki)
   - [6.1 Cấu trúc 6 cột chuẩn hóa](#61-cấu-trúc-6-cột-chuẩn-hóa)
   - [6.2 Thuật toán Parsing, Deduplication & Validation](#62-thuật-toán-parsing-deduplication--validation)
   - [6.3 Cơ chế tương thích trực tiếp thẻ Anki](#63-cơ-chế-tương-thích-trực-tiếp-thẻ-anki)
7. [HỆ THỐNG DICTATION, YOUTUBE & SHADOWING: LUYENNGUPHAP.COM](#7-hệ-thống-dictation-youtube--shadowing-luyennguphapcom)
   - [7.1 Pipeline xử lý video YouTube & Bảng giá Kim Cương](#71-pipeline-xử-lý-video-youtube--bảng-giá-kim-cương)
   - [7.2 Cấu trúc dữ liệu Transcript song ngữ (practiceLines)](#72-cấu-trúc-dữ-liệu-transcript-song-ngữ-practicelines)
   - [7.3 Thuật toán đục lỗ (Cloze Deletion) 3 cấp độ](#73-thuật-toán-đục-lỗ-cloze-deletion-3-cấp-độ)
   - [7.4 Động cơ Shadowing, Pitch Alignment & Chấm phát âm AI](#74-động-cơ-shadowing-pitch-alignment--chấm-phát-âm-ai)
8. [HỆ THỐNG CHẤM BÀI IELTS WRITING TASK 1 & TASK 2 QUA SSE](#8-hệ-thống-chấm-bài-ielts-writing-task-1--task-2-qua-sse)
   - [8.1 Cấu trúc đề thi & Task Types](#81-cấu-trúc-đề-thi--task-types)
   - [8.2 Giao thức Server-Sent Events (SSE)](#82-giao-thức-server-sent-events-sse)
   - [8.3 JSON Schema chi tiết của kết quả chấm AI](#83-json-schema-chi-tiết-của-kết-quả-chấm-ai)
9. [BÀI ĐỌC BÁO SONG NGỮ & KHO CHUYÊN ĐỀ NGỮ PHÁP](#9-bài-đọc-báo-song-ngữ--kho-chuyên-đề-ngữ-pháp)
   - [9.1 Thuật toán phân cấp CEFR & 15 Dạng bài IELTS Reading](#91-thuật-toán-phân-cấp-cefr--15-dạng-bài-ielts-reading)
   - [9.2 Cấu trúc Knowledge Graph kho ngữ pháp (Grammar Paths)](#92-cấu-trúc-knowledge-graph-kho-ngữ-pháp-grammar-paths)
10. [MA TRẬN BẰNG CHỨNG REA & TRACEABILITY INDEX](#10-ma-trận-bằng-chứng-rea--traceability-index)

---

## 1. TỔNG QUAN KIẾN TRÚC & PHƯƠNG PHÁP REA

Hệ sinh thái gồm hai ứng dụng web tương hỗ chia sẻ tài khoản và dữ liệu từ vựng:

```mermaid
graph LR
    subgraph Frontend Ecosystem
        LT["luyentu.com (React 18 + Vite)"]
        LNP["luyennguphap.com (React 18 + Vite)"]
    end

    subgraph Backend APIs
        LT_API["API Server Luyentu (https://luyentu.com)"]
        LNP_API["API Server NguPhap (https://apinguphap.luyentu.com)"]
    end

    LT -- "Bearer JWT + HMAC X-App-Token" --> LT_API
    LNP -- "Bearer JWT + Diamonds Economy" --> LNP_API
    LT_API <-- "Bridge Connection OAuth2/State" --> LNP_API
    LNP -- "Sync Vocabularies" --> LT_API
```

### Phương pháp phân tích REA (Reverse Engineer Anything):
1. **Dynamic Network Capture:** Sử dụng REA Browser Agent chạy Headless Chrome điều hướng qua tất cả các trang đích (`/home`, `/dictation`, `/writing`, `/quizzes`, `/srs`), xuất trace network và snapshot DOM.
2. **Bundle Graph Reconstruction:** Đọc hàm `__vite__mapDeps` trong chunk index chính để trích xuất toàn bộ dependency tree (47 chunks cho `luyentu.com` và 33 chunks cho `luyennguphap.com`).
3. **AST & Bytecode Analysis:** Tải toàn bộ client-side chunks về local `./bundles/`, giải mã biến bị minify (Uglify/Terser), tái lập logic thuật toán gốc và schemas.

---

## 2. BẢN ĐỒ TOÀN BỘ API SURFACE: LUYENTU.COM

- **Base URL:** `https://luyentu.com`
- **Frontend Bundle chứa API:** [luyentu_index.js](file:///d:/VocabApp/bundles/luyentu_index.js) (Ký hiệu client: `j = ut.create({...})`)

### 2.1 Cơ chế bảo mật & HMAC Anti-Scrape

Mọi request từ client lên server của `luyentu.com` đều được gắn header bảo mật độc quyền:
- **Tên Header:** `X-App-Token`
- **Khóa bí mật (Pre-shared Key):** `"luyentu-anti-scrape-2026"`
- **Định dạng Token:** `${timestamp}.${signature}`
- **Thuật toán sinh Token (`VJ()` trích từ bundle):**
  1. Lấy `e = Date.now().toString()`.
  2. Tạo HMAC-SHA256 signature với key `"luyentu-anti-scrape-2026"` và data `e`.
  3. Lấy 16 ký tự hex đầu tiên của signature:
     $$\text{signature} = \text{Hex}(\text{HMAC-SHA256}(\text{"luyentu-anti-scrape-2026"}, \text{timestamp}))[0:16]$$
  4. Nếu Web Crypto API (`crypto.subtle`) không khả dụng, áp dụng fallback bitwise hash:
     ```javascript
     let t = 0; const n = e + "luyentu-anti-scrape-2026";
     for (let r = 0; r < n.length; r++) {
       t = (t << 5) - t + n.charCodeAt(r);
       t = t & t;
     }
     return `${e}.${Math.abs(t).toString(16).padStart(16, "0").substring(0, 16)}`;
     ```

### 2.2 Token Lifecycle & Axios Interceptors

1. **Request Interceptor:**
   - Đọc `accessToken` từ `localStorage.getItem("accessToken")`.
   - Gắn `Authorization: Bearer ${accessToken}`.
   - Gắn `X-App-Token: await VJ()`.
2. **Response Interceptor:**
   - **Xử lý 403 (Tài khoản bị khóa):** Kiểm tra nội dung lỗi chứa chuỗi tiếng Việt hoặc tiếng Anh không dấu: `"tài khoản đã bị khóa"`, `"tai khoan da bi khoa"`, `"bi khoa"`, `"blocked"`. Nếu khớp, xóa toàn bộ tokens (`accessToken`, `refreshToken`, `currentUser`) và chuyển hướng về trang đăng nhập `nh(currentPath)`.
   - **Xử lý 401 (Hết hạn Token):** Triển khai hàng đợi Promise (`_y`) ngăn chặn re-entrant refresh call. Đọc `refreshToken` từ `localStorage`, gửi `POST /auth/refresh` `{ refreshToken }`. Khi thành công, cập nhật `accessToken` mới và retry toàn bộ các request đang chờ.

---

### 2.3 Danh mục API Modules & Chi tiết Endpoints

#### Bảng 1: API Xác thực & Tài khoản (`authAPI` / `Ht`)
| Method | Endpoint | Auth | Request Payload | Response Schema / Ý nghĩa |
| :--- | :--- | :---: | :--- | :--- |
| `POST` | `/auth/login` | No | `{ email: string, password: string }` | `{ accessToken, refreshToken, user: UserProfile }` |
| `POST` | `/auth/apple/web` | No | `{ identityToken: string, fullName?: string }` | `{ accessToken, refreshToken, user }` |
| `POST` | `/auth/email/request-code` | No | `{ email: string }` | `{ success: boolean, message: string }` (Gửi OTP 6 số) |
| `POST` | `/auth/email/verify-code` | No | `{ email: string, code: string }` | `{ accessToken, refreshToken, user }` |
| `POST` | `/auth/refresh` | No | `{ refreshToken: string }` | `{ accessToken: string, refreshToken?: string }` |
| `POST` | `/auth/logout` | Yes | `{ refreshToken?: string }` | `{ success: boolean }` (Xóa session server) |
| `GET` | `/auth/profile` | Yes | *None* | `UserProfile` (coins, streak, proStatus, srsLevelCounts) |
| `PUT` | `/auth/profile` | Yes | `Partial<UserProfile>` | `UserProfile` (Cập nhật tên, avatar, cấu hình cá nhân) |
| `POST` | `/auth/extension-session`| Yes | *None* | `{ sessionToken: string, expiresAt: string }` |
| `GET` | `/auth/withdrawals` | Yes | *None* | `Array<WithdrawalTransaction>` (Lịch sử rút thưởng affiliate) |
| `POST` | `/auth/withdrawals` | Yes | `{ amount: number, bankInfo: object }` | `WithdrawalTransaction` |
| `POST` | `/auth/referral/apply` | Yes | `{ code: string }` | `{ success: boolean, bonusCoins: number }` |
| `POST` | `/auth/acquisition` | Yes | `{ source: string, campaign?: string }` | `{ recorded: boolean }` |

#### Bảng 2: API Liên kết Cầu nối NguPhap (`bridgeConnectionAPI` / `X4`)
| Method | Endpoint | Auth | Request Payload | Response Schema / Ý nghĩa |
| :--- | :--- | :---: | :--- | :--- |
| `POST` | `/auth/bridge/nguphap/authorize` | Yes | `{ state: string }` | `{ code: string, redirectUrl: string }` (SSO Token bridge sang luyennguphap.com) |

#### Bảng 3: API Quản lý Bộ từ / Thư mục (`categoriesAPI` / `UJ`)
| Method | Endpoint | Auth | Request Payload / Params | Response Schema |
| :--- | :--- | :---: | :--- | :--- |
| `GET` | `/categories` | Yes | `params: { page?, limit?, search? }` | `{ categories: Category[], total: number }` |
| `GET` | `/categories/public/search` | No | `params: { descriptionPrefix: string }` | `Category[]` |
| `GET` | `/categories/public/:id` | No | *None* | `CategoryWithWords` |
| `GET` | `/categories/shared/:id` | No | `params: { token?: string }` | `CategoryWithWords` |
| `GET` | `/categories/:id` | Yes | *None* | `CategoryDetail` |
| `GET` | `/categories/:id/share-link`| Yes | *None* | `{ shareUrl: string, token: string }` |
| `POST` | `/categories` | Yes | `{ name: string, description?: string, isPublic?: boolean }` | `Category` |
| `PATCH`| `/categories/:id` | Yes | `Partial<Category>` | `Category` |
| `DELETE`| `/categories/:id` | Yes | *None* | `{ success: boolean }` |
| `GET` | `/categories/:id/vocabularies`| Yes | *None* | `Vocabulary[]` |
| `POST` | `/categories/copy/:id` | Yes | *None* | `{ newCategoryId: string }` |
| `POST` | `/categories/shared/:id/copy`| Yes | `params: { token?: string }` | `{ newCategoryId: string }` |
| `POST` | `/categories/copy/:id/to/:toId`| Yes | `{ vocabularyIds: string[] }` | `{ copiedCount: number }` |

#### Bảng 4: API Từ vựng & Quản lý Thẻ (`vocabulariesAPI` / `WJ`)
| Method | Endpoint | Auth | Request Payload / Params | Response Schema |
| :--- | :--- | :---: | :--- | :--- |
| `GET` | `/vocabularies/stats` | Yes | `params: { categoryId?: string }` | `{ total: number, learned: number, srsLevels: Record<0..5, number> }` |
| `GET` | `/vocabularies` | Yes | `params: { categoryId?, page?, limit?, search?, srsLevel? }` | `{ vocabularies: Vocabulary[], total: number }` |
| `GET` | `/vocabularies/practice-batch` | Yes | `params: { categoryId?, count?, mode? }` | `Vocabulary[]` (Batch tối ưu cho game phản xạ) |
| `POST` | `/vocabularies/progress/touch`| Yes | `{ vocabularyIds: string[] }` | `{ updatedCount: number }` (Cập nhật timestamp xem) |
| `POST` | `/vocabularies` | Yes | `VocabularyInput` | `Vocabulary` |
| `POST` | `/vocabularies/bulk` | Yes | `{ vocabularies: VocabularyInput[] }` | `{ created: Vocabulary[], skipped: number }` |
| `PUT` | `/vocabularies/bulk` | Yes | `{ vocabularies: VocabularyUpdate[] }`| `{ updated: Vocabulary[] }` |
| `PUT` | `/vocabularies/:id` | Yes | `VocabularyInput` | `Vocabulary` |
| `DELETE`| `/vocabularies/:id` | Yes | *None* | `{ success: boolean }` |
| `DELETE`| `/vocabularies/bulk` | Yes | `{ vocabularyIds: string[] }` | `{ deletedCount: number }` |
| `PATCH`| `/vocabularies/:id/progress` | Yes | `{ isLearned: boolean }` | `Vocabulary` |
| `PATCH`| `/vocabularies/progress/bulk`| Yes | `{ vocabularyIds: string[], isLearned: boolean }` | `{ updatedCount: number }` |
| `GET` | `/vocabularies/suggestions/popular` | Yes | `params: { limit?: number }` | `string[]` |
| `GET` | `/vocabularies/suggestions/words` | Yes | `params: { q: string, limit?: number }` | `VocabularySuggestion[]` |
| `POST` | `/vocabularies/suggest` | Yes | `{ word: string }` | `VocabularyAiDetails` |

#### Bảng 5: API Tiến độ & Chu kỳ SRS (`progressAPI` / `tn`)
| Method | Endpoint | Auth | Request Payload / Params | Response Schema |
| :--- | :--- | :---: | :--- | :--- |
| `GET` | `/activity/calendar` | Yes | `params: { year: number, month: number }` | `Record<string, { count: number, coins: number }>` |
| `POST` | `/activity/log` | Yes | `{ date: string, type: string, count: number }` | `{ success: boolean, newStreak: number }` |
| `GET` | `/activity/leaderboard/top` | Yes | *None* | `{ daily: LeaderboardUser[], allTime: LeaderboardUser[] }` |
| `GET` | `/activity/leaderboard` | Yes | `params: { type: "daily" \| "weekly" \| "allTime", limit?: number }` | `LeaderboardResponse` |
| `GET` | `/progress/srs/candidates` | Yes | `params: { categoryId?: string, limit?: number }` | `VocabularySrsCandidate[]` (Danh sách từ đã đến hạn ôn tập) |
| `POST` | `/progress/srs/update` | Yes | `{ vocabularyId: string, isCorrect: boolean, gameMode?: string }` | `{ vocabularyId, newLevel, nextReviewDate, coinsEarned }` |
| `POST` | `/progress/srs/bulk-update`| Yes | `{ updates: Array<{ vocabularyId: string, isCorrect: boolean }> }` | `{ results: Array<{ vocabularyId, newLevel, nextReviewDate }> }` |
| `PATCH`| `/progress/srs/level` | Yes | `{ vocabularyId: string, level: number }` | `{ vocabularyId, srsLevel: number, nextReviewDate: string }` |
| `GET` | `/progress/srs/settings` | Yes | *None* | `{ level5ReviewDays: 0 \| 15 \| 30 \| 45 \| 60 }` |
| `PUT` | `/progress/srs/settings` | Yes | `{ level5ReviewDays: number }` | `{ success: boolean, level5ReviewDays: number }` |
| `POST` | `/progress/srs/recompute-level5`| Yes | *None* | `{ updatedCount: number }` (Tái tính toàn bộ từ Lv5) |
| `GET` | `/progress/srs/counts` | Yes | `params: { categoryId?: string }` | `{ total: number, due: number, levels: Record<0..5, number> }` |
| `GET` | `/progress/srs/words` | Yes | `params: { level: number, categoryId?: string }` | `Vocabulary[]` |

#### Bảng 6: API Cửa hàng & Phần thưởng Game (`shopAPI` / `ef`)
| Method | Endpoint | Auth | Request Payload / Params | Response Schema |
| :--- | :--- | :---: | :--- | :--- |
| `GET` | `/shop/items` | Yes | *None* | `ShopItem[]` (Gói âm thanh, Meme khi sai, Theme) |
| `GET` | `/shop/coins` | Yes | *None* | `{ coins: number, diamonds: number }` |
| `POST` | `/shop/game-loss` | Yes | `{ game: string, amount: number }` | `{ success: boolean, remainingLives: number }` |
| `POST` | `/shop/purchase/:id` | Yes | *None* | `{ success: boolean, item: ShopItem, remainingCoins: number }` |
| `POST` | `/shop/custom-upload/:id`| Yes | `FormData: image` | `{ success: boolean, customUrl: string }` |
| `GET` | `/shop/inventory` | Yes | *None* | `{ equipped: Record<string, string>, owned: string[] }` |
| `GET` | `/shop/custom-upload-pricing` | Yes | *None* | `{ costPerUpload: number }` |
| `GET` | `/shop/equipped-sound` | Yes | *None* | `{ soundUrl: string }` |
| `GET` | `/shop/equipped-typing-sound` | Yes | *None* | `{ keySoundUrl: string, enterSoundUrl: string }` |
| `GET` | `/shop/equipped-wrong-answer-meme` | Yes | *None* | `{ memeUrl: string, memeType: "gif" \| "image" }` |
| `GET` | `/shop/equipped-correct-answer-meme` | Yes | *None* | `{ memeUrl: string }` |
| `PATCH`| `/shop/equip/:id` | Yes | *None* | `{ success: boolean, equippedId: string }` |
| `PATCH`| `/shop/unequip/:id` | Yes | *None* | `{ success: boolean }` |
| `POST` | `/shop/daily-reward` | Yes | *None* | `{ rewardCoins: number, streakDay: number }` |
| `POST` | `/shop/reward` | Yes | `{ type: string, accuracy: number, learnedCount: number, totalGameCoins: number }` | `{ awardedCoins: number, newBalance: number }` |

#### Bảng 7: API Lộ trình Học Chuẩn hóa (`pathsAPI` / `eee`)
| Method | Endpoint | Auth | Request Payload / Params | Response Schema |
| :--- | :--- | :---: | :--- | :--- |
| `GET` | `/paths/summary` | Yes | *None* | `{ totalPaths: number, completedWords: number, streak: number }` |
| `GET` | `/paths/groups` | Yes | *None* | `PathGroup[]` (TOEIC, IELTS, Oxford 3000, 5000, v.v.) |
| `GET` | `/paths/pinned` | Yes | *None* | `Path[]` |
| `POST` | `/paths/:id/pin` | Yes | *None* | `{ pinned: true }` |
| `DELETE`| `/paths/:id/pin` | Yes | *None* | `{ pinned: false }` |
| `GET` | `/paths/:id` | Yes | *None* | `PathDetail` (metadata, wordSets, totalWords) |
| `GET` | `/paths/:id/progress` | Yes | *None* | `{ completedWordIds: string[], progressPercent: number }` |
| `POST` | `/paths/:id/progress` | Yes | `{ vocabularyId: string, isLearned: boolean, skipActivityLog?: boolean }` | `{ success: boolean }` |
| `POST` | `/paths/:id/progress/bulk` | Yes | `{ vocabularyIds: string[], isLearned: boolean, skipActivityLog?: boolean }` | `{ updatedCount: number }` |
| `GET` | `/word-sets/:id/vocabularies` | Yes | *None* | `Vocabulary[]` (Hỗ trợ giải mã `_enc` payload) |
| `GET` | `/paths/:id/srs/overview`| Yes | *None* | `{ dueCount: number, levelCounts: Record<0..5, number> }` |
| `GET` | `/paths/:id/srs/candidates`| Yes | `params: { limit?: number }` | `Vocabulary[]` |
| `POST` | `/paths/:id/srs/complete`| Yes | `{ learnedWords: number, durationSeconds: number }` | `{ awardedExp: number, coins: number }` |

---

## 3. BẢN ĐỒ TOÀN BỘ API SURFACE: LUYENNGUPHAP.COM

- **Base URL:** `https://apinguphap.luyentu.com`
- **Frontend Bundle chứa API:** [luyennguphap_index.js](file:///d:/VocabApp/bundles/luyennguphap_index.js) (Ký hiệu client: `E = de.create({ baseURL: Fh, timeout: 30000 })`)

### 3.1 Cơ chế Auth & Nền kinh tế Kim Cương (Diamonds)

1. **Storage:**
   - Token JWT lưu trữ tại `localStorage.getItem("token")`.
   - Snapshot trạng thái người dùng lưu tại `localStorage.getItem("authUserSnapshot")`.
2. **Kim Cương (Diamonds) Exhaustion Event:**
   - Khi API trả về response error (400 hoặc 403) chứa thông điệp `"khong du kim cuong"` hoặc `"không đủ kim cương"`, interceptor lập tức dispatch một custom browser event:
     ```javascript
     window.dispatchEvent(new CustomEvent("diamonds:empty"));
     ```
   - Client-side React component lắng nghe sự kiện này để kích hoạt popup nạp Kim Cương hoặc nâng cấp gói Pro.

---

### 3.2 Danh mục API Modules & Chi tiết Endpoints

#### Bảng 8: API Lộ trình Ngữ pháp & Bài học (`Ao`, `Vy`)
| Method | Endpoint | Auth | Request Payload / Params | Response Schema |
| :--- | :--- | :---: | :--- | :--- |
| `GET` | `/grammar-paths` | Yes | *None* | `GrammarPath[]` (A1, A2, B1, B2, C1, IELTS Grammar) |
| `GET` | `/grammar-paths/:id` | Yes | *None* | `GrammarPathDetail` (Bao gồm danh sách nodes bài học) |
| `GET` | `/grammar-paths/:id/summary` | Yes | *None* | `{ totalLessons: number, completedLessons: number, exp: number }` |
| `GET` | `/grammar-paths/:id/lesson-progress` | Yes | *None* | `Record<lessonId, { status: "locked" \| "available" \| "completed" }>` |
| `GET` | `/grammar-paths/:id/progress` | Yes | *None* | `{ overallPercentage: number, lastActiveLessonId: string }` |
| `GET` | `/grammar-lessons/:id` | Yes | *None* | `GrammarLessonDetail` (Lý thuyết, ví dụ, bài tập tương tác) |
| `GET` | `/grammar-lessons/:id/progress` | Yes | *None* | `{ isCompleted: boolean, score: number, attempts: number }` |

#### Bảng 9: API Luyện Viết IELTS & Trợ lý AI (`x2`)
| Method | Endpoint | Auth | Request Payload / Params | Response Schema |
| :--- | :--- | :---: | :--- | :--- |
| `GET` | `/writing/topics` | Yes | `params: { type, level, category, subtype }` | `WritingTopic[]` |
| `GET` | `/writing/topics-with-progress` | Yes | `params: { type, level, category, subtype }` | `WritingTopicWithProgress[]` |
| `GET` | `/writing/topics/:id` | Yes | *None* | `WritingTopicDetail` (Prompt, sample essays, key vocab) |
| `POST` | `/writing/generate-task-rows` | Yes | `{ topicId: string, targetBand: number }` | `{ rows: EssayOutlineRow[] }` |
| `POST` | `/writing/submit` | Yes | `{ topicId, essay, timeSpentSeconds, wordCount }` | `WritingGradingResult` (Đồng bộ) |
| `POST` | `/writing/submit-stream` | Yes | `{ topicId, essay, timeSpentSeconds, wordCount }` | **SSE Stream** (Chấm bài chi tiết 4 tiêu chí) |
| `POST` | `/writing/section-submit-stream` | Yes | `{ topicId, sectionType, content }` | **SSE Stream** (Chấm đoạn mở bài/thân bài/kết bài) |
| `POST` | `/writing/section-analysis-stream` | Yes | `{ topicId, sectionType, content }` | **SSE Stream** (Phân tích lỗi hành văn & collocation) |
| `GET` | `/writing/hint/:id` | Yes | *None* | `{ hints: string[], suggestedVocabulary: string[] }` |
| `GET` | `/writing/progress` | Yes | *None* | `{ totalSubmitted: number, averageBand: number, history: any[] }` |
| `GET` | `/writing/history/:id` | Yes | *None* | `WritingSubmissionHistoryDetail` |
| `GET` | `/writing/topic-stats/:id` | Yes | *None* | `{ submissionCount: number, bandDistribution: Record<string, number> }` |
| `POST` | `/writing/ai-chat` | Yes | `{ topicId, message, conversationHistory }` | `{ reply: string }` |
| `POST` | `/writing/ai-chat-stream` | Yes | `{ topicId, message, conversationHistory }` | **SSE Stream** (Trò chuyện hỏi đáp sửa bài với AI) |

#### Bảng 10: API Dictation, YouTube & Shadowing (`S2`)
| Method | Endpoint | Auth | Request Payload / Params | Response Schema |
| :--- | :--- | :---: | :--- | :--- |
| `GET` | `/dictation/catalog` | Yes | *None* | `DictationCatalog` (Phân chia danh mục theo CEFR A1-C2) |
| `GET` | `/dictation/stats` | Yes | *None* | `{ totalListenedSeconds, completedSentences, accuracyRate }` |
| `GET` | `/dictation/lessons/:id` | Yes | *None* | `DictationLessonDetail` (Chứa `practiceLines`, `audioUrl`) |
| `GET` | `/dictation/topics` | Yes | *None* | `DictationTopic[]` |
| `GET` | `/dictation/topics/:id/sentences` | Yes | *None* | `DictationSentence[]` |
| `GET` | `/dictation/lesson-progress/:id` | Yes | *None* | `{ completedLineIndices: number[], highestAccuracy: number }` |
| `POST` | `/dictation/lesson-progress` | Yes | `{ lessonId, lineIndex, answer, resync?: boolean }` | `{ isCorrect: boolean, matchPercent: number, expEarned: number }` |
| `GET` | `/dictation/speaking/tts` | Yes | `params: { text: string, language: "en-US" }` | `Blob` (Audio/mpeg binary stream phát âm mẫu) |
| `POST` | `/dictation/speaking/word-ipa` | Yes | `{ words: string[] }` | `Record<word, { ipa: string, audioUrl?: string }>` |
| `POST` | `/dictation/speaking/lesson-progress` | Yes | `{ lessonId, lineIndex, speakingScore, matchPercent, pronunciationPercent }` | `{ success: boolean, diamondsRewarded?: number }` |
| `POST` | `/dictation/speaking/transcribe` | Yes | `FormData: file, referenceText, language, recognizedText` | `{ transcript: string, matchPercent: number, pronunciationScore: number, phonemes: any[] }` |
| `GET` | `/dictation/youtube-lessons` | Yes | *None* | `YoutubeLesson[]` (Các video cá nhân đã import) |
| `POST` | `/dictation/youtube-lessons/quote` | Yes | `{ url: string }` | `{ durationSeconds: number, diamondCost: number, title: string, thumbnail: string }` |
| `POST` | `/dictation/youtube-lessons` | Yes | `{ url, title, durationSeconds, diamondCost }` | `{ lessonId: string, status: "processing" \| "completed" }` |
| `GET` | `/dictation/youtube-lessons/:id/status` | Yes | *None* | `{ status: "processing" \| "completed" \| "failed", progress: number }` |
| `GET` | `/dictation/youtube-lessons/:id` | Yes | *None* | `YoutubeLessonDetail` (Kèm `practiceLines` sau khi bóc tách AI) |
| `PATCH`| `/dictation/youtube-lessons/:id` | Yes | `Partial<YoutubeLesson>` | `YoutubeLesson` |
| `DELETE`| `/dictation/youtube-lessons/:id` | Yes | *None* | `{ success: boolean }` |

#### Bảng 11: API Speaking AI Tutor (`E2`)
| Method | Endpoint | Auth | Request Payload / Params | Response Schema |
| :--- | :--- | :---: | :--- | :--- |
| `GET` | `/speaking/topics` | Yes | *None* | `SpeakingTopic[]` |
| `POST` | `/speaking/topics/:id/tutor-session` | Yes | `{ mode: string, language: string }` | `{ sessionId: string, firstQuestion: string, firstAudioUrl: string }` |
| `POST` | `/speaking/custom-tutor-session` | Yes | `{ title, content, level, mode, language }` | `{ sessionId: string }` |
| `POST` | `/speaking/topics/:id/respond` | Yes | `FormData: audio, stage, history, durationMs` | `{ replyText: string, replyAudioUrl: string, evaluation: SpeakingEval }` |
| `POST` | `/speaking/chat/transcribe` | Yes | `FormData: audio` | `{ text: string }` |
| `POST` | `/speaking/chat/score` | Yes | `{ text, reference, topicId }` | `{ pronunciationScore, grammarScore, vocabularyScore, feedback }` |
| `POST` | `/speaking/chat/reply` | Yes | `{ conversationId, lastUserText }` | `{ replyText: string, suggestions: string[] }` |
| `POST` | `/speaking/pronunciation` | Yes | `FormData: audio, text` | `{ overallScore: number, words: Array<{ word, score, phonemes }> }` |
| `POST` | `/speaking/tutor-session/:id/refund` | Yes | *None* | `{ success: boolean, refundedDiamonds: number }` |

#### Bảng 12: API Đồng bộ Từ vựng với Luyentu.com (`k2`)
| Method | Endpoint | Auth | Request Payload / Params | Response Schema |
| :--- | :--- | :---: | :--- | :--- |
| `GET` | `/vocabularies/luyentu-status` | Yes | *None* | `{ isConnected: boolean, connectedAt?: string, luyentuEmail?: string }` |
| `POST` | `/vocabularies/luyentu-connect/start`| Yes | *None* | `{ authUrl: string, state: string }` |
| `POST` | `/vocabularies/luyentu-connect/complete`| Yes| `{ state: string, code: string }` | `{ success: boolean, syncedCategoriesCount: number }` |
| `DELETE`| `/vocabularies/luyentu-connect`| Yes | *None* | `{ disconnected: boolean }` |
| `POST` | `/vocabularies/luyentu-sync` | Yes | *None* | `{ syncedWordsCount: number, updatedCategoriesCount: number }` |

---

## 4. THUẬT TOÁN SRS (SPACED REPETITION SYSTEM) - 6 CẤP ĐỘ NHỚ

Thuật toán SRS trên `luyentu.com` được định vị tại các file bundle:
- Logic tính toán chuyển cấp & Next Review: [luyentu_roadmapSrsStart.DwZNskhA.js](file:///d:/VocabApp/bundles/luyentu_roadmapSrsStart.DwZNskhA.js) & [luyentu_Words.Wi53LOQW.js](file:///d:/VocabApp/bundles/luyentu_Words.Wi53LOQW.js).
- Cấu hình chu kỳ Level 5: [luyentu_index.js](file:///d:/VocabApp/bundles/luyentu_index.js) (Hàm `POST /progress/srs/settings`).

### 4.1 Bảng định nghĩa 6 cấp độ nhớ (Level 0 - Level 5)

| Cấp độ | Tên gọi UI | Màu nhận diện UI | Chu kỳ ôn tập mặc định ($\Delta t$) | Ý nghĩa trạng thái |
| :---: | :---: | :---: | :---: | :--- |
| **Level 0** | "Ôn ngay" | Xám (`gray-500` / `#6B7280`) | **0 ngày** (Đến hạn ngay lập tức) | Từ mới thêm hoặc vừa trả lời sai |
| **Level 1** | "1 ngày" | Cam (`orange-500` / `#F97316`) | **1 ngày** ($24 \text{ giờ}$) | Ghi nhớ ngắn hạn sơ cấp |
| **Level 2** | "3 ngày" | Vàng (`yellow-500` / `#EAB308`) | **3 ngày** ($72 \text{ giờ}$) | Ghi nhớ trung cấp 1 |
| **Level 3** | "7 ngày" | Xanh dương (`blue-500` / `#3B82F6`) | **7 ngày** ($1 \text{ tuần}$) | Ghi nhớ trung cấp 2 |
| **Level 4** | "14 ngày" | Tím (`purple-500` / `#A855F7`) | **14 ngày** ($2 \text{ tuần}$) | Ghi nhớ dài hạn cận master |
| **Level 5** | "Đã thuộc" | Xanh lá (`green-500` / `#22C55E`) | **Vô hạn / Tuỳ chọn** (`0, 15, 30, 45, 60` ngày) | Đã thuộc nhuần nhuyễn (Mastered) |

```mermaid
stateDiagram-v2
    [*] --> Level0: Thêm từ mới
    Level0 --> Level1: Trả lời đúng (1 ngày)
    Level1 --> Level2: Trả lời đúng (3 ngày)
    Level2 --> Level3: Trả lời đúng (7 ngày)
    Level3 --> Level4: Trả lời đúng (14 ngày)
    Level4 --> Level5: Trả lời đúng (Đã thuộc)

    Level5 --> Level4: Trả lời sai
    Level4 --> Level3: Trả lời sai
    Level3 --> Level2: Trả lời sai
    Level2 --> Level1: Trả lời sai
    Level1 --> Level0: Trả lời sai (Ôn ngay)
    Level0 --> Level0: Trả lời sai
```

### 4.2 Công thức chuyển cấp & Tính toán Next Review Date

Gọi $L_t \in \{0, 1, 2, 3, 4, 5\}$ là cấp độ SRS hiện tại của từ tại thời điểm kiểm tra $t$.  
Gọi $R \in \{\text{true}, \text{false}\}$ là kết quả trả lời của người học.

#### 1. Quy tắc chuyển đổi cấp độ ($L_{t+1}$):
$$L_{t+1} = \begin{cases} \min(5, L_t + 1) & \text{khi } R = \text{true} \text{ (Trả lời đúng)} \\ \max(0, L_t - 1) & \text{khi } R = \text{false} \text{ (Trả lời sai)} \end{cases}$$

> **Đặc tả quan trọng từ bundle `DwZNskhA.js`:**  
> Khác với SuperMemo SM-2 (vốn reset thẳng về 0 khi quên), hệ thống Leitner biến thể của `luyentu.com` áp dụng bước phạt **lùi 1 cấp** ($\max(0, L_t - 1)$) để giảm áp lực cho người học nhưng vẫn ép chu kỳ lặp lại tăng lên.

#### 2. Bảng khoảng thời gian ôn tập ($\text{intervalDays}(L)$):
$$\text{intervalDays}(L) = \begin{cases} 0 & \text{với } L = 0 \\ 1 & \text{với } L = 1 \\ 3 & \text{với } L = 2 \\ 7 & \text{với } L = 3 \\ 14 & \text{với } L = 4 \\ \text{level5ReviewDays} & \text{với } L = 5 \end{cases}$$

#### 3. Công thức tính mốc thời gian ôn tập kế tiếp ($\text{nextReviewDate}$):
$$\text{nextReviewDate} = \begin{cases} \text{null} & \text{nếu } L_{t+1} = 5 \text{ và } \text{level5ReviewDays} = 0 \\ \text{new Date}(\text{Date.now}() + \text{intervalDays}(L_{t+1}) \times 86{,}400{,}000).\text{toISOString}() & \text{trường hợp còn lại} \end{cases}$$

*Trong đó:*  
`level5ReviewDays` là cấu hình do người dùng chọn trong Modal Cài đặt SRS (`on = [0, 15, 30, 45, 60]`). Mặc định bằng `0` (nghĩa là khi đã lên Level 5, từ đó được xem là đã thuộc vĩnh viễn và không bao giờ xuất hiện lại trong hàng đợi ôn tập trừ khi người dùng chủ động ôn lại hoặc chọn chu kỳ 15, 30, 45, 60 ngày).

### 4.3 Ma trận phân bổ Game phản xạ theo cấp độ SRS

Tại bundle [luyentu_roadmapSrsStart.DwZNskhA.js](file:///d:/VocabApp/bundles/luyentu_roadmapSrsStart.DwZNskhA.js) (đoạn mã `switch(q)`), hệ thống ánh xạ cấp độ nhớ hiện tại của từ sang một chế độ Game phản xạ có độ khó tương ứng nhằm tối ưu nhận thức:

```javascript
// Trích xuất mã nguồn thực tế:
switch (word.srsLevel) {
  case 0:
  case 1:
    return "multiplechoice"; // Cấp độ sơ khai: Nhận diện mặt chữ qua trắc nghiệm 4 đáp án
  case 2:
    return "typing";         // Cấp độ trung bình: Tái hiện từ vựng qua gõ bàn phím
  case 3:
  case 4:
    return "listening";      // Cấp độ nâng cao: Nghe âm thanh đoán từ (Dictation), KHÓA gợi ý
  default:
    return "multiplechoice";
}
```

- **Quy tắc gợi ý (Hint Lockout):**  
  Ở Level 0, 1, 2: Người chơi có thể bấm icon bóng đèn hoặc phím tắt `Ctrl + H` để mở dần từng chữ cái gợi ý (bị trừ điểm coin).  
  Ở Level 3, 4: **Hệ thống khóa triệt để nút gợi ý**. Người chơi bắt buộc phải nghe và tự gõ toàn bộ từ vựng, đảm bảo khả năng phản xạ nghe thực tế.

### 4.4 Candidate Query & Batch Updating Logic

- **Điều kiện một từ trở thành ứng viên ôn tập (Candidate):**
  $$\text{isDue} \iff \text{nextReviewDate} \le \text{Date.now}() \lor \text{srsLevel} = 0$$
- **API Fetch Candidates:**
  Client gọi `GET /progress/srs/candidates?limit=20`. Server sắp xếp ưu tiên:
  1. Các từ có `srsLevel = 0` (cần ôn gấp).
  2. Các từ có mốc `nextReviewDate` trễ hạn nhiều nhất ($\text{Date.now}() - \text{nextReviewDate}$ lớn nhất).
- **Gửi cập nhật sau phiên học:**
  Client gom kết quả toàn bộ session thành payload gửi lên `POST /progress/srs/bulk-update`:
  ```json
  {
    "updates": [
      { "vocabularyId": "vocab_123", "isCorrect": true },
      { "vocabularyId": "vocab_456", "isCorrect": false }
    ]
  }
  ```

---

## 5. CƠ CHẾ 6 CHẾ ĐỘ GAME PHẢN XẠ & GAME Ô CHỮ HÀNG NGÀY

Các game phản xạ trên `luyentu.com` được xây dựng nhằm tạo động lực học thông qua cơ chế thưởng Coin, Streak liên hoàn, âm thanh và meme tương tác.

### 5.1 Hệ thống tính điểm & Streak Bonus Engine

Tại các bundle game (`BE38mzmg.js`, `Davalw91.js`, `DfZpQgB2.js`), hàm tính coin thưởng `streakBonus(streak)` được chuẩn hóa như sau:

```javascript
// Thuật toán trích xuất từ bundle:
function calculateReward(isCorrect, currentStreak, hintCount = 0, isSrsMode = false) {
  if (!isCorrect) {
    return { earnedCoins: 0, newStreak: 0, streakBonusCoins: 0 };
  }
  const newStreak = currentStreak + 1;
  let streakBonusCoins = 0;
  let streakIcon = "";

  if (newStreak >= 10) {
    streakBonusCoins = 8;
    streakIcon = "🔥🔥🔥";
  } else if (newStreak >= 5) {
    streakBonusCoins = 5;
    streakIcon = "🔥🔥";
  } else if (newStreak >= 3) {
    streakBonusCoins = 2;
    streakIcon = "🔥";
  }

  // Base coin khi trả lời đúng = 10
  let baseCoins = 10;

  // Nếu người chơi dùng gợi ý ở Typing/Listening (Hint penalty tiers: [10, 8, 6, 3]):
  const hintRewardTiers = [10, 8, 6, 3];
  if (hintCount > 0) {
    baseCoins = hintRewardTiers[Math.min(hintCount, hintRewardTiers.length - 1)];
  }

  const totalEarnedCoins = baseCoins + streakBonusCoins;
  return { earnedCoins: totalEarnedCoins, newStreak, streakBonusCoins, streakIcon };
}
```

- **Giới hạn trần phiên chơi (Session Coin Cap):**
  $$\text{awardedSessionCoins} = \min\left(\lfloor \text{totalGameCoins} \rfloor, 5000\right)$$
  Mỗi phiên chơi game dù dài đến đâu cũng bị giới hạn tối đa **5,000 Coins** để ngăn ngừa bot/auto click cày coin bất thường.

---

### 5.2 Game 1: Flashcard phản xạ (`SharedFlashcardGame.B12y5KRL.js`)

- **Giao diện & Tương tác:**
  - Thẻ 2 mặt 3D lật mượt bằng phím `Space` hoặc `Enter`.
  - Phím `S`: Kích hoạt phát âm giọng đọc AI (TTS pronunciation).
  - Phím `1` hoặc `X`: Đánh dấu "Chưa thuộc" (Wrong) $\to$ Đưa về hàng đợi ôn lại cuối phiên.
  - Phím `2` hoặc `C`: Đánh dấu "Đã thuộc" (Right) $\to$ Tăng tiến trình.
- **SRS Fast Grading Mode:**
  Khi đang trong chế độ học SRS, thẻ Flashcard hiển thị 6 nút bấm số trực tiếp `[0, 1, 2, 3, 4, 5]` tương ứng với phím số `0..5` trên bàn phím, cho phép người dùng tự chấm điểm mức độ ghi nhớ của mình mà không cần chờ câu hỏi trắc nghiệm.

---

### 5.3 Game 2: Trắc nghiệm 4 đáp án (`SharedQuizGame.BE38mzmg.js`)

- **3 Chế độ câu hỏi (`quizType`):**
  1. `word-meaning`: Cho từ tiếng Anh $\to$ Chọn 1 trong 4 nghĩa tiếng Việt.
  2. `meaning-word`: Cho nghĩa tiếng Việt $\to$ Chọn 1 trong 4 từ tiếng Anh.
  3. `context`: Cho câu ví dụ có chỗ trống khuyết từ `_____` $\to$ Chọn từ phù hợp điền vào ngữ cảnh.
- **Thuật toán sinh phương án nhiễu (Distractor Generation):**
  ```javascript
  function generateQuizOptions(currentWord, allWords) {
    const distractors = allWords
      .filter(w => w.id !== currentWord.id && w.meaning !== currentWord.meaning)
      .sort(() => 0.5 - Math.random())
      .slice(0, 3);
    const options = [...distractors, currentWord].sort(() => 0.5 - Math.random());
    return { question: currentWord, options, correctIndex: options.findIndex(o => o.id === currentWord.id) };
  }
  ```
- **Bộ đếm thời gian (Countdown Timer):**
  - Thời gian mỗi câu: **30 giây**.
  - Khi thời gian còn $\le 5$ giây: Thanh tiến trình chuyển sang màu đỏ nhấp nháy, kích hoạt âm thanh nhịp tim đập dồn dập (`ticking-urgent.mp3`).
  - Hết giờ $\implies$ Tự động tính là Trả lời sai (Streak về 0).
- **Phím tắt:** Bấm phím `1`, `2`, `3`, `4` tương ứng 4 đáp án trên màn hình.
- **Chủ đề Soccer Penalty Shootout:** Trả lời đúng sút bóng vào lưới ăn mừng, trả lời sai thủ môn cản phá bóng kèm hiệu ứng meme.

---

### 5.4 Game 3: Nối từ (`SharedMatchingGame.zhP2RgHm.js`)

- **Quy mô ván chơi:** Mỗi hiệp hiển thị **8 cặp từ** (`maxPairs = 8`), gồm 1 cột 8 từ tiếng Anh và 1 cột 8 nghĩa tiếng Việt được tráo ngẫu nhiên vị trí.
- **Cơ chế Mạng (Lives Engine):**
  - Người chơi khởi đầu với **5 Trái tim** (Lives).
  - Chọn sai 1 cặp $\implies$ Mất 1 Trái tim, rung thẻ (shake animation) và phát âm thanh lỗi.
  - Hết 5 Trái tim $\implies$ Thua ván, gửi request `POST /shop/game-loss` `{ game: "matching", amount: 1 }`.
- **Giới hạn thời gian:** **30 giây** cho toàn bộ 8 cặp. Khớp thành công cả 8 cặp trong thời gian quy định sẽ nhận thêm Coin thưởng thời gian:
  $$\text{timeBonus} = \lfloor \text{remainingSeconds} \times 2 \rfloor$$

---

### 5.5 Game 4: Gõ từ phản xạ (`SharedTypingGame.Davalw91.js`)

- **Luật chơi:** Hiển thị nghĩa tiếng Việt, câu ví dụ che từ, và phát âm audio; người chơi phải gõ chính xác 100% từng ký tự của từ tiếng Anh vào ô input text.
- **Chuẩn hóa chuỗi so khớp:**
  ```javascript
  const isMatch = inputStr.trim().toLowerCase() === targetWord.toLowerCase();
  ```
- **Hệ thống gợi ý từng chữ cái (Letter Reveal):**
  - Nhấn nút "Gợi ý" (`Ctrl + H`) $\implies$ Hiển thị ký tự tiếp theo chưa gõ.
  - Mỗi lần bấm gợi ý sẽ giảm bậc Coin nhận được theo mảng `[10, 8, 6, 3]`.
  - Khóa gợi ý khi từ ở cấp độ SRS $\ge 3$.

---

### 5.6 Game 5: Nghe viết chính tả (`SharedListeningGame.DfZpQgB2.js`)

- **Luật chơi:** Khi câu hỏi nạp vào, hệ thống **tự động phát audio** phát âm của từ (tốc độ chuẩn `1.0x`).
- **Phím tắt điều khiển âm thanh:**
  - `Ctrl + Space`: Nghe lại âm thanh.
  - `Ctrl + S`: Chuyển đổi tốc độ phát giữa `1.0x` và `0.8x` (Slow mode dành cho từ khó/dài).
- **Trừ điểm gợi ý & khóa SRS:**
  Tương tự Typing Game, nếu bấm xem nghĩa hoặc chữ cái đầu sẽ bị phạt Coin, và bị vô hiệu hóa hoàn toàn ở SRS Level 3 và 4.

---

### 5.7 Game 6: Tổng hợp phản xạ (`SharedMixedGame.BJj1L72j.js`)

- **Cơ chế hoạt động:** Trộn đều ngẫu nhiên (Interleaving Practice) cả 3 thể loại: Trắc nghiệm, Gõ từ, và Nghe viết trong cùng một session 15-20 từ.
- **Tác dụng nhận thức:** Ngăn chặn hiện tượng não bộ thích nghi với một dạng câu hỏi cố định, ép vùng nhớ hoạt động tối đa để nhận diện và tái hiện từ vựng.

---

### 5.8 Game Ô chữ hàng ngày & Activity Streak Engine

- **Game Ô chữ (Daily Crossword / Wordle):**
  - Mỗi ngày sinh một ma trận ô chữ dựa trên `dateString` (YYYY-MM-DD) và danh sách từ vựng trọng tâm.
  - Hoàn thành ô chữ gửi log: `POST /activity/log` `{ date: "YYYY-MM-DD", type: "crossword", count: 1 }`.
- **Activity Streak Calendar:**
  - Ghi nhận liên tục chuỗi ngày học. Nếu bỏ lỡ 1 ngày, streak trở về 0 trừ khi người dùng mua vật phẩm "Bảo vệ Streak" (Streak Freeze) từ Shop hoặc dùng tính năng khôi phục chuỗi: `POST /shared-streak/:id/restore`.

---

## 6. ĐỘNG CƠ IMPORT/EXPORT EXCEL/CSV & TƯƠNG THÍCH ANKI

Cơ chế Import/Export nằm tại file bundle [luyentu_Words.Wi53LOQW.js](file:///d:/VocabApp/bundles/luyentu_Words.Wi53LOQW.js) kết hợp với thư viện xử lý bảng tính [luyentu_xlsx.Bb4-Qvg-.js](file:///d:/VocabApp/bundles/luyentu_xlsx.Bb4-Qvg-.js).

### 6.1 Cấu trúc 6 cột chuẩn hóa

Bảng tính Excel (.xlsx, .xls) hoặc CSV được quy định theo thứ tự 6 cột vị trí cố định (Index 0 đến 5):

| Thứ tự Cột | Tên trường | Tên Header gợi ý | Bắt buộc | Ví dụ mẫu |
| :---: | :--- | :--- | :---: | :--- |
| **0** | `word` | `Từ vựng`, `Word`, `Front` | **Có** | `resilient` |
| **1** | `pronunciation` | `Phát âm`, `IPA`, `Phonetic` | Không | `/rɪˈzɪl.jənt/` |
| **2** | `meaning` | `Nghĩa`, `Meaning`, `Back` | **Có** | `kiên cường, có khả năng phục hồi nhanh` |
| **3** | `partOfSpeech` | `Loại từ`, `POS`, `Type` | Không | `adj` |
| **4** | `example` | `Ví dụ`, `Example`, `Context` | Không | `Babies are generally far more resilient than new parents imagine.` |
| **5** | `exampleTranslation` | `Dịch ví dụ`, `Note`, `Ghi chú` | Không | `Trẻ sơ sinh thường kiên cường hơn nhiều so với cha mẹ tưởng tượng.` |

### 6.2 Thuật toán Parsing, Deduplication & Validation

Đoạn mã dịch ngược chuẩn xác quy trình xử lý file tải lên:

```javascript
function processImportFile(rows) {
  if (!rows || rows.length === 0) throw new Error("File rỗng");

  // 1. Kiểm tra dòng đầu tiên có phải Header không
  let startIndex = 0;
  const firstCol = String(rows[0][0] || "").toLowerCase().trim();
  if (firstCol.includes("word") || firstCol.includes("từ") || firstCol.includes("front")) {
    startIndex = 1; // Bỏ qua Header
  }

  const validWords = [];
  const seenKeys = new Set();

  for (let i = startIndex; i < rows.length; i++) {
    const row = rows[i];
    if (!row || row.length === 0) continue;

    const word = String(row[0] || "").trim();
    const pronunciation = String(row[1] || "").trim();
    const meaning = String(row[2] || "").trim();
    const partOfSpeech = String(row[3] || "").trim();
    const example = String(row[4] || "").trim();
    const exampleTranslation = String(row[5] || "").trim();

    // Điều kiện hợp lệ: Phải có ít nhất word hoặc meaning
    if (!word && !meaning) continue;

    // Deduplication Key: Chống trùng lặp từ vựng cùng loại từ
    const dedupeKey = `${word.toLowerCase()}|${partOfSpeech.toLowerCase()}`;
    if (seenKeys.has(dedupeKey)) continue;
    seenKeys.add(dedupeKey);

    validWords.push({
      word,
      pronunciation,
      meaning,
      partOfSpeech,
      example,
      exampleTranslation,
      srsLevel: 0,
      nextReviewDate: new Date().toISOString()
    });
  }

  // Giới hạn an toàn của hệ thống: Tối đa 200 từ cho một lần import
  if (validWords.length > 200) {
    showToastWarning("File vượt quá giới hạn 200 từ. Hệ thống sẽ chỉ import 200 từ đầu tiên.");
    return validWords.slice(0, 200);
  }
  return validWords;
}
```

### 6.3 Cơ chế tương thích trực tiếp thẻ Anki

- **Anki TSV / CSV (2 cột):** Cột 1 là mặt trước (Front/Word), Cột 2 là mặt sau (Back/Meaning). Bộ parser tự động nhận diện nếu `row.length === 2` để gán `word = row[0]` và `meaning = row[1]`, các trường còn lại để trống.
- **HTML Tag Stripper:** Tự động loại bỏ các thẻ định dạng HTML do Anki sinh ra như `<br>`, `<div>`, `<b>`, `<span>`, chuyển đổi entity `&nbsp;` thành ký tự khoảng trắng thông thường trước khi lưu vào database.

---

## 7. HỆ THỐNG DICTATION, YOUTUBE & SHADOWING: LUYENNGUPHAP.COM

Cụm tính năng này nằm tại các bundle:
- Giao diện & Trình phát: [luyennguphap_DictationPracticePage-22iEp_hB.js](file:///d:/VocabApp/bundles/luyennguphap_DictationPracticePage-22iEp_hB.js)
- Xử lý YouTube: [luyennguphap_DictationYoutubePage-DbRezTTa.js](file:///d:/VocabApp/bundles/luyennguphap_DictationYoutubePage-DbRezTTa.js)
- Hướng dẫn chế độ: [luyennguphap_DictationModeGuide-k_CAAedA.js](file:///d:/VocabApp/bundles/luyennguphap_DictationModeGuide-k_CAAedA.js)

### 7.1 Pipeline xử lý video YouTube & Bảng giá Kim Cương

Khi người dùng dán link YouTube (dạng `https://www.youtube.com/watch?v=...` hoặc `https://youtu.be/...`):
1. **Bước 1 - Lấy báo giá Kim Cương:**  
   Client gửi `POST /dictation/youtube-lessons/quote` `{ url: string }`. Server gọi YouTube API lấy metadata và thời lượng video `durationSeconds`.
2. **Bảng giá Kim Cương khấu trừ theo thời lượng video:**
   - Dưới 5 phút ($< 300\text{s}$): **30 Kim Cương**
   - Từ 5 đến 20 phút ($300\text{s} - 1200\text{s}$): **50 Kim Cương**
   - Từ 20 đến 60 phút ($1200\text{s} - 3600\text{s}$): **100 Kim Cương**
   - Từ 60 đến 120 phút ($3600\text{s} - 7200\text{s}$): **200 Kim Cương**
   - Trên 120 phút: Từ chối xử lý (Quá tải).
3. **Bước 2 - Khởi tạo tác vụ:**  
   Client xác nhận gửi `POST /dictation/youtube-lessons`. Server trừ Kim Cương và khởi chạy tiến trình trích xuất transcript, phân đoạn âm thanh theo timestamp câu.
4. **Bước 3 - Polling trạng thái:**  
   Client polling định kỳ mỗi 3 giây qua `GET /dictation/youtube-lessons/:id/status` cho đến khi nhận `status: "completed"`.

### 7.2 Cấu trúc dữ liệu Transcript song ngữ (`practiceLines`)

Mỗi bài Dictation chứa một mảng đối tượng `practiceLines` với cấu trúc JSON hoàn chỉnh:

```typescript
interface PracticeLine {
  index: number;              // Thứ tự câu trong bài (0, 1, 2, ...)
  startTime: number;          // Mốc bắt đầu tính bằng giây (ví dụ: 12.45)
  endTime: number;            // Mốc kết thúc tính bằng giây (ví dụ: 16.80)
  text: string;               // Câu tiếng Anh chuẩn gốc ("The economic outlook remains uncertain.")
  translation: string;        // Bản dịch nghĩa tiếng Việt chuẩn
  audioUrl: string | null;    // URL file âm thanh cắt riêng cho câu này
  segmentAudioUrls?: Array<{  // File âm thanh cắt theo từng cụm từ (nếu có)
    url: string;
    start: number;
    end: number;
  }>;
}
```

### 7.3 Thuật toán đục lỗ (Cloze Deletion) 3 cấp độ

Hàm phân giải đục lỗ trong bundle `DictationPracticePage-22iEp_hB.js` biến đổi `text` của từng dòng thành các ô input tương tác dựa trên cấp độ:

```javascript
function generateClozeBlanks(text, mode = "medium") {
  const words = text.split(/\s+/);
  
  if (mode === "hard") {
    // Cấp độ KHÓ (Hard): Toàn bộ các từ đều bị đục lỗ (Nghe chép chính tả 100%)
    return words.map((w, idx) => ({
      index: idx,
      original: w,
      cleanWord: w.replace(/[^\w]/g, ""),
      isPunctuation: /^[^\w]+$/.test(w),
      isBlank: true
    }));
  }

  if (mode === "easy") {
    // Cấp độ DỄ (Easy): Chỉ đục lỗ các từ chức năng ngắn, giới từ, mạo từ (a, an, the, in, on, at, is, are, ...)
    const functionWordRegex = /^(a|an|the|in|on|at|to|for|with|by|from|of|and|or|but|is|am|are|was|were)$/i;
    return words.map((w, idx) => {
      const clean = w.replace(/[^\w]/g, "");
      const isBlank = functionWordRegex.test(clean) || (clean.length <= 3 && idx % 3 === 0);
      return { index: idx, original: w, cleanWord: clean, isBlank };
    });
  }

  // Cấp độ VỪA (Medium - Mặc định): Đục lỗ các từ nội dung chính (Content Words: Danh từ, Động từ, Tính từ)
  // Quy tắc heuristic: Từ có độ dài >= 4 ký tự hoặc vị trí chẵn
  return words.map((w, idx) => {
    const clean = w.replace(/[^\w]/g, "");
    const isBlank = clean.length >= 4 || idx % 2 === 1;
    return { index: idx, original: w, cleanWord: clean, isBlank };
  });
}
```

### 7.4 Động cơ Shadowing, Pitch Alignment & Chấm phát âm AI

1. **Ghi âm trực tiếp trên trình duyệt:**  
   Sử dụng Web MediaStream Recording API bắt mic dạng `audio/webm` hoặc `audio/wav`.
2. **Pipeline gửi file âm thanh:**  
   Gửi `POST /dictation/speaking/transcribe` dưới dạng `multipart/form-data`:
   - `file`: Blob binary file thu âm.
   - `referenceText`: Câu văn mẫu người dùng đang nhại lại (Shadowing).
   - `language`: `"en-US"`.
3. **Thuật toán đối soát & Tính điểm:**  
   Server chạy mô hình Speech-to-Text Whisper đối chiếu và trả về 3 chỉ số phần trăm:
   - `speakingScore`: Điểm tổng hợp (0 - 100).
   - `speakingMatchPercent`: Tỷ lệ từ nhận dạng khớp với văn bản mẫu (Word accuracy).
   - `speakingPronunciationPercent`: Độ chuẩn xác ngữ điệu & trọng âm (Acoustic pitch match).
4. **Tra cứu phiên âm IPA:**  
   Gửi `POST /dictation/speaking/word-ipa` `{ words: string[] }` để tô màu trực quan các từ phát âm sai:
   - Màu xanh (`#10B981`): Phát âm chuẩn.
   - Màu vàng (`#F59E0B`): Phát âm nghe được nhưng chưa chuẩn trọng âm.
   - Màu đỏ (`#EF4444`): Phát âm sai hoặc nuốt âm.

---

## 8. HỆ THỐNG CHẤM BÀI IELTS WRITING TASK 1 & TASK 2 QUA SSE

Nằm tại bundle [luyennguphap_ieltsWritingSections-D0AdG2IS.js](file:///d:/VocabApp/bundles/luyennguphap_ieltsWritingSections-D0AdG2IS.js) và [luyennguphap_WritingIELTSPracticePage-BPZDxbeC.js](file:///d:/VocabApp/bundles/luyennguphap_WritingIELTSPracticePage-BPZDxbeC.js).

### 8.1 Cấu trúc đề thi & Task Types

- **IELTS Writing Task 1:**
  - Yêu cầu: Miêu tả biểu đồ, số liệu hoặc quy trình trong tối thiểu **150 từ**.
  - Subtypes: `bar_chart`, `line_graph`, `pie_chart`, `table`, `map`, `process_diagram`, `mixed_chart`.
- **IELTS Writing Task 2:**
  - Yêu cầu: Viết bài văn nghị luận xã hội trong tối thiểu **250 từ**.
  - Subtypes: `agree_disagree`, `discussion_opinion`, `problem_solution`, `advantages_disadvantages`, `two_part_question`.

### 8.2 Giao thức Server-Sent Events (SSE)

Client sử dụng hàm `hd(endpoint, payload, callbacks, { timeoutMs: 90000 })` để giao tiếp với AI backend:
- Endpoint: `POST /writing/submit-stream`
- Thời gian timeout client: **90 giây** (Nếu quá 90 giây mà chưa hoàn thành, hiển thị thông báo: `"AI chấm quá 90 giây, bạn thử nộp lại nhé."`).
- **Chu trình Event Stream:**
  1. `event: start` $\to$ Nhận `{ sessionId, promptId }`.
  2. `event: chunk` $\to$ Nhận từng đoạn stream text nội dung nhận xét `{ content: string }`.
  3. `event: result` $\to$ Nhận toàn bộ object điểm số và sửa lỗi chi tiết.
  4. `event: done` $\to$ Đóng kết nối stream.
  5. `event: error` $\to$ Xử lý lỗi trả về.

```mermaid
sequenceDiagram
    autonumber
    actor User as Học viên
    participant Web as Luyennguphap Client
    participant AI as AI Grading Engine (SSE)

    User->>Web: Nhập bài văn & Bấm "Chấm bài AI"
    Web->>AI: POST /writing/submit-stream { topicId, essay, wordCount }
    AI-->>Web: event: start { sessionId }
    loop Streaming text
        AI-->>Web: event: chunk { content: "Bài viết có cấu trúc..." }
    end
    AI-->>Web: event: result { overallBand: 6.5, criteria: {...}, detailedCorrections: [...] }
    AI-->>Web: event: done
    Web->>User: Hiển thị bảng điểm Radar 4 tiêu chí & chữa lỗi từng câu
```

### 8.3 JSON Schema chi tiết của kết quả chấm AI

Dữ liệu trả về tại `event: result` tuân thủ nghiêm ngặt schema chuẩn khảo thí IELTS:

```json
{
  "overallBand": 6.5,
  "criteria": {
    "taskAchievement": {
      "band": 7.0,
      "comment": "Trả lời đầy đủ các yêu cầu của đề bài, có overview rõ ràng."
    },
    "coherenceCohesion": {
      "band": 6.5,
      "comment": "Các đoạn văn được liên kết tương đối tốt, tuy nhiên một số từ nối còn lặp."
    },
    "lexicalResource": {
      "band": 6.5,
      "comment": "Sử dụng được một số từ vựng học thuật, nhưng có lỗi collocation."
    },
    "grammaticalRangeAccuracy": {
      "band": 6.0,
      "comment": "Sử dụng kết hợp câu đơn và câu ghép, còn mắc lỗi chia thì và mạo từ."
    }
  },
  "strengths": [
    "Bố cục bài viết chuẩn 4 đoạn rõ ràng.",
    "Ý tưởng luận điểm phong phú, có dẫn chứng thực tế."
  ],
  "weaknesses": [
    "Lạm dụng từ nối 'Furthermore' và 'Moreover'.",
    "Một số câu cấu trúc phức bị sai trật tự ngữ pháp."
  ],
  "detailedCorrections": [
    {
      "original": "Nowadays, more and more peoples are choosing to live in big cities.",
      "corrected": "Nowadays, an increasing number of people are opting to reside in metropolitan areas.",
      "explanation": "'peoples' là danh từ chỉ các dân tộc; dùng 'an increasing number of people' mang tính học thuật (academic tone) cao hơn."
    }
  ],
  "modelEssay": "In contemporary society, urbanization has become an irreversible trend..."
}
```

---

## 9. BÀI ĐỌC BÁO SONG NGỮ & KHO CHUYÊN ĐỀ NGỮ PHÁP

Nằm tại bundle:
- Bài tập & Đọc báo: [luyennguphap_IeltsReadingExperience-ICZGsdmO.js](file:///d:/VocabApp/bundles/luyennguphap_IeltsReadingExperience-ICZGsdmO.js)
- Bài học ngữ pháp: [luyennguphap_LessonPage-D57CmXZL.js](file:///d:/VocabApp/bundles/luyennguphap_LessonPage-D57CmXZL.js)

### 9.1 Thuật toán phân cấp CEFR & 15 Dạng bài IELTS Reading

1. **Thuật toán tự động xếp hạng CEFR cho bài đọc báo (`/quizzes/articles`):**  
   Độ khó của văn bản được tính dựa trên công thức phối hợp chỉ số Lexical Density và Flesch-Kincaid:
   - **A1 - A2:** Độ dài câu trung bình $< 12$ từ; mật độ từ vựng ngoài Oxford 3000 $< 5\%$.
   - **B1 - B2:** Độ dài câu trung bình $12 - 20$ từ; xuất hiện $10 - 15\%$ từ vựng học thuật (AWL).
   - **C1 - C2:** Độ dài câu trung bình $> 20$ từ; mật độ từ vựng chuyên ngành, thành ngữ, đảo ngữ $> 25\%$.
2. **15 Dạng câu hỏi IELTS Reading được hỗ trợ đầy đủ trên giao diện:**
   - `multiple_choice_one`: Trắc nghiệm chọn 1 đáp án.
   - `multiple_choice_many`: Trắc nghiệm chọn nhiều đáp án.
   - `true_false_not_given`: Đúng / Sai / Không có trong bài (Dạng Fact-based).
   - `yes_no_not_given`: Có / Không / Không có trong bài (Dạng Opinion-based).
   - 4 dạng Matching: `matching_information`, `matching_headings`, `matching_features`, `matching_sentence_endings`.
   - 6 dạng điền từ: `sentence_completion`, `summary_completion`, `note_completion`, `table_completion`, `flow_chart_completion`, `diagram_label_completion`.
   - `short_answer`: Trả lời câu hỏi ngắn.

### 9.2 Cấu trúc Knowledge Graph kho ngữ pháp (Grammar Paths)

Cơ sở dữ liệu ngữ pháp trên `luyennguphap.com` được tổ chức dạng Directed Acyclic Graph (DAG):
- **Path (`/grammar-paths`):** Nhóm chuyên đề lớn (ví dụ: *12 Thì cơ bản*, *Câu điều kiện & Đảo ngữ*, *Mệnh đề quan hệ*, *Mệnh đề danh ngữ*).
- **Unit / Node (`/grammar-lessons`):** Từng đơn vị bài học nhỏ. Mỗi bài học gồm 3 phần:
  1. `TheoryBlock`: Lý thuyết giải thích ngữ pháp bằng tiếng Việt, có highlight màu công thức.
  2. `ExampleMatrix`: Bảng ví dụ song ngữ kèm audio giọng đọc bản xứ.
  3. `InteractiveExercises`: Bài tập kiểm tra (Trắc nghiệm, Sửa lỗi sai, Kéo thả từ, Viết lại câu).
- **Submit & Verification:**  
  Người dùng gửi câu trả lời qua `POST /progress/submit-exercise` `{ exerciseId, answer }` để nhận phản hồi đúng/sai tức thì và tích lũy điểm EXP.

---

## 10. MA TRẬN BẰNG CHỨNG REA & TRACEABILITY INDEX

Toàn bộ thông số, thuật toán và endpoints trong tài liệu đặc tả này đều được trích xuất trực tiếp từ các bằng chứng vật lý sau:

| Mã bằng chứng | Nguồn vật lý / Tệp bundle | Tọa độ mã nguồn / Ký hiệu phân tích | Tính năng đặc tả |
| :--- | :--- | :--- | :--- |
| **EV-01** | `luyentu_index.js` | Hàm `VJ()`, biến `kk = "luyentu-anti-scrape-2026"` | Thuật toán sinh Header `X-App-Token` HMAC-SHA256 |
| **EV-02** | `luyentu_index.js` | `Ht`, `UJ`, `WJ`, `tn`, `ef`, `eee` | Bản đồ toàn bộ 14 API modules của `luyentu.com` |
| **EV-03** | `luyentu_roadmapSrsStart.DwZNskhA.js` | Hàm `switch(q)`, mảng `[0, 1, 3, 7, 14]` | Thuật toán SRS Leitner 6 cấp độ & phân bổ game |
| **EV-04** | `luyentu_SharedQuizGame.BE38mzmg.js` | Hàm `streakBonus()`, bộ đếm timer 30s | Cơ chế tính Coin, Streak liên hoàn & bộ câu hỏi trắc nghiệm |
| **EV-05** | `luyentu_SharedTypingGame.Davalw91.js` | Mảng `_e = [10, 8, 6, 3]`, Hint lockout | Luật chơi Gõ từ & hình phạt trừ coin khi mở gợi ý |
| **EV-06** | `luyentu_Words.Wi53LOQW.js` | Hàm đọc 6 cột `rows[0]..rows[5]`, Dedupe key | Động cơ Import/Export Excel/CSV & tương thích Anki |
| **EV-07** | `luyennguphap_index.js` | Client `E`, hàm `hd()` (SSE Stream reader), `E2`, `S2`, `x2` | Bản đồ toàn bộ 10 API modules của `luyennguphap.com` |
| **EV-08** | `luyennguphap_DictationPracticePage-22iEp_hB.js` | Object `practiceLines`, hàm chia đục lỗ 3 cấp độ | Thuật toán Cloze deletion và cấu trúc transcript |
| **EV-09** | `luyennguphap_DictationYoutubePage-DbRezTTa.js` | Bảng giá `[30, 50, 100, 200]`, quote endpoint | Pipeline phân tích video YouTube & Diamond economy |
| **EV-10** | `luyennguphap_ieltsWritingSections-D0AdG2IS.js` | Schema `overallBand`, `criteria`, `detailedCorrections` | JSON Schema hệ thống chấm bài IELTS Writing AI qua SSE |

---
> *Tài liệu đặc tả này hoàn tất quá trình Reverse Engineering và sẵn sàng phục vụ cho việc tái lập (Re-implementation), kiểm thử tự động, hoặc tích hợp API hệ thống.*
