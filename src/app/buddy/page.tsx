'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Search, Plus, MapPin, Calendar, DollarSign, MessageCircle, X, ChevronDown, Filter } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/contexts/LanguageContext';

// Mock Data Types
type BuddyPost = {
  id: number;
  host: { name: string; avatar: string; rating: number };
  trail: string;
  date: string;
  description: string;
  type: 'join' | 'share-cost'; // 'Join' for finding friends, 'Share Cost' for car/porter
  budget: string;
  slots: number;
  filled: number;
  tags: string[];
};

// Initial Mock Data
const initialPosts: BuddyPost[] = [
  {
    id: 1,
    host: { name: 'Sarah K.', avatar: 'S', rating: 4.8 },
    trail: 'Doi Pui Loop',
    date: 'Feb 14, 2024',
    description: 'Looking for 2 more people to join a casual hike. We plan to start early to catch the sunrise!',
    type: 'join',
    budget: 'Free',
    slots: 5,
    filled: 3,
    tags: ['Casual', 'Sunrise', 'Beginner Friendly']
  },
  {
    id: 2,
    host: { name: 'Mike T.', avatar: 'M', rating: 4.5 },
    trail: 'Phu Kradueng',
    date: 'Feb 20-22, 2024',
    description: 'Need to share a van from Bangkok to Loei. Also looking to share a porter for heavy gear.',
    type: 'share-cost',
    budget: '฿1,200 / person',
    slots: 10,
    filled: 4,
    tags: ['Car Share', 'Porter', 'Multi-day']
  },
  {
    id: 3,
    host: { name: 'Alex', avatar: 'A', rating: 5.0 },
    trail: 'Doi Luang Chiang Dao',
    date: 'Mar 5, 2024',
    description: 'Expert level hike. Must have previous experience. Aiming for the summit efficiently.',
    type: 'join',
    budget: '฿500 (National Park Fee)',
    slots: 4,
    filled: 3,
    tags: ['Expert', 'Fast Pace', 'Summit']
  }
];

