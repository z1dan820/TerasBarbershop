import { Check, ArrowRight } from 'lucide-react';
import { BRAND, PRIMARY_SERVICE, buildWhatsAppUrl } from '../data/brandConfig';

export function ServicesSection() {
  return (
    <section
      id="layanan"
      aria-labelledby="layanan-judul"
      className="border-t border-black/8 bg-[#F2F2F0] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Header Bagian */}
        <div className="max-w-xl">
          <p className="text-[11px] font-bold tracking-[0.22em] text-[#525252] uppercase">
            Layanan Kami
          </p>
          <h2
            id="layanan-judul"
            className="mt-2 font-display text-[clamp(1.85rem,3vw,2.75rem)] font-black tracking-[-0.02em] text-[#111111] uppercase [text-wrap:balance]"
          >
            Temukan Gayamu.
          </h2>
        </div>

        {/* Kartu Penawaran Tunggal Bergaya Editorial */}
        <div className="mt-10 grid grid-cols-1 border border-black/12 bg-white lg:mt-12 lg:grid-cols-12">
          {/* Blok Harga Utama */}
          <div className="flex flex-col justify-between border-b border-black/10 p-8 sm:p-10 lg:col-span-5 lg:border-r lg:border-b-0 lg:p-12">
            <div>
              <p className="text-[11px] font-bold tracking-[0.2em] text-[#525252] uppercase">
                Layanan Utama
              </p>
              <h3 className="mt-3 font-display text-3xl font-black tracking-[-0.02em] text-[#111111] uppercase sm:text-4xl">
                {PRIMARY_SERVICE.name}
              </h3>
              <div className="mt-5 h-[2px] w-12 bg-[#111111]" aria-hidden="true" />
            </div>

            <div className="mt-10 lg:mt-16">
              <p className="font-display text-[clamp(2.5rem,4vw,3.75rem)] font-black leading-none tracking-[-0.03em] text-[#111111] tabular-nums">
                {PRIMARY_SERVICE.priceDisplay}
              </p>
              <p className="mt-3 text-sm font-bold tracking-[0.1em] text-[#111111] uppercase">
                Termasuk {PRIMARY_SERVICE.guaranteeLabel}
              </p>
            </div>
          </div>

          {/* Rincian Layanan & Tombol Booking */}
          <div className="flex flex-col justify-between p-8 sm:p-10 lg:col-span-7 lg:p-12">
            <div>
              <p className="max-w-xl text-[15px] leading-[1.7] text-[#111111]/80">
                {PRIMARY_SERVICE.summary}
              </p>

              <ul className="mt-8 grid grid-cols-1 gap-4 border-t border-black/10 pt-8 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-5">
                {PRIMARY_SERVICE.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#111111]"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <span className="text-[14px] leading-relaxed text-[#111111]/80">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10 flex flex-col gap-4 border-t border-black/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
              <a
                href={buildWhatsAppUrl(PRIMARY_SERVICE.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-12 items-center justify-center gap-2.5 bg-[#111111] px-7 text-[11px] font-bold tracking-[0.18em] text-white uppercase whitespace-nowrap transition-colors duration-150 hover:bg-[#333333]"
              >
                <span>Pesan Haircut Sekarang</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <p className="text-xs font-medium text-[#525252] tabular-nums">
                {BRAND.operatingDays} · {BRAND.operatingHours}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
