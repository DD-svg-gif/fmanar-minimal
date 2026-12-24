import { Link } from '@tanstack/react-router';
import { useEffect, useRef, useState } from 'react';

const slides = [
  { src: '/HOME/Mxinpin.JPG', title: 'The Living Collection 2026', category: 'Living Room', link: 'Discover the collection' },
  { src: '/HOME/Mcanzhuo.JPG', title: 'Living & Dining', category: 'Dining Room', link: 'Explore dining products' },
  { src: '/PRODUCTS/bedroom/Gesu%20Bed.JPG', title: 'Bedroom Suite', category: 'Bedroom', link: 'Explore bedroom products' },
];

export function MobileHomeCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const touching = useRef(false);
  const [active, setActive] = useState(0);
  const goTo = (index: number) => {
    const element = track.current;
    element?.scrollTo({ left: index * element.clientWidth, behavior: 'smooth' });
  };
  useEffect(() => {
    if (!window.matchMedia('(max-width: 767px)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      if (!touching.current && !document.hidden) goTo((active + 1) % slides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [active]);

  return (
    <section aria-label="Featured collections" aria-roledescription="carousel" className="relative bg-background">
      <div ref={track} className="flex snap-x snap-mandatory overflow-x-auto scrollbar-none touch-auto"
        onPointerDown={() => { touching.current = true; }} onPointerUp={() => { touching.current = false; }}
        onPointerCancel={() => { touching.current = false; }}
        onScroll={event => { const element = event.currentTarget; setActive(Math.round(element.scrollLeft / element.clientWidth)); }}>
        {slides.map((slide, index) => (
          <article key={slide.src} aria-label={`${index + 1} / ${slides.length}: ${slide.title}`} className="relative aspect-[3/4] w-full shrink-0 snap-start overflow-hidden">
            <img src={slide.src} alt={slide.title} loading={index === 0 ? 'eager' : 'lazy'} className="h-full w-full object-cover" draggable={false} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
            <div className="absolute inset-x-5 bottom-16 space-y-4 text-white">
              <p className="text-[9px] uppercase tracking-[0.3em] text-white/70">FMANAR · Collections</p>
              <h2 className="max-w-[290px] font-display text-4xl leading-tight">{slide.title}</h2>
              <Link to="/products" search={{ category: slide.category }} className="inline-block border-b border-white/60 pb-2 text-[10px] uppercase tracking-[0.2em]">{slide.link} →</Link>
            </div>
          </article>
        ))}
      </div>
      <div className="absolute inset-x-5 bottom-5 flex items-center justify-between">
        <div className="flex gap-2" aria-label="Choose collection slide">
          {slides.map((slide, index) => <button key={slide.src} onClick={() => goTo(index)} aria-label={`Show ${slide.title}`} aria-pressed={active === index} className="flex h-7 items-center px-1"><span className={`block h-0.5 w-7 transition-colors ${active === index ? 'bg-white' : 'bg-white/35'}`} /></button>)}
        </div>
        <div className="flex items-center gap-2 text-white">
          <button aria-label="Previous collection" onClick={() => goTo((active + slides.length - 1) % slides.length)} className="h-9 w-9 rounded-full border border-white/30">←</button>
          <button aria-label="Next collection" onClick={() => goTo((active + 1) % slides.length)} className="h-9 w-9 rounded-full border border-white/30">→</button>
        </div>
      </div>
    </section>
  );
}
