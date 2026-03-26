import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Wine, Sparkles, MessageCircle } from 'lucide-react';
import AnimatedBackground from './AnimatedBackground';
import FloatingParticles from './FloatingParticles';
import CorkButton from './CorkButton';
import { AnimatedBrandLogo } from './BrandLogo';

const WHATSAPP_URL =
  'https://wa.me/5500000000000?text=Ol%C3%A1!%20Gostaria%20de%20saber%20mais%20sobre%20os%20vinhos.';

function Divider() {
  return (
    <motion.div
      initial={{ opacity: 0, scaleX: 0 }}
      animate={{ opacity: 1, scaleX: 1 }}
      transition={{ duration: 0.8, delay: 1.6 }}
      className="flex items-center justify-center gap-4 w-full max-w-[200px] mx-auto my-1"
    >
      <div className="flex-1 h-px bg-gradient-to-r from-transparent to-gold-primary/20" />
      <div
        className="w-1.5 h-1.5 rotate-45"
        style={{ background: 'rgba(201, 168, 76, 0.25)' }}
      />
      <div className="flex-1 h-px bg-gradient-to-l from-transparent to-gold-primary/20" />
    </motion.div>
  );
}

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen flex flex-col items-center overflow-hidden">
      <AnimatedBackground />
      <FloatingParticles />

      {/* Full-height flex layout for vertical distribution */}
      <div className="relative z-10 flex flex-col items-center px-6 w-full max-w-xl min-h-screen">
        {/* Top spacer */}
        <div className="flex-[1.2] min-h-8" />

        {/* Brand Logo + Name + Tagline */}
        <AnimatedBrandLogo />

        {/* Middle spacer */}
        <div className="flex-[1] min-h-10 max-h-24" />

        {/* Buttons */}
        <div className="flex flex-col items-center gap-4 sm:gap-5 w-full">
          <CorkButton
            icon={<Wine size={20} strokeWidth={1.5} />}
            onClick={() => navigate('/catalogo')}
            delay={1.4}
          >
            Explorar Catalogo
          </CorkButton>

          <Divider />

          <CorkButton
            icon={<Sparkles size={20} strokeWidth={1.5} />}
            onClick={() => navigate('/quiz')}
            delay={1.55}
          >
            Encontre Seu Vinho Ideal
          </CorkButton>

          <Divider />

          <CorkButton
            icon={<MessageCircle size={20} strokeWidth={1.5} />}
            onClick={() => window.open(WHATSAPP_URL, '_blank')}
            delay={1.7}
          >
            Fale Conosco
          </CorkButton>
        </div>

        {/* Bottom spacer */}
        <div className="flex-[0.6] min-h-6" />

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.2 }}
          className="pb-6 sm:pb-8 text-center w-full"
        >
          <p className="font-raleway text-[10px] sm:text-xs text-cream/30 tracking-[0.2em] uppercase">
            &copy; 2026 Wine's Life — Todos os direitos reservados
          </p>
        </motion.footer>
      </div>
    </div>
  );
}
