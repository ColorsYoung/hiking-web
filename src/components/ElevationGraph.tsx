'use client';

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  ReferenceDot,
} from 'recharts';
import { cn } from '@/lib/utils';

const data = [
  { distance: 0, altitude: 1100, label: 'Start' },
  { distance: 2, altitude: 1350 },
  { distance: 4.5, altitude: 1600, label: 'Camp 1' },
  { distance: 6, altitude: 1550 },
  { distance: 8.5, altitude: 2100, label: 'Summit Base' },
  { distance: 10, altitude: 2225, label: 'Summit' },
  { distance: 12, altitude: 1900 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-panel p-3 rounded-lg border border-white/10 shadow-xl">
        <p className="text-neon-lime text-sm font-semibold mb-1">
          {`Distance: ${label}km`}
        </p>
        <p className="text-white text-xs">
          {`Altitude: ${payload[0].value}m`}
        </p>
      </div>
    );
  }
  return null;
};

export default function ElevationGraph() {
  return (
    <div className="w-full h-full flex flex-col">
      <div className="flex justify-between items-center mb-4 px-2">
        <h3 className="text-xl font-bold text-white">Doi Luang Chiang Dao</h3>
        <span className="text-xs text-neon-lime font-mono border border-neon-lime/30 px-2 py-1 rounded">Moderate • 12km</span>
      </div>

      <div className="flex-1 min-h-[200px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{
              top: 10,
              right: 10,
              left: -20,
              bottom: 0,
            }}
          >
            <defs>
              <linearGradient id="colorAltitude" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ccff00" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#ccff00" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
            <XAxis
              dataKey="distance"
              stroke="#666"
              tick={{ fill: '#888', fontSize: 10 }}
              tickLine={false}
              axisLine={false}
              unit="km"
            />
            <YAxis
              stroke="#666"
              tick={{ fill: '#888', fontSize: 10 }}
              tickLine={false}
              axisLine={false}
              domain={['dataMin - 100', 'auto']}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="altitude"
              stroke="#ccff00"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorAltitude)"
            />
            {data.map((entry, index) =>
              entry.label ? (
                <ReferenceDot
                  key={index}
                  x={entry.distance}
                  y={entry.altitude}
                  r={4}
                  fill="#1a2f23"
                  stroke="#fff"
                  strokeWidth={2}
                  label={{ value: entry.label, position: 'top', fill: '#fff', fontSize: 10, dy: -5 }}
                />
              ) : null
            )}
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
