export interface BIFProfile {
  type: string;
  typeEng: string;
  scoreRange: string;
  summaryKo: string;
  summaryEn: string;
  descriptionKo: string;
  descriptionEn: string;
  characteristicsKo: string[];
  characteristicsEn: string[];
  recommendationsKo: string[];
  recommendationsEn: string[];
}

export const bifProfiles: Record<string, BIFProfile> = {
  A: {
    type: '높은 처리 능력형',
    typeEng: 'High Processing Ability Type',
    scoreRange: '20~39점',
    summaryKo: '복잡한 내용도 빠르게 이해하고 스스로 문제를 해결하는 타입입니다. 추상 개념, 규칙 찾기, 멀티태스킹에 강하며 전반적으로 인지 처리 능력이 안정적입니다.',
    summaryEn: 'You quickly understand complex content and solve problems independently. You excel at abstract concepts, finding patterns, and multitasking with stable overall cognitive processing ability.',
    descriptionKo: '당신은 새로운 정보를 빠르게 습득하고, 추상적인 개념도 어렵지 않게 이해합니다. 여러 정보를 동시에 처리할 수 있으며, 문제 해결 능력이 뛰어납니다.',
    descriptionEn: 'You quickly acquire new information and understand abstract concepts with ease. You can process multiple pieces of information simultaneously and excel at problem-solving.',
    characteristicsKo: [
      '새로운 개념 습득 속도가 빠름',
      '추상적 사고 능력이 강함',
      '멀티태스킹 능력이 뛰어남',
      '자기주도적 학습 가능',
      '문제 해결 능력이 우수함'
    ],
    characteristicsEn: [
      'Quick to grasp new concepts',
      'Strong abstract thinking ability',
      'Excellent multitasking skills',
      'Self-directed learning capacity',
      'Excellent problem-solving skills'
    ],
    recommendationsKo: [
      '현재의 강점을 유지하면서도 타인의 학습 속도에 맞춰주는 연습을 해보세요',
      '복잡한 정보를 단순하게 설명하는 능력을 개발하면 리더십 강화에 도움이 됩니다',
      '다양한 분야의 도전을 계속 시도해보세요'
    ],
    recommendationsEn: [
      'Practice adjusting your pace to match others\' learning speeds',
      'Develop skills in simplifying complex information for better leadership',
      'Continue challenging yourself in various fields'
    ]
  },
  B: {
    type: '평균적 안정형',
    typeEng: 'Average Stable Type',
    scoreRange: '40~54점',
    summaryKo: '일반적인 수준의 이해력과 처리 능력을 가진 균형 잡힌 타입입니다. 어떤 영역은 빠르고, 어떤 영역은 조금 더 시간이 필요한 정상 범위 내 패턴입니다.',
    summaryEn: 'You have balanced comprehension and processing abilities at a normal level. Some areas come naturally while others require more time, which is a typical pattern.',
    descriptionKo: '당신의 인지 처리 능력은 정상 범위 내에 있습니다. 적절한 시간과 지원이 있으면 대부분의 학습 과제를 잘 수행할 수 있습니다.',
    descriptionEn: 'Your cognitive processing ability is within the normal range. With adequate time and support, you can successfully handle most learning tasks.',
    characteristicsKo: [
      '다양한 영역에서 균형 잡힌 능력 발휘',
      '충분한 시간이 있으면 대부분 학습 가능',
      '반복 학습에 반응 좋음',
      '구체적 예시로 빠르게 이해',
      '안정적인 성과 달성'
    ],
    characteristicsEn: [
      'Balanced abilities across various areas',
      'Can learn most things with sufficient time',
      'Good response to repetitive learning',
      'Quick understanding with concrete examples',
      'Achieves stable results'
    ],
    recommendationsKo: [
      '새로운 개념은 구체적인 예시와 함께 배우세요',
      '반복 학습과 충분한 시간을 활용하면 효과적입니다',
      '자신의 학습 속도에 맞춰 진행하는 것이 중요합니다',
      '설명을 여러 번 들을 수 있으면 이해도가 높아집니다'
    ],
    recommendationsEn: [
      'Learn new concepts with concrete examples',
      'Utilize repetition and adequate time for better results',
      'It is important to learn at your own pace',
      'Hearing explanations multiple times improves understanding'
    ]
  },
  C: {
    type: '구조화 필요형',
    typeEng: 'Structure-Needed Type',
    scoreRange: '55~67점',
    summaryKo: '새로운 개념이나 복잡한 정보에서 다소 어려움을 느낄 수 있는 타입입니다. 그림·예시·단계별 안내가 있으면 이해가 빨라지고, 반복 학습이 큰 도움을 줍니다.',
    summaryEn: 'You may find new concepts and complex information challenging. Pictures, examples, and step-by-step guidance help significantly, and repetition is very beneficial.',
    descriptionKo: '당신은 명확한 구조와 지원이 있으면 학습에 성공할 수 있습니다. 추상적 설명보다는 구체적인 예시와 시각적 자료가 도움이 됩니다.',
    descriptionEn: 'You can succeed with clear structure and support. Concrete examples and visual materials help more than abstract explanations.',
    characteristicsKo: [
      '명확한 단계별 설명이 필요함',
      '시각적 자료(그림, 도표)로 더 잘 이해함',
      '추상적 개념 이해에 시간이 더 걸림',
      '구체적 예시가 있으면 빠르게 습득',
      '반복 연습으로 개선됨'
    ],
    characteristicsEn: [
      'Need clear step-by-step explanations',
      'Better understanding with visual materials',
      'Longer time needed for abstract concepts',
      'Quick acquisition with concrete examples',
      'Improves with repetitive practice'
    ],
    recommendationsKo: [
      '학습 자료는 그림·도표·영상 등 시각적 형태를 선택하세요',
      '복잡한 정보는 단계별로 천천히 배우세요',
      '충분한 반복 연습 시간을 확보하세요',
      '전문가의 개별 지도가 효과적입니다',
      '학습 후 충분한 휴식을 취하세요'
    ],
    recommendationsEn: [
      'Choose visual materials - pictures, diagrams, videos',
      'Learn complex information step-by-step slowly',
      'Ensure sufficient time for repetitive practice',
      'Individual guidance from professionals is effective',
      'Take adequate rest after learning'
    ]
  },
  D: {
    type: '경계성 지능 의심 영역',
    typeEng: 'Borderline Intelligence Range',
    scoreRange: '68~80점',
    summaryKo: '추상적 사고, 문제 해결, 작업 기억 등에서 난이도를 느낄 가능성이 있는 타입입니다. 구조화된 설명, 반복 학습, 시각·예시 기반 학습이 매우 효과적입니다. 정식 진단이 아니라 참고용이며, 필요하면 전문가 상담을 권장합니다.',
    summaryEn: 'You may experience difficulty with abstract thinking, problem-solving, and working memory. Structured explanations, repetition, and visual/example-based learning are highly effective. This is for reference only, not a formal diagnosis. Professional consultation is recommended if needed.',
    descriptionKo: '당신은 학습에서 추가적인 지원이 필요할 수 있습니다. 전문적인 도움과 구조화된 학습 환경이 성장에 큰 도움이 될 것입니다. 필요하면 전문가와 상담하세요.',
    descriptionEn: 'You may need additional support in learning. Professional help and structured learning environments will greatly assist your growth. Consider consulting with a professional if needed.',
    characteristicsKo: [
      '새로운 개념 이해가 상대적으로 어려움',
      '추상적 사고에서 어려움이 있음',
      '한 번에 여러 정보 처리가 어려움',
      '단기 기억의 제한이 있을 수 있음',
      '문제 해결에 구조적 지원이 필요함'
    ],
    characteristicsEn: [
      'New concepts are relatively difficult to understand',
      'Challenges with abstract thinking',
      'Difficulty processing multiple pieces of information at once',
      'May have limitations in short-term memory',
      'Requires structured support for problem-solving'
    ],
    recommendationsKo: [
      '📚 전문가 상담을 통해 정식 진단을 받아보세요',
      '🎯 매우 구체적이고 명확한 지시를 받으세요',
      '📊 시각적 자료(사진, 동영상, 도표)를 적극 활용하세요',
      '⏰ 충분한 시간과 여러 번의 반복 학습을 진행하세요',
      '👥 전문 교사나 학습 도우미의 일대일 지도를 고려하세요',
      '💪 작은 성공을 쌓아가며 자신감을 키워보세요',
      '🤝 가족, 교사, 전문가와 함께 맞춤형 학습 계획을 세우세요'
    ],
    recommendationsEn: [
      '📚 Seek professional consultation for a formal diagnosis',
      '🎯 Receive very specific and clear instructions',
      '📊 Actively use visual materials - photos, videos, diagrams',
      '⏰ Allow sufficient time and engage in multiple repetitions',
      '👥 Consider one-on-one guidance from a professional educator',
      '💪 Build confidence through small successes',
      '🤝 Develop a customized learning plan with family, teachers, and professionals'
    ]
  }
};

export function getBIFProfile(score: number): BIFProfile | null {
  if (score >= 20 && score <= 39) {
    return bifProfiles.A;
  } else if (score >= 40 && score <= 54) {
    return bifProfiles.B;
  } else if (score >= 55 && score <= 67) {
    return bifProfiles.C;
  } else if (score >= 68 && score <= 80) {
    return bifProfiles.D;
  }
  return null;
}
