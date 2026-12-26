import { ArrowRight } from 'lucide-react';
import { BRAND, PRIMARY_SERVICE, buildWhatsAppUrl } from '../data/brandConfig';

export function CtaBanner() {
  return (
    <section
      aria-labelledby="cta-judul"
      className="w-full bg-[#0E0E0E] py-20 text-white sm:py-24 lg:py-28"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-10 px-4 sm:px-6 lg:flex-row lg:items-end lg:px-10">
        <div className="max-w-2xl">
          <div className="h-[2px] w-12 bg-white" aria-hidden="true" />
          <h2
            id="cta-judul"
            className="mt-6 font-display text-[clamp(2rem,4vw,3.5rem)] font-black leading-[1.02] tracking-[-0.025em] text-white uppercase [text-wrap:balance]"
          >
            Siap Tampil Lebih Segar?
          </h2>
          <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-white/75">
            Potongan berikutnya dimulai di sini. Jadwalkan kunjungan Anda di Teras
            Barbershop — {PRIMARY_SERVICE.name} {PRIMARY_SERVICE.priceDisplay} dengan{' '}
            {PRIMARY_SERVICE.guaranteeLabel.toLowerCase()}.
          </p>
        </div>

        <a
          href={buildWhatsAppUrl(BRAND.defaultBookingMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex h-12 shrink-0 items-center justify-center gap-2.5 bg-white px-8 text-[11px] font-bold tracking-[0.18em] text-[#111111] uppercase whitespace-nowrap transition-colors duration-150 hover:bg-[#E5E5E3]"
        >
          <span>Pesan Jadwal Anda</span>
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </a>
      </div>
    </section>
  );
}
