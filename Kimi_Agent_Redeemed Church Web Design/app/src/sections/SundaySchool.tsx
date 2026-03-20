import { useState, useEffect } from 'react';
import { GraduationCap, BookOpen, Calendar, CheckCircle, ChevronLeft, ChevronRight, HelpCircle, ListOrdered } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { getSundaySchoolLessons, getCurrentSundaySchool, onStorageChange } from '@/lib/storage';
import type { SundaySchoolLesson } from '@/types';

export default function SundaySchool() {
  const [lessons, setLessons] = useState<SundaySchoolLesson[]>([]);
  const [selectedLesson, setSelectedLesson] = useState<SundaySchoolLesson | null>(null);
  const [showAnswers, setShowAnswers] = useState<Record<number, boolean>>({});

  useEffect(() => {
    const loadLessons = () => {
      const allLessons = getSundaySchoolLessons();
      setLessons(allLessons);
      
      // Select current lesson by default
      const current = getCurrentSundaySchool();
      if (current) {
        setSelectedLesson(current);
      } else if (allLessons.length > 0) {
        const sorted = [...allLessons].sort((a, b) => b.lessonNumber - a.lessonNumber);
        setSelectedLesson(sorted[0]);
      }
    };

    loadLessons();

    // Listen for storage changes
    const unsubscribe = onStorageChange((key) => {
      if (key.includes('sunday_school')) {
        loadLessons();
      }
    });

    return unsubscribe;
  }, []);

  const toggleAnswer = (index: number) => {
    setShowAnswers(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const navigateLesson = (direction: 'prev' | 'next') => {
    if (!selectedLesson) return;
    
    const sortedLessons = [...lessons].sort((a, b) => a.lessonNumber - b.lessonNumber);
    const currentIndex = sortedLessons.findIndex(l => l.id === selectedLesson.id);
    
    if (direction === 'prev' && currentIndex > 0) {
      setSelectedLesson(sortedLessons[currentIndex - 1]);
      setShowAnswers({});
    } else if (direction === 'next' && currentIndex < sortedLessons.length - 1) {
      setSelectedLesson(sortedLessons[currentIndex + 1]);
      setShowAnswers({});
    }
  };

  const isCurrentLesson = (dateStr: string) => {
    const lessonDate = new Date(dateStr);
    const today = new Date();
    const diffTime = Math.abs(today.getTime() - lessonDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 7;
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
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-4 py-2 rounded-full mb-4">
            <GraduationCap className="w-5 h-5" />
            <span className="font-medium">Bible Study</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Sunday School</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Systematic study of God&apos;s Word through structured lessons and interactive discussions
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar - Lesson List */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Calendar className="w-5 h-5 text-green-600" />
                  Lesson Calendar
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <ScrollArea className="h-[500px]">
                  <div className="space-y-1 p-4">
                    {[...lessons]
                      .sort((a, b) => b.lessonNumber - a.lessonNumber)
                      .map((lesson) => (
                        <button
                          key={lesson.id}
                          onClick={() => { setSelectedLesson(lesson); setShowAnswers({}); }}
                          className={`
                            w-full text-left p-3 rounded-lg transition-all
                            ${selectedLesson?.id === lesson.id
                              ? 'bg-green-100 border-green-300 border'
                              : 'hover:bg-gray-50 border border-transparent'
                            }
                          `}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-gray-900 line-clamp-1">
                              Lesson {lesson.lessonNumber}
                            </span>
                            {isCurrentLesson(lesson.date) && (
                              <Badge className="bg-green-500 text-white text-xs">This Week</Badge>
                            )}
                          </div>
                          <p className="text-xs text-gray-600 mt-1 line-clamp-1">
                            {lesson.topic}
                          </p>
                          <p className="text-xs text-gray-400 mt-1">
                            {formatDate(lesson.date)}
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
            {selectedLesson ? (
              <Card className="border-0 shadow-xl">
                {/* Lesson Header */}
                <div className="h-2 bg-gradient-to-r from-green-500 via-green-600 to-green-700" />
                <CardHeader className="border-b border-gray-100">
                  <div className="flex items-center justify-between flex-wrap gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Badge className="bg-green-600 text-white">
                          Lesson {selectedLesson.lessonNumber}
                        </Badge>
                        <span className="text-sm text-gray-500">
                          {formatDate(selectedLesson.date)}
                        </span>
                        {isCurrentLesson(selectedLesson.date) && (
                          <Badge className="bg-green-500 text-white">This Week</Badge>
                        )}
                      </div>
                      <CardTitle className="text-2xl md:text-3xl text-green-900">
                        {selectedLesson.topic}
                      </CardTitle>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => navigateLesson('prev')}
                      >
                        <ChevronLeft className="w-4 h-4 mr-1" />
                        Previous
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => navigateLesson('next')}
                      >
                        Next
                        <ChevronRight className="w-4 h-4 ml-1" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="p-0">
                  <Tabs defaultValue="lesson" className="w-full">
                    <TabsList className="w-full justify-start rounded-none border-b bg-gray-50/50 px-6 pt-4">
                      <TabsTrigger value="lesson">Lesson Content</TabsTrigger>
                      <TabsTrigger value="questions">Review Questions</TabsTrigger>
                    </TabsList>

                    <TabsContent value="lesson" className="m-0">
                      <ScrollArea className="h-[600px]">
                        <div className="p-6 md:p-8 space-y-8">
                          {/* Memory Verse */}
                          <section>
                            <div className="flex items-center gap-2 mb-4">
                              <BookOpen className="w-5 h-5 text-amber-600" />
                              <h3 className="text-lg font-bold text-gray-900">Memory Verse</h3>
                            </div>
                            <div className="bg-gradient-to-r from-amber-50 to-amber-100/50 border-l-4 border-amber-500 p-6 rounded-r-lg">
                              <p className="text-gray-800 text-lg italic leading-relaxed">
                                &quot;{selectedLesson.memoryVerse}&quot;
                              </p>
                              <p className="text-amber-700 font-semibold mt-3">
                                — {selectedLesson.memoryVerseRef}
                              </p>
                            </div>
                          </section>

                          {/* Bible Reading */}
                          <section>
                            <div className="flex items-center gap-2 mb-4">
                              <BookOpen className="w-5 h-5 text-blue-600" />
                              <h3 className="text-lg font-bold text-gray-900">Bible Reading</h3>
                            </div>
                            <div className="bg-blue-50 p-4 rounded-lg">
                              <p className="text-blue-900 font-medium">
                                {selectedLesson.bibleReading}
                              </p>
                            </div>
                          </section>

                          {/* Introduction */}
                          <section>
                            <div className="flex items-center gap-2 mb-4">
                              <GraduationCap className="w-5 h-5 text-green-600" />
                              <h3 className="text-lg font-bold text-gray-900">Introduction</h3>
                            </div>
                            <div className="prose prose-green max-w-none">
                              {selectedLesson.introduction.split('\n\n').map((paragraph, index) => (
                                <p key={index} className="text-gray-700 leading-relaxed mb-4">
                                  {paragraph}
                                </p>
                              ))}
                            </div>
                          </section>

                          {/* Lesson Outline */}
                          <section>
                            <div className="flex items-center gap-2 mb-4">
                              <ListOrdered className="w-5 h-5 text-purple-600" />
                              <h3 className="text-lg font-bold text-gray-900">Lesson Outline</h3>
                            </div>
                            <div className="bg-purple-50 p-6 rounded-lg">
                              <ul className="space-y-3">
                                {selectedLesson.lessonOutline.map((point, index) => (
                                  <li key={index} className="flex items-start gap-3">
                                    <span className="w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0">
                                      {index + 1}
                                    </span>
                                    <span className="text-gray-700">{point}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </section>
                        </div>
                      </ScrollArea>
                    </TabsContent>

                    <TabsContent value="questions" className="m-0">
                      <ScrollArea className="h-[600px]">
                        <div className="p-6 md:p-8">
                          <div className="flex items-center gap-2 mb-6">
                            <HelpCircle className="w-5 h-5 text-green-600" />
                            <h3 className="text-lg font-bold text-gray-900">Review Questions</h3>
                          </div>
                          
                          <div className="space-y-6">
                            {selectedLesson.questions.map((q, index) => (
                              <Card key={index} className="border-gray-200">
                                <CardContent className="p-6">
                                  <div className="flex items-start gap-4">
                                    <span className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0">
                                      {index + 1}
                                    </span>
                                    <div className="flex-1">
                                      <p className="text-gray-900 font-medium mb-4">
                                        {q.question}
                                      </p>
                                      <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => toggleAnswer(index)}
                                        className="mb-3"
                                      >
                                        {showAnswers[index] ? (
                                          <>
                                            <CheckCircle className="w-4 h-4 mr-2" />
                                            Hide Answer
                                          </>
                                        ) : (
                                          <>
                                            <HelpCircle className="w-4 h-4 mr-2" />
                                            Show Answer
                                          </>
                                        )}
                                      </Button>
                                      {showAnswers[index] && (
                                        <div className="bg-green-50 p-4 rounded-lg mt-3">
                                          <p className="text-gray-700">{q.answer}</p>
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                </CardContent>
                              </Card>
                            ))}
                          </div>
                        </div>
                      </ScrollArea>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            ) : (
              <Card className="border-0 shadow-xl">
                <CardContent className="p-12 text-center">
                  <GraduationCap className="w-16 h-16 text-green-300 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">No Lessons Available</h3>
                  <p className="text-gray-500">
                    Sunday School lessons will be available soon.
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
