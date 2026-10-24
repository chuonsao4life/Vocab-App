# ĐẶC TẢ GIAO DIỆN PHÒNG LUYỆN IELTS WRITING AI & ĐỌC BÁO SONG NGỮ
## File: `design-system/pages/writing-and-reading.md`

> **Mục đích:** Thiết kế không gian làm bài và chấm chữa trực quan bài thi IELTS Writing (Task 1 & Task 2) với cơ chế hiển thị sai khác (Visual Diff) từng câu, kết hợp trình đọc báo song ngữ đồng bộ với Popover lưu từ vựng 1-Click vào kho nhớ SRS.

---

## 1. PHÒNG THI IELTS WRITING AI CHẤM CHỮA (`IeltsWritingStudio`)

### 1.1 Bố cục Làm bài Split-Pane Soạn thảo
```
+---------------------------------------------------------------------------------------------------------+
| [Thoát]  Đề thi: Task 2 - Urbanization & Housing Crisis   [⏱️ Còn lại: 34:12]  [Từ: 268/250 từ (Đạt chuẩn)]|
+----------------------------------------------------+----------------------------------------------------+
| TRÁI (COL 1 - 40%): ĐỀ BÀI & DỮ LIỆU KHẢO THÍ      | PHẢI (COL 2 - 60%): TRÌNH SOẠN THẢO TẬP TRUNG      |
|                                                    |                                                    |
| YÊU CẦU ĐỀ BÀI:                                    | +------------------------------------------------+ |
| "Nowadays, an increasing number of people are      | | Nowadays, more and more people is choosing to  | |
| migrating from rural areas to major metropolitan   | | live in big cities. This phenomenon leads to   | |
| cities. Discuss the advantages and disadvantages." | | severe housing problems and pollution.         | |
|                                                    | |                                                | |
| HƯỚNG DẪN DÀN Ý (OUTLINE SUGGESTIONS):             | | In my essay, I will discuss both the benefits  | |
| - Paragraph 1: Introduction & Paraphrase           | | and drawbacks before concluding that...        | |
| - Paragraph 2: Economic opportunities (Body 1)     | |                                                | |
| - Paragraph 3: Infrastructure strain (Body 2)      | |                                                | |
| - Paragraph 4: Balanced Conclusion                 | |                                                | |
|                                                    | +------------------------------------------------+ |
| BỘ TỪ VỰNG GỢI Ý CẤP ĐỘ C1-C2:                     |                                                    |
| [metropolitan areas] [demographic shift]           | [Thanh công cụ: In đậm | Nghiêng | Thụt lề]       |
| [infrastructure strain] [escalating costs]         | [NÚT BẤM LỚN: CHẤM BÀI BẰNG AI QUA SSE [Ctrl+Enter]|
+----------------------------------------------------+----------------------------------------------------+
```

### 1.2 Màn hình Kết quả Chấm thi & Trực quan hóa Lỗi sai (Visual Diff Engine)
Sau khi kết thúc quá trình chấm bài qua Server-Sent Events (SSE), màn hình chuyển sang chế độ phân tích chuyên sâu:

