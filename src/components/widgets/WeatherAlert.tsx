import { CloudLightning, Wind } from 'lucide-react';

export default function WeatherAlert() {
  return (
    <div className="relative flex flex-col h-full w-full p-6 overflow-hidden">
      {/* Background accent */}
      <div className="absolute -right-10 -top-10 w-40 h-40 bg-diff-hard/10 rounded-full blur-3xl" />

      <div className="flex justify-between items-start mb-2 relative z-10">
        <h3 className="text-xl font-bold text-white tracking-wide">Weather Alert</h3>
        <CloudLightning className="w-6 h-6 text-diff-medium" />
      </div>

      <div className="flex-1 flex flex-col justify-center gap-2 relative z-10">
        <div className="flex items-center gap-3">
          <Wind className="w-8 h-8 text-gray-400" />
          <div>
            <span className="text-3xl font-bold text-white">45</span>
            <span className="text-sm text-gray-400 ml-1">km/h</span>
          </div>
        </div>
        <p className="text-sm text-diff-medium font-medium border-l-2 border-diff-medium pl-3 mt-2">
          Heavy winds reported at Doi Chiang Dao. Summit approach not advised.
        </p>
      </div>
    </div>
  );
}
