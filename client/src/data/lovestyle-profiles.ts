export interface LoveStyleProfile {
  style: string;
  typeCode: string;
  title: string;
  summary: string;
  mainDescription: string;
  relationshipPattern: string;
  loveExpression: string;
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

export const lovestyleProfiles: Record<string, LoveStyleProfile> = {
  'caregiver': {
    style: 'caregiver',
    typeCode: '#EC4899',
    title: '돌봄형 (Caregiver)',
    summary: '상대를 챙기고 돌보는 것에서 기쁨을 느끼는 성향. 헌신적이고 배려심 깊은 연인입니다.',
    mainDescription: `당신은 상대의 작은 변화도 바로 알아차리고, 그들을 챙겨주는 행동이 자연스럽습니다. 상대가 힘들면 내 일처럼 신경 쓰이고, 상대를 위해 시간과 노력을 쓰는 것이 행복합니다. 당신의 사랑은 아주 구체적이고 실질적인 돌봄으로 표현됩니다. 상대의 필요를 예측하고 먼저 챙기는 당신은 주변 사람들에게 매우 신뢰받는 파트너입니다. 당신에게 연애는 섬세한 관찰과 지속적인 배려의 연속이며, 그 과정에서 가장 큰 만족감을 느낍니다.`,
    relationshipPattern: `당신의 연애는 항상 상대 중심으로 흐릅니다. 상대가 필요로 하는 것이 무엇인지 먼저 파악하려고 하고, 그것을 충족시키기 위해 주도적으로 움직입니다. 당신은 관계에서 책임감을 크게 느끼고, 상대의 행복이 자신의 행복이라고 생각합니다. 이는 매우 긍정적이지만, 때로 당신 자신의 필요를 뒤로 미룰 수 있습니다.`,
    loveExpression: `당신의 애정 표현은 주로 행동을 통해 이루어집니다. 말로는 잘 표현하지 않지만, 상대의 좋아하는 음식을 챙기고, 필요한 것을 미리 준비하고, 힘들 때 곁에 있어주는 식입니다. 당신은 작은 배려와 관심이 모여서 커다란 사랑이 된다고 믿습니다.`,
    strengths: [
      '높은 공감 능력과 감정 지각력',
      '상대의 필요를 예측하고 미리 챙기기',
      '일관되고 신뢰할 수 있는 태도',
      '행동으로 보여주는 진정한 헌신',
      '관계 유지를 위한 주도적 노력',
      '상대의 성장과 행복을 응원하기'
    ],
    cautions: [
      '자신의 필요를 과도하게 무시할 수 있음',
      '상대에게 지나친 기대를 가질 수 있음',
      '돌봄을 강요하거나 조종으로 느껴질 수 있음',
      '감정을 제대로 표현하지 못할 수 있음',
      '자신을 희생하며 피로해질 수 있음',
      '상대의 자립을 방해할 수 있음'
    ],
    developmentTips: `당신의 배려와 헌신은 아름답습니다. 하지만 때로는 당신 자신도 돌봐야 합니다. 상대가 당신의 필요도 챙기도록 요청하는 것을 배워보세요. 돌봄을 주는 것과 함께 받는 것도 관계의 중요한 부분입니다. 또한 상대의 자유와 선택을 존중하면서, 당신의 경계도 설정해보세요. 그럴 때 더욱 건강한 사랑이 만들어집니다.`,
    relationshipStyleKo: '상대의 작은 변화도 놓치지 않고 세심하게 챙기는 스타일입니다. 헌신적이고 신뢰할 수 있는 파트너이지만, 때로 자신의 감정을 뒤로 미룰 수 있어 균형이 필요합니다.',
    relationshipStyleEn: 'A caring partner who notices and attends to small changes. Dedicated and reliable, but may sometimes put their own feelings aside, requiring balance.',
    workStyleKo: '팀원들을 세심하게 살피고 지원하는 역할을 자연스럽게 맡습니다. 조직의 분위기를 부드럽게 만들지만, 자신의 업무 부담을 과소평가할 수 있습니다.',
    workStyleEn: 'Naturally takes on roles that support and care for team members. Creates a warm atmosphere but may underestimate their own workload.',
    stressResponseKo: '스트레스 상황에서도 상대를 먼저 챙기려 합니다. 자신의 스트레스를 무시하는 경향이 있어 정기적인 자기 돌봄이 필요합니다.',
    stressResponseEn: 'Tends to care for others first even under stress. May ignore own stress, requiring regular self-care.',
    developmentAreasKo: '자신의 필요와 감정을 표현하는 연습이 필요합니다. 돌봄을 받는 것도 관계의 중요한 부분임을 기억하세요.',
    developmentAreasEn: 'Practice expressing your own needs and emotions. Remember that receiving care is also an important part of relationships.'
  },
  'passionate': {
    style: 'passionate',
    typeCode: '#FF6B6B',
    title: '열정형 (Passionate)',
    summary: '감정의 기복이 크고 강렬한 사랑을 추구하는 성향. 사랑할 때는 온 마음으로 직진합니다.',
    mainDescription: `당신은 마음이 동하면 감정 표현 속도가 빨라지는 타입입니다. 사랑하면 모든 것이 직진이고, 감정선이 타오를 때 속도를 멈추기 어렵습니다. 감정이 크면 행동도 커져서, 당신과의 연애는 항상 역동적이고 흥미롭습니다. 당신은 사랑을 강렬하고 진정한 감정의 표현으로 생각하며, 반쯤만 사랑하는 것을 이해하기 어렵습니다. 당신의 열정은 상대를 매력적으로 끌어당기지만, 때로 상대를 압도할 수 있습니다.`,
    relationshipPattern: `당신의 연애는 매우 감정 기반적입니다. 관계 초반에는 강하게 집중하고, 상대에게 많은 관심과 애정을 표현합니다. 하지만 이러한 강렬함이 시간이 지나면서 변할 수 있고, 감정의 기복으로 인해 관계가 불안정해질 수 있습니다. 당신에게 연애는 온전한 감정적 몰입이며, 그것 없이는 관계의 의미를 느끼기 어렵습니다.`,
    loveExpression: `당신은 매우 표현적입니다. 사랑의 말을 아끼지 않고, 빈번한 연락과 함께 시간을 보내기를 원합니다. 당신의 감정은 숨길 수 없고, 행복하면 기뻐하고 불안하면 보여줍니다. 이러한 개방성이 당신을 매력적으로 만들지만, 때로 상대를 피로하게 할 수도 있습니다.`,
    strengths: [
      '진정하고 적극적인 감정 표현',
      '상대를 강렬하게 만족시키려는 노력',
      '관계에 대한 높은 집중력과 헌신',
      '감정적 신뢰 구축',
      '함께하는 시간의 질 높이기',
      '사랑의 강렬함 전달'
    ],
    cautions: [
      '감정 기복으로 인한 관계 불안정성',
      '상대를 압도하거나 질식시킬 수 있음',
      '감정적 요구가 과할 수 있음',
      '냉정한 판단이 어려울 수 있음',
      '상대의 독립성을 존중하기 어려울 수 있음',
      '관계의 깊이보다 감정의 강도를 추구할 수 있음'
    ],
    developmentTips: `당신의 열정과 진정성은 큰 매력입니다. 하지만 그 강렬함 안에 안정성도 함께 담아보세요. 상대의 페이스를 존중하고, 감정의 기복 속에서도 일관성 있는 신뢰를 보여주세요. 감정으로만 움직이기보다, 때로는 지혜롭게 조절하는 연습을 해보세요. 그럴 때 당신의 열정은 더욱 아름답고 지속 가능해질 것입니다.`,
    relationshipStyleKo: '사랑할 때 온 마음으로 직진하는 스타일입니다. 강렬하고 진정한 감정 표현이 매력적이지만, 상대를 압도하지 않도록 균형이 필요합니다.',
    relationshipStyleEn: 'Goes all-in when in love. Intense and authentic emotional expression is attractive, but balance is needed to avoid overwhelming the partner.',
    workStyleKo: '열정을 가진 프로젝트에는 강한 몰입을 보입니다. 하지만 흥미가 떨어지면 에너지가 급격히 감소할 수 있어 일관성 유지가 중요합니다.',
    workStyleEn: 'Shows strong immersion in passionate projects. But energy may drop sharply when interest wanes, making consistency important.',
    stressResponseKo: '스트레스 상황에서 감정이 증폭되어 표출될 수 있습니다. 감정을 다스리는 루틴을 만들면 도움이 됩니다.',
    stressResponseEn: 'Emotions may be amplified and expressed under stress. Creating a routine to manage emotions helps.',
    developmentAreasKo: '감정의 기복을 관찰하고 안정적으로 표현하는 연습이 필요합니다. 열정과 함께 일관성을 키워보세요.',
    developmentAreasEn: 'Practice observing emotional fluctuations and expressing them stably. Cultivate consistency along with passion.'
  },
  'analytical': {
    style: 'analytical',
    typeCode: '#3B82F6',
    title: '분석형 (Analytical)',
    summary: '논리적으로 생각하고 감정을 정리한 후 표현하는 성향. 차분하고 신중한 연인입니다.',
    mainDescription: `당신은 감정적인 문제를 논리적으로 해결하려고 하고, 마음이 정리되기 전에는 감정을 드러내기 어렵습니다. 갈등이 생기면 감정보다 해결책을 먼저 떠올리고, 감정 문제를 말로 설명하는 것도 쉽지 않습니다. 당신은 사랑을 즉각적인 감정으로 표현하기보다, 신중하게 생각한 후 행동하는 타입입니다. 당신의 연애는 계산적으로 보일 수 있지만, 실제로는 상대를 깊이 있게 이해하고 싶어 하는 마음에서 비롯됩니다.`,
    relationshipPattern: `당신의 연애는 이성적입니다. 당신은 관계의 장기적 안정성을 생각하고, 감정적 결정보다 신중한 판단을 선호합니다. 상대를 이해하기 위해 충분한 시간을 가지며, 관계가 깊어지는 과정을 천천히 관찰합니다. 이는 매우 건강하지만, 때로 상대에게 냉정해 보일 수 있습니다.`,
    loveExpression: `당신의 사랑 표현은 주로 말이나 행동으로 이루어집니다. 당신은 감정을 정확하게 설명하려고 하고, 상대를 논리적으로 설득하려고 합니다. 이는 매우 신뢰할 수 있지만, 때로 따뜻함이 부족해 보일 수 있습니다. 당신은 감정보다 사실과 행동으로 사랑을 보여주길 원합니다.`,
    strengths: [
      '객관적이고 냉정한 판단력',
      '감정적 갈등을 논리적으로 해결',
      '장기적 관점에서 관계 설계',
      '일관된 태도와 신뢰성',
      '감정적 교감을 능숙하게 처리',
      '안정적인 관계 구축'
    ],
    cautions: [
      '감정적 표현이 부족해 보일 수 있음',
      '상대에게 냉정해 보일 수 있음',
      '깊이 있는 감정 교감이 어려울 수 있음',
      '상대의 감정적 필요를 간과할 수 있음',
      '따뜻함과 선의가 부족해 보일 수 있음',
      '관계가 너무 합리적으로 느껴질 수 있음'
    ],
    developmentTips: `당신의 이성과 신중함은 훌륭합니다. 하지만 때로는 감정을 그대로 느끼고 표현하는 것도 배워보세요. 사랑은 항상 논리적으로 설명될 수 없습니다. 상대의 감정을 이해하려는 노력도 중요하지만, 때로는 그냥 감정을 공유하는 경험도 필요합니다. 분석과 감정의 균형을 찾을 때, 당신의 연애는 더욱 풍요로워질 것입니다.`,
    relationshipStyleKo: '관계를 논리적으로 분석하고 장기적 안정성을 추구합니다. 신뢰할 수 있지만 때로 감정적 따뜻함이 부족해 보일 수 있습니다.',
    relationshipStyleEn: 'Analyzes relationships logically and seeks long-term stability. Reliable but may sometimes appear lacking in emotional warmth.',
    workStyleKo: '체계적이고 계획적인 업무 스타일입니다. 문제 해결에 뛰어나지만 팀원들의 감정적 필요를 간과할 수 있습니다.',
    workStyleEn: 'Systematic and planned work style. Excellent at problem-solving but may overlook emotional needs of team members.',
    stressResponseKo: '스트레스 상황에서 논리적 해결책을 먼저 찾습니다. 감정을 처리하지 않고 넘어가면 나중에 누적될 수 있습니다.',
    stressResponseEn: 'Seeks logical solutions first under stress. Emotions may accumulate if not processed.',
    developmentAreasKo: '감정을 느끼고 표현하는 연습이 필요합니다. 논리와 감정의 균형을 찾으면 더 풍요로운 관계가 됩니다.',
    developmentAreasEn: 'Practice feeling and expressing emotions. Finding balance between logic and emotion enriches relationships.'
  },
  'independent': {
    style: 'independent',
    typeCode: '#10B981',
    title: '독립형 (Independent)',
    summary: '자기 공간을 소중하게 여기고 자율성을 추구하는 성향. 독립적이고 균형 잡힌 연인입니다.',
    mainDescription: `당신은 연애 중에도 개인적인 공간이 반드시 필요하고, 애정 표현이 많으면 오히려 불편해질 수 있습니다. 관계에서 내가 너무 깊어질까 봐 조심하는 편이고, 혼자만의 시간을 가져야 감정 균형이 잡힙니다. 당신은 사랑을 중요하게 생각하지만, 그것이 자신의 자율성과 개인성을 빼앗지 않기를 원합니다. 당신에게 연애는 함께하면서도 따로 있을 수 있는 관계입니다.`,
    relationshipPattern: `당신의 연애는 독립적입니다. 당신은 상대에게 지나치게 의존하지 않고, 자신의 삶을 먼저 챙깁니다. 관계도 중요하지만, 개인의 시간과 활동도 그만큼 소중하게 여깁니다. 당신과의 연애는 부담 없고 자유로우며, 당신은 상대에게도 같은 독립성을 요구합니다.`,
    loveExpression: `당신의 사랑 표현은 절제되어 있습니다. 당신은 감정을 자주 표현하지 않지만, 필요할 때 진심을 드러냅니다. 빈번한 연락보다는 의미 있는 시간을 선호하고, 과도한 의존보다는 건강한 거리감을 중요하게 생각합니다. 당신의 침착함과 자율성이 신뢰감을 줍니다.`,
    strengths: [
      '강한 자아와 독립성',
      '건강한 거리감 유지',
      '관계에서의 자유로움',
      '개인 시간의 가치 이해',
      '상대의 독립성 존중',
      '감정적 안정성과 균형'
    ],
    cautions: [
      '상대에게 거리감이 느껴질 수 있음',
      '감정 표현이 부족해 보일 수 있음',
      '깊이 있는 관계 형성이 어려울 수 있음',
      '상대의 감정적 필요를 외면할 수 있음',
      '과도한 독립으로 고립될 수 있음',
      '관계에 대한 헌신이 부족해 보일 수 있음'
    ],
    developmentTips: `당신의 독립성과 균형감각은 소중합니다. 하지만 때로는 그 벽을 조금 내려놓고 상대와 가까워지는 경험을 해보세요. 개인의 자유도 중요하지만, 함께 무언가를 만들고 공유하는 경험도 깊은 사랑의 일부입니다. 당신의 안정성과 상대의 감정의 요구 사이의 균형을 찾을 때, 당신은 더욱 완성된 연인이 될 것입니다.`,
    relationshipStyleKo: '건강한 거리감을 유지하며 독립적인 관계를 선호합니다. 상대의 자유도 존중하지만 때로 거리감이 느껴질 수 있습니다.',
    relationshipStyleEn: 'Prefers independent relationships while maintaining healthy distance. Respects partner\'s freedom but may sometimes feel distant.',
    workStyleKo: '독립적으로 업무를 수행하는 것을 선호합니다. 자율성이 보장되면 높은 성과를 내지만, 팀 협업에서 거리감을 느낄 수 있습니다.',
    workStyleEn: 'Prefers working independently. Performs well with autonomy but may feel distant in team collaborations.',
    stressResponseKo: '스트레스 상황에서 혼자만의 시간이 필요합니다. 고립되지 않도록 적절한 연결 유지가 중요합니다.',
    stressResponseEn: 'Needs alone time under stress. Maintaining appropriate connections to avoid isolation is important.',
    developmentAreasKo: '가까워지는 것에 대한 두려움을 탐색해보세요. 독립성을 유지하면서도 깊은 연결을 경험할 수 있습니다.',
    developmentAreasEn: 'Explore fears about getting close. You can experience deep connections while maintaining independence.'
  }
};

export function getLoveStyleProfile(caregiverScore: number, passionateScore: number, analyticalScore: number, independentScore: number): LoveStyleProfile | null {
  const scores = {
    caregiver: caregiverScore,
    passionate: passionateScore,
    analytical: analyticalScore,
    independent: independentScore
  };

  let maxStyle = 'caregiver';
  let maxScore = caregiverScore;

  if (passionateScore > maxScore) {
    maxStyle = 'passionate';
    maxScore = passionateScore;
  }
  if (analyticalScore > maxScore) {
    maxStyle = 'analytical';
    maxScore = analyticalScore;
  }
  if (independentScore > maxScore) {
    maxStyle = 'independent';
    maxScore = independentScore;
  }

  return lovestyleProfiles[maxStyle] || null;
}
