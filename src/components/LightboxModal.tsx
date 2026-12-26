import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { PORTFOLIO_ITEMS, buildWhatsAppUrl } from '../data/brandConfig';
import { SafeImage } from './SafeImage';

interface LightboxModalProps {
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function LightboxModal({
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const isOpen = activeIndex !== null;
  const total = PORTFOLIO_ITEMS.length;

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % total);
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + total) % total);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, isOpen, onChangeIndex, onClose, total]);

  if (!isOpen) return null;

  const item = PORTFOLIO_ITEMS[activeIndex];

  const handlePrev = () => onChangeIndex((activeIndex - 1 + total) % total);
  const handleNext = () => onChangeIndex((activeIndex + 1) % total);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Pratinjau foto: ${item.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 sm:p-6 lg:p-10"
      onClick={onClose}
    >
      <div
        className="relative grid w-full max-w-5xl grid-cols-1 overflow-hidden bg-white lg:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Tombol Tutup */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup tampilan foto"
          className="absolute top-3 right-3 z-20 inline-flex h-10 w-10 items-center justify-center bg-[#111111] text-white transition-colors hover:bg-[#333333]"
        >
          <X className="h-5 w-5" strokeWidth={2} />
        </button>

        {/* Area Foto Utuh (tanpa crop) */}
        <div className="relative flex items-center justify-center bg-[#141414] lg:col-span-7">
          <div className="flex h-[52vh] w-full items-center justify-center p-4 sm:h-[62vh] lg:h-[72vh] lg:p-6">
            <SafeImage
              src={item.image}
              alt={item.alt}
              loading="eager"
              fallbackDark
              fallbackLabel={item.title}
              className="max-h-full max-w-full object-contain"
            />
          </div>

          {/* Kontrol Navigasi Foto */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Foto sebelumnya"
            className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-white/95 text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={2} />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Foto berikutnya"
            className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-white/95 text-[#111111] transition-colors hover:bg-[#111111] hover:text-white lg:right-3"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={2} />
          </button>
        </div>

        {/* Panel Keterangan */}
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10">
          <div>
            <p className="text-[11px] font-bold tracking-[0.2em] text-[#525252] uppercase tabular-nums">
              Foto {activeIndex + 1} / {total}
            </p>
            <h3 className="mt-3 font-display text-2xl font-black tracking-[-0.02em] text-[#111111]">
              {item.title}
            </h3>
            <p className="mt-1.5 text-xs font-semibold tracking-[0.06em] text-[#525252]">
              {item.subtitle}
            </p>
            <div className="my-5 h-[1px] w-full bg-black/12" aria-hidden="true" />
            <p className="text-[14px] leading-relaxed text-[#111111]/85">
              {item.description}
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-3">
            <a
              href={buildWhatsAppUrl(item.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 w-full items-center justify-center bg-[#111111] px-5 text-[11px] font-bold tracking-[0.18em] text-white uppercase transition-colors hover:bg-[#333333]"
            >
              Pesan Gaya Ini
            </a>
            <div className="flex items-center justify-between pt-2 text-[11px] font-semibold tracking-[0.12em] text-[#525252] uppercase">
              <button
                type="button"
                onClick={handlePrev}
                className="transition-colors hover:text-[#111111]"
              >
                Sebelumnya
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="transition-colors hover:text-[#111111]"
              >
                Berikutnya
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
