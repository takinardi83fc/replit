export interface EQProfile {
  type: string;
  typeCode: string;
  title: string;
  summary: string;
  mainDescription: string;
  relationshipPattern: string;
  strengths: string[];
  cautions: string[];
  developmentTips: string;
}

export const eqProfiles: Record<string, EQProfile> = {
  'insight': {
    type: 'insight',
    typeCode: '#8B5CF6',
    title: '감정 통찰형 (Emotional Insight)',
    summary: '자신의 감정을 깊이 있게 이해하는 성향. 내적 감정 세계가 풍부하고 자기성찰이 뛰어납니다.',
    mainDescription: `당신은 자신의 감정과 그 원인을 깊이 있게 이해합니다. 기분이 좋아지거나 나빠질 때, 그 이유가 무엇인지 진지하게 생각합니다. 감정이 크게 흔들릴 수 있지만, 그것을 통해 자신을 더 잘 알게 됩니다. 당신은 타인의 감정에도 민감하게 반응하여 때로 영향을 받을 수 있습니다. 하지만 당신의 풍부한 감정 이해는 깊이 있는 인간관계를 만들 수 있는 기초가 됩니다. 당신은 자신의 내면을 이해하는 것에 탁월하지만, 감정 조절이 발전할 여지가 있습니다.`,
    relationshipPattern: `당신과의 관계는 진정하고 감정적으로 깊습니다. 당신은 상대방의 감정 변화에 민감하게 반응하고, 깊은 대화를 통해 연결됩니다. 하지만 때로 자신의 감정에 압도되어 상대방을 지치게 할 수 있습니다. 당신은 관계에 많은 감정적 에너지를 투자하지만, 때로 그것을 어떻게 표현할지 어려워할 수 있습니다. 당신과의 관계는 의미 있지만, 감정의 폭이 커서 상대방이 흔들릴 수 있습니다.`,
    strengths: [
      '뛰어난 자기 성찰 능력',
      '감정의 깊이 있는 이해',
      '타인의 감정에 대한 민감한 반응',
      '진정한 감정 표현',
      '깊이 있는 인간관계 형성 능력',
      '창의성과 감정적 표현력'
    ],
    cautions: [
      '감정에 압도될 수 있음',
      '과도한 감정 표현으로 타인을 지치게 할 수 있음',
      '감정 조절이 약할 수 있음',
      '분석적 판단이 어려울 수 있음',
      '감정적 변동성이 클 수 있음',
      '감정에 기인한 결정으로 후회할 수 있음'
    ],
    developmentTips: `당신의 감정 통찰은 큰 자산입니다. 이제 그 감정을 어떻게 건강하게 관리할지 배워보세요. 감정을 느끼는 것도 중요하지만, 때로는 객관적으로 거리를 두는 연습도 도움이 됩니다. 자신의 감정이 타인에게 미치는 영향을 고려하고, 감정 조절 기술을 익혀보세요. 당신의 통찰을 행동으로 옮길 때, 당신은 더욱 완성된 감정지능을 가질 수 있습니다.`
  },
  'harmonizer': {
    type: 'harmonizer',
    typeCode: '#EC4899',
    title: '공감 조율형 (Empathic Harmonizer)',
    summary: '타인의 감정을 잘 이해하고 관계를 조화롭게 하는 성향. 공감과 소통이 뛰어납니다.',
    mainDescription: `당신은 타인의 감정과 필요를 자연스럽게 인식합니다. 누군가 힘들어하면 바로 알아차리고, 그들을 돕고 싶어집니다. 당신은 모임의 분위기를 읽고 그에 맞춰 행동하는 능력이 뛰어나므로, 사람들 사이에서 조화를 이끌어냅니다. 당신의 공감 능력은 진정하고, 다른 사람들은 당신과 함께할 때 편안함을 느낍니다. 당신은 갈등 상황에서도 상대방의 감정을 우선 고려하여 관계를 지킵니다. 당신의 감정지능은 주로 대인관계에서 빛을 발합니다.`,
    relationshipPattern: `당신은 관계의 중심에서 조화를 만듭니다. 모든 사람이 당신을 신뢰하고 편안해합니다. 당신은 타인의 기쁨과 슬픔에 함께하며, 필요할 때 따뜻한 위로를 제공합니다. 하지만 때로 타인의 감정에 과도하게 맞춰 자신의 필요를 무시할 수 있습니다. 당신과의 관계는 따뜻하고 안전하지만, 당신 자신이 지쳐있을 수도 있습니다.`,
    strengths: [
      '뛰어난 공감 능력',
      '타인의 감정 인식 능력',
      '관계 조화 능력',
      '자연스러운 경청과 소통',
      '따뜻하고 포용적인 태도',
      '갈등 해결 능력'
    ],
    cautions: [
      '자신의 감정을 무시할 수 있음',
      '타인을 돕다 자신이 소진될 수 있음',
      '자신의 의견 표현이 약할 수 있음',
      '결정을 미룰 수 있음',
      '경계 설정이 어려울 수 있음',
      '자신의 감정 관리가 약할 수 있음'
    ],
    developmentTips: `당신의 공감과 조화 능력은 모두를 돌보는 힘입니다. 하지만 자신을 돌보는 것도 같이 중요합니다. 타인의 감정을 배려하되, 자신의 감정도 표현하는 연습을 해보세요. 경계를 설정하고 자신의 필요를 명확히 하는 것이 관계를 더욱 건강하게 만듭니다. 당신의 자기인식을 더 발전시키면, 당신의 공감은 더욱 지속 가능해질 것입니다.`
  },
  'balancer': {
    type: 'balancer',
    typeCode: '#10B981',
    title: '분석 균형형 (Rational Balancer)',
    summary: '감정과 이성을 균형 있게 다루는 성향. 문제 해결에 있어 논리적이면서도 관계를 고려합니다.',
    mainDescription: `당신은 감정 상황에서도 차분함을 유지하려고 노력합니다. 스트레스가 오면 감정에 빠지기보다 해결책을 먼저 생각합니다. 당신은 갈등 상황에서도 감정보다 논리적 합의를 우선 생각하여 문제를 효율적으로 해결합니다. 당신은 자신의 감정을 적절히 조절하면서도 타인의 감정도 어느 정도 배려합니다. 당신의 균형 잡힌 접근은 팀이나 조직에서 신뢰받는 리더가 될 수 있는 토대가 됩니다. 당신은 감정적으로도, 이성적으로도 성숙한 접근을 합니다.`,
    relationshipPattern: `당신과의 관계는 안정적이고 예측 가능합니다. 당신은 갈등이 생겨도 침착하게 대응하고, 해결책을 제시합니다. 하지만 때로 너무 이성적이어서 감정적 교감이 부족해 보일 수 있습니다. 당신은 관계에서 문제 해결자 역할을 하지만, 때로 상대방이 당신의 감정적 지지를 간과할 수 있습니다. 당신과의 관계는 신뢰할 수 있지만, 깊은 감정적 연결이 부족할 수 있습니다.`,
    strengths: [
      '좋은 감정 조절 능력',
      '논리적 문제 해결',
      '상황 대응 능력',
      '균형 잡힌 판단',
      '안정적인 인간관계',
      '리더십과 책임감'
    ],
    cautions: [
      '감정적 교감이 부족할 수 있음',
      '타인의 감정을 무시할 수 있음',
      '너무 이성적으로 보일 수 있음',
      '자신의 감정을 억압할 수 있음',
      '깊이 있는 관계 형성이 어려울 수 있음',
      '감정적 필요를 간과할 수 있음'
    ],
    developmentTips: `당신의 논리적 균형감은 큰 강점입니다. 이제 감정적 깊이를 더해보세요. 문제 해결도 중요하지만, 때로는 상대방의 감정을 먼저 들어주는 것이 관계를 더 깊게 만듭니다. 자신의 감정도 표현해보고, 타인의 감정적 표현을 더 존중해보세요. 이성과 감정의 균형이 당신을 더욱 완성된 사람으로 만들 것입니다.`
  },
  'processor': {
    type: 'processor',
    typeCode: '#3B82F6',
    title: '감정 통제형 (Controlled Processor)',
    summary: '자신의 감정을 잘 조절하는 성향. 냉정함과 자제력이 뛰어나며 위기 상황에 강합니다.',
    mainDescription: `당신은 어떤 상황에서도 감정을 잘 조절합니다. 화가 나도 반응하기 전에 멈추고, 불편한 감정이 들어도 겉으로는 티를 내지 않습니다. 긴장되는 상황에서도 표정 관리가 잘 되고, 당신의 냉정함은 위기 상황에서 당신을 안전하게 지켜줍니다. 당신은 감정에 휘둘리지 않는 사람으로 인식됩니다. 하지만 때로 당신의 자제력이 너무 강해서 자신의 감정을 충분히 표현하지 못할 수 있습니다. 당신의 통제력은 강하지만, 감정적 개방성이 발전할 여지가 있습니다.`,
    relationshipPattern: `당신은 관계에서 안정적이고 신뢰할 수 있는 사람입니다. 어떤 상황에서도 흔들리지 않는 당신의 태도는 주변을 차분하게 만듭니다. 하지만 당신이 자신의 감정을 충분히 드러내지 않아서 상대방이 당신을 잘 이해하지 못할 수 있습니다. 당신과의 관계는 안전하지만, 때로 거리감이 느껴질 수 있습니다. 상대방은 당신이 무엇을 느끼는지 궁금해할 수 있습니다.`,
    strengths: [
      '뛰어난 감정 조절 능력',
      '위기 상황 대응 능력',
      '자제력과 냉정함',
      '표정 관리와 자기 통제',
      '안정적인 태도',
      '감정에 흔들리지 않는 신뢰성'
    ],
    cautions: [
      '감정 표현이 과도하게 억압될 수 있음',
      '타인과의 감정적 거리가 생길 수 있음',
      '자신의 감정이 축적될 수 있음',
      '감정적 필요를 무시할 수 있음',
      '깊이 있는 관계 형성이 어려울 수 있음',
      '타인의 감정적 표현을 이해하기 어려울 수 있음'
    ],
    developmentTips: `당신의 자제력과 안정성은 소중한 자산입니다. 하지만 때로는 감정을 표현하는 것을 배워보세요. 감정을 억압하기보다는 적절하게 표현하는 것이 장기적으로는 당신의 건강을 지켜줍니다. 타인과의 관계에서 조금 더 감정적으로 열려보세요. 당신의 통제력을 유지하면서도 감정을 나누는 것이 더욱 의미 있는 관계를 만들 것입니다.`
  }
};

