import { useState, useEffect } from 'react';
import { Bell, Calendar, AlertCircle, Info, CheckCircle, ExternalLink } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { getAnnouncements, onStorageChange } from '@/lib/storage';
import type { Announcement } from '@/types';

export default function Announcements() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<Announcement | null>(null);

  useEffect(() => {
    const loadAnnouncements = () => {
      const allAnnouncements = getAnnouncements();
      setAnnouncements(allAnnouncements);
      
      // Select the first high priority announcement by default
      const highPriority = allAnnouncements.find(a => a.priority === 'high');
      if (highPriority) {
        setSelectedAnnouncement(highPriority);
      } else if (allAnnouncements.length > 0) {
        setSelectedAnnouncement(allAnnouncements[0]);
      }
    };

    loadAnnouncements();

    // Listen for storage changes
    const unsubscribe = onStorageChange((key) => {
      if (key.includes('announcements')) {
        loadAnnouncements();
      }
    });

    return unsubscribe;
  }, []);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-500 text-white';
      case 'medium':
        return 'bg-amber-500 text-white';
      case 'low':
        return 'bg-blue-500 text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high':
        return <AlertCircle className="w-4 h-4" />;
      case 'medium':
        return <Info className="w-4 h-4" />;
      case 'low':
        return <CheckCircle className="w-4 h-4" />;
      default:
        return <Info className="w-4 h-4" />;
    }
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
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-800 px-4 py-2 rounded-full mb-4">
            <Bell className="w-5 h-5" />
            <span className="font-medium">Stay Informed</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Announcements</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Stay updated with the latest news, events, and important information from our church
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Sidebar - Announcement List */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Calendar className="w-5 h-5 text-purple-600" />
                  Recent Announcements
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <ScrollArea className="h-[500px]">
                  <div className="space-y-2 p-4">
                    {announcements.length === 0 ? (
                      <div className="text-center py-8 text-gray-500">
                        <Bell className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                        <p>No announcements yet</p>
                      </div>
                    ) : (
                      announcements.map((announcement) => (
                        <button
                          key={announcement.id}
                          onClick={() => setSelectedAnnouncement(announcement)}
                          className={`
                            w-full text-left p-4 rounded-lg transition-all
                            ${selectedAnnouncement?.id === announcement.id
                              ? 'bg-purple-100 border-purple-300 border'
                              : 'hover:bg-gray-50 border border-transparent'
                            }
                          `}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <Badge className={`${getPriorityColor(announcement.priority)} text-xs`}>
                                  {getPriorityIcon(announcement.priority)}
                                  <span className="ml-1 capitalize">{announcement.priority}</span>
                                </Badge>
                              </div>
                              <h4 className="font-medium text-gray-900 line-clamp-2">
                                {announcement.title}
                              </h4>
                              <p className="text-xs text-gray-500 mt-1">
                                {formatDate(announcement.date)}
                              </p>
                            </div>
                          </div>
                        </button>
                      ))
                    )}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            {selectedAnnouncement ? (
              <Card className="border-0 shadow-xl">
                {/* Header */}
                <div className={`h-2 ${getPriorityColor(selectedAnnouncement.priority).replace('text-white', '')}`} />
                <CardHeader className="border-b border-gray-100">
                  <div className="flex items-start justify-between flex-wrap gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-3">
                        <Badge className={getPriorityColor(selectedAnnouncement.priority)}>
                          {getPriorityIcon(selectedAnnouncement.priority)}
                          <span className="ml-1 capitalize">{selectedAnnouncement.priority} Priority</span>
                        </Badge>
                        <span className="text-sm text-gray-500 flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {formatDate(selectedAnnouncement.date)}
                        </span>
                      </div>
                      <CardTitle className="text-2xl md:text-3xl text-gray-900">
                        {selectedAnnouncement.title}
                      </CardTitle>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="p-6 md:p-8">
                  <ScrollArea className="h-[500px]">
                    <div className="space-y-6">
                      {/* Image if available */}
                      {selectedAnnouncement.imageUrl && (
                        <div className="rounded-lg overflow-hidden">
                          <img 
                            src={selectedAnnouncement.imageUrl} 
                            alt={selectedAnnouncement.title}
                            className="w-full h-auto object-cover"
                          />
                        </div>
                      )}

                      {/* Content */}
                      <div className="prose prose-purple max-w-none">
                        {selectedAnnouncement.content.split('\n\n').map((paragraph, index) => (
                          <p key={index} className="text-gray-700 leading-relaxed mb-4">
                            {paragraph}
                          </p>
                        ))}
                      </div>

                      {/* Link if available */}
                      {selectedAnnouncement.link && (
                        <div className="pt-4 border-t border-gray-100">
                          <a 
                            href={selectedAnnouncement.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-purple-600 hover:text-purple-800 font-medium"
                          >
                            <ExternalLink className="w-5 h-5" />
                            Learn More
                          </a>
                        </div>
                      )}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>
            ) : (
              <Card className="border-0 shadow-xl">
                <CardContent className="p-12 text-center">
                  <Bell className="w-16 h-16 text-purple-300 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">No Announcements</h3>
                  <p className="text-gray-500">
                    Check back later for updates and announcements.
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
