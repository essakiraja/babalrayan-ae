import { useState, useMemo } from 'react';
import { ChevronDown, Star, Tag } from 'lucide-react';
import { siteData } from '../content/siteData';
import type { HighlightCategory, MenuItem } from '../types';

export function Highlights() {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = useMemo(() => {
    const allItems = siteData.highlights.flatMap((cat) => cat.items);
    const uniqueCategories = [...new Set(allItems.map((item) => item.category))];
    return ['all', ...uniqueCategories];
  }, []);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') {
      return siteData.highlights.flatMap((cat) => cat.items);
    }
    return siteData.highlights.flatMap((cat) =>
      cat.items.filter((item) => item.category === activeCategory)
    );
  }, [activeCategory]);

  return (
    <section id="menu" className="relative min-h-screen px-4 md:px-10 py-20 overflow-hidden bg-sand-900">
      <div className="absolute inset-0 bg-gradient-to-b from-sand-900 via-sand-900/90 to-sand-900" />
      <div className="absolute inset-0 bg-[url('/assets/scraped/staticmap.png')] bg-cover bg-center opacity-[0.02]" />

      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 backdrop-blur-md text-xs font-semibold tracking-widest uppercase text-amber-300 mb-6">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
            <span>Curated Showcase</span>
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif tracking-tight text-white">
            Signature <span className="italic font-normal text-amber-300">Selections</span>
          </h2>
          <p className="mt-4 text-lg text-slate-300 max-w-2xl mx-auto">
            Hand-picked favorites from our kitchen — each dish tells a story of heritage, spice, and generational craft.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12" role="tablist" aria-label="Menu categories">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              role="tab"
              aria-selected={activeCategory === cat}
              className={`px-5 py-2 rounded-full text-xs font-medium tracking-wider uppercase transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-amber-400 text-sand-900 shadow-lg shadow-amber-400/25'
                  : 'bg-white/5 text-white/70 hover:text-white hover:bg-white/10 border border-white/5'
              }`}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" role="list">
          {filteredItems.map((item: MenuItem) => (
            <article
              key={item.id}
              role="listitem"
              className="group relative overflow-hidden rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] hover:border-white/20 transition-all duration-500 shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
            >
              <div className="overflow-hidden rounded-t-2xl aspect-[4/3] relative">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                {item.isSignature && (
                  <div className="absolute top-3 left-3 flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/90 backdrop-blur-sm text-xs font-semibold text-sand-900">
                    <Star className="w-3 h-3" aria-hidden="true" />
                    Signature
                  </div>
                )}
                <div className="absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-sand-900/80 backdrop-blur-sm text-sm font-medium text-amber-300">
                  {item.price}
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <h3 className="text-xl font-serif text-white">{item.name}</h3>
                    {item.nameAr && (
                      <p className="text-sm text-amber-300 font-medium mt-1" dir="rtl">{item.nameAr}</p>
                    )}
                  </div>
                  <Tag className="w-5 h-5 text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true" />
                </div>
                <p className="text-slate-300 text-base leading-relaxed">{item.description}</p>
              </div>

              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />
            </article>
          ))}

          {filteredItems.length === 0 && (
            <div className="col-span-full text-center py-12 text-slate-400">
              <p className="text-lg">No items found in this category.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Highlights;