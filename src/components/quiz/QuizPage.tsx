import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import Header from '../layout/Header';
import PageTransition from '../layout/PageTransition';
import ProgressBar from './ProgressBar';
import QuizQuestion from './QuizQuestion';
import QuizResults from './QuizResults';
import { useWineRecommendation } from '../../hooks/useWineRecommendation';

const questions = [
  {
    question: 'Qual e a ocasiao?',
    options: [
      { text: 'Jantar romantico a dois', description: 'Elegancia, suavidade e harmonia' },
      { text: 'Celebracao especial', description: 'Aniversario, conquista ou marco memoravel' },
      { text: 'Evento corporativo ou social', description: 'Versatilidade e sofisticacao' },
      { text: 'Momento pessoal de apreciacao', description: 'Contemplacao e complexidade' },
    ],
  },
  {
    question: 'Qual o perfil de sabor que mais te atrai?',
    options: [
      { text: 'Encorpado e intenso', description: 'Tintos potentes com presenca marcante' },
      { text: 'Leve e refrescante', description: 'Brancos e roses vibrantes' },
      { text: 'Frutado e aromatico', description: 'Sabores expressivos e convidativos' },
      { text: 'Complexo e envelhecido', description: 'Safras especiais com camadas de sabor' },
    ],
  },
  {
    question: 'Havera harmonizacao com algum prato?',
    options: [
      { text: 'Carnes vermelhas ou churrasco', description: 'Tintos encorpados sao ideais' },
      { text: 'Peixes, frutos do mar ou saladas', description: 'Brancos e roses se destacam' },
      { text: 'Massas, risotos ou queijos', description: 'Versatilidade gastronomica' },
      { text: 'Sobremesas ou apreciado sozinho', description: 'Espumantes e vinhos especiais' },
      { text: 'Ainda nao sei / diversos pratos', description: 'Vamos recomendar opcoes versateis' },
    ],
  },
  {
    question: 'Qual e a sua experiencia com vinhos?',
    options: [
      { text: 'Estou comecando a explorar', description: 'Rotulos acessiveis e faceis de apreciar' },
      { text: 'Aprecio socialmente, conheco o basico', description: 'Boa relacao qualidade e experiencia' },
      { text: 'Entusiasta — gosto de explorar rotulos', description: 'Vinhos diferenciados com boa historia' },
      { text: 'Conhecedor — busco safras especificas', description: 'Raridades e rotulos exclusivos' },
    ],
  },
  {
    question: 'Qual faixa de investimento por garrafa?',
    options: [
      { text: 'Ate R$ 200', description: 'Qualidade acessivel e surpreendente' },
      { text: 'R$ 200 a R$ 800', description: 'Experiencia diferenciada' },
      { text: 'Acima de R$ 800', description: 'O melhor, sem limites' },
      { text: 'Quero orientacao — me surpreenda', description: 'Todas as faixas consideradas' },
    ],
  },
  {
    question: 'Quantas garrafas voce pretende encomendar?',
    options: [
      { text: '1 a 2 garrafas', description: 'Momento especial e memoravel' },
      { text: '3 a 6 garrafas', description: 'Pequena selecao curada' },
      { text: '6+ garrafas', description: 'Evento ou colecao' },
      { text: 'Estou apenas explorando', description: 'Sem compromisso, recomendacao livre' },
    ],
  },
];

export default function QuizPage() {
  const { state, answerQuestion, goBack, reset } = useWineRecommendation();

  return (
    <PageTransition>
      <div className="min-h-screen animated-gradient noise-overlay">
        <Header title="Encontre Seu Vinho" />

        <main className="pb-20 px-5 sm:px-8 lg:px-10 min-h-screen flex flex-col items-center justify-center" style={{ paddingTop: '8rem' }}>
          {!state.isComplete ? (
            <>
              <ProgressBar current={state.currentQuestion} total={questions.length} />

              {/* Back button */}
              {state.currentQuestion > 0 && (
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onClick={goBack}
                  className="flex items-center gap-2 text-cream/35 hover:text-cream/65 transition-colors duration-300 mb-8 cursor-pointer"
                >
                  <ArrowLeft size={15} strokeWidth={1.5} />
                  <span className="font-raleway text-xs tracking-[0.15em] uppercase" style={{ fontWeight: 300 }}>
                    Voltar
                  </span>
                </motion.button>
              )}

              <QuizQuestion
                question={questions[state.currentQuestion].question}
                options={questions[state.currentQuestion].options}
                questionIndex={state.currentQuestion}
                onSelect={answerQuestion}
              />
            </>
          ) : (
            state.results && (
              <QuizResults
                wines={state.results}
                subtitle={state.subtitle}
                onReset={reset}
              />
            )
          )}
        </main>
      </div>
    </PageTransition>
  );
}
