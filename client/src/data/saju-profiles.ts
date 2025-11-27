export interface SajuProfile {
  type: string;
  color: string;
  title: string;
  summary: string;
  mainDescription: string;
  nature: string;
  strengths: string[];
  cautions: string[];
  developmentTips: string;
}

export const sajuProfiles: Record<string, SajuProfile> = {
  'positive': {
    type: 'positive',
    color: '#EF4444',
    title: '양(陽) - 활동적 기질',
    summary: '적극적이고 도전적인 에너지로 성장과 변화를 추구합니다.',
    mainDescription: '당신의 기질은 활동적이고 외향적입니다. 새로운 것을 시도하고 도전하는 것을 즐기며, 변화를 두려워하지 않습니다. 당신은 열정적이고 적극적이며, 주도적으로 상황을 이끌어갑니다. 당신의 에너지는 주변을 활기차게 만들고, 당신은 타인을 영감주는 능력이 있습니다.',
    nature: '활동성, 외향성, 도전정신, 열정',
    strengths: [
      '높은 행동력과 실행력',
      '새로운 시도에 용감함',
      '타인을 영감주는 에너지',
      '상황 주도 능력',
      '빠른 의사결정',
      '회복력과 적응력'
    ],
    cautions: [
      '충동적일 수 있음',
      '계획 없는 행동 위험',
      '타인의 의견 무시 가능성',
      '과도한 자신감',
      '안정성 부족',
      '조용함의 가치 간과'
    ],
    developmentTips: '당신의 적극성은 큰 자산입니다. 그러나 때로는 일시 멈추고 신중히 생각해보세요. 당신의 에너지를 계획과 함께 사용할 때 최고의 결과를 만들 수 있습니다. 타인의 조용한 목소리도 귀 기울여 들으세요. 당신의 열정이 타인을 배려하는 감정과 만날 때, 당신은 진정한 리더가 될 수 있습니다.'
  },
  'stable': {
    type: 'stable',
    color: '#3B82F6',
    title: '음(陰) - 안정적 기질',
    summary: '신중하고 안정적인 에너지로 계획과 질서를 추구합니다.',
    mainDescription: '당신의 기질은 안정적이고 신중합니다. 계획을 세우고 체계적으로 진행하는 것을 좋아하며, 변화에는 신중한 접근을 합니다. 당신은 신뢰할 수 있고 일관성 있으며, 깊이 있는 사고를 합니다. 당신의 안정성은 주변에 신뢰감을 주고, 당신은 타인에게 든든한 지지자입니다.',
    nature: '안정성, 신중성, 깊이, 질서',
    strengths: [
      '높은 신뢰성',
      '신중한 계획',
      '깊이 있는 사고',
      '일관성 있는 행동',
      '세부사항에 대한 주의',
      '장기적 관점'
    ],
    cautions: [
      '변화에 대한 저항',
      '의사결정 지연',
      '새로운 기회 놓칠 수 있음',
      '지나친 보수성',
      '행동의 둔화',
      '현상 유지 편향'
    ],
    developmentTips: '당신의 신중함은 신뢰의 바탕입니다. 하지만 때로는 변화를 수용하는 용기도 필요합니다. 당신의 계획을 완벽하게 만들려는 욕심을 내려놓고, 현재를 즐기세요. 타인의 빠른 리듬도 이해하고 함께하려는 노력을 해보세요. 당신의 안정성과 다른 사람의 활동성이 만날 때, 조화로운 결과가 나옵니다.'
  },
  'expressive': {
    type: 'expressive',
    color: '#10B981',
    title: '상승적 기질',
    summary: '표현력 풍부하고 개방적인 에너지로 소통과 관계를 추구합니다.',
    mainDescription: '당신의 기질은 개방적이고 표현력이 풍부합니다. 타인과의 상호작용을 즐기고, 감정을 자유롭게 표현합니다. 당신은 사교적이고 관계 중심적이며, 타인과의 연결을 소중히 여깁니다. 당신의 표현력은 주변을 따뜻하게 만들고, 당신은 관계의 징검다리 역할을 합니다.',
    nature: '표현성, 개방성, 관계 지향, 감정 소통',
    strengths: [
      '풍부한 감정 표현',
      '뛰어난 공감 능력',
      '관계 형성 능력',
      '개방적 사고',
      '소통 능력',
      '감정 이해도'
    ],
    cautions: [
      '과도한 감정 표현',
      '감정 변동성',
      '타인에게 과하게 영향받음',
      '경계 부족',
      '피상적 관계 가능성',
      '일관성 부족'
    ],
    developmentTips: '당신의 표현력은 관계를 풍요롭게 합니다. 하지만 때로는 침묵과 깊이도 필요합니다. 모든 감정을 표현할 필요는 없다는 것을 배워보세요. 타인의 경계도 존중하고, 자신의 감정도 정제해서 전하세요. 당신의 개방성이 신중함과 만날 때, 당신은 더 의미 있는 관계를 만들 수 있습니다.'
  },
  'cautious': {
    type: 'cautious',
    color: '#8B5CF6',
    title: '하강적 기질',
    summary: '신중하고 체계적인 에너지로 깊이와 질서를 추구합니다.',
    mainDescription: '당신의 기질은 신중하고 체계적입니다. 리스크를 최소화하고 신중한 계획을 선호합니다. 당신은 깊이 있는 사고와 세밀한 분석을 할 수 있으며, 질서 있는 환경을 만듭니다. 당신의 신중함은 실패를 줄이고, 당신은 안정적인 기초를 만드는 사람입니다.',
    nature: '신중성, 체계성, 깊이, 분석력',
    strengths: [
      '철저한 계획과 준비',
      '높은 분석 능력',
      '리스크 관리 능력',
      '질서 있는 행동',
      '세밀한 주의',
      '신뢰성'
    ],
    cautions: [
      '과도한 신중함',
      '의사결정 지연',
      '기회 상실',
      '경직된 사고',
      '행동의 부족',
      '다른 의견 거부'
    ],
    developmentTips: '당신의 신중함은 안정을 만듭니다. 하지만 완벽함을 추구하다 현재를 놓치지 마세요. 때로는 불완전한 상태에서도 행동하는 용기가 필요합니다. 당신의 분석을 실행으로 옮기는 연습을 해보세요. 타인의 빠른 행동도 배우고, 자신의 신중함과 섞어보세요. 당신이 행동할 때, 당신의 신중함은 진정한 가치를 발휘합니다.'
  }
};

export function getSajuProfile(positiveScore: number, stableScore: number, expressiveScore: number, cautiousScore: number): SajuProfile | null {
  const scores = {
    'positive': positiveScore,
    'stable': stableScore,
    'expressive': expressiveScore,
    'cautious': cautiousScore
  };

  let maxType = 'positive';
  let maxScore = positiveScore;

  Object.entries(scores).forEach(([type, score]) => {
    if (score > maxScore) {
      maxScore = score;
      maxType = type;
    }
  });

  return sajuProfiles[maxType] || null;
}
