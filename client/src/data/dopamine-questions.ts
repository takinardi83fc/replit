export interface DopamineQuestion {
  id: number;
  question: string;
  dimension: 'reward-seeking' | 'stimulation-sensitivity' | 'boredom-tolerance' | 'instant-reward';
}

export const dopamineQuestions: DopamineQuestion[] = [
  { id: 1, question: '새로운 자극이 없으면 집중이 흐트러질 때가 있다', dimension: 'stimulation-sensitivity' },
  { id: 2, question: '재미있어 보이는 일은 바로 시작하고 싶다', dimension: 'instant-reward' },
  { id: 3, question: '예상 가능한 일정이 편하지만, 가끔은 너무 지루하다', dimension: 'boredom-tolerance' },
  { id: 4, question: '빨리 결과가 보이는 일이 더 동기부여된다', dimension: 'instant-reward' },
  { id: 5, question: '단조로운 작업은 빨리 질리는 편이다', dimension: 'reward-seeking' },
  { id: 6, question: '감정이나 분위기가 강렬할수록 집중력이 올라간다', dimension: 'stimulation-sensitivity' },
  { id: 7, question: '불확실한 상황에서도 도전하고 싶은 마음이 든다', dimension: 'reward-seeking' },
  { id: 8, question: '해야 할 일보다 즐거운 일을 먼저 하고 싶다', dimension: 'instant-reward' },
  { id: 9, question: '일정한 루틴이 안정감을 주지만, 오래 지속되면 답답해진다', dimension: 'boredom-tolerance' },
  { id: 10, question: '스릴 있는 상황이 오히려 나를 깨운다', dimension: 'stimulation-sensitivity' },
  { id: 11, question: '작은 보상이어도 즉시 보이면 더 의욕이 생긴다', dimension: 'instant-reward' },
  { id: 12, question: '고요한 환경이 편하지만 쉽게 지루해진다', dimension: 'boredom-tolerance' },
  { id: 13, question: '새로운 취미를 시작하면 초반에 강하게 몰입한다', dimension: 'reward-seeking' },
  { id: 14, question: '리스크가 조금 있는 상황이 더 흥미롭다', dimension: 'stimulation-sensitivity' },
  { id: 15, question: '여러 자극이 한꺼번에 들어오면 오히려 활기찬 느낌이다', dimension: 'reward-seeking' },
  { id: 16, question: '기분 전환이 빨리 필요한 편이다', dimension: 'instant-reward' }
];
