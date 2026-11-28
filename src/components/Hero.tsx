import { ArrowDown, Sparkles } from 'lucide-react';
import { siteData } from '../content/siteData';
import type { HeroData } from '../types';

const patternSvg = `data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23f59e0b' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E`;

export default function Hero() {
  const heroData: HeroData = siteData.hero;

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center px-4 md:px-10 overflow-hidden"
      aria-labelledby="hero-title"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-sand-900 via-sand-900/90 to-sand-900" />
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-amber-500/20 to-amber-400/10 blur-[120px] rounded-full pointer-events-none -z-10"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0"
        aria-hidden="true"
        style={{ backgroundImage: `url('${patternSvg}')` }}
      />

      <div className="relative z-10 max-w-5xl w-full text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 backdrop-blur-md text-xs font-semibold tracking-widest uppercase text-amber-300 mb-6">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" aria-hidden="true" />
          <span>{heroData.badge}</span>
        </div>

        <h1
          id="hero-title"
          className="font-serif text-5xl md:text-6xl lg:text-7xl font-medium tracking-tight text-sand-50 leading-[1.1] mb-6"
        >
          {heroData.title}{' '}
          <span className="italic font-normal text-amber-300 relative">
            {heroData.titleAccent}
            <span className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 to-amber-500 opacity-30 -z-10" aria-hidden="true" />
          </span>
        </h1>

        <p className="text-lg md:text-xl text-sand-200/80 max-w-2xl mx-auto mb-10 leading-relaxed font-light tracking-wide">
          {heroData.subtitle}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <a
            href={heroData.ctaHref}
            className="relative overflow-hidden px-8 py-3.5 rounded-full font-medium text-sand-900 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-400 shadow-[0_0_25px_rgba(245,158,11,0.35)] hover:shadow-[0_0_35px_rgba(245,158,11,0.5)] transition-all duration-300 before:absolute before:inset-0 before:-translate-x-full hover:before:translate-x-full before:transition-transform before:duration-700 before:bg-gradient-to-r before:from-transparent before:via-white/40 before:to-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-sand-900"
          >
            {heroData.ctaText}
          </a>
          <a
            href={heroData.secondaryCtaHref}
            className="px-8 py-3.5 rounded-full font-medium text-sand-100 border border-white/20 bg-white/5 backdrop-blur-sm hover:bg-white/10 hover:border-amber-400/50 hover:text-amber-300 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-sand-900"
          >
            {heroData.secondaryCtaText}
          </a>
        </div>

        <div className="flex items-center justify-center gap-3 text-sand-400/60 text-sm font-medium tracking-wider uppercase">
          <span className="hidden sm:inline">Scroll to explore</span>
          <a
            href="#menu"
            className="flex items-center justify-center w-10 h-10 rounded-full border border-white/10 bg-white/5 hover:bg-amber-500/20 hover:border-amber-500/30 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            aria-label="Scroll to menu"
          >
            <ArrowDown className="h-5 w-5 animate-bounce" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-sand-400/50 text-xs tracking-widest uppercase animate-bounce" aria-hidden="true">
        <Sparkles className="h-5 w-5" />
        <span>Discover Our Heritage</span>
      </div>
    </section>
  );
}

export { Hero };