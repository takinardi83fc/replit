export interface ADHDQuestion {
  id: number;
  question: string;
  category: 'focus' | 'distraction' | 'impulsivity';
}

export const adhdQuestions: ADHDQuestion[] = [
  // Focus/Concentration issues (집중 유지 어려움)
  {
    id: 1,
    question: '마음속에서 여러 생각이 동시에 튀어나와서 어느 것을 먼저 해야 할지 모를 때가 있다.',
    category: 'focus'
  },
  {
    id: 2,
    question: '집중을 시작하기까지 시간이 오래 걸리고, 시작하면 또 의외로 오래 버틸 때가 있다.',
    category: 'focus'
  },
  {
    id: 3,
    question: '해야 할 일을 알고 있어도, 몸이 그쪽으로 쉽게 움직여지지 않는다.',
    category: 'focus'
  },
  {
    id: 4,
    question: '미루는 습관 때문에 스트레스를 받지만, 해결해야 할 일은 갑자기 몰아서 한다.',
    category: 'focus'
  },
  {
    id: 5,
    question: '한 가지 일을 하다가 갑자기 다른 작업으로 넘어가는 경우가 많다.',
    category: 'focus'
  },
  {
    id: 6,
    question: '계획을 세우는 것은 좋아하지만, 실행 단계에서 흐름이 자주 끊긴다.',
    category: 'focus'
  },

  // Distractibility/Attention issues (산만함, 주의 분산)
  {
    id: 7,
    question: '중요한 일을 하고 있어도 사소한 알림이나 잡생각에 쉽게 끌린다.',
    category: 'distraction'
  },
  {
    id: 8,
    question: '약속 시간 관리가 어렵지만, 관심 있는 일에는 몰입해서 시간 감각이 사라지기도 한다.',
    category: 'distraction'
  },
  {
    id: 9,
    question: '물건을 둔 곳을 자주 잊거나, 깔끔하게 유지하는 게 어렵다.',
    category: 'distraction'
  },
  {
    id: 10,
    question: '말하려던 내용이 머릿속에서 갑자기 사라지는 경우가 있다.',
    category: 'distraction'
  },
  {
    id: 11,
    question: '머릿속이 조용해지는 시간이 거의 없다.',
    category: 'distraction'
  },
  {
    id: 12,
    question: '흥미 있는 일에는 몰입하지만 반복되는 일은 쉽게 질린다.',
    category: 'distraction'
  },

  // Impulsivity issues (충동성, 즉흥성)
  {
    id: 13,
    question: '작은 일이라도 "당장 떠오르면 바로 해야 할 것 같다"는 충동이 생긴다.',
    category: 'impulsivity'
  },
  {
    id: 14,
    question: '평소 조용히 있어야 할 상황에서도 손이나 발을 자주 움직인다.',
    category: 'impulsivity'
  },
  {
    id: 15,
    question: '지루한 일을 할 때는 집중한 척만 하게 되는 경우가 있다.',
    category: 'impulsivity'
  },
  {
    id: 16,
    question: '일을 끝냈을 때보다 시작할 때 더 피곤함을 느낀 적이 있다.',
    category: 'impulsivity'
  }
];
