import axios from 'axios';
import type { BibleChapter, BibleTranslation, BibleVerse } from '@/types';

const BASE_URL = 'https://bible-api.com';

// Available translations
export const BIBLE_TRANSLATIONS: BibleTranslation[] = [
  { id: 'kjv', name: 'King James Version', language: 'English' },
  { id: 'web', name: 'World English Bible', language: 'English' },
  { id: 'bbe', name: 'Bible in Basic English', language: 'English' },
  { id: 'ylt', name: 'Young\'s Literal Translation', language: 'English' },
  { id: 'oeb-us', name: 'Open English Bible', language: 'English' },
  { id: 'clementine', name: 'Clementine Latin Vulgate', language: 'Latin' },
  { id: 'almeida', name: 'João Ferreira de Almeida', language: 'Portuguese' },
  { id: 'rccv', name: 'Romanian Corrected Cornilescu Version', language: 'Romanian' },
];

// Bible books with their IDs and names
export const BIBLE_BOOKS = [
  { id: 'GEN', name: 'Genesis', chapters: 50 },
  { id: 'EXO', name: 'Exodus', chapters: 40 },
  { id: 'LEV', name: 'Leviticus', chapters: 27 },
  { id: 'NUM', name: 'Numbers', chapters: 36 },
  { id: 'DEU', name: 'Deuteronomy', chapters: 34 },
  { id: 'JOS', name: 'Joshua', chapters: 24 },
  { id: 'JDG', name: 'Judges', chapters: 21 },
  { id: 'RUT', name: 'Ruth', chapters: 4 },
  { id: '1SA', name: '1 Samuel', chapters: 31 },
  { id: '2SA', name: '2 Samuel', chapters: 24 },
  { id: '1KI', name: '1 Kings', chapters: 22 },
  { id: '2KI', name: '2 Kings', chapters: 25 },
  { id: '1CH', name: '1 Chronicles', chapters: 29 },
  { id: '2CH', name: '2 Chronicles', chapters: 36 },
  { id: 'EZR', name: 'Ezra', chapters: 10 },
  { id: 'NEH', name: 'Nehemiah', chapters: 13 },
  { id: 'EST', name: 'Esther', chapters: 10 },
  { id: 'JOB', name: 'Job', chapters: 42 },
  { id: 'PSA', name: 'Psalms', chapters: 150 },
  { id: 'PRO', name: 'Proverbs', chapters: 31 },
  { id: 'ECC', name: 'Ecclesiastes', chapters: 12 },
  { id: 'SNG', name: 'Song of Solomon', chapters: 8 },
  { id: 'ISA', name: 'Isaiah', chapters: 66 },
  { id: 'JER', name: 'Jeremiah', chapters: 52 },
  { id: 'LAM', name: 'Lamentations', chapters: 5 },
  { id: 'EZK', name: 'Ezekiel', chapters: 48 },
  { id: 'DAN', name: 'Daniel', chapters: 12 },
  { id: 'HOS', name: 'Hosea', chapters: 14 },
  { id: 'JOL', name: 'Joel', chapters: 3 },
  { id: 'AMO', name: 'Amos', chapters: 9 },
  { id: 'OBA', name: 'Obadiah', chapters: 1 },
  { id: 'JON', name: 'Jonah', chapters: 4 },
  { id: 'MIC', name: 'Micah', chapters: 7 },
  { id: 'NAM', name: 'Nahum', chapters: 3 },
  { id: 'HAB', name: 'Habakkuk', chapters: 3 },
  { id: 'ZEP', name: 'Zephaniah', chapters: 3 },
  { id: 'HAG', name: 'Haggai', chapters: 2 },
  { id: 'ZEC', name: 'Zechariah', chapters: 14 },
  { id: 'MAL', name: 'Malachi', chapters: 4 },
  { id: 'MAT', name: 'Matthew', chapters: 28 },
  { id: 'MRK', name: 'Mark', chapters: 16 },
  { id: 'LUK', name: 'Luke', chapters: 24 },
  { id: 'JHN', name: 'John', chapters: 21 },
  { id: 'ACT', name: 'Acts', chapters: 28 },
  { id: 'ROM', name: 'Romans', chapters: 16 },
  { id: '1CO', name: '1 Corinthians', chapters: 16 },
  { id: '2CO', name: '2 Corinthians', chapters: 13 },
  { id: 'GAL', name: 'Galatians', chapters: 6 },
  { id: 'EPH', name: 'Ephesians', chapters: 6 },
  { id: 'PHP', name: 'Philippians', chapters: 4 },
  { id: 'COL', name: 'Colossians', chapters: 4 },
  { id: '1TH', name: '1 Thessalonians', chapters: 5 },
  { id: '2TH', name: '2 Thessalonians', chapters: 3 },
  { id: '1TI', name: '1 Timothy', chapters: 6 },
  { id: '2TI', name: '2 Timothy', chapters: 4 },
  { id: 'TIT', name: 'Titus', chapters: 3 },
  { id: 'PHM', name: 'Philemon', chapters: 1 },
  { id: 'HEB', name: 'Hebrews', chapters: 13 },
  { id: 'JAS', name: 'James', chapters: 5 },
  { id: '1PE', name: '1 Peter', chapters: 5 },
  { id: '2PE', name: '2 Peter', chapters: 3 },
  { id: '1JN', name: '1 John', chapters: 5 },
  { id: '2JN', name: '2 John', chapters: 1 },
  { id: '3JN', name: '3 John', chapters: 1 },
  { id: 'JUD', name: 'Jude', chapters: 1 },
  { id: 'REV', name: 'Revelation', chapters: 22 },
];

