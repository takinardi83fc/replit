export interface SajuQuestion {
  id: number;
  question: string;
  characteristic: string;
}

export const sajuQuestions: SajuQuestion[] = [
  { id: 1, question: '나는 새로운 프로젝트를 시작하는 것을 좋아한다', characteristic: 'positive' },
  { id: 2, question: '도전적인 상황에서 에너지가 생긴다', characteristic: 'positive' },
  { id: 3, question: '계획을 세우고 체계적으로 진행하는 것을 선호한다', characteristic: 'stable' },
  { id: 4, question: '안정적인 환경에서 가장 편안하다', characteristic: 'stable' },
  { id: 5, question: '감정 표현을 자유롭게 하는 편이다', characteristic: 'expressive' },
  { id: 6, question: '타인과의 상호작용을 중요하게 생각한다', characteristic: 'expressive' },
  { id: 7, question: '신중하고 조심스러운 성향이다', characteristic: 'cautious' },
  { id: 8, question: '리스크를 최소화하려고 한다', characteristic: 'cautious' },
  { id: 9, question: '직관에 따라 행동할 때가 많다', characteristic: 'intuitive' },
  { id: 10, question: '세부사항보다 전체 그림을 본다', characteristic: 'intuitive' },
  { id: 11, question: '논리와 객관성을 중시한다', characteristic: 'rational' },
  { id: 12, question: '결정할 때 데이터와 근거를 찾는다', characteristic: 'rational' },
  { id: 13, question: '변화와 다양성을 추구한다', characteristic: 'dynamic' },
  { id: 14, question: '새로운 것을 배우고 시도하는 것을 즐긴다', characteristic: 'dynamic' },
  { id: 15, question: '깊이 있는 관계와 경험을 중시한다', characteristic: 'profound' },
  { id: 16, question: '의미 있는 것에 집중하고 싶다', characteristic: 'profound' }
];
