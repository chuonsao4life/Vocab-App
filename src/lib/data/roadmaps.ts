import { CardItem } from "@/lib/store/use-game-store";

export interface DeckItem {
  id: string;
  name: string;
  category: "roadmap" | "personal";
  tag: string;
  level: string;
  description: string;
  coverGradient: string;
  cards: CardItem[];
}

export const INITIAL_DECKS: DeckItem[] = [
  {
    id: "ielts-core-2000",
    name: "IELTS Core 2000",
    category: "roadmap",
    tag: "IELTS Academic",
    level: "B2 - C1",
    description: "Kho từ vựng học thuật quan trọng nhất cho cả 4 kỹ năng IELTS với độ phủ 90% bài đọc và bài viết Cambridge.",
    coverGradient: "from-blue-600 via-indigo-600 to-purple-600",
    cards: [
      {
        id: "c1",
        deckId: "ielts-core-2000",
        word: "resilient",
        phoneticIpa: "/rɪˈzɪl.jənt/",
        partOfSpeech: "adj",
        meaning: "kiên cường, có khả năng phục hồi nhanh",
        exampleEn: "Babies are generally far more resilient than new parents imagine.",
        exampleVi: "Trẻ sơ sinh thường kiên cường hơn nhiều so với cha mẹ tưởng tượng.",
        srsLevel: 2,
        lastReviewedAt: "2026-10-28",
        nextReviewDate: "2026-10-31", // Đến hạn hôm nay
      },
      {
        id: "c2",
        deckId: "ielts-core-2000",
        word: "unprecedented",
        phoneticIpa: "/ʌnˈpres.ɪ.den.tɪd/",
        partOfSpeech: "adj",
        meaning: "chưa từng có tiền lệ, chưa từng xảy ra",
        exampleEn: "The government took unprecedented measures to stimulate the economy.",
        exampleVi: "Chính phủ đã áp dụng những biện pháp chưa từng có tiền lệ để kích thích nền kinh tế.",
        srsLevel: 1,
        lastReviewedAt: "2026-10-27",
        nextReviewDate: "2026-10-28", // Quá hạn 3 ngày
      },
      {
        id: "c3",
        deckId: "ielts-core-2000",
        word: "detrimental",
        phoneticIpa: "/ˌdet.rɪˈmen.təl/",
        partOfSpeech: "adj",
        meaning: "có hại, gây bất lợi lớn",
        exampleEn: "Smoking is well known to have detrimental effects on health.",
        exampleVi: "Hút thuốc lá được biết là có những ảnh hưởng rất có hại cho sức khỏe.",
        srsLevel: 0,
        nextReviewDate: "2026-10-31", // Từ mới
      },
      {
        id: "c4",
        deckId: "ielts-core-2000",
        word: "mitigate",
        phoneticIpa: "/ˈmɪt.ɪ.ɡeɪt/",
        partOfSpeech: "verb",
        meaning: "giảm nhẹ, làm dịu bớt hậu quả tiêu cực",
        exampleEn: "Urgent actions are required to mitigate the effects of global warming.",
        exampleVi: "Cần có những hành động khẩn cấp để giảm thiểu tác động của sự nóng lên toàn cầu.",
        srsLevel: 3,
        lastReviewedAt: "2026-10-29",
        nextReviewDate: "2026-11-05", // Sau 5 ngày
      },
      {
        id: "c5",
        deckId: "ielts-core-2000",
        word: "ubiquitous",
        phoneticIpa: "/juːˈbɪk.wə.təs/",
        partOfSpeech: "adj",
        meaning: "phổ biến khắp nơi, nhan nhản",
        exampleEn: "Smartphones have become ubiquitous across all modern societies.",
        exampleVi: "Điện thoại thông minh đã trở nên phổ biến ở khắp mọi xã hội hiện đại.",
        srsLevel: 0,
        nextReviewDate: "2026-10-31", // Từ mới
      },
      {
        id: "c6",
        deckId: "ielts-core-2000",
        word: "ambiguous",
        phoneticIpa: "/æmˈbɪɡ.ju.əs/",
        partOfSpeech: "adj",
        meaning: "mơ hồ, nước đôi, đa nghĩa",
        exampleEn: "His reply to my question was somewhat ambiguous.",
        exampleVi: "Câu trả lời của anh ấy cho câu hỏi của tôi có phần mơ hồ.",
        srsLevel: 4,
        lastReviewedAt: "2026-10-25",
        nextReviewDate: "2026-11-08", // Sau 8 ngày
      },
      {
        id: "c7",
        deckId: "ielts-core-2000",
        word: "scrutinize",
        phoneticIpa: "/ˈskruː.tɪ.naɪz/",
        partOfSpeech: "verb",
        meaning: "soi xét kỹ lưỡng, kiểm tra tỉ mỉ",
        exampleEn: "The auditor scrutinized every invoice for possible irregularities.",
        exampleVi: "Kiểm toán viên đã soi xét kỹ lưỡng từng hóa đơn để tìm các điểm bất thường.",
        srsLevel: 1,
        lastReviewedAt: "2026-10-30",
        nextReviewDate: "2026-10-31", // Đến hạn hôm nay
      },
      {
        id: "c8",
        deckId: "ielts-core-2000",
        word: "pragmatic",
        phoneticIpa: "/præɡˈmæt.ɪk/",
        partOfSpeech: "adj",
        meaning: "thực dụng, thực tế, dựa trên giải pháp khả thi",
        exampleEn: "We need a pragmatic approach to solve this urgent housing crisis.",
        exampleVi: "Chúng ta cần một cách tiếp cận thực tế để giải quyết cuộc khủng hoảng nhà ở khẩn cấp này.",
        srsLevel: 5,
        lastReviewedAt: "2026-10-20",
        nextReviewDate: "2026-11-19", // Đã thuộc
      },
    ],
  },
  {
    id: "thpt-quoc-gia",
    name: "THPT Quốc Gia 2026",
    category: "roadmap",
    tag: "Bộ GD&ĐT",
    level: "A2 - B2",
    description: "Tổng hợp từ vựng hay xuất hiện nhất trong các đề thi THPT chính thức và thi thử của các trường chuyên.",
    coverGradient: "from-amber-500 via-orange-600 to-red-600",
    cards: [
      {
        id: "thpt_1",
        deckId: "thpt-quoc-gia",
        word: "biodiversity",
        phoneticIpa: "/ˌbaɪ.əʊ.daɪˈvɜː.sə.ti/",
        partOfSpeech: "noun",
        meaning: "đa dạng sinh học",
        exampleEn: "Pollution threatens the biodiversity of tropical rain forests.",
        exampleVi: "Ô nhiễm đe dọa sự đa dạng sinh học của các khu rừng mưa nhiệt đới.",
        srsLevel: 1,
        lastReviewedAt: "2026-10-28",
        nextReviewDate: "2026-10-29", // Quá hạn 2 ngày
      },
      {
        id: "thpt_2",
        deckId: "thpt-quoc-gia",
        word: "congestion",
        phoneticIpa: "/kənˈdʒes.tʃən/",
        partOfSpeech: "noun",
        meaning: "sự tắc nghẽn, kẹt xe",
        exampleEn: "Traffic congestion is a major problem in modern cities.",
        exampleVi: "Ùn tắc giao thông là một vấn đề lớn ở các thành phố hiện đại.",
        srsLevel: 0,
        nextReviewDate: "2026-10-31", // Từ mới
      },
      {
        id: "thpt_3",
        deckId: "thpt-quoc-gia",
        word: "endangered",
        phoneticIpa: "/ɪnˈdeɪn.dʒəd/",
        partOfSpeech: "adj",
        meaning: "có nguy cơ tuyệt chủng",
        exampleEn: "The giant panda is an endangered species.",
        exampleVi: "Gấu trúc khổng lồ là một loài có nguy cơ tuyệt chủng.",
        srsLevel: 2,
        lastReviewedAt: "2026-10-30",
        nextReviewDate: "2026-11-02", // Sau 2 ngày
      },
    ],
  },
  {
    id: "toeic-990",
    name: "TOEIC 990 Economy",
    category: "roadmap",
    tag: "TOEIC ETS",
    level: "B1 - B2",
    description: "Từ vựng hợp đồng, tài chính, đàm phán thương mại và thư tín văn phòng chuẩn cấu trúc ETS mới.",
    coverGradient: "from-emerald-600 via-teal-600 to-cyan-600",
    cards: [
      {
        id: "toeic_1",
        deckId: "toeic-990",
        word: "reimburse",
        phoneticIpa: "/ˌriː.ɪmˈbɜːs/",
        partOfSpeech: "verb",
        meaning: "hoàn tiền, bồi hoàn chi phí công tác",
        exampleEn: "The company will reimburse you for travel expenses.",
        exampleVi: "Công ty sẽ hoàn trả lại chi phí đi lại cho bạn.",
        srsLevel: 3,
        lastReviewedAt: "2026-10-24",
        nextReviewDate: "2026-10-31", // Đến hạn hôm nay
      },
      {
        id: "toeic_2",
        deckId: "toeic-990",
        word: "vendor",
        phoneticIpa: "/ˈven.dər/",
        partOfSpeech: "noun",
        meaning: "nhà cung cấp, người bán hàng",
        exampleEn: "We are currently reviewing proposals from several local vendors.",
        exampleVi: "Chúng tôi hiện đang xem xét đề xuất từ một số nhà cung cấp địa phương.",
        srsLevel: 1,
        lastReviewedAt: "2026-10-30",
        nextReviewDate: "2026-11-02", // Sau 2 ngày
      },
    ],
  },
  {
    id: "personal-my-words",
    name: "Bộ từ yêu thích của tôi",
    category: "personal",
    tag: "Cá nhân",
    level: "Tự chọn",
    description: "Kho từ vựng được lưu tự động từ bài đọc báo song ngữ và phân hệ YouTube Dictation.",
    coverGradient: "from-fuchsia-600 via-pink-600 to-rose-600",
    cards: [
      {
        id: "p_1",
        deckId: "personal-my-words",
        word: "serendipity",
        phoneticIpa: "/ˌser.ənˈdɪp.ə.ti/",
        partOfSpeech: "noun",
        meaning: "sự tình cờ may mắn tìm thấy điều tốt đẹp",
        exampleEn: "Finding this rare book was pure serendipity.",
        exampleVi: "Việc tìm thấy cuốn sách hiếm này hoàn toàn là sự may mắn tình cờ.",
        srsLevel: 0,
        nextReviewDate: "2026-10-31", // Từ mới
      },
    ],
  },
];
