import { ArrowRight } from 'lucide-react';
import { BRAND, PRIMARY_SERVICE, buildWhatsAppUrl } from '../data/brandConfig';

export function Hero() {
  return (
    <section
      id="beranda"
      aria-label="Kampanye utama Teras Barbershop"
      className="relative overflow-hidden bg-[#EBEAE7]"
    >
      <div className="relative mx-auto flex min-h-[500px] max-w-[1440px] flex-col justify-between px-4 py-10 sm:min-h-[580px] sm:px-6 sm:py-12 lg:min-h-[660px] lg:px-10 lg:py-14">
        {/* Baris Label Atas Editorial */}
        <div className="flex items-start justify-between gap-6">
          <div className="animate-fade-up max-w-[260px]">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#111111] uppercase">
              Pengalaman
              <br />
              Grooming Pria
              <br />
              Modern.
            </p>
            <div className="mt-3 h-[2px] w-10 bg-[#111111]" aria-hidden="true" />
          </div>

          <div className="hidden text-right sm:block">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#111111] uppercase tabular-nums">
              {BRAND.operatingDays} · {BRAND.operatingHours}
            </p>
            <p className="mt-1 text-[11px] font-medium tracking-[0.14em] text-[#525252] uppercase tabular-nums">
              {PRIMARY_SERVICE.name} {PRIMARY_SERVICE.priceDisplay}
            </p>
          </div>
        </div>

        {/* Komposisi Tengah: Tipografi Oversized TERAS Tanpa Foto */}
        <div className="animate-fade-up my-10 border-y border-black/15 py-6 sm:my-12 sm:py-10 lg:py-12">
          <h1
            className="w-full select-none text-center font-display text-[23vw] font-black leading-[0.86] tracking-[-0.045em] text-[#0E0E0E] sm:text-[21vw] lg:text-[220px] xl:text-[260px]"
            aria-label={`${BRAND.name} — ${BRAND.tagline}`}
          >
            {BRAND.shortWordmark}
          </h1>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11px] font-semibold tracking-[0.22em] text-[#525252] uppercase sm:mt-7 sm:text-xs">
            <span className="text-[#111111]">{BRAND.name}</span>
            <span aria-hidden="true">·</span>
            <span>{BRAND.tagline}</span>
            <span className="hidden sm:inline" aria-hidden="true">
              ·
            </span>
            <span className="hidden sm:inline tabular-nums">
              {PRIMARY_SERVICE.priceDisplay} · {PRIMARY_SERVICE.guaranteeLabel}
            </span>
          </div>
        </div>

        {/* Baris Bawah: Deskripsi, CTA Utama & Info Harga Mobile */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-md">
            <p className="text-[14px] leading-relaxed text-[#111111]/80 sm:text-[15px]">
              Temukan gaya rambut terbaikmu bersama Teras Barbershop. Detail, presisi,
              dan kenyamanan dalam setiap potongan.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-5">
              <a
                href={buildWhatsAppUrl(BRAND.heroBookingMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center bg-[#111111] px-7 text-[11px] font-bold tracking-[0.18em] text-white uppercase whitespace-nowrap transition-colors duration-150 hover:bg-[#333333]"
              >
                Pesan Potong Rambut
              </a>
              <a
                href="#hasil-potong"
                className="group inline-flex h-11 items-center gap-2 border-b border-[#111111] text-[11px] font-bold tracking-[0.16em] text-[#111111] uppercase whitespace-nowrap transition-colors duration-150 hover:border-[#525252] hover:text-[#525252]"
              >
                <span>Lihat Hasil Potong</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          <div className="text-left sm:text-right">
            <p className="text-[11px] font-bold tracking-[0.22em] text-[#111111] uppercase">
              {BRAND.tagline}
            </p>
            <p className="mt-1 text-xs font-medium text-[#525252] tabular-nums">
              {PRIMARY_SERVICE.priceDisplay} · {PRIMARY_SERVICE.guaranteeLabel}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
