import { useState, useMemo } from 'react';
import { wines, type Wine } from '../../data/wines';
import Header from '../layout/Header';
import PageTransition from '../layout/PageTransition';
import CategoryFilter from './CategoryFilter';
import WineCard from './WineCard';
import WineDetail from './WineDetail';

export default function CatalogPage() {
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [selectedWine, setSelectedWine] = useState<Wine | null>(null);

  const filtered = useMemo(() => {
    if (activeCategory === 'Todos') return wines;
    return wines.filter((w) => w.categoria.includes(activeCategory));
  }, [activeCategory]);

  return (
    <PageTransition>
      <div className="min-h-screen bg-wine-darkest">
        <Header title="Catalogo" />

        <main className="pb-20 px-5 sm:px-8 lg:px-10 max-w-7xl mx-auto" style={{ paddingTop: '7.5rem' }}>
          {/* Category filter */}
          <div className="mb-10 sm:mb-14">
            <CategoryFilter active={activeCategory} onChange={setActiveCategory} />
          </div>

          {/* Count */}
          <p className="font-cormorant text-sm text-cream/30 tracking-wider mb-8 sm:mb-10">
            {filtered.length} {filtered.length === 1 ? 'rotulo' : 'rotulos'}
          </p>

          {/* Wine grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
            {filtered.map((wine, i) => (
              <WineCard
                key={wine.id}
                wine={wine}
                index={i}
                onClick={() => setSelectedWine(wine)}
              />
            ))}
          </div>

          {/* Empty state */}
          {filtered.length === 0 && (
            <div className="text-center py-28">
              <p className="font-playfair text-xl text-cream/30">
                Nenhum vinho encontrado nesta categoria.
              </p>
            </div>
          )}
        </main>

        {/* Wine detail drawer */}
        <WineDetail wine={selectedWine} onClose={() => setSelectedWine(null)} />
      </div>
    </PageTransition>
  );
}
