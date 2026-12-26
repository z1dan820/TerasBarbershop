import { ArrowRight } from 'lucide-react';
import { BRAND, PRIMARY_SERVICE } from '../data/brandConfig';

export function AboutSection() {
  return (
    <section
      id="tentang"
      aria-labelledby="tentang-judul"
      className="w-full border-b border-black/8 bg-[#E4E3E0]"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-4 py-20 sm:px-6 sm:py-24 lg:grid-cols-12 lg:items-end lg:gap-16 lg:px-10 lg:py-28">
        {/* Kolom Kiri: Label & Judul Utama */}
        <div className="lg:col-span-7">
          <p className="text-[11px] font-bold tracking-[0.22em] text-[#525252] uppercase">
            Tentang Teras
          </p>
          <div className="mt-3 h-[2px] w-10 bg-[#111111]" aria-hidden="true" />

          <h2
            id="tentang-judul"
            className="mt-6 font-display text-[clamp(2.1rem,4vw,3.5rem)] font-black leading-[1.01] tracking-[-0.025em] text-[#111111] uppercase [text-wrap:balance]"
          >
            Lebih dari Sekadar Potong Rambut.
          </h2>
        </div>

        {/* Kolom Kanan: Narasi & Aksi */}
        <div className="flex flex-col items-start lg:col-span-5">
          <p className="max-w-md text-[15px] leading-[1.75] text-[#111111]/85 sm:text-[16px]">
            Teras Barbershop hadir sebagai tempat untuk mendapatkan pengalaman grooming
            yang nyaman dan hasil potongan rambut yang sesuai dengan karakter setiap
            pelanggan.
          </p>

          <p className="mt-5 text-[11px] font-semibold tracking-[0.16em] text-[#525252] uppercase tabular-nums">
            {PRIMARY_SERVICE.name} {PRIMARY_SERVICE.priceDisplay} ·{' '}
            {PRIMARY_SERVICE.guaranteeLabel} · {BRAND.operatingHours}
          </p>

          <div className="mt-8">
            <a
              href="#layanan"
              className="group inline-flex h-11 items-center gap-2.5 bg-[#111111] px-7 text-[11px] font-bold tracking-[0.18em] text-white uppercase whitespace-nowrap transition-colors duration-150 hover:bg-[#333333]"
            >
              <span>Lihat Layanan</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