```
+---------------------------------------------------------------------------------------------------------+
|                                  KẾT QUẢ KHẢO THÍ IELTS WRITING TỔNG QUAN                               |
|                                                                                                         |
|       +-------------------------+            +--------------------------------------------------+       |
|       |    OVERALL BAND 6.5     |            |             BIỂU ĐỒ RADAR 4 TIÊU CHÍ             |       |
|       |    (Dự phóng IELTS)     |            |  - Task Achievement / Response:   Band 7.0       |       |
|       |                         |            |  - Coherence & Cohesion:          Band 6.5       |       |
|       |   [Tải bản PDF Nhận xét]|            |  - Lexical Resource:              Band 6.5       |       |
|       +-------------------------+            |  - Grammatical Range & Accuracy:  Band 6.0       |       |
|                                              +--------------------------------------------------+       |
+---------------------------------------------------------------------------------------------------------+
| DANH SÁCH SỬA LỖI TRỰC QUAN TỪNG CÂU (INLINE VISUAL DIFF):                                              |
|                                                                                                         |
| 🔴 Câu gốc của bạn:                                                                                     |
|   "Nowadays, more and more people is choosing to live in big cities."                                   |
|                                                                                                         |
| 🟢 Đề xuất chuẩn học thuật (Academic Tone Band 8.0+):                                                   |
|   "Nowadays, an increasing number of individuals are opting to reside in metropolitan areas."           |
|                                                                                                         |
| 💡 Nhận xét chi tiết của giám khảo AI:                                                                  |
|   1. Lỗi ngữ pháp: Cụm 'an increasing number of individuals' là số nhiều, phải dùng 'are opting'.      |
|   2. Nâng cấp từ vựng: Thay thế 'big cities' bằng 'metropolitan areas' để ghi điểm tiêu chí Lexical.   |
|                                                                                                         |
|   [+ LƯU CẢ 3 CỤM TỪ HỌC THUẬT VÀO BỘ TỪ SRS: 1-CLICK ADD]                                              |
+---------------------------------------------------------------------------------------------------------+
| TAB BÀI VĂN MẪU BAND 8.5 (MODEL ESSAY REWRITE):                                                         |
| "In contemporary society, demographic migration toward urban conglomerates has escalated..."            |
+---------------------------------------------------------------------------------------------------------+
```

---

## 2. TRÌNH ĐỌC BÁO SONG NGỮ THÔNG MINH (`BilingualReader`)

### 2.1 Bố cục Đồng bộ Đoạn văn (Synchronized Paragraph Reader)
- **Đọc song song 2 cột:** Cột trái là bản tin tiếng Anh gốc, cột phải là bản dịch tiếng Việt chuẩn nghĩa.
- **Cuộn đồng bộ (Synced Scrolling):** Khi học viên cuộn ở cột tiếng Anh đến đoạn văn nào, cột tiếng Việt tự động cuộn nhẹ nhàng đến đúng đoạn dịch tương ứng và ngược lại.
- **Thước đo Từ vựng CEFR (Lexical Density Gauge):** Trên đầu trang hiển thị phân tích độ khó văn bản:
  - Cấp độ CEFR tổng thể: `B2 - C1`.
  - Tỷ lệ từ thuộc Oxford 3000: `78%`.
  - Tỷ lệ từ học thuật Academic Word List (AWL): `22%`.

### 2.2 Popover Tra cứu Từ & Lưu 1-Chạm (`InstantVocabPopover`)
- **Tương tác chạm từ:** Người dùng click vào bất kỳ từ tiếng Anh nào trong bài báo:
  - Một Popover thanh lịch mở ra ngay phía trên từ.
  - Hiển thị phiên âm IPA, phát âm giọng đọc AI, từ loại và nghĩa ngữ cảnh.
  - Có sẵn nút: `[+ Lưu vào Bộ từ ôn tập SRS]`.
  - Bấm lưu xong, từ vựng lập tức được đánh dấu highlight nhẹ bằng màu xanh dịu trên văn bản bài báo, báo hiệu đã nằm trong kho Spaced Repetition của học viên.

### 2.3 Khay Bài tập Đọc hiểu IELTS Reading 15 Dạng
- Nhấp vào nút *"Luyện đề đọc hiểu"* ở góc màn hình sẽ mở ra một khay bên cạnh (Side Drawer) chứa các câu hỏi tương tác thuộc 15 dạng chuẩn khảo thí (True/False/Not Given, Matching Headings, Sentence Completion, v.v.).
- Làm xong bài đọc, học viên nhận ngay điểm EXP, Coin thưởng và thống kê câu đúng/sai kèm lời giải thích trích dẫn thẳng từ vị trí đoạn văn trong bài.
