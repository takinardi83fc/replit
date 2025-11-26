export interface EnneagramResult {
  type: number;
  name: string;
  description: string;
  characteristics: string[];
  strengths: string[];
  weaknesses: string[];
  growthPath: string[];
}

export const enneagramResults: Record<number, EnneagramResult> = {
  1: {
    type: 1,
    name: '개혁가 (The Reformer)',
    description: '원칙적이고 이상적이며, 자신과 세상을 개선하려는 완벽주의자입니다.',
    characteristics: [
      '높은 도덕성과 윤리의식을 가짐',
      '완벽을 추구하고 질서를 중시함',
      '책임감이 강하고 성실함',
      '자신과 타인에게 엄격한 기준을 적용함'
    ],
    strengths: ['정직함', '책임감', '자제력', '원칙성'],
    weaknesses: ['과도한 비판', '융통성 부족', '완벽주의', '분노 억압'],
    growthPath: [
      '완벽하지 않아도 괜찮다는 것을 받아들이기',
      '자신과 타인에게 관대해지기',
      '즐거움과 여유를 허용하기'
    ]
  },
  2: {
    type: 2,
    name: '조력가 (The Helper)',
    description: '따뜻하고 배려심이 깊으며, 다른 사람을 돕는 것에서 기쁨을 찾는 성격입니다.',
    characteristics: [
      '타인의 필요에 민감하고 배려심이 깊음',
      '관계 지향적이고 친절함',
      '사랑과 인정을 갈구함',
      '자신보다 타인을 우선시함'
    ],
    strengths: ['공감능력', '친절함', '관대함', '긍정성'],
    weaknesses: ['자기희생', '의존성', '인정욕구', '경계 설정 어려움'],
    growthPath: [
      '자신의 욕구를 인정하고 표현하기',
      '건강한 경계 설정하기',
      '무조건적 사랑의 진정한 의미 이해하기'
    ]
  },
  3: {
    type: 3,
    name: '성취자 (The Achiever)',
    description: '성공 지향적이고 적응력이 뛰어나며, 목표를 달성하는 데 집중하는 성격입니다.',
    characteristics: [
      '목표 지향적이고 효율적임',
      '성공과 인정을 중요하게 여김',
      '이미지를 관리하고 좋은 인상을 줌',
      '경쟁적이고 야심이 있음'
    ],
    strengths: ['효율성', '적응력', '자신감', '동기부여'],
    weaknesses: ['일중독', '감정 억압', '이미지 집착', '진정성 상실'],
    growthPath: [
      '성공 너머의 자신의 가치 발견하기',
      '진정한 감정과 연결되기',
      '과정을 즐기고 실패를 수용하기'
    ]
  },
  4: {
    type: 4,
    name: '예술가 (The Individualist)',
    description: '감수성이 풍부하고 창의적이며, 자신만의 독특한 정체성을 추구하는 성격입니다.',
    characteristics: [
      '감정이 풍부하고 표현적임',
      '독특하고 창의적인 것을 추구함',
      '깊이 있는 관계를 원함',
      '자기 성찰적이고 내면 지향적임'
    ],
    strengths: ['창의성', '공감능력', '진정성', '깊이'],
    weaknesses: ['감정 기복', '우울 경향', '질투심', '자기중심성'],
    growthPath: [
      '평범함 속의 아름다움 발견하기',
      '감정에 휩쓸리지 않고 균형 잡기',
      '현재에 집중하고 행동하기'
    ]
  },
  5: {
    type: 5,
    name: '탐구자 (The Investigator)',
    description: '지적이고 분석적이며, 지식과 이해를 추구하는 관찰자입니다.',
    characteristics: [
      '호기심이 많고 분석적임',
      '독립적이고 자율성을 중시함',
      '에너지 보존을 중요하게 여김',
      '깊이 있게 사고하고 관찰함'
    ],
    strengths: ['객관성', '통찰력', '독립성', '집중력'],
    weaknesses: ['고립 경향', '감정 억압', '행동력 부족', '인색함'],
    growthPath: [
      '세상과 적극적으로 연결되기',
      '감정과 신체를 통합하기',
      '지식을 행동으로 옮기기'
    ]
  },
  6: {
    type: 6,
    name: '충성가 (The Loyalist)',
    description: '책임감이 강하고 신뢰할 수 있으며, 안전과 소속감을 추구하는 성격입니다.',
    characteristics: [
      '충실하고 책임감이 강함',
      '안전과 확실성을 추구함',
      '의심이 많고 신중함',
      '권위에 대해 양가감정을 가짐'
    ],
    strengths: ['충성심', '책임감', '협력성', '준비성'],
    weaknesses: ['불안', '의심', '우유부단', '방어적'],
    growthPath: [
      '내면의 지혜를 신뢰하기',
      '불안을 받아들이고 행동하기',
      '현재의 안전함을 인식하기'
    ]
  },
  7: {
    type: 7,
    name: '열정가 (The Enthusiast)',
    description: '낙천적이고 다재다능하며, 즐거운 경험과 가능성을 추구하는 성격입니다.',
    characteristics: [
      '긍정적이고 열정적임',
      '다양한 경험을 추구함',
      '미래 지향적이고 낙관적임',
      '재빠르고 다재다능함'
    ],
    strengths: ['낙관성', '열정', '창의성', '적응력'],
    weaknesses: ['충동성', '산만함', '고통 회피', '과잉'],
    growthPath: [
      '현재에 머물고 깊이 경험하기',
      '고통과 한계를 수용하기',
      '진정한 만족이 무엇인지 발견하기'
    ]
  },
  8: {
    type: 8,
    name: '도전자 (The Challenger)',
    description: '강하고 자신감 있으며, 정의와 통제를 추구하는 리더입니다.',
    characteristics: [
      '강하고 자기주장이 분명함',
      '정의감이 강하고 보호적임',
      '직접적이고 솔직함',
      '독립적이고 자율성을 중시함'
    ],
    strengths: ['리더십', '결단력', '정의감', '보호력'],
    weaknesses: ['지배욕', '공격성', '감정 억압', '고집'],
    growthPath: [
      '취약함을 드러내고 수용하기',
      '부드러움과 섬세함 발달시키기',
      '통제를 내려놓고 신뢰하기'
    ]
  },
  9: {
    type: 9,
    name: '평화주의자 (The Peacemaker)',
    description: '평화롭고 수용적이며, 조화와 안정을 추구하는 중재자입니다.',
    characteristics: [
      '평화롭고 조화를 추구함',
      '수용적이고 포용적임',
      '갈등을 회피하고 안정을 원함',
      '타인의 관점을 잘 이해함'
    ],
    strengths: ['평화성', '포용력', '인내심', '객관성'],
    weaknesses: ['수동성', '우유부단', '자기무시', '회피'],
    growthPath: [
      '자신의 욕구와 의견을 표현하기',
      '갈등을 건강하게 다루기',
      '자기 중요성을 인식하고 행동하기'
    ]
  }
};
