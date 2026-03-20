import { useEffect, useState } from 'react';
import { 
  BookOpen, 
  Sun, 
  GraduationCap, 
  Bell, 
  ArrowRight,
  Church,
  Heart,
  Users,
  Sparkles,
  MapPin
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import type { Page, OpenHeavensEntry, SundaySchoolLesson } from '@/types';
import { getTodaysOpenHeaven, getCurrentSundaySchool, onStorageChange } from '@/lib/storage';

interface HomeProps {
  onNavigate: (page: Page) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const [todaysOpenHeaven, setTodaysOpenHeaven] = useState<OpenHeavensEntry | null>(null);
  const [currentSundaySchool, setCurrentSundaySchool] = useState<SundaySchoolLesson | null>(null);

  useEffect(() => {
    setTodaysOpenHeaven(getTodaysOpenHeaven() || null);
    setCurrentSundaySchool(getCurrentSundaySchool() || null);

    // Listen for storage changes
    const unsubscribe = onStorageChange((key) => {
      if (key.includes('open_heavens')) {
        setTodaysOpenHeaven(getTodaysOpenHeaven() || null);
      }
      if (key.includes('sunday_school')) {
        setCurrentSundaySchool(getCurrentSundaySchool() || null);
      }
    });

    return unsubscribe;
  }, []);

  const features = [
    {
      icon: BookOpen,
      title: 'Read the Bible',
      description: 'Access the Holy Scriptures in multiple translations including KJV, WEB, and more.',
      page: 'bible' as Page,
      color: 'from-blue-500 to-blue-700'
    },
    {
      icon: Sun,
      title: 'Open Heavens',
      description: 'Daily devotional by Pastor E.A. Adeboye to guide your spiritual journey.',
      page: 'open-heavens' as Page,
      color: 'from-amber-500 to-amber-700'
    },
    {
      icon: GraduationCap,
      title: 'Sunday School',
      description: 'Learn God\'s Word systematically with our structured Bible lessons.',
      page: 'sunday-school' as Page,
      color: 'from-green-500 to-green-700'
    },
    {
      icon: Bell,
      title: 'Announcements',
      description: 'Stay updated with the latest news and events in our church.',
      page: 'announcements' as Page,
      color: 'from-purple-500 to-purple-700'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-amber-900 via-amber-800 to-amber-950 text-white py-20 lg:py-32 overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-amber-300/5 rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span className="text-sm text-amber-100">Welcome to Our Church</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              The Redeemed Christian<br />
              <span className="text-amber-300">Church of God</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-amber-100 mb-4 font-light">
              Tabernacle of Praise
            </p>
            
            <p className="text-amber-200/80 text-lg mb-8 max-w-2xl mx-auto">
              A place where faith comes alive, hearts are transformed, and the presence of God is felt. 
              Join us in worship and experience the joy of fellowship.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => onNavigate('bible')}
                size="lg"
                className="bg-white text-amber-900 hover:bg-amber-50 font-semibold px-8"
              >
                <BookOpen className="w-5 h-5 mr-2" />
                Read the Bible
              </Button>
              <Button 
                onClick={() => onNavigate('general')}
                size="lg"
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10 font-semibold px-8"
              >
                <Church className="w-5 h-5 mr-2" />
                About Us
              </Button>
            </div>
          </div>
        </div>

        {/* Scripture Banner */}
        <div className="absolute bottom-0 left-0 right-0 bg-black/20 backdrop-blur-sm py-4">
          <div className="container mx-auto px-4 text-center">
            <p className="text-amber-200/90 text-sm italic">
              "For where two or three are gathered together in my name, there am I in the midst of them." 
              <span className="text-amber-400 not-italic ml-2">— Matthew 18:20</span>
            </p>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Explore Our Resources</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover tools and content designed to enrich your spiritual journey and deepen your faith.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card 
                  key={feature.title}
                  className="group cursor-pointer hover:shadow-xl transition-all duration-300 border-0 shadow-lg overflow-hidden"
                  onClick={() => onNavigate(feature.page)}
                >
                  <div className={`h-2 bg-gradient-to-r ${feature.color}`} />
                  <CardContent className="p-6">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-600 text-sm mb-4">{feature.description}</p>
                    <div className="flex items-center text-amber-700 font-medium text-sm group-hover:gap-2 transition-all">
                      Explore <ArrowRight className="w-4 h-4 ml-1" />
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Today's Content Section */}
      <section className="py-16 bg-gradient-to-br from-amber-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Today\'s Spiritual Nourishment</h2>
            <p className="text-gray-600">Start your day with God\'s Word and daily devotion</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Today's Open Heavens */}
            <Card className="border-0 shadow-xl overflow-hidden">
              <div className="h-2 bg-gradient-to-r from-amber-500 to-amber-700" />
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                    <Sun className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">Today\'s Open Heavens</h3>
                    <p className="text-sm text-gray-500">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                  </div>
                </div>
                
                {todaysOpenHeaven ? (
                  <div>
                    <h4 className="text-lg font-bold text-amber-800 mb-2">{todaysOpenHeaven.topic}</h4>
                    <p className="text-sm text-gray-600 mb-4 line-clamp-3">{todaysOpenHeaven.memoryVerse}</p>
                    <p className="text-xs text-gray-500 mb-4">— {todaysOpenHeaven.memoryVerseRef}</p>
                    <Button 
                      onClick={() => onNavigate('open-heavens')}
                      variant="outline"
                      className="w-full border-amber-300 text-amber-800 hover:bg-amber-50"
                    >
                      Read Full Devotional
                    </Button>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-gray-500 mb-4">Today\'s devotional will be available soon.</p>
                    <Button 
                      onClick={() => onNavigate('open-heavens')}
                      variant="outline"
                      className="border-amber-300 text-amber-800"
                    >
                      View All Devotionals
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* This Week's Sunday School */}
            <Card className="border-0 shadow-xl overflow-hidden">
              <div className="h-2 bg-gradient-to-r from-green-500 to-green-700" />
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <GraduationCap className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">This Week\'s Lesson</h3>
                    <p className="text-sm text-gray-500">Sunday School</p>
                  </div>
                </div>
                
                {currentSundaySchool ? (
                  <div>
                    <p className="text-sm text-green-700 font-medium mb-1">Lesson {currentSundaySchool.lessonNumber}</p>
                    <h4 className="text-lg font-bold text-gray-900 mb-2">{currentSundaySchool.topic}</h4>
                    <p className="text-sm text-gray-600 mb-4 line-clamp-2">{currentSundaySchool.memoryVerse}</p>
                    <p className="text-xs text-gray-500 mb-4">— {currentSundaySchool.memoryVerseRef}</p>
                    <Button 
                      onClick={() => onNavigate('sunday-school')}
                      variant="outline"
                      className="w-full border-green-300 text-green-800 hover:bg-green-50"
                    >
                      Study This Lesson
                    </Button>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-gray-500 mb-4">Sunday School lessons will be available soon.</p>
                    <Button 
                      onClick={() => onNavigate('sunday-school')}
                      variant="outline"
                      className="border-green-300 text-green-800"
                    >
                      View All Lessons
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
              <div className="w-20 h-1 bg-gradient-to-r from-amber-500 to-amber-700 mx-auto rounded-full" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-amber-700 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Love God</h3>
                <p className="text-gray-600 text-sm">
                  We are committed to loving God with all our heart, soul, and strength.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-amber-700 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Love People</h3>
                <p className="text-gray-600 text-sm">
                  We demonstrate God\'s love through fellowship, service, and community.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-amber-700 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Make Disciples</h3>
                <p className="text-gray-600 text-sm">
                  We are called to spread the Gospel and make disciples of all nations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-amber-900 to-amber-950 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Join Us This Sunday</h2>
          <p className="text-amber-200 max-w-2xl mx-auto mb-8">
            Experience the warmth of our community and the power of God\'s Word. 
            Everyone is welcome to worship with us.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={() => onNavigate('general')}
              size="lg"
              className="bg-white text-amber-900 hover:bg-amber-50 font-semibold"
            >
              <MapPin className="w-5 h-5 mr-2" />
              Find Us
            </Button>
            <Button 
              onClick={() => onNavigate('announcements')}
              size="lg"
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10 font-semibold"
            >
              <Bell className="w-5 h-5 mr-2" />
              View Announcements
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
