export interface EQQuestion {
  id: number;
  question: string;
  dimension: 'self-awareness' | 'self-regulation' | 'social-awareness' | 'relationship-management';
}

export const eqQuestions: EQQuestion[] = [
  { id: 1, question: '감정이 올라오면 스스로 알아차리는데 시간이 걸린다', dimension: 'self-awareness' },
  { id: 2, question: '불편한 감정이 들어도 겉으로는 티를 내지 않는다', dimension: 'self-regulation' },
  { id: 3, question: '상대의 표정이나 분위기 변화를 빨리 감지한다', dimension: 'social-awareness' },
  { id: 4, question: '감정적으로 복잡한 상황에서 차분함을 유지하려 한다', dimension: 'self-regulation' },
  { id: 5, question: '화가 나도 바로 반응하기보다 잠시 멈추는 편이다', dimension: 'self-regulation' },
  { id: 6, question: '누군가 힘들어하면 자연스럽게 도와주고 싶어진다', dimension: 'social-awareness' },
  { id: 7, question: '감정이 크게 흔들리면 생각 정리가 잘 안 될 때가 있다', dimension: 'self-awareness' },
  { id: 8, question: '모임에서 분위기를 맞추기 위해 말을 맞추는 편이다', dimension: 'relationship-management' },
  { id: 9, question: '스트레스가 오면 감정보다 해결책을 먼저 떠올린다', dimension: 'self-regulation' },
  { id: 10, question: '타인의 감정이 내 기분에 영향을 주기도 한다', dimension: 'self-awareness' },
  { id: 11, question: '하고 싶은 말을 참고 상황을 우선 볼 때가 많다', dimension: 'relationship-management' },
  { id: 12, question: '상대가 말을 하지 않아도 기분을 대략 파악할 수 있다', dimension: 'social-awareness' },
  { id: 13, question: '갈등이 생기면 감정보다 논리적 합의를 우선 생각한다', dimension: 'relationship-management' },
  { id: 14, question: '긴장되는 상황에서도 표정 관리가 잘 되는 편이다', dimension: 'self-regulation' },
  { id: 15, question: '감정 표현이 솔직해야 관계가 편해진다', dimension: 'relationship-management' },
  { id: 16, question: '감정이 복잡할수록 행동을 결정하기 어려워진다', dimension: 'self-awareness' }
];
