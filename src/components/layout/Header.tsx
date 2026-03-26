import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

interface HeaderProps {
  showBack?: boolean;
  title?: string;
}

export default function Header({ showBack = true, title }: HeaderProps) {
  const navigate = useNavigate();

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-wine-darkest/70 border-b border-gold-primary/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 h-18 sm:h-20 flex items-center justify-between">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 group cursor-pointer"
          aria-label="Wine's Life — Voltar ao inicio"
        >
          <span
            className="font-raleway text-sm sm:text-base text-gold-primary tracking-[0.2em] uppercase"
            style={{ fontWeight: 300 }}
          >
            Wine's Life
          </span>
        </button>

        {title && (
          <span
            className="font-raleway text-[10px] sm:text-xs text-cream/40 tracking-[0.3em] uppercase hidden sm:block"
            style={{ fontWeight: 300 }}
          >
            {title}
          </span>
        )}

        {showBack && (
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2.5 text-cream/50 hover:text-gold-primary transition-colors duration-300 cursor-pointer"
            aria-label="Voltar"
          >
            <ArrowLeft size={16} strokeWidth={1.5} />
            <span
              className="font-raleway text-xs tracking-[0.15em] uppercase hidden sm:inline"
              style={{ fontWeight: 300 }}
            >
              Voltar
            </span>
          </button>
        )}
      </div>
    </motion.header>
  );
}
