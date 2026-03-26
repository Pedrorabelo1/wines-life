import { useState, useCallback } from 'react';
import { recommendWines, generateSubtitle, type QuizAnswers } from '../utils/wineRecommender';
import type { Wine } from '../data/wines';

export interface QuizState {
  currentQuestion: number;
  answers: Partial<QuizAnswers>;
  results: Wine[] | null;
  subtitle: string;
  isComplete: boolean;
}

const answerKeys: (keyof QuizAnswers)[] = [
  'ocasiao',
  'sabor',
  'harmonizacao',
  'experiencia',
  'investimento',
  'quantidade',
];

export function useWineRecommendation() {
  const [state, setState] = useState<QuizState>({
    currentQuestion: 0,
    answers: {},
    results: null,
    subtitle: '',
    isComplete: false,
  });

  const answerQuestion = useCallback((optionIndex: number) => {
    setState((prev) => {
      const key = answerKeys[prev.currentQuestion];
      const newAnswers = { ...prev.answers, [key]: optionIndex };
      const nextQuestion = prev.currentQuestion + 1;

      if (nextQuestion >= 6) {
        const fullAnswers = newAnswers as QuizAnswers;
        const results = recommendWines(fullAnswers);
        const subtitle = generateSubtitle(fullAnswers);
        return {
          ...prev,
          answers: newAnswers,
          results,
          subtitle,
          isComplete: true,
          currentQuestion: nextQuestion,
        };
      }

      return {
        ...prev,
        answers: newAnswers,
        currentQuestion: nextQuestion,
      };
    });
  }, []);

  const goBack = useCallback(() => {
    setState((prev) => {
      if (prev.currentQuestion <= 0) return prev;
      const key = answerKeys[prev.currentQuestion - 1];
      const newAnswers = { ...prev.answers };
      delete newAnswers[key];
      return {
        ...prev,
        currentQuestion: prev.currentQuestion - 1,
        answers: newAnswers,
        results: null,
        subtitle: '',
        isComplete: false,
      };
    });
  }, []);

  const reset = useCallback(() => {
    setState({
      currentQuestion: 0,
      answers: {},
      results: null,
      subtitle: '',
      isComplete: false,
    });
  }, []);

  return { state, answerQuestion, goBack, reset };
}
