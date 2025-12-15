export interface IntroExtroQuestion {
  id: number;
  questionKo: string;
  questionEn: string;
  type: 'I' | 'E';
}

export const introExtroQuestions: IntroExtroQuestion[] = [
  { id: 1, questionKo: '혼자 있는 시간이 필요하다.', questionEn: 'I need time alone.', type: 'I' },
  { id: 2, questionKo: '사람들과 있을 때 에너지가 난다.', questionEn: 'I gain energy when with people.', type: 'E' },
  { id: 3, questionKo: '새로운 사람을 만나는 게 즐겁다.', questionEn: 'I enjoy meeting new people.', type: 'E' },
  { id: 4, questionKo: '혼잡한 곳이 피곤하다.', questionEn: 'Crowded places tire me.', type: 'I' },
  { id: 5, questionKo: '말로 표현하는 게 편하다.', questionEn: 'I am comfortable expressing verbally.', type: 'E' },
  { id: 6, questionKo: '글로 생각을 정리한다.', questionEn: 'I organize thoughts through writing.', type: 'I' },
  { id: 7, questionKo: '즉흥적 만남이 즐겁다.', questionEn: 'I enjoy spontaneous meetings.', type: 'E' },
  { id: 8, questionKo: '깊은 대화를 좋아한다.', questionEn: 'I like deep conversations.', type: 'I' },
  { id: 9, questionKo: '그룹활동을 즐긴다.', questionEn: 'I enjoy group activities.', type: 'E' },
  { id: 10, questionKo: '사람과의 교류가 동기부여된다.', questionEn: 'Interaction with people motivates me.', type: 'E' },
  { id: 11, questionKo: '감정 회복 시간이 필요하다.', questionEn: 'I need time for emotional recovery.', type: 'I' },
  { id: 12, questionKo: '주도적으로 나서기보다 관찰한다.', questionEn: 'I observe rather than take the lead.', type: 'I' }
];

export type IntroExtroType = 'introvert' | 'extrovert' | 'ambivert';

