export interface PsychopathyProfile {
  type: string;
  title: string;
  summary: string;
  decisionStyle: string;
  advantages: string[];
  disadvantages: string[];
  workLifeWarnings: string;
  healthyEnergyUse: string;
}

export const psychopathyProfiles: Record<string, PsychopathyProfile> = {
  'stable-cautious': {
    type: 'stable-cautious',
    title: '안정·신중형',
    summary: '충동성이 낮고 신중한 결정을 내리는 성향입니다. 장기적 계획을 선호하고 위험을 신중하게 평가합니다.',
    decisionStyle: `당신은 결정을 내릴 때 신중함을 최우선으로 합니다. 충동적으로 행동하지 않으며, 모든 가능성을 검토한 후 결정합니다. 계획을 세우는 것을 좋아하고, 그 계획을 차근차근 실행합니다. 위험한 상황에서도 침착함을 유지하며, 불안정한 변화보다는 안정적인 현황을 선호합니다. 지루함을 잘 견디고, 장시간 집중하는 것이 가능합니다.`,
    advantages: [
      '신중한 판단과 낮은 실수율',
      '장기 계획 능력',
      '안정적인 의사결정',
      '위험 관리 능력',
      '인내심과 지구력',
      '신뢰성과 책임감'
    ],
    disadvantages: [
      '기회를 놓칠 수 있음',
      '변화에 대한 적응이 느릴 수 있음',
      '새로운 도전을 회피할 수 있음',
      '일상이 지루하게 느껴질 수 있음',
      '다른 사람의 충동성을 이해하기 어려움',
      '과도한 신중함이 행동을 지연시킬 수 있음'
    ],
    workLifeWarnings: `직장과 관계에서 당신의 신중함은 큰 장점이지만, 때로는 결정이 필요합니다. 모든 정보를 수집할 수 없다는 점을 받아들이고, 불완전한 정보로도 움직일 수 있는 유연함을 키우세요. 동료나 친구들의 충동성을 판단하지 말고, 각자의 스타일을 존중하세요.`,
    healthyEnergyUse: `당신의 에너지를 활용하는 최선의 방법은 신중함이 필요한 일에 집중하는 것입니다. 위험 관리, 전략 수립, 장기 프로젝트 관리 같은 역할에서 빛납니다. 개인 시간에는 계획적인 활동(독서, 학습, 취미)을 통해 성취감을 얻으세요. 신뢰할 수 있는 사람이라는 평판을 유지하면서, 가끔은 계획을 무시하고 즉흥적으로 행동해보는 경험도 의미 있을 것입니다.`
  },
  'balanced-adaptable': {
    type: 'balanced-adaptable',
    title: '균형형',
    summary: '계획성과 유연성의 균형을 맞추는 성향입니다. 필요에 따라 신중하기도, 과감하기도 합니다.',
    decisionStyle: `당신은 상황에 따라 신중함과 과감함을 구분해서 발휘합니다. 중요한 결정은 신중하게 하지만, 작은 결정은 빠르게 내립니다. 계획을 세우되 변수에 대응할 유연함도 있습니다. 일상의 지루함을 느끼면서도 그것을 견딜 수 있으며, 새로운 자극이 있을 때 반응합니다. 위험과 안정의 균형을 자연스럽게 맞춥니다.`,
    advantages: [
      '상황 맞춤형 의사결정',
      '계획성과 유연성의 조화',
      '새로운 도전 능력',
      '변화에 대한 빠른 적응',
      '다양한 사람과의 관계 형성',
      '효율적인 에너지 사용'
    ],
    disadvantages: [
      '때로 일관성이 부족해 보일 수 있음',
      '어느 쪽에도 깊이를 추구하지 않을 수 있음',
      '의지 부족으로 오인받을 수 있음',
      '충동과 신중 사이에서 갈등할 수 있음',
      '과도한 적응력으로 정체성이 흔들릴 수 있음'
    ],
    workLifeWarnings: `직장과 관계에서 당신의 균형감각을 유지하되, 중요한 가치관은 흔들리지 않도록 하세요. 상황에 따라 행동은 바뀌어도, 기본 원칙은 일관되어야 합니다. 계획과 유연함의 균형을 의도적으로 관리하면, 더욱 효과적일 것입니다.`,
    healthyEnergyUse: `당신의 에너지는 다양한 프로젝트에 분산될 수 있습니다. 1~2개의 핵심 목표에 집중하면서, 나머지는 유연하게 대응하는 방식을 추천합니다. 새로운 경험을 하되 과도하지 않게, 계획을 세우되 완벽하지 않게 하는 것이 당신을 안정적으로 만듭니다. 신중한 사람과 충동적인 사람 사이에서 중재자 역할을 하는 것도 당신의 강점입니다.`
  },
  'impulsive-risk-seeking': {
    type: 'impulsive-risk-seeking',
    title: '충동형·강한 스릴 추구형',
    summary: '충동성이 높고 위험이나 자극을 적극적으로 추구하는 성향입니다. 새로운 경험과 변화를 좋아합니다.',
    decisionStyle: `당신은 생각보다 행동을 먼저 합니다. 즉흥적으로 결정하고, 나중에 그 결과를 처리합니다. 계획보다는 순간의 흥미로움이 당신을 움직입니다. 위험한 상황에서도 자극을 느끼며, 지루함을 견디기 어렵습니다. 새로운 것을 시도하는 것을 두려워하지 않으며, 규칙이나 규범보다 개인의 자유를 중시합니다.`,
    advantages: [
      '빠른 의사결정과 실행력',
      '새로운 기회에 민첩한 대응',
      '창의적이고 혁신적인 아이디어',
      '모험적인 도전정신',
      '흥미로운 경험 추구',
      '순간의 즐거움 최대화'
    ],
    disadvantages: [
      '예측 불가능한 결과 야기',
      '장기 계획 실패',
      '불필요한 위험 감수',
      '충동 구매나 소비 문제',
      '타인에게 피해 줄 수 있음',
      '안정성 부족으로 인한 스트레스',
      '후회와 자책 반복'
    ],
    workLifeWarnings: `직장에서 당신의 빠른 실행력은 도움이 되지만, 무분별한 위험 감수는 피해야 합니다. 중요한 결정 전에 누군가에게 조언을 구하는 습관을 들이세요. 개인 관계에서는 충동적 행동이 상대방을 상처 입힐 수 있음을 인식하고, 의사결정 전에 한 번 더 생각하는 습관이 필요합니다.`,
    healthyEnergyUse: `당신의 높은 에너지를 건설적으로 쓰세요. 위험한 자극을 피할 수 없다면, 안전한 형태로 경험하세요 (익스트림 스포츠, 새로운 프로젝트, 여행). 충동을 완전히 억제하기보다는, 큰 결정에는 잠시 멈추는 시간을 갖고, 작은 것들은 즉흥적으로 즐기세요. 신중한 친구와 어울려 다니는 것도 도움이 될 것입니다. 스릴을 구하되, 타인과 자신의 안전을 고려하는 현명함을 기르세요.`
  }
};

export function getPsychopathyProfile(impulsivityScore: number, riskSeekingScore: number): PsychopathyProfile | null {
  const maxScore = 40;
  const impulsivityPercent = (impulsivityScore / maxScore) * 100;
  const riskSeekingPercent = (riskSeekingScore / maxScore) * 100;

  if (impulsivityPercent <= 35 && riskSeekingPercent <= 35) {
    return psychopathyProfiles['stable-cautious'];
  } else if (impulsivityPercent >= 60 || riskSeekingPercent >= 60) {
    return psychopathyProfiles['impulsive-risk-seeking'];
  } else {
    return psychopathyProfiles['balanced-adaptable'];
  }
}
