export interface DarkEmpathQuestion {
  id: number;
  question: string;
  type: 'empathy' | 'influence';
}

export const darkEmpathQuestions: DarkEmpathQuestion[] = [
  { id: 1, question: '다른 사람의 표정을 보면 그들의 감정을 즉시 알 수 있다', type: 'empathy' },
  { id: 2, question: '나는 사람들의 마음을 자연스럽게 움직일 수 있는 말을 한다', type: 'influence' },
  { id: 3, question: '타인의 고통을 깊이 있게 공감하고 함께한다', type: 'empathy' },
  { id: 4, question: '나는 집단에서 자연스럽게 리더 역할을 맡는 편이다', type: 'influence' },
  { id: 5, question: '사람들의 감정 변화를 민감하게 감지한다', type: 'empathy' },
  { id: 6, question: '필요할 때 분위기를 주도하고 조정하는 능력이 있다', type: 'influence' },
  { id: 7, question: '누군가에게 상처를 주면 그것이 마음에 깊이 남는다', type: 'empathy' },
  { id: 8, question: '나는 설득 능력이 뛰어나고 다른 사람들을 설득하기 쉽다', type: 'influence' },
  { id: 9, question: '타인의 감정 상태를 읽고 그에 맞춰 대응한다', type: 'empathy' },
  { id: 10, question: '나는 사람들 앞에서 편하고, 주의를 끄는 것을 즐긴다', type: 'influence' },
  { id: 11, question: '친구가 힘들어하면 진심으로 위로해주고 싶다', type: 'empathy' },
  { id: 12, question: '나는 관계에서 주도권을 가지는 것을 자연스럽게 느낀다', type: 'influence' },
  { id: 13, question: '타인의 입장에서 생각해보는 것이 자연스럽다', type: 'empathy' },
  { id: 14, question: '나는 사람들의 신뢰를 얻고 영향력을 행사할 수 있다', type: 'influence' },
  { id: 15, question: '다른 사람의 감정이 나의 행동 결정에 중요한 역할을 한다', type: 'empathy' },
  { id: 16, question: '나는 필요할 때 감정적으로 분리되고 객관적으로 판단할 수 있다', type: 'influence' }
];
