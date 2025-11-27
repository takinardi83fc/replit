export interface DarkEmpathProfile {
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

export const darkEmpathProfiles: Record<string, DarkEmpathProfile> = {
  'pure_empath': {
    type: 'pure_empath',
    color: '#EC4899',
    title: '순수 공감형(Pure Empath)',
    summary: '높은 공감 능력으로 타인의 감정을 깊이 있게 이해하고 지원합니다.',
    mainDescription: '당신은 타인의 감정에 매우 민감하고, 그들의 고통을 마치 자신의 것처럼 느낍니다. 당신의 공감 능력은 뛰어나고, 타인을 돕는 데서 깊은 만족을 얻습니다. 당신은 감정적으로 풍부하고, 관계를 소중히 여깁니다. 당신의 순수한 공감은 주변 사람들에게 위로와 희망을 줍니다.',
    nature: '순수 공감, 감정 민감성, 관계 지향, 이타심',
    strengths: [
      '높은 공감 능력',
      '깊이 있는 감정 이해',
      '타인 지지 능력',
      '관계 형성 능력',
      '치유적 에너지',
      '진정성'
    ],
    cautions: [
      '감정 과부하 위험',
      '경계 부족으로 인한 소진',
      '타인의 문제에 과도한 책임감',
      '자신의 필요 무시',
      '피해자 심리 가능성',
      '타인에게 의존'
    ],
    developmentTips: '당신의 공감 능력은 아름답습니다. 하지만 자신을 먼저 돌보세요. 타인의 감정도 중요하지만, 당신의 감정도 소중합니다. 건강한 경계를 만드는 연습을 해보세요. 모든 사람을 도울 수는 없다는 것을 인정하세요. 당신이 먼저 건강할 때, 당신은 더 좋은 도움을 줄 수 있습니다.'
  },
  'balanced_empath': {
    type: 'balanced_empath',
    color: '#3B82F6',
    title: '균형잡힌 공감형(Balanced Empath)',
    summary: '공감 능력과 객관성을 겸비한 성향으로 현명한 조언자입니다.',
    mainDescription: '당신은 타인의 감정을 이해하면서도 객관성을 유지합니다. 당신의 공감은 따뜻하지만, 냉정한 판단력으로도 뒷받침됩니다. 당신은 타인을 도울 때 감정과 이성의 균형을 잘 맞추고, 현명한 조언을 합니다. 당신은 신뢰할 수 있는 멘토이자 친구입니다.',
    nature: '균형잡힌 공감, 감정+이성, 현명함, 신뢰성',
    strengths: [
      '공감과 객관성의 균형',
      '현명한 조언 능력',
      '감정 조절 능력',
      '신뢰성',
      '자기 관리',
      '효과적인 지원'
    ],
    cautions: [
      '감정을 너무 억누를 수 있음',
      '거리감을 느낄 수 있음',
      '냉정해 보일 수 있음',
      '깊이 있는 연결 부족 가능성',
      '공감 부족으로 보일 수 있음'
    ],
    developmentTips: '당신의 균형감각은 소중합니다. 그러나 때로는 더 깊은 감정적 연결도 필요합니다. 객관성이 감정을 완전히 배제하지 않도록 주의하세요. 타인의 감정을 더 깊이 느껴보고, 그들과 더 가까워지세요. 당신의 균형이 따뜻함과 만날 때, 당신은 완벽한 지지자가 됩니다.'
  },
  'dark_intuitive': {
    type: 'dark_intuitive',
    color: '#8B5CF6',
    title: '어두운 직관형(Dark Intuitive)',
    summary: '타인의 의도를 파악하는 능력이 뛰어나고 현명한 판단을 합니다.',
    mainDescription: '당신은 타인의 진정한 의도를 직관적으로 알아챕니다. 당신의 통찰력은 예리하고, 사람을 읽는 능력이 뛰어납니다. 당신은 냉정하고 객관적이며, 세상을 현실적으로 봅니다. 당신의 이러한 능력은 당신을 현명하게 만들지만, 냉소적으로 비칠 수 있습니다.',
    nature: '통찰력, 객관성, 현실성, 예리함',
    strengths: [
      '뛰어난 통찰력',
      '사람 읽기 능력',
      '현실적 판단',
      '냉정한 분석',
      '전략적 사고',
      '의존하지 않는 독립성'
    ],
    cautions: [
      '감정 무시 경향',
      '냉소적 태도',
      '타인에 대한 불신',
      '공감 부족',
      '고립 가능성',
      '신뢰 형성 어려움'
    ],
    developmentTips: '당신의 통찰력은 귀중한 자산입니다. 하지만 당신의 예리함이 타인을 상처주지 않도록 주의하세요. 모든 것을 음모로 보지 마세요. 타인의 진정한 선의도 있을 수 있습니다. 감정을 무시하지 말고 이해하려고 노력하세요. 당신의 현실성과 따뜻함이 만날 때, 당신은 진정한 리더가 될 수 있습니다.'
  },
  'dark_manipulative': {
    type: 'dark_manipulative',
    color: '#DC2626',
    title: '조종적 유형(Manipulative Type)',
    summary: '타인에 대한 이해를 자신의 이득을 위해 사용하는 경향이 있습니다.',
    mainDescription: '당신은 타인을 읽는 능력이 뛰어나고, 그 정보를 자신의 이득을 위해 사용할 수 있습니다. 당신은 도덕이나 윤리를 크게 고려하지 않을 때가 있으며, 필요하면 타인의 신뢰를 이용할 수 있습니다. 당신의 이러한 성향은 단기적 이득을 가져올 수 있지만, 관계와 신뢰를 손상시킵니다.',
    nature: '조종성, 이기심, 도덕성 부족, 냉혈함',
    strengths: [
      '뛰어난 관찰력',
      '타인 영향력',
      '목표 달성 능력',
      '지배욕',
      '결단력',
      '적응성'
    ],
    cautions: [
      '신뢰 형성 불가능',
      '관계 파괴',
      '법적 문제 가능성',
      '외로움과 고립',
      '도덕적 타락',
      '결국의 고독'
    ],
    developmentTips: '당신의 능력은 크지만, 그 사용 방식이 중요합니다. 타인을 이용하는 것은 일시적 성공만 가져옵니다. 진정한 성공은 신뢰와 관계를 바탕으로 이루어집니다. 당신의 능력을 긍정적인 방향으로 사용해보세요. 공감과 배려의 능력을 깨우세요. 당신의 능력을 다른 사람을 돕는 데 사용할 때, 당신은 진정한 영향력을 갖게 될 것입니다.'
  }
};

export function getDarkEmpathProfile(empathScore: number, darkScore: number): DarkEmpathProfile | null {
  const empathDifference = empathScore - darkScore;

  if (empathScore > 20 && darkScore < 10) {
    return darkEmpathProfiles['pure_empath'];
  } else if (empathScore > 15 && darkScore > 10 && empathDifference > 5) {
    return darkEmpathProfiles['balanced_empath'];
  } else if (darkScore > 15 && empathScore < 15) {
    return darkEmpathProfiles['dark_intuitive'];
  } else if (darkScore > 20) {
    return darkEmpathProfiles['dark_manipulative'];
  } else if (empathScore > darkScore) {
    return darkEmpathProfiles['balanced_empath'];
  } else {
    return darkEmpathProfiles['dark_intuitive'];
  }
}
