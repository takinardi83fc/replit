export interface FiveElementsProfile {
  element: string;
  color: string;
  title: string;
  description: string;
  characteristics: string;
  strengths: string[];
  cautions: string[];
  balanceTips: string;
}

export const fiveElementsProfiles: Record<string, FiveElementsProfile> = {
  'wood': {
    element: '목(木)',
    color: '#2D5016',
    title: '목의 에너지',
    description: '성장과 발전을 추구하는 에너지로 새로운 시작과 리더십을 상징합니다.',
    characteristics: '진취적, 창의적, 리더십 있음, 변화 추구',
    strengths: ['새로운 시작 능력', '리더십', '창의성', '행동력'],
    cautions: ['급성으로 진행할 수 있음', '계획 없는 도전', '타인 무시 가능', '갈등 유발 가능'],
    balanceTips: '목의 에너지가 강하면 충동성을 조절하고, 약하면 용기를 내세요.'
  },
  'fire': {
    element: '화(火)',
    color: '#DC2626',
    title: '화의 에너지',
    description: '열정과 활력을 상징하는 에너지로 기쁨과 소통을 추구합니다.',
    characteristics: '열정적, 사교적, 낙천적, 표현력 풍부',
    strengths: ['높은 에너지', '사교성', '표현력', '낙천성'],
    cautions: ['과도한 에너지 소비', '깊이 부족', '피상적 관계', '감정 변동'],
    balanceTips: '화의 에너지가 강하면 깊이를 추구하고, 약하면 더 활발해지세요.'
  },
  'earth': {
    element: '토(土)',
    color: '#92400E',
    title: '토의 에너지',
    description: '안정과 중심을 상징하는 에너지로 신뢰와 보살핌을 추구합니다.',
    characteristics: '신뢰할 수 있음, 안정적, 배려심 깊음, 관계 지향',
    strengths: ['안정성', '신뢰성', '배려심', '구체성'],
    cautions: ['변화 저항', '과도한 걱정', '경계 부족', '의존성'],
    balanceTips: '토의 에너지가 강하면 변화를 수용하고, 약하면 근거를 찾으세요.'
  },
  'metal': {
    element: '금(金)',
    color: '#F5F5DC',
    title: '금의 에너지',
    description: '수렴과 정결을 상징하는 에너지로 명확함과 질서를 추구합니다.',
    characteristics: '정직함, 질서 있음, 원칙 지향, 전문성 높음',
    strengths: ['명확한 기준', '전문성', '정직성', '자기통제'],
    cautions: ['경직된 사고', '지나친 비판', '감정 억압', '고립 경향'],
    balanceTips: '금의 에너지가 강하면 유연해지고, 약하면 구조를 만드세요.'
  },
  'water': {
    element: '수(水)',
    color: '#1E40AF',
    title: '수의 에너지',
    description: '흐름과 변화를 상징하는 에너지로 적응과 지혜를 추구합니다.',
    characteristics: '적응력 있음, 신비로움, 깊이 있음, 유연함',
    strengths: ['적응력', '지혜', '깊이', '신비감'],
    cautions: ['방향 부족', '경계 없음, 우유부단함', '회피 경향'],
    balanceTips: '수의 에너지가 강하면 방향을 설정하고, 약하면 흐름을 따르세요.'
  }
};

export function getFiveElementsProfile(woodScore: number, fireScore: number, earthScore: number, metalScore: number, waterScore: number): FiveElementsProfile | null {
  const scores = {
    'wood': woodScore,
    'fire': fireScore,
    'earth': earthScore,
    'metal': metalScore,
    'water': waterScore
  };

  let maxElement = 'wood';
  let maxScore = woodScore;

  Object.entries(scores).forEach(([element, score]) => {
    if (score > maxScore) {
      maxScore = score;
      maxElement = element;
    }
  });

  return fiveElementsProfiles[maxElement] || null;
}
