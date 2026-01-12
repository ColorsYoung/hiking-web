import { cn } from '@/lib/utils';
import { RefreshCcw } from 'lucide-react';

const statuses = [
  { id: 1, name: 'Doi Inthanon', status: 'open', lastUpdate: '2m ago' },
  { id: 2, name: 'Phu Kradueng', status: 'crowded', lastUpdate: '10m ago' },
  { id: 3, name: 'Khao Chang Phueak', status: 'closed', lastUpdate: '1h ago' },
];

export default function LiveTrailStatus() {
  return (
    <div className="flex flex-col h-full w-full p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold text-white tracking-wide">Live Status</h3>
        <RefreshCcw className="w-4 h-4 text-neon-lime animate-spin-slow" />
      </div>

      <div className="space-y-4">
        {statuses.map((trail) => (
          <div key={trail.id} className="flex items-center justify-between group cursor-pointer">
            <div className="flex items-center gap-3">
              <span className={cn(
                "w-2 h-2 rounded-full shadow-[0_0_8px]",
                trail.status === 'open' ? "bg-diff-easy shadow-diff-easy/50" :
                  trail.status === 'crowded' ? "bg-diff-medium shadow-diff-medium/50" :
                    "bg-diff-hard shadow-diff-hard/50"
              )} />
              <div className="flex flex-col">
                <span className="text-sm text-gray-200 font-medium group-hover:text-neon-lime transition-colors">{trail.name}</span>
                <span className="text-xs text-gray-500 capitalize">{trail.status}</span>
              </div>
            </div>
            <span className="text-xs text-gray-600 font-mono">{trail.lastUpdate}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