export default function BuddyPage() {
  const { t } = useLanguage(); // Utilizing language context if we expand translations later.
  const [posts, setPosts] = useState<BuddyPost[]>(initialPosts);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filter, setFilter] = useState<'all' | 'join' | 'share-cost'>('all');

  // Form State
  const [newPost, setNewPost] = useState({
    trail: '',
    date: '',
    type: 'join',
    budget: '',
    description: '',
    slots: 4
  });

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    const post: BuddyPost = {
      id: posts.length + 1,
      host: { name: 'Me (You)', avatar: 'Y', rating: 5.0 },
      trail: newPost.trail || 'Unknown Trail',
      date: newPost.date || 'TBD',
      description: newPost.description,
      type: newPost.type as 'join' | 'share-cost',
      budget: newPost.budget || 'Free',
      slots: newPost.slots,
      filled: 1,
      tags: ['New']
    };
    setPosts([post, ...posts]);
    setIsModalOpen(false);
    // Reset form
    setNewPost({ trail: '', date: '', type: 'join', budget: '', description: '', slots: 4 });
  };

  const filteredPosts = posts.filter(p => filter === 'all' || p.type === filter);

  return (
    <div className="min-h-screen pt-24 pb-24 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-6">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
            <Users className="w-10 h-10 text-neon-lime" /> Buddy Pulse
          </h1>
          <p className="text-gray-400 max-w-xl">
            Find companions for your next adventure or share costs for transportation and logistics.
            Never hike alone unless you want to.
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-neon-lime text-forest-dark px-6 py-3 rounded-full font-bold flex items-center gap-2 hover:bg-white hover:text-forest-dark transition-all shadow-[0_0_20px_rgba(204,255,0,0.3)]"
        >
          <Plus className="w-5 h-5" /> Create Request
        </button>
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
        {(['all', 'join', 'share-cost'] as const).map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "px-4 py-2 rounded-full border border-white/10 text-sm font-medium transition-all whitespace-nowrap",
              filter === f
                ? "bg-white text-forest-dark"
                : "bg-white/5 text-gray-400 hover:bg-white/10"
            )}
          >
            {f === 'all' ? 'All Posts' : f === 'join' ? 'Find Friends' : 'Share Cost'}
          </button>
        ))}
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
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-forest-dark border border-white/10 rounded-2xl p-6 shadow-2xl overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neon-lime via-cyan-400 to-purple-500" />
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <h2 className="text-2xl font-bold text-white mb-6">Create New Request</h2>

              <form onSubmit={handleCreatePost} className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Trail / Destination</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                    <input
                      required
                      value={newPost.trail}
                      onChange={e => setNewPost({ ...newPost, trail: e.target.value })}
                      placeholder="e.g. Doi Chiang Dao"
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-white focus:outline-none focus:border-neon-lime transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                      <input
                        required
                        value={newPost.date}
                        onChange={e => setNewPost({ ...newPost, date: e.target.value })}
                        placeholder="e.g. Feb 14"
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-white focus:outline-none focus:border-neon-lime transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Total Slots</label>
                    <input
                      type="number"
                      min="2"
                      max="20"
                      value={newPost.slots}
                      onChange={e => setNewPost({ ...newPost, slots: parseInt(e.target.value) })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 text-white focus:outline-none focus:border-neon-lime transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-1">Type</label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="type"
                        value="join"
                        checked={newPost.type === 'join'}
                        onChange={() => setNewPost({ ...newPost, type: 'join' })}
                        className="accent-neon-lime w-4 h-4"
                      />
                      <span className="text-white">Find Friends</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="type"
                        value="share-cost"
                        checked={newPost.type === 'share-cost'}
                        onChange={() => setNewPost({ ...newPost, type: 'share-cost' })}
                        className="accent-neon-lime w-4 h-4"
                      />
                      <span className="text-white">Share Cost</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-1">Budget / Cost Details</label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                    <input
                      value={newPost.budget}
                      onChange={e => setNewPost({ ...newPost, budget: e.target.value })}
                      placeholder="e.g. ฿500 / person"
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-white focus:outline-none focus:border-neon-lime transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-1">Description</label>
                  <textarea
                    required
                    rows={3}
                    value={newPost.description}
                    onChange={e => setNewPost({ ...newPost, description: e.target.value })}
                    placeholder="Tell others about your plan..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-neon-lime transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-neon-lime text-forest-dark font-bold py-3 rounded-xl hover:bg-white transition-colors"
                >
                  Post Request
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

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="bg-white/5 border border-white/5 rounded-2xl p-6 hover:bg-white/10 transition-colors group relative overflow-hidden"
    >
      {/* Badge Type */}
      <div className={cn(
        "absolute top-0 right-0 px-3 py-1 text-[10px] font-bold uppercase rounded-bl-xl",
        post.type === 'join' ? "bg-blue-500/20 text-blue-400" : "bg-purple-500/20 text-purple-400"
      )}>
        {post.type === 'join' ? 'Companions' : 'Share Cost'}
      </div>

      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-700 to-black border border-white/20 flex items-center justify-center text-white font-bold">
          {post.host.avatar}
        </div>
        <div>
          <h3 className="font-bold text-white text-lg leading-tight">{post.trail}</h3>
          <p className="text-xs text-gray-400 flex items-center gap-1">
            by {post.host.name} • <span className="text-yellow-400">★ {post.host.rating}</span>
          </p>
        </div>
      </div>

      <p className="text-gray-300 text-sm mb-4 line-clamp-2">
        {post.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-4">
        {post.tags.map(tag => (
          <span key={tag} className="text-[10px] bg-white/5 text-gray-400 px-2 py-1 rounded-md border border-white/5">
            {tag}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between text-sm text-gray-400 mb-6 bg-black/20 p-3 rounded-xl">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4" /> {post.date}
        </div>
        <div className="flex items-center gap-2">
          <DollarSign className="w-4 h-4" /> {post.budget}
        </div>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="flex-1">
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>Slots</span>
            <span className={joined ? "text-neon-lime" : ""}>{post.filled + (joined ? 1 : 0)}/{post.slots}</span>
          </div>
          <div className="w-full h-1.5 bg-gray-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-neon-lime transition-all duration-500"
              style={{ width: `${((post.filled + (joined ? 1 : 0)) / post.slots) * 100}%` }}
            />
          </div>
        </div>

        <button
          onClick={() => setJoined(!joined)}
          disabled={post.filled >= post.slots && !joined}
          className={cn(
            "px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2",
            joined
              ? "bg-red-500/20 text-red-400 border border-red-500/50 hover:bg-red-500/30"
              : "bg-neon-lime text-forest-dark hover:bg-white"
          )}
        >
          {joined ? 'Leave' : 'Join'}
        </button>
      </div>
    </motion.div>
  );
}
