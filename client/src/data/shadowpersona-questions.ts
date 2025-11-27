export interface ShadowPersonaQuestion {
  id: number;
  question: string;
  shadow: 'masked-strategist' | 'quiet-storm' | 'buried-flame' | 'detached-visionary' | 'hidden-rebel' | 'silent-protector';
}

export const shadowpersonaQuestions: ShadowPersonaQuestion[] = [
  { id: 1, question: '감정이 커지면 오히려 차갑게 식는 느낌이 든다', shadow: 'masked-strategist' },
  { id: 2, question: '사람들과 있을 때 말보다 관찰이 더 편하다', shadow: 'detached-visionary' },
  { id: 3, question: '억눌렸던 감정이 갑자기 올라올 때가 있다', shadow: 'quiet-storm' },
  { id: 4, question: '상대를 믿어도 내 마음을 전부 드러내긴 어렵다', shadow: 'masked-strategist' },
  { id: 5, question: '스트레스를 받으면 갑자기 모든 걸 내려놓고 싶어진다', shadow: 'hidden-rebel' },
  { id: 6, question: '감정 폭발보다 감정 차단이 더 익숙할 때가 있다', shadow: 'buried-flame' },
  { id: 7, question: '나만 아는 욕구나 충동이 조용히 쌓일 때가 있다', shadow: 'quiet-storm' },
  { id: 8, question: '관계에서 거리를 두고 싶은 순간이 갑자기 찾아온다', shadow: 'detached-visionary' },
  { id: 9, question: '말하지 않아도 이해해주길 바라는 마음이 있다', shadow: 'silent-protector' },
  { id: 10, question: '외부 자극보다 내면의 소리에 더 집중될 때가 있다', shadow: 'buried-flame' },
  { id: 11, question: '감정이 과열되면 한순간에 무감정해진다', shadow: 'masked-strategist' },
  { id: 12, question: '계획되지 않은 반항심이 튀어나올 때가 있다', shadow: 'hidden-rebel' },
  { id: 13, question: '내 감정은 깊지만 그 대부분을 숨긴다', shadow: 'silent-protector' },
  { id: 14, question: '방해받지 않을 때 진짜 나의 에너지가 올라온다', shadow: 'buried-flame' },
  { id: 15, question: '마음이 회복될 때까지 은밀한 거리를 유지한다', shadow: 'quiet-storm' },
  { id: 16, question: '감정적 균형보다 내면의 파동이 더 크게 작용한다', shadow: 'hidden-rebel' }
];
