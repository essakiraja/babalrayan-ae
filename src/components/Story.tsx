import { MapPin, Users, Award, Clock, Sparkles } from 'lucide-react';
import { siteData } from '../content/siteData';
import type { StoryData, Stat } from '../types';

const storyData: StoryData = {
  title: 'A Legacy of',
  subtitle: 'Flavor & Family',
  paragraphs: [
    'Since opening our doors in Al Ain, Bab Al Rayan has been more than a restaurant — it is a gathering place where generations meet over steaming karak and golden balaleet.',
    'Our recipes travel through time: the slow-simmered foul medames, the crisp-edged chebab drizzled with date syrup, the charcoal-kissed mixed grill platters meant for sharing.',
    'Every morning before sunrise, our kitchen awakens to prepare fresh dough, grind spices, and brew the karak that fuels the city. This is heritage you can taste.',
  ],
  image: './assets/scraped/staticmap.png',
  imageAlt: 'Bab Al Rayan dining atmosphere with families enjoying traditional Emirati breakfast',
};

const stats: Stat[] = [
  { label: 'Years Serving Al Ain', value: '15+', icon: Award },
  { label: 'Happy Diners', value: '50K+', icon: Users },
  { label: 'Signature Dishes', value: '24', icon: Sparkles },
  { label: 'Open Daily', value: '24/7', icon: Clock },
];

export function Story() {
  return (
    <section id="heritage" className="relative min-h-screen px-4 md:px-10 py-20 overflow-hidden bg-sand-50 dark:bg-sand-900">
      <div className="absolute inset-0 bg-gradient-to-b from-sand-50 via-sand-100 to-sand-50 dark:from-sand-900 dark:via-sand-900/90 dark:to-sand-900" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-amber-500/10 to-amber-400/5 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="relative max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="lg:order-2">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 backdrop-blur-md text-xs font-semibold tracking-widest uppercase text-amber-600 dark:text-amber-300 mb-6">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span>Our Heritage</span>
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif tracking-tight text-slate-800 dark:text-white">
              {storyData.title} <span className="italic font-normal text-amber-500 dark:text-amber-300">{storyData.subtitle}</span>
            </h2>
            <div className="mt-8 space-y-6 text-slate-600 dark:text-slate-300 leading-relaxed text-lg">
              {storyData.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-12 grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="relative p-6 rounded-2xl bg-white/50 dark:bg-white/[0.03] backdrop-blur-xl border border-white/20 dark:border-white/10 hover:border-amber-400/30 transition-all duration-300"
                >
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-amber-400/10 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  <stat.icon className="w-6 h-6 text-amber-500 mb-3 relative z-10" aria-hidden="true" />
                  <div className="relative z-10">
                    <div className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-white">{stat.value}</div>
                    <div className="text-sm text-slate-500 dark:text-slate-400 mt-1">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:order-1 relative">
            <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-[0_40px_80px_rgba(0,0,0,0.4)]">
              <img
                src={storyData.image}
                alt={storyData.imageAlt}
                className="w-full h-full object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-sand-900/60 via-transparent to-transparent" />
            </div>

            <div className="absolute -bottom-6 -left-6 md:-bottom-8 md:-left-8 p-6 md:p-8 rounded-2xl bg-white/10 dark:bg-sand-900/80 backdrop-blur-xl border border-white/20 dark:border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.3)] max-w-xs">
              <MapPin className="w-5 h-5 text-amber-400 mb-2" aria-hidden="true" />
              <p className="text-white font-medium">Al Ain, Abu Dhabi</p>
              <p className="text-slate-300 text-sm mt-1">Near Al Ain Mall, Al Jimi District</p>
            </div>

            <div className="absolute -top-6 -right-6 md:-top-8 md:-right-8 p-6 md:p-8 rounded-2xl bg-amber-500/20 backdrop-blur-xl border border-amber-400/30 shadow-[0_20px_50px_rgba(212,175,55,0.2)] max-w-xs">
              <Award className="w-5 h-5 text-amber-400 mb-2" aria-hidden="true" />
              <p className="text-white font-medium">Google Rating</p>
              <p className="text-amber-300 text-2xl font-bold mt-1">4.3 ★</p>
              <p className="text-slate-300 text-sm mt-1">1,200+ Reviews</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Story;