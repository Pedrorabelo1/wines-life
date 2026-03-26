import { motion } from 'framer-motion';

interface ProgressBarProps {
  current: number;
  total: number;
}

export default function ProgressBar({ current, total }: ProgressBarProps) {
  const progress = ((current) / total) * 100;

  return (
    <div className="w-full max-w-md mx-auto mb-12">
      <div className="flex justify-between items-center mb-4">
        <span className="font-raleway text-xs text-cream/35 tracking-[0.15em] uppercase" style={{ fontWeight: 300 }}>
          {current + 1} de {total}
        </span>
        <span className="font-raleway text-xs text-cream/35 tracking-[0.15em]" style={{ fontWeight: 300 }}>
          {Math.round(progress)}%
        </span>
      </div>
      <div className="h-[2px] w-full bg-wine-deep rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-gold-primary to-gold-light rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        />
      </div>
    </div>
  );
}
