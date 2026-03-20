import { useState, useEffect } from 'react';
import { Search, BookOpen, ChevronLeft, ChevronRight, Loader2, Copy, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { getChapter, getVerses, BIBLE_BOOKS, BIBLE_TRANSLATIONS } from '@/lib/bibleApi';
import type { BibleChapter, BibleVerse } from '@/types';

export default function Bible() {
  const [translation, setTranslation] = useState('kjv');
  const [selectedBook, setSelectedBook] = useState('JHN');
  const [selectedChapter, setSelectedChapter] = useState(3);
  const [chapterData, setChapterData] = useState<BibleChapter | null>(null);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<BibleVerse[]>([]);
  const [copiedVerse, setCopiedVerse] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState('read');

  // Load chapter on mount and when selection changes
  useEffect(() => {
    loadChapter();
  }, [selectedBook, selectedChapter, translation]);

  const loadChapter = async () => {
    setLoading(true);
    const data = await getChapter(selectedBook, selectedChapter, translation);
    setChapterData(data);
    setLoading(false);
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    setLoading(true);
    setActiveTab('search');
    const data = await getVerses(searchQuery, translation);
    if (data) {
      setSearchResults(data.verses);
    }
    setLoading(false);
  };

  const copyVerse = (verse: BibleVerse) => {
    const text = `${verse.book_name} ${verse.chapter}:${verse.verse} - "${verse.text}" (${chapterData?.translation_name || translation.toUpperCase()})`;
    navigator.clipboard.writeText(text);
    setCopiedVerse(verse.verse);
    setTimeout(() => setCopiedVerse(null), 2000);
  };

  const goToPreviousChapter = () => {
    if (selectedChapter > 1) {
      setSelectedChapter(selectedChapter - 1);
    } else {
      // Go to previous book
      const currentBookIndex = BIBLE_BOOKS.findIndex(b => b.id === selectedBook);
      if (currentBookIndex > 0) {
        const prevBook = BIBLE_BOOKS[currentBookIndex - 1];
        setSelectedBook(prevBook.id);
        setSelectedChapter(prevBook.chapters);
      }
    }
  };

  const goToNextChapter = () => {
    const currentBook = BIBLE_BOOKS.find(b => b.id === selectedBook);
    if (currentBook && selectedChapter < currentBook.chapters) {
      setSelectedChapter(selectedChapter + 1);
    } else {
      // Go to next book
      const currentBookIndex = BIBLE_BOOKS.findIndex(b => b.id === selectedBook);
      if (currentBookIndex < BIBLE_BOOKS.length - 1) {
        const nextBook = BIBLE_BOOKS[currentBookIndex + 1];
        setSelectedBook(nextBook.id);
        setSelectedChapter(1);
      }
    }
  };

  const currentBook = BIBLE_BOOKS.find(b => b.id === selectedBook);

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-amber-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">The Holy Bible</h1>
          <p className="text-gray-600">Read and search the Scriptures</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar Controls */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-amber-600" />
                  Navigation
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Translation Selector */}
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Translation</label>
                  <Select value={translation} onValueChange={setTranslation}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select translation" />
                    </SelectTrigger>
                    <SelectContent>
                      {BIBLE_TRANSLATIONS.map((t) => (
                        <SelectItem key={t.id} value={t.id}>
                          {t.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Book Selector */}
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Book</label>
                  <Select value={selectedBook} onValueChange={(value) => { setSelectedBook(value); setSelectedChapter(1); }}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select book" />
                    </SelectTrigger>
                    <SelectContent className="max-h-80">
                      <div className="px-2 py-1 text-xs font-semibold text-gray-500">Old Testament</div>
                      {BIBLE_BOOKS.slice(0, 39).map((book) => (
                        <SelectItem key={book.id} value={book.id}>
                          {book.name}
                        </SelectItem>
                      ))}
                      <div className="px-2 py-1 text-xs font-semibold text-gray-500 mt-2">New Testament</div>
                      {BIBLE_BOOKS.slice(39).map((book) => (
                        <SelectItem key={book.id} value={book.id}>
                          {book.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Chapter Selector */}
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Chapter</label>
                  <div className="grid grid-cols-5 gap-1">
                    {currentBook && Array.from({ length: currentBook.chapters }, (_, i) => i + 1).map((ch) => (
                      <button
                        key={ch}
                        onClick={() => setSelectedChapter(ch)}
                        className={`
                          py-2 px-1 text-sm rounded transition-colors
                          ${selectedChapter === ch
                            ? 'bg-amber-600 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-amber-100'
                          }
                        `}
                      >
                        {ch}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quick Search */}
                <div className="pt-4 border-t border-gray-200">
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Quick Search</label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="e.g., John 3:16"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                    />
                    <Button onClick={handleSearch} size="icon" className="bg-amber-600 hover:bg-amber-700">
                      <Search className="w-4 h-4" />
                    </Button>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Try: Genesis 1, Psalm 23, Romans 8:28
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="mb-4">
                <TabsTrigger value="read">Read Bible</TabsTrigger>
                <TabsTrigger value="search">Search Results</TabsTrigger>
              </TabsList>

              <TabsContent value="read">
                <Card>
                  <CardHeader className="border-b border-gray-100">
                    <div className="flex items-center justify-between flex-wrap gap-4">
                      <div>
                        <CardTitle className="text-2xl">
                          {chapterData?.reference || `${currentBook?.name} ${selectedChapter}`}
                        </CardTitle>
                        <p className="text-sm text-gray-500 mt-1">
                          {chapterData?.translation_name || translation.toUpperCase()}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={goToPreviousChapter}
                          disabled={selectedBook === 'GEN' && selectedChapter === 1}
                        >
                          <ChevronLeft className="w-4 h-4 mr-1" />
                          Previous
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={goToNextChapter}
                          disabled={selectedBook === 'REV' && selectedChapter === 22}
                        >
                          Next
                          <ChevronRight className="w-4 h-4 ml-1" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6">
                    {loading ? (
                      <div className="flex items-center justify-center py-12">
                        <Loader2 className="w-8 h-8 animate-spin text-amber-600" />
                      </div>
                    ) : chapterData ? (
                      <ScrollArea className="h-[600px] pr-4">
                        <div className="space-y-4">
                          {chapterData.verses.map((verse) => (
                            <div
                              key={verse.verse}
                              className="group flex gap-4 p-3 rounded-lg hover:bg-amber-50 transition-colors"
                            >
                              <span className="text-amber-600 font-bold text-sm min-w-[2rem]">
                                {verse.verse}
                              </span>
                              <p className="text-gray-800 leading-relaxed flex-1">
                                {verse.text}
                              </p>
                              <button
                                onClick={() => copyVerse(verse)}
                                className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-amber-200 rounded"
                                title="Copy verse"
                              >
                                {copiedVerse === verse.verse ? (
                                  <Check className="w-4 h-4 text-green-600" />
                                ) : (
                                  <Copy className="w-4 h-4 text-gray-400" />
                                )}
                              </button>
                            </div>
                          ))}
                        </div>
                      </ScrollArea>
                    ) : (
                      <div className="text-center py-12 text-gray-500">
                        Select a book and chapter to begin reading
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="search">
                <Card>
                  <CardHeader>
                    <CardTitle>Search Results</CardTitle>
                    {searchQuery && (
                      <p className="text-sm text-gray-500">
                        Results for &quot;{searchQuery}&quot;
                      </p>
                    )}
                  </CardHeader>
                  <CardContent>
                    {loading ? (
                      <div className="flex items-center justify-center py-12">
                        <Loader2 className="w-8 h-8 animate-spin text-amber-600" />
                      </div>
                    ) : searchResults.length > 0 ? (
                      <ScrollArea className="h-[600px] pr-4">
                        <div className="space-y-4">
                          {searchResults.map((verse, index) => (
                            <div
                              key={`${verse.book_id}-${verse.chapter}-${verse.verse}-${index}`}
                              className="group flex gap-4 p-4 rounded-lg hover:bg-amber-50 transition-colors border border-gray-100"
                            >
                              <div className="min-w-[6rem]">
                                <span className="text-amber-600 font-bold text-sm">
                                  {verse.book_name} {verse.chapter}:{verse.verse}
                                </span>
                              </div>
                              <p className="text-gray-800 leading-relaxed flex-1">
                                {verse.text}
                              </p>
                              <button
                                onClick={() => copyVerse(verse)}
                                className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-amber-200 rounded"
                                title="Copy verse"
                              >
                                {copiedVerse === verse.verse ? (
                                  <Check className="w-4 h-4 text-green-600" />
                                ) : (
                                  <Copy className="w-4 h-4 text-gray-400" />
                                )}
                              </button>
                            </div>
                          ))}
                        </div>
                      </ScrollArea>
                    ) : (
                      <div className="text-center py-12 text-gray-500">
                        {searchQuery ? 'No results found. Try a different search.' : 'Enter a search query to find verses'}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}
