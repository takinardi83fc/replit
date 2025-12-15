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
  relationshipStyleKo: string;
  relationshipStyleEn: string;
  workStyleKo: string;
  workStyleEn: string;
  stressResponseKo: string;
  stressResponseEn: string;
  developmentAreasKo: string;
  developmentAreasEn: string;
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
    adviceEn: 'Try keeping an emotion journal or practicing emotional expression.',
    relationshipStyleKo: '감정 표현이 서툴러 오해를 받기 쉽습니다. 솔직한 대화 연습이 관계 개선에 도움이 됩니다.',
    relationshipStyleEn: 'May be misunderstood due to difficulty expressing emotions. Practicing honest conversation helps improve relationships.',
    workStyleKo: '논리적이고 객관적인 판단이 강점입니다. 팀워크 상황에서 감정적 지원이 필요할 때 어려움을 느낄 수 있습니다.',
    workStyleEn: 'Logical and objective judgment is a strength. May find it challenging when emotional support is needed in teamwork situations.',
    stressResponseKo: '스트레스를 인식하지 못하고 누적시키는 경향이 있습니다. 정기적인 자기 점검이 필요합니다.',
    stressResponseEn: 'Tends to accumulate stress without recognizing it. Regular self-check is necessary.',
    developmentAreasKo: '매일 자신의 감정을 기록하고, 타인의 감정에 관심을 가져보세요. 작은 감정 표현부터 시작하면 됩니다.',
    developmentAreasEn: 'Record your emotions daily and take interest in others\' feelings. Start with small emotional expressions.'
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
    adviceEn: 'Emotional intelligence improves with practice. Consciously observe your emotions.',
    relationshipStyleKo: '대체로 원만한 관계를 유지하지만, 때로 깊은 감정 교류에 어려움을 느낄 수 있습니다.',
    relationshipStyleEn: 'Generally maintains harmonious relationships, but may sometimes find deep emotional exchange challenging.',
    workStyleKo: '팀 내에서 적절히 협력하며, 기본적인 갈등 상황도 무난하게 해결합니다.',
    workStyleEn: 'Cooperates appropriately within teams and handles basic conflict situations smoothly.',
    stressResponseKo: '상황에 따라 스트레스 관리 능력이 달라집니다. 일관된 관리 전략을 개발하면 좋습니다.',
    stressResponseEn: 'Stress management ability varies by situation. Developing a consistent management strategy would be beneficial.',
    developmentAreasKo: '감정을 더 세밀하게 인식하고 표현하는 연습을 해보세요. 명상이나 마음챙김이 도움이 됩니다.',
    developmentAreasEn: 'Practice recognizing and expressing emotions more finely. Meditation or mindfulness can help.'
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
    adviceEn: 'Your emotional intelligence is a great asset. Use it to help others.',
    relationshipStyleKo: '깊고 의미 있는 관계를 형성합니다. 상대방의 감정을 잘 읽고 적절히 반응합니다.',
    relationshipStyleEn: 'Forms deep and meaningful relationships. Reads others\' emotions well and responds appropriately.',
    workStyleKo: '팀의 감정적 리더 역할을 자연스럽게 수행합니다. 갈등 해결과 협업에 탁월합니다.',
    workStyleEn: 'Naturally takes on the role of emotional leader in teams. Excellent at conflict resolution and collaboration.',
    stressResponseKo: '스트레스를 건강하게 인식하고 관리합니다. 자신만의 효과적인 해소 방법을 가지고 있습니다.',
    stressResponseEn: 'Recognizes and manages stress healthily. Has own effective coping methods.',
    developmentAreasKo: '다른 사람들의 감정 지능 발전을 도와주세요. 멘토 역할이 당신에게 잘 맞습니다.',
    developmentAreasEn: 'Help others develop their emotional intelligence. A mentor role suits you well.'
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
    adviceEn: 'Use your abilities positively. But don\'t forget to take care of your own emotions too.',
    relationshipStyleKo: '타인의 마음을 깊이 이해하고 치유하는 능력이 있습니다. 많은 사람들이 당신에게 마음을 엽니다.',
    relationshipStyleEn: 'Has the ability to deeply understand and heal others\' hearts. Many people open up to you.',
    workStyleKo: '조직의 정서적 중심 역할을 합니다. 팀 분위기와 동기 부여에 큰 영향을 미칩니다.',
    workStyleEn: 'Acts as the emotional center of the organization. Has a significant impact on team atmosphere and motivation.',
    stressResponseKo: '스트레스를 지혜롭게 관리하지만, 타인의 감정을 많이 흡수해 소진될 위험이 있습니다.',
    stressResponseEn: 'Manages stress wisely, but risks burnout from absorbing too much of others\' emotions.',
    developmentAreasKo: '자신을 위한 감정적 경계를 설정하는 법을 배우세요. 자기 돌봄도 중요합니다.',
    developmentAreasEn: 'Learn to set emotional boundaries for yourself. Self-care is also important.'
  }
};

export function getEQProfile(score: number): EQProfile | null {
  if (score >= 12 && score <= 20) return eqProfiles.low;
  if (score >= 21 && score <= 30) return eqProfiles.normal;
  if (score >= 31 && score <= 40) return eqProfiles.high;
  if (score >= 41 && score <= 48) return eqProfiles.veryhigh;
  return null;
}