// Get chapter text
export async function getChapter(
  bookId: string,
  chapter: number,
  translation: string = 'kjv'
): Promise<BibleChapter | null> {
  try {
    const response = await axios.get(`${BASE_URL}/${bookId}+${chapter}`, {
      params: { translation }
    });
    
    const data = response.data;
    return {
      reference: data.reference,
      verses: data.verses.map((v: BibleVerse) => ({
        book_id: v.book_id,
        book_name: v.book_name,
        chapter: v.chapter,
        verse: v.verse,
        text: v.text
      })),
      translation_id: data.translation_id,
      translation_name: data.translation_name
    };
  } catch (error) {
    console.error('Error fetching chapter:', error);
    return null;
  }
}

// Get specific verses
export async function getVerses(
  reference: string,
  translation: string = 'kjv'
): Promise<BibleChapter | null> {
  try {
    const response = await axios.get(`${BASE_URL}/${reference}`, {
      params: { translation }
    });
    
    const data = response.data;
    return {
      reference: data.reference,
      verses: Array.isArray(data.verses) ? data.verses.map((v: unknown) => {
        const verse = v as BibleVerse;
        return {
          book_id: verse.book_id,
          book_name: verse.book_name,
          chapter: verse.chapter,
          verse: verse.verse,
          text: verse.text
        };
      }) : [{
        book_id: data.book_id,
        book_name: data.book_name,
        chapter: data.chapter,
        verse: data.verse,
        text: data.text
      }],
      translation_id: data.translation_id,
      translation_name: data.translation_name
    };
  } catch (error) {
    console.error('Error fetching verses:', error);
    return null;
  }
}

// Get random verse
export async function getRandomVerse(translation: string = 'kjv'): Promise<BibleVerse | null> {
  try {
    const response = await axios.get(`${BASE_URL}/data/${translation}/random`);
    const data = response.data;
    return {
      book_id: data.book_id,
      book_name: data.book_name,
      chapter: data.chapter,
      verse: data.verse,
      text: data.text
    };
  } catch (error) {
    console.error('Error fetching random verse:', error);
    return null;
  }
}

// Search Bible text (client-side search after fetching)
export function searchInChapter(chapter: BibleChapter, query: string): BibleVerse[] {
  const lowerQuery = query.toLowerCase();
  return chapter.verses.filter(verse => 
    verse.text.toLowerCase().includes(lowerQuery)
  );
}

// Format reference
export function formatReference(bookName: string, chapter: number, verse?: number): string {
  if (verse) {
    return `${bookName} ${chapter}:${verse}`;
  }
  return `${bookName} ${chapter}`;
}

// Parse reference string (e.g., "John 3:16" or "Genesis 1:1-5")
export function parseReference(ref: string): { book: string; chapter: number; verses?: string } | null {
  // Match patterns like "John 3:16", "Genesis 1:1-5", "Psalm 23"
  const match = ref.match(/^(\d?\s?\w+)\s+(\d+)(?::(\d+(?:-\d+)?))?$/i);
  if (!match) return null;
  
  return {
    book: match[1].trim(),
    chapter: parseInt(match[2], 10),
    verses: match[3]
  };
}

// Get book by name or ID
export function getBook(identifier: string) {
  const upperId = identifier.toUpperCase();
  return BIBLE_BOOKS.find(book => 
    book.id === upperId || 
    book.name.toUpperCase() === upperId ||
    book.name.toUpperCase().includes(upperId)
  );
}
