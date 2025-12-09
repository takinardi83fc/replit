export interface BIFProfile {
  type: string;
  emoji: string;
  nameKo: string;
  nameEn: string;
  scoreRange: string;
  summaryKo: string;
  summaryEn: string;
  descriptionKo: string;
  descriptionEn: string;
  characteristicsKo: string[];
  characteristicsEn: string[];
  strengthsKo: string[];
  strengthsEn: string[];
  challengesKo: string[];
  challengesEn: string[];
  learningStrategiesKo: string[];
  learningStrategiesEn: string[];
  dailyLifeTipsKo: string[];
  dailyLifeTipsEn: string[];
  supportResourcesKo: string[];
  supportResourcesEn: string[];
  adviceKo: string;
  adviceEn: string;
}

export const bifProfiles: Record<string, BIFProfile> = {
  A: {
    type: 'high',
    emoji: '🌟',
    nameKo: '높은 처리 능력형',
    nameEn: 'High Processing Ability Type',
    scoreRange: '20~39',
    summaryKo: '복잡한 내용도 빠르게 이해하고 스스로 문제를 해결하는 타입입니다.',
    summaryEn: 'You quickly understand complex content and solve problems independently.',
    descriptionKo: `당신은 새로운 정보를 빠르게 습득하고, 추상적인 개념도 어렵지 않게 이해합니다. 여러 정보를 동시에 처리할 수 있으며, 문제 해결 능력이 뛰어납니다. 추상 개념, 규칙 찾기, 멀티태스킹에 강하며 전반적으로 인지 처리 능력이 안정적입니다.`,
    descriptionEn: `You quickly acquire new information and understand abstract concepts with ease. You can process multiple pieces of information simultaneously and excel at problem-solving. Strong in abstract concepts, pattern finding, and multitasking with stable overall cognitive processing ability.`,
    characteristicsKo: [
      '새로운 개념 습득 속도가 빠름',
      '추상적 사고 능력이 강함',
      '멀티태스킹 능력이 뛰어남',
      '자기주도적 학습 가능',
      '문제 해결 능력이 우수함',
      '논리적 추론 능력이 발달'
    ],
    characteristicsEn: [
      'Quick to grasp new concepts',
      'Strong abstract thinking ability',
      'Excellent multitasking skills',
      'Self-directed learning capacity',
      'Excellent problem-solving skills',
      'Well-developed logical reasoning'
    ],
    strengthsKo: [
      '복잡한 정보를 빠르게 분석하고 종합함',
      '새로운 상황에 유연하게 적응함',
      '창의적인 해결책을 도출함',
      '언어적, 비언어적 정보를 잘 활용함',
      '장기 기억력이 우수함'
    ],
    strengthsEn: [
      'Quickly analyzes and synthesizes complex information',
      'Flexibly adapts to new situations',
      'Develops creative solutions',
      'Utilizes verbal and non-verbal information well',
      'Excellent long-term memory'
    ],
    challengesKo: [
      '때때로 타인의 학습 속도에 맞추기 어려울 수 있음',
      '세부사항보다 전체 그림에 집중하는 경향',
      '지나친 분석으로 결정이 늦어질 수 있음'
    ],
    challengesEn: [
      'May find it difficult to adjust to others\' learning pace',
      'Tendency to focus on big picture over details',
      'Decisions may be delayed due to over-analysis'
    ],
    learningStrategiesKo: [
      '도전적인 학습 과제를 선택하여 성장을 촉진하세요',
      '다양한 분야를 탐색하며 지식을 넓히세요',
      '타인을 가르치면서 자신의 이해를 심화하세요',
      '창의적인 프로젝트에 참여하세요'
    ],
    learningStrategiesEn: [
      'Choose challenging learning tasks to promote growth',
      'Explore various fields to broaden knowledge',
      'Deepen understanding by teaching others',
      'Participate in creative projects'
    ],
    dailyLifeTipsKo: [
      '복잡한 정보를 단순하게 설명하는 연습을 해보세요',
      '타인의 관점과 속도를 존중하는 자세를 기르세요',
      '새로운 취미나 기술을 배워 호기심을 유지하세요',
      '멘토링이나 봉사 활동에 참여해보세요'
    ],
    dailyLifeTipsEn: [
      'Practice explaining complex information simply',
      'Develop respect for others\' perspectives and pace',
      'Maintain curiosity by learning new hobbies or skills',
      'Participate in mentoring or volunteer activities'
    ],
    supportResourcesKo: [
      '고급 학습 프로그램 및 온라인 강좌',
      '전문 분야 커뮤니티 및 네트워킹',
      '리더십 개발 프로그램',
      '창의성 개발 워크샵'
    ],
    supportResourcesEn: [
      'Advanced learning programs and online courses',
      'Professional community and networking',
      'Leadership development programs',
      'Creativity development workshops'
    ],
    adviceKo: `현재의 강점을 유지하면서도 타인의 학습 속도에 맞춰주는 연습을 해보세요. 복잡한 정보를 단순하게 설명하는 능력을 개발하면 리더십 강화에 도움이 됩니다. 다양한 분야의 도전을 계속 시도해보세요.`,
    adviceEn: `Practice adjusting your pace to match others' learning speeds while maintaining your strengths. Developing the ability to simplify complex information will enhance your leadership. Continue challenging yourself in various fields.`
  },
  B: {
    type: 'average',
    emoji: '⚖️',
    nameKo: '평균적 안정형',
    nameEn: 'Average Stable Type',
    scoreRange: '40~54',
    summaryKo: '일반적인 수준의 이해력과 처리 능력을 가진 균형 잡힌 타입입니다.',
    summaryEn: 'You have balanced comprehension and processing abilities at a normal level.',
    descriptionKo: `당신의 인지 처리 능력은 정상 범위 내에 있습니다. 적절한 시간과 지원이 있으면 대부분의 학습 과제를 잘 수행할 수 있습니다. 어떤 영역은 빠르고, 어떤 영역은 조금 더 시간이 필요한 정상 범위 내 패턴입니다.`,
    descriptionEn: `Your cognitive processing ability is within the normal range. With adequate time and support, you can successfully handle most learning tasks. Some areas come naturally while others require more time, which is a typical pattern.`,
    characteristicsKo: [
      '다양한 영역에서 균형 잡힌 능력 발휘',
      '충분한 시간이 있으면 대부분 학습 가능',
      '반복 학습에 좋은 반응',
      '구체적 예시로 빠르게 이해',
      '안정적인 성과 달성',
      '점진적인 성장 패턴'
    ],
    characteristicsEn: [
      'Balanced abilities across various areas',
      'Can learn most things with sufficient time',
      'Good response to repetitive learning',
      'Quick understanding with concrete examples',
      'Achieves stable results',
      'Gradual growth pattern'
    ],
    strengthsKo: [
      '대부분의 학습 상황에 적응할 수 있음',
      '꾸준한 노력으로 성과를 이룸',
      '다양한 분야에서 균형 있게 성장함',
      '협력적인 학습 환경에서 잘 기능함',
      '실용적인 문제 해결에 강함'
    ],
    strengthsEn: [
      'Can adapt to most learning situations',
      'Achieves results through steady effort',
      'Grows in a balanced way across various fields',
      'Functions well in collaborative learning environments',
      'Strong in practical problem-solving'
    ],
    challengesKo: [
      '매우 추상적인 개념에서 추가 시간이 필요할 수 있음',
      '시간 압박 상황에서 성과가 저하될 수 있음',
      '자신의 학습 스타일을 파악하는 데 시간이 걸림'
    ],
    challengesEn: [
      'May need extra time for very abstract concepts',
      'Performance may decrease under time pressure',
      'Takes time to identify own learning style'
    ],
    learningStrategiesKo: [
      '새로운 개념은 구체적인 예시와 함께 배우세요',
      '반복 학습과 충분한 시간을 활용하세요',
      '자신의 학습 속도에 맞춰 진행하세요',
      '학습 내용을 소리 내어 읽거나 설명해보세요',
      '시각적 자료와 요약 노트를 활용하세요'
    ],
    learningStrategiesEn: [
      'Learn new concepts with concrete examples',
      'Utilize repetition and adequate time',
      'Progress at your own learning pace',
      'Read or explain learning content aloud',
      'Use visual materials and summary notes'
    ],
    dailyLifeTipsKo: [
      '일정을 미리 계획하고 충분한 준비 시간을 확보하세요',
      '복잡한 작업은 단계별로 나누어 처리하세요',
      '자신의 강점 분야를 파악하고 활용하세요',
      '규칙적인 수면과 휴식으로 컨디션을 유지하세요'
    ],
    dailyLifeTipsEn: [
      'Plan schedules in advance and secure preparation time',
      'Break complex tasks into steps',
      'Identify and utilize your strength areas',
      'Maintain condition with regular sleep and rest'
    ],
    supportResourcesKo: [
      '온라인 학습 플랫폼 및 강좌',
      '스터디 그룹 및 학습 커뮤니티',
      '시간 관리 앱 및 도구',
      '학습 멘토 또는 튜터'
    ],
    supportResourcesEn: [
      'Online learning platforms and courses',
      'Study groups and learning communities',
      'Time management apps and tools',
      'Learning mentor or tutor'
    ],
    adviceKo: `자신의 학습 속도와 스타일을 이해하고 존중하세요. 꾸준한 노력이 결과로 이어질 것입니다. 부족하다고 느끼는 영역에서는 추가적인 연습과 지원을 받는 것이 도움이 됩니다.`,
    adviceEn: `Understand and respect your own learning pace and style. Steady effort will lead to results. Additional practice and support can help in areas where you feel lacking.`
  },
  C: {
    type: 'structured',
    emoji: '📊',
    nameKo: '구조화 필요형',
    nameEn: 'Structure-Needed Type',
    scoreRange: '55~67',
    summaryKo: '새로운 개념이나 복잡한 정보에서 다소 어려움을 느낄 수 있는 타입입니다.',
    summaryEn: 'You may find new concepts and complex information somewhat challenging.',
    descriptionKo: `당신은 명확한 구조와 지원이 있으면 학습에 성공할 수 있습니다. 추상적 설명보다는 구체적인 예시와 시각적 자료가 도움이 됩니다. 그림·예시·단계별 안내가 있으면 이해가 빨라지고, 반복 학습이 큰 도움을 줍니다.`,
    descriptionEn: `You can succeed with clear structure and support. Concrete examples and visual materials help more than abstract explanations. Pictures, examples, and step-by-step guidance significantly speed up understanding, and repetition is very beneficial.`,
    characteristicsKo: [
      '명확한 단계별 설명이 필요함',
      '시각적 자료(그림, 도표)로 더 잘 이해함',
      '추상적 개념 이해에 시간이 더 걸림',
      '구체적 예시가 있으면 빠르게 습득',
      '반복 연습으로 개선됨',
      '친숙한 환경에서 더 잘 기능함'
    ],
    characteristicsEn: [
      'Need clear step-by-step explanations',
      'Better understanding with visual materials',
      'Longer time needed for abstract concepts',
      'Quick acquisition with concrete examples',
      'Improves with repetitive practice',
      'Functions better in familiar environments'
    ],
    strengthsKo: [
      '실용적이고 구체적인 작업에 능숙함',
      '일관된 환경에서 안정적인 성과를 보임',
      '반복적인 작업을 성실하게 수행함',
      '명확한 지시가 있으면 잘 따름',
      '성실함과 인내력이 뛰어남'
    ],
    strengthsEn: [
      'Skilled at practical and concrete tasks',
      'Shows stable performance in consistent environments',
      'Diligently performs repetitive tasks',
      'Follows clear instructions well',
      'Excellent diligence and patience'
    ],
    challengesKo: [
      '복잡하거나 추상적인 개념 이해에 어려움',
      '새로운 환경에 적응하는 데 시간이 필요함',
      '한 번에 여러 정보를 처리하기 어려울 수 있음',
      '시간 압박 상황에서 스트레스를 받을 수 있음'
    ],
    challengesEn: [
      'Difficulty understanding complex or abstract concepts',
      'Need time to adapt to new environments',
      'May have difficulty processing multiple information at once',
      'May feel stressed under time pressure'
    ],
    learningStrategiesKo: [
      '학습 자료는 그림·도표·영상 등 시각적 형태를 선택하세요',
      '복잡한 정보는 단계별로 천천히 배우세요',
      '충분한 반복 연습 시간을 확보하세요',
      '학습 내용을 작은 단위로 나누어 학습하세요',
      '실제 생활과 연결된 예시로 배우세요'
    ],
    learningStrategiesEn: [
      'Choose visual materials - pictures, diagrams, videos',
      'Learn complex information step-by-step slowly',
      'Ensure sufficient time for repetitive practice',
      'Break learning content into small units',
      'Learn with examples connected to real life'
    ],
    dailyLifeTipsKo: [
      '일상 루틴을 만들어 예측 가능한 환경을 유지하세요',
      '중요한 정보는 메모하고 시각적으로 정리하세요',
      '복잡한 결정은 신뢰할 수 있는 사람과 상의하세요',
      '충분한 휴식을 취하고 무리하지 마세요',
      '작은 성공을 축하하고 자신감을 키우세요'
    ],
    dailyLifeTipsEn: [
      'Create daily routines to maintain predictable environments',
      'Take notes and organize important information visually',
      'Discuss complex decisions with trusted people',
      'Take adequate rest and don\'t overdo it',
      'Celebrate small successes and build confidence'
    ],
    supportResourcesKo: [
      '학습 지원 프로그램 및 튜터링',
      '시각적 학습 도구 및 앱',
      '구조화된 학습 환경',
      '개인별 맞춤 교육 프로그램'
    ],
    supportResourcesEn: [
      'Learning support programs and tutoring',
      'Visual learning tools and apps',
      'Structured learning environments',
      'Personalized education programs'
    ],
    adviceKo: `명확한 구조와 시각적 지원이 있는 환경에서 학습하면 더 효과적입니다. 자신의 속도에 맞춰 천천히 학습하고, 충분한 반복 연습을 하세요. 필요하면 전문가의 도움을 받는 것도 좋습니다.`,
    adviceEn: `Learning in environments with clear structure and visual support is more effective. Learn slowly at your own pace with sufficient repetition. Seeking professional help when needed is also beneficial.`
  },
  D: {
    type: 'borderline',
    emoji: '🌱',
    nameKo: '경계성 지능 의심 영역',
    nameEn: 'Borderline Intelligence Range',
    scoreRange: '68~80',
    summaryKo: '추상적 사고, 문제 해결, 작업 기억 등에서 어려움을 느낄 가능성이 있는 타입입니다.',
    summaryEn: 'You may experience difficulty with abstract thinking, problem-solving, and working memory.',
    descriptionKo: `당신은 학습에서 추가적인 지원이 필요할 수 있습니다. 구조화된 설명, 반복 학습, 시각·예시 기반 학습이 매우 효과적입니다. 이것은 정식 진단이 아니라 참고용이며, 필요하면 전문가 상담을 권장합니다. 전문적인 도움과 구조화된 학습 환경이 성장에 큰 도움이 될 것입니다.`,
    descriptionEn: `You may need additional support in learning. Structured explanations, repetition, and visual/example-based learning are highly effective. This is for reference only, not a formal diagnosis. Professional consultation is recommended if needed. Professional help and structured learning environments will greatly assist your growth.`,
    characteristicsKo: [
      '새로운 개념 이해가 상대적으로 어려움',
      '추상적 사고에서 어려움이 있음',
      '한 번에 여러 정보 처리가 어려움',
      '단기 기억의 제한이 있을 수 있음',
      '문제 해결에 구조적 지원이 필요함',
      '변화에 적응하는 데 더 많은 시간이 필요함'
    ],
    characteristicsEn: [
      'New concepts are relatively difficult to understand',
      'Challenges with abstract thinking',
      'Difficulty processing multiple pieces of information at once',
      'May have limitations in short-term memory',
      'Requires structured support for problem-solving',
      'Needs more time to adapt to changes'
    ],
    strengthsKo: [
      '단순하고 구체적인 작업에서 성실함을 보임',
      '반복적인 연습을 통해 기술을 습득할 수 있음',
      '친숙한 환경에서 안정적으로 기능함',
      '따뜻한 대인관계를 맺을 수 있음',
      '적절한 지원이 있으면 성장 가능함',
      '순수하고 진실된 모습을 보여줌'
    ],
    strengthsEn: [
      'Shows diligence in simple and concrete tasks',
      'Can acquire skills through repetitive practice',
      'Functions stably in familiar environments',
      'Can form warm interpersonal relationships',
      'Can grow with appropriate support',
      'Shows pure and genuine nature'
    ],
    challengesKo: [
      '추상적인 개념 이해가 어려움',
      '복잡한 지시를 따르기 어려울 수 있음',
      '새로운 상황에서 혼란을 느낄 수 있음',
      '독립적인 문제 해결에 어려움이 있음',
      '학업이나 직장에서 추가 지원이 필요할 수 있음'
    ],
    challengesEn: [
      'Difficulty understanding abstract concepts',
      'May struggle to follow complex instructions',
      'May feel confused in new situations',
      'Has difficulty with independent problem-solving',
      'May need additional support in school or work'
    ],
    learningStrategiesKo: [
      '매우 구체적이고 명확한 지시를 받으세요',
      '시각적 자료(사진, 동영상, 도표)를 적극 활용하세요',
      '충분한 시간과 여러 번의 반복 학습을 진행하세요',
      '실제 상황에서 직접 연습하며 배우세요',
      '한 번에 한 가지씩 천천히 배우세요',
      '성공 경험을 쌓아 자신감을 키우세요'
    ],
    learningStrategiesEn: [
      'Receive very specific and clear instructions',
      'Actively use visual materials - photos, videos, diagrams',
      'Allow sufficient time and engage in multiple repetitions',
      'Learn by practicing directly in real situations',
      'Learn one thing at a time slowly',
      'Build confidence through successful experiences'
    ],
    dailyLifeTipsKo: [
      '규칙적인 일상 루틴을 유지하세요',
      '중요한 일은 메모하거나 사진으로 기록하세요',
      '복잡한 결정은 가족이나 신뢰할 수 있는 사람과 함께 하세요',
      '자신의 강점을 발견하고 활용하세요',
      '스트레스를 받을 때 휴식을 취하세요',
      '작은 목표를 세우고 달성하는 연습을 하세요'
    ],
    dailyLifeTipsEn: [
      'Maintain regular daily routines',
      'Record important things in notes or photos',
      'Make complex decisions with family or trusted people',
      'Discover and utilize your strengths',
      'Take rest when feeling stressed',
      'Practice setting and achieving small goals'
    ],
    supportResourcesKo: [
      '전문가 상담 및 공식 진단',
      '특수 교육 서비스 및 프로그램',
      '직업 재활 서비스',
      '사회복지 지원 서비스',
      '가족 상담 및 교육',
      '장애인복지관 프로그램'
    ],
    supportResourcesEn: [
      'Professional consultation and formal diagnosis',
      'Special education services and programs',
      'Vocational rehabilitation services',
      'Social welfare support services',
      'Family counseling and education',
      'Disability welfare center programs'
    ],
    adviceKo: `이 결과는 참고용이며, 정확한 평가를 위해서는 전문가 상담이 필요합니다. 적절한 지원과 환경이 주어지면 충분히 성장하고 발전할 수 있습니다. 자신의 속도에 맞춰 천천히 배우고, 작은 성공을 축하하며 자신감을 키워가세요. 가족, 교사, 전문가와 함께 맞춤형 지원 계획을 세우는 것이 도움이 됩니다.`,
    adviceEn: `This result is for reference only; professional consultation is needed for accurate assessment. With appropriate support and environment, you can grow and develop fully. Learn slowly at your own pace, celebrate small successes, and build confidence. Working with family, teachers, and professionals to create a customized support plan can be helpful.`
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
