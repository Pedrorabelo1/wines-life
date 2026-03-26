import { motion, AnimatePresence } from 'framer-motion';

interface QuizOption {
  text: string;
  description: string;
}

interface QuizQuestionProps {
  question: string;
  options: QuizOption[];
  questionIndex: number;
  onSelect: (optionIndex: number) => void;
}

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -300 : 300,
    opacity: 0,
  }),
};

export default function QuizQuestion({
  question,
  options,
  questionIndex,
  onSelect,
}: QuizQuestionProps) {
  return (
    <AnimatePresence mode="wait" custom={1}>
      <motion.div
        key={questionIndex}
        custom={1}
        variants={slideVariants}
        initial="enter"
        animate="center"
        exit="exit"
        transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="w-full max-w-2xl mx-auto"
      >
        {/* Question */}
        <h2 className="font-playfair text-2xl sm:text-3xl lg:text-4xl text-cream text-center leading-snug mb-12 sm:mb-14">
          {question}
        </h2>

        {/* Options */}
        <div className="flex flex-col gap-4 sm:gap-5">
          {options.map((opt, i) => (
            <motion.button
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.08, duration: 0.4 }}
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => onSelect(i)}
              className="group relative w-full text-left overflow-hidden cursor-pointer"
              style={{
                borderRadius: '20px',
                background: 'linear-gradient(135deg, rgba(45,10,10,0.8), rgba(26,5,5,0.9))',
                border: '1px solid rgba(201,168,76,0.12)',
                boxShadow: '0 2px 15px rgba(0,0,0,0.2)',
              }}
            >
              {/* Hover highlight */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                  background: 'linear-gradient(135deg, rgba(201,168,76,0.05), transparent)',
                  borderRadius: 'inherit',
                }}
              />

              <div className="relative z-10 px-7 py-6 sm:px-9 sm:py-7">
                <span className="font-playfair text-base sm:text-lg text-cream/90 group-hover:text-cream transition-colors duration-300 block">
                  {opt.text}
                </span>
                <span className="font-cormorant text-sm text-cream/35 group-hover:text-cream/50 transition-colors duration-300 block mt-2">
                  {opt.description}
                </span>
              </div>

              {/* Gold accent on hover */}
              <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gold-primary/0 group-hover:bg-gold-primary/50 transition-all duration-300" />
            </motion.button>
          ))}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
