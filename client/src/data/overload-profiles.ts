export interface OverloadProfile {
  type: string;
  typeCode: string;
  title: string;
  summary: string;
  mainDescription: string;
  emotionalPattern: string;
  copingMechanism: string;
  strengths: string[];
  cautions: string[];
  developmentTips: string;
  relationshipStyleKo: string;
  relationshipStyleEn: string;
  workStyleKo: string;
  workStyleEn: string;
  stressResponseKo: string;
  stressResponseEn: string;
  developmentAreasKo: string;
  developmentAreasEn: string;
}

export const overloadProfiles: Record<string, OverloadProfile> = {
  'sensitivity': {
    type: 'sensitivity',
    typeCode: '#EC4899',
    title: '감정 민감형 (High Sensitivity)',
    summary: '작은 자극에도 빠르게 반응하며 감정의 진폭이 큰 성향. 당신은 감정을 많이 느낍니다.',
    mainDescription: `당신의 감정 세계는 매우 민감합니다. 여러 감정이 동시에 들어오면 머리가 복잡해지고, 마음을 추스르는 데 시간이 걸립니다. 갈등 상황에서 감정부담이 크게 느껴지고, 타인의 표정과 분위기를 과하게 신경 씁니다. 누군가의 톤이 조금만 달라도 마음이 휘둘리며, 감정이 너무 빠르게 높아집니다. 당신은 세상을 매우 깊이 있게 느끼고, 작은 것도 소중하게 받아들입니다. 이것이 당신을 풍요롭게 만들지만, 동시에 쉽게 흔들리게 만들기도 합니다.`,
    emotionalPattern: `당신의 감정 패턴은 반응형입니다. 외부 자극에 빠르게 반응하고, 감정의 변화가 뚜렷합니다. 당신은 감정을 많이 느끼기 때문에 깊이 있는 경험을 하지만, 그 과정에서 쉽게 지칠 수 있습니다. 당신의 민감함은 당신을 창의적이고 공감 능력이 뛰어나게 만듭니다.`,
    copingMechanism: `당신이 감정 과부하를 처리하는 방식은 적극적 표현입니다. 당신은 감정을 감추기 어렵고, 그것을 표현하려는 경향이 있습니다. 이것이 당신을 진정하게 만들지만, 때로 상대에게 부담을 줄 수 있습니다. 당신은 감정적 지지가 필요한 사람입니다.`,
    strengths: [
      '깊고 풍부한 감정 경험',
      '높은 공감 능력과 감정 이해',
      '자신의 감정에 솔직함',
      '감정적 표현력',
      '섬세한 관찰력',
      '타인의 필요를 직감적으로 이해'
    ],
    cautions: [
      '감정 과부하로 인한 피로',
      '작은 자극에도 쉽게 흔들림',
      '감정 조절이 어려울 수 있음',
      '스트레스 축적 가능성',
      '타인의 감정에 지나치게 영향받기',
      '과도한 감정 표현으로 오해받을 수 있음'
    ],
    developmentTips: `당신의 민감함은 선물입니다. 하지만 그것을 관리하는 법을 배워야 합니다. 감정이 높아질 때 잠시 멈추고 숨을 고르는 연습을 해보세요. 모든 감정에 즉각 반응할 필요는 없습니다. 당신의 감정을 표현하되, 그것이 타인을 압도하지 않도록 조절하는 능력을 키워보세요. 마음이 감당할 수 없을 때는 혼자만의 시간을 가지세요. 당신의 민감함을 수용하면서 동시에 경계를 설정할 때, 당신은 더 건강해질 수 있습니다.`,
    relationshipStyleKo: '당신은 관계에서 깊은 감정적 연결을 추구합니다. 상대의 미세한 표정 변화도 놓치지 않고, 상대방의 감정에 민감하게 반응합니다. 사랑하는 사람과 감정을 나누는 것이 당신에게 매우 중요하며, 진정성 있는 대화를 갈망합니다. 하지만 작은 갈등에도 마음이 쉽게 상할 수 있어, 관계에서 안전함을 느끼는 것이 중요합니다.',
    relationshipStyleEn: 'You seek deep emotional connections in relationships. You catch subtle changes in expressions and respond sensitively to your partner\'s emotions. Sharing feelings with loved ones is crucial to you, and you crave authentic conversations. However, small conflicts can easily hurt you, so feeling safe in relationships is important.',
    workStyleKo: '당신은 창의적이고 직관적인 업무 스타일을 가지고 있습니다. 팀 분위기에 민감하여 긍정적인 환경에서 최고의 성과를 냅니다. 감정 노동이 많은 역할에서 빛나지만, 감정적 소모가 큰 환경에서는 빠르게 지칠 수 있습니다. 혼자 일할 시간과 협업하는 시간의 균형이 필요합니다.',
    workStyleEn: 'You have a creative and intuitive work style. Sensitive to team atmosphere, you perform best in positive environments. You shine in roles requiring emotional labor but can quickly burn out in emotionally draining settings. You need balance between solo work time and collaboration.',
    stressResponseKo: '스트레스 상황에서 당신의 감정은 빠르게 증폭됩니다. 작은 문제도 크게 느껴지고, 여러 스트레스가 겹치면 압도당하는 느낌을 받습니다. 감정적 표현이 강해지거나, 반대로 모든 것에서 물러서고 싶어질 수 있습니다. 스트레스를 느끼면 신뢰하는 사람과 대화하거나 자연 속에서 시간을 보내는 것이 도움이 됩니다.',
    stressResponseEn: 'Under stress, your emotions amplify quickly. Small problems feel huge, and multiple stressors can overwhelm you. Emotional expression may intensify, or you might want to withdraw from everything. When stressed, talking to trusted people or spending time in nature helps.',
    developmentAreasKo: '감정 조절 기술을 발전시키는 것이 당신의 성장 과제입니다. 감정을 느끼되 그것에 휘둘리지 않는 법을 배우세요. 마인드풀니스나 명상이 도움이 될 수 있습니다. 또한 모든 감정적 자극에 즉각 반응하지 않고, 잠시 멈추는 연습을 해보세요.',
    developmentAreasEn: 'Developing emotional regulation skills is your growth area. Learn to feel emotions without being controlled by them. Mindfulness or meditation can help. Practice pausing instead of immediately reacting to every emotional stimulus.'
  },
  'absorber': {
    type: 'absorber',
    typeCode: '#3B82F6',
    title: '감정 흡수형 (Emotional Absorber)',
    summary: '타인의 감정을 쉽게 흡수하고 오래 가져가는 성향. 당신은 감정을 많이 나눕니다.',
    mainDescription: `당신의 감정 세계는 흡수형입니다. 누군가 힘들어하면 그 감정이 나에게까지 전달되고, 감정적으로 무거운 이야기 후에는 에너지가 소모됩니다. 감정적 충격을 받으면 며칠씩 잔상이 남고, 감정이 겹치면 혼란스러워 정리가 안 됩니다. 과부하가 오면 혼자 있는 시간이 꼭 필요합니다. 당신은 타인의 감정을 쉽게 받아들이고, 그것이 당신의 내면에 깊이 영향을 미칩니다. 당신은 감정적으로 매우 투과적인 사람입니다.`,
    emotionalPattern: `당신의 감정 패턴은 흡수와 축적입니다. 당신은 주변 사람들의 감정을 자신도 모르게 받아들이고, 그것이 축적됩니다. 당신의 감정은 당신만의 것이 아니라, 당신이 만나는 모든 사람들의 감정이 섞여 있습니다. 이것이 당신을 공감 능력이 뛰어나게 만들지만, 동시에 감정적 피로를 야기합니다.`,
    copingMechanism: `당신이 감정 과부하를 처리하는 방식은 거리두기와 회복입니다. 당신은 축적된 감정들을 비우기 위해 혼자만의 시간이 필요합니다. 당신은 타인과의 상호작용 후에 회복 시간이 필요한 내향적 특성이 있을 수 있습니다. 당신은 감정적 경계를 그어야 할 필요가 있습니다.`,
    strengths: [
      '깊은 공감 능력',
      '타인의 감정을 이해하는 능력',
      '진정한 지지와 헌신',
      '타인의 필요에 민감한 반응',
      '감정적 투명성',
      '타인의 치유에 도움이 되는 특성'
    ],
    cautions: [
      '감정 축적으로 인한 고갈',
      '타인의 문제를 자신의 것으로 만들기',
      '감정적 경계 부족',
      '자신의 감정을 무시할 수 있음',
      '감정적 침입에 취약',
      '과도한 책임감'
    ],
    developmentTips: `당신의 공감 능력은 아름답지만, 당신 자신도 돌봐야 합니다. 타인의 감정을 받아들일 때 그것이 당신의 것이 아니라는 것을 기억하세요. 감정적 경계를 설정하는 것이 이기적이 아니라는 것을 배워보세요. 혼자만의 시간을 거리두기가 아니라 필요한 회복으로 생각하세요. 타인의 감정을 도와주되, 당신이 그들의 감정을 완전히 책임질 수 없다는 것을 인정하세요. 당신이 먼저 건강할 때 당신은 더 좋은 도움을 줄 수 있습니다.`,
    relationshipStyleKo: '당신은 관계에서 깊이 있는 유대를 형성합니다. 상대방의 감정을 자연스럽게 흡수하여 그들의 기쁨과 슬픔을 함께 나눕니다. 당신은 진정한 공감자이며, 사람들은 당신 옆에서 이해받는다고 느낍니다. 하지만 상대의 감정에 너무 깊이 빠지면 자신을 잃을 수 있어, 건강한 경계가 필요합니다.',
    relationshipStyleEn: 'You form deep bonds in relationships. You naturally absorb others\' emotions, sharing their joys and sorrows. You are a true empath, and people feel understood around you. However, you can lose yourself if you dive too deep into others\' emotions, so healthy boundaries are needed.',
    workStyleKo: '당신은 팀의 정서적 온도를 읽고 조율하는 능력이 있습니다. 다른 사람들의 필요를 직감적으로 파악하고 지원합니다. 하지만 감정적으로 무거운 업무 환경에서는 빠르게 소진될 수 있습니다. 회복할 시간이 있는 업무 패턴과 감정적 경계를 설정하는 것이 중요합니다.',
    workStyleEn: 'You can read and regulate the emotional temperature of a team. You intuitively sense others\' needs and provide support. However, you can quickly burn out in emotionally heavy work environments. Work patterns with recovery time and setting emotional boundaries are essential.',
    stressResponseKo: '스트레스 상황에서 당신은 다른 사람들의 스트레스까지 함께 느낍니다. 감정적으로 고갈되면 모든 것에서 물러나고 싶어지고, 혼자만의 시간이 절실해집니다. 에너지가 바닥나면 평소보다 더 감정적이거나 반대로 무뎌질 수 있습니다. 규칙적인 혼자만의 회복 시간을 갖는 것이 필수입니다.',
    stressResponseEn: 'Under stress, you feel others\' stress along with your own. When emotionally drained, you want to withdraw from everything and desperately need alone time. When energy is depleted, you may become more emotional or numb. Regular solitary recovery time is essential.',
    developmentAreasKo: '감정적 경계를 설정하는 것이 당신의 성장 과제입니다. 타인의 감정에 공감하되, 그것이 당신의 것이 아니라는 것을 명확히 구분하세요. 도움을 주되 책임을 지지 마세요. 자기 돌봄의 시간을 우선순위에 두고, 그것이 이기적이 아니라 필수라는 것을 인식하세요.',
    developmentAreasEn: 'Setting emotional boundaries is your growth area. Empathize with others\' emotions but clearly distinguish that they are not yours. Help but don\'t take responsibility. Prioritize self-care time and recognize it\'s not selfish but essential.'
  },
  'balanced': {
    type: 'balanced',
    typeCode: '#10B981',
    title: '감정 균형형 (Balanced Processor)',
    summary: '감정을 적절히 처리하고 유지하는 성향. 당신은 감정을 잘 조절합니다.',
    mainDescription: `당신의 감정 세계는 균형잡혀 있습니다. 감정적 자극이 작을 때 가장 안정적이고, 감정이 너무 빨리 사라지기도 합니다. 당신은 감정을 경험하지만, 그것이 당신을 압도하지 않습니다. 당신은 감정의 파도를 타는 법을 알고 있으며, 당신의 감정 상태는 상대적으로 안정적입니다. 당신은 문제 해결형이고, 감정적 어려움을 마주할 때도 이성적으로 접근합니다. 당신은 감정과 이성의 좋은 균형을 유지하고 있습니다.`,
    emotionalPattern: `당신의 감정 패턴은 순환형입니다. 당신의 감정은 들어왔다 나가가는 자연스러운 흐름을 보입니다. 당신은 감정에 지배받지 않으면서도, 그것을 무시하지도 않습니다. 당신의 감정 반응은 상황에 맞게 조절되며, 당신은 감정적 안정성을 유지합니다.`,
    copingMechanism: `당신이 감정 과부하를 처리하는 방식은 균형있는 접근입니다. 당신은 감정을 인정하면서도 문제 해결에 집중합니다. 당신은 감정적 거리를 유지할 수 있으면서도, 필요할 때 감정적으로 참여할 수 있습니다. 당신은 감정적 안정성의 모델이 될 수 있습니다.`,
    strengths: [
      '감정적 안정성과 균형',
      '객관적인 판단력',
      '감정 조절 능력',
      '타인을 위한 지지와 안정감 제공',
      '상황에 맞는 감정 반응',
      '감정과 이성의 통합'
    ],
    cautions: [
      '감정을 너무 빨리 놓칠 수 있음',
      '깊이 있는 감정 경험이 부족할 수 있음',
      '타인의 강한 감정에 공감하기 어려울 수 있음',
      '감정을 무시하는 것처럼 보일 수 있음',
      '문제 해결만 추구할 수 있음'
    ],
    developmentTips: `당신의 균형감각은 소중합니다. 하지만 때로는 감정을 더 깊이 느껴보세요. 당신의 안정성이 감정적 무관심으로 변하지 않도록 주의하세요. 타인의 깊은 감정 경험을 이해하려고 노력해보세요. 당신의 균형을 유지하되, 그 과정에서 인간의 감정의 깊이도 인정하세요. 당신의 차분함은 강점이지만, 때로는 감정을 느끼는 용기도 필요합니다.`,
    relationshipStyleKo: '당신은 관계에서 안정적이고 신뢰할 수 있는 파트너입니다. 감정의 파도에 휩쓸리지 않아 상대에게 안정감을 줍니다. 갈등 상황에서도 차분하게 대응하며, 문제 해결을 지향합니다. 하지만 때로 상대가 당신에게서 더 깊은 감정적 반응을 원할 수 있으니, 의도적으로 감정을 표현하려는 노력이 필요할 수 있습니다.',
    relationshipStyleEn: 'You are a stable and reliable partner in relationships. Not swept away by emotional waves, you provide stability. You respond calmly in conflicts and are solution-oriented. However, partners may sometimes want deeper emotional responses from you, so intentional emotional expression may be needed.',
    workStyleKo: '당신은 업무에서 일관되고 안정적인 성과를 냅니다. 감정에 휘둘리지 않아 위기 상황에서도 냉철하게 판단합니다. 팀에서 중심을 잡아주는 역할을 할 수 있으며, 다양한 성격의 동료들과 잘 협력합니다. 감정 노동이 많은 역할보다 분석적이거나 체계적인 업무에서 더 빛날 수 있습니다.',
    workStyleEn: 'You deliver consistent and stable performance at work. Not swayed by emotions, you judge clearly even in crises. You can be a stabilizing force in teams and collaborate well with diverse colleagues. You may shine more in analytical or systematic roles than emotionally demanding ones.',
    stressResponseKo: '스트레스 상황에서 당신은 차분함을 유지합니다. 감정보다 문제 해결에 집중하며, 상황을 객관적으로 분석합니다. 하지만 스트레스가 축적되면 갑자기 터질 수 있으니, 작은 스트레스도 표현하고 해소하는 습관을 들이세요. 규칙적인 운동이나 취미 활동이 도움이 됩니다.',
    stressResponseEn: 'Under stress, you maintain calmness. You focus on problem-solving rather than emotions and analyze situations objectively. However, accumulated stress can suddenly explode, so develop habits of expressing and releasing small stresses. Regular exercise or hobbies help.',
    developmentAreasKo: '감정을 더 깊이 경험하고 표현하는 것이 당신의 성장 과제입니다. 당신의 균형은 강점이지만, 때로는 감정에 머무르는 것도 필요합니다. 감정적 상황에서 빠르게 해결하려 하기보다, 그 감정을 충분히 느껴보세요. 친밀한 관계에서 더 많은 감정 표현을 시도해보세요.',
    developmentAreasEn: 'Experiencing and expressing emotions more deeply is your growth area. Your balance is a strength, but sometimes staying with emotions is needed. Rather than quickly resolving emotional situations, try fully feeling those emotions. Try more emotional expression in intimate relationships.'
  },
  'blocker': {
    type: 'blocker',
    typeCode: '#6366F1',
    title: '감정 차단형 (Emotional Blocker)',
    summary: '감정을 차단하고 조절하려는 성향. 당신은 감정을 관리하려 합니다.',
    mainDescription: `당신의 감정 세계는 보호적입니다. 감정 부담이 느껴지면 갑자기 거리두기를 하고 싶어지고, 감정 선이 너무 강하면 오히려 무감각해질 때가 있습니다. 스트레스 상황에서는 감정을 잠시 꺼두고 행동합니다. 당신은 감정을 경험하지만, 그것을 직접 마주치기보다 거리를 유지하려 합니다. 당신의 차단 메커니즘은 당신을 보호하지만, 동시에 진정한 연결을 어렵게 만들 수 있습니다. 당신은 감정과 관계에 있어 독립적인 사람입니다.`,
    emotionalPattern: `당신의 감정 패턴은 보호형입니다. 당신은 감정이 너무 높아지는 것을 피하려 하고, 감정적 상황을 조절하려 합니다. 당신의 감정 반응은 제한적이고, 당신은 무감정함으로 자신을 보호합니다. 이것이 단기적으로는 효과적이지만, 장기적으로는 감정적 고립을 야기할 수 있습니다.`,
    copingMechanism: `당신이 감정 과부하를 처리하는 방식은 차단과 회피입니다. 당신은 감정적 상황에서 물러서거나, 감정 자체를 무시하려고 합니다. 당신은 감정보다 행동에 집중하고, 감정적 대화를 피하는 경향이 있습니다. 당신은 감정적 처리보다 일을 우선합니다.`,
    strengths: [
      '감정적 위기에 침착함 유지',
      '강한 정신력과 자제력',
      '실용적인 문제 해결',
      '감정에 휘둘리지 않는 독립성',
      '스트레스 상황에서의 효율성',
      '감정적 부담 최소화'
    ],
    cautions: [
      '감정 표현의 부족으로 인한 거리감',
      '깊이 있는 관계 형성 어려움',
      '감정적 욕구를 무시할 수 있음',
      '억압된 감정의 폭발 가능성',
      '타인의 감정에 둔감할 수 있음',
      '감정적 공허감'
    ],
    developmentTips: `당신의 강인함은 장점이지만, 당신의 감정도 소중합니다. 감정을 차단하기보다 그것을 인정하는 법을 배워보세요. 신뢰하는 사람들과 당신의 감정을 나누는 경험을 해보세요. 감정을 표현하는 것이 약함이 아니라는 것을 깨닫세요. 당신의 차단 메커니즘이 당신을 보호했을지 모르지만, 이제는 감정에 더 개방적이 될 때입니다. 당신이 감정을 느낄 때 당신은 더 완전해질 수 있습니다.`,
    relationshipStyleKo: '당신은 관계에서 독립적이고 자기 충족적입니다. 감정적으로 의존하기보다 각자의 공간을 중요시합니다. 갈등 상황에서 물러서는 경향이 있어, 상대가 거리감을 느낄 수 있습니다. 신뢰하는 사람에게조차 감정을 열기 어려울 수 있지만, 그 벽을 낮출 때 더 깊은 연결을 경험할 수 있습니다.',
    relationshipStyleEn: 'You are independent and self-sufficient in relationships. Rather than emotional dependence, you value personal space. You tend to withdraw in conflicts, which may make partners feel distant. Opening up emotionally is hard even with trusted people, but lowering that wall can lead to deeper connections.',
    workStyleKo: '당신은 업무에서 효율적이고 결과 지향적입니다. 감정에 휘둘리지 않아 위기 상황에서도 냉정하게 결정합니다. 개인 업무에서 높은 성과를 내지만, 팀 내 정서적 역할에는 어려움을 느낄 수 있습니다. 감정 노동이 적고 자율성이 높은 역할에서 가장 잘 맞습니다.',
    workStyleEn: 'You are efficient and results-oriented at work. Not swayed by emotions, you make calm decisions even in crises. You excel in individual work but may struggle with emotional roles in teams. You fit best in roles with low emotional labor and high autonomy.',
    stressResponseKo: '스트레스 상황에서 당신은 감정을 차단하고 행동에 집중합니다. 이것이 단기적으로는 효과적이지만, 억압된 감정이 축적될 수 있습니다. 스트레스가 쌓이면 갑자기 폭발하거나, 완전히 무뎌질 수 있습니다. 작은 감정들도 인식하고 표현하는 연습이 필요합니다.',
    stressResponseEn: 'Under stress, you block emotions and focus on action. This works short-term but suppressed emotions can accumulate. Accumulated stress may suddenly explode or lead to complete numbness. Practice recognizing and expressing even small emotions.',
    developmentAreasKo: '감정을 인정하고 표현하는 것이 당신의 성장 과제입니다. 감정을 차단하는 것이 보호 메커니즘이었을 수 있지만, 이제는 그것을 조금씩 열어도 됩니다. 신뢰하는 사람에게 작은 감정부터 나누어보세요. 감정을 표현하는 것이 약함이 아니라 용기라는 것을 배워가세요.',
    developmentAreasEn: 'Acknowledging and expressing emotions is your growth area. Blocking emotions may have been a protective mechanism, but now you can gradually open up. Start sharing small emotions with trusted people. Learn that expressing emotions is not weakness but courage.'
  }
};

export function getOverloadProfile(score: number): OverloadProfile | null {
  // Score range: 16-80 (차단형 -> 흡수형)
  if (score >= 65) {
    return overloadProfiles['absorber'];
  } else if (score >= 49) {
    return overloadProfiles['sensitivity'];
  } else if (score >= 33) {
    return overloadProfiles['balanced'];
  } else {
    return overloadProfiles['blocker'];
  }
}
