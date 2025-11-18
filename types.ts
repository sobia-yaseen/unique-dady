// Fix: Replaced incorrect file content with proper type definitions to resolve all import errors.
export interface NavLinkItem {
  name: string;
  path: string;
  children?: NavLinkItem[];
}

export interface DadTip {
  id: number;
  text: string;
  category?: string;
}

export interface Category {
  name: string;
  slug: string;
  description: string;
}

export interface ArticleContent {
  type: 'p' | 'h2' | 'ul' | 'blockquote';
  text: string | string[];
}

export interface Article {
  slug: string;
  title: string;
  emoji: string;
  categorySlug: string;
  summary: string;
  content: ArticleContent[];
}

export interface ProductReview {
  name: string;
  category: string;
  image: string;
  rating: number;
  summary: string;
  pros: string[];
  cons: string[];
  link: string;
}

export interface StoryContent {
  type: 'p' | 'h2' | 'blockquote';
  text: string;
}

export interface Story {
  slug: string;
  title: string;
  author: string;
  date: string;
  excerpt: string;
  image: string;
  content: StoryContent[];
}

export interface PodcastEpisode {
  title: string;
  guest: string;
  topic: string;
  releaseDate: string;
  description: string;
}

export interface QuizQuestionOption {
  text: string;
  isCorrect: boolean;
}

export interface QuizQuestion {
  questionText: string;
  options: QuizQuestionOption[];
  explanation: string;
}

export interface QuizResult {
  scoreRange: [number, number];
  title: string;
  description: string;
  link?: {
    text: string;
    path: string;
  };
}

export interface Quiz {
  slug: string;
  title: string;
  emoji: string;
  description: string;
  image: string;
  questions: QuizQuestion[];
  results: QuizResult[];
}
