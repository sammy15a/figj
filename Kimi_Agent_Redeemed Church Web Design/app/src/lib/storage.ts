import type { OpenHeavensEntry, SundaySchoolLesson, Announcement, GeneralContent, AdminUser } from '@/types';

// Storage keys
const STORAGE_KEYS = {
  OPEN_HEAVENS: 'rccg_open_heavens',
  SUNDAY_SCHOOL: 'rccg_sunday_school',
  ANNOUNCEMENTS: 'rccg_announcements',
  GENERAL_CONTENT: 'rccg_general_content',
  ADMIN: 'rccg_admin',
};

// Default admin credentials
const DEFAULT_ADMIN: AdminUser = {
  username: 'admin',
  password: 'rccg2024',
  isLoggedIn: false,
};

// Initialize storage with default data
export function initializeStorage(): void {
  if (!localStorage.getItem(STORAGE_KEYS.ADMIN)) {
    localStorage.setItem(STORAGE_KEYS.ADMIN, JSON.stringify(DEFAULT_ADMIN));
  }
  
  if (!localStorage.getItem(STORAGE_KEYS.OPEN_HEAVENS)) {
    localStorage.setItem(STORAGE_KEYS.OPEN_HEAVENS, JSON.stringify(getDefaultOpenHeavens()));
  }
  
  if (!localStorage.getItem(STORAGE_KEYS.SUNDAY_SCHOOL)) {
    localStorage.setItem(STORAGE_KEYS.SUNDAY_SCHOOL, JSON.stringify(getDefaultSundaySchool()));
  }
  
  if (!localStorage.getItem(STORAGE_KEYS.ANNOUNCEMENTS)) {
    localStorage.setItem(STORAGE_KEYS.ANNOUNCEMENTS, JSON.stringify(getDefaultAnnouncements()));
  }
  
  if (!localStorage.getItem(STORAGE_KEYS.GENERAL_CONTENT)) {
    localStorage.setItem(STORAGE_KEYS.GENERAL_CONTENT, JSON.stringify(getDefaultGeneralContent()));
  }
}

// Open Heavens Storage
export function getOpenHeavens(): OpenHeavensEntry[] {
  const data = localStorage.getItem(STORAGE_KEYS.OPEN_HEAVENS);
  return data ? JSON.parse(data) : [];
}

export function getTodaysOpenHeaven(): OpenHeavensEntry | undefined {
  const entries = getOpenHeavens();
  const today = new Date().toISOString().split('T')[0];
  return entries.find(entry => entry.date === today);
}

export function saveOpenHeavens(entries: OpenHeavensEntry[]): void {
  localStorage.setItem(STORAGE_KEYS.OPEN_HEAVENS, JSON.stringify(entries));
}

export function addOpenHeavens(entry: OpenHeavensEntry): void {
  const entries = getOpenHeavens();
  const existingIndex = entries.findIndex(e => e.date === entry.date);
  if (existingIndex >= 0) {
    entries[existingIndex] = entry;
  } else {
    entries.push(entry);
  }
  saveOpenHeavens(entries);
}

// Sunday School Storage
export function getSundaySchoolLessons(): SundaySchoolLesson[] {
  const data = localStorage.getItem(STORAGE_KEYS.SUNDAY_SCHOOL);
  return data ? JSON.parse(data) : [];
}

