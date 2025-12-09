export interface EQQuestion {
  id: number;
  questionKo: string;
  questionEn: string;
}

export const eqQuestions: EQQuestion[] = [
  { id: 1, questionKo: '감정 변화를 잘 인식한다.', questionEn: 'I recognize emotional changes well.' },
  { id: 2, questionKo: '타인의 감정을 빠르게 읽는다.', questionEn: 'I quickly read others\' emotions.' },
  { id: 3, questionKo: '감정을 명확히 표현한다.', questionEn: 'I express emotions clearly.' },
  { id: 4, questionKo: '스트레스 상황에서도 침착하다.', questionEn: 'I stay calm even in stressful situations.' },
  { id: 5, questionKo: '갈등을 조정하는 것이 익숙하다.', questionEn: 'I am familiar with mediating conflicts.' },
  { id: 6, questionKo: '감정 폭발을 잘 조절한다.', questionEn: 'I control emotional outbursts well.' },
  { id: 7, questionKo: '공감 능력이 높다.', questionEn: 'I have high empathy.' },
  { id: 8, questionKo: '감정 때문에 판단이 흔들릴 때가 있다.', questionEn: 'My judgment is sometimes swayed by emotions.' },
  { id: 9, questionKo: '타인의 시각을 이해하려 한다.', questionEn: 'I try to understand others\' perspectives.' },
  { id: 10, questionKo: '감정을 숨기지 않는다.', questionEn: 'I don\'t hide my emotions.' },
  { id: 11, questionKo: '감정 관리 루틴이 있다.', questionEn: 'I have an emotional management routine.' },
  { id: 12, questionKo: '대인 관계에서 감정 균형을 유지한다.', questionEn: 'I maintain emotional balance in relationships.' }
];

export type EQLevel = 'low' | 'normal' | 'high' | 'veryhigh';

export interface EQProfile {
  level: EQLevel;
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
  adviceKo: string;
  adviceEn: string;
}

export const eqProfiles: Record<EQLevel, EQProfile> = {
  low: {
    level: 'low',
    nameKo: '낮음',
    nameEn: 'Low',
    emoji: '😐',
    scoreRange: '12~20',
    summaryKo: '감정 인식과 조절에 어려움이 있을 수 있습니다. 의도적인 연습이 도움이 됩니다.',
    summaryEn: 'You may have difficulty with emotional recognition and regulation. Intentional practice helps.',
    characteristicsKo: ['감정 인식 어려움', '표현 제한적', '스트레스에 취약', '갈등 회피'],
    characteristicsEn: ['Difficulty recognizing emotions', 'Limited expression', 'Vulnerable to stress', 'Conflict avoidance'],
    strengthsKo: ['논리적 사고', '객관적 판단'],
    strengthsEn: ['Logical thinking', 'Objective judgment'],
    adviceKo: '감정 일기를 쓰거나, 감정 표현 연습을 시도해보세요.',
    adviceEn: 'Try keeping an emotion journal or practicing emotional expression.'
  },
  normal: {
    level: 'normal',
    nameKo: '보통',
    nameEn: 'Normal',
    emoji: '🙂',
    scoreRange: '21~30',
    summaryKo: '일반적인 수준의 감정 지능을 가지고 있습니다. 꾸준한 자기 관찰이 도움이 됩니다.',
    summaryEn: 'You have a normal level of emotional intelligence. Continuous self-observation helps.',
    characteristicsKo: ['기본적 감정 인식', '상황에 따른 조절', '평균적 공감', '대인관계 적응'],
    characteristicsEn: ['Basic emotion recognition', 'Situational regulation', 'Average empathy', 'Interpersonal adaptation'],
    strengthsKo: ['균형감', '적응력', '기본 공감'],
    strengthsEn: ['Balance', 'Adaptability', 'Basic empathy'],
    adviceKo: '감정 지능은 연습으로 향상됩니다. 의식적으로 감정을 관찰해보세요.',
    adviceEn: 'Emotional intelligence improves with practice. Consciously observe your emotions.'
  },
  high: {
    level: 'high',
    nameKo: '높음',
    nameEn: 'High',
    emoji: '😊',
    scoreRange: '31~40',
    summaryKo: '높은 감정 지능을 가지고 있습니다. 자신과 타인의 감정을 잘 이해합니다.',
    summaryEn: 'You have high emotional intelligence. You understand your own and others\' emotions well.',
    characteristicsKo: ['높은 자기 인식', '효과적 감정 조절', '강한 공감', '갈등 중재 능력'],
    characteristicsEn: ['High self-awareness', 'Effective emotional regulation', 'Strong empathy', 'Conflict mediation ability'],
    strengthsKo: ['공감력', '소통능력', '리더십', '관계 관리'],
    strengthsEn: ['Empathy', 'Communication', 'Leadership', 'Relationship management'],
    adviceKo: '당신의 감정 지능은 큰 자산입니다. 타인을 돕는 데 활용해보세요.',
    adviceEn: 'Your emotional intelligence is a great asset. Use it to help others.'
  },
  veryhigh: {
    level: 'veryhigh',
    nameKo: '매우 높음',
    nameEn: 'Very High',
    emoji: '🌟',
    scoreRange: '41~48',
    summaryKo: '매우 뛰어난 감정 지능을 보유하고 있습니다. 감정의 달인이라 할 수 있습니다.',
    summaryEn: 'You have exceptionally high emotional intelligence. You can be called an emotional master.',
    characteristicsKo: ['탁월한 자기 인식', '완벽한 감정 조절', '깊은 공감', '영향력 있는 리더십'],
    characteristicsEn: ['Excellent self-awareness', 'Perfect emotional regulation', 'Deep empathy', 'Influential leadership'],
    strengthsKo: ['정서적 지혜', '영향력', '깊은 통찰', '치유 능력'],
    strengthsEn: ['Emotional wisdom', 'Influence', 'Deep insight', 'Healing ability'],
    adviceKo: '당신의 능력을 긍정적으로 활용하세요. 다만 자신의 감정도 돌보는 것을 잊지 마세요.',
    adviceEn: 'Use your abilities positively. But don\'t forget to take care of your own emotions too.'
  }
};

export function getEQProfile(score: number): EQProfile | null {
  if (score >= 12 && score <= 20) return eqProfiles.low;
  if (score >= 21 && score <= 30) return eqProfiles.normal;
  if (score >= 31 && score <= 40) return eqProfiles.high;
  if (score >= 41 && score <= 48) return eqProfiles.veryhigh;
  return null;
}
