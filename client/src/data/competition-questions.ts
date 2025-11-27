export interface CompetitionQuestion {
  id: number;
  question: string;
  drive: 'fire' | 'strategic' | 'balanced' | 'harmonizer';
}

export const competitionQuestions: CompetitionQuestion[] = [
  { id: 1, question: '경쟁 상황이 오면 에너지가 생긴다', drive: 'fire' },
  { id: 2, question: '누군가 나보다 잘하면 자극을 받는다', drive: 'fire' },
  { id: 3, question: '목표가 명확하면 속도가 빨라진다', drive: 'strategic' },
  { id: 4, question: '승패가 있는 구조가 더 집중된다', drive: 'fire' },
  { id: 5, question: '도전이 없으면 성장하지 못하는 느낌이 든다', drive: 'fire' },
  { id: 6, question: '상대가 나보다 앞서면 조용히 추격하고 싶다', drive: 'strategic' },
  { id: 7, question: '성취가 있어야 만족한다', drive: 'fire' },
  { id: 8, question: '실패하면 오래 기억되는 편이다', drive: 'strategic' },
  { id: 9, question: '노력보다 결과가 더 크게 느껴질 때가 있다', drive: 'fire' },
  { id: 10, question: '경쟁이 심하면 불편하지만 의욕은 생긴다', drive: 'balanced' },
  { id: 11, question: '전략적으로 움직이는 게 더 안정적이다', drive: 'strategic' },
  { id: 12, question: '감정적인 승부욕보다 계산된 승부욕이 강하다', drive: 'strategic' },
  { id: 13, question: '도전이 반복되면 힘들지만 중독적이다', drive: 'balanced' },
  { id: 14, question: '경쟁이 싫지만 나도 모르게 참여하게 된다', drive: 'harmonizer' },
  { id: 15, question: '누군가 인정해주면 더 크게 도전하고 싶다', drive: 'balanced' },
  { id: 16, question: '승부보다 나만의 페이스를 우선할 때가 있다', drive: 'harmonizer' }
];
