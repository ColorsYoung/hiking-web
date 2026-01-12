'use client';

import { Award, Mountain, Sunrise, Flame } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/contexts/LanguageContext';

const badges = [
  { id: 1, name: 'Cloud Hunter', icon: SwitchCameraIcon, rarity: 'common' }, // Mock icons
  { id: 2, name: 'Summit Master', icon: Mountain, rarity: 'legendary' },
  { id: 3, name: 'High Altitude', icon: Sunrise, rarity: 'rare' },
  { id: 4, name: 'Speed Demon', icon: Flame, rarity: 'epic' },
];

function SwitchCameraIcon(props: any) {
  return <Award {...props} />
}

export default function BadgeGrid() {
  const { t } = useLanguage();

  return (
    <div className="grid grid-cols-4 gap-4 p-4">
      {badges.map((badge) => {
        const Icon = badge.icon;
        // Create key by removing spaces: 'Cloud Hunter' -> 'CloudHunter'
        const badgeKey = badge.name.replace(/\s+/g, '') as keyof typeof t.badges;

        return (
          <div key={badge.id} className="flex flex-col items-center gap-2">
            <div className={cn(
              "w-12 h-12 rounded-full flex items-center justify-center border-2 bg-white/5 transition-all hover:scale-110 cursor-pointer",
              badge.rarity === 'legendary' ? "border-diff-extreme shadow-[0_0_15px_rgba(123,31,162,0.5)] text-diff-extreme" :
                badge.rarity === 'epic' ? "border-diff-hard shadow-[0_0_10px_rgba(244,67,54,0.4)] text-diff-hard" :
                  badge.rarity === 'rare' ? "border-diff-medium text-diff-medium" :
                    "border-gray-600 text-gray-400"
            )}>
              <Icon className="w-6 h-6" />
            </div>
            <span className="text-[10px] text-gray-400 text-center leading-tight">
              {t.badges[badgeKey] || badge.name}
            </span>
          </div>
        )
      })}
    </div>
  );
}
