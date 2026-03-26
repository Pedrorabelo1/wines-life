import { motion } from 'framer-motion';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  className?: string;
}

export default function BrandLogo({ size = 'lg', showText = true, className = '' }: BrandLogoProps) {
  const sizes = {
    sm: { icon: 'w-8 h-8', text: 'text-base', gap: 'gap-2' },
    md: { icon: 'w-12 h-12', text: 'text-xl', gap: 'gap-3' },
    lg: { icon: 'w-24 h-24 sm:w-28 sm:h-28', text: 'text-3xl sm:text-4xl lg:text-5xl', gap: 'gap-5' },
  };

  const s = sizes[size];

  return (
    <div className={`flex flex-col items-center ${s.gap} ${className}`}>
      {/* Infinity swirl icon — matches brand logo */}
      <svg
        viewBox="0 0 120 120"
        className={s.icon}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Outer circle glow */}
        <circle cx="60" cy="60" r="58" stroke="rgba(201,168,76,0.08)" strokeWidth="1" />

        {/* Infinity / organic swirl — the brand mark */}
        <path
          d="M38 52 C28 38, 52 28, 60 45 C68 28, 92 38, 82 52 C72 66, 60 72, 60 72 C60 72, 48 66, 38 52Z"
          stroke="rgba(255,248,238,0.9)"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M60 45 C52 60, 38 68, 38 68"
          stroke="rgba(255,248,238,0.6)"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M60 45 C68 60, 82 68, 82 68"
          stroke="rgba(255,248,238,0.6)"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* Subtle inner swirl detail */}
        <path
          d="M48 50 C48 42, 60 40, 60 48"
          stroke="rgba(201,168,76,0.3)"
          strokeWidth="1"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M72 50 C72 42, 60 40, 60 48"
          stroke="rgba(201,168,76,0.3)"
          strokeWidth="1"
          strokeLinecap="round"
          fill="none"
        />
      </svg>

      {showText && (
        <h1
          className={`font-raleway ${s.text} text-cream tracking-[0.25em] uppercase text-center`}
          style={{ fontWeight: 200 }}
        >
          Wine's Life
        </h1>
      )}
    </div>
  );
}

export function AnimatedBrandLogo() {
  return (
    <div className="flex flex-col items-center gap-6 sm:gap-8">
      {/* Logo icon */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <svg
          viewBox="0 0 120 120"
          className="w-28 h-28 sm:w-36 sm:h-36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <circle cx="60" cy="60" r="58" stroke="rgba(201,168,76,0.06)" strokeWidth="1" />
          <path
            d="M38 52 C28 38, 52 28, 60 45 C68 28, 92 38, 82 52 C72 66, 60 72, 60 72 C60 72, 48 66, 38 52Z"
            stroke="rgba(255,248,238,0.9)"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M60 45 C52 60, 38 68, 38 68"
            stroke="rgba(255,248,238,0.55)"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M60 45 C68 60, 82 68, 82 68"
            stroke="rgba(255,248,238,0.55)"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M48 50 C48 42, 60 40, 60 48"
            stroke="rgba(201,168,76,0.25)"
            strokeWidth="1"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M72 50 C72 42, 60 40, 60 48"
            stroke="rgba(201,168,76,0.25)"
            strokeWidth="1"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </motion.div>

      {/* Brand name with reveal */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.7 }}
        className="overflow-hidden"
      >
        <motion.h1
          initial={{ y: '110%' }}
          animate={{ y: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="font-raleway text-3xl sm:text-4xl lg:text-5xl text-cream tracking-[0.3em] uppercase text-center"
          style={{ fontWeight: 200 }}
        >
          Wine's Life
        </motion.h1>
      </motion.div>

      {/* Tagline */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 1.1, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="font-cormorant text-lg sm:text-xl lg:text-2xl text-cream/50 text-center italic tracking-wide max-w-md mt-2"
      >
        Cada garrafa, uma historia. Cada gole, uma experiencia.
      </motion.p>
    </div>
  );
}
