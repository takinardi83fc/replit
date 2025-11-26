export interface MBTIQuestion {
  id: number;
  dimension: 'EI' | 'SN' | 'TF' | 'JP';
  question: string;
  optionA: {
    text: string;
    type: 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P';
  };
  optionB: {
    text: string;
    type: 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P';
  };
}

export const mbtiQuestions: MBTIQuestion[] = [
  {
    id: 1,
    dimension: 'EI',
    question: '친구들과의 모임 후 당신은?',
    optionA: { text: '에너지가 충전되고 기분이 좋다', type: 'E' },
    optionB: { text: '혼자만의 시간이 필요하다', type: 'I' }
  },
  {
    id: 2,
    dimension: 'EI',
    question: '새로운 사람을 만날 때 당신은?',
    optionA: { text: '먼저 다가가서 대화를 시작한다', type: 'E' },
    optionB: { text: '상대방이 먼저 말을 걸어주길 기다린다', type: 'I' }
  },
  {
    id: 3,
    dimension: 'EI',
    question: '주말에 더 선호하는 활동은?',
    optionA: { text: '친구들과 활발하게 놀기', type: 'E' },
    optionB: { text: '집에서 조용히 쉬기', type: 'I' }
  },
  {
    id: 4,
    dimension: 'EI',
    question: '생각을 정리할 때 당신은?',
    optionA: { text: '다른 사람과 이야기하면서 정리한다', type: 'E' },
    optionB: { text: '혼자 조용히 생각하며 정리한다', type: 'I' }
  },
  {
    id: 5,
    dimension: 'SN',
    question: '새로운 것을 배울 때 당신은?',
    optionA: { text: '구체적인 사실과 세부사항에 집중한다', type: 'S' },
    optionB: { text: '전체적인 개념과 의미를 파악한다', type: 'N' }
  },
  {
    id: 6,
    dimension: 'SN',
    question: '문제를 해결할 때 당신은?',
    optionA: { text: '검증된 방법과 경험을 활용한다', type: 'S' },
    optionB: { text: '새로운 방법과 가능성을 탐색한다', type: 'N' }
  },
  {
    id: 7,
    dimension: 'SN',
    question: '일상에서 더 중요하게 생각하는 것은?',
    optionA: { text: '현실적이고 실용적인 것', type: 'S' },
    optionB: { text: '창의적이고 혁신적인 것', type: 'N' }
  },
  {
    id: 8,
    dimension: 'SN',
    question: '대화할 때 당신은?',
    optionA: { text: '구체적인 사실과 예시를 든다', type: 'S' },
    optionB: { text: '추상적인 개념과 아이디어를 말한다', type: 'N' }
  },
  {
    id: 9,
    dimension: 'TF',
    question: '결정을 내릴 때 더 중요한 것은?',
    optionA: { text: '논리적 분석과 객관적 사실', type: 'T' },
    optionB: { text: '사람들의 감정과 관계', type: 'F' }
  },
  {
    id: 10,
    dimension: 'TF',
    question: '친구가 고민을 털어놓을 때 당신은?',
    optionA: { text: '문제 해결 방법을 제시한다', type: 'T' },
    optionB: { text: '공감하고 위로한다', type: 'F' }
  },
  {
    id: 11,
    dimension: 'TF',
    question: '비판을 받을 때 당신은?',
    optionA: { text: '합리적인지 객관적으로 판단한다', type: 'T' },
    optionB: { text: '감정적으로 먼저 반응한다', type: 'F' }
  },
  {
    id: 12,
    dimension: 'TF',
    question: '의견 충돌이 있을 때 당신은?',
    optionA: { text: '논리적으로 설득한다', type: 'T' },
    optionB: { text: '상대방의 입장을 이해하려 한다', type: 'F' }
  },
  {
    id: 13,
    dimension: 'JP',
    question: '여행 계획을 세울 때 당신은?',
    optionA: { text: '일정과 장소를 미리 상세히 정한다', type: 'J' },
    optionB: { text: '대략적인 방향만 정하고 즉흥적으로 움직인다', type: 'P' }
  },
  {
    id: 14,
    dimension: 'JP',
    question: '일을 시작할 때 당신은?',
    optionA: { text: '계획을 세우고 체계적으로 진행한다', type: 'J' },
    optionB: { text: '일단 시작하고 상황에 따라 조정한다', type: 'P' }
  },
  {
    id: 15,
    dimension: 'JP',
    question: '마감 기한이 있는 일은?',
    optionA: { text: '미리미리 끝내놓는다', type: 'J' },
    optionB: { text: '마감 직전에 집중해서 한다', type: 'P' }
  },
  {
    id: 16,
    dimension: 'JP',
    question: '예상치 못한 변화가 생기면?',
    optionA: { text: '불편하고 스트레스를 받는다', type: 'J' },
    optionB: { text: '새로운 가능성으로 받아들인다', type: 'P' }
  }
];
