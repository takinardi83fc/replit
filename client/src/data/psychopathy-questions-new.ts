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
  relationshipStyleKo: string[];
  relationshipStyleEn: string[];
  workStyleKo: string[];
  workStyleEn: string[];
  stressResponseKo: string[];
  stressResponseEn: string[];
  developmentAreasKo: string[];
  developmentAreasEn: string[];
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
    adviceEn: 'You have healthy emotional responses and morality. Maintain your current state.',
    relationshipStyleKo: [
      '진정한 감정적 유대를 형성합니다',
      '상대방의 감정에 진심으로 반응합니다',
      '정직하고 투명하게 소통합니다',
      '상호 존중을 바탕으로 관계를 구축합니다',
      '갈등을 건설적으로 해결합니다'
    ],
    relationshipStyleEn: [
      'Forms genuine emotional bonds',
      'Responds sincerely to partner\'s emotions',
      'Communicates honestly and transparently',
      'Builds relationships based on mutual respect',
      'Resolves conflicts constructively'
    ],
    workStyleKo: [
      '윤리적이고 정직하게 업무를 수행합니다',
      '동료들과 협력하며 일합니다',
      '규칙과 절차를 존중합니다',
      '타인의 기여를 인정합니다',
      '책임감 있게 행동합니다'
    ],
    workStyleEn: [
      'Works ethically and honestly',
      'Collaborates with colleagues',
      'Respects rules and procedures',
      'Acknowledges others\' contributions',
      'Acts responsibly'
    ],
    stressResponseKo: [
      '건강한 방식으로 스트레스를 관리합니다',
      '지원 시스템을 활용합니다',
      '감정을 적절히 표현합니다',
      '문제를 차분하게 해결합니다',
      '자기 돌봄을 실천합니다'
    ],
    stressResponseEn: [
      'Manages stress in healthy ways',
      'Utilizes support systems',
      'Expresses emotions appropriately',
      'Solves problems calmly',
      'Practices self-care'
    ],
    developmentAreasKo: [
      '현재의 건강한 균형을 유지하세요',
      '지속적인 자기 성찰을 하세요',
      '관계의 질을 더욱 높이세요',
      '정서적 지능을 계속 발전시키세요',
      '타인에게 긍정적 영향력을 발휘하세요'
    ],
    developmentAreasEn: [
      'Maintain your current healthy balance',
      'Continue self-reflection',
      'Further improve quality of relationships',
      'Continue developing emotional intelligence',
      'Exert positive influence on others'
    ]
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
    adviceEn: 'You have balanced tendencies. Don\'t neglect emotional connections with others.',
    relationshipStyleKo: [
      '관계에서 일정한 거리를 유지합니다',
      '감정보다 실용적인 측면을 고려합니다',
      '깊은 친밀감보다 편안함을 추구합니다',
      '자신의 경계를 명확히 합니다',
      '때때로 냉담하게 보일 수 있습니다'
    ],
    relationshipStyleEn: [
      'Maintains certain distance in relationships',
      'Considers practical aspects over emotions',
      'Seeks comfort over deep intimacy',
      'Makes own boundaries clear',
      'May sometimes appear aloof'
    ],
    workStyleKo: [
      '논리적이고 계산적으로 판단합니다',
      '개인 성과를 중시합니다',
      '필요시 위험을 감수합니다',
      '감정에 휘둘리지 않습니다',
      '효율성을 추구합니다'
    ],
    workStyleEn: [
      'Makes logical and calculated judgments',
      'Values individual performance',
      'Takes risks when necessary',
      'Not swayed by emotions',
      'Pursues efficiency'
    ],
    stressResponseKo: [
      '감정을 억제하고 논리적으로 대응합니다',
      '문제 해결에 집중합니다',
      '타인에게 지원을 잘 요청하지 않습니다',
      '혼자 해결하려는 경향이 있습니다',
      '거리를 두고 상황을 객관화합니다'
    ],
    stressResponseEn: [
      'Suppresses emotions and responds logically',
      'Focuses on problem-solving',
      'Doesn\'t often ask others for support',
      'Tends to solve things alone',
      'Distances and objectifies the situation'
    ],
    developmentAreasKo: [
      '감정적 연결의 가치 인식하기',
      '취약함을 보여주는 연습하기',
      '타인의 감정에 더 관심 기울이기',
      '깊은 관계 형성 시도하기',
      '공감 능력 개발하기'
    ],
    developmentAreasEn: [
      'Recognizing value of emotional connection',
      'Practicing showing vulnerability',
      'Paying more attention to others\' feelings',
      'Trying to form deeper relationships',
      'Developing empathy skills'
    ]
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
    adviceEn: 'Through professional counseling, understand your tendencies more deeply and learn healthy relationship building.',
    relationshipStyleKo: [
      '관계를 이익 관점에서 봅니다',
      '상대방을 조종하려는 경향이 있습니다',
      '진정한 감정적 연결이 어렵습니다',
      '피상적인 매력으로 관계를 시작합니다',
      '관계가 단기적이고 불안정합니다'
    ],
    relationshipStyleEn: [
      'Views relationships from benefit perspective',
      'Tends to manipulate partners',
      'Has difficulty with genuine emotional connection',
      'Starts relationships with superficial charm',
      'Relationships are short-term and unstable'
    ],
    workStyleKo: [
      '자신의 이익을 최우선으로 합니다',
      '타인을 이용하는 경향이 있습니다',
      '규칙을 자주 무시합니다',
      '위험한 결정을 쉽게 합니다',
      '책임을 회피합니다'
    ],
    workStyleEn: [
      'Prioritizes own interests above all',
      'Tends to use others',
      'Often ignores rules',
      'Makes risky decisions easily',
      'Avoids responsibility'
    ],
    stressResponseKo: [
      '감정적 반응 없이 냉정하게 대처합니다',
      '타인에게 문제를 전가합니다',
      '충동적이고 위험한 행동을 할 수 있습니다',
      '분노를 표출할 수 있습니다',
      '상황을 자신에게 유리하게 조작합니다'
    ],
    stressResponseEn: [
      'Copes coldly without emotional response',
      'Transfers problems to others',
      'May engage in impulsive and risky behavior',
      'May express anger',
      'Manipulates situations to own advantage'
    ],
    developmentAreasKo: [
      '전문 상담 또는 치료 고려하기',
      '공감 능력 개발 노력하기',
      '충동 조절 기술 배우기',
      '장기적 결과 고려하는 연습',
      '진정한 관계의 가치 이해하기'
    ],
    developmentAreasEn: [
      'Consider professional counseling or therapy',
      'Work on developing empathy',
      'Learn impulse control techniques',
      'Practice considering long-term consequences',
      'Understanding value of genuine relationships'
    ]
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
    adviceEn: 'This result indicates professional help may be needed. Please consult with a professional counselor or psychotherapist.',
    relationshipStyleKo: [
      '관계를 착취와 이용의 수단으로 봅니다',
      '타인의 감정을 완전히 무시합니다',
      '거짓말과 조종으로 관계를 유지합니다',
      '진정한 유대감을 느끼지 못합니다',
      '이용 가치가 없으면 관계를 버립니다'
    ],
    relationshipStyleEn: [
      'Views relationships as means of exploitation',
      'Completely ignores others\' feelings',
      'Maintains relationships through lies and manipulation',
      'Cannot feel genuine bonds',
      'Discards relationships when no use value'
    ],
    workStyleKo: [
      '규칙과 법을 전혀 고려하지 않습니다',
      '타인을 적극적으로 착취합니다',
      '조직에 심각한 해를 끼칠 수 있습니다',
      '어떤 책임도 지지 않습니다',
      '비윤리적 행동에 거리낌이 없습니다'
    ],
    workStyleEn: [
      'Completely disregards rules and laws',
      'Actively exploits others',
      'May cause serious harm to organization',
      'Takes no responsibility whatsoever',
      'Has no hesitation for unethical behavior'
    ],
    stressResponseKo: [
      '극도로 공격적이거나 폭력적일 수 있습니다',
      '타인을 희생양으로 삼습니다',
      '분노와 폭력성이 폭발할 수 있습니다',
      '어떤 상황도 책임지지 않습니다',
      '법적 문제를 야기할 가능성이 높습니다'
    ],
    stressResponseEn: [
      'May be extremely aggressive or violent',
      'Makes others scapegoats',
      'Anger and violence may explode',
      'Takes no responsibility for any situation',
      'High likelihood of causing legal problems'
    ],
    developmentAreasKo: [
      '전문적인 심리 치료가 필수입니다',
      '약물 치료가 필요할 수 있습니다',
      '장기적인 전문 관리가 필요합니다',
      '안전한 환경에서의 지원이 필요합니다',
      '법적 문제 예방을 위한 개입이 필요합니다'
    ],
    developmentAreasEn: [
      'Professional psychological treatment is essential',
      'Medication may be necessary',
      'Long-term professional management is needed',
      'Support in safe environment is needed',
      'Intervention needed to prevent legal issues'
    ]
  }
};

export function getPsychopathyProfile(score: number): PsychopathyProfile | null {
  if (score >= 12 && score <= 20) return psychopathyProfiles.low;
  if (score >= 21 && score <= 30) return psychopathyProfiles.medium;
  if (score >= 31 && score <= 40) return psychopathyProfiles.high;
  if (score >= 41 && score <= 48) return psychopathyProfiles.concerning;
  return null;
}
