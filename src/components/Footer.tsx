import { BRAND, NAV_ITEMS, buildWhatsAppUrl } from '../data/brandConfig';
import { SafeImage } from './SafeImage';

export function Footer() {
  return (
    <footer className="bg-[#0B0B0B] text-white">
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 sm:py-16 lg:px-10">
        <div className="grid grid-cols-1 gap-10 border-b border-white/12 pb-12 md:grid-cols-12">
          {/* Logo Resmi & Tagline */}
          <div className="md:col-span-5">
            <a
              href="#beranda"
              aria-label={`${BRAND.name} — Kembali ke atas`}
              className="inline-block bg-white px-4 py-1.5"
            >
              <div className="relative h-14 w-[184px] overflow-hidden">
                <SafeImage
                  src={BRAND.assets.logo}
                  alt={`Logo resmi ${BRAND.name}`}
                  className="h-full w-full object-cover object-center mix-blend-multiply"
                  fallbackLabel={BRAND.shortWordmark}
                />
              </div>
            </a>
            <p className="mt-4 text-[11px] font-bold tracking-[0.22em] text-white/85 uppercase">
              {BRAND.tagline}
            </p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/65">
              Buka setiap hari pukul{' '}
              <span className="text-white/90 tabular-nums">{BRAND.operatingHours}</span>.
            </p>
          </div>

          {/* Navigasi */}
          <div className="md:col-span-3">
            <h3 className="text-[11px] font-bold tracking-[0.2em] text-white/55 uppercase">
              Navigasi
            </h3>
            <nav aria-label="Navigasi footer" className="mt-4 flex flex-col gap-2.5">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  className="w-fit text-sm text-white/80 transition-colors hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Kontak Langsung */}
          <div className="md:col-span-4">
            <h3 className="text-[11px] font-bold tracking-[0.2em] text-white/55 uppercase">
              Kontak Langsung
            </h3>
            <div className="mt-4 flex flex-col gap-2.5 text-sm">
              <a
                href={buildWhatsAppUrl(BRAND.defaultBookingMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-fit text-white/80 transition-colors hover:text-white tabular-nums"
              >
                WhatsApp: {BRAND.whatsappNumberDisplay}
              </a>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-fit text-white/80 transition-colors hover:text-white"
              >
                Instagram: {BRAND.instagramHandle}
              </a>
              <p className="text-white/65 tabular-nums">
                Jam Buka: {BRAND.operatingHours} ({BRAND.operatingDays})
              </p>
              <a
                href={BRAND.locationMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 max-w-sm text-xs leading-relaxed text-white/65 transition-colors hover:text-white"
              >
                {BRAND.locationAddress}
              </a>
            </div>
          </div>
        </div>

        {/* Baris Hak Cipta */}
        <div className="flex flex-col items-start justify-between gap-3 pt-7 text-[11px] tracking-[0.14em] text-white/60 uppercase sm:flex-row sm:items-center">
          <p>
            © {BRAND.copyrightYear} {BRAND.name}. HAK CIPTA DILINDUNGI.
          </p>
          <p>{BRAND.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
