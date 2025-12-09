export interface DarkEmpathQuestion {
  id: number;
  questionKo: string;
  questionEn: string;
}

export const darkEmpathQuestions: DarkEmpathQuestion[] = [
  { id: 1, questionKo: '타인의 감정을 잘 읽지만 이용할 때도 있다.', questionEn: 'I read others\' emotions well but sometimes use them.' },
  { id: 2, questionKo: '사람의 약점을 빠르게 파악한다.', questionEn: 'I quickly identify people\'s weaknesses.' },
  { id: 3, questionKo: '공감하지만 거리 유지가 필요하다고 느낀다.', questionEn: 'I empathize but feel the need to maintain distance.' },
  { id: 4, questionKo: '설득 능력이 뛰어나다.', questionEn: 'I have excellent persuasion skills.' },
  { id: 5, questionKo: '감정 조절이 어렵지 않다.', questionEn: 'I find emotional control easy.' },
  { id: 6, questionKo: '상황을 전략적으로 판단한다.', questionEn: 'I judge situations strategically.' },
  { id: 7, questionKo: '행동을 예측하는 데 능숙하다.', questionEn: 'I am skilled at predicting behavior.' },
  { id: 8, questionKo: '원하는 결과를 위해 말투를 조절한다.', questionEn: 'I adjust my tone to achieve desired results.' },
  { id: 9, questionKo: '타인의 기분 변화에 예민하다.', questionEn: 'I am sensitive to others\' mood changes.' },
  { id: 10, questionKo: '감정을 무기로 사용할 때가 있다.', questionEn: 'I sometimes use emotions as weapons.' },
  { id: 11, questionKo: '갈등 상황에서 우위를 유지하려 한다.', questionEn: 'I try to maintain advantage in conflict situations.' },
  { id: 12, questionKo: '차갑다는 말을 들을 때가 있다.', questionEn: 'I am sometimes told I am cold.' },
  { id: 13, questionKo: '조용히 관찰하는 편이다.', questionEn: 'I tend to observe quietly.' },
  { id: 14, questionKo: '원하는 말을 해주는 기술이 있다.', questionEn: 'I have a skill for saying what people want to hear.' }
];

export type DarkEmpathType = 'pure' | 'regulated' | 'strategic' | 'dark';

export interface DarkEmpathProfile {
  type: DarkEmpathType;
  nameKo: string;
  nameEn: string;
  emoji: string;
  scoreRange: string;
  summaryKo: string;
  summaryEn: string;
  characteristicsKo: string[];
  characteristicsEn: string[];
  strengthsKo: string[];
  strengthsEn: string[];
  warningsKo: string[];
  warningsEn: string[];
  adviceKo: string;
  adviceEn: string;
}

