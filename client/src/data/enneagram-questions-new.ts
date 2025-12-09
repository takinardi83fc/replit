export interface EnneagramQuestion {
  id: number;
  questionKo: string;
  questionEn: string;
}

export const enneagramQuestions: EnneagramQuestion[] = [
  { id: 1, questionKo: '다른 사람을 돕고 싶어 한다.', questionEn: 'I want to help others.' },
  { id: 2, questionKo: '완벽해야 직성이 풀린다.', questionEn: 'I feel satisfied only when things are perfect.' },
  { id: 3, questionKo: '목표 달성이 삶의 큰 동기다.', questionEn: 'Achieving goals is a major motivation in life.' },
  { id: 4, questionKo: '분위기를 고려해 행동한다.', questionEn: 'I act considering the atmosphere.' },
  { id: 5, questionKo: '새로운 아이디어에 흥미가 많다.', questionEn: 'I am very interested in new ideas.' },
  { id: 6, questionKo: '안전을 중시한다.', questionEn: 'I value safety.' },
  { id: 7, questionKo: '즐거움과 자극을 찾는다.', questionEn: 'I seek fun and stimulation.' },
  { id: 8, questionKo: '주도권을 잡는 것을 좋아한다.', questionEn: 'I like taking the initiative.' },
  { id: 9, questionKo: '조용한 삶을 원한다.', questionEn: 'I want a quiet life.' },
  { id: 10, questionKo: '감정 표현이 강하다.', questionEn: 'I express emotions strongly.' },
  { id: 11, questionKo: '분석과 관찰을 좋아한다.', questionEn: 'I enjoy analysis and observation.' },
  { id: 12, questionKo: '타인의 인정을 원한다.', questionEn: 'I want recognition from others.' },
  { id: 13, questionKo: '책임감이 강하다.', questionEn: 'I have a strong sense of responsibility.' },
  { id: 14, questionKo: '감정에 흔들리지 않고 냉철하다.', questionEn: 'I stay cool without being swayed by emotions.' },
  { id: 15, questionKo: '변화와 방향성을 중시한다.', questionEn: 'I value change and direction.' },
  { id: 16, questionKo: '걱정을 많이 한다.', questionEn: 'I worry a lot.' },
  { id: 17, questionKo: '새로운 경험을 좋아한다.', questionEn: 'I like new experiences.' },
  { id: 18, questionKo: '타인을 이끄는 것이 편하다.', questionEn: 'I am comfortable leading others.' }
];

export type EnneagramGroupType = 'peace' | 'success' | 'emotion' | 'change';

export interface EnneagramProfile {
  type: EnneagramGroupType;
  nameKo: string;
  nameEn: string;
  emoji: string;
  scoreRange: string;
  summaryKo: string;
  summaryEn: string;
  coreTypesKo: string[];
  coreTypesEn: string[];
  characteristicsKo: string[];
  characteristicsEn: string[];
  strengthsKo: string[];
  strengthsEn: string[];
  weaknessesKo: string[];
  weaknessesEn: string[];
  adviceKo: string;
  adviceEn: string;
}

