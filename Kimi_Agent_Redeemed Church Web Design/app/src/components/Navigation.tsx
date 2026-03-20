import { useState } from 'react';
import { 
  BookOpen, 
  Sun, 
  GraduationCap, 
  Bell, 
  Info, 
  Shield, 
  Menu, 
  Home,
  Church
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import type { Page } from '@/types';

interface NavigationProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  isAdmin: boolean;
}

const navItems: { page: Page; label: string; icon: React.ElementType }[] = [
  { page: 'home', label: 'Home', icon: Home },
  { page: 'bible', label: 'Bible', icon: BookOpen },
  { page: 'open-heavens', label: 'Open Heavens', icon: Sun },
  { page: 'sunday-school', label: 'Sunday School', icon: GraduationCap },
  { page: 'announcements', label: 'Announcements', icon: Bell },
  { page: 'general', label: 'About Us', icon: Info },
];

export default function Navigation({ currentPage, onNavigate, isAdmin }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavigate = (page: Page) => {
    onNavigate(page);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-amber-200 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <button 
            onClick={() => handleNavigate('home')}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-amber-700 rounded-full flex items-center justify-center">
              <Church className="w-5 h-5 text-white" />
            </div>
            <div className="hidden sm:block text-left">
              <h1 className="text-sm font-bold text-amber-900 leading-tight">RCCG</h1>
              <p className="text-xs text-amber-700">Tabernacle of Praise</p>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.page;
              return (
                <button
                  key={item.page}
                  onClick={() => handleNavigate(item.page)}
                  className={`
                    flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all
                    ${isActive 
                      ? 'bg-amber-100 text-amber-900' 
                      : 'text-gray-600 hover:bg-amber-50 hover:text-amber-800'
                    }
                  `}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </button>
              );
            })}
            <button
              onClick={() => handleNavigate('admin')}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ml-2
                ${currentPage === 'admin'
                  ? 'bg-amber-600 text-white' 
                  : isAdmin
                    ? 'bg-green-100 text-green-800 hover:bg-green-200'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }
              `}
            >
              <Shield className="w-4 h-4" />
              {isAdmin ? 'Admin' : 'Login'}
            </button>
          </nav>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon" className="text-amber-900">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px] bg-white">
              <div className="flex flex-col gap-4 mt-8">
                <div className="flex items-center gap-3 px-4 pb-4 border-b border-amber-200">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-700 rounded-full flex items-center justify-center">
                    <Church className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="font-bold text-amber-900">RCCG</h2>
                    <p className="text-sm text-amber-700">Tabernacle of Praise</p>
                  </div>
                </div>
                
                <nav className="flex flex-col gap-2">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = currentPage === item.page;
                    return (
                      <button
                        key={item.page}
                        onClick={() => handleNavigate(item.page)}
                        className={`
                          flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all
                          ${isActive 
                            ? 'bg-amber-100 text-amber-900 font-medium' 
                            : 'text-gray-600 hover:bg-amber-50 hover:text-amber-800'
                          }
                        `}
                      >
                        <Icon className="w-5 h-5" />
                        {item.label}
                      </button>
                    );
                  })}
                  <button
                    onClick={() => handleNavigate('admin')}
                    className={`
                      flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all mt-2
                      ${currentPage === 'admin'
                        ? 'bg-amber-600 text-white font-medium' 
                        : isAdmin
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-600'
                      }
                    `}
                  >
                    <Shield className="w-5 h-5" />
                    {isAdmin ? 'Admin Panel' : 'Admin Login'}
                  </button>
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
