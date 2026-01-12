'use client';

import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  MapPin,
  Calendar,
  Triangle,
  CheckCircle,
  Circle,
  CloudSun,
  Wind,
  Users,
  Droplets,
  Heart,
  Share2,
  Clock,
  Compass
} from 'lucide-react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, ReferenceDot } from 'recharts';
import { cn } from '@/lib/utils';
import { useState } from 'react';

// Mock Data for Phu Kradueng
const trailData = {
  id: 'phu-kradueng',
  name: 'Phu Kradueng National Park',
  location: 'Loei, Thailand',
  altitude: '1,316m',
  difficulty: 'Hard',
  distance: '9 km (One way)',
  duration: '2 Days 1 Night',
  permit: true,
  description: 'One of the most famous mountains in Thailand. The climb is steep but rewarding, with a flat tabletop summit featuring pine forests and cliffs.',
  elevationData: [
    { distance: 0, altitude: 280, label: 'Start' },
    { distance: 1.5, altitude: 400 },
    { distance: 3.0, altitude: 700, label: 'Sam Haek' },
    { distance: 4.0, altitude: 900 },
    { distance: 5.5, altitude: 1280, label: 'Lang Pae' },
    { distance: 7.0, altitude: 1250 },
    { distance: 9.0, altitude: 1316, label: 'Visitor Center' },
  ],
  weather: [
    { day: 'Today', temp: '18°C', condition: 'Partly Cloudy', icon: CloudSun },
    { day: 'Tomorrow', temp: '16°C', condition: 'Windy', icon: Wind },
    { day: 'Wed', temp: '19°C', condition: 'Sunny', icon: CloudSun },
  ],
  gear: {
    mustHave: ['Hiking Boots', 'Warm Jacket', 'Water Bottle (2L)'],
    optional: ['Trekking Pole', 'Camera', 'Power Bank'],
    technical: ['Headlamp']
  },
  buddies: [
    { id: 1, name: 'Ton Kla', time: 'Feb 14, 05:00 AM', filled: 3, slots: 5 },
    { id: 2, name: 'Lisa M.', time: 'Feb 15, 06:30 AM', filled: 1, slots: 4 },
  ]
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-panel p-3 rounded-lg border border-white/10 shadow-xl bg-black/80 backdrop-blur-md">
        <p className="text-neon-lime text-sm font-semibold mb-1">{`Km: ${label}`}</p>
        <p className="text-white text-xs">{`Elev: ${payload[0].value}m`}</p>
      </div>
    );
  }
  return null;
};

