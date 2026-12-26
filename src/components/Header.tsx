import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND, NAV_ITEMS, buildWhatsAppUrl } from '../data/brandConfig';
import { SafeImage } from './SafeImage';

interface HeaderProps {
  activeSection: string;
}

export function Header({ activeSection }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <div className="sticky top-0 z-40 w-full">
      {/* Pita Pengumuman Atas */}
      <div className="bg-[#0B0B0B] text-white">
        <div className="mx-auto flex h-7 max-w-[1440px] items-center justify-center px-4 sm:px-6 lg:px-10">
          <p className="text-[11px] font-semibold tracking-[0.22em] text-white/95 uppercase whitespace-nowrap">
            {BRAND.announcement}
          </p>
        </div>
      </div>

      {/* Header Navigasi 3 Zona */}
      <header
        className={`w-full border-b transition-colors duration-200 ${
          isScrolled
            ? 'border-black/12 bg-white/98 backdrop-blur-sm'
            : 'border-black/8 bg-white'
        }`}
      >
        <div className="mx-auto flex h-15 max-w-[1440px] items-center justify-between gap-6 px-4 sm:px-6 lg:h-[68px] lg:gap-8 lg:px-10">
          {/* Zona 1: Logo Resmi */}
          <a
            href="#beranda"
            aria-label={`${BRAND.name} — Kembali ke Beranda`}
            className="flex shrink-0 items-center whitespace-nowrap"
          >
            <div className="relative h-10 w-[124px] overflow-hidden sm:h-11 sm:w-[138px]">
              <SafeImage
                src={BRAND.assets.logo}
                alt={`Logo resmi ${BRAND.name} — ${BRAND.tagline}`}
                loading="eager"
                className="h-full w-full object-cover object-center mix-blend-multiply"
                fallbackLabel={BRAND.shortWordmark}
              />
            </div>
          </a>

          {/* Zona 2: Navigasi Desktop */}
          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-7 lg:flex xl:gap-9"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`group relative py-1 text-[12px] font-semibold tracking-[0.14em] uppercase whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive ? 'text-[#111111]' : 'text-[#525252] hover:text-[#111111]'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#111111] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zona 3: Aksi Utama & Menu Mobile */}
          <div className="flex shrink-0 items-center gap-3">
            <a
              href={buildWhatsAppUrl(BRAND.heroBookingMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-10 items-center justify-center bg-[#111111] px-5 text-[11px] font-bold tracking-[0.16em] text-white uppercase whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#333333] sm:inline-flex"
            >
              Pesan Sekarang
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              aria-expanded={mobileMenuOpen}
              aria-controls="menu-mobile"
              className="inline-flex h-10 w-10 items-center justify-center text-[#111111] transition-colors hover:bg-[#F2F2F0] lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" strokeWidth={2} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={2} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Drawer Menu Mobile */}
      {mobileMenuOpen && (
        <div
          id="menu-mobile"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi"
          className="fixed inset-0 top-[88px] z-50 flex flex-col justify-between bg-white px-6 py-8 lg:hidden"
        >
          <nav aria-label="Navigasi mobile" className="flex flex-col divide-y divide-black/10">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={handleNavClick}
                  className={`flex items-center justify-between py-4 font-display text-xl font-bold tracking-[0.04em] uppercase transition-colors ${
                    isActive ? 'text-[#111111]' : 'text-[#525252] hover:text-[#111111]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`h-[2px] w-6 transition-opacity ${
                      isActive ? 'bg-[#111111] opacity-100' : 'bg-[#111111] opacity-20'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="border-t border-black/10 pt-6">
            <a
              href={buildWhatsAppUrl(BRAND.heroBookingMessage)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleNavClick}
              className="flex h-12 w-full items-center justify-center bg-[#111111] px-6 text-xs font-bold tracking-[0.18em] text-white uppercase transition-colors hover:bg-[#333333]"
            >
              Pesan Sekarang
            </a>
            <div className="mt-4 flex items-center justify-between text-xs text-[#525252] tabular-nums">
              <span>Buka {BRAND.operatingHours}</span>
              <span>{BRAND.whatsappNumberDisplay}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
