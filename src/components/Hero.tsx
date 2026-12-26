import { ArrowRight } from 'lucide-react';
import { BRAND, PRIMARY_SERVICE, buildWhatsAppUrl } from '../data/brandConfig';
import { SafeImage } from './SafeImage';

export function Hero() {
  return (
    <section
      id="beranda"
      aria-label="Kampanye utama Teras Barbershop"
      className="relative overflow-hidden bg-white"
    >
      <div className="relative mx-auto flex min-h-[500px] max-w-[1440px] flex-col justify-between px-4 py-10 sm:min-h-[560px] sm:px-6 sm:py-12 lg:min-h-[640px] lg:px-10 lg:py-14">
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

        {/* Komposisi Tengah: Logo Resmi TERAS BARBERSHOP */}
        <div className="animate-fade-up my-10 flex flex-col items-center justify-center border-y border-black/12 py-10 sm:my-12 sm:py-14 lg:py-16">
          <h1 className="sr-only">
            {BRAND.name} — {BRAND.tagline}
          </h1>

          <div className="relative aspect-[2.6/1] w-full max-w-[320px] overflow-hidden sm:max-w-[460px] lg:max-w-[600px] xl:max-w-[680px]">
            <SafeImage
              src={BRAND.assets.logo}
              alt={`Logo resmi ${BRAND.name} — ${BRAND.tagline}`}
              loading="eager"
              decoding="sync"
              className="h-full w-full object-cover object-center mix-blend-multiply"
              fallbackLabel={BRAND.name}
            />
          </div>

          <p className="mt-5 text-center text-[11px] font-semibold tracking-[0.2em] text-[#525252] uppercase tabular-nums sm:mt-7 sm:text-xs">
            {PRIMARY_SERVICE.name} {PRIMARY_SERVICE.priceDisplay} ·{' '}
            {PRIMARY_SERVICE.guaranteeLabel}
          </p>
        </div>

        {/* Baris Bawah: Deskripsi, CTA Utama & Info Harga */}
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
