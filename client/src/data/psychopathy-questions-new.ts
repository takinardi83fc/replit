export interface PsychopathyQuestion {
  id: number;
  questionKo: string;
  questionEn: string;
}

export const psychopathyQuestions: PsychopathyQuestion[] = [
  { id: 1, questionKo: '감정 공감이 거의 느껴지지 않는다.', questionEn: 'I hardly feel emotional empathy.' },
  { id: 2, questionKo: '빈틈없이 계산적으로 행동한다.', questionEn: 'I act calculatedly without gaps.' },
  { id: 3, questionKo: '자극 추구 성향이 강하다.', questionEn: 'I have a strong stimulus-seeking tendency.' },
  { id: 4, questionKo: '타인의 고통에 무감각하다.', questionEn: 'I am insensitive to others\' suffering.' },
  { id: 5, questionKo: '충동적으로 행동한다.', questionEn: 'I act impulsively.' },
  { id: 6, questionKo: '거짓말이 쉽게 나온다.', questionEn: 'Lies come easily to me.' },
  { id: 7, questionKo: '벌을 두려워하지 않는다.', questionEn: 'I am not afraid of punishment.' },
  { id: 8, questionKo: '책임을 지지 않으려 한다.', questionEn: 'I try not to take responsibility.' },
  { id: 9, questionKo: '리스크가 큰 선택도 즐긴다.', questionEn: 'I enjoy choices with big risks.' },
  { id: 10, questionKo: '자존심이 매우 강하다.', questionEn: 'I have very strong pride.' },
  { id: 11, questionKo: '차갑고 냉철하다는 말을 듣는다.', questionEn: 'I am told I am cold and calculating.' },
  { id: 12, questionKo: '타인을 조종하는 데 거리낌이 없다.', questionEn: 'I have no hesitation in manipulating others.' }
];

export type PsychopathyLevel = 'low' | 'medium' | 'high' | 'concerning';

export interface PsychopathyProfile {
  level: PsychopathyLevel;
  nameKo: string;
  nameEn: string;
  emoji: string;
  scoreRange: string;
  summaryKo: string;
  summaryEn: string;
  characteristicsKo: string[];
  characteristicsEn: string[];
  warningsKo: string[];
  warningsEn: string[];
  adviceKo: string;
  adviceEn: string;
}

export const psychopathyProfiles: Record<PsychopathyLevel, PsychopathyProfile> = {
  low: {
    level: 'low',
    nameKo: '낮음',
    nameEn: 'Low',
    emoji: '💚',
    scoreRange: '12~20',
    summaryKo: '정서적 공감과 도덕적 판단이 건강한 상태입니다.',
    summaryEn: 'You have healthy emotional empathy and moral judgment.',
    characteristicsKo: [
      '건강한 공감 능력',
      '타인의 고통에 반응',
      '도덕적 판단력 양호',
      '책임감 있는 행동',
      '정직한 소통'
    ],
    characteristicsEn: [
      'Healthy empathy ability',
      'Responsive to others\' suffering',
      'Good moral judgment',
      'Responsible behavior',
      'Honest communication'
    ],
    warningsKo: [],
    warningsEn: [],
    adviceKo: '당신은 건강한 정서적 반응과 도덕성을 가지고 있습니다. 현재 상태를 유지하세요.',
    adviceEn: 'You have healthy emotional responses and morality. Maintain your current state.'
  },
  medium: {
    level: 'medium',
    nameKo: '중간',
    nameEn: 'Medium',
    emoji: '💛',
    scoreRange: '21~30',
    summaryKo: '일부 냉정한 성향이 보이지만, 정상 범위 내에 있습니다.',
    summaryEn: 'Some cold tendencies are visible, but within normal range.',
    characteristicsKo: [
      '상황에 따른 공감 조절',
      '때때로 계산적 판단',
      '자기 보호 성향',
      '위험 감수 의지',
      '감정적 거리 유지'
    ],
    characteristicsEn: [
      'Situational empathy regulation',
      'Occasional calculated judgment',
      'Self-protective tendency',
      'Willingness to take risks',
      'Maintaining emotional distance'
    ],
    warningsKo: ['너무 냉정해지지 않도록 주의'],
    warningsEn: ['Be careful not to become too cold'],
    adviceKo: '균형 잡힌 성향입니다. 타인과의 정서적 연결을 소홀히 하지 마세요.',
    adviceEn: 'You have balanced tendencies. Don\'t neglect emotional connections with others.'
  },
  high: {
    level: 'high',
    nameKo: '높음',
    nameEn: 'High',
    emoji: '🟠',
    scoreRange: '31~40',
    summaryKo: '사이코패스적 성향이 상당 수준 감지됩니다. 자기 성찰이 필요합니다.',
    summaryEn: 'Psychopathic tendencies detected at significant levels. Self-reflection is needed.',
    characteristicsKo: [
      '제한적 공감 능력',
      '높은 계산성',
      '조종 경향',
      '자극 추구',
      '낮은 죄책감'
    ],
    characteristicsEn: [
      'Limited empathy ability',
      'High calculativeness',
      'Manipulation tendency',
      'Stimulus seeking',
      'Low guilt'
    ],
    warningsKo: ['관계 유지 어려움', '신뢰 구축 어려움', '장기적 결과 고려 필요'],
    warningsEn: ['Difficulty maintaining relationships', 'Difficulty building trust', 'Need to consider long-term consequences'],
    adviceKo: '전문 상담을 통해 자신의 성향을 더 깊이 이해하고, 건강한 관계 형성 방법을 배우세요.',
    adviceEn: 'Through professional counseling, understand your tendencies more deeply and learn healthy relationship building.'
  },
  concerning: {
    level: 'concerning',
    nameKo: '사이코패스 의심',
    nameEn: 'Psychopathy Concern',
    emoji: '🔴',
    scoreRange: '41~48',
    summaryKo: '강한 사이코패스 성향이 감지됩니다. 전문가 상담을 권장합니다.',
    summaryEn: 'Strong psychopathic tendencies detected. Professional consultation is recommended.',
    characteristicsKo: [
      '공감 능력 심각하게 제한',
      '타인 조종 및 이용',
      '높은 충동성',
      '거짓말 일상화',
      '죄책감 부재'
    ],
    characteristicsEn: [
      'Severely limited empathy',
      'Manipulation and exploitation of others',
      'High impulsivity',
      'Normalized lying',
      'Absence of guilt'
    ],
    warningsKo: ['심각한 관계 문제', '사회적 갈등', '법적 위험', '전문 상담 필수'],
    warningsEn: ['Serious relationship problems', 'Social conflict', 'Legal risk', 'Professional counseling essential'],
    adviceKo: '이 결과는 전문적인 도움이 필요할 수 있음을 나타냅니다. 전문 상담사나 심리치료사와 상담해보세요.',
    adviceEn: 'This result indicates professional help may be needed. Please consult with a professional counselor or psychotherapist.'
  }
};

export function getPsychopathyProfile(score: number): PsychopathyProfile | null {
  if (score >= 12 && score <= 20) return psychopathyProfiles.low;
  if (score >= 21 && score <= 30) return psychopathyProfiles.medium;
  if (score >= 31 && score <= 40) return psychopathyProfiles.high;
  if (score >= 41 && score <= 48) return psychopathyProfiles.concerning;
  return null;
}
