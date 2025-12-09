export interface AttachmentQuestion {
  id: number;
  questionKo: string;
  questionEn: string;
  type: 'anxious' | 'avoidant' | 'secure';
}

export const attachmentQuestions: AttachmentQuestion[] = [
  { id: 1, questionKo: '상대의 반응에 민감하다.', questionEn: 'I am sensitive to my partner\'s reactions.', type: 'anxious' },
  { id: 2, questionKo: '감정 표현이 부담스럽다.', questionEn: 'I find emotional expression burdensome.', type: 'avoidant' },
  { id: 3, questionKo: '관계에서 편안함을 느낀다.', questionEn: 'I feel comfortable in relationships.', type: 'secure' },
  { id: 4, questionKo: '상대가 나를 떠날까 불안하다.', questionEn: 'I am anxious about my partner leaving me.', type: 'anxious' },
  { id: 5, questionKo: '혼자만의 시간이 꼭 필요하다.', questionEn: 'I definitely need time alone.', type: 'avoidant' },
  { id: 6, questionKo: '갈등을 건강하게 해결한다.', questionEn: 'I resolve conflicts in a healthy way.', type: 'secure' },
  { id: 7, questionKo: '연락 간격에 예민하다.', questionEn: 'I am sensitive to contact intervals.', type: 'anxious' },
  { id: 8, questionKo: '지나친 감정 공유가 힘들다.', questionEn: 'I find excessive emotional sharing difficult.', type: 'avoidant' },
  { id: 9, questionKo: '감정 교류가 자연스럽다.', questionEn: 'Emotional exchange comes naturally to me.', type: 'secure' },
  { id: 10, questionKo: '상대에게 과하게 몰입한다.', questionEn: 'I get overly immersed in my partner.', type: 'anxious' },
  { id: 11, questionKo: '거리 유지가 필요하다.', questionEn: 'I need to maintain distance.', type: 'avoidant' },
  { id: 12, questionKo: '애정 표현이 어렵지 않다.', questionEn: 'I don\'t find it difficult to express affection.', type: 'secure' }
];

export type AttachmentType = 'anxious' | 'avoidant' | 'secure' | 'fearful';

