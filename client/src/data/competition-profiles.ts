export interface CompetitionProfile {
  drive: string;
  typeCode: string;
  title: string;
  summary: string;
  mainDescription: string;
  motivationPattern: string;
  achievementStyle: string;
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

export const competitionProfiles: Record<string, CompetitionProfile> = {
  'fire': {
    drive: 'fire',
    typeCode: '#EF4444',
    title: '불꽃형 경쟁가 (Fire Competitor)',
    summary: '경쟁 상황에서 에너지가 솟구치는 성향. 당신은 도전 속에서 가장 빛납니다.',
    mainDescription: `당신의 승부욕은 불처럼 타오릅니다. 경쟁 상황이 오면 에너지가 생기고, 누군가 나보다 잘하면 자극을 받습니다. 승패가 있는 구조가 더 집중되며, 도전이 없으면 성장하지 못하는 느낌이 듭니다. 성취가 있어야 만족하고, 노력보다 결과가 더 크게 느껴질 때가 있습니다. 당신의 불꽃 같은 경쟁심은 당신을 앞으로 나아가게 하는 강력한 동력입니다. 당신은 도전 속에서 진정한 자신을 발견하며, 경쟁은 당신의 삶의 원동력입니다.`,
    motivationPattern: `당신의 동기는 즉각적이고 강렬합니다. 상대의 존재 자체가 당신을 자극하고, 당신은 그 자극에 에너지를 얻습니다. 당신의 승리에 대한 욕구는 거의 본능적이고, 도전적인 상황에서 당신은 가장 활발해집니다. 당신의 경쟁심은 긍정적인 동기부여가 되지만, 때로는 과도할 수 있습니다.`,
    achievementStyle: `당신의 성취 방식은 적극적이고 도전적입니다. 당신은 큰 목표를 세우고, 그것을 향해 전력질주합니다. 당신에게 성취는 단순히 도달하는 것이 아니라, 다른 누군가를 이기는 것입니다. 당신은 최고를 추구하며, 그 과정에서 매우 집중된 모습을 보입니다.`,
    strengths: [
      '강렬한 동기부여와 에너지',
      '도전적 상황에서의 뛰어난 집중력',
      '빠른 실행 속도',
      '패배에서 빠른 회복',
      '높은 성취욕',
      '리더십과 결단력'
    ],
    cautions: [
      '과도한 경쟁심으로 인한 관계 손상',
      '승리에만 집중해 과정을 간과할 수 있음',
      '실패에 대한 과도한 반응',
      '타인과의 비교에 빠질 수 있음',
      '지속적인 긴장 상태로 인한 피로',
      '다른 가치들을 무시할 수 있음'
    ],
    developmentTips: `당신의 불꽃 같은 경쟁심은 큰 자산입니다. 하지만 때로는 그 불꽃을 조절하는 것도 중요합니다. 승리만큼 과정도 소중하다는 것을 배워보세요. 타인과의 경쟁도 좋지만, 때로는 자신과의 경쟁에 집중해보세요. 당신의 불꽃이 타인을 태우지 않도록 주의하세요. 가장 중요한 것은 당신이 달성하고자 하는 최종 목표가 무엇인지입니다.`,
    relationshipStyleKo: '당신은 관계에서도 열정적이고 헌신적입니다. 사랑하는 사람을 위해 최선을 다하고, 관계에서도 성취감을 추구합니다. 하지만 때로 관계를 경쟁이나 도전으로 볼 수 있어, 상대가 피로를 느낄 수 있습니다. 관계에서는 이기는 것보다 함께하는 것이 중요하다는 것을 기억하세요.',
    relationshipStyleEn: 'You are passionate and dedicated in relationships. You give your best for loved ones and seek fulfillment in relationships too. However, you may sometimes view relationships as competitions, which can tire partners. Remember that in relationships, being together matters more than winning.',
    workStyleKo: '당신은 업무에서 강력한 추진력과 높은 성과를 보입니다. 경쟁적인 환경에서 최고의 결과를 내며, 도전적인 목표를 즐깁니다. 리더십을 발휘하고 팀을 이끄는 역할에서 빛납니다. 하지만 과도한 경쟁심이 동료와의 협력을 방해할 수 있으니 주의가 필요합니다.',
    workStyleEn: 'You show strong drive and high performance at work. You deliver best results in competitive environments and enjoy challenging goals. You shine in leadership roles. However, excessive competitiveness may hinder collaboration with colleagues, so caution is needed.',
    stressResponseKo: '스트레스 상황에서 당신은 더 강렬해집니다. 도전을 받으면 에너지가 솟구치고, 더 열심히 하려고 합니다. 하지만 승리에 대한 압박이 커지면 과도한 긴장 상태에 빠질 수 있습니다. 때로는 물러서서 휴식을 취하는 것도 전략의 일부라는 것을 기억하세요.',
    stressResponseEn: 'Under stress, you become more intense. Challenges energize you and push you to work harder. However, pressure to win can lead to excessive tension. Remember that stepping back and resting is also part of strategy.',
    developmentAreasKo: '과정을 즐기고 관계를 소중히 여기는 것이 당신의 성장 과제입니다. 승리만큼 그 과정에서 배우는 것도 가치 있습니다. 경쟁 상대를 적이 아니라 성장의 동반자로 보세요. 실패를 재앙이 아니라 배움의 기회로 재정의하세요.',
    developmentAreasEn: 'Enjoying the process and valuing relationships is your growth area. What you learn along the way is as valuable as winning. See competitors as growth partners, not enemies. Redefine failure as a learning opportunity, not a disaster.'
  },
  'strategic': {
    drive: 'strategic',
    typeCode: '#3B82F6',
    title: '전략형 경쟁가 (Strategic Competitor)',
    summary: '계산된 움직임으로 목표를 달성하는 성향. 당신은 경쟁을 전술로 봅니다.',
    mainDescription: `당신의 승부욕은 전략적입니다. 목표가 명확하면 속도가 빨라지고, 상대가 나보다 앞서면 조용히 추격하고 싶습니다. 감정적인 승부욕보다 계산된 승부욕이 강하고, 전략적으로 움직이는 게 더 안정적이라고 생각합니다. 실패하면 오래 기억되며, 당신은 그 경험으로부터 배웁니다. 당신의 경쟁심은 차갑고 계산적이지만, 그만큼 효과적입니다. 당신은 장기적인 승리를 추구하며, 그 과정을 정확히 계획합니다.`,
    motivationPattern: `당신의 동기는 전략적이고 목표 지향적입니다. 당신은 상대를 분석하고, 자신의 강점을 극대화하려고 합니다. 당신의 경쟁심은 즉각적이지 않지만, 매우 지속적이고 효율적입니다. 당신은 단기적 승리보다 장기적 승리를 추구하며, 그 과정에서 매우 신중합니다.`,
    achievementStyle: `당신의 성취 방식은 계획적이고 체계적입니다. 당신은 목표를 세운 후, 그것을 달성하기 위한 최선의 경로를 찾습니다. 당신은 자신의 강점과 약점을 정확히 인식하고, 그에 따라 전략을 조절합니다. 당신에게 성취는 지능적 승리이며, 그 과정이 중요합니다.`,
    strengths: [
      '뛰어난 전략 수립 능력',
      '상황 분석과 판단력',
      '목표 달성을 위한 일관된 노력',
      '감정 조절과 냉철함',
      '장기적 시각',
      '효율성과 생산성'
    ],
    cautions: [
      '감정적 요소를 무시할 수 있음',
      '계산이 과도할 수 있음',
      '타인을 대상으로 생각할 수 있음',
      '유연성이 부족할 수 있음',
      '신뢰를 잃을 수 있음',
      '도덕성을 손상시킬 수 있음'
    ],
    developmentTips: `당신의 전략적 사고는 강점입니다. 하지만 때로는 계산보다 신뢰를 우선해보세요. 상대를 수단이 아닌 사람으로 대하세요. 당신의 경쟁심이 관계를 손상시키지 않도록 주의하세요. 승리도 중요하지만, 그 과정에서 맺은 관계도 소중합니다. 당신의 지능을 도덕성과 함께 사용할 때, 당신은 진정한 리더가 될 수 있습니다.`,
    relationshipStyleKo: '당신은 관계에서도 전략적으로 접근합니다. 장기적인 관계를 중요시하고, 상대와의 균형을 맞추려 합니다. 감정보다 논리로 갈등을 해결하려 하며, 안정적인 파트너십을 추구합니다. 하지만 때로 상대가 당신에게서 더 많은 감정적 투자를 원할 수 있습니다.',
    relationshipStyleEn: 'You approach relationships strategically. You value long-term relationships and try to balance with partners. You solve conflicts with logic rather than emotion and seek stable partnerships. However, partners may sometimes want more emotional investment from you.',
    workStyleKo: '당신은 업무에서 체계적이고 효율적입니다. 장기적 목표를 세우고 그것을 향해 일관되게 나아갑니다. 분석력과 계획력이 뛰어나며, 복잡한 프로젝트를 잘 관리합니다. 하지만 계획에 너무 집착하면 유연성이 떨어질 수 있습니다.',
    workStyleEn: 'You are systematic and efficient at work. You set long-term goals and consistently work toward them. You excel in analysis and planning, managing complex projects well. However, too much attachment to plans can reduce flexibility.',
    stressResponseKo: '스트레스 상황에서 당신은 더 분석적이 됩니다. 문제를 조각조각 분해하고, 최선의 해결책을 찾으려 합니다. 감정보다 논리에 집중하여 차분함을 유지합니다. 하지만 모든 것을 통제하려는 욕구가 스트레스를 악화시킬 수 있으니, 때로는 불확실성을 받아들이세요.',
    stressResponseEn: 'Under stress, you become more analytical. You break problems into pieces and seek optimal solutions. You stay calm by focusing on logic over emotion. However, the desire to control everything can worsen stress, so sometimes accept uncertainty.',
    developmentAreasKo: '계산을 넘어 신뢰를 쌓는 것이 당신의 성장 과제입니다. 효율성만큼 관계의 가치도 인정하세요. 때로는 계획 없이 흐름에 맡기는 것도 시도해보세요. 승리보다 신뢰를 우선할 때, 더 큰 승리를 얻을 수 있습니다.',
    developmentAreasEn: 'Building trust beyond calculation is your growth area. Recognize the value of relationships as much as efficiency. Try going with the flow without plans sometimes. When you prioritize trust over winning, you can achieve greater victories.'
  },
  'balanced': {
    drive: 'balanced',
    typeCode: '#10B981',
    title: '균형형 경쟁가 (Balanced Achiever)',
    summary: '도전과 안정 사이의 균형을 찾는 성향. 당신은 경쟁을 즐기면서도 조절합니다.',
    mainDescription: `당신의 승부욕은 균형잡혀 있습니다. 경쟁이 심하면 불편하지만 의욕은 생기고, 도전이 반복되면 힘들지만 중독적입니다. 누군가 인정해주면 더 크게 도전하고 싶지만, 그것이 당신을 압도하지는 않습니다. 당신은 경쟁의 필요성을 알면서도, 그것이 삶의 전부는 아니라는 것을 압니다. 당신의 경쟁심은 당신의 동기부여에 도움이 되지만, 당신을 포로로 만들지 않습니다. 당신은 건강한 야망을 유지합니다.`,
    motivationPattern: `당신의 동기는 상황에 따라 조절됩니다. 당신은 도전을 원하지만, 그것이 과도하면 스스로 거리를 유지합니다. 당신의 경쟁심은 자신을 개선하기 위한 수단이며, 타인을 이기기 위한 목표가 아닙니다. 당신은 외적 인정도 원하지만, 그것이 없어도 당신은 계속 나아갑니다.`,
    achievementStyle: `당신의 성취 방식은 진정하고 지속 가능합니다. 당신은 장기적 목표를 추구하면서도, 현재의 행복을 잊지 않습니다. 당신은 최고를 추구하지만, 그 과정이 당신을 행복하게 하는지도 확인합니다. 당신에게 성취는 자기 개선과 인정 모두를 포함합니다.`,
    strengths: [
      '건강한 야망 유지',
      '도전과 안정의 균형',
      '관계를 중시하는 경쟁심',
      '지속 가능한 동기부여',
      '자신감과 겸손의 조화',
      '선택적 집중력'
    ],
    cautions: [
      '확고한 입장이 부족할 수 있음',
      '중간에 멈출 수 있음',
      '큰 도전을 회피할 수 있음',
      '최고를 놓칠 수 있음',
      '타인에 의해 쉽게 영향받을 수 있음',
      '일관성이 부족할 수 있음'
    ],
    developmentTips: `당신의 균형감각은 생활에 도움이 됩니다. 하지만 때로는 더 큰 도전도 시도해보세요. 당신의 안정성이 성장을 방해하지 않도록 주의하세요. 당신이 정말 원하는 것을 명확히 하고, 그것을 위해 필요한 도전을 수용하세요. 타인의 의견도 중요하지만, 당신 자신의 판단도 신뢰하세요. 당신의 균형을 유지하면서 계속 성장할 때, 당신은 완성된 사람이 될 것입니다.`,
    relationshipStyleKo: '당신은 관계에서 건강한 균형을 유지합니다. 상대를 존중하면서도 자신의 필요도 표현합니다. 경쟁보다 협력을 중시하며, 파트너와 함께 성장하려 합니다. 관계에서 적당한 도전과 안정감 모두를 추구하는 균형 잡힌 접근을 합니다.',
    relationshipStyleEn: 'You maintain healthy balance in relationships. You respect partners while expressing your own needs. You value cooperation over competition and want to grow with your partner. You take a balanced approach seeking both appropriate challenge and stability.',
    workStyleKo: '당신은 업무에서 안정적이면서도 성과를 내는 편입니다. 경쟁이 필요할 때는 참여하지만, 그것에 집착하지 않습니다. 팀과의 협력을 중시하며, 개인 성과와 팀 성과 모두를 추구합니다. 균형 잡힌 업무 태도로 지속 가능한 성과를 냅니다.',
    workStyleEn: 'You are stable yet productive at work. You engage in competition when needed but don\'t obsess over it. You value team collaboration and pursue both individual and team success. Your balanced approach delivers sustainable results.',
    stressResponseKo: '스트레스 상황에서 당신은 균형을 찾으려 합니다. 문제를 인식하되 과도하게 반응하지 않습니다. 필요하면 도움을 요청하고, 혼자서도 처리할 수 있습니다. 하지만 때로 결단력이 부족해 보일 수 있으니, 필요할 때는 빠르게 결정하는 연습도 해보세요.',
    stressResponseEn: 'Under stress, you seek balance. You recognize problems without overreacting. You ask for help when needed but can also handle things alone. However, you may seem indecisive at times, so practice making quick decisions when necessary.',
    developmentAreasKo: '더 큰 도전을 시도하는 것이 당신의 성장 과제입니다. 안정도 좋지만, 때로는 불편함을 감수하고 도전해보세요. 당신이 정말 원하는 것을 명확히 하고, 그것을 위해 필요한 위험을 감수하세요. 균형 안에서도 성장할 공간을 만드세요.',
    developmentAreasEn: 'Attempting bigger challenges is your growth area. Stability is good, but sometimes embrace discomfort and challenge yourself. Clarify what you truly want and take necessary risks. Create space for growth within your balance.'
  },
  'harmonizer': {
    drive: 'harmonizer',
    typeCode: '#8B5CF6',
    title: '저자극 안정형 (Low-Drive Harmonizer)',
    summary: '경쟁보다 조화를 선호하는 성향. 당신은 자신의 페이스를 소중히 합니다.',
    mainDescription: `당신의 승부욕은 낮지만, 그것이 약함은 아닙니다. 경쟁이 싫지만 나도 모르게 참여하게 되고, 승부보다 나만의 페이스를 우선할 때가 있습니다. 당신은 경쟁의 필요성을 이해하지만, 그것이 당신의 가치의 전부가 아니라고 생각합니다. 당신은 조화로운 환경에서 가장 행복하고, 당신 자신의 기준으로 성공을 정의합니다. 당신의 저자극 성향은 평온함과 만족감을 가져옵니다.`,
    motivationPattern: `당신의 동기는 내적이고 조용합니다. 당신은 타인의 인정을 크게 필요로 하지 않으며, 자신의 성장을 추구합니다. 당신의 경쟁심은 매우 낮지만, 필요할 때는 참여합니다. 당신의 동기 자원은 내적 만족감에서 나오며, 그것으로 충분합니다.`,
    achievementStyle: `당신의 성취 방식은 조용하고 개인적입니다. 당신은 큰 목표보다 작지만 의미 있는 목표를 추구합니다. 당신은 자신의 속도대로 나아가고, 그것이 충분하다고 생각합니다. 당신에게 성취는 외부의 인정보다 내적 만족입니다.`,
    strengths: [
      '내적 안정감과 평온함',
      '관계 중심적 사고',
      '스트레스 내성',
      '자신의 가치에 충실함',
      '조화로운 환경 창조',
      '지속 가능한 행복'
    ],
    cautions: [
      '동기 부족으로 정체할 수 있음',
      '큰 도전을 회피할 수 있음',
      '다른 사람의 기대를 무시할 수 있음',
      '성장 기회를 놓칠 수 있음',
      '경쟁적 환경에서 어려울 수 있음',
      '일부 타인에게 의욕이 없어 보일 수 있음'
    ],
    developmentTips: `당신의 조화로운 성향은 소중합니다. 하지만 때로는 당신도 도전할 수 있다는 것을 기억하세요. 당신의 낮은 경쟁심이 당신의 가능성을 제한하지 않도록 주의하세요. 당신의 페이스를 유지하면서도, 필요할 때는 도전하는 용기를 내보세요. 당신이 원하는 것을 명확히 하고, 그것을 위해 노력할 때, 당신은 놀라운 것들을 이룰 수 있습니다. 당신의 조화와 성장은 함께 존재할 수 있습니다.`,
    relationshipStyleKo: '당신은 관계에서 조화와 평화를 추구합니다. 경쟁보다 협력을 선호하고, 상대와 함께 편안한 시간을 보내는 것을 좋아합니다. 갈등을 피하는 경향이 있어 관계가 평화로울 수 있지만, 때로 자신의 필요를 충분히 표현하지 못할 수 있습니다.',
    relationshipStyleEn: 'You seek harmony and peace in relationships. You prefer cooperation over competition and enjoy comfortable time with partners. You tend to avoid conflicts, keeping relationships peaceful, but may not fully express your own needs.',
    workStyleKo: '당신은 업무에서 자신의 페이스를 유지합니다. 경쟁적 환경보다 협력적 환경에서 더 잘 일하며, 팀 내 조화를 중시합니다. 큰 야망보다 일상의 만족을 추구하며, 스트레스가 적은 업무 환경에서 가장 행복합니다.',
    workStyleEn: 'You maintain your own pace at work. You work better in cooperative than competitive environments and value team harmony. You pursue daily satisfaction over big ambitions and are happiest in low-stress work environments.',
    stressResponseKo: '스트레스 상황에서 당신은 물러서는 경향이 있습니다. 갈등이나 압박을 피하려 하고, 평화로운 해결을 찾으려 합니다. 하지만 모든 상황에서 물러설 수는 없으니, 때로는 불편함을 감수하고 맞서는 연습도 필요합니다.',
    stressResponseEn: 'Under stress, you tend to step back. You try to avoid conflicts or pressure and seek peaceful resolutions. However, you can\'t retreat from every situation, so practice facing discomfort sometimes.',
    developmentAreasKo: '필요할 때 도전하는 용기를 내는 것이 당신의 성장 과제입니다. 당신의 평화로운 성향은 강점이지만, 때로는 불편함을 감수해야 성장합니다. 작은 도전부터 시작해보세요. 당신이 원하는 것을 위해 목소리를 내는 연습을 하세요.',
    developmentAreasEn: 'Having courage to challenge when needed is your growth area. Your peaceful nature is a strength, but sometimes growth requires discomfort. Start with small challenges. Practice speaking up for what you want.'
  }
};

export function getCompetitionProfile(score: number): CompetitionProfile | null {
  // Score range: 16-80 (낮은경쟁 -> 높은경쟁)
  if (score >= 65) {
    return competitionProfiles['fire'];
  } else if (score >= 49) {
    return competitionProfiles['strategic'];
  } else if (score >= 29) {
    return competitionProfiles['balanced'];
  } else {
    return competitionProfiles['harmonizer'];
  }
}
