export interface DISCQuestion {
  id: number;
  question: string;
  type: 'd' | 'i' | 's' | 'c';
}

export const discQuestions: DISCQuestion[] = [
  { id: 1, question: '원하는 방향이 보이면 바로 밀어붙이고 싶다', type: 'd' },
  { id: 2, question: '사람들과 이야기할 때 에너지가 올라가는 편이다', type: 'i' },
  { id: 3, question: '갑작스러운 변화보다 익숙한 방식이 편하다', type: 's' },
  { id: 4, question: '정답과 정확성을 중요하게 생각한다', type: 'c' },
  { id: 5, question: '갈등 상황에서 물러서기보다 맞받아치는 편이다', type: 'd' },
  { id: 6, question: '여러 사람 사이에 있을 때 자연스럽게 주도권을 잡는다', type: 'i' },
  { id: 7, question: '일정한 페이스로 꾸준히 가는 게 안정적이다', type: 's' },
  { id: 8, question: '실수를 최소화하기 위해 여러 번 확인한다', type: 'c' },
  { id: 9, question: '목표가 생기면 다른 걸 제쳐두고 몰입한다', type: 'd' },
  { id: 10, question: '주변 사람의 반응이 나에게 큰 영향을 준다', type: 'i' },
  { id: 11, question: '급하게 몰아치는 일정보다 여유 있는 흐름을 선호한다', type: 's' },
  { id: 12, question: '결정하기 전 정보를 최대한 모으고 싶다', type: 'c' },
  { id: 13, question: '경쟁 상황에서 오히려 힘이 난다', type: 'd' },
  { id: 14, question: '누군가 날 좋아하는지 신경 쓰는 편이다', type: 'i' },
  { id: 15, question: '타인의 기대를 저버리지 않으려고 노력한다', type: 's' },
  { id: 16, question: '규칙과 기준이 명확해야 마음이 편하다', type: 'c' }
];
