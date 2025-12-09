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
    adviceKo: '자유도 좋지만, 때로는 꾸준함과 인내도 큰 성과를 만듭니다.',
    adviceEn: 'Freedom is good, but sometimes persistence and patience create great results.'
  }
};

export function getTrueColorProfile(scores: Record<TrueColorType, number>): TrueColorProfile {
  const maxType = Object.entries(scores).reduce((a, b) => a[1] > b[1] ? a : b)[0] as TrueColorType;
  return trueColorProfiles[maxType];
}
