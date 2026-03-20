import { useState, useEffect } from 'react';
import { Info, Church, Clock, MapPin, Users, Heart, Sparkles, Play, ExternalLink, Image as ImageIcon } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { getGeneralContent, onStorageChange } from '@/lib/storage';
import type { GeneralContent, MediaItem } from '@/types';

export default function General() {
  const [contents, setContents] = useState<GeneralContent[]>([]);
  const [activeTab, setActiveTab] = useState('about');

  useEffect(() => {
    const loadContents = () => {
      const allContents = getGeneralContent();
      setContents(allContents);
    };

    loadContents();

    // Listen for storage changes
    const unsubscribe = onStorageChange((key) => {
      if (key.includes('general_content')) {
        loadContents();
      }
    });

    return unsubscribe;
  }, []);

  const getContent = (section: string) => {
    return contents.find(c => c.section === section);
  };

  const renderMediaItem = (media: MediaItem) => {
    switch (media.type) {
      case 'image':
        return (
          <div key={media.id} className="rounded-lg overflow-hidden shadow-md">
            <img 
              src={media.url} 
              alt={media.title}
              className="w-full h-48 object-cover"
            />
            {media.description && (
              <div className="p-3 bg-gray-50">
                <p className="text-sm text-gray-600">{media.description}</p>
              </div>
            )}
          </div>
        );
      case 'video':
        return (
          <div key={media.id} className="rounded-lg overflow-hidden shadow-md bg-gray-900">
            <div className="aspect-video flex items-center justify-center">
              {media.thumbnailUrl ? (
                <img 
                  src={media.thumbnailUrl} 
                  alt={media.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center text-white">
                  <Play className="w-12 h-12 mb-2" />
                  <span className="text-sm">Video</span>
                </div>
              )}
            </div>
            <div className="p-3">
              <p className="font-medium text-white">{media.title}</p>
              {media.description && (
                <p className="text-sm text-gray-400 mt-1">{media.description}</p>
              )}
            </div>
          </div>
        );
      case 'link':
        return (
          <a 
            key={media.id}
            href={media.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block p-4 rounded-lg border border-gray-200 hover:border-purple-300 hover:bg-purple-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <ExternalLink className="w-5 h-5 text-purple-600" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-900">{media.title}</p>
                {media.description && (
                  <p className="text-sm text-gray-500">{media.description}</p>
                )}
              </div>
            </div>
          </a>
        );
      default:
        return null;
    }
  };

  const renderContentSection = (section: string) => {
    const content = getContent(section);
    
    if (!content) {
      return (
        <div className="text-center py-12">
          <Info className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">Content will be added soon.</p>
        </div>
      );
    }

    return (
      <div className="space-y-8">
        {/* Main Content */}
        <div className="prose prose-purple max-w-none">
          {content.content.split('\n\n').map((paragraph, index) => {
            // Check if it's a heading (starts with **)
            if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
              return (
                <h3 key={index} className="text-xl font-bold text-gray-900 mt-6 mb-3">
                  {paragraph.replace(/\*\*/g, '')}
                </h3>
              );
            }
            // Check if it's a list item
            if (paragraph.startsWith('- ')) {
              return (
                <ul key={index} className="list-disc list-inside space-y-1 mb-4">
                  {paragraph.split('\n').map((item, i) => (
                    <li key={i} className="text-gray-700">{item.replace('- ', '')}</li>
                  ))}
                </ul>
              );
            }
            return (
              <p key={index} className="text-gray-700 leading-relaxed mb-4">
                {paragraph}
              </p>
            );
          })}
        </div>

        {/* Media */}
        {content.media.length > 0 && (
          <div>
            <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <ImageIcon className="w-5 h-5 text-purple-600" />
              Media & Resources
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {content.media.map(renderMediaItem)}
            </div>
          </div>
        )}

        {/* Last Updated */}
        <p className="text-xs text-gray-400">
          Last updated: {new Date(content.lastUpdated).toLocaleDateString()}
        </p>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-gray-100 text-gray-800 px-4 py-2 rounded-full mb-4">
            <Info className="w-5 h-5" />
            <span className="font-medium">Get to Know Us</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">About Our Church</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Learn more about RCCG Tabernacle of Praise, our mission, services, and how to connect with us
          </p>
        </div>

        {/* Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="max-w-4xl mx-auto">
          <TabsList className="w-full justify-center mb-8 flex-wrap h-auto gap-2">
            <TabsTrigger value="about" className="flex items-center gap-2">
              <Church className="w-4 h-4" />
              About Us
            </TabsTrigger>
            <TabsTrigger value="services" className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Services
            </TabsTrigger>
            <TabsTrigger value="contact" className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              Contact
            </TabsTrigger>
            <TabsTrigger value="ministries" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              Ministries
            </TabsTrigger>
          </TabsList>

          <TabsContent value="about">
            <Card className="border-0 shadow-xl">
              <div className="h-2 bg-gradient-to-r from-amber-500 to-amber-700" />
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Church className="w-6 h-6 text-amber-600" />
                  About RCCG Tabernacle of Praise
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[500px]">
                  <div className="p-2">
                    {renderContentSection('about')}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="services">
            <Card className="border-0 shadow-xl">
              <div className="h-2 bg-gradient-to-r from-blue-500 to-blue-700" />
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-6 h-6 text-blue-600" />
                  Service Times
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[500px]">
                  <div className="p-2">
                    {renderContentSection('services')}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="contact">
            <Card className="border-0 shadow-xl">
              <div className="h-2 bg-gradient-to-r from-green-500 to-green-700" />
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-6 h-6 text-green-600" />
                  Contact Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[500px]">
                  <div className="p-2">
                    {renderContentSection('contact')}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="ministries">
            <Card className="border-0 shadow-xl">
              <div className="h-2 bg-gradient-to-r from-purple-500 to-purple-700" />
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-6 h-6 text-purple-600" />
                  Our Ministries
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[500px]">
                  <div className="p-2">
                    {renderContentSection('ministries')}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Quick Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 max-w-4xl mx-auto">
          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-6 h-6 text-amber-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Our Mission</h3>
              <p className="text-sm text-gray-600">
                To make heaven and to take as many people with us.
              </p>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Our Vision</h3>
              <p className="text-sm text-gray-600">
                To preach the gospel of Jesus Christ to all nations.
              </p>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Our Community</h3>
              <p className="text-sm text-gray-600">
                A family of believers growing together in faith and love.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
