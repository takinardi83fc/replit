export interface DISCQuestion {
  id: number;
  questionKo: string;
  questionEn: string;
  type: 'D' | 'I' | 'S' | 'C';
}

export const discQuestions: DISCQuestion[] = [
  { id: 1, questionKo: '주도적으로 행동하려 한다.', questionEn: 'I try to act dominantly.', type: 'D' },
  { id: 2, questionKo: '빠른 결정을 선호한다.', questionEn: 'I prefer quick decisions.', type: 'D' },
  { id: 3, questionKo: '사람들과 편하게 교류한다.', questionEn: 'I interact comfortably with people.', type: 'I' },
  { id: 4, questionKo: '감정 표현이 많다.', questionEn: 'I express emotions a lot.', type: 'I' },
  { id: 5, questionKo: '안정적인 환경을 원한다.', questionEn: 'I want a stable environment.', type: 'S' },
  { id: 6, questionKo: '갈등보다 평화를 원한다.', questionEn: 'I want peace over conflict.', type: 'S' },
  { id: 7, questionKo: '꼼꼼하고 정확하다.', questionEn: 'I am meticulous and accurate.', type: 'C' },
  { id: 8, questionKo: '실수를 싫어한다.', questionEn: 'I dislike mistakes.', type: 'C' },
  { id: 9, questionKo: '리더 역할이 익숙하다.', questionEn: 'I am comfortable in leadership roles.', type: 'D' },
  { id: 10, questionKo: '칭찬과 인정에 민감하다.', questionEn: 'I am sensitive to praise and recognition.', type: 'I' },
  { id: 11, questionKo: '변화보다 익숙함을 중시한다.', questionEn: 'I value familiarity over change.', type: 'S' },
  { id: 12, questionKo: '체계적인 규칙을 좋아한다.', questionEn: 'I like systematic rules.', type: 'C' },
  { id: 13, questionKo: '목표 달성 욕구가 강하다.', questionEn: 'I have a strong desire to achieve goals.', type: 'D' },
  { id: 14, questionKo: '분위기를 띄우는 편이다.', questionEn: 'I tend to liven up the atmosphere.', type: 'I' },
  { id: 15, questionKo: '안정감을 주는 사람이다.', questionEn: 'I am a person who gives stability.', type: 'S' },
  { id: 16, questionKo: '데이터를 기반으로 판단한다.', questionEn: 'I make decisions based on data.', type: 'C' }
];

export type DISCType = 'D' | 'I' | 'S' | 'C';

