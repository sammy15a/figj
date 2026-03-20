// Bible Types
export interface BibleVerse {
  book_id: string;
  book_name: string;
  chapter: number;
  verse: number;
  text: string;
}

export interface BibleChapter {
  reference: string;
  verses: BibleVerse[];
  translation_id: string;
  translation_name: string;
}

export interface BibleTranslation {
  id: string;
  name: string;
  language: string;
}

// Open Heavens Types
export interface OpenHeavensEntry {
  id: string;
  date: string;
  topic: string;
  memoryVerse: string;
  memoryVerseRef: string;
  bibleReading: string;
  bibleText: string;
  message: string;
  prayerPoints: string[];
  hymn?: string;
}

// Sunday School Types
export interface SundaySchoolLesson {
  id: string;
  date: string;
  lessonNumber: number;
  topic: string;
  memoryVerse: string;
  memoryVerseRef: string;
  bibleReading: string;
  introduction: string;
  lessonOutline: string[];
  questions: {
    question: string;
    answer: string;
  }[];
}

// Announcement Types
export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
  imageUrl?: string;
  link?: string;
  priority: 'low' | 'medium' | 'high';
}

// General Content Types
export interface MediaItem {
  id: string;
  type: 'image' | 'video' | 'link';
  url: string;
  title: string;
  description?: string;
  thumbnailUrl?: string;
}

export interface GeneralContent {
  id: string;
  section: string;
  title: string;
  content: string;
  media: MediaItem[];
  lastUpdated: string;
}

// Admin Types
export interface AdminUser {
  username: string;
  password: string;
  isLoggedIn: boolean;
}

// Navigation
export type Page = 'home' | 'bible' | 'open-heavens' | 'sunday-school' | 'announcements' | 'general' | 'admin';
