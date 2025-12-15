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
  relationshipStyleKo: string[];
  relationshipStyleEn: string[];
  workStyleKo: string[];
  workStyleEn: string[];
  stressResponseKo: string[];
  stressResponseEn: string[];
  developmentAreasKo: string[];
  developmentAreasEn: string[];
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
    adviceEn: 'Your pure empathy is a valuable asset. However, self-protection is also important, so maintain healthy boundaries.',
    relationshipStyleKo: [
      '깊고 진정성 있는 관계를 추구합니다',
      '상대방의 감정에 민감하게 반응합니다',
      '갈등 상황에서 화해를 위해 노력합니다',
      '신뢰와 정직을 가장 중요시합니다',
      '상대방의 성장을 적극 지원합니다'
    ],
    relationshipStyleEn: [
      'Pursues deep and authentic relationships',
      'Responds sensitively to partner\'s emotions',
      'Works toward reconciliation in conflicts',
      'Values trust and honesty above all',
      'Actively supports partner\'s growth'
    ],
    workStyleKo: [
      '팀원들의 감정을 세심하게 살핍니다',
      '협력적인 업무 환경을 선호합니다',
      '갈등 해결의 중재자 역할을 합니다',
      '타인을 돕는 프로젝트에서 동기부여됩니다',
      '진정성 있는 리더십을 발휘합니다'
    ],
    workStyleEn: [
      'Carefully attends to team members\' emotions',
      'Prefers collaborative work environments',
      'Acts as mediator in conflict resolution',
      'Motivated by projects that help others',
      'Demonstrates authentic leadership'
    ],
    stressResponseKo: [
      '타인의 고통을 자신의 것처럼 느껴 지칩니다',
      '감정적 번아웃 위험이 있습니다',
      '혼자만의 시간으로 에너지를 회복합니다',
      '신뢰하는 사람과 감정을 나눕니다',
      '자연이나 예술로 마음을 정화합니다'
    ],
    stressResponseEn: [
      'Gets exhausted by feeling others\' pain as own',
      'Risk of emotional burnout',
      'Recovers energy through alone time',
      'Shares feelings with trusted people',
      'Cleanses mind through nature or art'
    ],
    developmentAreasKo: [
      '건강한 감정적 경계선 설정하기',
      '자기 자신의 필요도 돌보기',
      '\"아니오\"라고 말하는 연습',
      '감정 흡수 조절 능력 개발',
      '셀프케어 루틴 확립'
    ],
    developmentAreasEn: [
      'Setting healthy emotional boundaries',
      'Taking care of your own needs too',
      'Practicing saying "no"',
      'Developing ability to regulate emotional absorption',
      'Establishing self-care routines'
    ]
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
    adviceEn: 'Your balanced empathy is healthy. Sometimes it\'s good to interact with a completely open heart.',
    relationshipStyleKo: [
      '신뢰할 수 있는 파트너입니다',
      '상황에 따라 적절히 거리를 조절합니다',
      '감정적으로 안정적인 관계를 유지합니다',
      '상대방을 이해하면서도 자신을 보호합니다',
      '건강한 의사소통을 합니다'
    ],
    relationshipStyleEn: [
      'A reliable partner',
      'Adjusts distance appropriately based on situation',
      'Maintains emotionally stable relationships',
      'Protects self while understanding partner',
      'Communicates in healthy ways'
    ],
    workStyleKo: [
      '감정과 논리의 균형을 유지합니다',
      '팀 분위기를 조화롭게 이끕니다',
      '스트레스 상황에서도 침착함을 유지합니다',
      '효율적이면서도 인간적인 접근을 합니다',
      '건강한 업무-생활 경계를 유지합니다'
    ],
    workStyleEn: [
      'Maintains balance between emotion and logic',
      'Leads team atmosphere harmoniously',
      'Stays calm even in stressful situations',
      'Takes efficient yet humane approach',
      'Maintains healthy work-life boundaries'
    ],
    stressResponseKo: [
      '스트레스를 효과적으로 관리합니다',
      '필요시 거리를 두고 상황을 객관화합니다',
      '자기관리와 휴식의 중요성을 압니다',
      '문제 해결에 집중합니다',
      '감정을 건설적으로 표현합니다'
    ],
    stressResponseEn: [
      'Manages stress effectively',
      'Distances self and objectifies situation when needed',
      'Understands importance of self-care and rest',
      'Focuses on problem-solving',
      'Expresses emotions constructively'
    ],
    developmentAreasKo: [
      '때로는 더 깊은 감정적 연결 시도하기',
      '취약함을 보여주는 연습',
      '자기 방어 기제 인식하기',
      '친밀감에 대한 두려움 탐구',
      '완벽한 균형보다 진정성 추구'
    ],
    developmentAreasEn: [
      'Trying deeper emotional connections sometimes',
      'Practicing showing vulnerability',
      'Recognizing self-defense mechanisms',
      'Exploring fear of intimacy',
      'Pursuing authenticity over perfect balance'
    ]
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
    adviceEn: 'Strategic thinking is useful, but pure connection is also needed in life. Try interacting without calculation sometimes.',
    relationshipStyleKo: [
      '관계에서 목표와 방향을 명확히 합니다',
      '상대방의 패턴과 성향을 빠르게 파악합니다',
      '필요에 따라 관계의 깊이를 조절합니다',
      '갈등 상황에서 유리한 위치를 확보합니다',
      '효율적인 의사소통을 선호합니다'
    ],
    relationshipStyleEn: [
      'Clarifies goals and direction in relationships',
      'Quickly identifies partner\'s patterns and tendencies',
      'Adjusts relationship depth based on needs',
      'Secures advantageous position in conflicts',
      'Prefers efficient communication'
    ],
    workStyleKo: [
      '조직 내 역학관계를 빠르게 파악합니다',
      '영향력을 효과적으로 행사합니다',
      '목표 달성에 집중합니다',
      '협상과 설득에 뛰어납니다',
      '감정적 상황을 논리적으로 처리합니다'
    ],
    workStyleEn: [
      'Quickly grasps organizational dynamics',
      'Exercises influence effectively',
      'Focuses on goal achievement',
      'Excels at negotiation and persuasion',
      'Handles emotional situations logically'
    ],
    stressResponseKo: [
      '스트레스 상황을 분석적으로 접근합니다',
      '감정을 분리하고 해결책에 집중합니다',
      '필요시 전략적으로 후퇴합니다',
      '상황을 유리하게 재구성합니다',
      '에너지를 효율적으로 배분합니다'
    ],
    stressResponseEn: [
      'Approaches stressful situations analytically',
      'Separates emotions and focuses on solutions',
      'Strategically retreats when needed',
      'Reframes situations advantageously',
      'Distributes energy efficiently'
    ],
    developmentAreasKo: [
      '계산 없는 순수한 연결 경험하기',
      '취약함을 드러내는 용기 갖기',
      '관계의 도구화 경향 인식하기',
      '진정한 친밀감의 가치 발견하기',
      '목표 없이 함께하는 시간 갖기'
    ],
    developmentAreasEn: [
      'Experiencing pure connection without calculation',
      'Having courage to show vulnerability',
      'Recognizing tendency to instrumentalize relationships',
      'Discovering value of true intimacy',
      'Spending time together without goals'
    ]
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
    adviceEn: 'Your abilities are powerful, but without true connection, it can feel empty. Try opening your heart unconditionally sometimes.',
    relationshipStyleKo: [
      '관계를 전략적 자원으로 봅니다',
      '상대방의 약점과 욕구를 정확히 파악합니다',
      '겉으로는 공감하지만 내면은 거리를 둡니다',
      '필요에 따라 관계를 형성하고 종료합니다',
      '감정을 상황에 맞게 연출합니다'
    ],
    relationshipStyleEn: [
      'Views relationships as strategic resources',
      'Accurately identifies partner\'s weaknesses and desires',
      'Shows empathy outwardly but distances inwardly',
      'Forms and ends relationships based on needs',
      'Performs emotions to match situations'
    ],
    workStyleKo: [
      '조직 정치에 능숙합니다',
      '원하는 결과를 얻기 위해 다양한 전략을 사용합니다',
      '사람들의 동기를 정확히 읽습니다',
      '상황을 자신에게 유리하게 조성합니다',
      '표면적으로 협력하면서 내면의 목표를 추구합니다'
    ],
    workStyleEn: [
      'Skilled at organizational politics',
      'Uses various strategies to achieve desired results',
      'Accurately reads people\'s motivations',
      'Creates situations advantageous to self',
      'Pursues inner goals while cooperating on surface'
    ],
    stressResponseKo: [
      '감정적 혼란 없이 상황을 처리합니다',
      '스트레스를 타인에게 전가할 수 있습니다',
      '자신의 이익을 최우선으로 보호합니다',
      '냉정하게 손익을 계산합니다',
      '필요시 관계를 정리합니다'
    ],
    stressResponseEn: [
      'Handles situations without emotional turmoil',
      'May transfer stress to others',
      'Protects own interests first',
      'Coldly calculates gains and losses',
      'Reorganizes relationships when needed'
    ],
    developmentAreasKo: [
      '진정한 감정적 연결의 가치 인식하기',
      '타인을 수단이 아닌 목적으로 대하기',
      '장기적 신뢰 관계의 중요성 이해하기',
      '자신의 내면적 공허함 탐구하기',
      '전문 상담을 통한 자기 이해 심화'
    ],
    developmentAreasEn: [
      'Recognizing value of genuine emotional connection',
      'Treating others as ends, not means',
      'Understanding importance of long-term trust relationships',
      'Exploring inner emptiness',
      'Deepening self-understanding through professional counseling'
    ]
  }
};

export function getDarkEmpathProfile(score: number): DarkEmpathProfile | null {
  if (score >= 14 && score <= 25) return darkEmpathProfiles.pure;
  if (score >= 26 && score <= 37) return darkEmpathProfiles.regulated;
  if (score >= 38 && score <= 45) return darkEmpathProfiles.strategic;
  if (score >= 46 && score <= 56) return darkEmpathProfiles.dark;
  return null;
}
