export interface DopamineProfile {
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

export const dopamineProfiles: Record<string, DopamineProfile> = {
  'high-seeker': {
    type: 'high-seeker',
    typeCode: '#FF6B6B',
    title: '고감각 자극추구형 (High Stimulation Seeker)',
    summary: '새로운 자극과 도전을 추구하는 성향. 반복과 단조로움을 빨리 질려하며 항상 새로운 경험을 원합니다.',
    mainDescription: `당신은 새로운 자극을 갈구하는 사람입니다. 단조로운 작업이나 예측 가능한 일정은 빠르게 지루해지고, 새로운 취미나 프로젝트를 시작하면 강하게 몰입합니다. 불확실한 상황에서도 도전하고 싶은 마음이 있고, 리스크가 조금 있는 상황을 오히려 흥미롭게 느낍니다. 여러 자극이 한꺼번에 들어와도 오히려 활기차고 집중력 있게 대응합니다. 당신은 새로운 경험과 자극을 통해 동기부여되는 타입이지만, 한 가지에 오래 몰입하기 어려울 수 있습니다.`,
    relationshipPattern: `당신과의 관계는 항상 역동적이고 흥미롭습니다. 새로운 활동을 계속 제안하고, 관계를 지루하지 않게 만듭니다. 하지만 때로 너무 많은 변화를 추구해서 상대방이 피로해할 수 있습니다. 관계 초반에는 강하게 몰입하지만, 시간이 지나면서 흥미가 떨어질 수 있습니다. 당신과의 관계는 스릴 있지만, 안정성을 원하는 사람과는 충돌할 수 있습니다.`,
    strengths: [
      '새로운 기회와 경험에 빠른 적응',
      '창의성과 혁신적 사고',
      '도전 정신과 모험심',
      '다양한 경험을 통한 풍부한 통찰',
      '역동적이고 활력 있는 에너지',
      '변화 속에서의 뛰어난 문제해결'
    ],
    cautions: [
      '단조함을 참기 어려워 계획을 중단할 수 있음',
      '초반 강한 몰입 후 흥미 감소',
      '안정성이 필요한 일에 집중하기 어려움',
      '위험한 행동으로 나아갈 수 있음',
      '관계의 깊이보다 새로움을 선호할 수 있음',
      '충동적 결정으로 후회할 수 있음'
    ],
    developmentTips: `당신의 도전 정신과 창의성은 큰 자산입니다. 하지만 때로는 한 가지에 충실하는 연습을 해보세요. 새로운 자극도 중요하지만, 의미 있는 결과를 만들기 위해서는 지속성이 필요합니다. 위험한 자극을 추구하기보다, 건설적인 도전에 에너지를 집중해보세요. 변화 속에서도 기본을 지킬 때, 당신은 더욱 성공할 수 있습니다.`
  },
  'balanced': {
    type: 'balanced',
    typeCode: '#4ECDC4',
    title: '균형 조절형 (Balanced Regulator)',
    summary: '새로운 자극과 안정을 적절히 조절하는 성향. 변화도 즐기고 일관성도 유지합니다.',
    mainDescription: `당신은 자극과 안정 사이의 균형을 잘 맞춥니다. 새로운 경험을 즐기면서도 일정한 루틴의 가치를 이해하고, 지루함을 느끼지만 그것을 극단적으로 피하지는 않습니다. 강렬한 분위기에서도 집중력을 발휘하지만, 고요한 환경도 편하게 느낍니다. 당신은 새로운 프로젝트에 몰입하면서도 기존 책임을 충실히 하고, 즉각적인 보상도 좋지만 장기적 목표도 추구합니다. 당신의 균형감각이 지속 가능한 동기부여를 만듭니다.`,
    relationshipPattern: `당신과의 관계는 안정적이면서도 활기찹니다. 새로운 활동도 함께하고 조용한 시간도 편하게 보낼 수 있습니다. 상대방의 페이스에 맞춰 조절할 수 있어 많은 사람과 좋은 관계를 형성합니다. 당신은 변화와 안정을 모두 제공하므로 신뢰받는 파트너입니다. 당신과의 관계는 예측 가능하면서도 흥미로워 건강한 균형을 유지합니다.`,
    strengths: [
      '자극과 안정의 균형 있는 조절',
      '다양한 상황에 유연한 적응',
      '지속 가능한 동기부여 능력',
      '새로운 것도 기존 것도 소중히 여김',
      '안정적인 기반 위의 창의성',
      '상황에 맞는 현명한 판단'
    ],
    cautions: [
      '때로 중간에 머물러 깊이가 부족할 수 있음',
      '강한 신념이 약할 수 있음',
      '양쪽 입장을 모두 고려하느라 결정이 늦을 수 있음',
      '극적인 변화에 약할 수 있음',
      '안정을 지나치게 추구할 수 있음',
      '새로움을 놓칠 수도 있음'
    ],
    developmentTips: `당신의 균형감각은 많은 사람이 원하는 특성입니다. 하지만 때로는 깊이 있는 몰입도 필요합니다. 한 가지를 완전히 파고드는 경험을 가져보세요. 균형을 유지하되, 때로는 한쪽으로 더 기울어질 용기도 필요합니다. 당신의 유연함과 깊이를 함께 가질 때, 당신은 더욱 의미 있는 결과를 만들 수 있습니다.`
  },
  'low-stimulation': {
    type: 'low-stimulation',
    typeCode: '#95E1D3',
    title: '저자극 안정형 (Low Stimulation Stabilizer)',
    summary: '조용하고 예측 가능한 환경을 선호하는 성향. 안정감과 일관성을 추구합니다.',
    mainDescription: `당신은 고요한 환경과 일정한 루틴에서 편안함을 느낍니다. 예상 가능한 일정이 당신에게 안정감을 주고, 강렬한 자극이나 급격한 변화는 오히려 피하고 싶어집니다. 당신은 깊이 있는 한 가지 일에 집중하는 능력이 뛰어나고, 일정한 속도로 꾸준히 나아가는 것을 좋아합니다. 하지만 때로는 새로운 경험의 필요성을 느끼고, 너무 안정적인 환경이 지루하게 느껴질 수도 있습니다. 당신의 안정성은 신뢰받지만, 가끔은 변화를 두려워하는 것처럼 보일 수 있습니다.`,
    relationshipPattern: `당신과의 관계는 차분하고 신뢰할 수 있습니다. 급격한 변화를 좋아하지 않지만, 그만큼 관계를 소중하게 지킵니다. 상대방이 안정감을 원할 때 훌륭한 파트너가 됩니다. 하지만 새로운 활동을 원하는 사람과는 충돌할 수 있습니다. 당신과의 관계는 예측 가능하고 안전하지만, 때로 변화가 부족해 보일 수 있습니다.`,
    strengths: [
      '뛰어난 집중력과 일관성',
      '안정적이고 신뢰할 수 있는 태도',
      '깊이 있는 몰입 능력',
      '스트레스 상황에 강인한 대응',
      '계획적이고 체계적인 접근',
      '관계의 깊이를 소중히 하는 성향'
    ],
    cautions: [
      '변화와 새로움에 저항할 수 있음',
      '기회를 놓칠 수 있음',
      '안정을 추구하느라 성장이 정체될 수 있음',
      '지루움을 과도하게 느낄 수 있음',
      '새로운 도전을 회피할 수 있음',
      '경직된 태도로 보일 수 있음'
    ],
    developmentTips: `당신의 안정성과 집중력은 큰 강점입니다. 하지만 때로는 당신의 편안한 영역 밖으로 나가는 것도 중요합니다. 작은 변화부터 시작해 새로운 경험을 두려워하지 않아보세요. 안정감을 유지하면서도 가끔은 자신을 도전에 노출시킬 때, 당신은 더욱 성장할 수 있습니다.`
  },
  'instant-reward': {
    type: 'instant-reward',
    typeCode: '#FFB84D',
    title: '즉시보상 집중형 (Instant Reward Chaser)',
    summary: '빠른 피드백과 즉각적인 보상을 추구하는 성향. 즉시 결과가 보이는 일에 강한 동기부여를 느낍니다.',
    mainDescription: `당신은 빠른 결과와 즉각적인 보상에 반응합니다. 재미있어 보이는 일은 바로 시작하고 싶고, 작은 보상이라도 즉시 보이면 더 의욕이 생깁니다. 해야 할 일보다 즐거운 일을 먼저 하고 싶은 마음이 있으며, 빨리 결과가 나타나는 일이 더 동기부여됩니다. 당신은 기분 전환이 빨리 필요한 타입이고, 긍정적인 피드백에 빠르게 반응합니다. 하지만 장기적이고 보상이 늦는 프로젝트는 집중하기 어려울 수 있으며, 즉각적인 만족을 추구하다 중요한 일을 미룰 수 있습니다.`,
    relationshipPattern: `당신과의 관계는 재미있고 즉각적입니다. 작은 선물이나 칭찬에 강하게 반응하고, 상대방의 즉각적인 피드백을 원합니다. 하지만 장기적인 헌신을 요구하는 관계는 어려워할 수 있습니다. 당신은 관계 초반에 강하게 몰입하지만, 새로운 것이 나타나면 관심이 분산될 수 있습니다. 당신과의 관계는 활기찬 반면, 깊이 있는 신뢰 구축에 시간이 걸릴 수 있습니다.`,
    strengths: [
      '즉각적 피드백에 빠른 반응',
      '빠른 실행력과 행동력',
      '새로운 기회에 민첩한 대응',
      '긍정적 자극에 대한 높은 반응성',
      '즐거움을 찾는 능력',
      '변화에 민첩한 적응'
    ],
    cautions: [
      '장기적 목표에 집중하기 어려울 수 있음',
      '즉각적 만족을 위해 중요한 일을 미룰 수 있음',
      '보상이 없으면 동기부여가 떨어질 수 있음',
      '계획적 접근이 약할 수 있음',
      '인내심이 부족할 수 있음',
      '관계에서 깊이 있는 헌신이 어려울 수 있음'
    ],
    developmentTips: `당신의 빠른 반응성과 행동력은 큰 장점입니다. 하지만 때로는 즉각적 보상이 없는 일도 소중하다는 것을 배워보세요. 장기적 목표를 작은 단계로 나누어 중간 중간 보상을 설정하는 방법을 시도해보세요. 즉각적 만족도 좋지만, 지연된 보상도 더 큰 성취감을 줄 수 있습니다. 당신의 행동력을 인내심과 결합할 때, 당신은 더욱 의미 있는 결과를 만들 수 있습니다.`
  }
};

export function getDopamineProfile(rewardScore: number, stimulationScore: number, boredomScore: number, instantScore: number): DopamineProfile | null {
  const scores = {
    reward: rewardScore,
    stimulation: stimulationScore,
    boredom: boredomScore,
    instant: instantScore
  };

  // Type logic based on highest scores
  const sorted = Object.entries(scores).sort(([,a], [,b]) => b - a);
  const highest = sorted[0][0];
  const secondHighest = sorted[1][0];

  if (highest === 'reward' && (secondHighest === 'stimulation' || stimulationScore > instantScore)) {
    return dopamineProfiles['high-seeker'];
  } else if ((highest === 'reward' || highest === 'stimulation') && secondHighest === 'boredom') {
    return dopamineProfiles['balanced'];
  } else if (highest === 'boredom' || (boredomScore > rewardScore && boredomScore > stimulationScore)) {
    return dopamineProfiles['low-stimulation'];
  } else if (highest === 'instant') {
    return dopamineProfiles['instant-reward'];
  }

  // Default fallback
  return dopamineProfiles['balanced'];
}
