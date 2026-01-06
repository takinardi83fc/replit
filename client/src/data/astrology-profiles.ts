export interface AstrologyProfile {
  type: string;
  title: string;
  summary: string;
  description: string;
  characteristics: string[];
  strengths: string[];
  cautions: string[];
  relationshipStyleKo: string;
  relationshipStyleEn: string;
  workStyleKo: string;
  workStyleEn: string;
  stressResponseKo: string;
  stressResponseEn: string;
  developmentAreasKo: string;
  developmentAreasEn: string;
  talentKo: string;
  talentEn: string;
}

export const astrologyProfiles: Record<string, AstrologyProfile> = {
  'fire': {
    type: 'fire',
    title: '불의 원소 (Fire Element: 양, 사자, 사수)',
    summary: '열정적이고 역동적이며 영감을 주는 에너지',
    description: '당신은 생명력과 열정이 넘치는 불의 원소를 가지고 있습니다. 직관적이고 행동 중심적이며, 주변에 활력을 불어넣는 리더 타입입니다.',
    characteristics: ['높은 행동력과 추진력', '낙천적이고 긍정적인 마인드', '솔직하고 열정적인 표현', '강한 자아와 독립성'],
    strengths: ['어려움에 굴하지 않는 용기', '창의적이고 혁신적인 아이디어', '강력한 카리스마와 리더십'],
    cautions: ['충동적인 결정 주의', '인내심 부족으로 인한 갈등', '타인의 감정에 대한 세심한 배려 필요'],
    relationshipStyleKo: '관계에서 매우 열정적이고 주도적입니다. 솔직하게 감정을 표현하며 상대에게 활력을 줍니다.',
    relationshipStyleEn: 'Very passionate and proactive in relationships. Expresses emotions honestly and energizes the partner.',
    workStyleKo: '새로운 프로젝트를 시작하고 팀에 영감을 주는 데 탁월합니다. 도전적인 목표를 즐깁니다.',
    workStyleEn: 'Excels at starting new projects and inspiring teams. Enjoys challenging goals.',
    stressResponseKo: '스트레스를 받으면 화를 내거나 폭발할 수 있지만, 금방 풀리는 편입니다. 신체 활동이 도움이 됩니다.',
    stressResponseEn: 'May get angry or explode under stress, but cools down quickly. Physical activity helps.',
    developmentAreasKo: '세밀한 계획을 세우는 법과 타인의 의견을 경청하는 인내심을 기르는 것이 좋습니다.',
    developmentAreasEn: 'Beneficial to learn detailed planning and develop patience to listen to others.',
    talentKo: '당신의 천부적인 재능은 "직관적 실행력과 영감"입니다. 아무도 시도하지 않은 길을 먼저 개척하는 용기가 있으며, 주변 사람들에게 열정을 전파하는 강력한 에너지를 가지고 있습니다. 창업, 기획, 리더십 발휘 현장에서 빛을 발합니다.',
    talentEn: 'Your natural talent is "Intuitive Execution and Inspiration." You have the courage to pioneer paths no one has tried and possess powerful energy that spreads passion to those around you. You shine in startups, planning, and leadership roles.'
  },
  'earth': {
    type: 'earth',
    title: '흙의 원소 (Earth Element: 황소, 처녀, 염소)',
    summary: '실용적이고 안정적이며 신뢰할 수 있는 에너지',
    description: '당신은 현실적이고 성실한 흙의 원소를 가지고 있습니다. 감각이 발달해 있으며, 토대를 구축하고 성과를 가시화하는 능력이 뛰어납니다.',
    characteristics: ['뛰어난 인내심과 책임감', '현실적이고 실용적인 사고', '철저한 계획과 실행력', '안정감 있는 태도'],
    strengths: ['목표를 끝까지 완수하는 끈기', '체계적인 문제 해결 능력', '안정적인 자산 관리'],
    cautions: ['지나친 보수성 주의', '변화에 대한 저항감', '감정 표현의 인색함 보완 필요'],
    relationshipStyleKo: '관계에서 매우 신중하고 일관적입니다. 말보다는 행동으로 헌신을 증명하는 타입입니다.',
    relationshipStyleEn: 'Very cautious and consistent in relationships. Proves devotion through actions rather than words.',
    workStyleKo: '꼼꼼하고 체계적으로 업무를 수행합니다. 결과물을 확실하게 만들어내는 신뢰받는 동료입니다.',
    workStyleEn: 'Performs tasks meticulously and systematically. A trusted colleague who ensures results.',
    stressResponseKo: '스트레스를 받으면 과묵해지거나 물질적인 것에 집착할 수 있습니다. 자연 속에서의 휴식이 도움이 됩니다.',
    stressResponseEn: 'May become silent or obsess over material things under stress. Rest in nature helps.',
    developmentAreasKo: '때로는 유연한 태도를 갖고 감정적인 교류에 더 마음을 여는 것이 좋습니다.',
    developmentAreasEn: 'Beneficial to have a flexible attitude and open up more to emotional exchange.',
    talentKo: '당신의 천부적인 재능은 "실용적 구축과 안정"입니다. 혼란스러운 상황에서도 질서를 세우고 가시적인 성과를 만들어내는 능력이 탁월합니다. 꼼꼼한 관리, 금융, 엔지니어링, 현실적인 문제 해결 분야에서 최고의 성과를 냅니다.',
    talentEn: 'Your natural talent is "Practical Construction and Stability." You excel at establishing order and creating visible results even in chaotic situations. You deliver best performance in meticulous management, finance, engineering, and practical problem-solving.'
  },
  'air': {
    type: 'air',
    title: '공기의 원소 (Air Element: 쌍둥이, 천칭, 물병)',
    summary: '지적이고 소통하며 객관적인 에너지',
    description: '당신은 지적 호기심이 많고 소통을 중시하는 공기의 원소를 가지고 있습니다. 정보를 분석하고 연결하며, 새로운 시각을 제시하는 데 능숙합니다.',
    characteristics: ['뛰어난 소통 능력과 사교성', '객관적이고 논리적인 분석', '새로운 아이디어에 대한 개방성', '자유로운 사고방식'],
    strengths: ['복잡한 정보를 명확히 전달함', '중립적인 입장에서의 갈등 중재', '빠른 정보 습득과 적응력'],
    cautions: ['결정 장애 및 우유부단함 주의', '감정적 깊이 부족 보완 필요', '실천력보다는 생각에 머무는 경향'],
    relationshipStyleKo: '대화를 통한 지적 교류를 가장 중요하게 생각합니다. 자유롭고 평등한 관계를 추구합니다.',
    relationshipStyleEn: 'Values intellectual exchange through conversation most. Pursues free and equal relationships.',
    workStyleKo: '아이디어를 기획하고 정보를 전달하는 역할에서 빛납니다. 네트워크 형성에 탁월합니다.',
    workStyleEn: 'Shines in planning ideas and conveying information. Excellent at networking.',
    stressResponseKo: '스트레스를 받으면 생각이 너무 많아져 불안해질 수 있습니다. 명상이나 일기 쓰기가 도움이 됩니다.',
    stressResponseEn: 'May become anxious due to overthinking under stress. Meditation or journaling helps.',
    developmentAreasKo: '생각을 실제 행동으로 옮기는 실천력과 감정을 깊게 느끼는 연습이 필요합니다.',
    developmentAreasEn: 'Needs practice in taking action and feeling emotions deeply.',
    talentKo: '당신의 천부적인 재능은 "지적 연결과 소통"입니다. 복잡한 정보를 쉽게 풀어내고 사람과 사람 사이를 잇는 능력이 탁월합니다. 홍보, 교육, 저술, 분석가로서 세상의 정보를 구조화하고 전달하는 데 강점이 있습니다.',
    talentEn: 'Your natural talent is "Intellectual Connection and Communication." You excel at simplifying complex information and connecting people. You have strengths in structuring and conveying world information as a PR specialist, educator, writer, or analyst.'
  },
  'water': {
    type: 'water',
    title: '물의 원소 (Water Element: 게, 전갈, 물고기)',
    summary: '감성적이고 직관적이며 포용하는 에너지',
    description: '당신은 풍부한 감수성과 깊은 직관력을 가진 물의 원소를 가지고 있습니다. 공감 능력이 뛰어나며, 보이지 않는 흐름과 감정을 읽는 능력이 탁월합니다.',
    characteristics: ['강한 공감 능력과 감수성', '깊은 통찰력과 직관', '타인을 돌보는 따뜻한 마음', '풍부한 상상력'],
    strengths: ['심리적인 치유와 위로 능력', '헌신적이고 깊은 유대감 형성', '예술적이고 창의적인 표현'],
    cautions: ['지나친 감정 기복 주의', '경계선 설정의 어려움', '객관성 유지 노력 필요'],
    relationshipStyleKo: '매우 헌신적이고 정서적인 유대를 중시합니다. 상대의 마음을 섬세하게 살핍니다.',
    relationshipStyleEn: 'Very dedicated and values emotional bonds. Attends sensitively to the partner\'s feelings.',
    workStyleKo: '조직의 화합을 돕고 심리적인 지원을 하는 데 능합니다. 직관을 활용한 창의적 업무에 강합니다.',
    workStyleEn: 'Good at promoting organizational harmony and providing psychological support. Strong in creative tasks using intuition.',
    stressResponseKo: '스트레스를 받으면 감정적으로 압도되거나 숨어버릴 수 있습니다. 물 근처에서의 휴식이 도움이 됩니다.',
    stressResponseEn: 'May be emotionally overwhelmed or withdraw under stress. Rest near water helps.',
    developmentAreasKo: '자신의 감정을 객관화하는 연습과 거절하는 용기를 기르는 것이 중요합니다.',
    developmentAreasEn: 'Important to practice objectifying emotions and develop the courage to say no.',
    talentKo: '당신의 천부적인 재능은 "정서적 치유와 통찰"입니다. 타인의 말 뒤에 숨겨진 진심을 읽어내는 능력이 탁월하며, 예술적 상상력을 현실에 녹여내는 데 강점이 있습니다. 상담, 예술, 심리 분석 분야에서 독보적인 능력을 발휘할 수 있습니다.',
    talentEn: 'Your natural talent is "Emotional Healing and Insight." You excel at reading the truth behind words and have a strength in blending artistic imagination with reality. You can demonstrate unique abilities in counseling, art, and psychological analysis.'
  }
};

export function getAstrologyProfile(element: string): AstrologyProfile | null {
  return astrologyProfiles[element] || null;
}
