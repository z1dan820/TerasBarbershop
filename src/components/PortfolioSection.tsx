import { Expand } from 'lucide-react';
import { BRAND, PORTFOLIO_ITEMS } from '../data/brandConfig';
import { SafeImage } from './SafeImage';

interface PortfolioSectionProps {
  onOpenLightbox: (index: number) => void;
}

export function PortfolioSection({ onOpenLightbox }: PortfolioSectionProps) {
  return (
    <section
      id="hasil-potong"
      aria-labelledby="hasil-potong-judul"
      className="bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Header Bagian */}
        <div className="flex flex-col justify-between gap-4 border-b border-black/12 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-bold tracking-[0.22em] text-[#525252] uppercase">
              Hasil Potong
            </p>
            <h2
              id="hasil-potong-judul"
              className="mt-2 font-display text-[clamp(1.85rem,3vw,2.75rem)] font-black tracking-[-0.02em] text-[#111111] uppercase [text-wrap:balance]"
            >
              Potongan Rapi. Tampilan Segar.
            </h2>
          </div>

          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center border-b border-[#111111] pb-1 text-[11px] font-bold tracking-[0.16em] text-[#111111] uppercase whitespace-nowrap shrink-0 transition-colors hover:border-[#525252] hover:text-[#525252] self-start sm:self-auto"
          >
            Lihat di Instagram
          </a>
        </div>

        {/* Grid 3 Kolom Foto Asli */}
        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-8">
          {PORTFOLIO_ITEMS.map((item, idx) => (
            <article key={item.id} className="group flex flex-col">
              <button
                type="button"
                onClick={() => onOpenLightbox(idx)}
                aria-label={`Perbesar foto ${item.title}`}
                className="relative aspect-square w-full overflow-hidden border border-black/8 bg-white text-left focus-visible:outline-2 focus-visible:outline-[#111111]"
              >
                <SafeImage
                  src={item.image}
                  alt={item.alt}
                  objectPosition={item.objectPosition}
                  fallbackLabel={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex items-end justify-end bg-gradient-to-t from-black/35 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                >
                  <span className="inline-flex items-center gap-1.5 bg-[#111111] px-3 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-white uppercase">
                    <Expand className="h-3.5 w-3.5" strokeWidth={1.8} />
                    <span>Perbesar</span>
                  </span>
                </div>
              </button>

              <div className="mt-4 flex flex-col gap-1 border-b border-black/10 pb-4">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-[17px] font-bold tracking-[-0.01em] text-[#111111]">
                    {item.title}
                  </h3>
                  <span className="shrink-0 text-xs font-semibold tracking-[0.12em] text-[#525252] tabular-nums">
                    {item.index}
                  </span>
                </div>
                <p className="text-[13px] text-[#525252]">{item.subtitle}</p>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 text-xs text-[#525252]">
          Seluruh foto di atas merupakan dokumentasi hasil potongan asli Teras Barbershop.
          Klik gambar untuk melihat ukuran penuh.
        </p>
      </div>
    </section>
  );
}
