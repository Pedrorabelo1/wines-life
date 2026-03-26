import { motion } from 'framer-motion';
import type { Wine } from '../../data/wines';

interface WineCardProps {
  wine: Wine;
  index: number;
  onClick: () => void;
  rank?: number;
}

function WineBottleSVG({ tipo }: { tipo: string }) {
  const colors: Record<string, { body: string; label: string }> = {
    tinto: { body: 'rgba(86,3,25,0.6)', label: 'rgba(201,168,76,0.4)' },
    branco: { body: 'rgba(232,213,160,0.3)', label: 'rgba(201,168,76,0.4)' },
    'rosé': { body: 'rgba(181,99,106,0.4)', label: 'rgba(201,168,76,0.4)' },
    espumante: { body: 'rgba(201,168,76,0.3)', label: 'rgba(245,230,204,0.4)' },
  };
  const c = colors[tipo] || colors.tinto;

  return (
    <svg viewBox="0 0 80 200" className="w-16 h-44 mx-auto" fill="none" aria-hidden="true">
      <rect x="32" y="2" width="16" height="20" rx="3" fill={c.label} />
      <rect x="35" y="22" width="10" height="40" rx="2" fill={c.body} />
      <path d="M35 62 C35 62, 20 72, 20 82 L60 82 C60 72, 45 62, 45 62 Z" fill={c.body} />
      <rect x="20" y="82" width="40" height="90" rx="3" fill={c.body} />
      <rect x="25" y="100" width="30" height="40" rx="2" fill={c.label} opacity="0.6" />
      <rect x="20" y="172" width="40" height="8" rx="3" fill={c.body} />
      <rect x="24" y="85" width="4" height="80" rx="2" fill="rgba(255,255,255,0.08)" />
    </svg>
  );
}

export default function WineCard({ wine, index, onClick, rank }: WineCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      whileHover={{ y: -6 }}
      onClick={onClick}
      className="group cursor-pointer relative"
    >
      <div
        className="relative overflow-hidden p-7 sm:p-8 h-full"
        style={{
          background: 'linear-gradient(145deg, rgba(26,10,10,0.95), rgba(45,10,10,0.85))',
          border: '1px solid rgba(201,168,76,0.10)',
          borderRadius: '16px',
          boxShadow: '0 4px 30px rgba(0,0,0,0.3)',
        }}
      >
        {/* Hover glow */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-[inherit]"
          style={{
            background: 'radial-gradient(circle at 50% 30%, rgba(201,168,76,0.05), transparent 70%)',
          }}
        />

        {/* Rank badge */}
        {rank && (
          <div className="absolute top-5 right-5 w-9 h-9 flex items-center justify-center rounded-full bg-gold-primary/12 border border-gold-primary/25">
            <span className="font-playfair text-xs text-gold-primary">{rank}&ordm;</span>
          </div>
        )}

        {/* Bottle image area */}
        <div className="flex justify-center mb-6 py-4 group-hover:scale-105 transition-transform duration-500">
          <WineBottleSVG tipo={wine.tipo} />
        </div>

        {/* Year badge */}
        <div className="flex justify-center mb-4">
          <span className="inline-block px-4 py-1 text-xs font-cormorant tracking-widest text-gold-primary bg-gold-primary/8 border border-gold-primary/15 rounded-full">
            {wine.ano}
          </span>
        </div>

        {/* Name */}
        <h3 className="font-playfair text-lg sm:text-xl text-cream text-center leading-snug mb-3">
          {wine.nome}
        </h3>

        {/* Region */}
        <p className="font-cormorant text-sm text-cream/45 text-center italic tracking-wide mb-4">
          {wine.regiao} — {wine.pais}
        </p>

        {/* Preview aroma */}
        <p className="font-cormorant text-sm text-cream/35 text-center line-clamp-1 mb-5">
          {wine.aroma.slice(0, 3).join(' · ')}
        </p>

        {/* Separator */}
        <div className="h-px bg-gradient-to-r from-transparent via-gold-primary/10 to-transparent mb-5" />

        {/* Price range */}
        <div className="flex justify-center">
          <span className="font-raleway text-[10px] tracking-[0.25em] uppercase text-gold-primary/50" style={{ fontWeight: 300 }}>
            {wine.precoFaixa}
          </span>
        </div>
      </div>
    </motion.article>
  );
}
