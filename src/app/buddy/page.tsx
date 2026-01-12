'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Plus, MapPin, Calendar, DollarSign, X, ChevronDown, Award, Flame, Search, Info, ShieldAlert, Flag, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/contexts/LanguageContext';

// Types
type ActivityLevel = 'Chill' | 'Moderate' | 'Hardcore';
type Region = 'Northern' | 'Northeastern' | 'Central' | 'Southern' | 'Eastern' | 'Western';
type TripType = 'join' | 'share-cost';

type BuddyPost = {
  id: number;
  host: { name: string; avatar: string; rating: number; badges: string[] };
  trail: string;
  region: Region;
  date: { start: string; end: string };
  description: string;
  type: TripType;
  budget: string;
  costPerPerson: number;
  activityLevel: ActivityLevel;
  slots: number;
  filled: number;
  tags: string[];
};

// Mock Data
const initialPosts: BuddyPost[] = [
  {
    id: 1,
    host: { name: 'Sarah K.', avatar: 'S', rating: 4.8, badges: ['CloudHunter'] },
    trail: 'Doi Pui Loop',
    region: 'Northern',
    date: { start: '2024-02-14', end: '2024-02-14' },
    description: 'Looking for 2 more people to join a casual hike. We plan to start early to catch the sunrise!',
    type: 'join',
    budget: 'Free',
    costPerPerson: 0,
    activityLevel: 'Chill',
    slots: 5,
    filled: 3,
    tags: ['Sunrise', 'Beginner Friendly']
  },
  {
    id: 2,
    host: { name: 'Mike T.', avatar: 'M', rating: 4.5, badges: ['SummitMaster', 'HighAltitude'] },
    trail: 'Phu Kradueng',
    region: 'Northeastern',
    date: { start: '2024-02-20', end: '2024-02-22' },
    description: 'Need to share a van from Bangkok to Loei. Also looking to share a porter for heavy gear.',
    type: 'share-cost',
    budget: '฿1,200',
    costPerPerson: 1200,
    activityLevel: 'Moderate',
    slots: 10,
    filled: 4,
    tags: ['Car Share', 'Porter', 'Multi-day']
  },
  {
    id: 3,
    host: { name: 'Alex', avatar: 'A', rating: 5.0, badges: ['SpeedDemon', 'SummitMaster'] },
    trail: 'Doi Luang Chiang Dao',
    region: 'Northern',
    date: { start: '2024-03-05', end: '2024-03-06' },
    description: 'Expert level hike. Must have previous experience. Aiming for the summit efficiently.',
    type: 'join',
    budget: '฿500',
    costPerPerson: 500,
    activityLevel: 'Hardcore',
    slots: 4,
    filled: 3,
    tags: ['Expert', 'Fast Pace', 'Summit']
  },
  {
    id: 4,
    host: { name: 'Jane D.', avatar: 'J', rating: 4.9, badges: ['CloudHunter'] },
    trail: 'Khao Chang Phueak',
    region: 'Western',
    date: { start: '2024-01-15', end: '2024-01-16' },
    description: 'Golden Grass field photography trip. Need models or fellow photographers.',
    type: 'join',
    budget: '฿1,500',
    costPerPerson: 1500,
    activityLevel: 'Moderate',
    slots: 8,
    filled: 6,
    tags: ['Photography', 'Golden Hour']
  }
];

const regions: Region[] = ['Northern', 'Northeastern', 'Central', 'Southern', 'Eastern', 'Western'];
const activityLevels: ActivityLevel[] = ['Chill', 'Moderate', 'Hardcore'];

