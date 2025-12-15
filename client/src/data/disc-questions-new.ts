export interface DISCQuestion {
  id: number;
  questionKo: string;
  questionEn: string;
  type: 'D' | 'I' | 'S' | 'C';
}

export const discQuestions: DISCQuestion[] = [
  { id: 1, questionKo: '주도적으로 행동하려 한다.', questionEn: 'I try to act dominantly.', type: 'D' },
  { id: 2, questionKo: '빠른 결정을 선호한다.', questionEn: 'I prefer quick decisions.', type: 'D' },
  { id: 3, questionKo: '사람들과 편하게 교류한다.', questionEn: 'I interact comfortably with people.', type: 'I' },
  { id: 4, questionKo: '감정 표현이 많다.', questionEn: 'I express emotions a lot.', type: 'I' },
  { id: 5, questionKo: '안정적인 환경을 원한다.', questionEn: 'I want a stable environment.', type: 'S' },
  { id: 6, questionKo: '갈등보다 평화를 원한다.', questionEn: 'I want peace over conflict.', type: 'S' },
  { id: 7, questionKo: '꼼꼼하고 정확하다.', questionEn: 'I am meticulous and accurate.', type: 'C' },
  { id: 8, questionKo: '실수를 싫어한다.', questionEn: 'I dislike mistakes.', type: 'C' },
  { id: 9, questionKo: '리더 역할이 익숙하다.', questionEn: 'I am comfortable in leadership roles.', type: 'D' },
  { id: 10, questionKo: '칭찬과 인정에 민감하다.', questionEn: 'I am sensitive to praise and recognition.', type: 'I' },
  { id: 11, questionKo: '변화보다 익숙함을 중시한다.', questionEn: 'I value familiarity over change.', type: 'S' },
  { id: 12, questionKo: '체계적인 규칙을 좋아한다.', questionEn: 'I like systematic rules.', type: 'C' },
  { id: 13, questionKo: '목표 달성 욕구가 강하다.', questionEn: 'I have a strong desire to achieve goals.', type: 'D' },
  { id: 14, questionKo: '분위기를 띄우는 편이다.', questionEn: 'I tend to liven up the atmosphere.', type: 'I' },
  { id: 15, questionKo: '안정감을 주는 사람이다.', questionEn: 'I am a person who gives stability.', type: 'S' },
  { id: 16, questionKo: '데이터를 기반으로 판단한다.', questionEn: 'I make decisions based on data.', type: 'C' }
];

export type DISCType = 'D' | 'I' | 'S' | 'C';

