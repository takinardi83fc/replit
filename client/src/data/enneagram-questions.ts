export interface EnneagramQuestion {
  id: number;
  question: string;
  options: {
    text: string;
    type: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
  }[];
}

export const enneagramQuestions: EnneagramQuestion[] = [
  {
    id: 1,
    question: '나는 주로...',
    options: [
      { text: '옳고 그름을 명확히 구분하고 완벽을 추구한다', type: 1 },
      { text: '다른 사람을 돕고 사랑받고 싶어한다', type: 2 },
      { text: '성공하고 인정받기를 원한다', type: 3 },
      { text: '독특하고 특별한 존재로 인정받고 싶다', type: 4 },
      { text: '지식을 쌓고 이해하려고 노력한다', type: 5 },
      { text: '안전하고 확실한 것을 추구한다', type: 6 },
      { text: '즐겁고 재미있는 경험을 원한다', type: 7 },
      { text: '강하고 독립적이며 통제력을 갖고 싶다', type: 8 },
      { text: '평화롭고 조화로운 상태를 유지하고 싶다', type: 9 }
    ]
  },
  {
    id: 2,
    question: '스트레스를 받을 때 나는...',
    options: [
      { text: '더욱 완벽해지려 노력하고 비판적이 된다', type: 1 },
      { text: '다른 사람의 인정을 더 갈구한다', type: 2 },
      { text: '더 많은 성과를 내려고 몰두한다', type: 3 },
      { text: '감정적으로 빠져들고 내면으로 침잠한다', type: 4 },
      { text: '혼자 있고 싶어하며 더 고립된다', type: 5 },
      { text: '불안해지고 최악의 상황을 상상한다', type: 6 },
      { text: '새로운 활동으로 관심을 돌린다', type: 7 },
      { text: '더 강하게 대응하고 대결적이 된다', type: 8 },
      { text: '회피하고 무기력해진다', type: 9 }
    ]
  },
  {
    id: 3,
    question: '나의 강점은...',
    options: [
      { text: '원칙을 지키고 책임감이 강하다', type: 1 },
      { text: '따뜻하고 배려심이 깊다', type: 2 },
      { text: '목표 지향적이고 효율적이다', type: 3 },
      { text: '창의적이고 감수성이 풍부하다', type: 4 },
      { text: '분석적이고 통찰력이 있다', type: 5 },
      { text: '충실하고 책임감이 있다', type: 6 },
      { text: '긍정적이고 열정적이다', type: 7 },
      { text: '결단력이 있고 리더십이 강하다', type: 8 },
      { text: '평화롭고 수용적이다', type: 9 }
    ]
  },
  {
    id: 4,
    question: '대인 관계에서 나는...',
    options: [
      { text: '정직하고 공정하게 행동한다', type: 1 },
      { text: '다른 사람의 필요를 먼저 생각한다', type: 2 },
      { text: '좋은 인상을 주려고 노력한다', type: 3 },
      { text: '깊고 의미 있는 연결을 원한다', type: 4 },
      { text: '거리를 두고 관찰한다', type: 5 },
      { text: '신뢰할 수 있는 사람을 찾는다', type: 6 },
      { text: '재미있고 즐거운 분위기를 만든다', type: 7 },
      { text: '솔직하고 직설적이다', type: 8 },
      { text: '갈등을 피하고 조화를 유지한다', type: 9 }
    ]
  },
  {
    id: 5,
    question: '나의 약점은...',
    options: [
      { text: '지나치게 비판적이고 융통성이 없다', type: 1 },
      { text: '자신의 욕구를 무시하고 의존적이다', type: 2 },
      { text: '일에만 몰두하고 감정을 무시한다', type: 3 },
      { text: '감정 기복이 심하고 우울해진다', type: 4 },
      { text: '고립되고 행동력이 부족하다', type: 5 },
      { text: '의심이 많고 우유부단하다', type: 6 },
      { text: '집중력이 부족하고 충동적이다', type: 7 },
      { text: '지배적이고 감정 표현이 서툴다', type: 8 },
      { text: '우유부단하고 수동적이다', type: 9 }
    ]
  },
  {
    id: 6,
    question: '일할 때 나는...',
    options: [
      { text: '체계적이고 완벽하게 수행한다', type: 1 },
      { text: '팀원들을 돕고 지원한다', type: 2 },
      { text: '목표를 달성하고 결과를 낸다', type: 3 },
      { text: '창의적인 방법을 찾는다', type: 4 },
      { text: '깊이 있게 분석하고 연구한다', type: 5 },
      { text: '신중하게 계획하고 준비한다', type: 6 },
      { text: '재미있게 접근하고 다양하게 시도한다', type: 7 },
      { text: '주도적으로 이끌고 추진한다', type: 8 },
      { text: '협력하고 조율한다', type: 9 }
    ]
  },
  {
    id: 7,
    question: '갈등 상황에서 나는...',
    options: [
      { text: '올바른 해결책을 찾으려 한다', type: 1 },
      { text: '관계를 유지하려고 노력한다', type: 2 },
      { text: '실용적인 해결책을 제시한다', type: 3 },
      { text: '깊은 감정을 표현한다', type: 4 },
      { text: '거리를 두고 객관적으로 본다', type: 5 },
      { text: '신중하게 대응 방법을 고민한다', type: 6 },
      { text: '긍정적인 면을 찾으려 한다', type: 7 },
      { text: '직접적으로 대면한다', type: 8 },
      { text: '평화롭게 해결하려 한다', type: 9 }
    ]
  },
  {
    id: 8,
    question: '변화에 직면했을 때 나는...',
    options: [
      { text: '옳은 방향인지 판단한다', type: 1 },
      { text: '다른 사람들이 괜찮은지 확인한다', type: 2 },
      { text: '기회로 활용할 방법을 찾는다', type: 3 },
      { text: '감정적으로 반응한다', type: 4 },
      { text: '충분히 이해할 때까지 관찰한다', type: 5 },
      { text: '불안해하며 대비책을 마련한다', type: 6 },
      { text: '흥미롭게 받아들인다', type: 7 },
      { text: '적극적으로 대응한다', type: 8 },
      { text: '천천히 적응한다', type: 9 }
    ]
  },
  {
    id: 9,
    question: '나의 동기는...',
    options: [
      { text: '올바르게 살고 싶다', type: 1 },
      { text: '사랑받고 필요한 존재가 되고 싶다', type: 2 },
      { text: '가치 있는 사람이 되고 싶다', type: 3 },
      { text: '나다움을 찾고 싶다', type: 4 },
      { text: '유능하고 지혜로워지고 싶다', type: 5 },
      { text: '안전하고 지원받고 싶다', type: 6 },
      { text: '행복하고 만족스럽고 싶다', type: 7 },
      { text: '강하고 자립적이고 싶다', type: 8 },
      { text: '평화롭고 편안하고 싶다', type: 9 }
    ]
  },
  {
    id: 10,
    question: '나의 두려움은...',
    options: [
      { text: '잘못되거나 부패하는 것', type: 1 },
      { text: '사랑받지 못하는 것', type: 2 },
      { text: '가치 없는 사람이 되는 것', type: 3 },
      { text: '정체성을 잃는 것', type: 4 },
      { text: '무능하거나 무력한 것', type: 5 },
      { text: '지원 없이 혼자 남는 것', type: 6 },
      { text: '고통받거나 결핍되는 것', type: 7 },
      { text: '약하거나 통제당하는 것', type: 8 },
      { text: '단절되거나 분리되는 것', type: 9 }
    ]
  }
];