export const enneagramProfiles: Record<EnneagramGroupType, EnneagramProfile> = {
  peace: {
    type: 'peace',
    nameKo: '안정·평화 그룹',
    nameEn: 'Stability & Peace Group',
    emoji: '☮️',
    scoreRange: '18~35',
    summaryKo: '조화롭고 안정적인 관계를 추구하는 당신은 갈등을 피하고 평화로운 환경을 선호합니다.',
    summaryEn: 'You pursue harmonious and stable relationships, avoiding conflict and preferring peaceful environments.',
    coreTypesKo: ['9유형(평화주의자)', '6유형(충성가)', '1유형(개혁가)'],
    coreTypesEn: ['Type 9 (Peacemaker)', 'Type 6 (Loyalist)', 'Type 1 (Reformer)'],
    characteristicsKo: [
      '갈등 회피 성향',
      '조화로운 관계 중시',
      '안정적인 환경 선호',
      '책임감 있는 태도',
      '신뢰할 수 있는 성격'
    ],
    characteristicsEn: [
      'Conflict avoidance tendency',
      'Values harmonious relationships',
      'Prefers stable environments',
      'Responsible attitude',
      'Trustworthy personality'
    ],
    strengthsKo: ['평화유지', '신뢰성', '책임감', '인내심', '협조성'],
    strengthsEn: ['Peacekeeping', 'Reliability', 'Responsibility', 'Patience', 'Cooperation'],
    weaknessesKo: ['자기 주장 부족', '우유부단함', '변화 두려움'],
    weaknessesEn: ['Lack of self-assertion', 'Indecisiveness', 'Fear of change'],
    adviceKo: '때로는 자신의 의견을 명확히 표현하는 것도 관계에 도움이 됩니다.',
    adviceEn: 'Sometimes clearly expressing your opinion also helps relationships.'
  },
  success: {
    type: 'success',
    nameKo: '성공·성과 그룹',
    nameEn: 'Success & Achievement Group',
    emoji: '🏆',
    scoreRange: '36~53',
    summaryKo: '목표 달성과 성공에 강한 동기부여를 받는 당신은 효율적이고 결과 지향적입니다.',
    summaryEn: 'Strongly motivated by goal achievement and success, you are efficient and results-oriented.',
    coreTypesKo: ['3유형(성취가)', '8유형(도전자)', '1유형(개혁가)'],
    coreTypesEn: ['Type 3 (Achiever)', 'Type 8 (Challenger)', 'Type 1 (Reformer)'],
    characteristicsKo: [
      '목표 지향적 성향',
      '성취 욕구가 강함',
      '효율성 중시',
      '경쟁 상황에서 빛남',
      '리더십 발휘'
    ],
    characteristicsEn: [
      'Goal-oriented tendency',
      'Strong desire for achievement',
      'Values efficiency',
      'Shines in competitive situations',
      'Exhibits leadership'
    ],
    strengthsKo: ['추진력', '리더십', '목표의식', '자신감', '효율성'],
    strengthsEn: ['Drive', 'Leadership', 'Goal consciousness', 'Confidence', 'Efficiency'],
    weaknessesKo: ['과도한 경쟁심', '타인 감정 무시', '워커홀릭 경향'],
    weaknessesEn: ['Excessive competitiveness', 'Ignoring others\' feelings', 'Workaholic tendency'],
    adviceKo: '성공도 중요하지만, 과정에서 만나는 사람들과의 관계도 소중히 여기세요.',
    adviceEn: 'Success is important, but also cherish relationships with people you meet along the way.'
  },
  emotion: {
    type: 'emotion',
    nameKo: '감정·자아 그룹',
    nameEn: 'Emotion & Self Group',
    emoji: '💫',
    scoreRange: '54~63',
    summaryKo: '감정이 풍부하고 자아 탐구에 관심이 많은 당신은 깊이 있는 내면 세계를 가지고 있습니다.',
    summaryEn: 'Rich in emotions and interested in self-exploration, you have a deep inner world.',
    coreTypesKo: ['4유형(개인주의자)', '2유형(조력자)', '5유형(탐구자)'],
    coreTypesEn: ['Type 4 (Individualist)', 'Type 2 (Helper)', 'Type 5 (Investigator)'],
    characteristicsKo: [
      '감정 표현이 풍부',
      '자아 탐구에 관심',
      '깊은 내면 세계',
      '공감 능력 우수',
      '창의적 성향'
    ],
    characteristicsEn: [
      'Rich emotional expression',
      'Interest in self-exploration',
      'Deep inner world',
      'Excellent empathy',
      'Creative tendency'
    ],
    strengthsKo: ['공감력', '창의성', '직관력', '감수성', '깊이'],
    strengthsEn: ['Empathy', 'Creativity', 'Intuition', 'Sensitivity', 'Depth'],
    weaknessesKo: ['감정 기복', '우울 경향', '과도한 자기몰입'],
    weaknessesEn: ['Emotional fluctuations', 'Depressive tendency', 'Excessive self-absorption'],
    adviceKo: '내면 탐구도 좋지만, 현실 세계와의 균형도 중요합니다.',
    adviceEn: 'Inner exploration is good, but balance with the real world is also important.'
  },
  change: {
    type: 'change',
    nameKo: '변화·탐색 그룹',
    nameEn: 'Change & Exploration Group',
    emoji: '🚀',
    scoreRange: '64~72',
    summaryKo: '새로운 경험과 자극을 추구하는 당신은 모험심이 강하고 다양성을 사랑합니다.',
    summaryEn: 'Seeking new experiences and stimulation, you have a strong sense of adventure and love diversity.',
    coreTypesKo: ['7유형(열정가)', '5유형(탐구자)', '8유형(도전자)'],
    coreTypesEn: ['Type 7 (Enthusiast)', 'Type 5 (Investigator)', 'Type 8 (Challenger)'],
    characteristicsKo: [
      '새로운 경험 추구',
      '모험심이 강함',
      '다양성 선호',
      '호기심 풍부',
      '낙관적 성향'
    ],
    characteristicsEn: [
      'Seeks new experiences',
      'Strong sense of adventure',
      'Prefers diversity',
      'Rich curiosity',
      'Optimistic tendency'
    ],
    strengthsKo: ['적응력', '낙관성', '창의성', '행동력', '열정'],
    strengthsEn: ['Adaptability', 'Optimism', 'Creativity', 'Action', 'Passion'],
    weaknessesKo: ['산만함', '지속력 부족', '책임 회피'],
    weaknessesEn: ['Distractibility', 'Lack of persistence', 'Responsibility avoidance'],
    adviceKo: '새로움도 좋지만, 한 가지에 깊이 집중하는 경험도 가치 있습니다.',
    adviceEn: 'Novelty is good, but the experience of deeply focusing on one thing is also valuable.'
  }
};

export function getEnneagramProfile(score: number): EnneagramProfile | null {
  if (score >= 18 && score <= 35) return enneagramProfiles.peace;
  if (score >= 36 && score <= 53) return enneagramProfiles.success;
  if (score >= 54 && score <= 63) return enneagramProfiles.emotion;
  if (score >= 64 && score <= 72) return enneagramProfiles.change;
  return null;
}
