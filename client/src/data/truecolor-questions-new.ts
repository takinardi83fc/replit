export interface TrueColorQuestion {
  id: number;
  questionKo: string;
  questionEn: string;
  type: 'blue' | 'gold' | 'green' | 'orange';
}

export const trueColorQuestions: TrueColorQuestion[] = [
  { id: 1, questionKo: '타인을 돕는 일이 좋다.', questionEn: 'I like helping others.', type: 'blue' },
  { id: 2, questionKo: '규칙과 질서를 선호한다.', questionEn: 'I prefer rules and order.', type: 'gold' },
  { id: 3, questionKo: '분석과 탐구를 좋아한다.', questionEn: 'I enjoy analysis and exploration.', type: 'green' },
  { id: 4, questionKo: '자유롭고 즉흥적이다.', questionEn: 'I am free-spirited and spontaneous.', type: 'orange' },
  { id: 5, questionKo: '사람을 배려하며 조화롭게 행동한다.', questionEn: 'I consider others and act harmoniously.', type: 'blue' },
  { id: 6, questionKo: '계획이 있어야 안정된다.', questionEn: 'I feel stable when I have a plan.', type: 'gold' },
  { id: 7, questionKo: '깊은 대화를 좋아한다.', questionEn: 'I enjoy deep conversations.', type: 'green' },
  { id: 8, questionKo: '새로운 자극을 좋아한다.', questionEn: 'I like new stimulation.', type: 'orange' },
  { id: 9, questionKo: '공감 능력이 좋다.', questionEn: 'I have good empathy.', type: 'blue' },
  { id: 10, questionKo: '책임감이 강하다.', questionEn: 'I have a strong sense of responsibility.', type: 'gold' },
  { id: 11, questionKo: '논리적 사고가 자연스럽다.', questionEn: 'Logical thinking comes naturally to me.', type: 'green' },
  { id: 12, questionKo: '변화가 많은 환경을 좋아한다.', questionEn: 'I like environments with lots of change.', type: 'orange' }
];

export type TrueColorType = 'blue' | 'gold' | 'green' | 'orange';

export interface TrueColorProfile {
  type: TrueColorType;
  nameKo: string;
  nameEn: string;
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
  relationshipStyleKo: string;
  relationshipStyleEn: string;
  workStyleKo: string;
  workStyleEn: string;
  stressResponseKo: string;
  stressResponseEn: string;
  developmentAreasKo: string;
  developmentAreasEn: string;
  adviceKo: string;
  adviceEn: string;
}

