export interface BorderlineStyleQuestion {
  id: number;
  question: string;
  axis: 'processingSpeed' | 'infoStyle' | 'planningStyle' | 'taskStyle';
  direction: 'forward' | 'reverse';
}

export const borderlineStyleQuestions: BorderlineStyleQuestion[] = [
  // processingSpeed (빠른 스캐너 vs 깊이 탐구)
  {
    id: 1,
    question: '전체적인 그림을 먼저 파악한 다음 세부 내용을 채워 넣는 편이다.',
    axis: 'processingSpeed',
    direction: 'forward'
  },
  {
    id: 2,
    question: '복잡한 내용을 접하면 일단 대략적으로 어떤 내용인지부터 잡고 본다.',
    axis: 'processingSpeed',
    direction: 'forward'
  },
  {
    id: 3,
    question: '설명을 들을 때 "이게 핵심이겠다" 싶은 부분을 자동으로 골라 듣는 편이다.',
    axis: 'processingSpeed',
    direction: 'forward'
  },
  {
    id: 4,
    question: '새로운 개념을 이해할 때 시간이 걸리지만, 한 번 이해하면 오래 기억하는 편이다.',
    axis: 'processingSpeed',
    direction: 'reverse'
  },

  // infoStyle (텍스트/언어 vs 이미지/시각)
  {
    id: 5,
    question: '글로 길게 설명된 내용보다 그림이나 예시가 있을 때 이해가 더 잘 된다.',
    axis: 'infoStyle',
    direction: 'forward'
  },
  {
    id: 6,
    question: '설명을 들을 때, 머릿속에서 장면이나 그림처럼 떠올리는 편이다.',
    axis: 'infoStyle',
    direction: 'forward'
  },
  {
    id: 7,
    question: '예시나 그림이 없으면 내용을 잘 잡기 어렵다고 느낄 때가 있다.',
    axis: 'infoStyle',
    direction: 'forward'
  },
  {
    id: 8,
    question: '상세한 글 설명만으로도 내용을 잘 이해할 수 있는 편이다.',
    axis: 'infoStyle',
    direction: 'reverse'
  },

  // planningStyle (계획형 vs 즉흥형)
  {
    id: 9,
    question: '새로운 일을 시작할 때, 세부 계획을 세우기보다는 하면서 익숙해지는 편이다.',
    axis: 'planningStyle',
    direction: 'forward'
  },
  {
    id: 10,
    question: '계획을 세우면 비교적 그 계획대로 움직이는 편이다.',
    axis: 'planningStyle',
    direction: 'reverse'
  },
  {
    id: 11,
    question: '새로운 것을 배울 때 직접 해보면서 익히는 것이 가장 빠르다고 느낀다.',
    axis: 'planningStyle',
    direction: 'forward'
  },
  {
    id: 12,
    question: '해야 할 일을 목록으로 적어두고 체크하는 편이다.',
    axis: 'planningStyle',
    direction: 'reverse'
  },

  // taskStyle (단일집중 vs 멀티작업)
  {
    id: 13,
    question: '한 번에 한 가지 일에만 집중해야 마음이 편하다.',
    axis: 'taskStyle',
    direction: 'reverse'
  },
  {
    id: 14,
    question: '여러 일을 조금씩 같이 진행하다가 한꺼번에 마무리하는 경우가 많다.',
    axis: 'taskStyle',
    direction: 'forward'
  },
  {
    id: 15,
    question: '동시에 여러 자극이 들어오면 잠시 멍해지는 느낌이 들 수 있다.',
    axis: 'taskStyle',
    direction: 'reverse'
  },
  {
    id: 16,
    question: '마감이 다가와야 속도가 붙는 경우가 있다.',
    axis: 'taskStyle',
    direction: 'forward'
  }
];
