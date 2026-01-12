'use client';

import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

export default function FeaturedExpedition() {
  return (
    <div className="relative h-full w-full group overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/thai-mist.png"
          alt="Featured Expedition"
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-dark via-forest-dark/50 to-transparent" />
      </div>

      <div className="absolute bottom-0 left-0 p-6 z-10 w-full">
        <span className="inline-block px-2 py-1 bg-neon-lime text-forest-dark text-[10px] uppercase font-bold tracking-wider mb-2 rounded-sm">
          Featured
        </span>
        <h3 className="text-2xl font-bold text-white mb-1 leading-tight">The Forgotten Ridge</h3>
        <p className="text-sm text-gray-300 mb-4 line-clamp-2">
          Join the expedition to uncover the hidden limestone paths of Krabi's ancient peaks.
        </p>

        <button className="flex items-center gap-2 text-sm text-neon-lime font-medium group/btn">
          View Itinerary
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
        </button>
      </div>
    </div>
  );
}
