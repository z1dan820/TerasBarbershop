import { ArrowRight } from 'lucide-react';
import { PILLAR_ITEMS } from '../data/brandConfig';
import { SafeImage } from './SafeImage';

interface PillarStripProps {
  onSelectPortfolio: (index: number) => void;
}

export function PillarStrip({ onSelectPortfolio }: PillarStripProps) {
  return (
    <section
      aria-label="Keunggulan Teras Barbershop"
      className="w-full bg-[#0E0E0E] text-white"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 divide-y divide-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">
        {PILLAR_ITEMS.map((pillar) => (
          <button
            key={pillar.id}
            type="button"
            onClick={() => onSelectPortfolio(pillar.portfolioIndex)}
            className="group flex items-center gap-5 px-6 py-7 text-left transition-colors duration-200 hover:bg-[#1B1B1B] sm:px-8 lg:gap-6 lg:px-10 lg:py-9"
          >
            <div className="h-24 w-24 shrink-0 overflow-hidden bg-[#222222] sm:h-28 sm:w-28">
              <SafeImage
                src={pillar.image}
                alt={pillar.alt}
                objectPosition={pillar.objectPosition}
                fallbackDark
                fallbackLabel={pillar.title}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            <div className="min-w-0 flex-1">
              <h2 className="font-display text-lg font-extrabold tracking-[0.06em] text-white uppercase sm:text-xl">
                {pillar.title}
              </h2>
              <p className="mt-1.5 text-[13px] leading-relaxed text-white/75">
                {pillar.description}
              </p>
              <span className="mt-3 inline-flex items-center gap-1.5 border-b border-white/40 pb-0.5 text-[11px] font-semibold tracking-[0.16em] text-white uppercase transition-colors group-hover:border-white">
                <span>Lihat Detail</span>
                <ArrowRight
                  className="h-3 w-3 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
