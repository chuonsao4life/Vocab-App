export interface BlogVocabItem {
  word: string;
  phoneticIpa: string;
  meaning: string;
  partOfSpeech?: string;
  cefrLevel?: string;
  exampleEn?: string;
  exampleVi?: string;
  imageUrl?: string;
  customFields?: Record<string, string>;
}

export interface BlogPost {
  id: string;
  authorId: string;
  authorName: string;
  title: string;
  content: string;
  coverImageUrl?: string;
  level: string;
  tags: string[];
  sourceDeckName: string;
  vocabItems: BlogVocabItem[];
  likesCount: number;
  clonesCount: number;
  likedByMe: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface BlogPostInput {
  title: string;
  content: string;
  coverImageUrl?: string;
  level?: string;
  tags?: string[];
  sourceDeckName?: string;
  vocabItems: BlogVocabItem[];
}

export type BlogSortOption = "newest" | "most_liked" | "mine";
