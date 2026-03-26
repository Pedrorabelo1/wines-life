import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface PageTransitionProps {
  children: ReactNode;
}

export default function PageTransition({ children }: PageTransitionProps) {
  return (
    <>
      {/* Wine pour overlay — descends then ascends */}
      <motion.div
        className="fixed inset-0 z-[100] pointer-events-none"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 0 }}
        style={{ transformOrigin: 'top', background: 'linear-gradient(180deg, #4A0E0E, #8E3A3A, #560319)' }}
      >
        {/* Wavy bottom edge */}
        <svg
          className="absolute -bottom-1 left-0 w-full"
          viewBox="0 0 1440 60"
          preserveAspectRatio="none"
          style={{ height: '60px' }}
        >
          <path
            d="M0,0 C240,60 480,0 720,30 C960,60 1200,0 1440,30 L1440,60 L0,60 Z"
            fill="#560319"
          />
        </svg>
      </motion.div>

      {/* Enter animation overlay */}
      <motion.div
        className="fixed inset-0 z-[99]"
        style={{
          background: 'linear-gradient(180deg, #4A0E0E, #8E3A3A, #560319)',
          transformOrigin: 'top',
        }}
        initial={{ clipPath: 'inset(0 0 0% 0)' }}
        animate={{ clipPath: 'inset(0 0 100% 0)' }}
        transition={{
          duration: 0.7,
          ease: [0.86, 0, 0.07, 1],
          delay: 0.1,
        }}
      >
        <svg
          className="absolute -bottom-1 left-0 w-full rotate-180"
          viewBox="0 0 1440 60"
          preserveAspectRatio="none"
          style={{ height: '60px' }}
        >
          <path
            d="M0,0 C180,50 360,0 540,30 C720,60 900,10 1080,40 C1260,70 1350,10 1440,30 L1440,60 L0,60 Z"
            fill="#4A0E0E"
          />
        </svg>
      </motion.div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        {children}
      </motion.div>
    </>
  );
}
