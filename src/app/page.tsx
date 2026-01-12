import Hero from "@/components/Hero";
import TrailFilters from "@/components/TrailFilters";
import LiveTrailStatus from "@/components/widgets/LiveTrailStatus";
import WeatherAlert from "@/components/widgets/WeatherAlert";
import FeaturedExpedition from "@/components/widgets/FeaturedExpedition";
import ElevationGraph from "@/components/ElevationGraph";
import BuddyPulse from "@/components/BuddyPulse";
import BadgeGrid from "@/components/BadgeGrid";
import MobileFooter from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen pb-24 bg-forest-dark selection:bg-neon-lime selection:text-forest-dark">
      <Hero />

      <div className="relative z-20 -mt-10 px-4 md:px-8 max-w-7xl mx-auto space-y-8">
        <TrailFilters />

        {/* Bento Grid Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 auto-rows-[minmax(180px,auto)]">
          {/* Featured Expedition - Large Box (2x2 on Desktop) */}
          <div className="md:col-span-2 md:row-span-2 glass-panel rounded-3xl overflow-hidden glass-panel-hover md:min-h-[400px]">
            <FeaturedExpedition />
          </div>

          {/* Live Status */}
          <div className="glass-panel rounded-3xl glass-panel-hover">
            <LiveTrailStatus />
          </div>

          {/* Weather Alert */}
          <div className="glass-panel rounded-3xl glass-panel-hover">
            <WeatherAlert />
          </div>

          {/* Elevation Graph */}
          <div className="md:col-span-2 glass-panel rounded-3xl p-4 glass-panel-hover min-h-[300px]">
            <ElevationGraph />
          </div>

          {/* Buddy Pulse */}
          <div className="glass-panel rounded-3xl glass-panel-hover">
            <BuddyPulse />
          </div>

          {/* Badges */}
          <div className="md:col-span-3 glass-panel rounded-3xl mt-4 glass-panel-hover">
            <div className="p-4 border-b border-white/10">
              <h3 className="text-lg font-bold text-white">Digital Passport</h3>
            </div>
            <BadgeGrid />
          </div>
        </div>
      </div>

      <MobileFooter />
    </main>
  );
}
