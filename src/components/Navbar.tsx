import { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { Menu, X, ChevronDown } from 'lucide-react';
import { siteData } from '../content/siteData';
import type { NavLink } from '../types';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      const sections = ['hero', 'menu', 'heritage', 'reserve'];
      const scrollPos = window.scrollY + 120;
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPos >= offsetTop && scrollPos < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: NavLink[] = siteData.navLinks;

  return (
    <header
      id="nav"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'backdrop-blur-xl bg-sand-900/80 border-b border-amber-500/10'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto max-w-7xl px-4 md:px-10" aria-label="Main navigation">
        <div className="flex h-16 md:h-20 items-center justify-between">
          <Link
            to="hero"
            spy={true}
            smooth={true}
            offset={-80}
            duration={500}
            className="flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-sand-900 rounded-md"
            aria-label="Bab Al Rayan Home"
          >
            <img
              src="./assets/scraped/web_maps_icon_32dp.ico.png"
              alt="Bab Al Rayan Logo"
              className="h-10 w-auto object-contain"
            />
            <span className="hidden md:block font-serif text-xl md:text-2xl font-medium text-sand-50 tracking-tight">
              Bab Al Rayan
            </span>
          </Link>

          <div className="hidden md:flex md:items-center md:gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href.replace('#', '')}
                spy={true}
                smooth={true}
                offset={-80}
                duration={500}
                className={`relative px-3 py-2 text-sm font-medium tracking-wide uppercase transition-colors ${
                  link.isCta
                    ? 'bg-gradient-to-r from-amber-400 via-amber-500 to-amber-400 text-sand-900 rounded-full px-6 py-2.5 shadow-[0_0_20px_rgba(245,158,11,0.4)] hover:shadow-[0_0_30px_rgba(245,158,11,0.6)] before:absolute before:inset-0 before:-translate-x-full hover:before:translate-x-full before:transition-transform before:duration-700 before:bg-gradient-to-r before:from-transparent before:via-white/30 before:to-transparent before:rounded-full overflow-hidden'
                    : `text-sand-100/80 hover:text-amber-300 ${activeSection === link.href.replace('#', '') ? 'text-amber-300' : ''} after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-0 after:h-0.5 after:bg-amber-400 after:transition-all after:duration-300 hover:after:w-3/4`
                }`}
                activeClass="text-amber-300"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <button
            className="md:hidden p-2 rounded-lg text-sand-100 hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            aria-expanded={isMobileOpen}
            aria-controls="mobile-menu"
            aria-label={isMobileOpen ? 'Close menu' : 'Open menu'}
          >
            {isMobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        <div
          id="mobile-menu"
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isMobileOpen ? 'max-h-96 opacity-100 pb-6' : 'max-h-0 opacity-0'
          }`}
          role="navigation"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-2 pt-4 border-t border-white/10">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href.replace('#', '')}
                spy={true}
                smooth={true}
                offset={-80}
                duration={500}
                onClick={() => setIsMobileOpen(false)}
                className={`px-4 py-3 rounded-xl text-base font-medium transition-all ${
                  link.isCta
                    ? 'bg-gradient-to-r from-amber-400 via-amber-500 to-amber-400 text-sand-900 shadow-[0_0_20px_rgba(245,158,11,0.4)] text-center'
                    : 'text-sand-100/80 hover:text-amber-300 hover:bg-white/5 text-left'
                }`}
                activeClass="text-amber-300 bg-white/5"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}

export { Navbar };