import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface CorkButtonProps {
  children: ReactNode;
  icon?: ReactNode;
  onClick: () => void;
  delay?: number;
}

export default function CorkButton({ children, icon, onClick, delay = 0 }: CorkButtonProps) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="relative group w-full max-w-md mx-auto overflow-hidden cursor-pointer"
      style={{
        borderRadius: '60px',
        padding: '1px',
        background: 'linear-gradient(135deg, rgba(201,168,76,0.25), rgba(201,168,76,0.08), rgba(201,168,76,0.20))',
      }}
    >
      {/* Inner button surface — abstract cork materiality */}
      <div
        className="relative overflow-hidden"
        style={{
          borderRadius: '59px',
          background: `
            linear-gradient(
              160deg,
              rgba(58, 38, 22, 0.95) 0%,
              rgba(72, 50, 30, 0.92) 20%,
              rgba(62, 42, 26, 0.95) 40%,
              rgba(52, 34, 20, 0.97) 60%,
              rgba(68, 46, 28, 0.93) 80%,
              rgba(55, 36, 22, 0.96) 100%
            )
          `,
          boxShadow: `
            inset 0 1px 0 rgba(201,168,76,0.12),
            inset 0 -1px 0 rgba(0,0,0,0.3),
            0 4px 24px rgba(0,0,0,0.4),
            0 1px 3px rgba(0,0,0,0.3)
          `,
        }}
      >
        {/* Cork micro-texture — fine horizontal grain lines */}
        <div
          className="absolute inset-0 pointer-events-none opacity-30"
          style={{
            backgroundImage: `
              repeating-linear-gradient(
                0deg,
                transparent,
                transparent 3px,
                rgba(201,168,76,0.04) 3px,
                rgba(201,168,76,0.04) 4px
              ),
              repeating-linear-gradient(
                90deg,
                transparent,
                transparent 8px,
                rgba(139,100,50,0.03) 8px,
                rgba(139,100,50,0.03) 9px
              )
            `,
            borderRadius: 'inherit',
          }}
        />

        {/* Organic cork speckle texture */}
        <div
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{
            backgroundImage: `
              radial-gradient(circle at 20% 30%, rgba(201,168,76,0.08) 1px, transparent 1px),
              radial-gradient(circle at 60% 20%, rgba(201,168,76,0.06) 1px, transparent 1px),
              radial-gradient(circle at 80% 50%, rgba(201,168,76,0.07) 1px, transparent 1px),
              radial-gradient(circle at 30% 70%, rgba(201,168,76,0.05) 1px, transparent 1px),
              radial-gradient(circle at 70% 80%, rgba(201,168,76,0.06) 1px, transparent 1px),
              radial-gradient(circle at 10% 60%, rgba(201,168,76,0.04) 1px, transparent 1px),
              radial-gradient(circle at 90% 30%, rgba(201,168,76,0.05) 1px, transparent 1px),
              radial-gradient(circle at 45% 45%, rgba(201,168,76,0.06) 1px, transparent 1px)
            `,
            backgroundSize: '100% 100%',
            borderRadius: 'inherit',
          }}
        />

        {/* Shimmer effect on hover */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none overflow-hidden"
          style={{ borderRadius: 'inherit' }}
        >
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(105deg, transparent 25%, rgba(201,168,76,0.10) 40%, rgba(201,168,76,0.18) 50%, rgba(201,168,76,0.10) 60%, transparent 75%)',
              animation: 'shimmer 2.5s infinite',
            }}
          />
        </div>

        {/* Hover: warm inner glow */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none rounded-[inherit]"
          style={{
            background: 'radial-gradient(ellipse at 50% 50%, rgba(201,168,76,0.06), transparent 70%)',
          }}
        />

        {/* Content */}
        <div className="relative z-10 flex items-center justify-center gap-4 px-10 py-5 sm:py-6">
          {icon && (
            <span className="text-gold-primary/50 group-hover:text-gold-primary/80 transition-colors duration-500">
              {icon}
            </span>
          )}
          <span
            className="font-raleway text-sm sm:text-base tracking-[0.18em] uppercase text-gold-light/80 group-hover:text-gold-light transition-colors duration-500"
            style={{ fontWeight: 300 }}
          >
            {children}
          </span>
        </div>
      </div>
    </motion.button>
  );
}
