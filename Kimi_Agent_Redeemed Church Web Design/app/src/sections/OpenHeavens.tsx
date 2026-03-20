import { useState, useEffect } from 'react';
import { Sun, Calendar, BookOpen, Heart, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { getOpenHeavens, getTodaysOpenHeaven, onStorageChange } from '@/lib/storage';
import type { OpenHeavensEntry } from '@/types';

export default function OpenHeavens() {
  const [entries, setEntries] = useState<OpenHeavensEntry[]>([]);
  const [selectedEntry, setSelectedEntry] = useState<OpenHeavensEntry | null>(null);

  useEffect(() => {
    const loadEntries = () => {
      const allEntries = getOpenHeavens();
      setEntries(allEntries);
      
      // Select today's entry by default, or the most recent one
      const today = getTodaysOpenHeaven();
      if (today) {
        setSelectedEntry(today);
      } else if (allEntries.length > 0) {
        // Sort by date and get the most recent
        const sorted = [...allEntries].sort((a, b) => 
          new Date(b.date).getTime() - new Date(a.date).getTime()
        );
        setSelectedEntry(sorted[0]);
      }
    };

    loadEntries();

    // Listen for storage changes
    const unsubscribe = onStorageChange((key) => {
      if (key.includes('open_heavens')) {
        loadEntries();
      }
    });

    return unsubscribe;
  }, []);

  const navigateDay = (direction: 'prev' | 'next') => {
    if (!selectedEntry) return;
    
    const sortedEntries = [...entries].sort((a, b) => 
      new Date(a.date).getTime() - new Date(b.date).getTime()
    );
    
    const currentIndex = sortedEntries.findIndex(e => e.id === selectedEntry.id);
    
    if (direction === 'prev' && currentIndex > 0) {
      setSelectedEntry(sortedEntries[currentIndex - 1]);
    } else if (direction === 'next' && currentIndex < sortedEntries.length - 1) {
      setSelectedEntry(sortedEntries[currentIndex + 1]);
    }
  };

  const isToday = (dateStr: string) => {
    return dateStr === new Date().toISOString().split('T')[0];
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-amber-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-800 px-4 py-2 rounded-full mb-4">
            <Sun className="w-5 h-5" />
            <span className="font-medium">Daily Devotional</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Open Heavens</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Daily devotional guide by Pastor E.A. Adeboye, General Overseer of the Redeemed Christian Church of God
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar - Entry List */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Calendar className="w-5 h-5 text-amber-600" />
                  Devotional Calendar
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <ScrollArea className="h-[500px]">
                  <div className="space-y-1 p-4">
                    {[...entries]
                      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                      .map((entry) => (
                        <button
                          key={entry.id}
                          onClick={() => setSelectedEntry(entry)}
                          className={`
                            w-full text-left p-3 rounded-lg transition-all
                            ${selectedEntry?.id === entry.id
                              ? 'bg-amber-100 border-amber-300 border'
                              : 'hover:bg-gray-50 border border-transparent'
                            }
                          `}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-gray-900 line-clamp-1">
                              {entry.topic}
                            </span>
                            {isToday(entry.date) && (
                              <Badge className="bg-amber-500 text-white text-xs">Today</Badge>
                            )}
                          </div>
                          <p className="text-xs text-gray-500 mt-1">
                            {formatDate(entry.date)}
                          </p>
                        </button>
                      ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {selectedEntry ? (
              <Card className="border-0 shadow-xl">
                {/* Entry Header */}
                <div className="h-2 bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700" />
                <CardHeader className="border-b border-gray-100">
                  <div className="flex items-center justify-between flex-wrap gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Calendar className="w-4 h-4 text-gray-500" />
                        <span className="text-sm text-gray-500">
                          {formatDate(selectedEntry.date)}
                        </span>
                        {isToday(selectedEntry.date) && (
                          <Badge className="bg-amber-500 text-white">
                            <Sparkles className="w-3 h-3 mr-1" />
                            Today
                          </Badge>
                        )}
                      </div>
                      <CardTitle className="text-2xl md:text-3xl text-amber-900">
                        {selectedEntry.topic}
                      </CardTitle>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => navigateDay('prev')}
                      >
                        <ChevronLeft className="w-4 h-4 mr-1" />
                        Previous
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => navigateDay('next')}
                      >
                        Next
                        <ChevronRight className="w-4 h-4 ml-1" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="p-6 md:p-8">
                  <ScrollArea className="h-[600px] pr-4">
                    <div className="space-y-8">
                      {/* Memory Verse */}
                      <section>
                        <div className="flex items-center gap-2 mb-4">
                          <Heart className="w-5 h-5 text-red-500" />
                          <h3 className="text-lg font-bold text-gray-900">Memory Verse</h3>
                        </div>
                        <div className="bg-gradient-to-r from-amber-50 to-amber-100/50 border-l-4 border-amber-500 p-6 rounded-r-lg">
                          <p className="text-gray-800 text-lg italic leading-relaxed">
                            &quot;{selectedEntry.memoryVerse}&quot;
                          </p>
                          <p className="text-amber-700 font-semibold mt-3">
                            — {selectedEntry.memoryVerseRef}
                          </p>
                        </div>
                      </section>

                      {/* Bible Reading */}
                      <section>
                        <div className="flex items-center gap-2 mb-4">
                          <BookOpen className="w-5 h-5 text-blue-600" />
                          <h3 className="text-lg font-bold text-gray-900">Bible Reading</h3>
                        </div>
                        <div className="bg-blue-50 p-4 rounded-lg mb-4">
                          <p className="text-blue-900 font-medium">
                            {selectedEntry.bibleReading}
                          </p>
                        </div>
                        <div className="bg-gray-50 p-6 rounded-lg">
                          <pre className="text-gray-700 whitespace-pre-wrap font-sans leading-relaxed">
                            {selectedEntry.bibleText}
                          </pre>
                        </div>
                      </section>

                      {/* Message */}
                      <section>
                        <div className="flex items-center gap-2 mb-4">
                          <Sun className="w-5 h-5 text-amber-600" />
                          <h3 className="text-lg font-bold text-gray-900">The Message</h3>
                        </div>
                        <div className="prose prose-amber max-w-none">
                          {selectedEntry.message.split('\n\n').map((paragraph, index) => (
                            <p key={index} className="text-gray-700 leading-relaxed mb-4">
                              {paragraph}
                            </p>
                          ))}
                        </div>
                      </section>

                      {/* Prayer Points */}
                      <section>
                        <div className="flex items-center gap-2 mb-4">
                          <Heart className="w-5 h-5 text-purple-600" />
                          <h3 className="text-lg font-bold text-gray-900">Prayer Points</h3>
                        </div>
                        <div className="bg-purple-50 p-6 rounded-lg">
                          <ul className="space-y-3">
                            {selectedEntry.prayerPoints.map((point, index) => (
                              <li key={index} className="flex items-start gap-3">
                                <span className="w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0 mt-0.5">
                                  {index + 1}
                                </span>
                                <span className="text-gray-700">{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </section>

                      {/* Hymn (if available) */}
                      {selectedEntry.hymn && (
                        <section>
                          <div className="flex items-center gap-2 mb-4">
                            <Sparkles className="w-5 h-5 text-green-600" />
                            <h3 className="text-lg font-bold text-gray-900">Hymn</h3>
                          </div>
                          <div className="bg-green-50 p-6 rounded-lg">
                            <pre className="text-gray-700 whitespace-pre-wrap font-sans">
                              {selectedEntry.hymn}
                            </pre>
                          </div>
                        </section>
                      )}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>
            ) : (
              <Card className="border-0 shadow-xl">
                <CardContent className="p-12 text-center">
                  <Sun className="w-16 h-16 text-amber-300 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">No Devotional Available</h3>
                  <p className="text-gray-500">
                    Check back later for today&apos;s Open Heavens devotional.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
