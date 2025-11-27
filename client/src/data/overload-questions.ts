export interface OverloadQuestion {
  id: number;
  question: string;
  type: 'sensitivity' | 'absorber' | 'balanced' | 'blocker';
}

export const overloadQuestions: OverloadQuestion[] = [
  { id: 1, question: '여러 감정이 동시에 들어오면 머리가 복잡해진다', type: 'sensitivity' },
  { id: 2, question: '누군가 힘들어하면 그 감정이 나에게까지 전달된다', type: 'absorber' },
  { id: 3, question: '마음을 추스르는 데 시간이 걸릴 때가 있다', type: 'sensitivity' },
  { id: 4, question: '감정적으로 무거운 이야기 후엔 에너지가 소모된다', type: 'absorber' },
  { id: 5, question: '갈등 상황에서 감정부담이 크게 느껴진다', type: 'sensitivity' },
  { id: 6, question: '감정적 충격을 받으면 며칠씩 잔상이 남는다', type: 'absorber' },
  { id: 7, question: '타인의 표정과 분위기를 과하게 신경쓴다', type: 'sensitivity' },
  { id: 8, question: '감정 부담이 느껴지면 갑자기 거리두기를 하고 싶어진다', type: 'blocker' },
  { id: 9, question: '감정이 겹치면 혼란스러워 정리가 안 된다', type: 'absorber' },
  { id: 10, question: '감정적 자극이 작을 때 가장 안정적이다', type: 'balanced' },
  { id: 11, question: '감정 선이 너무 강하면 오히려 무감각해질 때가 있다', type: 'blocker' },
  { id: 12, question: '스트레스 상황에서는 감정을 잠시 꺼두고 행동한다', type: 'blocker' },
  { id: 13, question: '감정이 너무 빠르게 높아진다', type: 'sensitivity' },
  { id: 14, question: '감정이 너무 빨리 사라지기도 한다', type: 'balanced' },
  { id: 15, question: '누군가의 톤이 조금만 달라도 마음이 휘둘린다', type: 'sensitivity' },
  { id: 16, question: '과부하가 오면 혼자 있는 시간이 꼭 필요하다', type: 'absorber' }
];
