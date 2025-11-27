export interface LoveStyleQuestion {
  id: number;
  question: string;
  style: 'caregiver' | 'passionate' | 'analytical' | 'independent';
}

export const lovestyleQuestions: LoveStyleQuestion[] = [
  { id: 1, question: '상대의 작은 변화도 바로 알아차린다', style: 'caregiver' },
  { id: 2, question: '마음이 동하면 감정 표현 속도가 빨라진다', style: 'passionate' },
  { id: 3, question: '감정적인 문제를 논리적으로 해결하려 한다', style: 'analytical' },
  { id: 4, question: '연애 중에도 개인적인 공간이 반드시 필요하다', style: 'independent' },
  { id: 5, question: '상대를 챙겨주는 행동이 자연스럽다', style: 'caregiver' },
  { id: 6, question: '감정선이 타오를 때 속도를 멈추기 어렵다', style: 'passionate' },
  { id: 7, question: '갈등이 생기면 감정보다 해결책을 먼저 떠올린다', style: 'analytical' },
  { id: 8, question: '애정 표현이 많으면 오히려 불편해질 때가 있다', style: 'independent' },
  { id: 9, question: '상대가 힘들면 내 일처럼 신경 쓰인다', style: 'caregiver' },
  { id: 10, question: '감정이 크면 행동도 커진다', style: 'passionate' },
  { id: 11, question: '마음이 정리되기 전에는 감정을 드러내기 어렵다', style: 'analytical' },
  { id: 12, question: '관계에서 내가 너무 깊어질까 봐 조심한다', style: 'independent' },
  { id: 13, question: '상대를 위해 시간과 노력을 쓰는 것이 행복하다', style: 'caregiver' },
  { id: 14, question: '사랑하면 모든 건 직진이다', style: 'passionate' },
  { id: 15, question: '감정 문제를 말로 설명하는 것이 쉽지 않다', style: 'analytical' },
  { id: 16, question: '혼자만의 시간을 가져야 감정 균형이 잡힌다', style: 'independent' }
];