export function getEQProfile(selfAwarenessScore: number, selfRegulationScore: number, socialAwarenessScore: number, relationshipManagementScore: number): EQProfile | null {
  const scores = {
    selfAwareness: selfAwarenessScore,
    selfRegulation: selfRegulationScore,
    socialAwareness: socialAwarenessScore,
    relationshipManagement: relationshipManagementScore
  };

  // Determine profile based on highest and second-highest scores
  const sorted = Object.entries(scores).sort(([,a], [,b]) => b - a);
  const highest = sorted[0][0];
  const secondHighest = sorted[1][0];

  // Type logic
  if (highest === 'selfAwareness') {
    return eqProfiles['insight'];
  } else if (highest === 'socialAwareness' && (secondHighest === 'relationshipManagement' || relationshipManagementScore > selfRegulationScore)) {
    return eqProfiles['harmonizer'];
  } else if (highest === 'selfRegulation' && (secondHighest === 'socialAwareness' || socialAwarenessScore > selfAwarenessScore)) {
    return eqProfiles['balancer'];
  } else if (highest === 'selfRegulation') {
    return eqProfiles['processor'];
  } else if (highest === 'relationshipManagement') {
    return eqProfiles['harmonizer'];
  }

  // Fallback
  return eqProfiles['balancer'];
}
