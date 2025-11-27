export interface IntrovertExtrovertQuestion {
  id: number;
  question: string;
  type: 'introversion' | 'extraversion';
}

export const introvertExtrovertQuestions: IntrovertExtrovertQuestion[] = [
  { id: 1, question: '사람들과 오래 함께 있으면 즐겁지만 에너지가 조금 소모된다', type: 'introversion' },
  { id: 2, question: '혼자 있는 시간이 있어야 마음이 정리된다', type: 'introversion' },
  { id: 3, question: '새로운 사람을 만나면 초반에 텐션을 유지하기 어렵다', type: 'introversion' },
  { id: 4, question: '예상치 못한 대화나 만남이 즐겁게 느껴진다', type: 'extraversion' },
  { id: 5, question: '친한 사람이라도 만남 전 약간 준비가 필요하다', type: 'introversion' },
  { id: 6, question: '즉흥적인 모임 제안이 좋게 느껴진다', type: 'extraversion' },
  { id: 7, question: '조용한 공간에서 오히려 생각이 잘 정리된다', type: 'introversion' },
  { id: 8, question: '이야기할 주제가 많으면 대화에서 에너지가 생긴다', type: 'extraversion' },
  { id: 9, question: '스트레스를 받으면 혼자만의 시간이 필요하다', type: 'introversion' },
  { id: 10, question: '분위기 좋은 모임은 피곤해도 가고 싶다', type: 'extraversion' },
  { id: 11, question: '낯선 사람 앞에서는 약간 경계심이 생긴다', type: 'introversion' },
  { id: 12, question: '친해진 사람들과 있을 때는 말이 많은 편이다', type: 'extraversion' },
  { id: 13, question: '긴 대화보다는 깊은 대화를 선호한다', type: 'introversion' },
  { id: 14, question: '여러 사람이 한꺼번에 말하면 재미있게 느껴진다', type: 'extraversion' },
  { id: 15, question: '감정 정리는 혼자 있을 때 더 잘 된다', type: 'introversion' },
  { id: 16, question: '활기찬 공간에서 머리가 맑아지는 느낌이 든다', type: 'extraversion' }
];
