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
    text: "당신의 태어난 날짜는 언제인가요? (정확한 태양 별자리를 확인합니다)",
    options: [
      { text: "3/21~4/19 (양), 7/23~8/22 (사자), 11/22~12/21 (사수)", element: "fire" },
      { text: "4/20~5/20 (황소), 8/23~9/22 (처녀), 12/22~1/19 (염소)", element: "earth" },
      { text: "5/21~6/20 (쌍둥이), 9/23~10/22 (천칭), 1/20~2/18 (물병)", element: "air" },
      { text: "6/21~7/22 (게), 10/23~11/21 (전갈), 2/19~3/20 (물고기)", element: "water" }
    ]
  },
  {
    id: 2,
    text: "낯선 환경에 놓였을 때 당신의 첫 번째 반응은?",
    options: [
      { text: "자신 있게 먼저 다가가 분위기를 주도한다", element: "fire" },
      { text: "주변 상황을 조용히 관찰하며 안전한 곳을 찾는다", element: "earth" },
      { text: "가벼운 인사를 건네며 정보를 교환한다", element: "air" },
      { text: "분위기와 사람들의 감정적 흐름을 느낀다", element: "water" }
    ]
  },
  {
    id: 3,
    text: "당신을 가장 잘 나타내는 '행성'의 이미지는?",
    options: [
      { text: "뜨겁게 타오르는 태양 (목표와 자아)", element: "fire" },
      { text: "단단하고 묵직한 토성 (책임과 실질)", element: "earth" },
      { text: "빠르게 움직이는 수성 (지성과 전달)", element: "air" },
      { text: "부드럽고 신비로운 달 (감정과 직관)", element: "water" }
    ]
  },
  {
    id: 4,
    text: "어려운 과제가 주어졌을 때 당신의 해결 스타일은?",
    options: [
      { text: "방법을 찾기 전에 일단 도전하고 본다", element: "fire" },
      { text: "현실적인 계획을 세워 단계별로 접근한다", element: "earth" },
      { text: "논리적으로 분석하여 효율적인 길을 찾는다", element: "air" },
      { text: "내면의 목소리에 귀를 기울이며 유연하게 대처한다", element: "water" }
    ]
  },
  {
    id: 5,
    text: "당신이 생각하는 '성공'의 정의에 가장 가까운 것은?",
    options: [
      { text: "나의 능력을 증명하고 최고가 되는 것", element: "fire" },
      { text: "경제적 안정과 탄탄한 기반을 쌓는 것", element: "earth" },
      { text: "많은 사람과 연결되고 지식을 나누는 것", element: "air" },
      { text: "정서적 평온과 소중한 사람들과의 유대", element: "water" }
    ]
  },
  {
    id: 6,
    text: "휴식 시간에 당신이 선호하는 활동은?",
    options: [
      { text: "에너지를 발산하는 역동적인 스포츠", element: "fire" },
      { text: "집 정리를 하거나 맛있는 음식을 요리하기", element: "earth" },
      { text: "최신 뉴스나 흥미로운 책 읽기", element: "air" },
      { text: "음악을 듣거나 조용히 명상하기", element: "water" }
    ]
  },
  {
    id: 7,
    text: "다른 사람과 갈등이 생겼을 때 당신은?",
    options: [
      { text: "그 자리에서 솔직하게 화를 내거나 의견을 말한다", element: "fire" },
      { text: "상황을 객관적으로 따져보고 합리적인 대안을 제시한다", element: "earth" },
      { text: "대화를 통해 오해를 풀고 중재하려 노력한다", element: "air" },
      { text: "상대의 마음을 먼저 헤아리며 부드럽게 대처한다", element: "water" }
    ]
  },
  {
    id: 8,
    text: "당신이 가장 두려워하는 상황은?",
    options: [
      { text: "아무것도 하지 못하고 정체되는 것", element: "fire" },
      { text: "미래가 불투명하고 기반이 흔들리는 것", element: "earth" },
      { text: "지적으로 고립되거나 소외되는 것", element: "air" },
      { text: "소중한 관계가 단절되거나 상처받는 것", element: "water" }
    ]
  },
  {
    id: 9,
    text: "선물을 고를 때 당신의 기준은?",
    options: [
      { text: "화려하고 주는 사람의 열정이 느껴지는 것", element: "fire" },
      { text: "실용적이고 오래 사용할 수 있는 좋은 품질의 것", element: "earth" },
      { text: "센스 있고 트렌디하거나 흥미로운 것", element: "air" },
      { text: "정성이 가득 담기고 감동을 줄 수 있는 것", element: "water" }
    ]
  },
  {
    id: 10,
    text: "당신의 '하우스(House)' 에너지가 머무는 영역은?",
    options: [
      { text: "자기표현과 즐거움 (제1, 5하우스)", element: "fire" },
      { text: "일과 물질적 성취 (제2, 10하우스)", element: "earth" },
      { text: "소통과 대인관계 (제3, 7하우스)", element: "air" },
      { text: "가정과 내면의 세계 (제4, 12하우스)", element: "water" }
    ]
  },
  {
    id: 11,
    text: "미래를 계획할 때 당신은 주로 무엇을 보나요?",
    options: [
      { text: "내가 이룰 수 있는 화려한 목표", element: "fire" },
      { text: "실현 가능성이 있는 구체적인 경로", element: "earth" },
      { text: "확장될 수 있는 다양한 옵션들", element: "air" },
      { text: "나와 주변 사람들이 행복할 수 있는 방향", element: "water" }
    ]
  },
  {
    id: 12,
    text: "일을 처리할 때 당신이 가장 중시하는 가치는?",
    options: [
      { text: "속도와 열정", element: "fire" },
      { text: "정확성과 완성도", element: "earth" },
      { text: "창의성과 소통", element: "air" },
      { text: "조화와 공감", element: "water" }
    ]
  },
  {
    id: 13,
    text: "당신이 선호하는 작업 환경은?",
    options: [
      { text: "자유롭고 경쟁적인 활기찬 분위기", element: "fire" },
      { text: "규칙이 있고 안정적인 체계적인 분위기", element: "earth" },
      { text: "다양한 아이디어가 오가는 개방적인 분위기", element: "air" },
      { text: "서로 돕고 배려하는 따뜻한 분위기", element: "water" }
    ]
  },
  {
    id: 14,
    text: "창의적인 아이디어가 떠올랐을 때 당신은?",
    options: [
      { text: "당장 실행에 옮겨 결과를 확인한다", element: "fire" },
      { text: "이 아이디어가 실용적인지 검증한다", element: "earth" },
      { text: "다른 사람들에게 공유하고 의견을 묻는다", element: "air" },
      { text: "내면의 영감을 발전시키며 깊이 생각한다", element: "water" }
    ]
  },
  {
    id: 15,
    text: "여행을 가서 당신이 가장 즐기는 것은?",
    options: [
      { text: "새로운 도전과 액티비티", element: "fire" },
      { text: "유명한 맛집과 편안한 숙소", element: "earth" },
      { text: "현지인과의 대화와 새로운 정보 습득", element: "air" },
      { text: "아름다운 풍경과 정서적인 여유", element: "water" }
    ]
  },
  {
    id: 16,
    text: "삶의 큰 변화를 마주했을 때 당신의 태도는?",
    options: [
      { text: "새로운 기회로 여기고 과감히 맞선다", element: "fire" },
      { text: "변화에 적응하기 위해 현실적인 준비를 한다", element: "earth" },
      { text: "상황을 분석하고 정보를 모아 대응한다", element: "air" },
      { text: "변화가 주는 의미를 되새기며 감정을 정리한다", element: "water" }
    ]
  }
];
