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
    text: "새로운 일을 시작할 때 당신의 태도는 어떤가요?",
    options: [
      { text: "열정적으로 바로 뛰어든다", element: "fire" },
      { text: "철저히 계획하고 준비한다", element: "earth" },
      { text: "여러 정보를 수집하고 분석한다", element: "air" },
      { text: "내 직관과 느낌을 따른다", element: "water" }
    ]
  },
  {
    id: 2,
    text: "당신이 가장 선호하는 대화 주제는 무엇인가요?",
    options: [
      { text: "꿈과 도전, 미래의 가능성", element: "fire" },
      { text: "실제적인 경험과 노하우", element: "earth" },
      { text: "새로운 아이디어와 사회 현상", element: "air" },
      { text: "사람들의 감정과 깊은 내면 이야기", element: "water" }
    ]
  },
  {
    id: 3,
    text: "스트레스를 받을 때 당신은 주로 어떻게 반응하나요?",
    options: [
      { text: "운동이나 활동으로 에너지를 발산한다", element: "fire" },
      { text: "조용히 정리 정돈을 하거나 맛있는 것을 먹는다", element: "earth" },
      { text: "친구와 대화하거나 책을 읽으며 생각을 정리한다", element: "air" },
      { text: "혼자만의 시간을 가지며 감정을 추스른다", element: "water" }
    ]
  },
  {
    id: 4,
    text: "당신이 친구를 선택할 때 가장 중요하게 생각하는 것은?",
    options: [
      { text: "함께 즐겁게 도전할 수 있는 열정", element: "fire" },
      { text: "변치 않는 신뢰와 성실함", element: "earth" },
      { text: "대화가 잘 통하고 말이 잘 통하는 것", element: "air" },
      { text: "깊은 감정적 공감과 따뜻함", element: "water" }
    ]
  },
  {
    id: 5,
    text: "문제에 직면했을 때 당신의 해결 방식은?",
    options: [
      { text: "정면 돌파하여 빠르게 해결한다", element: "fire" },
      { text: "현실적인 대안을 찾아 차근차근 해결한다", element: "earth" },
      { text: "논리적으로 분석하여 최선의 방법을 찾는다", element: "air" },
      { text: "주변의 감정을 살피며 유연하게 대처한다", element: "water" }
    ]
  }
];
