import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { categorias } from '../../data/wines';

interface CategoryFilterProps {
  active: string;
  onChange: (cat: string) => void;
}

export default function CategoryFilter({ active, onChange }: CategoryFilterProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const activeBtn = el.querySelector('[data-active="true"]') as HTMLElement;
    if (activeBtn) {
      activeBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }, [active]);

  return (
    <div className="relative">
      <div
        ref={scrollRef}
        className="flex gap-1 sm:gap-2 overflow-x-auto scrollbar-hide py-3 px-1 snap-x snap-mandatory"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {categorias.map((cat) => {
          const isActive = active === cat;
          return (
            <button
              key={cat}
              data-active={isActive}
              onClick={() => onChange(cat)}
              className={`
                relative flex-shrink-0 snap-start px-6 py-3 font-cormorant text-sm sm:text-base tracking-wider
                transition-colors duration-300 cursor-pointer whitespace-nowrap
                ${isActive ? 'text-gold-primary' : 'text-cream/40 hover:text-cream/70'}
              `}
            >
              {cat}
              {isActive && (
                <motion.div
                  layoutId="category-underline"
                  className="absolute bottom-0 left-2 right-2 h-[1.5px] bg-gold-primary"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </div>
      {/* Fade edges */}
      <div className="absolute top-0 left-0 w-8 h-full bg-gradient-to-r from-wine-darkest to-transparent pointer-events-none sm:hidden" />
      <div className="absolute top-0 right-0 w-8 h-full bg-gradient-to-l from-wine-darkest to-transparent pointer-events-none sm:hidden" />
    </div>
  );
}
