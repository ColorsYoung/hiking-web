'use client';

import { Home, Compass, User, Map, Search } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';

const navItems = [
  { id: 'home', icon: Home, label: 'Home' },
  { id: 'explore', icon: Compass, label: 'Explore' },
  { id: 'map', icon: Map, label: 'Map', isMain: true },
  { id: 'community', icon: UsersIcon, label: 'Community' }, // Fixed import below
  { id: 'profile', icon: User, label: 'Profile' },
];

// Helper for icon (since I can't easily destructure in the array def if I want to use later)
function UsersIcon(props: any) {
  // Re-importing Users from lucide-react inside the file or renaming the import
  // But since I imported User, I can't import Users as well if I didn't add it.
  // Let me fix imports.
  return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
}

export default function MobileFooter() {
  const router = useRouter();
  const [active, setActive] = useState('home');

  const handleNavClick = (id: string) => {
    setActive(id);
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(10); // Light haptic feedback
    }
    if (id === 'community') {
      router.push('/buddy');
    } else if (id === 'home') {
      router.push('/');
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 pointer-events-none flex justify-center">
      <div className="pointer-events-auto bg-black/80 backdrop-blur-xl border border-white/10 rounded-full px-6 py-3 shadow-2xl flex items-center gap-6 md:gap-8">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;

          if (item.isMain) {
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="relative -top-6 bg-neon-lime text-forest-dark p-4 rounded-full shadow-[0_0_20px_rgba(204,255,0,0.5)] hover:scale-105 transition-transform"
              >
                <Icon className="w-6 h-6" />
              </button>
            )
          }

          return (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={cn(
                "flex flex-col items-center gap-1 transition-colors relative",
                isActive ? "text-neon-lime" : "text-gray-500 hover:text-gray-300"
              )}
            >
              <Icon className={cn("w-5 h-5 transition-all", isActive ? "stroke-[2.5px]" : "stroke-2")} />
              {isActive && (
                <motion.span
                  layoutId="active-dot"
                  className="absolute -bottom-2 w-1 h-1 bg-neon-lime rounded-full"
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
