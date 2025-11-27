export interface InnerPersonaQuestion {
  id: number;
  question: string;
  persona: 'strategist' | 'guardian' | 'deep-feeler' | 'inner-flame';
}

export const innerpersonaQuestions: InnerPersonaQuestion[] = [
  { id: 1, question: '겉으로는 차분하지만 속에서는 여러 생각이 동시에 돌아가곤 한다', persona: 'strategist' },
  { id: 2, question: '중요한 사람들을 지키기 위해 아무 말 없이 행동으로 먼저 움직인다', persona: 'guardian' },
  { id: 3, question: '감정이 깊게 스며들어 오래 머물 때가 있다', persona: 'deep-feeler' },
  { id: 4, question: '특정 순간 갑자기 큰 에너지가 솟구칠 때가 있다', persona: 'inner-flame' },
  { id: 5, question: '말하지 않아도 나만의 계산이 끝나 있을 때가 있다', persona: 'strategist' },
  { id: 6, question: '누군가 힘들어하면 자연스럽게 돕고 싶어진다', persona: 'guardian' },
  { id: 7, question: '감정은 겉보다 내면에서 더 크게 움직인다', persona: 'deep-feeler' },
  { id: 8, question: '결정해야 할 때 내적 직감이 강하게 튀어나온다', persona: 'inner-flame' },
  { id: 9, question: '조용한 관찰이 사람을 파악하는 데 도움이 된다', persona: 'strategist' },
  { id: 10, question: '관계가 깊어지면 보호 본능이 강해진다', persona: 'guardian' },
  { id: 11, question: '감정이 온몸을 가득 채우는 느낌이 들 때가 있다', persona: 'deep-feeler' },
  { id: 12, question: '몰입하면 주변이 잘 안 보일 정도로 에너지가 집중된다', persona: 'inner-flame' },
  { id: 13, question: '표정보다 생각이 먼저 움직일 때가 많다', persona: 'strategist' },
  { id: 14, question: '행동보다 마음이 먼저 반응할 때가 많다', persona: 'guardian' },
  { id: 15, question: '감정이 강하면 말보다 행동으로 표현하는 편이다', persona: 'deep-feeler' },
  { id: 16, question: '나를 움직이게 하는 힘이 순간적으로 강하게 튀어나온다', persona: 'inner-flame' }
];