export interface IntroExtroProfile {
  type: IntroExtroType;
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

export const introExtroProfiles: Record<IntroExtroType, IntroExtroProfile> = {
  introvert: {
    type: 'introvert',
    nameKo: '내향형',
    nameEn: 'Introvert',
    emoji: '🌙',
    summaryKo: '혼자만의 시간에서 에너지를 충전하는 내향적 성향입니다. 깊은 사고와 관찰을 즐깁니다.',
    summaryEn: 'An introverted tendency that recharges energy in alone time. Enjoys deep thinking and observation.',
    characteristicsKo: ['혼자만의 시간 필요', '깊은 사고', '관찰력', '경청', '신중한 행동'],
    characteristicsEn: ['Need for alone time', 'Deep thinking', 'Observation', 'Listening', 'Careful action'],
    strengthsKo: ['집중력', '통찰력', '독립성', '깊이', '신중함'],
    strengthsEn: ['Focus', 'Insight', 'Independence', 'Depth', 'Carefulness'],
    weaknessesKo: ['사회적 소통 어려움', '자기 표현 부족', '고립 경향'],
    weaknessesEn: ['Difficulty in social communication', 'Lack of self-expression', 'Tendency to isolate'],
    relationshipStyleKo: '소수의 깊은 관계를 선호합니다. 표면적인 만남보다 의미 있는 대화를 즐기며, 신뢰가 쌓이면 마음을 열어 진정한 자신을 보여줍니다. 혼자만의 시간이 필요하며, 이를 이해해주는 관계에서 편안함을 느낍니다.',
    relationshipStyleEn: 'You prefer a few deep relationships. You enjoy meaningful conversations over superficial meetings, and once trust is built, you open up to show your true self. You need alone time and feel comfortable in relationships that understand this.',
    workStyleKo: '집중이 필요한 작업에서 뛰어난 성과를 냅니다. 혼자 일하거나 소규모 팀에서 편안함을 느끼며, 깊이 있는 분석과 창의적 작업에 강점이 있습니다. 조용한 환경에서 최고의 집중력을 발휘하며, 신중하게 결정을 내립니다.',
    workStyleEn: 'You excel in tasks requiring concentration. You feel comfortable working alone or in small teams, with strengths in in-depth analysis and creative work. You display your best focus in quiet environments and make careful decisions.',
    stressResponseKo: '스트레스를 받으면 더 내면으로 움츠러들 수 있습니다. 혼자만의 시간을 통해 에너지를 회복하고, 과도한 사회적 자극을 피하려 합니다. 조용한 환경에서 휴식을 취하고, 자신만의 취미 활동이 스트레스 해소에 효과적입니다.',
    stressResponseEn: 'Under stress, you may retreat further inward. You recover energy through alone time and try to avoid excessive social stimulation. Resting in quiet environments and personal hobbies are effective for stress relief.',
    developmentAreasKo: '사회적 기술과 자기 표현 능력을 키워보세요. 완전히 외향적이 될 필요는 없지만, 필요할 때 자신의 생각과 감정을 표현하는 연습이 도움됩니다. 적절한 네트워킹은 개인적, 직업적 성장에 중요합니다.',
    developmentAreasEn: 'Develop social skills and self-expression. You don\'t need to become completely extroverted, but practicing expressing your thoughts and feelings when needed helps. Appropriate networking is important for personal and professional growth.',
    adviceKo: '혼자만의 시간도 좋지만, 때로는 사람들과의 교류가 새로운 에너지가 됩니다.',
    adviceEn: 'Alone time is good, but sometimes interaction with people becomes new energy.'
  },
  extrovert: {
    type: 'extrovert',
    nameKo: '외향형',
    nameEn: 'Extrovert',
    emoji: '☀️',
    summaryKo: '사람들과의 교류에서 에너지를 얻는 외향적 성향입니다. 활발한 소통을 즐깁니다.',
    summaryEn: 'An extroverted tendency that gains energy from interaction with people. Enjoys active communication.',
    characteristicsKo: ['사교적', '활발한 소통', '적극적 참여', '즉흥성', '에너지 넘침'],
    characteristicsEn: ['Sociable', 'Active communication', 'Active participation', 'Spontaneity', 'Energetic'],
    strengthsKo: ['사교성', '표현력', '적응력', '네트워킹', '활력'],
    strengthsEn: ['Sociability', 'Expressiveness', 'Adaptability', 'Networking', 'Vitality'],
    weaknessesKo: ['깊이 부족', '혼자 있기 어려움', '충동적 행동'],
    weaknessesEn: ['Lack of depth', 'Difficulty being alone', 'Impulsive behavior'],
    relationshipStyleKo: '넓고 활발한 인맥을 형성합니다. 새로운 사람을 만나는 것을 즐기며, 대화와 사회적 활동에서 에너지를 얻습니다. 함께하는 시간을 중요시하며, 외로움을 잘 견디지 못합니다. 열린 마음으로 다양한 관계를 맺습니다.',
    relationshipStyleEn: 'You form broad and active connections. You enjoy meeting new people and gain energy from conversations and social activities. You value time together and don\'t tolerate loneliness well. You form various relationships with an open mind.',
    workStyleKo: '협업과 소통이 많은 환경에서 최고의 성과를 냅니다. 팀 작업을 즐기고, 브레인스토밍과 회의에서 활발하게 참여합니다. 네트워킹과 관계 구축에 강점이 있으며, 사람들을 동기부여하고 이끄는 역할에 적합합니다.',
    workStyleEn: 'You perform best in environments with lots of collaboration and communication. You enjoy teamwork and actively participate in brainstorming and meetings. You have strengths in networking and relationship building, suited for motivating and leading people.',
    stressResponseKo: '스트레스를 받으면 더 많은 사회적 자극을 찾을 수 있습니다. 사람들과 대화하거나 활동을 통해 스트레스를 풀려 합니다. 혼자 있으면 오히려 불안해질 수 있으며, 친구들과의 모임이나 활동적인 취미가 도움됩니다.',
    stressResponseEn: 'Under stress, you may seek more social stimulation. You try to relieve stress through conversations with people or activities. Being alone may actually make you more anxious, and gatherings with friends or active hobbies help.',
    developmentAreasKo: '혼자 있는 시간을 견디는 연습을 해보세요. 깊은 성찰과 자기 이해는 내면의 시간에서 옵니다. 말하기 전에 생각하는 습관과 경청 능력을 키우면 더 깊은 관계를 맺을 수 있습니다.',
    developmentAreasEn: 'Practice tolerating alone time. Deep reflection and self-understanding come from inner time. Developing habits of thinking before speaking and listening skills can help you form deeper relationships.',
    adviceKo: '사람들과의 교류도 좋지만, 가끔은 혼자만의 시간도 중요합니다.',
    adviceEn: 'Interaction with people is good, but sometimes alone time is also important.'
  },
  ambivert: {
    type: 'ambivert',
    nameKo: '양향형 (Ambivert)',
    nameEn: 'Ambivert',
    emoji: '🌗',
    summaryKo: '내향과 외향 사이의 균형 잡힌 성향입니다. 상황에 따라 유연하게 적응합니다.',
    summaryEn: 'A balanced tendency between introversion and extroversion. Adapts flexibly according to situations.',
    characteristicsKo: ['상황 적응력', '균형 잡힌 소통', '유연성', '다양한 에너지원', '조화로움'],
    characteristicsEn: ['Situational adaptability', 'Balanced communication', 'Flexibility', 'Various energy sources', 'Harmony'],
    strengthsKo: ['유연성', '균형감', '적응력', '다재다능', '공감력'],
    strengthsEn: ['Flexibility', 'Balance', 'Adaptability', 'Versatility', 'Empathy'],
    weaknessesKo: ['정체성 혼란', '일관성 부족', '양쪽 극단 이해 어려움'],
    weaknessesEn: ['Identity confusion', 'Lack of consistency', 'Difficulty understanding both extremes'],
    relationshipStyleKo: '상황에 따라 유연하게 관계를 맺습니다. 넓은 인맥과 깊은 관계 모두 가질 수 있으며, 사회적 상황과 혼자만의 시간 사이에서 균형을 잘 잡습니다. 다양한 유형의 사람들과 편안하게 소통할 수 있는 장점이 있습니다.',
    relationshipStyleEn: 'You form relationships flexibly according to situations. You can have both broad connections and deep relationships, balancing well between social situations and alone time. You have the advantage of communicating comfortably with various types of people.',
    workStyleKo: '다양한 업무 환경에 잘 적응합니다. 팀 작업과 개인 작업 모두 편안하게 수행하며, 상황에 따라 리더 역할과 지원 역할을 유연하게 전환할 수 있습니다. 협업이 필요할 때와 집중이 필요할 때를 구분하여 대응합니다.',
    workStyleEn: 'You adapt well to various work environments. You perform both teamwork and individual work comfortably, flexibly switching between leader and support roles according to situations. You distinguish and respond to when collaboration is needed versus when focus is needed.',
    stressResponseKo: '스트레스 상황에서 때로는 혼자만의 시간이, 때로는 사람들과의 교류가 필요합니다. 자신의 현재 에너지 상태를 파악하고 그에 맞는 방식으로 스트레스를 관리합니다. 균형이 깨질 때 불편함을 느낄 수 있습니다.',
    stressResponseEn: 'Under stress, sometimes alone time is needed, sometimes interaction with people. You identify your current energy state and manage stress in appropriate ways. You may feel uncomfortable when balance is disrupted.',
    developmentAreasKo: '자신만의 중심을 확립하세요. 유연성은 강점이지만, 때로는 일관된 정체성과 가치관을 갖는 것도 중요합니다. 상황에 따라 변하는 것과 자신의 핵심 가치를 지키는 것 사이의 균형을 찾아보세요.',
    developmentAreasEn: 'Establish your own center. Flexibility is a strength, but sometimes having consistent identity and values is also important. Find a balance between adapting to situations and maintaining your core values.',
    adviceKo: '균형은 큰 강점입니다. 상황에 맞게 유연하게 대응하되 자신만의 중심을 유지하세요.',
    adviceEn: 'Balance is a great strength. Respond flexibly to situations while maintaining your own center.'
  }
};

export function getIntroExtroProfile(iScore: number, eScore: number): IntroExtroProfile {
  const diff = Math.abs(iScore - eScore);
  if (diff <= 4) return introExtroProfiles.ambivert;
  if (iScore > eScore) return introExtroProfiles.introvert;
  return introExtroProfiles.extrovert;
}
