export interface IntroExtroQuestion {
  id: number;
  questionKo: string;
  questionEn: string;
  type: 'I' | 'E';
}

export const introExtroQuestions: IntroExtroQuestion[] = [
  { id: 1, questionKo: '혼자 있는 시간이 필요하다.', questionEn: 'I need time alone.', type: 'I' },
  { id: 2, questionKo: '사람들과 있을 때 에너지가 난다.', questionEn: 'I gain energy when with people.', type: 'E' },
  { id: 3, questionKo: '새로운 사람을 만나는 게 즐겁다.', questionEn: 'I enjoy meeting new people.', type: 'E' },
  { id: 4, questionKo: '혼잡한 곳이 피곤하다.', questionEn: 'Crowded places tire me.', type: 'I' },
  { id: 5, questionKo: '말로 표현하는 게 편하다.', questionEn: 'I am comfortable expressing verbally.', type: 'E' },
  { id: 6, questionKo: '글로 생각을 정리한다.', questionEn: 'I organize thoughts through writing.', type: 'I' },
  { id: 7, questionKo: '즉흥적 만남이 즐겁다.', questionEn: 'I enjoy spontaneous meetings.', type: 'E' },
  { id: 8, questionKo: '깊은 대화를 좋아한다.', questionEn: 'I like deep conversations.', type: 'I' },
  { id: 9, questionKo: '그룹활동을 즐긴다.', questionEn: 'I enjoy group activities.', type: 'E' },
  { id: 10, questionKo: '사람과의 교류가 동기부여된다.', questionEn: 'Interaction with people motivates me.', type: 'E' },
  { id: 11, questionKo: '감정 회복 시간이 필요하다.', questionEn: 'I need time for emotional recovery.', type: 'I' },
  { id: 12, questionKo: '주도적으로 나서기보다 관찰한다.', questionEn: 'I observe rather than take the lead.', type: 'I' }
];

export type IntroExtroType = 'introvert' | 'extrovert' | 'ambivert';

export interface IntroExtroProfile {
  type: IntroExtroType;
  nameKo: string;
  nameEn: string;
  emoji: string;
  summaryKo: string;
  summaryEn: string;
  characteristicsKo: string[];
  characteristicsEn: string[];
  strengthsKo: string[];
  strengthsEn: string[];
  weaknessesKo: string[];
  weaknessesEn: string[];
  adviceKo: string;
  adviceEn: string;
}

export const introExtroProfiles: Record<IntroExtroType, IntroExtroProfile> = {
  introvert: {
    type: 'introvert',
    nameKo: '내향형',
    nameEn: 'Introvert',
    emoji: '🌙',
    summaryKo: '혼자만의 시간에서 에너지를 충전하는 내향적 성향입니다. 깊은 사고와 관찰을 즐깁니다.',
    summaryEn: 'An introverted tendency that recharges energy in alone time. Enjoys deep thinking and observation.',
    characteristicsKo: ['혼자만의 시간 필요', '깊은 사고', '관찰력', '경청', '신중한 행동'],
    characteristicsEn: ['Need for alone time', 'Deep thinking', 'Observation', 'Listening', 'Careful action'],
    strengthsKo: ['집중력', '통찰력', '독립성', '깊이', '신중함'],
    strengthsEn: ['Focus', 'Insight', 'Independence', 'Depth', 'Carefulness'],
    weaknessesKo: ['사회적 소통 어려움', '자기 표현 부족', '고립 경향'],
    weaknessesEn: ['Difficulty in social communication', 'Lack of self-expression', 'Tendency to isolate'],
    adviceKo: '혼자만의 시간도 좋지만, 때로는 사람들과의 교류가 새로운 에너지가 됩니다.',
    adviceEn: 'Alone time is good, but sometimes interaction with people becomes new energy.'
  },
  extrovert: {
    type: 'extrovert',
    nameKo: '외향형',
    nameEn: 'Extrovert',
    emoji: '☀️',
    summaryKo: '사람들과의 교류에서 에너지를 얻는 외향적 성향입니다. 활발한 소통을 즐깁니다.',
    summaryEn: 'An extroverted tendency that gains energy from interaction with people. Enjoys active communication.',
    characteristicsKo: ['사교적', '활발한 소통', '적극적 참여', '즉흥성', '에너지 넘침'],
    characteristicsEn: ['Sociable', 'Active communication', 'Active participation', 'Spontaneity', 'Energetic'],
    strengthsKo: ['사교성', '표현력', '적응력', '네트워킹', '활력'],
    strengthsEn: ['Sociability', 'Expressiveness', 'Adaptability', 'Networking', 'Vitality'],
    weaknessesKo: ['깊이 부족', '혼자 있기 어려움', '충동적 행동'],
    weaknessesEn: ['Lack of depth', 'Difficulty being alone', 'Impulsive behavior'],
    adviceKo: '사람들과의 교류도 좋지만, 가끔은 혼자만의 시간도 중요합니다.',
    adviceEn: 'Interaction with people is good, but sometimes alone time is also important.'
  },
  ambivert: {
    type: 'ambivert',
    nameKo: '양향형 (Ambivert)',
    nameEn: 'Ambivert',
    emoji: '🌗',
    summaryKo: '내향과 외향 사이의 균형 잡힌 성향입니다. 상황에 따라 유연하게 적응합니다.',
    summaryEn: 'A balanced tendency between introversion and extroversion. Adapts flexibly according to situations.',
    characteristicsKo: ['상황 적응력', '균형 잡힌 소통', '유연성', '다양한 에너지원', '조화로움'],
    characteristicsEn: ['Situational adaptability', 'Balanced communication', 'Flexibility', 'Various energy sources', 'Harmony'],
    strengthsKo: ['유연성', '균형감', '적응력', '다재다능', '공감력'],
    strengthsEn: ['Flexibility', 'Balance', 'Adaptability', 'Versatility', 'Empathy'],
    weaknessesKo: ['정체성 혼란', '일관성 부족', '양쪽 극단 이해 어려움'],
    weaknessesEn: ['Identity confusion', 'Lack of consistency', 'Difficulty understanding both extremes'],
    adviceKo: '균형은 큰 강점입니다. 상황에 맞게 유연하게 대응하되 자신만의 중심을 유지하세요.',
    adviceEn: 'Balance is a great strength. Respond flexibly to situations while maintaining your own center.'
  }
};

export function getIntroExtroProfile(iScore: number, eScore: number): IntroExtroProfile {
  const diff = Math.abs(iScore - eScore);
  if (diff <= 4) return introExtroProfiles.ambivert;
  if (iScore > eScore) return introExtroProfiles.introvert;
  return introExtroProfiles.extrovert;
}
