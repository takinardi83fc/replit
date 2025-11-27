export interface DarkEmpathQuestion {
  id: number;
  question: string;
  type: 'empath' | 'dark';
}

export const darkEmpathQuestions: DarkEmpathQuestion[] = [
  { id: 1, question: '타인의 감정을 깊이 있게 감지할 수 있다', type: 'empath' },
  { id: 2, question: '누군가의 진정한 의도를 직관적으로 알아챈다', type: 'dark' },
  { id: 3, question: '다른 사람의 고통을 마치 내 것처럼 느낀다', type: 'empath' },
  { id: 4, question: '사람을 조종하는 것이 쉽다고 느낄 때가 있다', type: 'dark' },
  { id: 5, question: '타인의 약점을 쉽게 파악한다', type: 'dark' },
  { id: 6, question: '다른 사람을 도와주는 것에서 깊은 만족을 느낀다', type: 'empath' },
  { id: 7, question: '나만의 이득을 위해 타인을 이용할 수 있다', type: 'dark' },
  { id: 8, question: '공감 능력이 뛰어나다고 생각한다', type: 'empath' },
  { id: 9, question: '타인을 지배하고 싶은 욕구가 있다', type: 'dark' },
  { id: 10, question: '감정적으로 민감한 편이다', type: 'empath' },
  { id: 11, question: '냉정하고 객관적인 판단을 할 수 있다', type: 'dark' },
  { id: 12, question: '타인의 감정을 무시할 수 있다', type: 'dark' },
  { id: 13, question: '타인의 고통에 진정으로 마음이 아프다', type: 'empath' },
  { id: 14, question: '도덕이나 윤리를 크게 고려하지 않을 때가 있다', type: 'dark' },
  { id: 15, question: '남다른 감정 지능을 가졌다고 느낀다', type: 'empath' },
  { id: 16, question: '타인의 신뢰를 이용하는 것을 거리낌 없이 할 수 있다', type: 'dark' }
];
