export const SITE = {
  name: 'arafiandika',
  brand: 'arafiandika',
  tagline: 'Web & Mobile Developer',
  description:
    'Web & Mobile Developer yang sedang mendalami pengembangan fullstack. Portofolio proyek dan catatan belajar.',
  lang: 'id',
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Work', href: '/work' },
  { label: 'Blog', href: '/blog' },
  { label: 'About', href: '/about' },
] as const;

export interface SocialLink {
  label: string;
  href: string;
  /** Teks yang ditampilkan di halaman About */
  handle: string;
  /** true = buka di tab baru */
  external: boolean;
}

/** GANTI placeholder di bawah dengan akun asli sebelum deploy. */
export const SOCIAL_LINKS: Record<'linkedin' | 'github' | 'email' | 'rss', SocialLink> = {
  linkedin: {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/a-rafi-andika-putra-07ab11289/',
    handle: 'linkedin.com/in/a-rafi-andika-putra',
    external: true,
  },
  github: {
    label: 'GitHub',
    href: 'https://github.com/arafiandikasaputra-design',
    handle: 'github.com/arafiandikasaputra-design',
    external: true,
  },
  email: {
    label: 'Email',
    href: 'raffiandika016@gmail.com',
    handle: 'raffiandika016@gmail.com',
    external: false,
  },
  rss: {
    label: 'RSS',
    href: '/rss.xml',
    handle: '/rss.xml',
    external: false,
  },
};