export interface DISCProfile {
  type: DISCType;
  nameKo: string;
  nameEn: string;
  fullNameKo: string;
  fullNameEn: string;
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

export const discProfiles: Record<DISCType, DISCProfile> = {
  D: {
    type: 'D',
    nameKo: 'D형',
    nameEn: 'D-Type',
    fullNameKo: '주도형 (Dominance)',
    fullNameEn: 'Dominance',
    color: '#ef4444',
    emoji: '🔴',
    summaryKo: '목표 지향적이고 결과 중심적인 리더형 성격입니다. 도전을 즐기고 빠른 결정을 내립니다.',
    summaryEn: 'A goal-oriented and results-focused leadership personality. Enjoys challenges and makes quick decisions.',
    characteristicsKo: ['강한 추진력', '결단력', '리더십', '경쟁심', '직접적 소통'],
    characteristicsEn: ['Strong drive', 'Decisiveness', 'Leadership', 'Competitiveness', 'Direct communication'],
    strengthsKo: ['리더십', '추진력', '결단력', '목표의식', '자신감'],
    strengthsEn: ['Leadership', 'Drive', 'Decisiveness', 'Goal-consciousness', 'Confidence'],
    weaknessesKo: ['조급함', '권위적 태도', '타인 감정 무시'],
    weaknessesEn: ['Impatience', 'Authoritarian attitude', 'Ignoring others\' emotions'],
    relationshipStyleKo: '솔직하고 직접적인 소통을 선호합니다. 관계에서도 주도권을 쥐려 하며, 강한 상대와 함께할 때 더 만족합니다. 효율적이고 목적이 분명한 관계를 원하며, 지나친 감정 표현이나 의존은 불편해할 수 있습니다.',
    relationshipStyleEn: 'You prefer honest and direct communication. You tend to take the lead in relationships and feel more satisfied with strong partners. You want efficient, purpose-driven relationships and may feel uncomfortable with excessive emotional expression or dependence.',
    workStyleKo: '결과 중심적으로 일하며, 도전적인 목표를 세우고 달성하는 것을 즐깁니다. 빠른 의사결정과 실행력이 뛰어나며, 리더 역할을 자연스럽게 맡습니다. 경쟁이 있는 환경에서 최고의 성과를 내며, 권한과 책임을 원합니다.',
    workStyleEn: 'You work in a results-oriented manner, enjoying setting and achieving challenging goals. You excel at quick decision-making and execution, naturally taking on leadership roles. You perform best in competitive environments and want authority and responsibility.',
    stressResponseKo: '스트레스 상황에서 더 공격적이거나 통제적이 될 수 있습니다. 참지 못하고 상황을 장악하려 하거나, 다른 사람에게 화를 표출할 수 있습니다. 신체 활동으로 에너지를 발산하고, 혼자 생각할 시간을 갖는 것이 도움됩니다.',
    stressResponseEn: 'Under stress, you may become more aggressive or controlling. You might try to take charge or express anger towards others. Physical activity to release energy and taking time to think alone helps.',
    developmentAreasKo: '인내심과 경청 능력을 키워보세요. 모든 상황을 통제할 필요는 없으며, 때로는 한 발 물러서서 다른 사람들의 의견을 들어보세요. 부드러운 접근이 더 좋은 결과를 가져올 때도 있습니다.',
    developmentAreasEn: 'Develop patience and listening skills. You don\'t need to control every situation, and sometimes step back and listen to others\' opinions. A gentler approach can sometimes bring better results.',
    adviceKo: '목표 달성도 중요하지만, 팀원들의 감정과 의견도 경청해보세요.',
    adviceEn: 'Goal achievement is important, but also listen to team members\' emotions and opinions.'
  },
  I: {
    type: 'I',
    nameKo: 'I형',
    nameEn: 'I-Type',
    fullNameKo: '사교형 (Influence)',
    fullNameEn: 'Influence',
    color: '#f59e0b',
    emoji: '🟡',
    summaryKo: '열정적이고 사교적인 분위기 메이커입니다. 사람들과의 교류에서 에너지를 얻습니다.',
    summaryEn: 'An enthusiastic and sociable mood maker. Gains energy from interacting with people.',
    characteristicsKo: ['사교성', '낙관성', '열정', '표현력', '동기부여'],
    characteristicsEn: ['Sociability', 'Optimism', 'Passion', 'Expressiveness', 'Motivation'],
    strengthsKo: ['사교성', '열정', '설득력', '낙관성', '창의성'],
    strengthsEn: ['Sociability', 'Passion', 'Persuasiveness', 'Optimism', 'Creativity'],
    weaknessesKo: ['산만함', '계획성 부족', '감정 기복'],
    weaknessesEn: ['Distractibility', 'Lack of planning', 'Emotional fluctuations'],
    relationshipStyleKo: '넓고 다양한 인맥을 형성합니다. 유머와 매력으로 사람들을 끌어들이며, 대화의 중심에 서는 것을 즐깁니다. 관계에서 재미와 새로움을 추구하며, 긍정적인 에너지로 주변을 밝게 만듭니다.',
    relationshipStyleEn: 'You form broad and diverse connections. You attract people with humor and charm, enjoying being the center of conversation. You seek fun and novelty in relationships, brightening your surroundings with positive energy.',
    workStyleKo: '창의적이고 역동적인 환경에서 빛을 발합니다. 사람들과 함께 일하는 것을 즐기며, 팀의 사기를 높이는 역할을 합니다. 아이디어 창출과 프레젠테이션에 강하지만, 세부 사항이나 후속 작업은 약할 수 있습니다.',
    workStyleEn: 'You shine in creative and dynamic environments. You enjoy working with people and play a role in boosting team morale. You are strong at generating ideas and presentations, but may be weak at details or follow-up work.',
    stressResponseKo: '스트레스를 받으면 더 수다스러워지거나 산만해질 수 있습니다. 문제를 회피하거나 농담으로 넘기려 할 수 있습니다. 신뢰하는 사람과 대화하거나, 사회적 활동을 통해 스트레스를 풀 수 있습니다.',
    stressResponseEn: 'Under stress, you may become more talkative or scattered. You might avoid problems or try to joke them away. Talking with trusted people or social activities can help relieve stress.',
    developmentAreasKo: '집중력과 일관성을 키워보세요. 아이디어를 끝까지 실행하는 연습이 필요합니다. 때로는 혼자 조용히 일하는 시간도 생산성에 도움이 됩니다. 약속을 지키는 것이 신뢰를 쌓는 기반이 됩니다.',
    developmentAreasEn: 'Develop focus and consistency. You need practice executing ideas to completion. Sometimes quiet alone work time also helps productivity. Keeping promises is the foundation for building trust.',
    adviceKo: '열정도 좋지만, 때로는 체계적인 계획과 집중도 필요합니다.',
    adviceEn: 'Passion is good, but sometimes systematic planning and focus are also needed.'
  },
  S: {
    type: 'S',
    nameKo: 'S형',
    nameEn: 'S-Type',
    fullNameKo: '안정형 (Steadiness)',
    fullNameEn: 'Steadiness',
    color: '#22c55e',
    emoji: '🟢',
    summaryKo: '차분하고 안정적인 조력자 성격입니다. 조화로운 관계와 일관성을 중시합니다.',
    summaryEn: 'A calm and stable helper personality. Values harmonious relationships and consistency.',
    characteristicsKo: ['안정성', '인내심', '협력성', '경청', '충성심'],
    characteristicsEn: ['Stability', 'Patience', 'Cooperation', 'Listening', 'Loyalty'],
    strengthsKo: ['안정감', '신뢰성', '협조성', '인내심', '경청'],
    strengthsEn: ['Stability', 'Reliability', 'Cooperation', 'Patience', 'Listening'],
    weaknessesKo: ['변화 거부', '자기 주장 부족', '우유부단'],
    weaknessesEn: ['Resistance to change', 'Lack of self-assertion', 'Indecisiveness'],
    relationshipStyleKo: '깊고 오래 지속되는 관계를 추구합니다. 충성스럽고 헌신적이며, 상대방을 위해 희생도 마다하지 않습니다. 갈등을 피하고 조화를 유지하려 하며, 안정적이고 예측 가능한 관계에서 편안함을 느낍니다.',
    relationshipStyleEn: 'You seek deep and lasting relationships. You are loyal and devoted, willing to sacrifice for others. You try to avoid conflict and maintain harmony, feeling comfortable in stable and predictable relationships.',
    workStyleKo: '꾸준하고 일관된 업무 스타일을 가지고 있습니다. 팀 내에서 조화를 유지하는 역할을 하며, 다른 사람들을 지원하는 것을 즐깁니다. 명확한 지시와 안정적인 환경에서 최고의 성과를 내며, 변화보다는 익숙한 방식을 선호합니다.',
    workStyleEn: 'You have a steady and consistent work style. You maintain harmony within the team and enjoy supporting others. You perform best with clear instructions and stable environments, preferring familiar methods over change.',
    stressResponseKo: '스트레스를 받으면 더 위축되거나 수동적이 될 수 있습니다. 갈등을 피하려고 자신의 감정을 억누르거나, 의견 표현을 더 꺼릴 수 있습니다. 신뢰하는 사람과 편안하게 대화하고, 충분한 휴식을 취하는 것이 도움됩니다.',
    stressResponseEn: 'Under stress, you may become more withdrawn or passive. You might suppress your feelings to avoid conflict or be more reluctant to express opinions. Having comfortable conversations with trusted people and getting enough rest helps.',
    developmentAreasKo: '자기주장과 변화 수용 능력을 키워보세요. 자신의 의견과 욕구를 표현하는 것은 건강한 관계의 일부입니다. 변화가 항상 나쁜 것은 아니며, 때로는 성장의 기회가 될 수 있습니다.',
    developmentAreasEn: 'Develop assertiveness and ability to accept change. Expressing your opinions and needs is part of healthy relationships. Change isn\'t always bad and can sometimes be an opportunity for growth.',
    adviceKo: '안정도 좋지만, 가끔은 자신의 의견을 적극적으로 표현해보세요.',
    adviceEn: 'Stability is good, but sometimes actively express your opinions.'
  },
  C: {
    type: 'C',
    nameKo: 'C형',
    nameEn: 'C-Type',
    fullNameKo: '신중형 (Conscientiousness)',
    fullNameEn: 'Conscientiousness',
    color: '#3b82f6',
    emoji: '🔵',
    summaryKo: '분석적이고 정확성을 추구하는 전문가형 성격입니다. 품질과 논리를 중시합니다.',
    summaryEn: 'An analytical and accuracy-seeking expert personality. Values quality and logic.',
    characteristicsKo: ['정확성', '분석력', '논리성', '규칙 준수', '꼼꼼함'],
    characteristicsEn: ['Accuracy', 'Analysis', 'Logic', 'Rule following', 'Meticulousness'],
    strengthsKo: ['정확성', '분석력', '꼼꼼함', '품질중시', '체계성'],
    strengthsEn: ['Accuracy', 'Analysis', 'Meticulousness', 'Quality focus', 'Systematization'],
    weaknessesKo: ['완벽주의', '비판적 태도', '결정 지연'],
    weaknessesEn: ['Perfectionism', 'Critical attitude', 'Delayed decisions'],
    relationshipStyleKo: '신중하고 신뢰할 수 있는 관계를 추구합니다. 친밀해지는 데 시간이 걸리지만, 한번 맺은 관계는 깊고 진지합니다. 논리적이고 사실에 기반한 대화를 선호하며, 감정적인 드라마는 불편해할 수 있습니다.',
    relationshipStyleEn: 'You seek careful and reliable relationships. It takes time to become close, but once formed, relationships are deep and serious. You prefer logical, fact-based conversations and may feel uncomfortable with emotional drama.',
    workStyleKo: '높은 품질 기준을 가지고 체계적으로 일합니다. 정확성과 완벽함을 추구하며, 세부 사항에 주의를 기울입니다. 분석과 계획에 뛰어나고, 규칙과 절차를 중시합니다. 조용하고 집중할 수 있는 환경에서 최고의 성과를 냅니다.',
    workStyleEn: 'You work systematically with high quality standards. You pursue accuracy and perfection, paying attention to details. You excel at analysis and planning, valuing rules and procedures. You perform best in quiet, focused environments.',
    stressResponseKo: '스트레스를 받으면 더 비판적이거나 완벽주의적이 될 수 있습니다. 결정을 더 미루거나, 과도하게 분석에 빠질 수 있습니다. 논리적으로 상황을 정리하고, 혼자만의 시간을 통해 마음을 추스리는 것이 효과적입니다.',
    stressResponseEn: 'Under stress, you may become more critical or perfectionist. You might delay decisions more or fall into excessive analysis. Logically organizing the situation and collecting yourself through alone time is effective.',
    developmentAreasKo: '유연성과 결단력을 키워보세요. 완벽하지 않아도 시작하고, 과정에서 개선해나가는 연습이 필요합니다. 다른 사람의 방식도 존중하고, 때로는 감정적인 측면도 고려해보세요.',
    developmentAreasEn: 'Develop flexibility and decisiveness. Practice starting even when not perfect and improving along the way. Respect others\' methods and sometimes consider emotional aspects too.',
    adviceKo: '완벽함을 추구하되, 때로는 빠른 결정과 실행도 중요합니다.',
    adviceEn: 'Pursue perfection, but sometimes quick decisions and execution are also important.'
  }
};

export function getDISCProfile(scores: Record<DISCType, number>): DISCProfile {
  const maxType = Object.entries(scores).reduce((a, b) => a[1] > b[1] ? a : b)[0] as DISCType;
  return discProfiles[maxType];
}
