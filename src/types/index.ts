export interface NavLink {
  label: string;
  href: string;
  isCta?: boolean;
}

export interface HeroData {
  badge: string;
  title: string;
  titleAccent: string;
  subtitle: string;
  ctaText: string;
  ctaHref: string;
  secondaryCtaText: string;
  secondaryCtaHref: string;
}

export interface MenuItem {
  id: string;
  name: string;
  nameAr?: string;
  description: string;
  price: string;
  image: string;
  category: string;
  isSignature?: boolean;
}

export interface HighlightCategory {
  id: string;
  label: string;
  items: MenuItem[];
}

export interface StoryData {
  title: string;
  subtitle: string;
  paragraphs: string[];
  image: string;
  imageAlt: string;
}

export interface Stat {
  label: string;
  value: string;
  icon?: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  rating: number;
  avatar?: string;
}

export interface ContactInfo {
  address: string;
  phone: string;
  email: string;
  mapUrl: string;
  mapEmbedUrl?: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string; // lucide icon name or component
}

export interface OpeningHour {
  day: string;
  hours: string;
  isClosed?: boolean;
}

export interface FooterData {
  logo: string;
  logoAlt: string;
  description: string;
  quickLinks: NavLink[];
  contact: ContactInfo;
  social: SocialLink[];
  openingHours: OpeningHour[];
  copyright: string;
}

export interface SiteData {
  navLinks: NavLink[];
  hero: HeroData;
  highlights: HighlightCategory[];
  story: StoryData;
  stats: Stat[];
  testimonials: Testimonial[];
  contact: ContactInfo;
  footer: FooterData;
}