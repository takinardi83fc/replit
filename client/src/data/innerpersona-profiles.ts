export interface InnerPersonaProfile {
  persona: string;
  typeCode: string;
  title: string;
  summary: string;
  mainDescription: string;
  innerWorld: string;
  hiddenStrengths: string;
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

export const innerpersonaProfiles: Record<string, InnerPersonaProfile> = {
  'strategist': {
    persona: 'strategist',
    typeCode: '#6366F1',
    title: '숨은 전략가 (Inner Strategist)',
    summary: '겉으로는 차분하지만 속에서는 여러 생각을 빠르게 정리하며 계산하는 성향.',
    mainDescription: `당신의 내면에는 항상 움직이는 전략가가 있습니다. 겉으로는 조용하고 차분해 보이지만, 당신의 머릿속에서는 여러 생각이 동시에 돌아가고 있습니다. 당신은 말하지 않아도 이미 계산을 마치고 행동에 옮기는 타입입니다. 조용한 관찰을 통해 사람과 상황을 파악하는 능력이 뛰어나고, 표정보다 생각이 먼저 움직입니다. 당신의 내면 세계는 매우 풍부하고 복잡하지만, 그것을 겉으로 드러내지 않는 경향이 있습니다. 외부에서는 당신을 침착하고 신중한 사람으로 보지만, 실제로는 당신의 내면은 끊임없이 분석하고 계획하고 있습니다.`,
    innerWorld: `당신의 내면 세계는 조용한 관찰자의 공간입니다. 표면적으로는 나타나지 않지만, 당신은 주변 모든 것을 세밀하게 분석하고 있습니다. 당신의 생각은 빠르고 정확하며, 여러 가능성을 동시에 계산할 수 있습니다. 이것이 당신을 신뢰할 수 있는 사람으로 만드는 반면, 때로는 당신 자신도 이러한 내면의 활동에 지쳐있을 수 있습니다.`,
    hiddenStrengths: `당신의 가장 숨겨진 힘은 침착함 뒤에 숨겨진 지능입니다. 당신은 상황을 깊이 있게 이해하고, 그에 맞는 최선의 결정을 내릴 수 있습니다. 당신의 관찰력과 분석력은 위기 상황에서 특히 빛을 발하며, 당신은 차분하게 해결책을 찾아냅니다.`,
    strengths: [
      '뛰어난 관찰력과 분석력',
      '침착하고 신중한 판단',
      '상황을 여러 각도에서 이해하기',
      '예상 가능한 반응과 신뢰성',
      '전략적 사고와 계획 능력',
      '조용한 리더십'
    ],
    cautions: [
      '내면의 생각을 표현하지 않아 오해받을 수 있음',
      '지나친 계산으로 감정을 간과할 수 있음',
      '혼자 너무 많은 것을 담을 수 있음',
      '침묵으로 인한 거리감 생성',
      '과도한 관찰로 피로해질 수 있음',
      '즉흥성을 잃을 수 있음'
    ],
    developmentTips: `당신의 내면의 생각들을 때로는 바깥으로 내보내보세요. 당신의 관찰과 분석이 얼마나 정교한지 사람들에게 공유할 때, 더 깊은 연결이 만들어집니다. 지나친 계산에서 벗어나 때로는 감정적으로 반응하는 것도 좋습니다. 당신의 내면의 전략가는 훌륭하지만, 그것만으로 모든 것이 해결되지는 않습니다. 신뢰하는 사람들과 당신의 내면 세계를 더 많이 나누세요.`,
    relationshipStyleKo: '관계에서 관찰자 역할을 선호합니다. 상대를 깊이 이해하지만 감정 표현이 적어 오해를 받을 수 있습니다.',
    relationshipStyleEn: 'Prefers the observer role in relationships. Understands others deeply but may be misunderstood due to limited emotional expression.',
    workStyleKo: '전략적이고 체계적인 업무 스타일입니다. 문제를 빠르게 분석하지만 팀원들과의 소통에서 거리감이 느껴질 수 있습니다.',
    workStyleEn: 'Strategic and systematic work style. Quickly analyzes problems but may seem distant in team communication.',
    stressResponseKo: '스트레스 상황에서 더욱 분석적이 됩니다. 감정을 무시하지 말고 느끼는 것도 중요합니다.',
    stressResponseEn: 'Becomes more analytical under stress. It\'s important not to ignore emotions and to feel them.',
    developmentAreasKo: '내면의 생각을 더 많이 공유해보세요. 분석과 감정의 균형을 찾으면 더 깊은 연결이 가능합니다.',
    developmentAreasEn: 'Share your inner thoughts more. Finding balance between analysis and emotion enables deeper connections.'
  },
  'guardian': {
    persona: 'guardian',
    typeCode: '#EC4899',
    title: '조용한 보호자 (Silent Guardian)',
    summary: '말 없이 행동으로 중요한 것들을 지키고자 하는 성향. 내면의 보호 본능이 강합니다.',
    mainDescription: `당신의 내면에는 강한 보호자가 있습니다. 중요한 사람들을 지키기 위해 당신은 아무 말 없이 먼저 행동으로 움직입니다. 누군가 힘들어하면 자연스럽게 돕고 싶어지고, 관계가 깊어질수록 보호 본능이 강해집니다. 당신은 행동보다 마음이 먼저 반응하는 타입으로, 감정을 표현하지 않아도 상대는 당신의 배려를 느낄 수 있습니다. 당신의 헌신은 조용하지만 견고하고, 당신이 있는 곳은 안전합니다. 겉으로는 그렇게 보이지 않을 수 있지만, 당신의 내면은 항상 누군가를 보호하려는 마음으로 가득 차 있습니다.`,
    innerWorld: `당신의 내면 세계는 깊은 책임감으로 가득 차 있습니다. 당신은 주변 사람들의 안전과 행복을 마음의 깊숙한 곳에서 지키고자 합니다. 당신의 보호 본능은 말로 표현되지 않지만, 행동과 태도로 명확하게 드러납니다. 당신은 스스로를 희생하면서도 그것을 드러내지 않는 경향이 있습니다.`,
    hiddenStrengths: `당신의 가장 숨겨진 힘은 행동하는 사랑입니다. 당신은 말보다 행동으로 진정성을 보여주고, 상대방은 당신의 배려를 통해 자신이 얼마나 소중한지를 느낍니다. 당신의 조용한 헌신은 관계를 깊게 만들고, 신뢰의 기초를 만듭니다.`,
    strengths: [
      '행동으로 보여주는 진정한 배려',
      '강한 보호 본능과 책임감',
      '상대의 필요를 직감적으로 이해',
      '묵묵한 지지와 헌신',
      '신뢰할 수 있는 태도',
      '깊이 있는 관계 형성'
    ],
    cautions: [
      '자신의 감정을 무시할 수 있음',
      '헌신이 과도할 수 있음',
      '자신의 필요를 표현하기 어려울 수 있음',
      '보호 본능이 과보호로 느껴질 수 있음',
      '말로 표현하지 않아 오해받을 수 있음',
      '감정 표현의 부족'
    ],
    developmentTips: `당신의 배려와 헌신은 아름답습니다. 하지만 당신 자신도 돌봐야 한다는 것을 잊지 마세요. 당신이 힘들 때도 있으니, 그때는 도움을 청하는 것이 좋습니다. 당신의 감정도 표현해보세요. 상대방은 당신의 배려뿐 아니라 당신의 진정한 모습도 알고 싶어할 것입니다. 보호자로서의 역할도 중요하지만, 당신은 또한 보호받을 수 있다는 것을 기억하세요.`,
    relationshipStyleKo: '말없이 행동으로 상대를 지키고 돌봅니다. 깊은 신뢰를 형성하지만 자신의 감정을 표현하기 어려워합니다.',
    relationshipStyleEn: 'Protects and cares for others through actions rather than words. Forms deep trust but finds it hard to express own emotions.',
    workStyleKo: '팀원들을 조용히 지원하고 보호하는 역할을 합니다. 책임감이 강하지만 자신의 부담을 말하기 어려워합니다.',
    workStyleEn: 'Quietly supports and protects team members. Strong sense of responsibility but finds it hard to share own burdens.',
    stressResponseKo: '스트레스 상황에서도 다른 사람들을 먼저 챙깁니다. 자신의 스트레스를 인식하고 돌보는 것이 필요합니다.',
    stressResponseEn: 'Takes care of others first even under stress. Needs to recognize and care for own stress.',
    developmentAreasKo: '자신의 감정과 필요를 표현하는 연습이 필요합니다. 보호받을 자격도 있다는 것을 기억하세요.',
    developmentAreasEn: 'Practice expressing your own emotions and needs. Remember you also deserve to be protected.'
  },
  'deep-feeler': {
    persona: 'deep-feeler',
    typeCode: '#F97316',
    title: '감정의 바다 (Deep Feeler)',
    summary: '감정이 깊게 스며들어 오래 머물며, 내면에서 더 크게 움직이는 성향.',
    mainDescription: `당신의 내면은 감정의 바다입니다. 겉으로는 평온해 보이지만, 당신의 감정은 깊게 스며들어 오래 머물러 있습니다. 감정이 온몸을 가득 채우는 느낌을 자주 경험하며, 감정은 겉보다 내면에서 더 크게 움직입니다. 당신은 감정의 결이 매우 세밀하고, 작은 것도 깊이 있게 느낍니다. 당신의 감정은 강렬하고, 그것이 당신의 행동과 선택을 크게 영향을 미칩니다. 당신이 느끼는 것은 단순한 감정이 아니라 깊은 공명이며, 당신의 내면 세계는 매우 풍부한 감정의 세계입니다.`,
    innerWorld: `당신의 내면 세계는 깊은 감정의 흐름입니다. 당신은 겪는 모든 것을 깊이 있게 느끼고, 그것이 당신의 내면에 오래 남습니다. 당신의 감정은 논리로 설명하기 어려운 깊이가 있으며, 당신은 감정적 진실에 매우 민감합니다. 이것이 당신을 공감 능력이 뛰어난 사람으로 만들지만, 동시에 감정의 부침이 클 수 있습니다.`,
    hiddenStrengths: `당신의 가장 숨겨진 힘은 감정을 통한 이해입니다. 당신은 말로 설명되지 않는 것들을 감정으로 이해합니다. 당신의 깊은 감정성은 예술, 창작, 그리고 인간관계에서 특별한 가치를 만들어냅니다. 당신은 세상을 다른 사람들보다 더 깊이 느끼고, 그것이 당신을 더 성숙하게 만듭니다.`,
    strengths: [
      '깊은 감정 이해와 공감 능력',
      '진정한 감정의 표현',
      '감정적 진실에 민감',
      '창의적이고 직관적인 사고',
      '인간관계에서의 진정성',
      '타인의 감정에 대한 깊은 이해'
    ],
    cautions: [
      '감정에 휘둘릴 수 있음',
      '감정의 기복이 클 수 있음',
      '상처를 깊이 있게 받을 수 있음',
      '과도한 감정이입',
      '객관적 판단이 어려울 수 있음',
      '감정적 피로 축적'
    ],
    developmentTips: `당신의 감정의 깊이는 당신의 강점입니다. 하지만 때로는 감정에서 한 발 물러서는 연습도 필요합니다. 당신의 깊은 감정을 표현하되, 그것이 당신을 압도하지 않도록 주의하세요. 감정적 안정성을 위해 규칙적인 휴식과 명상을 시도해보세요. 당신의 감정성을 아름답게 받아들이면서도, 그것에만 의존하지 않는 균형을 찾는 것이 중요합니다.`,
    relationshipStyleKo: '감정이 깊게 스며들어 진정한 연결을 추구합니다. 공감 능력이 뛰어나지만 상처받기 쉬울 수 있습니다.',
    relationshipStyleEn: 'Seeks authentic connection with deeply absorbed emotions. High empathy but may be easily hurt.',
    workStyleKo: '창의적이고 직관적인 업무 스타일입니다. 감정이 업무에 영향을 미칠 수 있어 균형 유지가 필요합니다.',
    workStyleEn: 'Creative and intuitive work style. Emotions may affect work, requiring balance.',
    stressResponseKo: '스트레스가 감정을 증폭시킬 수 있습니다. 감정에 압도되지 않도록 건강한 거리두기가 필요합니다.',
    stressResponseEn: 'Stress may amplify emotions. Healthy distancing is needed to avoid being overwhelmed.',
    developmentAreasKo: '감정과 객관성 사이의 균형을 찾으세요. 감정을 느끼되 그것에 지배받지 않는 연습이 필요합니다.',
    developmentAreasEn: 'Find balance between emotion and objectivity. Practice feeling emotions without being controlled by them.'
  },
  'inner-flame': {
    persona: 'inner-flame',
    typeCode: '#EF4444',
    title: '내면의 불꽃 (Inner Flame)',
    summary: '특정 순간 갑자기 큰 에너지가 솟구치는 성향. 내면의 불꽃이 강렬합니다.',
    mainDescription: `당신의 내면에는 강렬한 불꽃이 있습니다. 평소에는 잠잠해 보이지만, 특정 순간 갑자기 큰 에너지가 솟구칩니다. 결정해야 할 때 내적 직감이 강하게 튀어나오고, 몰입하면 주변이 잘 안 보일 정도로 에너지가 집중됩니다. 당신을 움직이게 하는 힘이 순간적으로 강하게 튀어나올 때가 있으며, 감정이 강하면 말보다 행동으로 표현합니다. 당신의 내면 불꽃은 당신의 가장 강력한 동력이며, 당신이 정말로 원하는 것을 향해 당신을 이끕니다. 겉으로는 잠잠해 보일 수 있지만, 당신의 내면은 언제나 소수의 열정으로 불타고 있습니다.`,
    innerWorld: `당신의 내면 세계는 잠재된 에너지로 가득합니다. 당신은 보통 때는 침착해 보이지만, 순간의 영감이나 열정이 당신을 깨웁니다. 당신의 직감은 매우 강하고 정확하며, 당신은 그것을 따를 때 가장 큰 성과를 이룹니다. 당신의 내면 불꽃은 모든 것을 태워버릴 수 있는 힘을 가지고 있습니다.`,
    hiddenStrengths: `당신의 가장 숨겨진 힘은 순간적인 집중력과 강렬한 실행력입니다. 당신은 필요한 순간에 엄청난 에너지를 발휘할 수 있고, 그것으로 다른 사람들이 할 수 없는 것들을 이룹니다. 당신의 직감은 신뢰할 수 있으며, 당신의 행동력은 놀라울 정도입니다.`,
    strengths: [
      '순간적인 강렬한 집중력',
      '강한 직감과 통찰력',
      '필요한 순간의 빠른 실행력',
      '열정에 기반한 동기부여',
      '몰입을 통한 우수한 결과',
      '순간의 판단과 결단력'
    ],
    cautions: [
      '감정적 기복이 클 수 있음',
      '순간적 결정에 후회할 수 있음',
      '일관성이 부족할 수 있음',
      '주변을 무시할 수 있음',
      '과도한 에너지 소모',
      '감정적 반응으로 인한 갈등'
    ],
    developmentTips: `당신의 내면 불꽃은 강력한 자산입니다. 하지만 그것을 항상 통제하고 이해하려고 노력해보세요. 순간의 열정도 중요하지만, 일관된 노력도 필요합니다. 당신의 직감을 믿되, 때로는 그것을 냉정하게 검토하는 것도 좋습니다. 당신의 에너지를 분산시키지 않고, 정말로 중요한 것에 집중하세요. 그럴 때 당신의 불꽃은 최고의 빛을 발할 것입니다.`,
    relationshipStyleKo: '순간적으로 강렬한 에너지를 발휘하여 관계를 깊게 만듭니다. 일관성 유지가 관계 안정에 도움이 됩니다.',
    relationshipStyleEn: 'Creates deep relationships with momentary intense energy. Consistency helps relationship stability.',
    workStyleKo: '몰입할 때 뛰어난 결과를 만들어냅니다. 에너지의 기복을 관리하면 더 안정적인 성과를 낼 수 있습니다.',
    workStyleEn: 'Creates excellent results when immersed. Managing energy fluctuations enables more stable performance.',
    stressResponseKo: '스트레스가 내면의 불꽃을 더욱 타오르게 합니다. 에너지를 건강하게 방출하는 방법을 찾으세요.',
    stressResponseEn: 'Stress makes the inner flame burn more. Find healthy ways to release energy.',
    developmentAreasKo: '순간의 열정과 일관된 노력 사이의 균형을 찾으세요. 에너지를 분산시키지 않고 집중하는 것이 중요합니다.',
    developmentAreasEn: 'Find balance between momentary passion and consistent effort. Focus without dispersing energy.'
  }
};

export function getInnerPersonaProfile(strategistScore: number, guardianScore: number, feelerScore: number, flameScore: number): InnerPersonaProfile | null {
  const scores = {
    strategist: strategistScore,
    guardian: guardianScore,
    'deep-feeler': feelerScore,
    'inner-flame': flameScore
  };

  let maxPersona = 'strategist';
  let maxScore = strategistScore;

  if (guardianScore > maxScore) {
    maxPersona = 'guardian';
    maxScore = guardianScore;
  }
  if (feelerScore > maxScore) {
    maxPersona = 'deep-feeler';
    maxScore = feelerScore;
  }
  if (flameScore > maxScore) {
    maxPersona = 'inner-flame';
    maxScore = flameScore;
  }

  return innerpersonaProfiles[maxPersona] || null;
}
