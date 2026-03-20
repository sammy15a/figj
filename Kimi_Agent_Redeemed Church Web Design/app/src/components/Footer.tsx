import { Church, Mail, Phone, MapPin, Facebook, Instagram, Youtube } from 'lucide-react';
import type { Page } from '@/types';

interface FooterProps {
  onNavigate: (page: Page) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-amber-950 text-amber-100">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Church Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-700 rounded-full flex items-center justify-center">
                <Church className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-white">RCCG</h3>
                <p className="text-sm text-amber-300">Tabernacle of Praise</p>
              </div>
            </div>
            <p className="text-amber-200 text-sm leading-relaxed mb-4">
              A place of worship, fellowship, and spiritual growth. 
              Join us as we glorify God and spread the Gospel of Jesus Christ.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-8 h-8 bg-amber-900 rounded-full flex items-center justify-center hover:bg-amber-700 transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-amber-900 rounded-full flex items-center justify-center hover:bg-amber-700 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-amber-900 rounded-full flex items-center justify-center hover:bg-amber-700 transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => onNavigate('home')}
                  className="text-amber-200 hover:text-white transition-colors text-sm"
                >
                  Home
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('bible')}
                  className="text-amber-200 hover:text-white transition-colors text-sm"
                >
                  Read the Bible
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('open-heavens')}
                  className="text-amber-200 hover:text-white transition-colors text-sm"
                >
                  Open Heavens
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('sunday-school')}
                  className="text-amber-200 hover:text-white transition-colors text-sm"
                >
                  Sunday School
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('announcements')}
                  className="text-amber-200 hover:text-white transition-colors text-sm"
                >
                  Announcements
                </button>
              </li>
            </ul>
          </div>

          {/* Service Times */}
          <div>
            <h4 className="font-bold text-white mb-4">Service Times</h4>
            <ul className="space-y-2 text-sm">
              <li className="text-amber-200">
                <span className="text-white font-medium">Sunday:</span><br />
                Sunday School: 8:00 AM<br />
                Main Service: 9:00 AM
              </li>
              <li className="text-amber-200">
                <span className="text-white font-medium">Wednesday:</span><br />
                Prayer Meeting: 6:00 PM
              </li>
              <li className="text-amber-200">
                <span className="text-white font-medium">Friday:</span><br />
                Faith Clinic: 6:00 PM
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-white mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm">
                <MapPin className="w-4 h-4 mt-0.5 text-amber-400" />
                <span className="text-amber-200">
                  [Your Church Address]<br />
                  [City, State, Country]
                </span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Phone className="w-4 h-4 text-amber-400" />
                <span className="text-amber-200">[Your Phone Number]</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Mail className="w-4 h-4 text-amber-400" />
                <span className="text-amber-200">[Your Email Address]</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-amber-900 mt-8 pt-8 text-center">
          <p className="text-amber-400 text-sm">
            &copy; {currentYear} RCCG Tabernacle of Praise. All rights reserved.
          </p>
          <p className="text-amber-500 text-xs mt-2">
            Jesus Christ the Same Yesterday, Today and Forever.
          </p>
        </div>
      </div>
    </footer>
  );
}
