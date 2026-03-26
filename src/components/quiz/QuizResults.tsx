import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ExternalLink, RotateCcw, BookOpen } from 'lucide-react';
import type { Wine } from '../../data/wines';
import WineCard from '../catalog/WineCard';
import WineDetail from '../catalog/WineDetail';

interface QuizResultsProps {
  wines: Wine[];
  subtitle: string;
  onReset: () => void;
}

function buildBulkWhatsAppUrl(wines: Wine[]) {
  const list = wines.map((w, i) => `${i + 1}. ${w.nome} — ${w.ano}`).join('\n');
  const msg = encodeURIComponent(
    `Olá! Fiz o quiz da Wine's Life e gostaria de encomendar a seguinte seleção:\n\n${list}\n\nPoderia me enviar mais informações?`
  );
  return `https://wa.me/5500000000000?text=${msg}`;
}

export default function QuizResults({ wines, subtitle, onReset }: QuizResultsProps) {
  const navigate = useNavigate();
  const [selectedWine, setSelectedWine] = useState<Wine | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0, filter: 'blur(10px)' }}
      animate={{ opacity: 1, filter: 'blur(0px)' }}
      transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="w-full max-w-5xl mx-auto"
    >
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="text-center mb-14 sm:mb-16"
      >
        <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl text-gold-primary mb-6">
          Sua Selecao Personalizada
        </h2>
        <p className="font-cormorant text-lg sm:text-xl text-cream/45 italic max-w-xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      </motion.div>

      {/* Wine cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 mb-16">
        {wines.map((wine, i) => (
          <WineCard
            key={wine.id}
            wine={wine}
            index={i}
            rank={i + 1}
            onClick={() => setSelectedWine(wine)}
          />
        ))}
      </div>

      {/* Action buttons */}
      <div className="flex flex-col items-center gap-5 max-w-md mx-auto">
        {/* Primary CTA */}
        <a
          href={buildBulkWhatsAppUrl(wines)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-3 w-full py-5 font-raleway text-sm tracking-[0.15em] uppercase text-wine-darkest hover:text-wine-primary transition-colors duration-300"
          style={{
            fontWeight: 400,
            background: 'linear-gradient(135deg, #C9A84C, #E8D5A0)',
            borderRadius: '60px',
            boxShadow: '0 4px 24px rgba(201,168,76,0.25)',
          }}
        >
          Encomendar Selecao via WhatsApp
          <ExternalLink size={15} strokeWidth={1.5} />
        </a>

        {/* Secondary */}
        <button
          onClick={onReset}
          className="flex items-center justify-center gap-2 w-full py-3.5 font-cormorant text-base tracking-wider text-cream/60 hover:text-cream border border-cream/10 hover:border-cream/25 rounded-full transition-all duration-300 cursor-pointer"
        >
          <RotateCcw size={16} />
          Refazer Quiz
        </button>

        {/* Tertiary */}
        <button
          onClick={() => navigate('/catalogo')}
          className="flex items-center justify-center gap-2 font-cormorant text-sm tracking-wider text-cream/40 hover:text-gold-primary transition-colors duration-300 cursor-pointer"
        >
          <BookOpen size={14} />
          Explorar Catalogo Completo
        </button>
      </div>

      <WineDetail wine={selectedWine} onClose={() => setSelectedWine(null)} />
    </motion.div>
  );
}
