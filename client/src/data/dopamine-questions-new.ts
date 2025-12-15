export interface DopamineQuestion {
  id: number;
  questionKo: string;
  questionEn: string;
}

export const dopamineQuestions: DopamineQuestion[] = [
  { id: 1, questionKo: '새로운 자극을 좋아한다.', questionEn: 'I like new stimulation.' },
  { id: 2, questionKo: '반복되는 일상에 쉽게 질린다.', questionEn: 'I easily get bored with repetitive routines.' },
  { id: 3, questionKo: '즉흥적 행동이 많다.', questionEn: 'I have a lot of impulsive behaviors.' },
  { id: 4, questionKo: '흥미가 없으면 집중이 어렵다.', questionEn: 'I find it hard to concentrate without interest.' },
  { id: 5, questionKo: '목표보다 당장의 행복을 중시한다.', questionEn: 'I value immediate happiness over goals.' },
  { id: 6, questionKo: '도전을 즐긴다.', questionEn: 'I enjoy challenges.' },
  { id: 7, questionKo: '멀티태스킹을 자주 한다.', questionEn: 'I often multitask.' },
  { id: 8, questionKo: '기분을 끌어올릴 무언가를 자주 찾는다.', questionEn: 'I often look for something to boost my mood.' },
  { id: 9, questionKo: '쉬운 일보다 재밌는 일을 선택한다.', questionEn: 'I choose fun tasks over easy ones.' },
  { id: 10, questionKo: '감정 기복이 심할 때가 있다.', questionEn: 'I sometimes have significant mood swings.' },
  { id: 11, questionKo: '빨리 보상이 오는 일을 좋아한다.', questionEn: 'I like tasks with quick rewards.' },
  { id: 12, questionKo: '새로운 취미를 자주 만든다.', questionEn: 'I often pick up new hobbies.' }
];

export type DopamineLevel = 'low' | 'normal' | 'high' | 'veryhigh';

export interface DopamineProfile {
  level: DopamineLevel;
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
  weaknessesKo: string[];
  weaknessesEn: string[];
  adviceKo: string;
  adviceEn: string;
  relationshipStyleKo: string;
  relationshipStyleEn: string;
  workStyleKo: string;
  workStyleEn: string;
  stressResponseKo: string;
  stressResponseEn: string;
  developmentAreasKo: string;
  developmentAreasEn: string;
}

