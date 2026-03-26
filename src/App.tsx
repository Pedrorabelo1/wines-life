import { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import LandingPage from './components/landing/LandingPage';

const CatalogPage = lazy(() => import('./components/catalog/CatalogPage'));
const QuizPage = lazy(() => import('./components/quiz/QuizPage'));

function LoadingFallback() {
  return (
    <div className="min-h-screen bg-wine-darkest flex items-center justify-center">
      <div className="font-playfair text-xl text-gold-primary/50 tracking-widest animate-pulse">
        Wine's Life
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AnimatePresence mode="wait">
      <Suspense fallback={<LoadingFallback />}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/catalogo" element={<CatalogPage />} />
          <Route path="/quiz" element={<QuizPage />} />
        </Routes>
      </Suspense>
    </AnimatePresence>
  );
}
