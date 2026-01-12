'use client';

import { motion } from 'framer-motion';
import { Users, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/contexts/LanguageContext';

const requests = [
  { id: 1, user: 'Sarah K.', trail: 'Doi Pui Loop', slots: 5, filled: 3, time: 'Sat, 6:00 AM', avatar: 'S' },
  { id: 2, user: 'Mike T.', trail: 'Khao Yai Night Trek', slots: 4, filled: 1, time: 'Tomorrow, 8:00 PM', avatar: 'M' },
  { id: 3, user: 'Alex', trail: 'Mon Jam', slots: 2, filled: 2, time: 'Today, 4:00 PM', avatar: 'A' },
];

export default function BuddyPulse() {
  const { t } = useLanguage();
  return (
    <div className="flex flex-col h-full w-full p-6">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-2">
          <h3 className="text-xl font-bold text-white tracking-wide">{t.buddy.title}</h3>
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-lime opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-lime"></span>
          </span>
        </div>
      </div>

      <div className="space-y-4">
        {requests.map((req, i) => (
          <motion.div
            key={req.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white/5 rounded-xl p-4 hover:bg-white/10 transition-colors border border-white/5 hover:border-white/10"
          >
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-forest-dark to-gray-700 flex items-center justify-center text-xs font-bold border border-white/20">
                  {req.avatar}
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">{req.trail}</h4>
                  <p className="text-xs text-gray-400">{t.buddy.host}: {req.user}</p>
                </div>
              </div>
              {req.filled === req.slots ? (
                <span className="text-[10px] font-bold text-forest-dark bg-neon-lime px-2 py-0.5 rounded-full">{t.buddy.full}</span>
              ) : (
                <span className="text-[10px] text-gray-400 flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {req.time}
                </span>
              )}
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-[10px] text-gray-400">
                <span>{req.filled}/{req.slots} {t.buddy.hikers}</span>
              </div>
              <div className="w-full h-1.5 bg-gray-700 rounded-full overflow-hidden">
                <div
                  className={cn("h-full rounded-full", req.filled === req.slots ? "bg-diff-hard" : "bg-neon-lime")}
                  style={{ width: `${(req.filled / req.slots) * 100}%` }}
                />
              </div>
            </div>

            {req.filled !== req.slots && (
              <button className="w-full mt-3 py-1.5 text-xs font-medium text-white border border-white/20 rounded-lg hover:bg-white hover:text-forest-dark transition-all">
                {t.buddy.joinRequest}
              </button>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
