'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { motion } from 'framer-motion';

export default function LanguageSwitcher() {
  const { locale, setLocale } = useLanguage();

  return (
    <div className="fixed top-6 right-6 z-50">
      <div className="flex bg-black/30 backdrop-blur-md rounded-full p-1 border border-white/10">
        <button
          onClick={() => setLocale('en')}
          className={`px-3 py-1 rounded-full text-sm font-medium transition-all ${locale === 'en'
              ? 'bg-neon-lime text-forest-dark'
              : 'text-white hover:text-neon-lime'
            }`}
        >
          EN
        </button>
        <button
          onClick={() => setLocale('th')}
          className={`px-3 py-1 rounded-full text-sm font-medium transition-all ${locale === 'th'
              ? 'bg-neon-lime text-forest-dark'
              : 'text-white hover:text-neon-lime'
            }`}
        >
          TH
        </button>
      </div>
    </div>
  );
}
