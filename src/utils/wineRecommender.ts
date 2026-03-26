import { wines, type Wine } from '../data/wines';

export interface QuizAnswers {
  ocasiao: number;
  sabor: number;
  harmonizacao: number;
  experiencia: number;
  investimento: number;
  quantidade: number;
}

interface TagWeights {
  [tag: string]: number;
}

const ocasiaoTags: TagWeights[] = [
  { romantico: 3, contemplativo: 1, sofisticado: 2 },
  { celebracao: 3, festivo: 3, memoravel: 2, impressionante: 1 },
  { corporativo: 3, impressionante: 3, versatil: 2, sofisticado: 2 },
  { contemplativo: 3, complexo: 3, raro: 2 },
];

const saborTags: TagWeights[] = [
  { encorpado: 3 },
  { leve: 3, refrescante: 2 },
  { frutado: 3 },
  { complexo: 3 },
];

const harmonizacaoTags: TagWeights[] = [
  { carnes: 3, encorpado: 1 },
  { peixes: 3, leve: 1, refrescante: 1 },
  { queijos: 2, versatil: 1 },
  { sobremesas: 2, festivo: 1 },
  {},
];

const experienciaTags: TagWeights[] = [
  { iniciante: 3, social: 1, versatil: 1 },
  { social: 3, versatil: 2 },
  { entusiasta: 3 },
  { conhecedor: 3, raro: 2 },
];

const investimentoTags: TagWeights[] = [
  { premium: 3 },
  { 'ultra-premium': 3 },
  { icone: 3 },
  {},
];

const faixaMap: Record<number, string[]> = {
  0: ['Premium'],
  1: ['Ultra Premium'],
  2: ['Ícone'],
  3: ['Premium', 'Ultra Premium', 'Ícone'],
};

export function recommendWines(answers: QuizAnswers): Wine[] {
  const scores = new Map<string, number>();

  wines.forEach((wine) => {
    let score = 0;

    const addTagScores = (tagWeights: TagWeights) => {
      for (const [tag, weight] of Object.entries(tagWeights)) {
        if (wine.tags.includes(tag)) {
          score += weight;
        }
      }
    };

    addTagScores(ocasiaoTags[answers.ocasiao] || {});
    addTagScores(saborTags[answers.sabor] || {});
    addTagScores(harmonizacaoTags[answers.harmonizacao] || {});
    addTagScores(experienciaTags[answers.experiencia] || {});
    addTagScores(investimentoTags[answers.investimento] || {});

    const allowedFaixas = faixaMap[answers.investimento] || ['Premium', 'Ultra Premium', 'Ícone'];
    if (!allowedFaixas.includes(wine.precoFaixa)) {
      score *= 0.3;
    }

    scores.set(wine.id, score);
  });

  const sorted = [...wines].sort((a, b) => {
    const scoreA = scores.get(a.id) || 0;
    const scoreB = scores.get(b.id) || 0;
    if (scoreB !== scoreA) return scoreB - scoreA;
    return 0;
  });

  const result: Wine[] = [];
  const usedTypes = new Set<string>();

  for (const wine of sorted) {
    if (result.length >= 5) break;
    if (result.length >= 3 && usedTypes.has(wine.tipo)) continue;
    result.push(wine);
    usedTypes.add(wine.tipo);
  }

  while (result.length < 5) {
    const remaining = sorted.filter((w) => !result.includes(w));
    if (remaining.length === 0) break;
    result.push(remaining[0]);
  }

  return result;
}

export function generateSubtitle(answers: QuizAnswers): string {
  const ocasioes = [
    'um jantar romântico',
    'uma celebração especial',
    'um evento sofisticado',
    'um momento de contemplação',
  ];

  const sabores = [
    'encorpados e intensos',
    'leves e refrescantes',
    'frutados e aromáticos',
    'complexos e envelhecidos',
  ];

  const ocasiao = ocasioes[answers.ocasiao] || 'sua ocasião especial';
  const sabor = sabores[answers.sabor] || 'seu perfil de sabor';

  return `Para ${ocasiao}, selecionamos rótulos ${sabor} que prometem uma experiência memorável.`;
}