export const dopamineProfiles: Record<DopamineLevel, DopamineProfile> = {
  low: {
    level: 'low',
    nameKo: '낮음',
    nameEn: 'Low',
    emoji: '🐢',
    scoreRange: '12~22',
    summaryKo: '안정적이고 차분한 성향입니다. 급격한 자극보다 꾸준함을 선호합니다.',
    summaryEn: 'You have a stable and calm disposition. Prefer consistency over sudden stimulation.',
    characteristicsKo: ['안정적 성향', '꾸준함', '인내심', '장기 목표 지향', '낮은 충동성'],
    characteristicsEn: ['Stable tendency', 'Consistency', 'Patience', 'Long-term goal oriented', 'Low impulsivity'],
    strengthsKo: ['인내심', '집중력', '신뢰성', '꾸준함'],
    strengthsEn: ['Patience', 'Focus', 'Reliability', 'Consistency'],
    weaknessesKo: ['활력 부족', '변화 거부', '모험 회피'],
    weaknessesEn: ['Lack of energy', 'Resistance to change', 'Avoiding adventure'],
    adviceKo: '가끔은 새로운 자극도 삶에 활력을 줍니다. 작은 모험을 시도해보세요.',
    adviceEn: 'Sometimes new stimulation adds vitality to life. Try small adventures.',
    relationshipStyleKo: '안정적이고 예측 가능한 관계를 선호합니다. 파트너에게 신뢰감을 주는 든든한 존재입니다.',
    relationshipStyleEn: 'Prefers stable and predictable relationships. A reliable presence that gives partners a sense of trust.',
    workStyleKo: '꾸준하고 체계적인 업무 처리가 강점입니다. 반복 업무나 장기 프로젝트에 적합합니다.',
    workStyleEn: 'Steady and systematic work handling is a strength. Suitable for repetitive tasks or long-term projects.',
    stressResponseKo: '스트레스 상황에서도 침착함을 유지합니다. 다만 변화에 적응하는 데 시간이 필요합니다.',
    stressResponseEn: 'Maintains composure even in stressful situations. However, needs time to adapt to changes.',
    developmentAreasKo: '일주일에 한 번은 새로운 경험을 시도해보세요. 작은 변화가 삶에 활력을 더해줍니다.',
    developmentAreasEn: 'Try a new experience once a week. Small changes add vitality to life.'
  },
  normal: {
    level: 'normal',
    nameKo: '보통',
    nameEn: 'Normal',
    emoji: '🚶',
    scoreRange: '23~32',
    summaryKo: '균형 잡힌 도파민 수준입니다. 새로움과 안정 사이에서 적절히 균형을 맞춥니다.',
    summaryEn: 'Balanced dopamine level. You appropriately balance between novelty and stability.',
    characteristicsKo: ['균형 잡힌 자극 추구', '적절한 모험심', '안정과 변화의 조화', '상황 적응력'],
    characteristicsEn: ['Balanced stimulus seeking', 'Appropriate adventurousness', 'Harmony of stability and change', 'Situational adaptability'],
    strengthsKo: ['균형감', '유연성', '적응력'],
    strengthsEn: ['Balance', 'Flexibility', 'Adaptability'],
    weaknessesKo: ['때로 우유부단', '방향성 혼란'],
    weaknessesEn: ['Sometimes indecisive', 'Direction confusion'],
    adviceKo: '당신의 균형 잡힌 성향을 유지하면서 때로는 과감한 도전도 해보세요.',
    adviceEn: 'Maintain your balanced tendency while sometimes taking bold challenges.',
    relationshipStyleKo: '상황에 맞게 유연하게 관계를 맺습니다. 안정과 재미를 적절히 조화시킵니다.',
    relationshipStyleEn: 'Flexibly builds relationships according to situations. Appropriately harmonizes stability and fun.',
    workStyleKo: '다양한 유형의 업무에 적응합니다. 창의적 업무와 반복 업무 모두 수행 가능합니다.',
    workStyleEn: 'Adapts to various types of work. Capable of both creative and repetitive tasks.',
    stressResponseKo: '스트레스를 적절히 관리하지만, 때로 판단이 흔들릴 수 있습니다.',
    stressResponseEn: 'Manages stress appropriately, but judgment may sometimes waver.',
    developmentAreasKo: '자신만의 명확한 목표와 가치관을 정립하면 더욱 일관된 선택을 할 수 있습니다.',
    developmentAreasEn: 'Establishing your own clear goals and values can lead to more consistent choices.'
  },
  high: {
    level: 'high',
    nameKo: '높음',
    nameEn: 'High',
    emoji: '🏃',
    scoreRange: '33~42',
    summaryKo: '자극을 추구하고 새로운 경험을 즐기는 활동적인 성향입니다.',
    summaryEn: 'An active tendency that seeks stimulation and enjoys new experiences.',
    characteristicsKo: ['높은 자극 추구', '모험심', '다양한 관심사', '빠른 행동', '낙관성'],
    characteristicsEn: ['High stimulus seeking', 'Adventurousness', 'Various interests', 'Quick action', 'Optimism'],
    strengthsKo: ['활력', '창의성', '적응력', '도전정신'],
    strengthsEn: ['Vitality', 'Creativity', 'Adaptability', 'Challenging spirit'],
    weaknessesKo: ['산만함', '인내심 부족', '충동적 결정'],
    weaknessesEn: ['Distractibility', 'Lack of patience', 'Impulsive decisions'],
    adviceKo: '에너지는 좋지만, 때로는 한 가지에 집중하는 연습도 필요합니다.',
    adviceEn: 'Energy is good, but sometimes you need practice focusing on one thing.',
    relationshipStyleKo: '관계에서 재미와 흥분을 추구합니다. 새로운 경험을 함께 하는 것을 좋아합니다.',
    relationshipStyleEn: 'Seeks fun and excitement in relationships. Enjoys sharing new experiences together.',
    workStyleKo: '새로운 프로젝트와 도전적인 업무에서 빛을 발합니다. 다양한 업무를 동시에 처리하는 것을 즐깁니다.',
    workStyleEn: 'Shines in new projects and challenging tasks. Enjoys handling multiple tasks simultaneously.',
    stressResponseKo: '스트레스를 활동적으로 해소하지만, 때로 충동적인 결정을 내릴 수 있습니다.',
    stressResponseEn: 'Relieves stress actively, but may sometimes make impulsive decisions.',
    developmentAreasKo: '중요한 결정 전에 24시간의 여유를 두세요. 집중력 향상을 위한 명상도 도움이 됩니다.',
    developmentAreasEn: 'Allow 24 hours before important decisions. Meditation for improving focus also helps.'
  },
  veryhigh: {
    level: 'veryhigh',
    nameKo: '매우 민감형',
    nameEn: 'Very Sensitive',
    emoji: '⚡',
    scoreRange: '43~48',
    summaryKo: '도파민에 매우 민감하여 끊임없이 새로운 자극을 추구합니다.',
    summaryEn: 'Very sensitive to dopamine, constantly seeking new stimulation.',
    characteristicsKo: ['극도의 자극 추구', '높은 충동성', '빠른 권태', '강한 모험심', '변화 갈망'],
    characteristicsEn: ['Extreme stimulus seeking', 'High impulsivity', 'Quick boredom', 'Strong adventurousness', 'Craving change'],
    strengthsKo: ['무한한 에너지', '창의성', '리스크 감수', '혁신'],
    strengthsEn: ['Unlimited energy', 'Creativity', 'Risk taking', 'Innovation'],
    weaknessesKo: ['높은 충동성', '장기 목표 어려움', '안정 유지 어려움', '번아웃 위험'],
    weaknessesEn: ['High impulsivity', 'Difficulty with long-term goals', 'Difficulty maintaining stability', 'Burnout risk'],
    adviceKo: '끊임없는 자극 추구는 소모적일 수 있습니다. 의식적으로 휴식과 안정을 취해보세요.',
    adviceEn: 'Constant stimulus seeking can be exhausting. Consciously take rest and find stability.',
    relationshipStyleKo: '관계에서 강렬한 감정과 흥분을 추구합니다. 단조로움을 견디기 어려워할 수 있습니다.',
    relationshipStyleEn: 'Seeks intense emotions and excitement in relationships. May find it hard to endure monotony.',
    workStyleKo: '혁신적이고 창의적인 업무에서 뛰어납니다. 하지만 루틴 업무는 빨리 지칩니다.',
    workStyleEn: 'Excels in innovative and creative work. But quickly tires of routine tasks.',
    stressResponseKo: '스트레스를 더 많은 자극으로 해소하려 해 악순환에 빠질 수 있습니다.',
    stressResponseEn: 'May fall into a vicious cycle trying to relieve stress with more stimulation.',
    developmentAreasKo: '하루 10분이라도 조용한 시간을 가져보세요. 내면의 평화를 찾는 연습이 필요합니다.',
    developmentAreasEn: 'Try having at least 10 minutes of quiet time daily. Practice finding inner peace.'
  }
};

export function getDopamineProfile(score: number): DopamineProfile | null {
  if (score >= 12 && score <= 22) return dopamineProfiles.low;
  if (score >= 23 && score <= 32) return dopamineProfiles.normal;
  if (score >= 33 && score <= 42) return dopamineProfiles.high;
  if (score >= 43 && score <= 48) return dopamineProfiles.veryhigh;
  return null;
}
