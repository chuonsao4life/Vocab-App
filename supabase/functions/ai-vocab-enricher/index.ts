// ============================================================================
// SUPABASE EDGE FUNCTION: ai-vocab-enricher
// Tự động sinh phiên âm IPA, từ loại, nghĩa tiếng Việt sát ngữ cảnh và câu ví dụ
// Hỗ trợ lưu trực tiếp vào Thẻ (Cards) và khởi tạo trạng thái Spaced Repetition (SRS Lv0)
// ============================================================================

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

interface RequestPayload {
  word: string;
  contextSentence?: string;
  deckId?: string;
  sourceType?: "manual" | "excel_import" | "dictation" | "reading" | "writing" | "ai_suggest";
  sourceRefId?: string;
  autoSave?: boolean;
}

interface EnrichedVocabData {
  word: string;
  phoneticIpa: string;
  partOfSpeech: string;
  meaningVi: string;
  exampleEn: string;
  exampleVi: string;
  cefrLevel: string;
  collocations: string[];
}

serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey =
      Deno.env.get("SUPABASE_SECRET_KEY") ||
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const geminiApiKey = Deno.env.get("GEMINI_API_KEY");

    // Xác thực người dùng qua JWT
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      return new Response(JSON.stringify({ error: "Missing authorization token" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabase = createClient(supabaseUrl, supabaseServiceKey);
    const token = authHeader.replace("Bearer ", "");
    const { data: { user }, error: userError } = await supabase.auth.getUser(token);

    if (userError || !user) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const payload: RequestPayload = await req.json();
    const targetWord = (payload.word || "").trim();

    if (!targetWord) {
      return new Response(JSON.stringify({ error: "Từ vựng không được để trống" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Xây dựng Prompt trích xuất thuộc tính từ vựng AI
    const prompt = `Bạn là một chuyên gia ngôn ngữ học tiếng Anh và từ điển học Oxford/Cambridge.
Hãy phân tích từ vựng tiếng Anh sau và trả về thông tin chi tiết bằng định dạng JSON duy nhất.

Từ cần tra cứu: "${targetWord}"
${payload.contextSentence ? `Ngữ cảnh câu văn chứa từ: "${payload.contextSentence}"` : ""}

Yêu cầu trả về đúng cấu trúc JSON sau:
{
  "word": "${targetWord}",
  "phoneticIpa": "Phiên âm quốc tế IPA chuẩn, ví dụ /rɪˈzɪl.jənt/",
  "partOfSpeech": "Loại từ chính xác (noun / verb / adjective / adverb / phrasal verb)",
  "meaningVi": "Nghĩa tiếng Việt ngắn gọn, xúc tích, sát nhất với ngữ cảnh",
  "exampleEn": "Câu ví dụ tiếng Anh tự nhiên chứa từ này (nếu có ngữ cảnh hãy dựa vào ngữ cảnh)",
  "exampleVi": "Bản dịch nghĩa tiếng Việt chuẩn xác của câu ví dụ",
  "cefrLevel": "Cấp độ CEFR (A1, A2, B1, B2, C1, hoặc C2)",
  "collocations": ["Cụm từ hay đi kèm 1", "Cụm từ hay đi kèm 2"]
}`;

    let enrichedData: EnrichedVocabData;

    if (geminiApiKey) {
      const aiRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiApiKey}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            responseMimeType: "application/json",
            temperature: 0.1
          }
        })
      });
      const aiJson = await aiRes.json();
      const content = aiJson.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!content) throw new Error("AI không phản hồi dữ liệu từ vựng.");
      enrichedData = JSON.parse(content);
    } else {
      // Fallback mẫu
      enrichedData = {
        word: targetWord,
        phoneticIpa: "/rɪˈzɪl.jənt/",
        partOfSpeech: "adjective",
        meaningVi: "kiên cường, có khả năng phục hồi nhanh chóng",
        exampleEn: "Local communities have shown resilient determination during the crisis.",
        exampleVi: "Cộng đồng địa phương đã thể hiện sự kiên cường và quyết tâm trong suốt cuộc khủng hoảng.",
        cefrLevel: "C1",
        collocations: ["resilient economy", "remain resilient", "resilient materials"]
      };
    }

    let savedCard = null;
    let srsState = null;

    // Nếu có truyền deckId hoặc yêu cầu autoSave -> Lưu trực tiếp vào Database
    if (payload.deckId && payload.autoSave !== false) {
      // 1. Tạo thẻ mới trong bảng cards
      const { data: card, error: cardError } = await supabase
        .from("cards")
        .insert({
          deck_id: payload.deckId,
          word: enrichedData.word,
          phonetic_ipa: enrichedData.phoneticIpa,
          meaning: enrichedData.meaningVi,
          part_of_speech: enrichedData.partOfSpeech,
          example_en: enrichedData.exampleEn,
          example_vi: enrichedData.exampleVi,
          source_type: payload.sourceType || "manual",
          source_ref_id: payload.sourceRefId || null
        })
        .select()
        .single();

      if (cardError) throw cardError;
      savedCard = card;

      // 2. Tự động khởi tạo trạng thái Spaced Repetition (SRS Level 0 - Ôn ngay)
      const { data: srs, error: srsError } = await supabase
        .from("user_card_srs")
        .insert({
          user_id: user.id,
          card_id: card.id,
          srs_level: 0,
          next_review_at: new Date().toISOString(), // Đến hạn ngay lập tức
          interval_days: 0,
          repetitions: 0,
          lapses: 0
        })
        .select()
        .single();

      if (srsError) throw srsError;
      srsState = srs;
    }

    return new Response(JSON.stringify({
      success: true,
      enriched: enrichedData,
      savedCard,
      srsState
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  } catch (error: any) {
    return new Response(JSON.stringify({ error: error.message || "Internal server error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
