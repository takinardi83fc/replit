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
  relationshipStyleKo: string[];
  relationshipStyleEn: string[];
  workStyleKo: string[];
  workStyleEn: string[];
  stressResponseKo: string[];
  stressResponseEn: string[];
  developmentAreasKo: string[];
  developmentAreasEn: string[];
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
    adviceEn: 'You have healthy social awareness. Maintain your current balance.',
    relationshipStyleKo: [
      '진정한 정서적 연결을 형성합니다',
      '상대방의 감정을 존중합니다',
      '신뢰를 바탕으로 관계를 구축합니다',
      '갈등 시 상호 이해를 추구합니다',
      '장기적이고 안정적인 관계를 유지합니다'
    ],
    relationshipStyleEn: [
      'Forms genuine emotional connections',
      'Respects partner\'s feelings',
      'Builds relationships based on trust',
      'Seeks mutual understanding in conflicts',
      'Maintains long-term stable relationships'
    ],
    workStyleKo: [
      '팀워크와 협력을 중시합니다',
      '규칙과 절차를 준수합니다',
      '책임감 있게 업무를 수행합니다',
      '동료의 어려움에 공감합니다',
      '공정하고 윤리적인 판단을 합니다'
    ],
    workStyleEn: [
      'Values teamwork and cooperation',
      'Follows rules and procedures',
      'Performs tasks responsibly',
      'Empathizes with colleagues\' difficulties',
      'Makes fair and ethical judgments'
    ],
    stressResponseKo: [
      '건강한 방식으로 스트레스를 해소합니다',
      '주변의 지지를 활용합니다',
      '자기 돌봄에 신경 씁니다',
      '문제를 건설적으로 해결합니다',
      '감정을 적절히 표현합니다'
    ],
    stressResponseEn: [
      'Releases stress in healthy ways',
      'Utilizes support from others',
      'Takes care of self',
      'Solves problems constructively',
      'Expresses emotions appropriately'
    ],
    developmentAreasKo: [
      '현재의 건강한 상태를 유지하세요',
      '자기 성찰을 계속하세요',
      '관계의 질을 더욱 깊게 해보세요',
      '스트레스 관리 기술을 강화하세요',
      '지속적인 자기 발전을 추구하세요'
    ],
    developmentAreasEn: [
      'Maintain your current healthy state',
      'Continue self-reflection',
      'Deepen the quality of relationships',
      'Strengthen stress management skills',
      'Pursue continuous self-improvement'
    ]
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
    adviceEn: 'Your tendencies are at a manageable level. Try to establish deeper connections with others.',
    relationshipStyleKo: [
      '관계에서 일정한 거리를 유지합니다',
      '깊은 감정적 연결을 피하는 경향이 있습니다',
      '자신의 이익을 우선시할 때가 있습니다',
      '상황에 따라 관계 방식을 조절합니다',
      '갈등 시 회피하거나 방어적이 됩니다'
    ],
    relationshipStyleEn: [
      'Maintains certain distance in relationships',
      'Tends to avoid deep emotional connections',
      'Sometimes prioritizes own interests',
      'Adjusts relationship style based on situation',
      'Avoids or becomes defensive in conflicts'
    ],
    workStyleKo: [
      '규칙을 상황에 따라 유연하게 적용합니다',
      '개인 성과를 우선시하는 경향이 있습니다',
      '팀워크보다 독립적인 작업을 선호합니다',
      '책임 소재가 불명확한 상황을 활용합니다',
      '효율성을 위해 절차를 생략할 수 있습니다'
    ],
    workStyleEn: [
      'Applies rules flexibly depending on situation',
      'Tends to prioritize individual performance',
      'Prefers independent work over teamwork',
      'Takes advantage of unclear responsibility situations',
      'May skip procedures for efficiency'
    ],
    stressResponseKo: [
      '스트레스 상황에서 충동적으로 반응할 수 있습니다',
      '감정 조절에 어려움을 느낍니다',
      '문제를 회피하는 경향이 있습니다',
      '타인에게 책임을 전가할 수 있습니다',
      '단기적 해결책을 선호합니다'
    ],
    stressResponseEn: [
      'May react impulsively in stressful situations',
      'Has difficulty with emotion regulation',
      'Tends to avoid problems',
      'May transfer responsibility to others',
      'Prefers short-term solutions'
    ],
    developmentAreasKo: [
      '충동 조절 능력 강화하기',
      '깊은 관계 형성 시도하기',
      '책임감 있는 행동 연습하기',
      '타인의 감정에 더 주의 기울이기',
      '장기적 결과 고려하는 습관 기르기'
    ],
    developmentAreasEn: [
      'Strengthening impulse control ability',
      'Trying to form deeper relationships',
      'Practicing responsible behavior',
      'Paying more attention to others\' feelings',
      'Developing habit of considering long-term consequences'
    ]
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
    adviceEn: 'Professional counseling can help you understand yourself more deeply and learn healthy relationship building.',
    relationshipStyleKo: [
      '관계를 수단으로 보는 경향이 있습니다',
      '감정적 연결보다 이익을 추구합니다',
      '상대방을 조종하려는 시도가 있습니다',
      '진정한 친밀감 형성에 어려움이 있습니다',
      '관계가 불안정하고 단기적입니다'
    ],
    relationshipStyleEn: [
      'Tends to view relationships as means',
      'Pursues benefits over emotional connection',
      'Attempts to manipulate partner',
      'Has difficulty forming true intimacy',
      'Relationships are unstable and short-term'
    ],
    workStyleKo: [
      '규칙을 무시하는 경향이 있습니다',
      '자신의 이익을 위해 타인을 이용합니다',
      '책임을 회피하거나 전가합니다',
      '조직 내 갈등을 유발할 수 있습니다',
      '단기 성과에만 집중합니다'
    ],
    workStyleEn: [
      'Tends to ignore rules',
      'Uses others for own benefit',
      'Avoids or transfers responsibility',
      'May cause conflict within organization',
      'Focuses only on short-term results'
    ],
    stressResponseKo: [
      '충동적이고 공격적으로 반응할 수 있습니다',
      '타인에게 분노를 표출합니다',
      '문제의 원인을 외부로 돌립니다',
      '위험한 행동을 할 수 있습니다',
      '관계를 갑자기 단절할 수 있습니다'
    ],
    stressResponseEn: [
      'May react impulsively and aggressively',
      'Expresses anger toward others',
      'Attributes cause of problems externally',
      'May engage in risky behavior',
      'May abruptly end relationships'
    ],
    developmentAreasKo: [
      '전문 상담 또는 치료 고려하기',
      '충동 조절 기술 배우기',
      '공감 능력 개발하기',
      '결과에 대한 책임 인식하기',
      '건강한 관계 패턴 학습하기'
    ],
    developmentAreasEn: [
      'Consider professional counseling or therapy',
      'Learn impulse control techniques',
      'Develop empathy skills',
      'Recognize responsibility for consequences',
      'Learn healthy relationship patterns'
    ]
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
    adviceEn: 'This result indicates professional help may be needed. Please consult with a professional counselor or psychotherapist.',
    relationshipStyleKo: [
      '관계를 착취의 도구로 봅니다',
      '상대방의 감정을 무시합니다',
      '거짓과 조종으로 관계를 유지합니다',
      '진정한 유대감을 형성하지 못합니다',
      '필요가 없어지면 관계를 버립니다'
    ],
    relationshipStyleEn: [
      'Views relationships as tools for exploitation',
      'Ignores partner\'s feelings',
      'Maintains relationships through lies and manipulation',
      'Cannot form genuine bonds',
      'Discards relationships when no longer needed'
    ],
    workStyleKo: [
      '규칙과 법을 공개적으로 무시합니다',
      '타인을 이용하고 착취합니다',
      '조직에 심각한 피해를 줄 수 있습니다',
      '책임을 전혀 지지 않습니다',
      '비윤리적 행동에 거리낌이 없습니다'
    ],
    workStyleEn: [
      'Openly disregards rules and laws',
      'Exploits and takes advantage of others',
      'May cause serious harm to organization',
      'Takes no responsibility',
      'Has no hesitation for unethical behavior'
    ],
    stressResponseKo: [
      '극도로 공격적이거나 위험한 행동을 합니다',
      '타인을 희생양으로 삼습니다',
      '분노와 폭력성이 표출될 수 있습니다',
      '상황을 전혀 책임지지 않습니다',
      '법적 문제를 야기할 수 있습니다'
    ],
    stressResponseEn: [
      'Engages in extremely aggressive or dangerous behavior',
      'Makes others scapegoats',
      'Anger and violence may be expressed',
      'Takes no responsibility for situations',
      'May cause legal problems'
    ],
    developmentAreasKo: [
      '전문적인 심리 치료가 필수입니다',
      '약물 치료가 도움이 될 수 있습니다',
      '장기적인 전문 관리가 필요합니다',
      '안전한 환경에서의 지원 필요',
      '법적 문제 예방을 위한 개입 필요'
    ],
    developmentAreasEn: [
      'Professional psychological treatment is essential',
      'Medication may be helpful',
      'Long-term professional management is needed',
      'Support in safe environment needed',
      'Intervention needed to prevent legal issues'
    ]
  }
};

export function getSociopathyProfile(score: number): SociopathyProfile | null {
  if (score >= 12 && score <= 22) return sociopathyProfiles.low;
  if (score >= 23 && score <= 32) return sociopathyProfiles.borderline;
  if (score >= 33 && score <= 42) return sociopathyProfiles.high;
  if (score >= 43 && score <= 48) return sociopathyProfiles.concerning;
  return null;
}
