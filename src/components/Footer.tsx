import { MapPin, Phone, Mail, Clock, Globe, Share2, MessageCircle, ChevronUp } from 'lucide-react';
import { siteData } from '../content/siteData';
import type { OpeningHour, SocialLink } from '../types';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const openingHours: OpeningHour[] = [
    { day: 'Saturday - Wednesday', hours: '6:00 AM - 2:00 AM' },
    { day: 'Thursday - Friday', hours: '6:00 AM - 3:00 AM' },
    { day: 'Ramadan Hours', hours: 'Sunset - 3:00 AM (Special Iftar Menu)' },
  ];

  const socialLinks: SocialLink[] = [
    { platform: 'Instagram', url: 'https://instagram.com', icon: 'camera' },
    { platform: 'Facebook', url: 'https://facebook.com', icon: 'share2' },
    { platform: 'Twitter', url: 'https://twitter.com', icon: 'message-circle' },
    { platform: 'Google Maps', url: 'https://maps.google.com', icon: 'globe' },
  ];

  const contactInfo = {
    address: 'Al Ain, Abu Dhabi, United Arab Emirates',
    phone: '+971 3 765 4321',
    email: 'info@babalrayan.ae',
    mapUrl: 'https://maps.google.com/?q=Bab+Al+Rayan+Restaurant+Al+Ain',
  };

  const footerNav = [
    { label: 'Home', href: '#hero' },
    { label: 'Menu', href: '#menu' },
    { label: 'Heritage', href: '#heritage' },
    { label: 'Reserve', href: '#reserve' },
  ];

  const iconMap: Record<string, React.ElementType> = {
    camera: MessageCircle,
    share2: Share2,
    'message-circle': MessageCircle,
    globe: Globe,
  };

  return (
    <footer id="footer" className="relative bg-sand-900 border-t border-amber-500/10" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>

      <div className="absolute inset-0 bg-gradient-to-t from-sand-900 via-sand-900/50 to-transparent pointer-events-none" aria-hidden="true" />
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] bg-gradient-to-b from-amber-500/10 to-transparent blur-[100px] rounded-full pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 md:px-10 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <a href="#hero" className="flex items-center gap-2 mb-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-sand-900 rounded-md" aria-label="Bab Al Rayan Home">
              <img src="./assets/scraped/web_maps_icon_32dp.ico.png" alt="" className="h-10 w-auto object-contain" />
              <span className="font-serif text-2xl font-medium text-sand-50 tracking-tight">Bab Al Rayan</span>
            </a>
            <p className="text-sand-300/70 text-base leading-relaxed mb-6 font-light tracking-wide">
              Authentic Emirati & Khaleeji cuisine served with traditional hospitality in the heart of Al Ain.
            </p>
            <div className="flex items-center gap-6">
              <a
                href={contactInfo.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sand-300/70 hover:text-amber-300 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-sand-900 rounded"
                aria-label="Find us on Google Maps"
              >
                <MapPin className="h-5 w-5" aria-hidden="true" />
                <span className="text-sm font-medium">Al Ain, UAE</span>
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-lg font-medium text-sand-50 mb-4 tracking-tight">Opening Hours</h3>
            <dl className="space-y-3">
              {openingHours.map((item, index) => (
                <div key={index} className="flex items-center gap-3 text-sand-300/70">
                  <Clock className="h-5 w-5 text-amber-400/60 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="text-sm font-medium text-sand-200">{item.day}</dt>
                    <dd className="text-sm font-light">{item.hours}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h3 className="font-serif text-lg font-medium text-sand-50 mb-4 tracking-tight">Contact Us</h3>
            <address className="not-italic space-y-3 text-sand-300/70">
              <a
                href={`tel:${contactInfo.phone}`}
                className="flex items-center gap-3 hover:text-amber-300 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-sand-900 rounded"
              >
                <Phone className="h-5 w-5 text-amber-400/60 shrink-0" aria-hidden="true" />
                <span className="text-sm">{contactInfo.phone}</span>
              </a>
              <a
                href={`mailto:${contactInfo.email}`}
                className="flex items-center gap-3 hover:text-amber-300 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-sand-900 rounded"
              >
                <Mail className="h-5 w-5 text-amber-400/60 shrink-0" aria-hidden="true" />
                <span className="text-sm">{contactInfo.email}</span>
              </a>
              <a
                href={contactInfo.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-amber-300 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-sand-900 rounded"
              >
                <MapPin className="h-5 w-5 text-amber-400/60 shrink-0" aria-hidden="true" />
                <span className="text-sm">View on Maps</span>
              </a>
            </address>
          </div>

          <div>
            <h3 className="font-serif text-lg font-medium text-sand-50 mb-4 tracking-tight">Stay Connected</h3>
            <form className="mb-6" aria-label="Newsletter signup" onSubmit={(e) => { e.preventDefault(); const input = e.currentTarget.elements.namedItem('email') as HTMLInputElement; if (input?.value) { alert(`Subscribed: ${input.value}`); input.value = ''; } }}>
              <label htmlFor="email" className="sr-only">
                Email address
              </label>
              <div className="relative">
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sand-100 placeholder-sand-400/50 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all"
                  aria-describedby="email-hint"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-amber-500 text-sand-900 hover:bg-amber-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-sand-900"
                  aria-label="Subscribe to newsletter"
                >
                  <Share2 className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
              <p id="email-hint" className="sr-only">We respect your privacy. No spam, only updates.</p>
            </form>
            <div className="flex items-center gap-3">
              {socialLinks.map((social, index) => {
                const Icon = iconMap[social.icon] || Globe;
                return (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-10 h-10 rounded-full bg-white/5 border border-white/10 text-sand-300/70 hover:bg-amber-500/20 hover:border-amber-500/30 hover:text-amber-300 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                    aria-label={`Follow us on ${social.platform}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-sand-400/60 text-sm font-light tracking-wide">
              © {currentYear} Bab Al Rayan Restaurant & Cafeteria. All rights reserved.
            </p>
            <nav className="flex flex-wrap items-center justify-center gap-6" aria-label="Footer navigation">
              {footerNav.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-sand-400/60 hover:text-amber-300 text-sm font-medium tracking-wider uppercase transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-sand-900 rounded"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <a
              href="#hero"
              className="flex items-center justify-center w-10 h-10 rounded-full bg-white/5 border border-white/10 text-sand-400/60 hover:bg-amber-500/20 hover:border-amber-500/30 hover:text-amber-300 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              aria-label="Back to top"
            >
              <ChevronUp className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export { Footer };