export const trueColorProfiles: Record<TrueColorType, TrueColorProfile> = {
  blue: {
    type: 'blue',
    nameKo: '블루 (Blue)',
    nameEn: 'Blue',
    color: '#3b82f6',
    emoji: '💙',
    summaryKo: '공감과 조화를 중시하는 따뜻한 성격입니다. 타인을 돕고 관계를 소중히 여깁니다.',
    summaryEn: 'A warm personality that values empathy and harmony. You help others and cherish relationships.',
    characteristicsKo: ['높은 공감 능력', '타인 배려', '조화로운 관계 추구', '감정 표현 풍부', '협력적 성향'],
    characteristicsEn: ['High empathy', 'Consideration for others', 'Pursuit of harmonious relationships', 'Rich emotional expression', 'Cooperative tendency'],
    strengthsKo: ['공감력', '배려심', '협력성', '진정성', '소통능력'],
    strengthsEn: ['Empathy', 'Consideration', 'Cooperation', 'Authenticity', 'Communication'],
    weaknessesKo: ['감정에 휩쓸림', '타인 의존', '결단력 부족'],
    weaknessesEn: ['Swept by emotions', 'Dependence on others', 'Lack of decisiveness'],
    relationshipStyleKo: '깊고 진정성 있는 관계를 추구합니다. 상대방의 감정을 잘 읽고 배려하며, 갈등보다는 조화를 선호합니다. 친밀한 소수와의 관계를 중요시하며, 상대방이 힘들 때 곁에서 지지해주는 든든한 존재입니다.',
    relationshipStyleEn: 'You seek deep and authentic relationships. You read and care for others\' emotions well, preferring harmony over conflict. You value relationships with a few close people and are a reliable presence who supports others during difficult times.',
    workStyleKo: '팀워크와 협력을 중시하며, 동료들의 감정과 의견을 존중합니다. 창의적이고 의미 있는 일에 동기부여를 받으며, 경쟁보다는 협력적 환경에서 최고의 성과를 냅니다. 사람들을 돕는 역할에서 큰 보람을 느낍니다.',
    workStyleEn: 'You value teamwork and cooperation, respecting colleagues\' emotions and opinions. You are motivated by creative and meaningful work, performing best in cooperative rather than competitive environments. You find great satisfaction in helping others.',
    stressResponseKo: '스트레스 상황에서 감정적으로 예민해지고, 타인의 반응에 더 민감해질 수 있습니다. 혼자만의 시간을 통해 감정을 정리하고, 신뢰할 수 있는 사람과의 대화로 마음을 풀어나가는 것이 효과적입니다.',
    stressResponseEn: 'Under stress, you may become emotionally sensitive and more reactive to others\' responses. Taking alone time to process emotions and talking with trusted people helps effectively release stress.',
    developmentAreasKo: '자신의 욕구와 감정을 명확히 표현하는 연습이 필요합니다. 때로는 타인의 기대에 맞추기보다 자신의 경계를 지키는 것도 중요합니다. 건강한 자기주장과 독립성을 키워가세요.',
    developmentAreasEn: 'Practice expressing your own needs and emotions clearly. Sometimes it\'s important to maintain your boundaries rather than meeting others\' expectations. Develop healthy assertiveness and independence.',
    adviceKo: '타인을 돕는 것도 중요하지만, 자신의 욕구도 소중히 여기세요.',
    adviceEn: 'Helping others is important, but also cherish your own needs.'
  },
  gold: {
    type: 'gold',
    nameKo: '골드 (Gold)',
    nameEn: 'Gold',
    color: '#f59e0b',
    emoji: '💛',
    summaryKo: '규칙과 책임감을 중시하는 안정적인 성격입니다. 계획적이고 신뢰할 수 있습니다.',
    summaryEn: 'A stable personality that values rules and responsibility. You are planned and reliable.',
    characteristicsKo: ['규칙 준수', '강한 책임감', '계획적 행동', '신뢰성', '안정 추구'],
    characteristicsEn: ['Rule following', 'Strong responsibility', 'Planned behavior', 'Reliability', 'Pursuit of stability'],
    strengthsKo: ['책임감', '신뢰성', '조직력', '꼼꼼함', '인내심'],
    strengthsEn: ['Responsibility', 'Reliability', 'Organization', 'Meticulousness', 'Patience'],
    weaknessesKo: ['융통성 부족', '변화 거부', '지나친 완벽주의'],
    weaknessesEn: ['Lack of flexibility', 'Resistance to change', 'Excessive perfectionism'],
    relationshipStyleKo: '신뢰와 헌신을 바탕으로 한 안정적인 관계를 추구합니다. 약속을 중시하고 책임감 있게 관계를 유지합니다. 가족과 오래된 친구와의 관계를 소중히 여기며, 관계에서 예측 가능성과 일관성을 중요시합니다.',
    relationshipStyleEn: 'You seek stable relationships based on trust and commitment. You value promises and maintain relationships responsibly. You cherish relationships with family and long-time friends, valuing predictability and consistency in relationships.',
    workStyleKo: '체계적이고 조직적인 업무 스타일을 가지고 있습니다. 명확한 목표와 계획이 있을 때 최고의 성과를 내며, 마감일을 철저히 지킵니다. 규칙과 절차를 존중하고, 팀에서 신뢰할 수 있는 구성원으로 인정받습니다.',
    workStyleEn: 'You have a systematic and organized work style. You perform best with clear goals and plans, strictly meeting deadlines. You respect rules and procedures and are recognized as a reliable team member.',
    stressResponseKo: '스트레스 상황에서 더 경직되고 통제적이 될 수 있습니다. 변화나 예상치 못한 상황에 불안을 느끼기 쉽습니다. 규칙적인 루틴을 유지하고, 작은 성취를 통해 안정감을 회복하는 것이 도움됩니다.',
    stressResponseEn: 'Under stress, you may become more rigid and controlling. You tend to feel anxious about changes or unexpected situations. Maintaining regular routines and recovering stability through small achievements helps.',
    developmentAreasKo: '유연성과 적응력을 키워보세요. 완벽하지 않아도 괜찮다는 것을 받아들이고, 때로는 통제를 내려놓고 흐름에 맡겨보세요. 새로운 경험에 열린 마음을 가지면 더 풍요로운 삶이 됩니다.',
    developmentAreasEn: 'Develop flexibility and adaptability. Accept that it\'s okay not to be perfect, and sometimes let go of control and go with the flow. Being open to new experiences makes life richer.',
    adviceKo: '때로는 계획에서 벗어나 즉흥성을 즐겨보세요.',
    adviceEn: 'Sometimes step away from plans and enjoy spontaneity.'
  },
  green: {
    type: 'green',
    nameKo: '그린 (Green)',
    nameEn: 'Green',
    color: '#22c55e',
    emoji: '💚',
    summaryKo: '분석적이고 지적인 탐구를 즐기는 성격입니다. 깊은 사고와 논리를 중시합니다.',
    summaryEn: 'A personality that enjoys analytical and intellectual exploration. Values deep thinking and logic.',
    characteristicsKo: ['분석적 사고', '지적 호기심', '논리 중시', '독립적 성향', '깊은 사고'],
    characteristicsEn: ['Analytical thinking', 'Intellectual curiosity', 'Values logic', 'Independent tendency', 'Deep thinking'],
    strengthsKo: ['분석력', '논리성', '객관성', '통찰력', '문제해결'],
    strengthsEn: ['Analysis', 'Logic', 'Objectivity', 'Insight', 'Problem-solving'],
    weaknessesKo: ['감정 표현 부족', '사회성 부족', '지나친 비판'],
    weaknessesEn: ['Lack of emotional expression', 'Lack of sociability', 'Excessive criticism'],
    relationshipStyleKo: '지적 교류가 가능한 깊이 있는 관계를 선호합니다. 표면적인 대화보다 의미 있는 토론을 즐기며, 개인 공간과 독립성을 존중받길 원합니다. 신뢰를 쌓는 데 시간이 걸리지만, 한번 맺은 관계는 오래 유지합니다.',
    relationshipStyleEn: 'You prefer deep relationships where intellectual exchange is possible. You enjoy meaningful discussions over superficial conversations and want your personal space and independence respected. It takes time to build trust, but once formed, relationships last long.',
    workStyleKo: '복잡한 문제를 분석하고 해결하는 데 뛰어납니다. 자율성이 보장된 환경에서 최고의 성과를 내며, 전문성을 키우는 데 집중합니다. 데이터와 논리를 바탕으로 의사결정을 하고, 품질에 대한 높은 기준을 가지고 있습니다.',
    workStyleEn: 'You excel at analyzing and solving complex problems. You perform best in autonomous environments, focusing on developing expertise. You make decisions based on data and logic, maintaining high quality standards.',
    stressResponseKo: '스트레스를 받으면 더 분석적이고 비판적이 될 수 있습니다. 감정을 억누르고 논리로만 해결하려 하기 쉽습니다. 혼자만의 시간을 통해 생각을 정리하고, 신뢰할 수 있는 사람과 감정을 나누는 것이 필요합니다.',
    stressResponseEn: 'Under stress, you may become more analytical and critical. You tend to suppress emotions and try to solve everything with logic. Taking alone time to organize thoughts and sharing feelings with trusted people is necessary.',
    developmentAreasKo: '감정 표현과 공감 능력을 키워보세요. 논리만으로는 설명되지 않는 인간관계의 영역이 있습니다. 때로는 불완전함을 받아들이고, 감정적 연결의 가치를 인정해보세요.',
    developmentAreasEn: 'Develop emotional expression and empathy. There are areas of human relationships that logic alone cannot explain. Sometimes accept imperfection and recognize the value of emotional connection.',
    adviceKo: '논리도 중요하지만, 감정과 직관도 가치 있는 정보입니다.',
    adviceEn: 'Logic is important, but emotions and intuition are also valuable information.'
  },
  orange: {
    type: 'orange',
    nameKo: '오렌지 (Orange)',
    nameEn: 'Orange',
    color: '#f97316',
    emoji: '🧡',
    summaryKo: '자유롭고 즉흥적인 성격입니다. 변화와 새로운 경험을 추구합니다.',
    summaryEn: 'A free-spirited and spontaneous personality. You pursue change and new experiences.',
    characteristicsKo: ['자유로움', '즉흥성', '모험 추구', '활동적', '낙관적'],
    characteristicsEn: ['Freedom', 'Spontaneity', 'Adventure seeking', 'Active', 'Optimistic'],
    strengthsKo: ['적응력', '창의성', '에너지', '낙관성', '유연성'],
    strengthsEn: ['Adaptability', 'Creativity', 'Energy', 'Optimism', 'Flexibility'],
    weaknessesKo: ['산만함', '책임 회피', '인내심 부족'],
    weaknessesEn: ['Distractibility', 'Avoiding responsibility', 'Lack of patience'],
    relationshipStyleKo: '활기차고 재미있는 관계를 추구합니다. 다양한 사람들과 쉽게 어울리며, 유머와 즐거움으로 분위기를 밝게 만듭니다. 자유로운 관계를 선호하며, 지나친 구속이나 의존은 부담스러워할 수 있습니다.',
    relationshipStyleEn: 'You seek lively and fun relationships. You easily mingle with various people, brightening the atmosphere with humor and joy. You prefer free relationships and may find excessive constraints or dependence burdensome.',
    workStyleKo: '빠른 속도와 변화가 있는 환경에서 최고의 성과를 냅니다. 반복적인 업무보다 새로운 도전을 즐기며, 위기 상황에서 빛을 발합니다. 유연하게 적응하고 창의적인 해결책을 찾아내는 능력이 뛰어납니다.',
    workStyleEn: 'You perform best in fast-paced, changing environments. You enjoy new challenges over repetitive tasks and shine in crisis situations. You excel at adapting flexibly and finding creative solutions.',
    stressResponseKo: '스트레스를 받으면 더 충동적이 되거나, 회피하려는 경향이 있습니다. 새로운 자극이나 활동으로 스트레스를 풀려 할 수 있습니다. 신체 활동이나 야외 활동이 스트레스 해소에 효과적입니다.',
    stressResponseEn: 'Under stress, you may become more impulsive or tend to avoid problems. You might try to relieve stress through new stimulation or activities. Physical or outdoor activities are effective for stress relief.',
    developmentAreasKo: '장기적인 목표 설정과 꾸준한 실행력을 키워보세요. 즉각적인 만족 외에도 지연된 보상의 가치를 인식하고, 책임감과 약속 이행 능력을 강화해보세요. 인내심은 더 큰 성취로 이어집니다.',
    developmentAreasEn: 'Develop long-term goal setting and consistent execution. Recognize the value of delayed rewards beyond immediate gratification, and strengthen responsibility and commitment. Patience leads to greater achievements.',
    adviceKo: '자유도 좋지만, 때로는 꾸준함과 인내도 큰 성과를 만듭니다.',
    adviceEn: 'Freedom is good, but sometimes persistence and patience create great results.'
  }
};

export function getTrueColorProfile(scores: Record<TrueColorType, number>): TrueColorProfile {
  const maxType = Object.entries(scores).reduce((a, b) => a[1] > b[1] ? a : b)[0] as TrueColorType;
  return trueColorProfiles[maxType];
}