export default function BuddyPage() {
  const { t } = useLanguage();
  const [posts, setPosts] = useState<BuddyPost[]>(initialPosts);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showSafetyModal, setShowSafetyModal] = useState(false);

  // Filters
  const [activeRegion, setActiveRegion] = useState<Region | 'All'>('All');
  const [activeLevel, setActiveLevel] = useState<ActivityLevel | 'All'>('All');

  // Form State
  const [newPost, setNewPost] = useState<Partial<BuddyPost>>({
    type: 'join',
    slots: 4,
    activityLevel: 'Moderate',
    region: 'Northern'
  });

  const handlePreSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPost.trail || !newPost.date?.start) return;
    setShowSafetyModal(true);
  };

  const handleConfirmPost = () => {
    const post: BuddyPost = {
      id: posts.length + 1,
      host: { name: 'Me (You)', avatar: 'Y', rating: 5.0, badges: ['Newbie'] },
      trail: newPost.trail!,
      region: newPost.region as Region,
      date: newPost.date as { start: string; end: string },
      description: newPost.description || '',
      type: newPost.type as TripType,
      budget: newPost.budget || 'Free',
      costPerPerson: newPost.costPerPerson || 0,
      activityLevel: newPost.activityLevel as ActivityLevel,
      slots: newPost.slots || 4,
      filled: 1,
      tags: ['New']
    };
    setPosts([post, ...posts]);
    setShowSafetyModal(false);
    setIsModalOpen(false);
    setNewPost({ type: 'join', slots: 4, activityLevel: 'Moderate', region: 'Northern' });
  };

  const filteredPosts = posts.filter(p => {
    const regionMatch = activeRegion === 'All' || p.region === activeRegion;
    const levelMatch = activeLevel === 'All' || p.activityLevel === activeLevel;
    return regionMatch && levelMatch;
  });

  return (
    <div className="min-h-screen pt-24 pb-24 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-4xl font-bold text-white flex items-center gap-3">
              <Users className="w-10 h-10 text-neon-lime" /> Buddy Trip Finder
            </h1>
          </div>
          <p className="text-gray-400 max-w-xl">
            Join upcoming hiking trips or find companions. Share costs, make friends, and conquer trails together.
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-neon-lime text-forest-dark px-6 py-3 rounded-full font-bold flex items-center gap-2 hover:bg-white hover:text-forest-dark transition-all shadow-[0_0_20px_rgba(204,255,0,0.3)]"
        >
          <Plus className="w-5 h-5" /> Create Trip
        </button>
      </div>

      {/* Smart Filters */}
      <div className="space-y-4 mb-8">
        {/* Region Filter */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
          <button
            onClick={() => setActiveRegion('All')}
            className={cn(
              "px-4 py-2 rounded-full border border-white/10 text-sm font-medium transition-all whitespace-nowrap",
              activeRegion === 'All' ? "bg-white text-forest-dark" : "bg-white/5 text-gray-400 hover:bg-white/10"
            )}
          >
            All Regions
          </button>
          {regions.map(r => (
            <button
              key={r}
              onClick={() => setActiveRegion(r)}
              className={cn(
                "px-4 py-2 rounded-full border border-white/10 text-sm font-medium transition-all whitespace-nowrap",
                activeRegion === r ? "bg-white text-forest-dark" : "bg-white/5 text-gray-400 hover:bg-white/10"
              )}
            >
              {r}
            </button>
          ))}
        </div>

        {/* Activity Level Filter */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
          <button
            onClick={() => setActiveLevel('All')}
            className={cn(
              "px-3 py-1.5 rounded-full border border-white/10 text-xs font-medium transition-all whitespace-nowrap",
              activeLevel === 'All' ? "bg-neon-lime/20 text-neon-lime border-neon-lime/50" : "bg-white/5 text-gray-400 hover:bg-white/10"
            )}
          >
            All Levels
          </button>
          {activityLevels.map(l => (
            <button
              key={l}
              onClick={() => setActiveLevel(l)}
              className={cn(
                "px-3 py-1.5 rounded-full border border-white/10 text-xs font-medium transition-all whitespace-nowrap flex items-center gap-1",
                activeLevel === l
                  ? l === 'Hardcore' ? "bg-red-500/20 text-red-500 border-red-500/50"
                    : l === 'Moderate' ? "bg-orange-500/20 text-orange-500 border-orange-500/50"
                      : "bg-green-500/20 text-green-500 border-green-500/50"
                  : "bg-white/5 text-gray-400 hover:bg-white/10"
              )}
            >
              {l === 'Hardcore' && <Flame className="w-3 h-3" />}
              {l}
            </button>
          ))}
        </div>
      </div>

      {/* Posts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </AnimatePresence>
      </div>

      {/* Create Post Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            {/* Safety Modal (Overlay on top of Create Model) */}
            <AnimatePresence>
              {showSafetyModal && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="absolute z-50 inset-0 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
                >
                  <div className="bg-forest-dark border border-yellow-500/30 w-full max-w-sm rounded-2xl p-6 shadow-2xl relative">
                    <ShieldAlert className="w-12 h-12 text-yellow-500 mb-4 mx-auto" />
                    <h3 className="text-xl font-bold text-center text-white mb-2">
                      เดินป่าอย่างปลอดภัยและรับผิดชอบต่อธรรมชาติ
                    </h3>
                    <p className="text-xs text-center text-gray-400 mb-6">
                      โปรดยืนยันว่าท่านเข้าใจข้อตกลงความปลอดภัยก่อนโพสต์
                    </p>
                    <ul className="space-y-3 mb-6">
                      {[
                        "Verify Identity: แลกเปลี่ยนข้อมูลติดต่อ/ID ก่อนนัดพบ",
                        "Safety First: แจ้งคนทางบ้านและเจ้าหน้าที่อุทยานเสมอ",
                        "Environmental Care: Leave No Trace (LNT) - ไม่ทิ้งขยะ",
                        "Cost Transparency: ชี้แจงค่าใช้จ่ายหารเฉลี่ยให้ชัดเจน"
                      ].map((text, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-gray-300">
                          <CheckCircle className="w-5 h-5 text-neon-lime shrink-0" />
                          {text}
                        </li>
                      ))}
                    </ul>
                    <div className="flex gap-3">
                      <button
                        onClick={() => setShowSafetyModal(false)}
                        className="flex-1 py-2 rounded-lg border border-white/20 text-gray-300 text-sm hover:bg-white/10"
                      >
                        แก้ไขข้อมูล
                      </button>
                      <button
                        onClick={handleConfirmPost}
                        className="flex-1 py-2 rounded-lg bg-neon-lime text-forest-dark font-bold text-sm hover:bg-white transition-colors"
                      >
                        ตกลงและโพสต์
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-xl bg-forest-dark border border-white/10 rounded-3xl p-6 shadow-2xl overflow-y-auto max-h-[90vh]"
            >
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-white bg-white/5 rounded-full p-1"
              >
                <X className="w-5 h-5" />
              </button>

              <h2 className="text-2xl font-bold text-white mb-6">Create New Trip</h2>

              <form onSubmit={handlePreSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Destination</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                      <input
                        required
                        value={newPost.trail || ''}
                        onChange={e => setNewPost({ ...newPost, trail: e.target.value })}
                        placeholder="e.g. Doi Chiang Dao"
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-white focus:outline-none focus:border-neon-lime transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Region</label>
                    <div className="relative">
                      <select
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 text-white focus:outline-none focus:border-neon-lime appearance-none"
                        value={newPost.region}
                        onChange={e => setNewPost({ ...newPost, region: e.target.value as Region })}
                      >
                        {regions.map(r => <option key={r} value={r} className="bg-gray-900">{r}</option>)}
                      </select>
                      <ChevronDown className="absolute right-3 top-3 w-4 h-4 text-gray-500 pointer-events-none" />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Start Date</label>
                    <input
                      type="date"
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 text-white focus:outline-none focus:border-neon-lime"
                      onChange={e => setNewPost({ ...newPost, date: { start: e.target.value, end: newPost.date?.end || e.target.value } })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">End Date</label>
                    <input
                      type="date"
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 text-white focus:outline-none focus:border-neon-lime"
                      onChange={e => setNewPost({ ...newPost, date: { ...newPost.date!, end: e.target.value } })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Activity Level</label>
                    <select
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 text-white focus:outline-none focus:border-neon-lime appearance-none"
                      value={newPost.activityLevel}
                      onChange={e => setNewPost({ ...newPost, activityLevel: e.target.value as ActivityLevel })}
                    >
                      {activityLevels.map(l => <option key={l} value={l} className="bg-gray-900">{l}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Buddies Needed</label>
                    <input
                      type="number"
                      min="1"
                      max="20"
                      value={newPost.slots}
                      onChange={e => setNewPost({ ...newPost, slots: parseInt(e.target.value) })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 text-white focus:outline-none focus:border-neon-lime"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Est. Budget (Total)</label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                      <input
                        value={newPost.budget || ''}
                        onChange={e => setNewPost({ ...newPost, budget: e.target.value })}
                        placeholder="e.g. Free"
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-white focus:outline-none focus:border-neon-lime"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Cost Per Person</label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                      <input
                        type="number"
                        placeholder="0"
                        value={newPost.costPerPerson || ''}
                        onChange={e => setNewPost({ ...newPost, costPerPerson: parseInt(e.target.value) })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-white focus:outline-none focus:border-neon-lime"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm text-gray-400 mb-1">
                    Description
                    {/* Instructional Tooltip */}
                    <div className="group relative">
                      <Info className="w-4 h-4 text-gray-500 cursor-help" />
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-3 bg-gray-800 border border-white/10 rounded-xl text-xs text-gray-300 shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                        <div className="font-bold text-white mb-1">ข้อควรระวังในการนัดพบเพื่อนใหม่:</div>
                        <ul className="list-disc pl-4 space-y-1">
                          <li>ระบุระดับความยากให้ชัดเจน (Pace)</li>
                          <li>นัดหมายสถานที่ที่มีคนพลุกพล่าน</li>
                          <li>แจ้งรายละเอียดค่าใช้จ่ายให้ครบถ้วน</li>
                        </ul>
                      </div>
                    </div>
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={newPost.description || ''}
                    onChange={e => setNewPost({ ...newPost, description: e.target.value })}
                    placeholder="Trip details, meeting point, expectations..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-neon-lime"
                  />
                </div>

                <div className="bg-yellow-500/10 border border-yellow-500/20 p-3 rounded-xl flex gap-3 items-start">
                  <ShieldAlert className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
                  <p className="text-xs text-gray-300 leading-relaxed">
                    <strong className="text-yellow-500 block mb-0.5">Safety First:</strong>
                    ทีมงาน TrailQuest ไม่มีส่วนรับผิดชอบต่อความเสียหายใดๆ โปรดตรวจสอบตัวตนผู้ร่วมทริปอย่างละเอียดก่อนโอนเงินหรือนัดพบ
                  </p>
                </div>

                <button
                  type="submit"
                  className="w-full bg-neon-lime text-forest-dark font-bold py-3 rounded-xl hover:bg-white transition-colors"
                >
                  Review & Post
                </button>

              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function PostCard({ post }: { post: BuddyPost }) {
  const [joined, setJoined] = useState(false);
  const currentParticipants = post.filled + (joined ? 1 : 0);
  const estimatedCost = post.costPerPerson > 0 ? Math.round(post.costPerPerson / 1) : 0; // Simplified logic, normally costPerPerson is fixed or total/participants

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="bg-white/5 border border-white/5 rounded-3xl p-6 hover:bg-white/10 transition-colors group relative overflow-hidden flex flex-col h-full"
    >
      {/* Report Button */}
      <div className="absolute top-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
        <button className="p-2 bg-black/40 hover:bg-red-500/80 rounded-full text-gray-400 hover:text-white transition-colors" title="Report Trip">
          <Flag className="w-4 h-4" />
        </button>
      </div>

      {/* Badge Type */}
      <div className={cn(
        "absolute top-0 right-0 px-10 py-1.5 text-[10px] font-bold uppercase rounded-bl-3xl pr-4 pl-6",
        post.activityLevel === 'Hardcore' ? "bg-red-500/20 text-red-500" :
          post.activityLevel === 'Moderate' ? "bg-orange-500/20 text-orange-500" :
            "bg-green-500/20 text-green-500"
      )}>
        {post.activityLevel}
      </div>

      <div className="flex items-center gap-3 mb-4 mt-2">
        <div className="relative">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-700 to-black border border-white/20 flex items-center justify-center text-white font-bold text-lg">
            {post.host.avatar}
          </div>
          {/* Reputation Badge Mockup */}
          {post.host.badges.includes('SummitMaster') && (
            <div className="absolute -bottom-1 -right-1 bg-yellow-400 text-black text-[8px] p-1 rounded-full border border-black" title="Summit Master">
              <Award className="w-3 h-3" />
            </div>
          )}
        </div>
        <div>
          <h3 className="font-bold text-white text-lg leading-tight line-clamp-1">{post.trail}</h3>
          <p className="text-xs text-gray-400 flex items-center gap-1">
            by {post.host.name}
            {post.host.badges.length > 0 && (
              <span className="bg-white/10 px-1.5 rounded text-[10px] text-neon-lime border border-white/10">
                {post.host.badges[0]}
              </span>
            )}
          </p>
        </div>
      </div>

      <div className="space-y-2 mb-4 flex-1">
        <div className="flex items-center gap-2 text-sm text-gray-300">
          <MapPin className="w-4 h-4 text-neon-lime" /> {post.region}
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-300">
          <Calendar className="w-4 h-4 text-neon-lime" /> {post.date.start === post.date.end ? post.date.start : `${post.date.start} - ${post.date.end}`}
        </div>
        <p className="text-gray-400 text-sm mt-3 line-clamp-2 italic">
          "{post.description}"
        </p>
      </div>

      <div className="bg-black/20 p-3 rounded-2xl mb-4 space-y-2">
        {/* Shared Cost Calculator Visualization */}
        <div className="flex justify-between items-center">
          <span className="text-xs text-gray-400">Est. Cost / Person</span>
          <span className="text-sm font-bold text-white">
            {post.costPerPerson === 0 ? 'Free' : `฿${post.costPerPerson.toLocaleString()}`}
          </span>
        </div>
        {post.costPerPerson > 0 && (
          <div className="text-[10px] text-gray-500 text-right">
            (Assuming full team)
          </div>
        )}
      </div>

      <div className="flex items-center justify-between gap-4 mt-auto">
        <div className="flex-1">
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>Buddies</span>
            <span className={joined ? "text-neon-lime" : ""}>{currentParticipants}/{post.slots}</span>
          </div>
          <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
            <div
              className={cn("h-full transition-all duration-500", joined ? "bg-neon-lime" : "bg-white/50")}
              style={{ width: `${(currentParticipants / post.slots) * 100}%` }}
            />
          </div>
        </div>

        <button
          onClick={() => setJoined(!joined)}
          disabled={post.filled >= post.slots && !joined}
          className={cn(
            "px-5 py-2.5 rounded-xl text-sm font-bold transition-all shadow-lg",
            joined
              ? "bg-red-500/20 text-red-400 border border-red-500/50 hover:bg-red-500/30"
              : "bg-neon-lime text-forest-dark hover:scale-105 hover:bg-white"
          )}
        >
          {joined ? 'Leave' : 'Join'}
        </button>
      </div>
    </motion.div>
  );
}