export interface DISCProfile {
  type: DISCType;
  nameKo: string;
  nameEn: string;
  fullNameKo: string;
  fullNameEn: string;
  color: string;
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

export const discProfiles: Record<DISCType, DISCProfile> = {
  D: {
    type: 'D',
    nameKo: 'D형',
    nameEn: 'D-Type',
    fullNameKo: '주도형 (Dominance)',
    fullNameEn: 'Dominance',
    color: '#ef4444',
    emoji: '🔴',
    summaryKo: '목표 지향적이고 결과 중심적인 리더형 성격입니다. 도전을 즐기고 빠른 결정을 내립니다.',
    summaryEn: 'A goal-oriented and results-focused leadership personality. Enjoys challenges and makes quick decisions.',
    characteristicsKo: ['강한 추진력', '결단력', '리더십', '경쟁심', '직접적 소통'],
    characteristicsEn: ['Strong drive', 'Decisiveness', 'Leadership', 'Competitiveness', 'Direct communication'],
    strengthsKo: ['리더십', '추진력', '결단력', '목표의식', '자신감'],
    strengthsEn: ['Leadership', 'Drive', 'Decisiveness', 'Goal-consciousness', 'Confidence'],
    weaknessesKo: ['조급함', '권위적 태도', '타인 감정 무시'],
    weaknessesEn: ['Impatience', 'Authoritarian attitude', 'Ignoring others\' emotions'],
    adviceKo: '목표 달성도 중요하지만, 팀원들의 감정과 의견도 경청해보세요.',
    adviceEn: 'Goal achievement is important, but also listen to team members\' emotions and opinions.'
  },
  I: {
    type: 'I',
    nameKo: 'I형',
    nameEn: 'I-Type',
    fullNameKo: '사교형 (Influence)',
    fullNameEn: 'Influence',
    color: '#f59e0b',
    emoji: '🟡',
    summaryKo: '열정적이고 사교적인 분위기 메이커입니다. 사람들과의 교류에서 에너지를 얻습니다.',
    summaryEn: 'An enthusiastic and sociable mood maker. Gains energy from interacting with people.',
    characteristicsKo: ['사교성', '낙관성', '열정', '표현력', '동기부여'],
    characteristicsEn: ['Sociability', 'Optimism', 'Passion', 'Expressiveness', 'Motivation'],
    strengthsKo: ['사교성', '열정', '설득력', '낙관성', '창의성'],
    strengthsEn: ['Sociability', 'Passion', 'Persuasiveness', 'Optimism', 'Creativity'],
    weaknessesKo: ['산만함', '계획성 부족', '감정 기복'],
    weaknessesEn: ['Distractibility', 'Lack of planning', 'Emotional fluctuations'],
    adviceKo: '열정도 좋지만, 때로는 체계적인 계획과 집중도 필요합니다.',
    adviceEn: 'Passion is good, but sometimes systematic planning and focus are also needed.'
  },
  S: {
    type: 'S',
    nameKo: 'S형',
    nameEn: 'S-Type',
    fullNameKo: '안정형 (Steadiness)',
    fullNameEn: 'Steadiness',
    color: '#22c55e',
    emoji: '🟢',
    summaryKo: '차분하고 안정적인 조력자 성격입니다. 조화로운 관계와 일관성을 중시합니다.',
    summaryEn: 'A calm and stable helper personality. Values harmonious relationships and consistency.',
    characteristicsKo: ['안정성', '인내심', '협력성', '경청', '충성심'],
    characteristicsEn: ['Stability', 'Patience', 'Cooperation', 'Listening', 'Loyalty'],
    strengthsKo: ['안정감', '신뢰성', '협조성', '인내심', '경청'],
    strengthsEn: ['Stability', 'Reliability', 'Cooperation', 'Patience', 'Listening'],
    weaknessesKo: ['변화 거부', '자기 주장 부족', '우유부단'],
    weaknessesEn: ['Resistance to change', 'Lack of self-assertion', 'Indecisiveness'],
    adviceKo: '안정도 좋지만, 가끔은 자신의 의견을 적극적으로 표현해보세요.',
    adviceEn: 'Stability is good, but sometimes actively express your opinions.'
  },
  C: {
    type: 'C',
    nameKo: 'C형',
    nameEn: 'C-Type',
    fullNameKo: '신중형 (Conscientiousness)',
    fullNameEn: 'Conscientiousness',
    color: '#3b82f6',
    emoji: '🔵',
    summaryKo: '분석적이고 정확성을 추구하는 전문가형 성격입니다. 품질과 논리를 중시합니다.',
    summaryEn: 'An analytical and accuracy-seeking expert personality. Values quality and logic.',
    characteristicsKo: ['정확성', '분석력', '논리성', '규칙 준수', '꼼꼼함'],
    characteristicsEn: ['Accuracy', 'Analysis', 'Logic', 'Rule following', 'Meticulousness'],
    strengthsKo: ['정확성', '분석력', '꼼꼼함', '품질중시', '체계성'],
    strengthsEn: ['Accuracy', 'Analysis', 'Meticulousness', 'Quality focus', 'Systematization'],
    weaknessesKo: ['완벽주의', '비판적 태도', '결정 지연'],
    weaknessesEn: ['Perfectionism', 'Critical attitude', 'Delayed decisions'],
    adviceKo: '완벽함을 추구하되, 때로는 빠른 결정과 실행도 중요합니다.',
    adviceEn: 'Pursue perfection, but sometimes quick decisions and execution are also important.'
  }
};

export function getDISCProfile(scores: Record<DISCType, number>): DISCProfile {
  const maxType = Object.entries(scores).reduce((a, b) => a[1] > b[1] ? a : b)[0] as DISCType;
  return discProfiles[maxType];
}
