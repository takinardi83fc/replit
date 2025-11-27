export interface AttachmentQuestion {
  id: number;
  question: string;
  dimension: 'anxiety' | 'avoidance';
}

export const attachmentQuestions: AttachmentQuestion[] = [
  { id: 1, question: '상대가 늦으면 "혹시 나에게 실망했나?"라는 생각이 든다', dimension: 'anxiety' },
  { id: 2, question: '감정 표현은 하고 싶지만, 너무 가까워질까 봐 조심스럽다', dimension: 'avoidance' },
  { id: 3, question: '갈등이 생기면 먼저 다가가서 해결하고 싶다', dimension: 'anxiety' },
  { id: 4, question: '누군가 내 공간에 들어오는 것이 편하지 않을 때가 있다', dimension: 'avoidance' },
  { id: 5, question: '상대가 멀어지는 느낌을 받으면 불안해진다', dimension: 'anxiety' },
  { id: 6, question: '친해져도 일정한 거리는 유지하고 싶다', dimension: 'avoidance' },
  { id: 7, question: '관계 문제가 생기면 대화를 통해 풀고 싶다', dimension: 'anxiety' },
  { id: 8, question: '감정적인 요구를 받으면 갑자기 숨막히는 느낌이 든다', dimension: 'avoidance' },
  { id: 9, question: '상대가 혼자 시간을 갖겠다고 하면 걱정된다', dimension: 'anxiety' },
  { id: 10, question: '깊은 관계가 되면 내 자유가 줄어들 것 같아 불안하다', dimension: 'avoidance' },
  { id: 11, question: '마음이 불안하면 상대의 행동을 계속 확인하고 싶다', dimension: 'anxiety' },
  { id: 12, question: '누군가 지나치게 나에게 기대면 부담스럽다', dimension: 'avoidance' },
  { id: 13, question: '관계에서 안정감과 예측 가능성이 중요하다', dimension: 'anxiety' },
  { id: 14, question: '감정적으로 너무 깊게 엮이는 것이 두렵다', dimension: 'avoidance' },
  { id: 15, question: '상대가 나에게 실망하지 않도록 계속 신경쓴다', dimension: 'anxiety' },
  { id: 16, question: '긴밀한 관계보다 독립적 관계가 편하다고 느낀다', dimension: 'avoidance' }
];