export const darkEmpathProfiles: Record<DarkEmpathType, DarkEmpathProfile> = {
  pure: {
    type: 'pure',
    nameKo: '순수 공감형',
    nameEn: 'Pure Empath',
    emoji: '💚',
    scoreRange: '14~25',
    summaryKo: '타인의 감정에 진정으로 공감하고 도우려는 순수한 성향을 가지고 있습니다.',
    summaryEn: 'You have a pure tendency to genuinely empathize with and help others.',
    characteristicsKo: [
      '타인의 감정에 진심으로 공감',
      '이타적인 도움 성향',
      '감정 조작에 거부감',
      '진정성 있는 관계 추구',
      '정서적 개방성'
    ],
    characteristicsEn: [
      'Genuine empathy for others\' feelings',
      'Altruistic helping tendency',
      'Aversion to emotional manipulation',
      'Pursuit of authentic relationships',
      'Emotional openness'
    ],
    strengthsKo: ['진정한 공감', '신뢰성', '정서적 지지', '도움 성향', '진정성'],
    strengthsEn: ['True empathy', 'Trustworthiness', 'Emotional support', 'Helping nature', 'Authenticity'],
    warningsKo: ['타인에게 이용당할 수 있음', '감정 소모가 클 수 있음'],
    warningsEn: ['May be taken advantage of', 'May experience emotional exhaustion'],
    adviceKo: '당신의 순수한 공감은 소중한 자산입니다. 다만 자기 보호도 중요하니, 건강한 경계선을 유지하세요.',
    adviceEn: 'Your pure empathy is a valuable asset. However, self-protection is also important, so maintain healthy boundaries.'
  },
  regulated: {
    type: 'regulated',
    nameKo: '조절형 공감자',
    nameEn: 'Regulated Empath',
    emoji: '💙',
    scoreRange: '26~37',
    summaryKo: '공감 능력이 있으면서도 상황에 따라 적절히 조절하는 균형 잡힌 성향입니다.',
    summaryEn: 'You have empathy abilities while appropriately regulating them based on situations.',
    characteristicsKo: [
      '공감과 자기 보호의 균형',
      '상황에 맞는 정서 조절',
      '건강한 경계선 유지',
      '실용적인 도움 제공',
      '감정 관리 능숙'
    ],
    characteristicsEn: [
      'Balance of empathy and self-protection',
      'Situational emotional regulation',
      'Maintaining healthy boundaries',
      'Providing practical help',
      'Skilled emotion management'
    ],
    strengthsKo: ['균형감', '적응력', '정서 조절', '실용성', '자기보호'],
    strengthsEn: ['Balance', 'Adaptability', 'Emotional regulation', 'Practicality', 'Self-protection'],
    warningsKo: ['가끔 냉정해 보일 수 있음', '진정한 친밀감 형성에 시간 필요'],
    warningsEn: ['May sometimes appear cold', 'May need time to form true intimacy'],
    adviceKo: '균형 잡힌 당신의 공감 능력은 건강합니다. 때로는 완전히 열린 마음으로 교류하는 것도 좋습니다.',
    adviceEn: 'Your balanced empathy is healthy. Sometimes it\'s good to interact with a completely open heart.'
  },
  strategic: {
    type: 'strategic',
    nameKo: '전략적 공감자',
    nameEn: 'Strategic Empath',
    emoji: '🧠',
    scoreRange: '38~45',
    summaryKo: '공감 능력을 전략적으로 활용하는 경향이 있습니다. 상황 판단력이 뛰어납니다.',
    summaryEn: 'You tend to use empathy strategically. You have excellent situational judgment.',
    characteristicsKo: [
      '공감의 전략적 활용',
      '뛰어난 상황 판단',
      '목표 지향적 접근',
      '감정과 이성의 분리',
      '효율적 관계 관리'
    ],
    characteristicsEn: [
      'Strategic use of empathy',
      'Excellent situational judgment',
      'Goal-oriented approach',
      'Separation of emotion and reason',
      'Efficient relationship management'
    ],
    strengthsKo: ['전략적 사고', '상황 판단', '영향력', '효율성', '리더십'],
    strengthsEn: ['Strategic thinking', 'Situational judgment', 'Influence', 'Efficiency', 'Leadership'],
    warningsKo: ['관계가 도구적으로 느껴질 수 있음', '진정한 연결의 어려움'],
    warningsEn: ['Relationships may feel instrumental', 'Difficulty with true connection'],
    adviceKo: '전략적 사고는 유용하지만, 순수한 연결도 삶에 필요합니다. 때로는 계산 없이 교류해보세요.',
    adviceEn: 'Strategic thinking is useful, but pure connection is also needed in life. Try interacting without calculation sometimes.'
  },
  dark: {
    type: 'dark',
    nameKo: '다크 엠패스 의심형',
    nameEn: 'Dark Empath Tendency',
    emoji: '🌑',
    scoreRange: '46~56',
    summaryKo: '다크 엠패스 성향이 감지됩니다. 공감 능력을 목적 달성에 활용하는 경향이 강합니다.',
    summaryEn: 'Dark empath tendencies detected. You have a strong tendency to use empathy for goal achievement.',
    characteristicsKo: [
      '공감을 도구로 활용',
      '타인 조종 가능성',
      '냉철한 계산',
      '겉과 속의 괴리',
      '목적 지향적 관계'
    ],
    characteristicsEn: [
      'Using empathy as a tool',
      'Potential for manipulating others',
      'Cold calculation',
      'Gap between appearance and reality',
      'Purpose-oriented relationships'
    ],
    strengthsKo: ['뛰어난 통찰력', '설득력', '적응력', '냉철함', '영향력'],
    strengthsEn: ['Excellent insight', 'Persuasiveness', 'Adaptability', 'Coolness', 'Influence'],
    warningsKo: ['타인과의 진정한 연결 어려움', '장기적 관계 유지 어려움', '고립감 증가 가능성'],
    warningsEn: ['Difficulty with true connection', 'Difficulty maintaining long-term relationships', 'Potential for increased isolation'],
    adviceKo: '당신의 능력은 강력하지만, 진정한 연결 없이는 공허할 수 있습니다. 가끔은 조건 없이 마음을 열어보세요.',
    adviceEn: 'Your abilities are powerful, but without true connection, it can feel empty. Try opening your heart unconditionally sometimes.'
  }
};

export function getDarkEmpathProfile(score: number): DarkEmpathProfile | null {
  if (score >= 14 && score <= 25) return darkEmpathProfiles.pure;
  if (score >= 26 && score <= 37) return darkEmpathProfiles.regulated;
  if (score >= 38 && score <= 45) return darkEmpathProfiles.strategic;
  if (score >= 46 && score <= 56) return darkEmpathProfiles.dark;
  return null;
}
