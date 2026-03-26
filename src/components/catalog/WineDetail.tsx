import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink } from 'lucide-react';
import type { Wine } from '../../data/wines';

interface WineDetailProps {
  wine: Wine | null;
  onClose: () => void;
}

function buildWhatsAppUrl(wine: Wine) {
  const msg = encodeURIComponent(
    `Olá! Tenho interesse no vinho ${wine.nome} — ${wine.ano}. Gostaria de mais informações.`
  );
  return `https://wa.me/5500000000000?text=${msg}`;
}

export default function WineDetail({ wine, onClose }: WineDetailProps) {
  return (
    <AnimatePresence>
      {wine && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm"
          />

          {/* Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed top-0 right-0 z-[61] w-full max-w-lg h-full overflow-y-auto"
            style={{
              background: 'linear-gradient(180deg, #1A0A0A 0%, #2D0A0A 50%, #1A0505 100%)',
              borderLeft: '1px solid rgba(201,168,76,0.1)',
            }}
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="sticky top-4 float-right mr-4 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-wine-deep/80 border border-gold-primary/20 text-cream/60 hover:text-gold-primary transition-colors duration-300 cursor-pointer"
              aria-label="Fechar detalhes"
            >
              <X size={18} />
            </button>

            <div className="p-7 sm:p-10 pt-4">
              {/* Year badge */}
              <div className="mb-5 mt-2">
                <span className="inline-block px-4 py-1.5 text-sm font-cormorant tracking-widest text-gold-primary bg-gold-primary/8 border border-gold-primary/15 rounded-full">
                  Safra {wine.ano}
                </span>
              </div>

              {/* Name */}
              <h2 className="font-playfair text-2xl sm:text-3xl text-cream leading-tight mb-2">
                {wine.nome}
              </h2>

              {/* Producer */}
              <p className="font-cormorant text-base text-cream/45 italic mb-2">
                {wine.produtor}
              </p>

              {/* Region */}
              <p className="font-cormorant text-sm text-gold-primary/50 tracking-wider mb-8">
                {wine.regiao} — {wine.pais}
              </p>

              {/* Separator */}
              <div className="h-px bg-gradient-to-r from-transparent via-gold-primary/15 to-transparent mb-8" />

              {/* Info grid */}
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div>
                  <span className="font-cormorant text-xs tracking-[0.15em] uppercase text-cream/40 block mb-1">
                    Tipo
                  </span>
                  <span className="font-cormorant text-base text-cream/80 capitalize">
                    {wine.tipo}
                  </span>
                </div>
                <div>
                  <span className="font-cormorant text-xs tracking-[0.15em] uppercase text-cream/40 block mb-1">
                    Uva
                  </span>
                  <span className="font-cormorant text-sm text-cream/80">{wine.uva}</span>
                </div>
                <div>
                  <span className="font-cormorant text-xs tracking-[0.15em] uppercase text-cream/40 block mb-1">
                    Faixa
                  </span>
                  <span className="font-cormorant text-base text-gold-primary/80">
                    {wine.precoFaixa}
                  </span>
                </div>
                <div>
                  <span className="font-cormorant text-xs tracking-[0.15em] uppercase text-cream/40 block mb-1">
                    Avaliacao
                  </span>
                  <span className="font-cormorant text-sm text-gold-primary">{wine.nota}</span>
                </div>
              </div>

              {/* Separator */}
              <div className="h-px bg-gradient-to-r from-transparent via-gold-primary/15 to-transparent mb-8" />

              {/* Aromas */}
              <div className="mb-7">
                <h3 className="font-playfair text-sm tracking-[0.15em] uppercase text-cream/50 mb-4">
                  Aromas
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {wine.aroma.map((a) => (
                    <span
                      key={a}
                      className="px-4 py-1.5 font-cormorant text-sm text-cream/65 bg-wine-primary/25 border border-wine-medium/15 rounded-full"
                    >
                      {a}
                    </span>
                  ))}
                </div>
              </div>

              {/* Sabores */}
              <div className="mb-7">
                <h3 className="font-playfair text-sm tracking-[0.15em] uppercase text-cream/50 mb-4">
                  Sabor
                </h3>
                <div className="flex flex-wrap gap-2">
                  {wine.sabor.map((s) => (
                    <span
                      key={s}
                      className="px-3 py-1 font-cormorant text-sm text-cream/70 bg-wine-deep/60 border border-gold-primary/10 rounded-full"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Harmonizacao */}
              <div className="mb-8">
                <h3 className="font-playfair text-sm tracking-[0.15em] uppercase text-cream/50 mb-4">
                  Harmonizacao
                </h3>
                <ul className="space-y-2.5">
                  {wine.harmonizacao.map((h) => (
                    <li
                      key={h}
                      className="font-cormorant text-sm text-cream/55 flex items-start gap-3"
                    >
                      <span className="text-gold-primary/40 mt-1">&#x2022;</span>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Separator */}
              <div className="h-px bg-gradient-to-r from-transparent via-gold-primary/15 to-transparent mb-8" />

              {/* Historia */}
              <div className="mb-10">
                <h3 className="font-playfair text-sm tracking-[0.15em] uppercase text-cream/50 mb-5">
                  A Historia
                </h3>
                {wine.historia.split('\n\n').map((p, i) => (
                  <p
                    key={i}
                    className="font-cormorant text-base text-cream/60 leading-relaxed mb-5"
                  >
                    {p}
                  </p>
                ))}
              </div>

              {/* CTA */}
              <a
                href={buildWhatsAppUrl(wine)}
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
                Encomendar via WhatsApp
                <ExternalLink size={15} strokeWidth={1.5} />
              </a>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
