'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/contexts/LanguageContext';
import { MapPin, Activity, Ruler, ChevronDown } from 'lucide-react';

type FilterType = 'region' | 'difficulty' | 'distance';

const regions = ['Northern', 'Central', 'Southern', 'Eastern', 'Western'];
const difficulties = [
  { name: 'Easy', color: 'bg-diff-easy' },
  { name: 'Medium', color: 'bg-diff-medium' },
  { name: 'Hard', color: 'bg-diff-hard' },
  { name: 'Extreme', color: 'bg-diff-extreme' },
];
const distances = ['< 5km', '5-10km', '10-20km', '> 20km'];

export default function TrailFilters() {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<FilterType | null>(null);

  return (
    <div className="w-full py-8 px-4 flex justify-center sticky top-4 z-40">
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="glass-panel rounded-full px-2 py-2 flex flex-wrap items-center gap-2 max-w-3xl justify-center"
      >
        <FilterButton
          icon={<MapPin className="w-4 h-4" />}
          label={t.filters.region}
          isActive={activeFilter === 'region'}
          onClick={() => setActiveFilter(activeFilter === 'region' ? null : 'region')}
        />
        <div className="w-[1px] h-6 bg-white/10 mx-1" />
        <FilterButton
          icon={<Activity className="w-4 h-4" />}
          label={t.filters.difficulty}
          isActive={activeFilter === 'difficulty'}
          onClick={() => setActiveFilter(activeFilter === 'difficulty' ? null : 'difficulty')}
        />
        <div className="w-[1px] h-6 bg-white/10 mx-1" />
        <FilterButton
          icon={<Ruler className="w-4 h-4" />}
          label={t.filters.distance}
          isActive={activeFilter === 'distance'}
          onClick={() => setActiveFilter(activeFilter === 'distance' ? null : 'distance')}
        />
      </motion.div>

      {/* Dropdowns / Expanded Views (Mocked for visual demo) */}
      {activeFilter === 'difficulty' && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="absolute top-24 glass-panel rounded-2xl p-4 flex flex-col gap-2 min-w-[200px]"
        >
          {difficulties.map((diff) => (
            <button key={diff.name} className="flex items-center gap-3 w-full p-2 hover:bg-white/5 rounded-lg transition-colors text-left text-sm text-gray-200">
              <span className={cn("w-3 h-3 rounded-full shadow-[0_0_8px]", diff.color)} style={{ boxShadow: `0 0 8px currentColor` }} />
              {t.filters.difficulties[diff.name as keyof typeof t.filters.difficulties]}
            </button>
          ))}
        </motion.div>
      )}
    </div>
  );
}

function FilterButton({ icon, label, isActive, onClick }: { icon: React.ReactNode, label: string, isActive: boolean, onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all duration-300",
        isActive
          ? "bg-neon-lime text-forest-dark shadow-[0_0_15px_rgba(204,255,0,0.4)]"
          : "text-gray-300 hover:bg-white/10 hover:text-white"
      )}
    >
      {icon}
      {label}
      <ChevronDown className={cn("w-3 h-3 transition-transform duration-300", isActive ? "rotate-180" : "")} />
    </button>
  )
}
