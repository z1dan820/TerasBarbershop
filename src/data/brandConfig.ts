export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface PortfolioItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  alt: string;
  objectPosition: string;
  whatsappMessage: string;
}

export interface PillarItem {
  id: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  objectPosition: string;
  portfolioIndex: number;
}

export interface ServiceItem {
  id: string;
  name: string;
  priceDisplay: string;
  guaranteeLabel: string;
  summary: string;
  highlights: string[];
  whatsappMessage: string;
}

export const BRAND = {
  name: 'TERAS BARBERSHOP',
  shortWordmark: 'TERAS',
  tagline: 'SOLUSI JADI GANTENG',
  announcement: 'GAYA ANDA, PRIORITAS KAMI',
  operatingHours: '09:00 – 22:00',
  operatingDays: 'Setiap Hari',
  whatsappNumberDisplay: '085696509586',
  whatsappNumberRaw: '6285696509586',
  instagramHandle: '@teras_barbershop_',
  instagramUrl: 'https://www.instagram.com/teras_barbershop_/',
  locationAddress:
    "Perumahan Arunica Hartacu, Jalan ke,ne madinging, Blok I No.30, Je'nemadinging, Kec. Pattallassang, Kabupaten Gowa, Sulawesi Selatan 92171, Indonesia",
  locationMapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    "Perumahan Arunica Hartacu, Je'nemadinging, Kec. Pattallassang, Kabupaten Gowa, Sulawesi Selatan 92171, Indonesia"
  )}`,
  copyrightYear: 2026,
  assets: {
    logo: '/assets/aistudio/IMG_20261226_185556_584_5c8f3b65.jpg',
  },
  defaultBookingMessage:
    'Halo Teras Barbershop, saya ingin bertanya dan melakukan booking untuk potong rambut.',
  heroBookingMessage:
    'Halo Teras Barbershop, saya ingin booking potong rambut (Haircut Rp 25.000). Mohon info jadwal yang tersedia.',
};

export function buildWhatsAppUrl(message: string = BRAND.defaultBookingMessage): string {
  return `https://wa.me/${BRAND.whatsappNumberRaw}?text=${encodeURIComponent(message)}`;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'beranda', label: 'Beranda', href: '#beranda' },
  { id: 'tentang', label: 'Tentang', href: '#tentang' },
  { id: 'hasil-potong', label: 'Hasil Potong', href: '#hasil-potong' },
  { id: 'layanan', label: 'Layanan', href: '#layanan' },
  { id: 'kontak', label: 'Kontak', href: '#kontak' },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'low-taper-textured-crop',
    index: '01',
    title: 'Taper Fade Tekstur Rapi',
    subtitle: 'Gradasi samping bersih · Bagian atas bertekstur',
    description:
      'Gradasi halus di area samping dan sekitar telinga dengan volume atas yang ditata natural sehingga tampak bersih dari berbagai sudut.',
    image: '/assets/aistudio/IMG_20261226_185608_123_1058a7f8.jpg',
    alt: 'Hasil potong rambut pria gaya Taper Fade dengan bagian atas bertekstur rapi tampak samping kiri di Teras Barbershop',
    objectPosition: '58% 62%',
    whatsappMessage:
      'Halo Teras Barbershop, saya ingin booking potong rambut dengan referensi gaya "Taper Fade Tekstur Rapi" (Foto 01).',
  },
  {
    id: 'textured-messy-fade',
    index: '02',
    title: 'Fade Bertekstur Modern',
    subtitle: 'Volume atas dinamis · Kontur samping tegas',
    description:
      'Potongan samping tipis rapi dipadukan tekstur rambut atas yang lebih ekspresif untuk tampilan segar, santai, dan tetap proporsional.',
    image: '/assets/aistudio/IMG_20261226_185603_532_d3b13883.jpg',
    alt: 'Hasil potong rambut pria gaya Fade Bertekstur Modern dengan gradasi samping halus dan volume atas dinamis di Teras Barbershop',
    objectPosition: '66% 58%',
    whatsappMessage:
      'Halo Teras Barbershop, saya ingin booking potong rambut dengan referensi gaya "Fade Bertekstur Modern" (Foto 02).',
  },
  {
    id: 'mid-taper-lineup',
    index: '03',
    title: 'Mid Taper Line-Up',
    subtitle: 'Garis pelipis tajam · Siluet pendek bersih',
    description:
      'Siluet pendek yang rapi dengan garis pelipis tegas dan gradasi mulus di belakang telinga, ideal untuk penampilan rapi setiap hari.',
    image: '/assets/aistudio/IMG_20261226_185606_021_0e1a137b.jpg',
    alt: 'Hasil potong rambut pria gaya Mid Taper Line-Up dengan garis pelipis tajam tampak samping kanan di Teras Barbershop',
    objectPosition: '56% 62%',
    whatsappMessage:
      'Halo Teras Barbershop, saya ingin booking potong rambut dengan referensi gaya "Mid Taper Line-Up" (Foto 03).',
  },
];

export const PILLAR_ITEMS: PillarItem[] = [
  {
    id: 'presisi',
    title: 'PRESISI',
    description: 'Detail potongan dan gradasi yang diperhatikan.',
    image: PORTFOLIO_ITEMS[0].image,
    alt: 'Detail presisi potongan rambut Teras Barbershop',
    objectPosition: '56% 60%',
    portfolioIndex: 0,
  },
  {
    id: 'gaya',
    title: 'GAYA',
    description: 'Gaya yang menyesuaikan bentuk dan karakter.',
    image: PORTFOLIO_ITEMS[1].image,
    alt: 'Variasi gaya rambut pria modern Teras Barbershop',
    objectPosition: '66% 56%',
    portfolioIndex: 1,
  },
  {
    id: 'percaya-diri',
    title: 'PERCAYA DIRI',
    description: 'Tampilan lebih rapi dan siap menghadapi hari.',
    image: PORTFOLIO_ITEMS[2].image,
    alt: 'Hasil potong rapi yang meningkatkan rasa percaya diri di Teras Barbershop',
    objectPosition: '56% 60%',
    portfolioIndex: 2,
  },
];

export const PRIMARY_SERVICE: ServiceItem = {
  id: 'haircut',
  name: 'Haircut',
  priceDisplay: 'Rp 25.000',
  guaranteeLabel: 'Garansi 2 Hari',
  summary:
    'Layanan potong rambut pria yang mengutamakan kerapian, kesesuaian bentuk kepala, dan detail gradasi bersih dengan harga yang transparan.',
  highlights: [
    'Konsultasi singkat gaya rambut sesuai bentuk wajah dan karakter.',
    'Eksekusi potongan rapi dengan perhatian pada gradasi dan garis tepi.',
    'Garansi 2 hari untuk perapian ulang apabila hasil dirasa kurang sesuai.',
    'Tarif transparan tanpa biaya tersembunyi.',
  ],
  whatsappMessage:
    'Halo Teras Barbershop, saya ingin booking layanan Haircut Rp 25.000 (Garansi 2 Hari). Apakah tersedia jadwal hari ini?',
};