export default function TrailDetailPage() {
  const params = useParams();
  const [activeTab, setActiveTab] = useState<'mustHave' | 'optional' | 'technical'>('mustHave');

  // In a real app, fetch data based on params.id
  const trail = trailData;

  return (
    <div className="min-h-screen pb-24 overflow-x-hidden">
      {/* 1. Visual Hero Header */}
      <section className="relative h-[60vh] w-full">
        <div className="absolute inset-0 z-0">
          {/* Use a placeholder or existing image. Assuming thai-mist.png exists from Hero */}
          <img
            src="/images/thai-mist.png"
            alt={trail.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-forest-dark" />
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 z-10 flex flex-col md:flex-row justify-between items-end gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass-panel inline-block px-3 py-1 rounded-full mb-3 backdrop-blur-md border border-white/20">
              <span className="text-neon-lime text-xs font-mono uppercase tracking-wider flex items-center gap-1">
                <Triangle className="w-3 h-3" fill="currentColor" /> {trail.altitude}
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg leading-tight">
              {trail.name}
            </h1>
            <p className="text-gray-300 flex items-center gap-2 mt-2 text-lg">
              <MapPin className="w-4 h-4 text-neon-lime" /> {trail.location}
            </p>
          </motion.div>

          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white px-6 py-3 rounded-full flex items-center gap-2 transition-all group"
          >
            <Heart className="w-5 h-5 group-hover:text-red-500 transition-colors" />
            Save to Wishlist
          </motion.button>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">

        {/* 2. Quick Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          <StatCard label="Difficulty" value={trail.difficulty} icon={<Compass className="w-5 h-5" />} color="text-diff-hard" />
          <StatCard label="Distance" value={trail.distance} icon={<MapPin className="w-5 h-5" />} />
          <StatCard label="Duration" value={trail.duration} icon={<Clock className="w-5 h-5" />} />
          <StatCard
            label="Permit Required"
            value={trail.permit ? "Yes" : "No"}
            icon={<CheckCircle className="w-5 h-5" />}
            color={trail.permit ? "text-neon-lime" : "text-gray-400"}
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Main Content Column */}
          <div className="lg:col-span-2 space-y-8">

            {/* 3. Interactive Elevation Chart */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="glass-panel p-6 rounded-3xl border border-white/10"
            >
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Triangle className="w-6 h-6 text-neon-lime" /> Elevation Profile
              </h2>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={trail.elevationData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorAltitude" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ccff00" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#ccff00" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                    <XAxis dataKey="distance" stroke="#666" tick={{ fill: '#888', fontSize: 10 }} axisLine={false} unit="km" />
                    <YAxis stroke="#666" tick={{ fill: '#888', fontSize: 10 }} axisLine={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <Area type="monotone" dataKey="altitude" stroke="#ccff00" strokeWidth={3} fillOpacity={1} fill="url(#colorAltitude)" />
                    {trail.elevationData.map((entry, index) =>
                      entry.label ? (
                        <ReferenceDot
                          key={index}
                          x={entry.distance}
                          y={entry.altitude}
                          r={4}
                          fill="#1a2f23"
                          stroke="#fff"
                          strokeWidth={2}
                          label={{ value: entry.label, position: 'top', fill: '#fff', fontSize: 10, dy: -10 }}
                        />
                      ) : null
                    )}
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </motion.section>

            {/* 4. Gear Checklist */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="bg-white/5 rounded-3xl p-6 border border-white/5"
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                <h2 className="text-2xl font-bold text-white">Gear Checklist</h2>
                <div className="flex p-1 bg-black/40 rounded-full">
                  {(['mustHave', 'optional', 'technical'] as const).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={cn(
                        "px-4 py-1.5 rounded-full text-xs font-medium transition-all capitalize",
                        activeTab === tab ? "bg-neon-lime text-forest-dark shadow-lg" : "text-gray-400 hover:text-white"
                      )}
                    >
                      {tab.replace(/([A-Z])/g, ' $1').trim()}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-3">
                {trail.gear[activeTab].map((item, idx) => (
                  <label key={idx} className="flex items-center gap-3 p-3 bg-white/5 rounded-xl cursor-pointer hover:bg-white/10 transition-colors group">
                    <input type="checkbox" className="w-5 h-5 rounded-md border-gray-600 bg-black/40 text-neon-lime focus:ring-neon-lime checked:bg-neon-lime" />
                    <span className="text-gray-200 group-hover:text-white transition-colors">{item}</span>
                  </label>
                ))}
              </div>
            </motion.section>

          </div>

          {/* Sidebar */}
          <div className="space-y-6">

            {/* 5. Weather Insight */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="glass-panel p-6 rounded-3xl bg-gradient-to-br from-blue-900/40 to-forest-dark border border-white/10"
            >
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <CloudSun className="w-5 h-5 text-sky-400" /> Summit Forecast
              </h3>
              <div className="space-y-4">
                {trail.weather.map((day, i) => (
                  <div key={i} className="flex justify-between items-center p-3 bg-white/5 rounded-xl">
                    <div className="flex items-center gap-3">
                      <day.icon className="w-6 h-6 text-yellow-400" />
                      <div>
                        <p className="text-sm font-medium text-white">{day.day}</p>
                        <p className="text-xs text-gray-400">{day.condition}</p>
                      </div>
                    </div>
                    <span className="text-lg font-bold text-white">{day.temp}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* 6. Buddy Requests Widget */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white/5 p-6 rounded-3xl border border-white/5"
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Users className="w-5 h-5 text-neon-lime" /> Buddy Pulse
                </h3>
                <span className="text-xs bg-neon-lime/20 text-neon-lime px-2 py-1 rounded-full">{trail.buddies.length} Active</span>
              </div>

              <div className="space-y-3">
                {trail.buddies.map((buddy) => (
                  <div key={buddy.id} className="p-3 bg-black/40 rounded-xl border border-white/5">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="text-sm font-semibold text-white">{buddy.name}</p>
                        <p className="text-xs text-gray-500">{buddy.time}</p>
                      </div>
                      <div className="text-xs text-right">
                        <span className="block text-neon-lime font-bold">{buddy.filled}/{buddy.slots}</span>
                        <span className="text-gray-600">Hikers</span>
                      </div>
                    </div>
                    <div className="w-full h-1 bg-gray-800 rounded-full overflow-hidden mb-3">
                      <div className="h-full bg-neon-lime" style={{ width: `${(buddy.filled / buddy.slots) * 100}%` }} />
                    </div>
                    <button className="w-full py-2 text-xs font-semibold bg-white/10 hover:bg-neon-lime hover:text-forest-dark text-white rounded-lg transition-all">
                      Request to Join
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>

          </div>

        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, icon, color = "text-white" }: { label: string, value: string, icon: React.ReactNode, color?: string }) {
  return (
    <div className="glass-panel p-4 rounded-2xl flex flex-col items-center justify-center text-center gap-2 hover:bg-white/5 transition-colors border border-white/5">
      <div className={cn("p-2 rounded-full bg-white/5", color)}>
        {icon}
      </div>
      <div>
        <p className="text-xs text-gray-400 mb-1 uppercase tracking-wide">{label}</p>
        <p className="text-sm md:text-base font-bold text-white">{value}</p>
      </div>
    </div>
  )
}
