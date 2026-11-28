import { useEffect, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Highlights } from './components/Highlights';
import { Story } from './components/Story';
import { Reservation } from './components/Reservation';
import { Footer } from './components/Footer';

function App() {
  const [revealedSections, setRevealedSections] = useState<Set<string>>(new Set());
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setRevealedSections((prev) => new Set(prev).add(entry.target.id));
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => observerRef.current?.observe(section));

    return () => observerRef.current?.disconnect();
  }, []);

  const sectionIds = ['hero', 'menu', 'heritage', 'reserve', 'footer'];

  return (
    <div className="min-h-screen bg-sand-900 text-slate-100 antialiased">
      <Navbar />
      <main className="pt-16">
        {sectionIds.map((id) => {
          const isRevealed = revealedSections.has(id);
          const baseTransition = 'transition-all duration-1000 ease-out';
          const hiddenStyle = 'opacity-0 translate-y-10';
          const visibleStyle = 'opacity-100 translate-y-0';

          let children: React.ReactNode = null;
          switch (id) {
            case 'hero':
              children = <Hero />;
              break;
            case 'menu':
              children = <Highlights />;
              break;
            case 'heritage':
              children = <Story />;
              break;
            case 'reserve':
              children = <Reservation />;
              break;
            case 'footer':
              children = <Footer />;
              break;
          }

          return (
            <section
              key={id}
              id={id}
              className={`${baseTransition} ${isRevealed ? visibleStyle : hiddenStyle}`}
              aria-labelledby={`${id}-heading`}
            >
              {children}
            </section>
          );
        })}
      </main>
      <div id="scroll-progress" className="fixed top-0 left-0 h-1 bg-gradient-to-r from-amber-400 to-amber-600 origin-left transform scale-x-0 z-50 transition-transform duration-300 ease-out" />
    </div>
  );
}

export default App;
export { App };