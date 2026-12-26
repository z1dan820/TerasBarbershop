import { useState } from 'react';
import { ArrowUpRight, Check, Clock, Copy, Instagram, MapPin, MessageCircle } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/brandConfig';

export function ContactSection() {
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyNumber = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.whatsappNumberDisplay);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2200);
    } catch {
      setCopiedPhone(false);
    }
  };

  return (
    <section
      id="kontak"
      aria-labelledby="kontak-judul"
      className="bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Kolom Kiri: Judul & Identitas */}
          <div className="lg:col-span-5">
            <p className="text-[11px] font-bold tracking-[0.22em] text-[#525252] uppercase">
              Kontak &amp; Jam Buka
            </p>
            <h2
              id="kontak-judul"
              className="mt-2 font-display text-[clamp(1.85rem,3vw,2.75rem)] font-black leading-[1.05] tracking-[-0.02em] text-[#111111] uppercase [text-wrap:balance]"
            >
              Hubungi {BRAND.name}.
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-[1.7] text-[#525252]">
              Punya pertanyaan soal gaya rambut atau ingin memastikan jam kedatangan?
              Silakan hubungi kami langsung melalui WhatsApp atau Instagram.
            </p>
          </div>

          {/* Kolom Kanan: Grid Info Kontak Bersih */}
          <div className="grid grid-cols-1 divide-y divide-black/12 border-y border-black/12 sm:grid-cols-2 sm:divide-y-0 lg:col-span-7">
            {/* Jam Operasional */}
            <div className="flex flex-col justify-between py-7 sm:border-r sm:border-b sm:border-black/12 sm:pr-8 sm:py-8">
              <div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.18em] text-[#525252] uppercase">
                <Clock className="h-3.5 w-3.5 text-[#111111]" strokeWidth={2} aria-hidden="true" />
                <span>Jam Operasional</span>
              </div>
              <div className="mt-4">
                <p className="font-display text-2xl font-extrabold tracking-[-0.01em] text-[#111111] tabular-nums">
                  {BRAND.operatingHours}
                </p>
                <p className="mt-1 text-sm text-[#525252]">{BRAND.operatingDays}</p>
              </div>
            </div>

            {/* WhatsApp */}
            <div className="flex flex-col justify-between py-7 sm:border-b sm:border-black/12 sm:pl-8 sm:py-8">
              <div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.18em] text-[#525252] uppercase">
                <MessageCircle className="h-3.5 w-3.5 text-[#111111]" strokeWidth={2} aria-hidden="true" />
                <span>WhatsApp</span>
              </div>
              <div className="mt-4">
                <a
                  href={buildWhatsAppUrl(BRAND.defaultBookingMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-display text-2xl font-extrabold tracking-[-0.01em] text-[#111111] tabular-nums transition-colors hover:text-[#525252]"
                >
                  <span>{BRAND.whatsappNumberDisplay}</span>
                  <ArrowUpRight className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                </a>
                <div className="mt-2">
                  <button
                    type="button"
                    onClick={handleCopyNumber}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#525252] transition-colors hover:text-[#111111]"
                  >
                    {copiedPhone ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#111111]" strokeWidth={2.5} aria-hidden="true" />
                        <span className="text-[#111111]">Nomor tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                        <span>Salin nomor</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Instagram */}
            <div className="flex flex-col justify-between py-7 sm:border-r sm:border-black/12 sm:pr-8 sm:py-8">
              <div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.18em] text-[#525252] uppercase">
                <Instagram className="h-3.5 w-3.5 text-[#111111]" strokeWidth={2} aria-hidden="true" />
                <span>Instagram</span>
              </div>
              <div className="mt-4">
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-display text-xl font-extrabold tracking-[-0.01em] text-[#111111] transition-colors hover:text-[#525252]"
                >
                  <span>{BRAND.instagramHandle}</span>
                  <ArrowUpRight className="h-5 w-5 shrink-0" strokeWidth={2} aria-hidden="true" />
                </a>
                <p className="mt-1 text-sm text-[#525252]">
                  Ikuti pembaruan hasil potongan kami.
                </p>
              </div>
            </div>

            {/* Lokasi / Alamat */}
            <div className="flex flex-col justify-between py-7 sm:pl-8 sm:py-8">
              <div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.18em] text-[#525252] uppercase">
                <MapPin className="h-3.5 w-3.5 text-[#111111]" strokeWidth={2} aria-hidden="true" />
                <span>Lokasi</span>
              </div>
              <div className="mt-4">
                <p className="text-[14px] leading-relaxed text-[#111111]/85">
                  {BRAND.locationAddress}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
                  <a
                    href={BRAND.locationMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 border-b border-[#111111] pb-0.5 text-[11px] font-bold tracking-[0.14em] text-[#111111] uppercase transition-colors hover:border-[#525252] hover:text-[#525252]"
                  >
                    <span>Buka di Google Maps</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                  </a>
                  <a
                    href={buildWhatsAppUrl(
                      'Halo Teras Barbershop, saya ingin menanyakan patokan lokasi barbershop di Perumahan BTN Papan Lestari.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-semibold tracking-[0.12em] text-[#525252] uppercase transition-colors hover:text-[#111111]"
                  >
                    <span>Tanya Rute WA</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
