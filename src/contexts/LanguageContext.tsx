'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Locale = 'en' | 'th';

type Translations = {
  hero: {
    title: string;
    subtitle: string;
    description: string;
    tagline: string;
    cta: string;
    scroll: string;
  };
  nav: {
    home: string;
    explore: string;
    map: string;
    community: string;
    profile: string;
  };
  filters: {
    title: string;
    searchPlaceholder: string;
    region: string;
    difficulty: string;
    distance: string;
    regions: {
      Northern: string;
      Central: string;
      Southern: string;
      Eastern: string;
      Western: string;
    };
    difficulties: {
      Easy: string;
      Medium: string;
      Hard: string;
      Extreme: string;
    };
  };
  buddy: {
    title: string;
    liveFeed: string;
    activeHikers: string;
    host: string;
    full: string;
    hikers: string;
    joinRequest: string;
  };
  badges: {
    CloudHunter: string;
    SummitMaster: string;
    HighAltitude: string;
    SpeedDemon: string;
  };
  footer: {
    about: string;
    community: string;
    legal: string;
    copyright: string;
  };
  common: {
    loading: string;
    error: string;
  };
};

const en: Translations = {
  hero: {
    title: 'TrailQuest',
    subtitle: 'Thailand',
    description: 'The Ultimate Hiking Community Portal.',
    tagline: 'Discover. Connect. Conquer.',
    cta: 'Start Expedition',
    scroll: 'Scroll',
  },
  nav: {
    home: 'Home',
    explore: 'Explore',
    map: 'Map',
    community: 'Community',
    profile: 'Profile',
  },
  filters: {
    title: 'Find Your Trail',
    searchPlaceholder: 'Search trails...',
    region: 'Region',
    difficulty: 'Difficulty',
    distance: 'Distance',
    regions: {
      Northern: 'Northern',
      Central: 'Central',
      Southern: 'Southern',
      Eastern: 'Eastern',
      Western: 'Western',
    },
    difficulties: {
      Easy: 'Easy',
      Medium: 'Medium',
      Hard: 'Hard',
      Extreme: 'Extreme',
    },
  },
  buddy: {
    title: 'Buddy Pulse',
    liveFeed: 'Live Feed',
    activeHikers: 'Active Hikers',
    host: 'Host',
    full: 'FULL',
    hikers: 'Hikers',
    joinRequest: 'Join Request',
  },
  badges: {
    CloudHunter: 'Cloud Hunter',
    SummitMaster: 'Summit Master',
    HighAltitude: 'High Altitude',
    SpeedDemon: 'Speed Demon',
  },
  footer: {
    about: 'About Us',
    community: 'Community',
    legal: 'Legal',
    copyright: '© 2024 TrailQuest Thailand. All rights reserved.',
  },
  common: {
    loading: 'Loading...',
    error: 'Something went wrong',
  },
};

const th: Translations = {
  hero: {
    title: 'TrailQuest',
    subtitle: 'Thailand',
    description: 'พอร์ทัลชุมชนคนรักการเดินป่าที่ดีที่สุด',
    tagline: 'ค้นพบ • เชื่อมต่อ • พิชิต',
    cta: 'เริ่มการผจญภัย',
    scroll: 'เลื่อนลง',
  },
  nav: {
    home: 'หน้าแรก',
    explore: 'สำรวจ',
    map: 'แผนที่',
    community: 'ชุมชน',
    profile: 'โปรไฟล์',
  },
  filters: {
    title: 'ค้นหาเส้นทางของคุณ',
    searchPlaceholder: 'ค้นหาเส้นทาง...',
    region: 'ภูมิภาค',
    difficulty: 'ระดับความยาก',
    distance: 'ระยะทาง',
    regions: {
      Northern: 'ภาคเหนือ',
      Central: 'ภาคกลาง',
      Southern: 'ภาคใต้',
      Eastern: 'ภาคตะวันออก',
      Western: 'ภาคตะวันตก',
    },
    difficulties: {
      Easy: 'ง่าย',
      Medium: 'ปานกลาง',
      Hard: 'ยาก',
      Extreme: 'โหดหิน',
    },
  },
  buddy: {
    title: 'Buddy Pulse',
    liveFeed: 'ฟีดสด',
    activeHikers: 'นักเดินป่าที่ใช้งานอยู่',
    host: 'เจ้าภาพ',
    full: 'เต็ม',
    hikers: 'นักเดินป่า',
    joinRequest: 'ขอเข้าร่วม',
  },
  badges: {
    CloudHunter: 'นักล่าเมฆ',
    SummitMaster: 'จ้าวแห่งยอดเขา',
    HighAltitude: 'ผู้พิชิตความสูง',
    SpeedDemon: 'ปีศาจความเร็ว',
  },
  footer: {
    about: 'เกี่ยวกับเรา',
    community: 'ชุมชน',
    legal: 'กฎหมาย',
    copyright: '© 2024 TrailQuest Thailand. สงวนลิขสิทธิ์',
  },
  common: {
    loading: 'กำลังโหลด...',
    error: 'เกิดข้อผิดพลาด',
  },
};

const translations = { en, th };

interface LanguageContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>('en');

  useEffect(() => {
    const savedLocale = localStorage.getItem('locale') as Locale;
    if (savedLocale && (savedLocale === 'en' || savedLocale === 'th')) {
      setLocale(savedLocale);
    }
  }, []);

  const handleSetLocale = (newLocale: Locale) => {
    setLocale(newLocale);
    localStorage.setItem('locale', newLocale);
    // document.documentElement.lang = newLocale; // Optional: update html lang
  };

  return (
    <LanguageContext.Provider value={{ locale, setLocale: handleSetLocale, t: translations[locale] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