export interface AttachmentProfile {
  type: AttachmentType;
  nameKo: string;
  nameEn: string;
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

export const attachmentProfiles: Record<AttachmentType, AttachmentProfile> = {
  anxious: {
    type: 'anxious',
    nameKo: '불안형',
    nameEn: 'Anxious',
    emoji: '💓',
    summaryKo: '상대의 반응에 민감하고 관계에 대한 불안이 있을 수 있습니다.',
    summaryEn: 'You are sensitive to your partner\'s reactions and may have relationship anxiety.',
    characteristicsKo: ['상대 반응에 민감', '관계 불안', '과도한 관심 추구', '거부 두려움', '강한 친밀감 욕구'],
    characteristicsEn: ['Sensitive to partner\'s reactions', 'Relationship anxiety', 'Seeking excessive attention', 'Fear of rejection', 'Strong intimacy needs'],
    strengthsKo: ['높은 친밀감 욕구', '강한 애정', '관계 헌신'],
    strengthsEn: ['High intimacy needs', 'Strong affection', 'Relationship commitment'],
    weaknessesKo: ['과도한 의존', '불안', '질투', '자존감 문제'],
    weaknessesEn: ['Excessive dependence', 'Anxiety', 'Jealousy', 'Self-esteem issues'],
    adviceKo: '자기 자신에 대한 사랑과 자존감을 키우는 것이 건강한 관계의 기초입니다.',
    adviceEn: 'Building self-love and self-esteem is the foundation of healthy relationships.'
  },
  avoidant: {
    type: 'avoidant',
    nameKo: '회피형',
    nameEn: 'Avoidant',
    emoji: '🛡️',
    summaryKo: '친밀감을 피하고 독립성을 중시하는 성향입니다.',
    summaryEn: 'A tendency to avoid intimacy and value independence.',
    characteristicsKo: ['친밀감 회피', '독립성 중시', '감정 억제', '거리 유지', '자기 보호'],
    characteristicsEn: ['Intimacy avoidance', 'Values independence', 'Emotional suppression', 'Maintaining distance', 'Self-protection'],
    strengthsKo: ['독립성', '자기 관리', '감정 통제'],
    strengthsEn: ['Independence', 'Self-management', 'Emotional control'],
    weaknessesKo: ['친밀감 어려움', '감정 차단', '관계 유지 어려움'],
    weaknessesEn: ['Difficulty with intimacy', 'Emotional shutdown', 'Difficulty maintaining relationships'],
    adviceKo: '친밀함은 약점이 아닙니다. 조금씩 마음을 열어보세요.',
    adviceEn: 'Intimacy is not a weakness. Try opening your heart little by little.'
  },
  secure: {
    type: 'secure',
    nameKo: '안정형',
    nameEn: 'Secure',
    emoji: '💚',
    summaryKo: '관계에서 안정감을 느끼고 건강한 소통을 합니다.',
    summaryEn: 'You feel secure in relationships and communicate healthily.',
    characteristicsKo: ['관계 안정감', '건강한 소통', '균형 잡힌 친밀감', '갈등 해결 능력', '자기 가치 인식'],
    characteristicsEn: ['Relationship security', 'Healthy communication', 'Balanced intimacy', 'Conflict resolution ability', 'Self-worth recognition'],
    strengthsKo: ['안정감', '신뢰', '소통능력', '균형'],
    strengthsEn: ['Security', 'Trust', 'Communication', 'Balance'],
    weaknessesKo: ['때로 지나친 수용', '경계 설정 어려움'],
    weaknessesEn: ['Sometimes excessive acceptance', 'Difficulty setting boundaries'],
    adviceKo: '안정적인 애착 유형은 큰 강점입니다. 현재의 균형을 유지하세요.',
    adviceEn: 'A secure attachment type is a great strength. Maintain your current balance.'
  },
  fearful: {
    type: 'fearful',
    nameKo: '혼란형 (두려움 회피)',
    nameEn: 'Fearful-Avoidant',
    emoji: '😰',
    summaryKo: '친밀감을 원하면서도 두려워하는 복잡한 성향입니다.',
    summaryEn: 'A complex tendency that desires intimacy while fearing it.',
    characteristicsKo: ['친밀감 욕구와 두려움 공존', '관계 혼란', '감정 변화', '자존감 불안정', '신뢰 어려움'],
    characteristicsEn: ['Coexistence of intimacy desire and fear', 'Relationship confusion', 'Emotional changes', 'Unstable self-esteem', 'Difficulty trusting'],
    strengthsKo: ['깊은 감정', '자기 인식 시도'],
    strengthsEn: ['Deep emotions', 'Attempt at self-awareness'],
    weaknessesKo: ['관계 불안정', '혼란', '자존감 문제'],
    weaknessesEn: ['Relationship instability', 'Confusion', 'Self-esteem issues'],
    adviceKo: '전문 상담을 통해 과거 경험을 이해하고 건강한 관계 패턴을 배워보세요.',
    adviceEn: 'Through professional counseling, understand past experiences and learn healthy relationship patterns.'
  }
};

export function getAttachmentProfile(anxiousScore: number, avoidantScore: number, secureScore: number): AttachmentProfile {
  const scores = { anxious: anxiousScore, avoidant: avoidantScore, secure: secureScore };
  const maxType = Object.entries(scores).reduce((a, b) => a[1] > b[1] ? a : b)[0] as 'anxious' | 'avoidant' | 'secure';
  
  if (anxiousScore > 10 && avoidantScore > 10 && secureScore < 10) {
    return attachmentProfiles.fearful;
  }
  
  return attachmentProfiles[maxType];
}
