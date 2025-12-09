export interface SociopathyQuestion {
  id: number;
  questionKo: string;
  questionEn: string;
}

export const sociopathyQuestions: SociopathyQuestion[] = [
  { id: 1, questionKo: '규칙이나 법을 가볍게 생각하는 편이다.', questionEn: 'I tend to take rules or laws lightly.' },
  { id: 2, questionKo: '죄책감을 잘 느끼지 않는다.', questionEn: 'I rarely feel guilt.' },
  { id: 3, questionKo: '감정 표현이 얕다는 말을 듣는다.', questionEn: 'I am told my emotional expression is shallow.' },
  { id: 4, questionKo: '타인을 조종하려는 경향이 있다.', questionEn: 'I have a tendency to manipulate others.' },
  { id: 5, questionKo: '즉흥적으로 행동하는 편이다.', questionEn: 'I tend to act impulsively.' },
  { id: 6, questionKo: '위험을 감수하는 걸 두려워하지 않는다.', questionEn: 'I am not afraid to take risks.' },
  { id: 7, questionKo: '약한 사람에게 무관심할 때가 있다.', questionEn: 'I am sometimes indifferent to weak people.' },
  { id: 8, questionKo: '관계를 도구적으로 볼 때가 있다.', questionEn: 'I sometimes view relationships instrumentally.' },
  { id: 9, questionKo: '잘못을 인정하는 편이 아니다.', questionEn: 'I am not inclined to admit my mistakes.' },
  { id: 10, questionKo: '책임을 회피할 때가 있다.', questionEn: 'I sometimes avoid responsibility.' },
  { id: 11, questionKo: '갈등 상황에서도 감정이 없다.', questionEn: 'I feel no emotion in conflict situations.' },
  { id: 12, questionKo: '타인의 감정이 중요하지 않다고 느낀다.', questionEn: 'I feel others\' emotions are not important.' }
];

export type SociopathyLevel = 'low' | 'borderline' | 'high' | 'concerning';

export interface SociopathyProfile {
  level: SociopathyLevel;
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

export const sociopathyProfiles: Record<SociopathyLevel, SociopathyProfile> = {
  low: {
    level: 'low',
    nameKo: '저위험',
    nameEn: 'Low Risk',
    emoji: '💚',
    scoreRange: '12~22',
    summaryKo: '사회적 규범과 타인의 감정에 적절히 반응하는 건강한 상태입니다.',
    summaryEn: 'You have a healthy state of appropriately responding to social norms and others\' emotions.',
    characteristicsKo: [
      '타인에 대한 공감 능력 양호',
      '사회 규칙 존중',
      '죄책감과 후회 경험',
      '책임감 있는 행동',
      '안정적인 관계 유지'
    ],
    characteristicsEn: [
      'Good empathy for others',
      'Respect for social rules',
      'Experience of guilt and regret',
      'Responsible behavior',
      'Maintaining stable relationships'
    ],
    warningsKo: [],
    warningsEn: [],
    adviceKo: '당신은 건강한 사회적 감각을 가지고 있습니다. 현재의 균형을 유지하세요.',
    adviceEn: 'You have healthy social awareness. Maintain your current balance.'
  },
  borderline: {
    level: 'borderline',
    nameKo: '경계',
    nameEn: 'Borderline',
    emoji: '💛',
    scoreRange: '23~32',
    summaryKo: '일부 반사회적 성향이 보이지만, 아직 심각한 수준은 아닙니다.',
    summaryEn: 'Some antisocial tendencies are visible, but not yet at a serious level.',
    characteristicsKo: [
      '상황에 따라 규칙 유연성',
      '부분적 공감 능력',
      '가끔 충동적 결정',
      '책임 회피 경향',
      '표면적 관계 선호'
    ],
    characteristicsEn: [
      'Rule flexibility depending on situation',
      'Partial empathy ability',
      'Occasional impulsive decisions',
      'Tendency to avoid responsibility',
      'Preference for superficial relationships'
    ],
    warningsKo: ['충동적 행동에 주의', '관계에서 깊이 부족할 수 있음'],
    warningsEn: ['Be careful of impulsive behavior', 'May lack depth in relationships'],
    adviceKo: '당신의 성향은 관리 가능한 수준입니다. 타인과의 깊은 연결을 시도해보세요.',
    adviceEn: 'Your tendencies are at a manageable level. Try to establish deeper connections with others.'
  },
  high: {
    level: 'high',
    nameKo: '고위험',
    nameEn: 'High Risk',
    emoji: '🟠',
    scoreRange: '33~42',
    summaryKo: '반사회적 성향이 상당 수준으로 감지됩니다. 자기 성찰이 필요합니다.',
    summaryEn: 'Antisocial tendencies detected at a significant level. Self-reflection is needed.',
    characteristicsKo: [
      '규칙에 대한 저항',
      '제한적 공감 능력',
      '충동성 높음',
      '타인 조종 경향',
      '피상적 감정 표현'
    ],
    characteristicsEn: [
      'Resistance to rules',
      'Limited empathy ability',
      'High impulsivity',
      'Tendency to manipulate others',
      'Superficial emotional expression'
    ],
    warningsKo: ['장기적 관계 유지 어려움', '사회적 갈등 가능성', '법적 문제 주의'],
    warningsEn: ['Difficulty maintaining long-term relationships', 'Potential for social conflict', 'Beware of legal issues'],
    adviceKo: '전문 상담을 통해 자신을 더 깊이 이해하고, 건강한 관계 형성 방법을 배우는 것이 도움이 됩니다.',
    adviceEn: 'Professional counseling can help you understand yourself more deeply and learn healthy relationship building.'
  },
  concerning: {
    level: 'concerning',
    nameKo: '소시오패스 의심',
    nameEn: 'Sociopathy Concern',
    emoji: '🔴',
    scoreRange: '43~48',
    summaryKo: '강한 반사회적 성향이 감지됩니다. 전문가 상담을 권장합니다.',
    summaryEn: 'Strong antisocial tendencies detected. Professional consultation is recommended.',
    characteristicsKo: [
      '규칙과 법에 대한 무시',
      '공감 능력 현저히 낮음',
      '높은 충동성',
      '타인 조종 및 이용',
      '죄책감 부재'
    ],
    characteristicsEn: [
      'Disregard for rules and laws',
      'Significantly low empathy',
      'High impulsivity',
      'Manipulation and exploitation of others',
      'Absence of guilt'
    ],
    warningsKo: ['심각한 관계 문제', '법적 위험', '사회적 고립', '전문 상담 필요'],
    warningsEn: ['Serious relationship problems', 'Legal risk', 'Social isolation', 'Professional counseling needed'],
    adviceKo: '이 결과는 전문적인 도움이 필요할 수 있음을 나타냅니다. 전문 상담사나 심리치료사와 상담해보세요.',
    adviceEn: 'This result indicates professional help may be needed. Please consult with a professional counselor or psychotherapist.'
  }
};

export function getSociopathyProfile(score: number): SociopathyProfile | null {
  if (score >= 12 && score <= 22) return sociopathyProfiles.low;
  if (score >= 23 && score <= 32) return sociopathyProfiles.borderline;
  if (score >= 33 && score <= 42) return sociopathyProfiles.high;
  if (score >= 43 && score <= 48) return sociopathyProfiles.concerning;
  return null;
}
