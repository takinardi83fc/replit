export interface FiveElementsQuestion {
  id: number;
  question: string;
  element: 'wood' | 'fire' | 'earth' | 'metal' | 'water';
}

export const fiveElementsQuestions: FiveElementsQuestion[] = [
  { id: 1, question: '나는 새로운 것을 시작하는 데 거리낌이 없다', element: 'wood' },
  { id: 2, question: '나는 감정 표현이 풍부하고 사교적이다', element: 'fire' },
  { id: 3, question: '나는 안정감과 신뢰감을 중요하게 생각한다', element: 'earth' },
  { id: 4, question: '나는 논리적이고 체계적으로 행동한다', element: 'metal' },
  { id: 5, question: '나는 깊이 있는 생각을 하고 직관을 신뢰한다', element: 'water' },
  { id: 6, question: '나는 주변 사람들에게 자극과 영감을 준다', element: 'wood' },
  { id: 7, question: '나는 열정적이고 활기차다', element: 'fire' },
  { id: 8, question: '나는 다른 사람을 돌보고 배려하는 것을 좋아한다', element: 'earth' },
  { id: 9, question: '나는 규칙과 원칙을 중시한다', element: 'metal' },
  { id: 10, question: '나는 변화에 유연하게 적응한다', element: 'water' },
  { id: 11, question: '나는 도전적이고 진취적인 편이다', element: 'wood' },
  { id: 12, question: '나는 즐거움과 재미를 추구한다', element: 'fire' },
  { id: 13, question: '나는 현실적이고 실용적이다', element: 'earth' },
  { id: 14, question: '나는 계획을 세우고 체계적으로 실행한다', element: 'metal' },
  { id: 15, question: '나는 명상이나 조용한 시간이 필요하다', element: 'water' },
  { id: 16, question: '나는 새로운 도전을 두려워하지 않는다', element: 'wood' },
  { id: 17, question: '나는 주변을 밝고 긍정적으로 만든다', element: 'fire' },
  { id: 18, question: '나는 편안하고 조화로운 관계를 원한다', element: 'earth' },
  { id: 19, question: '나는 정확함과 효율성을 추구한다', element: 'metal' },
  { id: 20, question: '나는 창의적인 아이디어를 많이 가지고 있다', element: 'water' }
];

export const elementDescriptions: Record<string, { name: string; description: string; keywords: string[] }> = {
  wood: {
    name: '목(木)',
    description: '성장, 창의, 확장을 상징합니다. 새로운 것을 시작하고 도전하는 에너지를 가지고 있습니다.',
    keywords: ['도전', '창의', '확장', '성장', '진취']
  },
  fire: {
    name: '화(火)',
    description: '열정, 표현, 활동성을 상징합니다. 감정이 풍부하고 주변을 밝게 만드는 에너지입니다.',
    keywords: ['열정', '표현', '활동', '활기', '긍정']
  },
  earth: {
    name: '토(土)',
    description: '안정, 신뢰, 현실감을 상징합니다. 실질적이고 균형잡힌 에너지를 가지고 있습니다.',
    keywords: ['안정', '신뢰', '현실', '배려', '조화']
  },
  metal: {
    name: '금(金)',
    description: '논리, 결단, 구조화를 상징합니다. 체계적이고 명확한 에너지를 가지고 있습니다.',
    keywords: ['논리', '결단', '질서', '효율', '정확']
  },
  water: {
    name: '수(水)',
    description: '감성, 직관, 흐름을 상징합니다. 깊이 있고 창의적인 에너지를 가지고 있습니다.',
    keywords: ['감성', '직관', '창의', '유연', '깊이']
  }
};
