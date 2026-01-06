export interface AstrologyQuestion {
  id: number;
  text: string;
  options: {
    text: string;
    element: string; // fire, earth, air, water
  }[];
}

export const astrologyQuestions: AstrologyQuestion[] = [
  {
    id: 1,
    text: "당신의 태어난 달은 언제인가요? (별자리의 기본 원소를 확인합니다)",
    options: [
      { text: "3, 7, 11월 (양, 사자, 사수자리 - 열정의 시기)", element: "fire" },
      { text: "4, 8, 12월 (황소, 처녀, 염소자리 - 결실의 시기)", element: "earth" },
      { text: "5, 9, 1월 (쌍둥이, 천칭, 물병자리 - 소통의 시기)", element: "air" },
      { text: "6, 10, 2월 (게, 전갈, 물고기자리 - 감성의 시기)", element: "water" }
    ]
  },
  {
    id: 2,
    text: "당신의 삶에서 가장 중요하게 작용하는 '내면의 행성' 에너지는 무엇인가요?",
    options: [
      { text: "태양과 화성: 목표를 향해 전진하는 강력한 추진력", element: "fire" },
      { text: "토성과 금성: 안정적인 기반 위에서 누리는 평화와 물질적 풍요", element: "earth" },
      { text: "수성과 천왕성: 새로운 지식을 습득하고 사람들과 연결되는 지적 즐거움", element: "air" },
      { text: "달과 해왕성: 타인의 마음을 읽고 깊은 정서적 교감을 나누는 공감력", element: "water" }
    ]
  },
  {
    id: 3,
    text: "당신의 '하우스(House)' 에너지가 주로 머무는 영역은 어디인가요?",
    options: [
      { text: "제1, 5, 9하우스: 자기표현, 창의성, 넓은 세계로의 확장", element: "fire" },
      { text: "제2, 6, 10하우스: 가치 창출, 일상적 관리, 사회적 지위와 성취", element: "earth" },
      { text: "제3, 7, 11하우스: 커뮤니케이션, 파트너십, 공동체와의 소통", element: "air" },
      { text: "제4, 8, 12하우스: 내면의 평화, 깊은 유대, 무의식과 영적 탐구", element: "water" }
    ]
  },
  {
    id: 4,
    text: "행성들이 만나는 '각도(Aspect)' 중 당신에게 가장 익숙한 조화의 방식은?",
    options: [
      { text: "컨junction(합): 두 에너지가 합쳐져 폭발적인 시너지를 내는 것", element: "fire" },
      { text: "Trine(삼분위): 물 흐르듯 자연스럽게 재능이 발휘되는 안정감", element: "earth" },
      { text: "Sextile(육분위): 기회를 포착하여 지적으로 연결하고 소통하는 능력", element: "air" },
      { text: "Square(사분위) 혹은 Opposition(대립): 갈등을 통해 깊은 성찰과 정서적 변화를 이끄는 힘", element: "water" }
    ]
  },
  {
    id: 5,
    text: "당신이 세상에 기여하는 '천부적인 재능'의 형태는 무엇인가요?",
    options: [
      { text: "개척자: 무에서 유를 창조하고 사람들에게 희망을 주는 실행력", element: "fire" },
      { text: "수호자: 가치 있는 것을 보존하고 실질적인 성과를 만들어내는 성실함", element: "earth" },
      { text: "메신저: 복잡한 세상을 연결하고 지혜를 전파하는 소통의 재능", element: "air" },
      { text: "치유자: 보이지 않는 아픔을 어루만지고 영혼의 깊이를 더하는 공감력", element: "water" }
    ]
  }
];