export function getCurrentSundaySchool(): SundaySchoolLesson | undefined {
  const lessons = getSundaySchoolLessons();
  const today = new Date();
  // Find lesson for current week
  return lessons.find(lesson => {
    const lessonDate = new Date(lesson.date);
    const diffTime = Math.abs(today.getTime() - lessonDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 7;
  }) || lessons[lessons.length - 1];
}

export function saveSundaySchoolLessons(lessons: SundaySchoolLesson[]): void {
  localStorage.setItem(STORAGE_KEYS.SUNDAY_SCHOOL, JSON.stringify(lessons));
}

export function addSundaySchoolLesson(lesson: SundaySchoolLesson): void {
  const lessons = getSundaySchoolLessons();
  const existingIndex = lessons.findIndex(l => l.id === lesson.id);
  if (existingIndex >= 0) {
    lessons[existingIndex] = lesson;
  } else {
    lessons.push(lesson);
  }
  saveSundaySchoolLessons(lessons);
}

// Announcements Storage
export function getAnnouncements(): Announcement[] {
  const data = localStorage.getItem(STORAGE_KEYS.ANNOUNCEMENTS);
  return data ? JSON.parse(data) : [];
}

export function saveAnnouncements(announcements: Announcement[]): void {
  localStorage.setItem(STORAGE_KEYS.ANNOUNCEMENTS, JSON.stringify(announcements));
}

export function addAnnouncement(announcement: Announcement): void {
  const announcements = getAnnouncements();
  announcements.unshift(announcement);
  saveAnnouncements(announcements);
}

export function deleteAnnouncement(id: string): void {
  const announcements = getAnnouncements().filter(a => a.id !== id);
  saveAnnouncements(announcements);
}

// General Content Storage
export function getGeneralContent(): GeneralContent[] {
  const data = localStorage.getItem(STORAGE_KEYS.GENERAL_CONTENT);
  return data ? JSON.parse(data) : [];
}

export function saveGeneralContent(content: GeneralContent[]): void {
  localStorage.setItem(STORAGE_KEYS.GENERAL_CONTENT, JSON.stringify(content));
}

export function updateGeneralContent(content: GeneralContent): void {
  const contents = getGeneralContent();
  const existingIndex = contents.findIndex(c => c.section === content.section);
  if (existingIndex >= 0) {
    contents[existingIndex] = content;
  } else {
    contents.push(content);
  }
  saveGeneralContent(contents);
}

// Admin Storage
export function getAdmin(): AdminUser {
  const data = localStorage.getItem(STORAGE_KEYS.ADMIN);
  return data ? JSON.parse(data) : DEFAULT_ADMIN;
}

export function loginAdmin(username: string, password: string): boolean {
  const admin = getAdmin();
  if (admin.username === username && admin.password === password) {
    admin.isLoggedIn = true;
    localStorage.setItem(STORAGE_KEYS.ADMIN, JSON.stringify(admin));
    return true;
  }
  return false;
}

export function logoutAdmin(): void {
  const admin = getAdmin();
  admin.isLoggedIn = false;
  localStorage.setItem(STORAGE_KEYS.ADMIN, JSON.stringify(admin));
}

export function isAdminLoggedIn(): boolean {
  return getAdmin().isLoggedIn;
}

export function updateAdminCredentials(username: string, password: string): void {
  const admin = getAdmin();
  admin.username = username;
  admin.password = password;
  localStorage.setItem(STORAGE_KEYS.ADMIN, JSON.stringify(admin));
}

// Default data generators
function getDefaultOpenHeavens(): OpenHeavensEntry[] {
  const today = new Date();
  const dateStr = today.toISOString().split('T')[0];
  
  return [
    {
      id: '1',
      date: dateStr,
      topic: 'Remember Your Creator',
      memoryVerse: 'Remember now thy Creator in the days of thy youth, while the evil days come not, nor the years draw nigh, when thou shalt say, I have no pleasure in them;',
      memoryVerseRef: 'Ecclesiastes 12:1',
      bibleReading: 'Mark 11:12-20',
      bibleText: `12 And on the morrow, when they were come from Bethany, he was hungry:
13 And seeing a fig tree afar off having leaves, he came, if haply he might find any thing thereon: and when he came to it, he found nothing but leaves; for the time of figs was not yet.
14 And Jesus answered and said unto it, No man eat fruit of thee hereafter for ever. And his disciples heard it.
15 And they come to Jerusalem: and Jesus went into the temple, and began to cast out them that sold and bought in the temple, and overthrew the tables of the moneychangers, and the seats of them that sold doves;
16 And would not suffer that any man should carry any vessel through the temple.
17 And he taught, saying unto them, Is it not written, My house shall be called of all nations the house of prayer? but ye have made it a den of thieves.
18 And the scribes and chief priests heard it, and sought how they might destroy him: for they feared him, because all the people was astonished at his doctrine.
19 And when even was come, he went out of the city.
20 And in the morning, as they passed by, they saw the fig tree dried up from the roots.`,
      message: `The topic today reminds us of the importance of remembering our Creator while we are still young and vibrant. Many people wait until they are old and frail before they think about their relationship with God. By then, they may not have the strength or opportunity to serve Him as they should.

Jesus demonstrated righteous anger when He cleansed the temple. This shows us that there is a place for holy indignation when God's house is desecrated. We must be zealous for the things of God and not allow His house to become a place of merchandise rather than prayer.

The fig tree that Jesus cursed represents fruitlessness. God expects us to bear fruit in every season of our lives. We should not be like the fig tree that had leaves but no fruit. Our lives should produce the fruits of righteousness, holiness, and service to God.`,
      prayerPoints: [
        'Father, help me to remember You in the days of my youth',
        'Lord, make me fruitful in every season of my life',
        'Father, give me zeal for Your house and Your things',
        'Lord, help me to prioritize my relationship with You above all else'
      ]
    }
  ];
}

function getDefaultSundaySchool(): SundaySchoolLesson[] {
  const today = new Date();
  const dateStr = today.toISOString().split('T')[0];
  
  return [
    {
      id: '1',
      date: dateStr,
      lessonNumber: 26,
      topic: 'Interactive Session and Quarterly Review',
      memoryVerse: 'Study to shew thyself approved unto God, a workman that needeth not to be ashamed, rightly dividing the word of truth.',
      memoryVerseRef: '2 Timothy 2:15',
      bibleReading: 'Psalm 119:9-16',
      introduction: 'This is the final lesson of the quarter where we review all the lessons taught and prepare for the quarterly examination. It is important to revise all previous lessons to ensure understanding and retention.',
      lessonOutline: [
        'Review of Lessons 13-25',
        'Key themes and principles learned',
        'Application of lessons to daily life',
        'Preparation for quarterly review',
        'Interactive discussion and questions'
      ],
      questions: [
        { question: 'What are the main themes covered this quarter?', answer: 'Various biblical principles for Christian living' },
        { question: 'How can we apply these lessons in our daily lives?', answer: 'By practicing what we have learned and sharing with others' }
      ]
    }
  ];
}

function getDefaultAnnouncements(): Announcement[] {
  return [
    {
      id: '1',
      title: 'Welcome to RCCG Tabernacle of Praise',
      content: 'We welcome all worshippers to our church. Join us every Sunday for a powerful time of worship and the Word.',
      date: new Date().toISOString().split('T')[0],
      priority: 'high'
    },
    {
      id: '2',
      title: 'Sunday Service Time',
      content: 'Our Sunday service begins at 9:00 AM. Please come early for fellowship and preparation.',
      date: new Date().toISOString().split('T')[0],
      priority: 'medium'
    },
    {
      id: '3',
      title: 'Bible Study & Prayer Meeting',
      content: 'Join us every Wednesday at 6:00 PM for Bible Study and Prayer Meeting.',
      date: new Date().toISOString().split('T')[0],
      priority: 'medium'
    }
  ];
}

function getDefaultGeneralContent(): GeneralContent[] {
  return [
    {
      id: '1',
      section: 'about',
      title: 'About RCCG Tabernacle of Praise',
      content: `The Redeemed Christian Church of God (RCCG) Tabernacle of Praise is a vibrant congregation committed to spreading the Gospel of Jesus Christ and making disciples of all nations.

Our mission is to:
- Preach the Gospel to all people
- Make disciples of Jesus Christ
- Plant churches worldwide
- Demonstrate the power of God through miracles and healings

We believe in:
- The Trinity: Father, Son, and Holy Spirit
- The Bible as the inspired Word of God
- Salvation through faith in Jesus Christ
- The baptism of the Holy Spirit
- The second coming of Jesus Christ

Join us and experience the joy of worshipping God in spirit and in truth.`,
      media: [],
      lastUpdated: new Date().toISOString()
    },
    {
      id: '2',
      section: 'services',
      title: 'Our Services',
      content: `**Sunday Services:**
- Sunday School: 8:00 AM - 9:00 AM
- Main Service: 9:00 AM - 12:00 PM

**Weekly Programs:**
- Monday: Digging Deep (Bible Study) - 6:00 PM
- Wednesday: Prayer Meeting - 6:00 PM
- Friday: Faith Clinic - 6:00 PM

**Special Programs:**
- Holy Ghost Service: First Friday of every month
- Thanksgiving Service: Last Sunday of every month
- Workers' Meeting: Last Saturday of every month`,
      media: [],
      lastUpdated: new Date().toISOString()
    },
    {
      id: '3',
      section: 'contact',
      title: 'Contact Us',
      content: `**Address:** [Your Church Address]

**Phone:** [Your Church Phone Number]

**Email:** [Your Church Email]

**Social Media:**
- Facebook: RCCG Tabernacle of Praise
- Instagram: @rccgtabernacle
- YouTube: RCCG Tabernacle of Praise

We would love to hear from you. Reach out to us for prayers, counseling, or any inquiries.`,
      media: [],
      lastUpdated: new Date().toISOString()
    }
  ];
}

// Listen for storage changes (for multi-tab sync)
export function onStorageChange(callback: (key: string, value: unknown) => void): () => void {
  const handler = (e: StorageEvent) => {
    if (e.key && e.newValue) {
      callback(e.key, JSON.parse(e.newValue));
    }
  };
  window.addEventListener('storage', handler);
  return () => window.removeEventListener('storage', handler);
}
